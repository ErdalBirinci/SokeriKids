// Sokeri Kids verification entry point. Runs checks V1-V14 and exits non-zero on any failure.
// Usage: node scripts/verify.mjs
import { checkV1, checkV2, checkV3V6, checkV4V5 } from './checks/content-checks.mjs';
import { checkV7, checkV8, checkV13, checkV14 } from './checks/code-checks.mjs';
import { checkV10, checkV11 } from './checks/asset-checks.mjs';
import { checkV9, checkV12 } from './checks/render-checks.mjs';

const results = [];
async function run(fn) {
  try {
    const r = await fn();
    if (Array.isArray(r)) results.push(...r);
    else results.push(r);
  } catch (e) {
    results.push({ id: '??', title: 'check crashed', errors: [e && e.stack ? e.stack : String(e)] });
  }
}

await run(checkV1);
await run(checkV2);
await run(checkV3V6);
await run(checkV4V5);
await run(checkV7);
await run(checkV8);
await run(checkV9);
await run(checkV10);
await run(checkV11);
await run(checkV12);
await run(checkV13);
await run(checkV14);

results.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
let failed = 0;
let totalErrors = 0;
for (const r of results) {
  const n = r.errors.length;
  totalErrors += n;
  if (n) failed += 1;
  const status = n ? 'FAIL' : (r.skipped ? 'SKIP' : 'PASS');
  console.log('[' + status + '] ' + r.id + ' ' + r.title + (n ? ' (' + n + ' problem' + (n === 1 ? '' : 's') + ')' : '') + (r.skipped ? ' (' + r.skipped + ')' : '') + (r.info ? ' (' + r.info + ')' : ''));
  for (const e of r.errors.slice(0, 25)) console.log('   - ' + e);
  if (n > 25) console.log('   ... and ' + (n - 25) + ' more');
  for (const w of r.warnings || []) console.log('   ! ' + w);
}
console.log('\n' + (failed ? failed + ' check(s) failed, ' + totalErrors + ' problem(s).' : 'All checks passed.'));
if (failed) process.exit(1);
