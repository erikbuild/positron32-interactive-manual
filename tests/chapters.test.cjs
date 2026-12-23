// ABOUTME: Tests the chapter modules against the CAD (build/assembly.json): the CAD is the export the
// ABOUTME: chapters are pinned to, and choices among solids the CAD names alike do not depend on its order.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '../build/assembly.json');
if (!fs.existsSync(file)) throw Error('build/assembly.json is missing: run `npm run step` first');
const assembly = JSON.parse(fs.readFileSync(file, 'utf8'));

test('the CAD is the export of 2026-01-26 the chapters are pinned to', () => {
  const outsideBoards = assembly.instances.filter(i => !/PCB|Mainboard/.test(i.path.slice(1, -1).join('/')));

  assert.equal(assembly.protos.length, 3428);
  assert.equal(assembly.instances.length, 4996);
  assert.equal(assembly.instances[0].path[0], 'Positron V3.2.2 Clean v22');
  assert.equal(outsideBoards.length, 568);
});

test('no component name is left in the broken encoding', () => {
  const broken = assembly.instances.filter(i => i.path.some(name => /[\u00a1-\u00fe]{2}/.test(name)));

  assert.deepEqual([...new Set(broken.map(i => i.name))], []);
});

test('no component name holds a line break', () => {
  const broken = assembly.instances.filter(i => i.path.some(name => /[\u0000-\u001f]/.test(name)));

  assert.deepEqual([...new Set(broken.map(i => JSON.stringify(i.name)))], []);
});

const catalog = require('../tools/catalog.cjs');

// The solid a part is made of, named by its mesh, which stays the same when instances move in the list.
const protoOf = (asm, partId) => asm.instances[catalog(asm, {only: null}).parts.find(p => p.id === partId).inst[0]].proto;
// The assembly with the instances at `positions` put in the given order: order[to] = from.
const reordered = (positions, order) => {
  const instances = [...assembly.instances];
  order.forEach((from, to) => { instances[positions[to]] = assembly.instances[positions[from]]; });
  return {...assembly, instances};
};

test('the three printed parts of a spool holder are the same whatever order the CAD lists them in', () => {
  const bodies = assembly.instances.map((x, i) => i).filter(i => /Spool Holders:1\/PV3 Portable Spool Holder \[3DP\] v2\.step:1\/PV3 Portable Spool Holder \[3DP\]/.test(assembly.instances[i].path.join('/')));
  assert.equal(bodies.length, 3);
  const ids = ['spool-a-2', 'spool-b-2', 'spool-c-2'];
  const asExported = ids.map(id => protoOf(assembly, id));

  for (const order of [[2, 1, 0], [1, 2, 0], [2, 0, 1]]) {
    assert.deepEqual(ids.map(id => protoOf(reordered(bodies, order), id)), asExported, `order ${order}`);
  }
});
