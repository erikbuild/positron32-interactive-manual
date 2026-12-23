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

  assert.equal(assembly.protos.length, 3435);
  assert.equal(assembly.instances.length, 5070);
  assert.equal(assembly.instances[0].path[0], 'Positron V3.2.2 Clean v22');
  assert.equal(outsideBoards.length, 568);
});

test('no component name is left in the broken encoding', () => {
  // The export has no name with a Latin-1 letter or sign of its own, so any such character is damage.
  const broken = assembly.instances.filter(i => i.path.some(name => /[\u00a1-\u00fe]/.test(name)));

  assert.deepEqual([...new Set(broken.map(i => i.name))], []);
});

test('no component name holds a line break', () => {
  const broken = assembly.instances.filter(i => i.path.some(name => /[\u0000-\u001f]/.test(name)));

  assert.deepEqual([...new Set(broken.map(i => JSON.stringify(i.name)))], []);
});

const {drawn, reordered} = require('./support/drawn.cjs');

// The lines of `a` that `b` lacks, cut short: a part of a circuit board is thousands of solids.
const missingFrom = (a, b) => { const has = new Set(b); return a.filter(line => !has.has(line)).slice(0, 5).map(line => line.slice(0, 240)); };

test('what the chapters draw does not depend on the order in which the CAD lists its instances', () => {
  const n = assembly.instances.length;
  const asExported = drawn(assembly, {only: null});
  // A shuffle that is the same on every run.
  let seed = 20261223;
  const random = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const shuffled = Array.from({length: n}, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
  const orders = {
    reversed: Array.from({length: n}, (_, i) => n - 1 - i),
    rotated: Array.from({length: n}, (_, i) => (i + 1777) % n),
    shuffled
  };

  for (const [name, order] of Object.entries(orders)) {
    const again = drawn(reordered(assembly, order), {only: null});
    assert.deepEqual({missing: missingFrom(asExported, again), added: missingFrom(again, asExported)}, {missing: [], added: []}, `instances ${name}`);
  }
});
