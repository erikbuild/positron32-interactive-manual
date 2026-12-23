// ABOUTME: Part and step catalog for the Positron V3.2 interactive manual: the helpers every
// ABOUTME: chapter uses, and the loader for the chapter modules in tools/chapters/.
//
// A chapter is a module tools/chapters/NN-name.cjs that exports {chapter, steps}: the title of
// the LDO guide it follows (tools/guides.cjs), and a function that receives the helpers, adds
// the chapter's parts and returns its steps in guide order. Chapters load in file order.
// CHAPTERS=03,04 builds only those chapters (for quick checks).
//
// Parts are picked from build/assembly.json (tools/step/convert_ocp.py) by their path in
// the STEP product tree, so the selection reads like the CAD browser. Every pick states how
// many instances it expects, and the build stops if the CAD no longer matches.
// Step order and titles follow LDO's Positron V3.2 assembly guides. `guideSection` and
// `guideSteps` hold the section of the guide and the steps in it that each step is based on.

const fs = require('fs');
const path = require('path');

function helpers(asm) {
  const I = asm.instances;
  const center = i => I[i].bbox[0].map((v, k) => (v + I[i].bbox[1][k]) / 2);
  const inside = (c, i, m = 0.5) => c.every((v, k) => v > I[i].bbox[0][k] - m && v < I[i].bbox[1][k] + m);
  const volume = i => I[i].bbox[1].reduce((s, v, k) => s * (v - I[i].bbox[0][k]), 1);
  // The volume the solid encloses (mm³), from its mesh. It does not change with where the solid
  // is placed or mirrored, so it tells apart variants the CAD names alike and stacks in one place.
  const meshVolume = i => {
    const {position: P, index: T} = asm.protos[I[i].proto];
    let six = 0;
    for (let t = 0; t < T.length; t += 3) {
      const a = 3 * T[t], b = 3 * T[t + 1], c = 3 * T[t + 2];
      six += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]);
    }
    return Math.abs(six) / 6;
  };
  const pick = (re, n) => {
    const out = I.map((_, i) => i).filter(i => re.test(I[i].path.join('/')));
    if (n !== undefined && out.length !== n) throw Error(`${re}: expected ${n} instances, found ${out.length}`);
    return out;
  };
  // The one instance of `re` nearest to a point (mm), for parts the CAD names alike.
  const at = (re, p) => pick(re).sort((a, b) => dist(center(a), p) - dist(center(b), p))[0];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

  const parts = [], used = new Set();
  const leftOut = [], omitted = new Set();
  const add = (id, name, inst, kind, extra = {}) => {
    inst = [].concat(inst);
    if (inst.some(i => i === undefined)) throw Error(`${id}: missing instance`);
    for (const i of inst) if (omitted.has(i)) throw Error(`${id}: instance ${i} was left out`);
    inst.forEach(i => used.add(i));
    parts.push({id, name, inst, kind, ...extra});
    return id;
  };
  // Like pick, but only instances no earlier part has taken (shared pools of hardware
  // can serve several chapters).
  const free = (re, n) => {
    const out = pick(re).filter(i => !used.has(i) && !omitted.has(i));
    if (n !== undefined && out.length !== n) throw Error(`${re}: expected ${n} free instances, found ${out.length}`);
    return out;
  };
  // Instances the manual deliberately does not draw (a prop, a duplicate, a variant), with the
  // reason. Every CAD instance ends up in a part or here.
  const leaveOut = (inst, reason) => {
    inst = [].concat(inst);
    if (!inst.length) throw Error(`nothing to leave out: ${reason}`);
    if (inst.some(i => i === undefined)) throw Error(`${reason}: missing instance`);
    for (const i of inst) {
      if (!reason?.trim()) throw Error(`instance ${i}: a reason is needed to leave it out`);
      if (omitted.has(i)) throw Error(`instance ${i} is already left out`);
      if (used.has(i)) throw Error(`instance ${i} is in part ${parts.find(p => p.inst.includes(i)).id} and cannot be left out`);
      omitted.add(i);
      leftOut.push({inst: i, reason});
    }
  };
  const part = id => { const p = parts.find(q => q.id === id); if (!p) throw Error(`unknown part ${id}`); return p; };
  // Hardware gets one part per instance, so each piece can travel along its own axis.
  const each = (prefix, name, list, kind, extra = {}) => list.map((i, n) => add(`${prefix}-${n + 1}`, name, i, kind, typeof extra === 'function' ? extra(i) : extra));
  // Parent = the smallest listed host whose box holds the piece's centre.
  const hostOf = (i, hosts) => {
    const h = hosts.filter(([, j]) => inside(center(i), j)).sort((a, b) => volume(a[1]) - volume(b[1]))[0];
    if (!h) throw Error(`no host for instance ${i} ${I[i].name}`);
    return h[0];
  };

  // Movers. `auto` sends a fastener along its own axis; `move` starts every part from the
  // same offset (mm). `phase` orders the motion and `gap` staggers the parts within a phase.
  const auto = (ids, phase = 0, gap = 0.08, start = 0) => ids.map((id, n) => ({id, vec: 'auto', phase, delay: start + n * gap}));
  const move = (ids, vec, phase = 0, gap = 0.1, start = 0) => [].concat(ids).map((id, n) => ({id, vec, phase, delay: start + n * gap}));

  const kinds = {
    plate: 'Machined plates and blocks', extrusion: 'Extrusion', primary: 'Printed, primary colour', accent: 'Printed, accent colour',
    motor: 'Motors', motion: 'Pulleys, idlers and gears', bearing: 'Bearings', rail: 'Linear rails',
    bolt: 'Screws', washer: 'Washers', insert: 'Heat set inserts', standoff: 'Standoffs', spring: 'Springs', tnut: 'T-nuts', nut: 'Nuts',
    toolhead: 'Hotend', bed: 'Print bed', glass: 'Glass', electronics: 'Electronics', fan: 'Fans', panel: 'Panels', misc: 'Other'
  };

  // Sub-assemblies a chapter finishes for a later chapter to carry onto the printer:
  // name -> the ids of its root parts (everything else follows through `parent`).
  const assemblies = {};

  // The instances that are in no part and were not left out.
  const unaccounted = () => I.map((_, i) => i).filter(i => !used.has(i) && !omitted.has(i));

  return {asm, I, pick, free, at, center, inside, volume, meshVolume, dist, add, each, leaveOut, leftOut, unaccounted, hostOf, part, parts, kinds, auto, move, assemblies};
}

