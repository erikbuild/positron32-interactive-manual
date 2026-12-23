// ABOUTME: Checks that the whole manual covers LDO's guides and the CAD: all ten chapters, every installation
// ABOUTME: step cited, every CAD instance accounted for, every bench-built part carried on, one finale.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const GUIDES = require('../tools/guides.cjs');

const build = path.join(__dirname, '../build');
if (!fs.existsSync(path.join(build, 'model.json'))) throw Error('build/model.json is missing: run `npm run build` first');
const {parts, steps} = JSON.parse(fs.readFileSync(path.join(build, 'model.json'), 'utf8'));
const accounting = JSON.parse(fs.readFileSync(path.join(build, 'accounting.json'), 'utf8'));

test('the chapters are LDO\'s ten guides, in LDO\'s order', () => {
  assert.deepEqual([...new Set(steps.map(s => s.chapter))], GUIDES.map(g => g.title));
});

test('every step of every guide\'s last section is cited by a step', () => {
  const cited = new Set(steps.flatMap(s => s.guideSteps.map(n => `${s.chapter}/${s.guideSection}/${n}`)));

  const missing = GUIDES.flatMap(g => {
    const last = g.sections.length;
    return Array.from({length: g.sections[last - 1].steps}, (_, k) => k + 1).filter(n => !cited.has(`${g.title}/${last}/${n}`)).map(n => `guide ${g.number}, ${g.sections[last - 1].title}, step ${n}`);
  });

  assert.deepEqual(missing, []);
});

test('every CAD instance is drawn or left out with a reason', () => {
  assert.deepEqual(accounting.unaccounted, []);
});

test('every part built on the bench is carried onto the printer by a later step', () => {
  // A part without a parent that joins in a bench step shows on the printer from the next
  // printer step on, unless a later step outside the bench carries it there with `again`.
  const joinsOnBench = new Map();
  steps.forEach((s, i) => {
    for (const m of s.movers) if (!m.again && !joinsOnBench.has(m.id)) joinsOnBench.set(m.id, s.bench ? i : -1);
    for (const id of s.bench || []) if (!joinsOnBench.has(id)) joinsOnBench.set(id, i);
  });
  const carried = id => steps.some((s, i) => !s.bench && i > joinsOnBench.get(id) && s.movers.some(m => m.again && m.id === id));

  const stranded = parts.filter(p => !p.parent && joinsOnBench.get(p.id) >= 0 && !carried(p.id));

  assert.deepEqual(stranded.map(p => p.id), []);
});

test('the finale is the step that completes the printer', () => {
  assert.deepEqual(steps.filter(s => s.finale).map(s => s.id), ['final-complete']);
});
