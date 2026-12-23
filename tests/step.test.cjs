// ABOUTME: Tests the STEP reader, tools/step/convert_ocp.py, on a STEP of one box written by OpenCascade.
// ABOUTME: Needs the Python environment from `npm run setup`.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const python = path.join(root, '.venv/bin/python');
const CONVERT = path.join(root, 'tools/step/convert_ocp.py');
if (!fs.existsSync(python)) throw Error('.venv/bin/python is missing: run `npm run setup` first');

// Writes a STEP holding a single 10 x 20 x 30 mm box with a corner at the origin.
const WRITE_BOX = `
import sys
from OCP.BRepPrimAPI import BRepPrimAPI_MakeBox
from OCP.STEPControl import STEPControl_Writer, STEPControl_AsIs
from OCP.IFSelect import IFSelect_RetDone
writer = STEPControl_Writer()
writer.Transfer(BRepPrimAPI_MakeBox(10.0, 20.0, 30.0).Shape(), STEPControl_AsIs)
if writer.Write(sys.argv[1]) != IFSelect_RetDone: raise SystemExit('STEP write failed')
`;

// An empty directory that is removed when the test ends.
function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'step-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  return dir;
}

// Asserts that a converter output describes the one box of WRITE_BOX.
function assertOneBox(file) {
  const {protos, instances} = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.equal(protos.length, 1);
  assert.equal(instances.length, 1);
  assert.deepEqual(instances[0].bbox, [[0, 0, 0], [10, 20, 30]]);
}

test('the STEP reader writes its output into a folder that does not exist yet', t => {
  const dir = scratch(t);
  const step = path.join(dir, 'box.step');
  const out = path.join(dir, 'not-yet', 'assembly.json');
  execFileSync(python, ['-c', WRITE_BOX, step], {stdio: 'pipe'});

  execFileSync(python, [CONVERT, step, out], {stdio: 'pipe'});

  assertOneBox(out);
});

test('the STEP reader writes an output named without a folder into the current folder', t => {
  const dir = scratch(t);
  execFileSync(python, ['-c', WRITE_BOX, 'box.step'], {cwd: dir, stdio: 'pipe'});

  execFileSync(python, [CONVERT, 'box.step', 'assembly.json'], {cwd: dir, stdio: 'pipe'});

  assertOneBox(path.join(dir, 'assembly.json'));
});

// Writes a STEP holding the six faces of a 10 x 20 x 30 mm box as a surface body: a shell, no solid.
const WRITE_SHELL = `
import sys
from OCP.BRepPrimAPI import BRepPrimAPI_MakeBox
from OCP.STEPControl import STEPControl_Writer, STEPControl_ShellBasedSurfaceModel
from OCP.IFSelect import IFSelect_RetDone
writer = STEPControl_Writer()
writer.Transfer(BRepPrimAPI_MakeBox(10.0, 20.0, 30.0).Shell(), STEPControl_ShellBasedSurfaceModel)
if writer.Write(sys.argv[1]) != IFSelect_RetDone: raise SystemExit('STEP write failed')
`;

test('a body that is a surface and not a solid is read from its faces', t => {
  const dir = scratch(t);
  const step = path.join(dir, 'shell.step');
  const out = path.join(dir, 'assembly.json');
  execFileSync(python, ['-c', WRITE_SHELL, step], {stdio: 'pipe'});

  execFileSync(python, [CONVERT, step, out], {stdio: 'pipe'});

  const {protos, instances} = JSON.parse(fs.readFileSync(out, 'utf8'));
  assert.equal(instances.length, 1);
  assert.deepEqual(instances[0].bbox, [[0, 0, 0], [10, 20, 30]]);
  assert.equal(protos[0].faces.length, 6);
});

// What tools/step/names.py makes of a component name. The name travels as JSON both ways, so
// no character depends on the terminal's encoding.
function repaired(name) {
  const script = 'import json, sys\nsys.path.insert(0, sys.argv[1])\nfrom names import repaired\nprint(json.dumps(repaired(json.loads(sys.argv[2]))))';
  return JSON.parse(execFileSync(python, ['-B', '-c', script, path.dirname(CONVERT), JSON.stringify(name)], {encoding: 'utf8', stdio: 'pipe'}));
}

test('a component name whose Chinese text was exported as mis-read GBK bytes is repaired', () => {
  assert.equal(repaired('Z¶èÂÖ'), 'Z惰轮');
  assert.equal(repaired('Toolhead Bottom Plate (´òÓ¡Í·µ×°å)[CNC]'), 'Toolhead Bottom Plate (打印头底板)[CNC]');
  assert.equal(repaired('603-ZZ£¨3*9*5£© v1'), '603-ZZ（3*9*5） v1');
  assert.equal(repaired('Idler ¦Õ9*17*5mm [CNC]'), 'Idler φ9*17*5mm [CNC]');
  assert.equal(repaired('ÈíÅÅÏßÍ\u00adÌõ'), '软排线铜条');
});

test('a name with accented Latin letters or correct Chinese text is left alone', () => {
  for (const name of ['Düse', 'Ø5 shaft ±0.1°', '顶杆堵头', 'M3x8 SHCS']) assert.equal(repaired(name), name);
});

test('accented Latin letters that stand next to each other are left alone', () => {
  for (const name of ['Größe 5', 'Piñón 20T', 'Maß 45°±1°', 'Entrée éé']) assert.equal(repaired(name), name);
});

test('a name is repaired as a whole or not at all', () => {
  // The second run has an odd length, so the name is not GB2312 read as Latin-1.
  assert.equal(repaired('´òÓ¡ 45°'), '´òÓ¡ 45°');
});

test('a line break the export left inside a name is dropped', () => {
  assert.equal(repaired('\nPlanetary_Gear'), 'Planetary_Gear');
  assert.equal(repaired('Planetary_\r\nGearbox_Cover'), 'Planetary_Gearbox_Cover');
});