// options.chaptersDir: where the chapter modules are (default tools/chapters).
// options.guides: the guides the chapters follow (default tools/guides.cjs).
// options.only: chapter numbers to load, as ['03', '04']; null loads all (default: CHAPTERS).
function catalog(asm, options = {}) {
  const ctx = helpers(asm);
  const dir = options.chaptersDir || path.join(__dirname, 'chapters');
  const only = options.only !== undefined ? options.only : process.env.CHAPTERS ? process.env.CHAPTERS.split(',') : null;
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^\d\d-.*\.cjs$/.test(f)).sort() : [];
  const known = options.guides || require('./guides.cjs');
  const steps = [], guides = [];
  for (const f of files) {
    if (only && !only.some(o => f.startsWith(o))) continue;
    const {chapter, steps: build} = require(path.join(dir, f));
    if (!chapter) throw Error(`${f}: no chapter title`);
    const guide = known.find(g => g.title === chapter);
    if (!guide) throw Error(`${f}: no guide titled ${chapter}`);
    guides.push({chapter, number: guide.number, url: guide.url, sections: guide.sections});
    for (const s of build(ctx)) {
      const section = guide.sections[s.guideSection - 1];
      if (!section) throw Error(`${f}: step ${s.id}: guide ${guide.number} has no section ${s.guideSection}`);
      if (!s.guideSteps?.length) throw Error(`${f}: step ${s.id}: no guide steps`);
      const beyond = s.guideSteps.findIndex(n => !(Number.isInteger(n) && n >= 1 && n <= section.steps));
      if (beyond >= 0) throw Error(`${f}: step ${s.id}: guide ${guide.number}, ${section.title} has ${section.steps} steps, not a step ${s.guideSteps[beyond]}`);
      steps.push({chapter, ...s});
    }
  }
  return {parts: ctx.parts, steps, kinds: ctx.kinds, guides, leftOut: ctx.leftOut, unaccounted: ctx.unaccounted()};
}

module.exports = Object.assign(catalog, {helpers});
