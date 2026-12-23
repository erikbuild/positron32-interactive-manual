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

test('pickIn picks below one subtree of the CAD, from a path written as text', () => {
  const {pickIn} = catalog.helpers(assembly());

  const frame = pickIn('Frame:1/');

  assert.deepEqual(frame('bracket', 1), [BRACKET]);
  assert.deepEqual(frame(''), [PLATE, BRACKET]);
  assert.deepEqual(frame('M3x10 SHCS'), []);
  assert.throws(() => frame('plate', 2), /Frame:1\\\/plate\/: expected 2 instances, found 1/);
});

test('pickIn with an empty subtree picks anywhere in the CAD', () => {
  const {pickIn} = catalog.helpers(assembly());

  const anywhere = pickIn('');

  assert.deepEqual(anywhere('Hardware:1/M3x10 SHCS', 2), [SCREW_IN_BRACKET, SCREW_IN_PLATE]);
  assert.deepEqual(anywhere('Frame:1/' + 'bracket', 1), [BRACKET]);
});

test('exactly returns a list of the stated length and refuses any other, naming what was counted', () => {
  const {pick, exactly} = catalog.helpers(assembly());
  const inBracket = pick(/M3x10 SHCS/, 2).filter(i => i !== SCREW_IN_PLATE);

  const counted = exactly(inBracket, 1, 'screws in the bracket');

  assert.equal(counted, inBracket);
  assert.throws(() => exactly(inBracket, 2, 'screws in the bracket'), /screws in the bracket: expected 2, found 1/);
});

// The fixture assembly with its wedge moved, so that it shares a place with other instances in one direction.
const withWedgeAt = centre => {
  const asm = assembly();
  asm.instances[WEDGE].bbox = [centre.map(v => v - 3), centre.map(v => v + 3)];
  return asm;
};

test('leftToRight orders instances from the left, and those in one column from the front to the back, then from the bottom up', () => {
  const {leftToRight} = catalog.helpers(withWedgeAt([20, 10, 30]));

  const ordered = [SCREW_IN_PLATE, BRACKET, SCREW_IN_BRACKET, WEDGE, PLATE].sort(leftToRight);

  assert.deepEqual(ordered, [WEDGE, SCREW_IN_BRACKET, BRACKET, PLATE, SCREW_IN_PLATE]);
});

test('frontToBack orders instances from the front, and those in one row from left to right, then from the bottom up', () => {
  const {frontToBack} = catalog.helpers(withWedgeAt([90, 20, 3]));

  const ordered = [SCREW_IN_PLATE, PLATE, WEDGE, BRACKET, SCREW_IN_BRACKET].sort(frontToBack);

  assert.deepEqual(ordered, [SCREW_IN_BRACKET, BRACKET, WEDGE, PLATE, SCREW_IN_PLATE]);
});

test('bottomUp orders instances from the bottom, and those at one height from the front to the back, then from left to right', () => {
  const {bottomUp} = catalog.helpers(withWedgeAt([90, 20, 5]));

  const ordered = [BRACKET, SCREW_IN_PLATE, PLATE, WEDGE, SCREW_IN_BRACKET].sort(bottomUp);

  assert.deepEqual(ordered, [SCREW_IN_BRACKET, WEDGE, PLATE, SCREW_IN_PLATE, BRACKET]);
});

test('the comparators take places less than a tenth of a millimetre apart for one place', () => {
  const {leftToRight} = catalog.helpers(withWedgeAt([20.04, 10, 30]));

  const ordered = [BRACKET, SCREW_IN_BRACKET, WEDGE].sort(leftToRight);

  assert.deepEqual(ordered, [WEDGE, SCREW_IN_BRACKET, BRACKET]);
});

