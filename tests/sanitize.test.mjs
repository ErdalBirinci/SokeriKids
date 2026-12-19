import { test, assert, eq } from './harness.mjs';
import { sanitizeName, sanitizeEmergency, NAME_MAX, EMERGENCY_MAX } from '../js/sanitize.js';

const ALLOWED_NAME = /^[\p{L}\p{M} '\u2019-]*$/u;

test('sanitizeName trims, collapses spaces and keeps allowed characters', () => {
  eq(sanitizeName('  Ada  '), 'Ada');
  eq(sanitizeName('Anne   Marie'), 'Anne Marie');
  eq(sanitizeName('Anne-Marie'), 'Anne-Marie');
  eq(sanitizeName("O'Brien"), "O'Brien");
  eq(sanitizeName('O\u2019Brien'), 'O\u2019Brien');
  eq(sanitizeName('e\u0301lodie'), '\u00e9lodie');
});

test('sanitizeName strips markup, quotes, digits and emoji', () => {
  eq(sanitizeName('<script>alert(1)</script>'), 'scriptalertscript');
  eq(sanitizeName('"Bob"'), 'Bob');
  eq(sanitizeName('Ada123'), 'Ada');
  eq(sanitizeName('Ada 😀'), 'Ada');
  eq(sanitizeName('<img src=x onerror=alert(1)>'), 'img srcx onerroralert');
});

test('sanitizeName handles hostile inputs safely', () => {
  const hostile = [
    '<script>window.alert("xss")</script>',
    '\' OR 1=1 --',
    '"><svg onload=alert(1)>',
    'A'.repeat(5000),
    'ğ'.repeat(100),
    'a\nb\tc',
    '\\..\\..\\etc\\passwd',
    '{name}',
    '${constructor}',
    'ا'.repeat(60)
  ];
  for (const input of hostile) {
    const out = sanitizeName(input);
    assert(ALLOWED_NAME.test(out), 'output must contain allowed characters only: ' + out);
    assert([...out].length <= NAME_MAX, 'output must be at most 24 code points');
    assert(!/[<>"'${}\\/=]/.test(out), 'no markup characters in output');
  }
});

test('sanitizeName keeps any script and limits to 24 code points', () => {
  eq(sanitizeName('أحمد'), 'أحمد');
  eq(sanitizeName('Аня'), 'Аня');
  eq(sanitizeName('小明'), '小明');
  eq(sanitizeName('أحمد Ada'), 'أحمد Ada');
  eq([...sanitizeName('a'.repeat(40))].length, 24);
  const astral = '\u{10437}'.repeat(30);
  const out = sanitizeName(astral);
  eq([...out].length, 24);
  eq(out.length, 48);
});

test('sanitizeName handles empty and missing values', () => {
  eq(sanitizeName(''), '');
  eq(sanitizeName('   '), '');
  eq(sanitizeName(null), '');
  eq(sanitizeName(undefined), '');
  eq(sanitizeName('---'), '');
});

test('sanitizeEmergency keeps digits, spaces, plus and hyphen only, max 15 characters', () => {
  eq(sanitizeEmergency('abc123'), '123');
  eq(sanitizeEmergency('+90 532-123 45 67'), '+90 532-123 45');
  eq(sanitizeEmergency('12\t34'), '1234');
  eq(sanitizeEmergency('1'.repeat(30)), '111111111111111');
  eq(sanitizeEmergency('  +1-555  '), '+1-555');
  eq(sanitizeEmergency('tel: 112'), '112');
  eq(sanitizeEmergency(''), '');
  eq(sanitizeEmergency(null), '');
  assert(sanitizeEmergency('+'.repeat(20)).length <= EMERGENCY_MAX);
});
