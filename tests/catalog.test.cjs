// ABOUTME: Tests for the catalog helpers chapters use to pick CAD instances and describe steps,
// ABOUTME: and for the chapter loader. Runs against a five-instance fixture assembly.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const catalog = require('../tools/catalog.cjs');
const assembly = require('./fixtures/assembly.cjs');
const guides = require('./fixtures/guides.cjs');
const {drawn, reordered} = require('./support/drawn.cjs');
const stranded = require('./support/stranded.cjs');

const chaptersDir = path.join(__dirname, 'fixtures/chapters');
const PLATE = 0, BRACKET = 1, SCREW_IN_BRACKET = 2, SCREW_IN_PLATE = 3, WEDGE = 4;

test('pick returns the instances whose tree path matches', () => {
  const {pick} = catalog.helpers(assembly());

  const screws = pick(/Hardware:1\/M3x10 SHCS/);

  assert.deepEqual(screws, [SCREW_IN_BRACKET, SCREW_IN_PLATE]);
});

test('pick refuses a count the CAD does not have', () => {
  const {pick} = catalog.helpers(assembly());

  assert.throws(() => pick(/M3x10 SHCS/, 3), /expected 3 instances, found 2/);
});

test('free leaves out instances an earlier part took', () => {
  const {add, free} = catalog.helpers(assembly());
  add('first-screw', 'M3x10 SHCS', SCREW_IN_BRACKET, 'bolt');

  const left = free(/M3x10 SHCS/);

  assert.deepEqual(left, [SCREW_IN_PLATE]);
  assert.throws(() => free(/M3x10 SHCS/, 2), /expected 2 free instances, found 1/);
});

test('at returns the instance nearest to a point', () => {
  const {at} = catalog.helpers(assembly());

  assert.equal(at(/M3x10 SHCS/, [80, 80, 0]), SCREW_IN_PLATE);
  assert.equal(at(/M3x10 SHCS/, [15, 15, 0]), SCREW_IN_BRACKET);
});

test('add records the part and refuses a missing instance', () => {
  const {add, parts} = catalog.helpers(assembly());

  const id = add('plate', 'Plate', PLATE, 'primary', {note: 'base'});

  assert.equal(id, 'plate');
  assert.deepEqual(parts, [{id: 'plate', name: 'Plate', inst: [PLATE], kind: 'primary', note: 'base'}]);
  assert.throws(() => add('ghost', 'Ghost', [undefined], 'misc'), /ghost: missing instance/);
});

test('each makes one numbered part per instance with per-instance extras', () => {
  const {each, parts} = catalog.helpers(assembly());

  const ids = each('screw', 'M3x10 SHCS', [SCREW_IN_BRACKET, SCREW_IN_PLATE], 'bolt', i => ({note: `instance ${i}`}));

  assert.deepEqual(ids, ['screw-1', 'screw-2']);
  assert.deepEqual(parts.map(p => [p.id, p.inst, p.note]), [['screw-1', [SCREW_IN_BRACKET], 'instance 2'], ['screw-2', [SCREW_IN_PLATE], 'instance 3']]);
});

test('hostOf picks the smallest host that holds the centre', () => {
  const {hostOf} = catalog.helpers(assembly());
  const hosts = [['plate', PLATE], ['bracket', BRACKET]];

  assert.equal(hostOf(SCREW_IN_BRACKET, hosts), 'bracket');
  assert.equal(hostOf(SCREW_IN_PLATE, hosts), 'plate');
  assert.throws(() => hostOf(SCREW_IN_PLATE, [['bracket', BRACKET]]), /no host for instance 3 M3x10 SHCS:2/);
});

test('meshVolume is the volume the solid encloses, wherever it is placed', () => {
  const asm = assembly();
  asm.instances[WEDGE].matrix = [0, -1, 0, 50, 1, 0, 0, 20, 0, 0, 1, 5];
  const {meshVolume} = catalog.helpers(asm);

  assert.equal(meshVolume(WEDGE), 36);
});

