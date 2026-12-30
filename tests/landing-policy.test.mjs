import test from 'node:test';
import assert from 'node:assert/strict';
import { canReuse, renewalDue } from '../scripts/landing-policy.mjs';

test('renew only inside the final ten minutes of a live lease', () => {
  for (const minutes of [34, 10, 0, -1]) assert.equal(renewalDue(minutes * 60000), false);
  assert.equal(renewalDue(9 * 60000), true);
});

test('only an exact tree, base and complete ordered set of passes can stand', () => {
  for (const n of [40, 64]) {
    const tree = 'a'.repeat(n), base = 'b'.repeat(n);
    const prefix = tree + '\nbase: ' + base + '\n';
    const full = prefix + 'pass: full\n';
    const both = full + 'pass: postgres\n';
    const required = ['full', 'postgres'];
    assert.ok(canReuse(full, tree, base, ['full']));
    assert.ok(canReuse(both, tree, base, required));
    for (const record of [null, '', prefix, full, both.replace(tree, base), both.replace(base, tree),
      both + 'pass: postgres\n', both + 'base: ' + base + '\n', full + 'skip: postgres\n',
      both + 'fail: full\n', prefix + 'pass: postgres\npass: full\n']) {
      assert.equal(canReuse(record, tree, base, required), false);
    }
    assert.equal(canReuse(prefix, tree, base, []), false);
    assert.equal(canReuse(full + 'pass: full\n', tree, base, ['full', 'full']), false);
  }
});
