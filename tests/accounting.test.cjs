// ABOUTME: Checks the build's record of what became of every CAD instance (build/accounting.json):
// ABOUTME: each one is drawn, left out with a reason, or listed as not accounted for, and none twice.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '../build/accounting.json');
if (!fs.existsSync(file)) throw Error('build/accounting.json is missing: run `npm run build` first');
const accounting = JSON.parse(fs.readFileSync(file, 'utf8'));
const assembly = JSON.parse(fs.readFileSync(path.join(__dirname, '../build/assembly.json'), 'utf8'));

test('every CAD instance is drawn, left out or listed as not accounted for', () => {
  const {instances, drawn, leftOut, unaccounted} = accounting;

  assert.equal(instances, assembly.instances.length);
  assert.equal(drawn + leftOut.length + unaccounted.length, instances);
});

test('what is left out or not accounted for is named by its place in the CAD tree', () => {
  const paths = new Set(assembly.instances.map(i => i.path.join('/')));

  const unknown = [...accounting.leftOut.map(x => x.path), ...accounting.unaccounted].filter(p => !paths.has(p));

  assert.deepEqual(unknown, []);
});

test('everything left out has a reason', () => {
  assert.deepEqual(accounting.leftOut.filter(x => !x.reason?.trim()).map(x => x.path), []);
});
