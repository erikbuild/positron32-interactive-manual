// ABOUTME: Tests the product-tree printer (tools/tree.cjs) on the five-instance fixture assembly:
// ABOUTME: branches with their solid counts, leaves of one name grouped, and branches kept to one line.

const test = require('node:test');
const assert = require('node:assert/strict');
const tree = require('../tools/tree.cjs');
const assembly = require('./fixtures/assembly.cjs');

test('the tree lists every branch with its number of solids and groups the leaves of one name', () => {
  const lines = tree(assembly(), {depth: 2});

  assert.deepEqual(lines, [
    'Printer  [5]',
    '  Frame:1  [2]',
    '    plate  x1',
    '    bracket  x1',
    '  Hardware:1  [2]',
    '    M3x10 SHCS  x2',
    '  Tools:1  [1]',
    '    wedge  x1'
  ]);
});

test('a branch whose name matches collapse is one line', () => {
  const lines = tree(assembly(), {depth: 2, collapse: /Hardware/});

  assert.deepEqual(lines.filter(line => /Hardware|SHCS/.test(line)), ['  Hardware:1  [2 solids]']);
});

test('a branch below the depth is one line', () => {
  assert.deepEqual(tree(assembly(), {depth: 1}), ['Printer  [5]', '  Frame:1  [2 solids]', '  Hardware:1  [2 solids]', '  Tools:1  [1 solids]']);
});

test('a leaf loses the copy number, the version and the file ending the CAD adds to its name', () => {
  const asm = assembly();
  asm.instances[0].path = ['Printer', 'Frame:1', 'plate v6 (2).step:1'];
  asm.instances[1].path = ['Printer', 'Frame:1', 'plate v6 (1).step:1'];

  assert.deepEqual(tree(asm, {depth: 2}).slice(0, 3), ['Printer  [5]', '  Frame:1  [2]', '    plate  x2']);
});
