// Unit test entry point. Imports every *.test.mjs file that exists and runs all tests.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runAll } from './harness.mjs';

const files = [
  'content.test.mjs',
  'sanitize.test.mjs',
  'storage.test.mjs',
  'settings.test.mjs',
  'i18n.test.mjs',
  'prng.test.mjs',
  'puzzles.test.mjs',
  'art.test.mjs',
  'print.test.mjs'
];

for (const file of files) {
  if (fs.existsSync(fileURLToPath(new URL('./' + file, import.meta.url)))) {
    await import('./' + file);
  }
}

await runAll();