test('smallestFirst orders instances by the volume their solids enclose, not by the size of their boxes', () => {
  const asm = assembly();
  // A tetrahedron half as long as the wedge's stands in for the bracket's solid: it encloses 4.5, in the largest box but the plate's.
  asm.protos.push({...asm.protos[asm.instances[WEDGE].proto], name: 'chip', position: [0, 0, 0, 3, 0, 0, 0, 3, 0, 0, 0, 3]});
  asm.instances[BRACKET].proto = asm.protos.length - 1;
  const {smallestFirst} = catalog.helpers(asm);

  const ordered = [WEDGE, BRACKET, SCREW_IN_PLATE].sort(smallestFirst);

  assert.deepEqual(ordered, [SCREW_IN_PLATE, BRACKET, WEDGE]);
});

test('over tells whether an instance stands in the footprint of another, at any height', () => {
  const {over, inside, center} = catalog.helpers(assembly());

  assert.equal(over(BRACKET, SCREW_IN_BRACKET), true);
  assert.equal(over(BRACKET, SCREW_IN_PLATE), false);
  assert.equal(inside(center(BRACKET), PLATE), false);
  assert.equal(over(PLATE, BRACKET), true);
});

test('solidOf returns the first instance of a part and refuses an unknown id', () => {
  const {add, solidOf} = catalog.helpers(assembly());
  add('screws', 'M3x10 SHCS', [SCREW_IN_PLATE, SCREW_IN_BRACKET], 'bolt');

  assert.equal(solidOf('screws'), SCREW_IN_PLATE);
  assert.throws(() => solidOf('missing'), /unknown part missing/);
});

test('carried marks movers as moving a part again, and leaves the movers it was given as they are', () => {
  const {auto, move, carried} = catalog.helpers(assembly());
  const movers = [...move('a', [0, 0, 50], 1), ...auto(['b'])];

  const again = carried(movers);

  assert.deepEqual(again, [{id: 'a', vec: [0, 0, 50], phase: 1, delay: 0, again: true}, {id: 'b', vec: 'auto', phase: 0, delay: 0, again: true}]);
  assert.deepEqual(movers, [{id: 'a', vec: [0, 0, 50], phase: 1, delay: 0}, {id: 'b', vec: 'auto', phase: 0, delay: 0}]);
});

test('along gives the offset of a stated length in a direction, to a hundredth of a millimetre', () => {
  const {along} = catalog.helpers(assembly());

  assert.deepEqual(along([3, 4, 0], 10), [6, 8, 0]);
  assert.deepEqual(along([-1, 1, 0], 30), [-21.21, 21.21, 0]);
  assert.deepEqual(along([0, 0, 1], -45), [0, 0, -45]);
});

test('slideIn queues nuts beyond the end of the upright part they enter, the nut that goes in deepest nearest to it', () => {
  const {add, slideIn} = catalog.helpers(withWedgeAt([20, 20, 30]));
  add('low', 'M3 hex nut', SCREW_IN_BRACKET, 'nut');
  add('high', 'M3 hex nut', WEDGE, 'nut');
  const nuts = ['high', 'low'];

  const fromTop = slideIn(nuts, BRACKET, 'top'), fromBottom = slideIn(nuts, BRACKET, 'bottom');

  assert.deepEqual(fromTop, [{id: 'low', vec: [0, 0, 50], phase: 0, delay: 0}, {id: 'high', vec: [0, 0, 40], phase: 0, delay: 0.12}]);
  assert.deepEqual(fromBottom, [{id: 'high', vec: [0, 0, -45], phase: 0, delay: 0}, {id: 'low', vec: [0, 0, -35], phase: 0, delay: 0.12}]);
  assert.deepEqual(nuts, ['high', 'low']);
});

test('guideStepIn cites one step of a section of the guide, under the title the guide gives that step', () => {
  const {guideStepIn} = catalog.helpers(assembly());

  const installation = guideStepIn(2);

  assert.deepEqual(installation('Install the Rail', 3), {section: 'Install the Rail', guideSection: 2, guideSteps: [3]});
  assert.deepEqual(guideStepIn(1)('Parts to Print', 1), {section: 'Parts to Print', guideSection: 1, guideSteps: [1]});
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
