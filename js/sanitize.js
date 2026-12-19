// Input sanitizers for the child's name and the emergency number. Pure functions (testable in Node).
export const NAME_MAX = 24;
export const EMERGENCY_MAX = 15;

// Keep only letters (any script), combining marks, spaces, hyphen and apostrophe.
// Trim, collapse spaces, limit to 24 Unicode code points.
export function sanitizeName(input) {
  let s = String(input === null || input === undefined ? '' : input).normalize('NFC');
  s = s.replace(/[^\p{L}\p{M} '\u2019-]/gu, '');
  s = s.replace(/\s+/g, ' ').trim();
  const chars = [...s];
  if (chars.length > NAME_MAX) s = chars.slice(0, NAME_MAX).join('');
  s = s.replace(/^[\s'\u2019-]+|[\s'\u2019-]+$/gu, '');
  return s;
}

// Emergency number: digits, spaces, plus sign and hyphen only, up to 15 characters.
export function sanitizeEmergency(input) {
  let s = String(input === null || input === undefined ? '' : input);
  s = s.replace(/[^0-9+\- ]/g, '');
  s = s.replace(/ {2,}/g, ' ');
  if (s.length > EMERGENCY_MAX) s = s.slice(0, EMERGENCY_MAX);
  return s.replace(/^\s+|\s+$/g, '');
}
