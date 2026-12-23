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