test('part returns the record and refuses an unknown id', () => {
  const {add, part} = catalog.helpers(assembly());
  add('plate', 'Plate', PLATE, 'primary');

  assert.equal(part('plate').name, 'Plate');
  assert.throws(() => part('missing'), /unknown part missing/);
});

test('auto staggers fasteners that travel along their own axis', () => {
  const {auto} = catalog.helpers(assembly());

  const movers = auto(['a', 'b'], 1, 0.25, 0.5);

  assert.deepEqual(movers, [{id: 'a', vec: 'auto', phase: 1, delay: 0.5}, {id: 'b', vec: 'auto', phase: 1, delay: 0.75}]);
});

test('move gives every part the same start offset, for one id or several', () => {
  const {move} = catalog.helpers(assembly());

  assert.deepEqual(move('a', [0, 0, 50]), [{id: 'a', vec: [0, 0, 50], phase: 0, delay: 0}]);
  assert.deepEqual(move(['a', 'b'], [10, 0, 0], 2, 0.5), [{id: 'a', vec: [10, 0, 0], phase: 2, delay: 0}, {id: 'b', vec: [10, 0, 0], phase: 2, delay: 0.5}]);
});

test('chapters load in file order and tag their steps with the chapter title', () => {
  const {parts, steps, kinds} = catalog(assembly(), {chaptersDir, guides, only: null});

  assert.deepEqual(steps.map(s => [s.chapter, s.id, s.guideSection, s.guideSteps]), [['Frame', 'frame-bracket', 1, [1]], ['Hardware', 'hardware-screws', 2, [2, 3]]]);
  assert.deepEqual(parts.map(p => [p.id, p.parent]), [['plate', undefined], ['bracket', 'plate'], ['screw-1', 'bracket'], ['screw-2', 'plate']]);
  assert.equal(kinds.bolt, 'Screws');
});

test('a chapter names a finished sub-assembly for later chapters through assemblies', () => {
  const {steps} = catalog(assembly(), {chaptersDir, guides, only: null});

  assert.deepEqual(steps.find(s => s.id === 'hardware-screws').focus, ['plate']);
});

test('only limits the build to the named chapters', () => {
  const {parts, steps} = catalog(assembly(), {chaptersDir, guides, only: ['01']});

  assert.deepEqual(steps.map(s => s.id), ['frame-bracket']);
  assert.deepEqual(parts.map(p => p.id), ['plate', 'bracket']);
});

test('the CHAPTERS environment variable names the chapters when only is not given', t => {
  process.env.CHAPTERS = '01';
  t.after(() => { delete process.env.CHAPTERS; });

  const {steps} = catalog(assembly(), {chaptersDir, guides});

  assert.deepEqual(steps.map(s => s.id), ['frame-bracket']);
});

test('a chapter file without a chapter title is refused by name', () => {
  const untitled = path.join(__dirname, 'fixtures/untitled');

  assert.throws(() => catalog(assembly(), {chaptersDir: untitled, guides, only: null}), /01-untitled\.cjs: no chapter title/);
});

test('the loader returns the guides of the loaded chapters, in load order', () => {
  const all = catalog(assembly(), {chaptersDir, guides, only: null}).guides;
  const first = catalog(assembly(), {chaptersDir, guides, only: ['01']}).guides;

  assert.deepEqual(all.map(g => [g.chapter, g.number, g.url, g.sections.map(s => s.title)]), [
    ['Frame', 1, 'https://guides.example/frame', ['Installation']],
    ['Hardware', 2, 'https://guides.example/hardware', ['Parts to Print', 'Installation']]
  ]);
  assert.deepEqual(first.map(g => g.chapter), ['Frame']);
});

test('a chapter whose title is no guide is refused by name', () => {
  const unguided = path.join(__dirname, 'fixtures/unguided');

  assert.throws(() => catalog(assembly(), {chaptersDir: unguided, guides, only: null}), /01-unguided\.cjs: no guide titled Nowhere/);
});

const miscited = path.join(__dirname, 'fixtures/miscited');

