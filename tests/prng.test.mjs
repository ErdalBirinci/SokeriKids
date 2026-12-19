import { test, eq, assert } from './harness.mjs';
import { createRng, hashSeed, mulberry32 } from '../js/prng.js';

test('hashSeed is deterministic and differs for different strings', () => {
  eq(hashSeed('maze:1'), hashSeed('maze:1'));
  assert(hashSeed('maze:1') !== hashSeed('maze:2'));
  eq(hashSeed(''), hashSeed(''));
});

test('mulberry32 produces the same sequence for the same seed', () => {
  const a = mulberry32(12345);
  const b = mulberry32(12345);
  for (let i = 0; i < 50; i++) eq(a(), b());
  const c = mulberry32(54321);
  assert(c() !== mulberry32(12345)());
});

test('rng helpers stay in range and shuffle is a permutation', () => {
  const rng = createRng('test');
  for (let i = 0; i < 100; i++) {
    const n = rng.int(3, 7);
    assert(n >= 3 && n <= 7 && Number.isInteger(n));
    const v = rng.next();
    assert(v >= 0 && v < 1);
  }
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const shuffled = rng.shuffle(arr);
  eq(shuffled.length, arr.length);
  eq(shuffled.slice().sort((x, y) => x - y), arr);
  eq(arr, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  eq(createRng('x').shuffle(arr), createRng('x').shuffle(arr));
});
