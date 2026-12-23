// ABOUTME: Checks the built model (build/model.json) for what holds in every build, of one chapter or of all:
// ABOUTME: guide references, step ids and text, part kinds, parents, and what a step hides.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const GUIDES = require('../tools/guides.cjs');

const file = path.join(__dirname, '../build/model.json');
if (!fs.existsSync(file)) throw Error('build/model.json is missing: run `npm run build` first');
const model = JSON.parse(fs.readFileSync(file, 'utf8'));
const {parts, steps, kinds, guides} = model;

// The step at which every part joins the build: the step that moves it in, or its first bench step.
function joinSteps() {
  const joins = new Map();
  steps.forEach((s, i) => {
    for (const m of s.movers) if (!m.again && !joins.has(m.id)) joins.set(m.id, i);
    for (const id of s.bench || []) if (!joins.has(id)) joins.set(id, i);
  });
  return joins;
}

test('the guides in the model are LDO\'s, one for each chapter that has steps', () => {
  const expected = [...new Set(steps.map(s => s.chapter))].map(chapter => { const {title, ...guide} = GUIDES.find(g => g.title === chapter); return {chapter, ...guide}; });

  assert.deepEqual(guides, expected);
});

test('every step cites a section and steps its chapter\'s guide has, in ascending order', () => {
  const byChapter = new Map(guides.map(g => [g.chapter, g]));

  const wrong = steps.filter(s => {
    const section = byChapter.get(s.chapter)?.sections[s.guideSection - 1];
    return !section || !s.guideSteps?.length || s.guideSteps.some((n, k) => n < 1 || n > section.steps || k && n <= s.guideSteps[k - 1]);
  });

  assert.deepEqual(wrong.map(s => `${s.id}: section ${s.guideSection}, steps ${s.guideSteps}`), []);
});

test('step ids are unique, because each is a link address', () => {
  const seen = new Set(), repeated = steps.map(s => s.id).filter(id => seen.size === seen.add(id).size);

  assert.deepEqual(repeated, []);
});

test('every step has a section, a title and text', () => {
  const incomplete = steps.filter(s => !s.section || !s.title || !s.text?.length || s.text.some(t => !t.trim()));

  assert.deepEqual(incomplete.map(s => s.id), []);
});

test('every part has a kind the parts list can name', () => {
  const unknown = parts.filter(p => !kinds[p.kind]);

  assert.deepEqual(unknown.map(p => `${p.id}: ${p.kind}`), []);
});

test('a part joins the build no earlier than the part that carries it', () => {
  const joins = joinSteps();

  const early = parts.filter(p => p.parent && joins.get(p.id) < joins.get(p.parent));

  assert.deepEqual(early.map(p => `${p.id} (step ${joins.get(p.id) + 1}) before ${p.parent} (step ${joins.get(p.parent) + 1})`), []);
});

test('a step hides only parts that have joined the build by then', () => {
  const joins = joinSteps();

  const early = steps.flatMap((s, i) => (s.hide || []).filter(id => !(joins.get(id) < i)).map(id => `${s.id} hides ${id}`));

  assert.deepEqual(early, []);
});