test('a step that cites a step its guide section does not have is refused', () => {
  assert.throws(() => catalog(assembly(), {chaptersDir: miscited, guides, only: ['01']}), /01-step-beyond\.cjs: step frame-bracket: guide 1, Installation has 2 steps, not a step 3/);
});

test('a step that cites a section its guide does not have is refused', () => {
  assert.throws(() => catalog(assembly(), {chaptersDir: miscited, guides, only: ['02']}), /02-no-section\.cjs: step frame-bracket: guide 1 has no section 2/);
});

test('a step that cites no guide step is refused', () => {
  assert.throws(() => catalog(assembly(), {chaptersDir: miscited, guides, only: ['03']}), /03-no-steps\.cjs: step frame-bracket: no guide steps/);
});

test('tools/guides.cjs holds LDO\'s ten guides with the number of steps in each section', () => {
  assert.deepEqual(require('../tools/guides.cjs').map(g => [g.number, g.title, g.sections.map(s => s.steps)]), [
    [1, 'Extruder', [2, 9]], [2, 'Z Column', [2, 14]], [3, 'Z Drive', [2, 8]], [4, 'Bed V Holder', [1, 4]], [5, 'Touch Panel', [2, 5]],
    [6, 'Toolhead', [2, 4]], [7, 'Spool Holder', [1, 2]], [8, 'Base Plate', [1, 28]], [9, 'Final Assembly', [2, 16]], [10, 'Folding', [11]]
  ]);
});

test('leaveOut records each instance the manual does not draw, with the reason', () => {
  const {leaveOut, leftOut} = catalog.helpers(assembly());

  leaveOut(WEDGE, 'a tool, not part of the printer');
  leaveOut([SCREW_IN_BRACKET, SCREW_IN_PLATE], 'spare screws');

  assert.deepEqual(leftOut, [
    {inst: WEDGE, reason: 'a tool, not part of the printer'},
    {inst: SCREW_IN_BRACKET, reason: 'spare screws'},
    {inst: SCREW_IN_PLATE, reason: 'spare screws'}
  ]);
});

test('an instance that is drawn cannot be left out', () => {
  const {add, leaveOut} = catalog.helpers(assembly());
  add('wedge', 'Wedge', WEDGE, 'misc');

  assert.throws(() => leaveOut(WEDGE, 'a tool'), /instance 4 is in part wedge and cannot be left out/);
});

test('an instance that was left out cannot be drawn or left out again', () => {
  const {add, leaveOut} = catalog.helpers(assembly());
  leaveOut(WEDGE, 'a tool');

  assert.throws(() => add('wedge', 'Wedge', WEDGE, 'misc'), /wedge: instance 4 was left out/);
  assert.throws(() => leaveOut(WEDGE, 'a tool'), /instance 4 is already left out/);
});

test('leaveOut refuses a reason that says nothing', () => {
  const {leaveOut} = catalog.helpers(assembly());

  assert.throws(() => leaveOut(WEDGE, ''), /instance 4: a reason is needed to leave it out/);
  assert.throws(() => leaveOut(WEDGE, '   '), /instance 4: a reason is needed to leave it out/);
});

test('free leaves out instances that were left out', () => {
  const {leaveOut, free} = catalog.helpers(assembly());
  leaveOut(SCREW_IN_BRACKET, 'a spare screw');

  assert.deepEqual(free(/M3x10 SHCS/), [SCREW_IN_PLATE]);
});

test('the loader reports what the chapters left out and the instances no chapter accounts for', () => {
  const all = catalog(assembly(), {chaptersDir, guides, only: null});
  const first = catalog(assembly(), {chaptersDir, guides, only: ['01']});

  assert.deepEqual(all.leftOut, [{inst: WEDGE, reason: 'a tool, not part of the printer'}]);
  assert.deepEqual(all.unaccounted, []);
  assert.deepEqual(first.leftOut, []);
  assert.deepEqual(first.unaccounted, [SCREW_IN_BRACKET, SCREW_IN_PLATE, WEDGE]);
});

test('the part kinds are the Positron\'s, in the order the parts list shows them', () => {
  const {kinds} = catalog.helpers(assembly());

  assert.deepEqual(Object.keys(kinds), [
    'plate', 'extrusion', 'primary', 'accent', 'motor', 'motion', 'bearing', 'rail', 'bolt', 'washer', 'insert', 'standoff', 'spring',
    'tnut', 'nut', 'toolhead', 'bed', 'glass', 'electronics', 'fan', 'panel', 'misc'
  ]);
  assert.equal(kinds.plate, 'Machined plates and blocks');
  assert.equal(kinds.motion, 'Pulleys, idlers and gears');
});

// The fixture assembly with its two screws listed the other way round.
const SCREWS_SWAPPED = [PLATE, BRACKET, SCREW_IN_PLATE, SCREW_IN_BRACKET, WEDGE];

test('drawn describes the same manual when a chapter chooses solids by where they are', () => {
  const options = {chaptersDir, guides, only: null};

  assert.deepEqual(drawn(reordered(assembly(), SCREWS_SWAPPED), options), drawn(assembly(), options));
});

test('drawn tells apart a manual whose chapter takes a solid by its position in the CAD list', () => {
  const options = {chaptersDir: path.join(__dirname, 'fixtures/ordered'), guides, only: null};

  assert.notDeepEqual(drawn(reordered(assembly(), SCREWS_SWAPPED), options), drawn(assembly(), options));
});

test('drawn names parts, what moves in a step, and what is left out, each by the place of its solids', () => {
  const lines = drawn(assembly(), {chaptersDir, guides, only: null});

  assert.ok(lines.includes('part|Bracket|accent||[[10,10,0],[30,30,40]]|on [[0,0,0],[100,100,10]]'), lines.join('\n'));
  assert.ok(lines.includes('frame-bracket|moves|[[10,10,0],[30,30,40]]|[0,0,50]|0|'), lines.join('\n'));
  assert.ok(lines.includes('frame-bracket|bench|[[0,0,0],[100,100,10]]'), lines.join('\n'));
  assert.ok(lines.includes('left out|a tool, not part of the printer|[[0,0,0],[6,6,6]]'), lines.join('\n'));
});

test('a step that cites something that is not a step number is refused', () => {
  assert.throws(() => catalog(assembly(), {chaptersDir: miscited, guides, only: ['04']}), /04-undefined-step\.cjs: step frame-bracket: guide 1, Installation has 2 steps, not a step undefined/);
});

test('leaveOut refuses to be given nothing', () => {
  const {leaveOut} = catalog.helpers(assembly());

  assert.throws(() => leaveOut([], 'a tool'), /nothing to leave out: a tool/);
  assert.throws(() => leaveOut(undefined, 'a tool'), /a tool: missing instance/);
  assert.throws(() => leaveOut([WEDGE, undefined], 'a tool'), /a tool: missing instance/);
});

// A manual of one sub-assembly: the base is the bench part, the lid moves onto it, and the
// last step is on the printer.
const benchBuilt = lastMovers => ({
  parts: [{id: 'base'}, {id: 'lid', parent: 'base'}, {id: 'plate'}],
  steps: [
    {id: 'plate', movers: [{id: 'plate'}]},
    {id: 'lid', bench: ['base'], movers: [{id: 'lid'}]},
    {id: 'last', movers: lastMovers}
  ]
});

test('stranded names a bench-built part that no later printer step carries on', () => {
  assert.deepEqual(stranded(benchBuilt([])), ['base']);
});

test('stranded passes a bench-built part that a later printer step moves with again', () => {
  assert.deepEqual(stranded(benchBuilt([{id: 'base', again: true}])), []);
});

test('stranded does not take a move on the bench, or a plain move, for carrying a part on', () => {
  const onBench = benchBuilt([]);
  onBench.steps[2] = {id: 'last', bench: ['base'], movers: [{id: 'base', again: true}]};

  assert.deepEqual(stranded(onBench), ['base']);
  assert.deepEqual(stranded(benchBuilt([{id: 'lid', again: true}])), ['base']);
});
