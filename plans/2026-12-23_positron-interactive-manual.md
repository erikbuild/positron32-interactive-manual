# positron v3.2 interactive manual: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status, 2026-12-23:** tasks 1 to 19 are done on `wip/positron-manual`: 242 steps in ten chapters since the extruder chapter was rewritten for Extruder V2, 158 tests passing, reviewed once with its findings fixed. task 20 waits for Erik. task 19's step 3, the walk through the whole manual in a browser, was done by the test that clicks through every step and by looking at single pages: Erik's own walk is still to come.

**Goal:** a static web page that plays every step of LDO's ten Positron V3.2 assembly guides on the Positron V3.2.2 CAD.

**Architecture:** the engine of the Prusawire interactive manual is copied in at `9d65b66` and adapted in five places: where a step comes from (a guide step, not a PDF page), which CAD instances are accounted for, which names are hardware, how CAD names are read, and what the page calls itself. Each LDO guide becomes one chapter module that picks parts out of the CAD product tree and describes the guide's steps. Chapters 01 to 07 build sub-assemblies on the bench, and chapters 08 and 09 carry them onto the printer.

**Tech stack:** Node 24.22.2 (CommonJS build tools, `node:test`), Python 3.12 through uv with `cadquery-ocp==8.0.1.1.0`, three.js in the browser, headless Chrome for the browser tests, Git LFS for `source/`.

**Spec:** [SPEC.md](../SPEC.md). read it first: this plan argues from it.

**Reference copy of the engine:** `/Users/erik/Code/prusawire-interactive-manual` at commit `9d65b66`. its `docs/writing-a-chapter.md` and `tools/chapters/02-rubber-feet.cjs` show the chapter method.

## global constraints

- the page draws the CAD. a difference from the guide is a note on the step and an entry under "CAD vs guide" in the chapter's transcript
- a step never says more than the guide and the CAD support. no instruction is invented. a part nothing documents appears in place, with a note, and goes on the findings list
- no sentence and no picture of LDO's goes into git. step text and tips are in our own words. the fetched guide text and pictures stay in `build/guide/`
- every `pick`, `free` and `leaveOut` states the count it expects. a count is never loosened to get a green build
- `tools/teardown/` stays byte-identical to the Prusawire copy
- files adapted from the Prusawire copy keep their changes small, so `diff` against `9d65b66` stays readable
- every code file starts with two `ABOUTME: ` comment lines. names say what a thing does. no comment refers to history
- test first: every behaviour written or changed here has a test that was seen failing
- commits: Claude commits (approved by Erik on 2026-12-23), on the branch `wip/positron-manual`. subject `prefix: lowercase imperative`, 72 characters at most. a `feat`, `fix`, `perf`, `schema` or `infra` commit carries a `Changelog:` trailer and stages its entry in `docs/CHANGELOG.md`. no `Co-Authored-By`. no hook is skipped
- no remote is added and nothing is published until Erik names the address (spec decision 13)
- Erik is the author of the step wording. Claude drafts it

## review focus

conditions the spec implies and a reader will meet. each has its test in the task named.

| # | condition | expected behaviour | test in |
|---|---|---|---|
| 1 | a part built on the bench that no later step carries onto the printer | the build of the whole manual fails: the part would show on the printer from the next printer step on | task 7, `tests/coverage.test.cjs` |
| 2 | LDO adds or removes a step in a guide | `npm run guide` reports the guide whose step counts no longer match `tools/guides.cjs`, and exits with an error | task 6 |
| 3 | a CAD name with an accented Latin letter (`Düse`, `Ø5`) | the name repair leaves it alone | task 2 |
| 4 | a re-export lists same-named solids in another order | a chapter picks the same solid | every chapter task, `tests/chapters.test.cjs` |
| 5 | a link to a step id that does not exist, and Next from the finale, which is not the last step | the start page opens without an error. Next goes on to Folding and the finale stops turning | task 8 and task 16, `tests/e2e.test.cjs` |

## file structure

| path | origin | responsibility |
|---|---|---|
| `tools/step/convert_ocp.py` | copied, 2 lines changed | STEP to `build/assembly.json` |
| `tools/step/names.py` | new | repairs component names whose Chinese text was exported in a broken encoding |
| `tools/tree.cjs` | new | prints the CAD product tree with instance counts to `build/tree.txt` |
| `tools/guides.cjs` | new | the ten LDO guides: number, title, address, sections, step counts |
| `tools/guide.cjs` | new | downloads the guides to `build/guide/` and checks their step counts against `tools/guides.cjs` |
| `tools/catalog.cjs` | copied, adapted | chapter helpers and loader. checks guide references, accounts for instances |
| `tools/hardware-names.cjs` | new | says which CAD names are hardware and which paths are bought-in assemblies |
| `tools/simplify-hardware.cjs` | copied, adapted | uses `hardware-names.cjs` |
| `tools/build-data.cjs` | copied, adapted | writes `guides` into the model and `build/accounting.json` |
| `tools/build-page.cjs`, `tools/snap.cjs`, `tools/part-source.cjs`, `tools/record-social.mjs`, `tools/teardown/` | copied | unchanged apart from names and addresses |
| `tools/chapters/01-extruder.cjs` to `10-folding.cjs` | new | one module per guide |
| `src/app.js`, `src/page.html` | copied, adapted | the guide reference under a step, the Positron's name, links and credits |
| `tests/coverage.test.cjs` | new | the whole manual covers the guides and the CAD |
| `tests/chapters.test.cjs` | new | the CAD is the pinned export. chapter choices do not depend on export order |
| `tests/hardware-names.test.cjs`, `tests/guide.test.cjs`, `tests/tree.test.cjs` | new | unit tests of the new tools |
| `tests/model.test.cjs`, `tests/e2e.test.cjs`, `tests/catalog.test.cjs`, `tests/snap.test.cjs`, `tests/repo-config.test.cjs`, fixtures | copied, adapted | as named |
| `docs/transcripts/00-whole-model.md`, `01-…` to `10-…` | new | per chapter: what each guide step shows, "CAD vs guide", "not drawn" |
| `docs/guide-findings.md` | new | where the guide disagrees with itself or the CAD |
| `docs/writing-a-chapter.md`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `CREDITS.md`, `docs/CHANGELOG.md` | rewritten | this project's |

---

## Task 1: import the engine and the repository config

**Files:**
- Create: everything under "copied" above, `AGENTS.md`, `CREDITS.md`, `docs/CHANGELOG.md`
- Modify: `package.json`, `pyproject.toml`, `.env.example`, `tests/repo-config.test.cjs`, `tests/part-source.test.cjs`

**Interfaces:**
- Produces: a working toolchain (`npm ci`, `npm run setup`), the commit hooks, `npm run step` pointing at `source/PositronV3.2.2_2026-01-26.step`

- [x] **Step 1:** on `main`, commit `.gitattributes .gitignore .lfsconfig SPEC.md plans/` as `docs: add the spec and the plan`. create and switch to `wip/positron-manual`
- [x] **Step 2:** copy the committed state of the engine, not its working tree:

```bash
git -C /Users/erik/Code/prusawire-interactive-manual archive 9d65b66 \
  .editorconfig .env.example .node-version npmrc.template Makefile LICENSE CLAUDE.md \
  package.json package-lock.json pyproject.toml uv.lock scripts src tools tests | tar -x -C .
rm tools/chapters/*.cjs tests/chapters.test.cjs
diff -r tools/teardown /Users/erik/Code/prusawire-interactive-manual/tools/teardown   # expect no output
```

- [x] **Step 3: failing test.** in `tests/repo-config.test.cjs` rename the last test to `this repository keeps the STEP export in source/ as a Git LFS pointer`, expect `tracked` to equal `['source/PositronV3.2.2_2026-01-26.step']`, and set `SOURCE_FILE` to `'source/Positron Example_Model.step'`. run `node --test tests/repo-config.test.cjs`: that test fails, because `source/` is not tracked
- [x] **Step 4:** `git add source`. run it again: passes
- [x] **Step 5:** rename. `package.json`: name `positron32-interactive-manual`, description `Interactive 3D assembly manual for the Positron V3.2, built from the Positron CAD assembly.`, the `step` script reads `source/PositronV3.2.2_2026-01-26.step`, and the contributors entry adds `Erik (erikbuild): Prusawire interactive manual, which this project is copied from`. `pyproject.toml`: name `positron32-interactive-manual-tools`, description `STEP reader for the Positron interactive manual build`. `.env.example`: the header names this project. `tests/part-source.test.cjs`: the fixture path becomes `['Printer', 'Base Unit Electronics:1', 'PV3 Mainboard:1', '=>[0:1:1:638]']` and the expected name `PV3 Mainboard`
- [x] **Step 6:** write `CREDITS.md` (the chain: Positron CAD CC BY-SA 4.0 by the Positron Team and LDO, the Trident manual by Mairis Skuja, the Prusawire interactive manual at `9d65b66`, teardown, three.js, meshoptimizer, cadquery-ocp, and that LDO's guides are cited and linked, not copied), `AGENTS.md` (what the code does not say, modelled on the Prusawire one: `source/` in LFS, chapters pinned by names and counts, `tools/teardown/` vendored, which files are adapted copies of which commit, the guide is the reference, `.claude/` not in git) and `docs/CHANGELOG.md` (heading `# changelog`)
- [x] **Step 7:** toolchain: `npm ci --ignore-scripts`, `npm run setup`, `make install-hooks`. Erik copies `npmrc.template` to `.npmrc` himself: `make preflight` fails on the npm pin audit until he does
- [x] **Step 8: verify.** `node --test tests/catalog.test.cjs tests/part-source.test.cjs tests/snap.test.cjs tests/repo-config.test.cjs tests/publish-pages.test.cjs tests/step.test.cjs tests/browser.test.cjs` passes
- [x] **Step 9:** commit `chore: import the interactive manual code from the prusawire project`

## Task 2: read the CAD

**Files:**
- Create: `tools/step/names.py`, `tools/tree.cjs`, `tests/tree.test.cjs`, `tests/chapters.test.cjs`
- Modify: `tools/step/convert_ocp.py` (`name_of`), `tests/step.test.cjs`, `package.json` (script `tree`)

**Interfaces:**
- Produces: `repaired(name: str) -> str` in `tools/step/names.py`. `tree(assembly, {depth, collapse}) -> string[]` exported by `tools/tree.cjs`. `build/assembly.json` and `build/tree.txt`

- [x] **Step 1: failing tests** in `tests/step.test.cjs`, calling `repaired` through `.venv/bin/python -c`:

```js
test('a component name whose Chinese text was exported as mis-read GBK bytes is repaired', ...)
//   repaired('Z¶èÂÖ') === 'Z惰轮'
//   repaired('Toolhead Bottom Plate (´òÓ¡Í·µ×°å)[CNC]') === 'Toolhead Bottom Plate (打印头底板)[CNC]'
//   repaired('603-ZZ£¨3*9*5£© v1') === '603-ZZ（3*9*5） v1'
test('a name with accented Latin letters or correct Chinese text is left alone', ...)
//   'Düse', 'Ø5 shaft ±0.1°', '顶杆堵头', 'M3x8 SHCS' come back unchanged
```

- [x] **Step 2:** run: fail, `names` does not exist
- [x] **Step 3:** implement `repaired`. rule: each run of two or more characters in U+00A1 to U+00FE with an even length is read as GB2312 bytes (`run.encode('latin-1').decode('gb2312')`). a run that does not decode stays as it is. `convert_ocp.py`: `name_of` returns `repaired(...)`
- [x] **Step 4:** run: pass
- [x] **Step 5: failing test** `tests/tree.test.cjs` on `tests/fixtures/assembly.cjs`:

```js
assert.deepEqual(tree(assembly(), {depth: 2}), ['Printer  [5]', '  Frame:1  [2]', '    plate  x1', '    bracket  x1', '  Hardware:1  [2]', '    M3x10 SHCS  x2', '  Tools:1  [1]', '    wedge  x1']);
assert.deepEqual(tree(assembly(), {depth: 2, collapse: /Hardware/}), [..., '  Hardware:1  [2 solids]', ...]);   // a collapsed branch is one line
```

- [x] **Step 6:** implement `tools/tree.cjs`: branches to `depth`, leaves grouped by name without their copy number (`:1`, ` (2)`, ` v3`, `.step`), a branch matching `collapse` as one line. run as a script it reads `build/assembly.json` and prints with depth 4 and collapse `/PCB|Mainboard/`. script `"tree": "node tools/tree.cjs > build/tree.txt"`
- [x] **Step 7:** `npm run step` (about 100 seconds), `npm run tree`
- [x] **Step 8: test on the real CAD** in `tests/chapters.test.cjs` (throws `build/assembly.json is missing: run \`npm run step\` first` without it):

```js
test('the CAD is the export of 2026-01-26 the chapters are pinned to', () => {
  assert.equal(assembly.protos.length, 3428);
  assert.equal(assembly.instances.length, 4996);
  assert.equal(assembly.instances[0].path[0], 'Positron V3.2.2 Clean v22');
  assert.equal(assembly.instances.filter(i => !/PCB|Mainboard/.test(i.path.slice(1, -1).join('/'))).length, 568);
});
test('no component name is left in the broken encoding', () => {
  assert.deepEqual(assembly.instances.filter(i => i.path.some(n => /[\u00a1-\u00fe]{2}/.test(n))).map(i => i.name), []);
});
```

- [x] **Step 9:** commit `feat: read the positron CAD with its component names repaired`

## Task 3: a step cites its guide step

**Files:**
- Create: `tools/guides.cjs`, `tests/fixtures/guides.cjs`, `tests/fixtures/miscited/01-miscited.cjs`, `tests/fixtures/unguided/01-unguided.cjs`
- Modify: `tools/catalog.cjs` (loader), `tools/build-data.cjs` (the `pages` check, the model), `tests/catalog.test.cjs`, `tests/snap.test.cjs`, `tests/fixtures/chapters/*.cjs`, `tests/fixtures/untitled/01-untitled.cjs`

**Interfaces:**
- Produces: `tools/guides.cjs` exports this array, as read on 2026-12-23 (section titles as LDO prints them):

```js
const guide = (number, title, slug, ...sections) => ({number, title, url: `https://ldomotion.com/guides/${slug}`, sections: sections.map(([title, steps]) => ({title, steps}))});
module.exports = [
  guide(1, 'Extruder', '1---positron-v32---extruder', ['Parts to Print', 2], ['Installation', 9]),
  guide(2, 'Z Column', '2---positron-v32---z-column', ['Parts to Print', 2], ['Installation', 14]),
  guide(3, 'Z Drive', '3---positron-v32---z-drive', ['Parts to Print', 2], ['Installation', 8]),
  guide(4, 'Bed V Holder', '4---positron-v32---bed-v-holder', ['Parts to print', 1], ['Installation', 4]),
  guide(5, 'Touch Panel', '5---positron-v32---touch-panel', ['Parts to Print', 2], ['Installation', 5]),
  guide(6, 'Toolhead', '6---positron-v32---toolhead', ['Parts to Print', 2], ['Installation', 4]),
  guide(7, 'Spool Holder', '7---positron-v32---spool-holder', ['Parts to Print', 1], ['Installation', 2]),
  guide(8, 'Base Plate', '8---positron-v32---base-plate', ['Parts to Print', 1], ['Installation', 28]),
  guide(9, 'Final Assembly', '9---positron-v32---final-assembly', ['Parts to Print', 2], ['Installation', 16]),
  guide(10, 'Folding', '10---positron-v32---folding', ['Instructions', 11])
];
```

- a chapter module is `{chapter, steps}`. `chapter` is a guide's title. a step carries `guideSection` (the section's number in the guide, from 1, which is also the page anchor `#section-N`) and `guideSteps` (step numbers in that section, ascending, at least one), in place of `pages`. `section` is the title of the guide step the step belongs to, `title` our short title for the action
- `catalog(asm, {chaptersDir, only, guides})` returns `{parts, steps, kinds, guides}`: `guides` defaults to `tools/guides.cjs` and comes back as the guides of the loaded chapters, in load order, each with `chapter` set to its title. loader errors, exact:
  - `${file}: no guide titled ${chapter}`
  - `${file}: step ${id}: guide ${number} has no section ${guideSection}`
  - `${file}: step ${id}: no guide steps`
  - `${file}: step ${id}: guide ${number}, ${sectionTitle} has ${count} steps, not a step ${n}`
- `build/model.json` gains `guides`, and its `source` is `Positron V3.2.2 CAD assembly, Positron 3D and LDO (CC BY-SA 4.0)`

- [x] **Step 1: failing tests** in `tests/catalog.test.cjs`. the fixture guides are `Frame` (guide 1, one section `Installation` with 2 steps) and `Hardware` (guide 2, sections `Parts to Print` 1 and `Installation` 3). the fixture chapters cite `guideSection: 1, guideSteps: [1]` and `guideSection: 2, guideSteps: [2, 3]`:

```js
test('chapters load in file order and tag their steps with the chapter title', ...)   // now: steps.map(s => [s.chapter, s.id, s.guideSection, s.guideSteps]) deepEqual [['Frame', 'frame-bracket', 1, [1]], ['Hardware', 'hardware-screws', 2, [2, 3]]]
test('the loader returns the guides of the loaded chapters', ...)                     // guides.map(g => [g.chapter, g.number]) deepEqual [['Frame', 1], ['Hardware', 2]]
test('a chapter whose title is no guide is refused by name', ...)                     // fixtures/unguided: /01-unguided\.cjs: no guide titled Nowhere/
test('a step that cites a step its guide does not have is refused', ...)              // fixtures/miscited: /01-miscited\.cjs: step frame-bracket: guide 1, Installation has 2 steps, not a step 3/
```

- [x] **Step 2:** run: the four fail
- [x] **Step 3:** implement in the loader of `tools/catalog.cjs`. in `tools/build-data.cjs` remove the `pages` check, take `guides` from the catalog and write it into the model with the new `source`. update the header comment of `catalog.cjs` to name LDO's guides
- [x] **Step 4:** `tests/snap.test.cjs`: the fixture step carries `guideSection: 1, guideSteps: [1]` in place of `pages: [1]`
- [x] **Step 5:** run `node --test tests/catalog.test.cjs tests/snap.test.cjs`: pass
- [x] **Step 6:** commit `feat: cite the guide step each step is based on`

## Task 4: account for every CAD instance

**Files:**
- Modify: `tools/catalog.cjs`, `tools/build-data.cjs`, `tests/catalog.test.cjs`, `tests/fixtures/chapters/02-hardware.cjs`

**Interfaces:**
- Produces: helper `leaveOut(inst, reason)`: `inst` is an instance index or a list, as `add` takes. it records instances the manual deliberately does not draw. `catalog()` also returns `leftOut: [{inst, reason}]` and `unaccounted: number[]` (instances in no part and not left out). `build-data.cjs` writes `<BUILD_OUT>/accounting.json`: `{instances, drawn, leftOut: [{path, reason}], unaccounted: [path]}`, paths joined with `/`, and logs the three counts. the build does not stop on unaccounted instances: `tests/coverage.test.cjs` does (task 7)

- [x] **Step 1: failing tests:**

```js
test('leaveOut records instances the manual does not draw, with the reason', ...)        // leaveOut(WEDGE, 'a tool, not part of the printer') -> catalog().leftOut deepEqual [{inst: WEDGE, reason: 'a tool, not part of the printer'}]
test('an instance cannot be both drawn and left out', ...)                               // add then leaveOut: /instance 4 is in part wedge and cannot be left out/. leaveOut then add: /wedge: instance 4 was left out/
test('leaveOut refuses a reason that says nothing', ...)                                 // leaveOut(WEDGE, '') throws /a reason/
test('the loader reports the instances no chapter accounts for', ...)                    // only: ['01'] -> unaccounted deepEqual [SCREW_IN_BRACKET, SCREW_IN_PLATE, WEDGE]. all chapters -> []
```

- [x] **Step 2:** run: fail
- [x] **Step 3:** implement. the fixture chapter `02-hardware.cjs` leaves the wedge out (`leaveOut(pick(/wedge/, 1), 'a tool, not part of the printer')`), so the fixture chapters together account for all five instances
- [x] **Step 4:** run: pass
- [x] **Step 5:** commit `feat: account for every CAD instance, drawn or left out`

## Task 5: hardware names and part kinds

**Files:**
- Create: `tools/hardware-names.cjs`, `tests/hardware-names.test.cjs`
- Modify: `tools/simplify-hardware.cjs`, `tools/catalog.cjs` (`kinds`), `tests/catalog.test.cjs` (the `kinds` assertion)

**Interfaces:**
- Produces: `isHardware(name: string) -> boolean` (by the placed solid's name) and `isBoughtIn(path: string) -> boolean` (by the product-tree path joined with `/`). `simplify-hardware.cjs` simplifies a solid when either is true
- `kinds`, in the order the parts list shows them:

```js
const kinds = {
  plate: 'Machined plates and blocks', extrusion: 'Extrusion', primary: 'Printed, primary colour', accent: 'Printed, accent colour',
  motor: 'Motors', motion: 'Pulleys, idlers and gears', bearing: 'Bearings', rail: 'Linear rails',
  bolt: 'Screws', washer: 'Washers', insert: 'Heat set inserts', standoff: 'Standoffs', spring: 'Springs', tnut: 'T-nuts', nut: 'Nuts',
  toolhead: 'Hotend', bed: 'Print bed', glass: 'Glass', electronics: 'Electronics', fan: 'Fans', panel: 'Panels', misc: 'Other'
};
```

- [x] **Step 1: failing tests** in `tests/hardware-names.test.cjs`, one table each:
  - hardware: `M2.5x6 FHCS v2 (4).step:1`, `Heatset Insert, Brass, M2.5x4x3 v1 (29).step:1`, `M3 Threaded Insert v1:1`, `M3 Roll-in T-Nut:3`, `M3x4.7x12 Standoff, Steel v4:1`, `693-ZZ (2):1`, `MF148ZZ:1`, `Spring 1x8x10:1`, `Thumbscrew M3x12:1`, `M3*5 Threaded Dowel GB878 v1:1`, `Washer 5*3*0.5 (4):1`, `Idler φ9*17*5mm [CNC] v3 (4):1`, `Molded spur gear 27 teeth v1 (2):1`, `M4 Nut v1 (3).step:1`, `M3 Nylock v1:1`, `M3x3 Disc Head Screw (10x0.8mm).step:1`
  - not hardware: `Extruder Main Body [3DP]:1`, `Rear Idler Tensioner Block [3DP] v6.step:1`, `Z Top Idler Block [CNC]:1`, `Base Plate [CNC]:1`, `AB Motor Plate [CNC] v6.step:1`, `1030 extruded aluminum.step:1`, `Side Panel Front Left:1`, `=>[0:1:1:114]`
  - bought-in: paths through `PV3 Mainboard:1`, `Touch Panel PCB Flat Top:1`, `PV3 Toolhead PCB V1.4_20230511 v1.step:1`, `Z Carriage PCB V1.4:1`, `LDO-42STH20-1004ASH v1.step:1`, `5015 Blower Fan v5.step:1`, `2510 Axial Fan:1`, `Hotend Assembly（热端装配体） v8.step:1`, `MGN12C-235:1`, `Linear Rail MGW9C:1`, `ECAS:1`, `Endstop:1`
  - not bought-in: `Extruder:1/Extruder Printed:1/Extruder Main Body [3DP]:1`, `Base Unit Assembly:1/Base Plate:1/Base Plate [CNC]:1`
- [x] **Step 2:** run: fail
- [x] **Step 3:** implement. starting patterns, to be tuned until the tables pass and `npm run build:hardware` leaves every `[3DP]` solid and every plate untouched: hardware `/Heat ?set|Threaded Insert|SHCS|BHCS|FHCS|Wafer Head|Disc Head|Self-tapping|Thumb ?screw|T-Nut|\bNut\b|Nylock|Washer|Standoff|Dowel|Spring|Shaft|Idler|Pulley|Gear|\d-?ZZ|Ball Bearing|^M\d(\.\d)?x\d/i` and not `/\[3DP\]|Block|Plate\b/i`. bought-in `/PCB|Mainboard|Display|CM4|Blower Fan|Axial Fan|Hotend Assembly|ECAS|Endstop|LDO-\d\dSTH|MGN\d|MGW9|Linear Rail/`
- [x] **Step 4:** run: pass. `npm run build:hardware` prints the mesh count and the triangles before and after: record both in the commit body
- [x] **Step 5:** commit `feat: simplify the positron's hardware and bought-in assemblies`

## Task 6: the guide text for chapter authors

**Files:**
- Create: `tools/guide.cjs`, `tests/guide.test.cjs`
- Modify: `package.json` (script `guide`)

**Interfaces:**
- Produces: `outline(html) -> [{title, steps: [stepTitle]}]`, `text(html) -> string` (the page as lines, each picture as a line `[picture <address>]`), `download(guides, dir) -> Promise` writing `<dir>/NN.html`, `<dir>/NN.txt` and `<dir>/pictures/NN/<file name>`. `npm run guide` downloads the guides of `tools/guides.cjs` into `build/guide/`, prints one line per guide section (`guide 2, Installation: 14 steps, expected 14`) and exits 1 when a count differs
- facts about LDO's pages the parser relies on: with the tags removed, the contents list reads `1. Parts to Print(2 steps)`, and every step is its title on one line followed by `Step N of M in this section`. a picture is an `<img>` whose `src` is `/_next/image?url=<address, URL-encoded>&w=…`, or the address itself. addresses contain spaces: encode them before fetching

- [x] **Step 1: failing unit tests** on a page written for the test in LDO's structure (two sections, three steps, two pictures, one through `/_next/image`): `outline` returns the two sections with their step titles, and `text` holds both picture lines with decoded addresses
- [x] **Step 2: failing integration test:** a local HTTP server (as `tests/browser.test.cjs` builds one) serves that page and one picture. `download` writes the three kinds of file, and reports the section whose count differs from the guide record passed in
- [x] **Step 3:** run: fail. implement with Node's `fetch`. run: pass
- [x] **Step 4:** `npm run guide`: ten guides, every section as expected. the text and the 254 pictures are in `build/guide/`
- [x] **Step 5:** commit `feat: fetch the LDO guides and check their step counts`

## the chapter loop

every chapter task (7, 9 to 17) runs this loop. `docs/writing-a-chapter.md` (written in task 7) is the full method.

1. read the guide: `build/guide/NN.txt` and every picture in `build/guide/pictures/NN/` (`sips -s format png` makes a webp viewable)
2. find the chapter's parts in `build/tree.txt` and `build/assembly.json`, by product-tree path, with counts
3. write `docs/transcripts/NN-name.md`: per guide step what its pictures show and its hardware, in our own words, and which page step covers it. then "CAD vs guide", then "not drawn"
4. write `tools/chapters/NN-name.cjs`: parts first, then steps in guide order. hardware is one part per instance. printed parts are `accent` or `primary` by the colour in the file names of `Positron3D/Positron` at `75ac17a`, folder `Printed Parts & CAD Models/Current Release Printed Parts` (`Any` counts as primary). a circuit board, a motor, a fan, a rail with its carriage, the hotend are one part each. every CAD instance of the chapter's subtrees ends in a part or in `leaveOut`
5. a guide step with nothing to draw (belts, wires, a check, "assembly complete") is a step with `movers: []` and `focus`
6. for every choice among solids the CAD names alike, add a test to `tests/chapters.test.cjs` that the choice survives a reordering of the instance list (review focus 4)
7. check:

```bash
CHAPTERS=<this chapter and the ones it builds on> BUILD_OUT=build/chNN npm run build:data   # no error
BUILD_OUT=build/chNN node tools/snap.cjs "<chapter title>"                                  # build/chNN/snap/*.png
```

   compare every snapshot with the guide's pictures: the right parts, the right place, a direction of travel the part can take, a camera that shows the action. compare the hardware each step installs with the guide step
8. gate:

```bash
npm run build
node --test tests/catalog.test.cjs tests/chapters.test.cjs tests/model.test.cjs
node --test --test-name-pattern="start page|Next reaches every step|opens by its address|names the guide step" tests/e2e.test.cjs
```

   all pass. `tests/coverage.test.cjs` and the other e2e tests are expected to fail until task 17
9. commit `feat: add chapter NN, <title>` with its changelog entry

## Task 7: the first chapter end to end (07, spool holder)

the smallest chapter, written first so that every tool runs once.

**Files:**
- Create: `tools/chapters/07-spool-holder.cjs`, `docs/transcripts/07-spool-holder.md`, `docs/writing-a-chapter.md`, `tests/coverage.test.cjs`
- Modify: `src/app.js` (the line under the step text), `tests/model.test.cjs`, `tests/e2e.test.cjs`

**Interfaces:**
- Consumes: `guides` in the model (task 3), `accounting.json` (task 4)
- Produces: `assemblies.spoolHolders`. id prefix `spool-`. the pattern every later chapter follows

**Chapter facts:** guide 7. CAD `Spool Holders:1`: two holders, each three printed bodies named alike (parts A and C accent, B primary: tell them apart by `meshVolume`, never by list order) and two `605-ZZ`. the guide's M3x10 FHCS are not in the CAD: `extras`, and an entry under "CAD vs guide". all steps are bench steps. the holders stand beside the printer in the CAD and are carried there in task 16.

- [x] **Step 1:** rewrite `tests/model.test.cjs` for this manual, keeping its invariants: step ids unique, every step has section, title and text, every part kind is in `kinds`, a part joins no earlier than its parent, a step hides only joined parts. replace the two contents tests with `every step cites a section and steps its chapter's guide has` (against `model.guides`). remove the ADXL test and the finale test
- [x] **Step 2: failing whole-manual tests** in `tests/coverage.test.cjs` (reads `build/model.json`, `build/accounting.json`, `tools/guides.cjs`):

```js
test('the chapters are LDO\'s ten guides, in LDO\'s order', ...)
test('every step of every guide\'s last section is cited by a step', ...)                       // Installation of guides 1-9, Instructions of guide 10
test('every CAD instance is drawn or left out with a reason', ...)                              // accounting.unaccounted deepEqual []
test('every part built on the bench is carried onto the printer by a later step', ...)          // a part without a parent that joins in a bench step has a later `again` mover in a step without `bench`
test('the finale is the step that completes the printer', ...)                                  // exactly one finale, id 'final-complete'
```

- [x] **Step 3: failing e2e test** in `tests/e2e.test.cjs`: `a step names the guide step it comes from and links to the guide's section`. for the first step of the model: `#step-source` reads `LDO guide ${number}, ${sectionTitle}, step ${n}` (`steps ${first}–${last}` for several) and its link is `${url}#section-${guideSection}`
- [x] **Step 4:** `src/app.js`: remove `MANUAL_URL`, add `const GUIDES = new Map(MODEL.guides.map(g => [g.chapter, g]))`, and write the source line from it
- [x] **Step 5:** run the chapter loop for chapter 07
- [x] **Step 6:** write `docs/writing-a-chapter.md` from the Prusawire one: this model's landmarks (where the base, the Z column, the front and the left are, in mm), the chapter table with id prefixes (`ext-`, `zcol-`, `zdrv-`, `vh-`, `touch-`, `th-`, `spool-`, `base-`, `final-`, `fold-`), the helpers with `leaveOut`, the step fields with `guideSection` and `guideSteps`, the kinds, the check commands
- [x] **Step 7:** the gate of the chapter loop passes
- [x] **Step 8:** commit `feat: add chapter 07, spool holder, and the guide reference on the page`

## Task 8: the page is the Positron's

**Files:**
- Modify: `src/page.html`, `src/app.js`, `tools/build-page.cjs`, `tools/record-social.mjs`, `src/assets/favicon.svg` (only if it shows another project's mark), `tests/e2e.test.cjs`

**Interfaces:**
- Produces: page title `Positron V3.2 Interactive Manual`. storage key `positron-v3-2-manual-v1`. export file names start `positron-v3-2-`. `REPO_URL` and `CANONICAL` in `tools/build-page.cjs` are empty strings

- [x] **Step 1: failing e2e tests:** the title assertion reads `Positron V3.2 Interactive Manual`. new: `an address that names no step opens the start page` (`#no-such-step`: mode `explore`, no page error). new: `the page links to LDO's guides and credits the CAD` (the about box holds links to `https://ldomotion.com/guides`, `https://github.com/Positron3D/Positron` and `https://wiki.positron3d.com`, and no text matches `/Prusawire/`)
- [x] **Step 2:** run: fail
- [x] **Step 3:** `src/page.html`: title, description, brand line (`Positron V3.2`, `Interactive Manual`, `Beta`), the explore text (a companion to LDO's assembly guides. CAD V3.2.2, export of 2026-01-26), the notice (`LDO's guide is the reference.` with the link, `Where the two differ, follow the guide.`), credits (the Positron Team and LDO, CAD under CC BY-SA 4.0. built on the Prusawire interactive manual, which is built on the VORON Trident R2 interactive manual by Mairis Skuja, Iconic FAB. teardown), help (the Positron 3D Discord and the wiki), the hint line (`from the extruder to the folded printer`), the canvas label. `src/app.js`: header comment, `PREF_KEY`, export names, captions and the SVG title (`PROJECTED FROM THE POSITRON CAD (CC BY-SA 4.0)`), `standoff` and `spring` added to the steel-tinted kinds, `EXPLORE_VIEW` set to an angle that shows the base and the Z column. `tools/build-page.cjs`: the page comment, both addresses empty. `tools/record-social.mjs`: titles and file names
- [x] **Step 4:** `npm run build`, run the e2e tests named in the chapter gate plus the three above: pass. `grep -ri prusawire src tools/build-*.cjs tools/record-social.mjs` finds only the credit lines
- [x] **Step 5:** commit `feat: name the page, its links and its credits for the positron`

## the bench chapters and the base plate

tasks 9 to 15 each run the chapter loop. their facts come from names in the product tree and the guide text. the chapter work settles what they leave open.

## Task 9: chapter 01, extruder

**Files:**
- Create: `tools/chapters/01-extruder.cjs`, `docs/transcripts/01-extruder.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 1, id prefix `ext-`.
- CAD: `Extruder BETA v1.1:1` without the motor, the planetary gears and their cover, and without two M4x10 BHCS and two M4 nuts
- publishes: `assemblies.extruder`
- to settle: the extruder is probably Extruder V2 in its thumb screw form (the public repository has `extruder_v2_main_body_m3thumbscrew`). guide 1 documents the kit's first extruder. draw the CAD in guide 1's steps, note each difference (screw sizes, inserts, the motor plate with the Z endstop), cite the wiki's Extruder V2 page in a note. guide step 4 (check the filament path) is a step without movers. all steps are bench steps

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 01, extruder`

## Task 10: chapter 04, bed V holder

**Files:**
- Create: `tools/chapters/04-bed-v-holder.cjs`, `docs/transcripts/04-bed-v-holder.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 4, id prefix `vh-`.
- CAD: in `Bed Assembly:1`: `V Holder [CNC]`, two `Thumbscrew M3x12`, two `M3x22 Standoff`, two `Spring 1x8x10`, the `bed_spring_retainer_ring` solids, two `M3x3 Disc Head Screw`
- publishes: `assemblies.vHolder`
- to settle: the guide says the standoffs arrive pre-assembled. the CAD has four retainer ring solids for two rings: look at them before naming parts. all steps are bench steps

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 04, bed V holder`

## Task 11: chapter 03, Z drive

**Files:**
- Create: `tools/chapters/03-z-drive.cjs`, `docs/transcripts/03-z-drive.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 3, id prefix `zdrv-`.
- CAD: `Motion Assembly:1/Z Drive Assembly:1`
- publishes: `assemblies.zDrive`
- to settle: guide step 1 is a diagram: a step without movers that frames the finished drive. the belt is not in the CAD. `Z Drive Main Body [3DP]` is three solids and `Z Drive Outer Housing [3DP]` two: one part each unless a solid is a printed-in support, which is left out. all steps are bench steps

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 03, Z drive`

## Task 12: chapter 05, touch panel

**Files:**
- Create: `tools/chapters/05-touch-panel.cjs`, `docs/transcripts/05-touch-panel.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 5, id prefix `touch-`.
- CAD: `Touchscreen Assembly:1`
- publishes: `assemblies.touchPanel`
- to settle: the board is one part of 3,338 solids. the Wi-Fi antenna and the SD card are `extras`. the CAD has M2.5x6 BHCS where the guide says FHCS. all steps are bench steps. the panel stands beside the printer in the CAD and is carried there in task 16

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 05, touch panel`

## Task 13: chapter 06, toolhead

**Files:**
- Create: `tools/chapters/06-toolhead.cjs`, `docs/transcripts/06-toolhead.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 6, id prefix `th-`.
- CAD: in `Toolhead Assembly:1`: the belt retainer block and its inserts, the bottom plate, the hotend assembly with its fan and four M2.5x14 wafer head screws, the screws of guide steps 1 and 3
- publishes: `assemblies.toolhead`
- to settle: the hotend arrives assembled: one part, kind `toolhead`. the fan and its screws move in guide step 2. all steps are bench steps. the rest of `Toolhead Assembly:1` belongs to task 16

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 06, toolhead`

## Task 14: chapter 02, Z column

**Files:**
- Create: `tools/chapters/02-z-column.cjs`, `docs/transcripts/02-z-column.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 2, id prefix `zcol-`.
- CAD: `Z-Axis Assembly:1` without `Z Joint Base Block [CNC]`, its M3x25 SHCS, `Z Joint Right Plate [CNC]` with its dowel, three M4 nuts and three M4x10 BHCS, and `M6x23 Thumb Screw [CNC]`. in `Bed Assembly:1`: `Z Carriage Block [CNC]`, `Z Carriage PCB V1.4:1`, `z_pcb_spacer`, `z_belt_retainer_alternative:1`, the M2.5x6 SHCS, M2.5x14 BHCS and M3x12 SHCS. the two M4x10 BHCS and two M4 nuts of the extruder
- publishes: `assemblies.zColumn`, which includes the roots of `assemblies.extruder`
- to settle: the largest bench chapter. the extruder is carried on in guide step 13 with movers marked `again`, in a bench step. `Steve Idler Latch v32` stands where the guide's tension arm does. `Lip Spool Holder:1`, `z_endstop_shim` and its M3x16 SHCS are in no guide: they appear in place in the step that completes the column, each with a note, and go on the findings list. the bed cable guide, the Z top stopper, the alignment jigs and the edge connector tool are not in the CAD by name: look at the unnamed bodies first. the thumb screw the guide uses as a locator in step 6 is installed in chapter 09

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 02, Z column`

## Task 15: chapter 08, base plate

**Files:**
- Create: `tools/chapters/08-base-plate.cjs`, `docs/transcripts/08-base-plate.md`
- Modify: `tests/chapters.test.cjs`, `docs/CHANGELOG.md`

**Chapter facts:** guide 8, id prefix `base-`.
- CAD: `Base Unit Assembly:1` without the zip tie anchor and its screw. in `Motion Assembly:1`: `A Drive Assembly:1`, `B Drive Assembly:1`, `Rear Idler Tensioner Assembly:1`, `MGN12C-235:1` and its screws. `Z Joint Base Block [CNC]` and its M3x25 SHCS
- publishes: nothing: this is the printer
- to settle: 28 guide steps. the base plate is the first mover of the chapter, and no step is a bench step except those that prepare a part off the plate (the motors in guide step 3, the front bumper in 9, the side panels in 12, the tensioner block in 19). the Z drive is carried on in guide step 7 with `again`. the mainboard and the switch board are one part each. wiring (guide step 8), the light guide strips and the power switch are steps without movers or `extras`

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** commit `feat: add chapter 08, base plate`

## Task 16: chapter 09, final assembly

**Files:**
- Create: `tools/chapters/09-final-assembly.cjs`, `docs/transcripts/09-final-assembly.md`
- Modify: `tests/e2e.test.cjs`

**Chapter facts:** guide 9, prefix `final-`. it carries on, with `again` movers in steps without `bench`: the Z column (guide step 1, with `M6x23 Thumb Screw [CNC]`), the toolhead (step 12), the bed V holder (step 14, with `Thumbscrew M6x17 [CNC]` and `Glass Bed:1`, kind `glass` for the glass), and in the completing step the touch panel and the spool holders, which stand beside the printer. it installs the right joint plate (step 2), the extruder motor with the planetary gears and cover (step 3), the zip tie anchor (step 4), `Bearing Stack - Left:1` and `- Right:1` (step 6), `Toolhead Idler - Left:1` and `- Right:1` (step 7), `MGN9C-227:1` with two standoffs and M3x8 SHCS (step 8), the fan in its housing (step 11), the top plate, bowden guide and their screws (step 12), the toolhead board, its standoffs and cover (step 13). belt routing and tensioning (steps 5, 9, 10) are steps without movers. step 9 hides the hotend, as LDO's picture does. the step for guide steps 15 and 16 has the id `final-complete` and `finale: true`, and its notes carry the guide's two tips in our words.

- [x] **Step 1: failing e2e test:** `Next from the finale goes on to Folding and the finale stops` (open `#final-complete`, click Next: the address is the first `fold-` step, `#confetti` is empty). it fails until chapter 10 exists: write it now, see it pass in task 17
- [x] **Step 2:** run the chapter loop
- [x] **Step 3:** commit `feat: add chapter 09, final assembly`

## Task 17: chapter 10, folding, and the whole-manual gate

**Files:**
- Create: `tools/chapters/10-folding.cjs`, `docs/transcripts/10-folding.md`, `docs/transcripts/00-whole-model.md`, `docs/guide-findings.md`

**Chapter facts:** guide 10, prefix `fold-`, eleven steps, none moves a part. each has `movers: []` and `focus` on the parts the guide step handles (the extruder, the glass bed, the V holder, the idler latch, the thumb screw, the toolhead and the carriage block, the Z column). a note on the first step says the page does not animate the fold and links to the guide.

- [x] **Step 1:** run the chapter loop
- [x] **Step 2:** `npm run build && npm test`: every suite passes, `tests/coverage.test.cjs` and all of `tests/e2e.test.cjs` included
- [x] **Step 3:** size. if `dist/model-*.bin` is larger than 16 MB, the chapters that add a circuit board leave out its components whose box diagonal is under 2 mm (`leaveOut(..., 'board component smaller than 2 mm')`, 4,026 solids in all), and step 2 runs again. record the size before and after in the changelog
- [x] **Step 4:** `docs/transcripts/00-whole-model.md` from `build/accounting.json`: the CAD groups, how many instances each chapter draws, every left-out group with its reason. `docs/guide-findings.md`: every "CAD vs guide" entry that is a likely error in the guide, a part the guide does not document, or a question for the Positron team
- [x] **Step 5:** commit `feat: add chapter 10, folding, and the whole-model record`

## Task 18: the documents

**Files:**
- Create: `README.md`
- Modify: `AGENTS.md`, `CREDITS.md`, `docs/CHANGELOG.md`, `.env.example`, `SPEC.md` (status line)

- [x] **Step 1:** `README.md` in the shape of the Prusawire one: what it is, links, commands (with `npm run guide` and `npm run tree`), `source/` in LFS, environment variables, key files, hooks, what the page does, how it is made, licence
- [x] **Step 2:** `AGENTS.md`: the shared-memory lines for the decisions of the spec and the measurements of this plan (the export's counts, the conversion time, the model size, the board decision)
- [x] **Step 3:** `make preflight` and `npm test` pass
- [x] **Step 4:** commit `docs: describe the project, its commands and its decisions`

## Task 19: review

- [x] **Step 1:** an independent review of the whole branch against `SPEC.md` and this plan, by a reviewer that has not seen the work (the Prusawire project used a second model at high effort)
- [x] **Step 2:** every accepted finding is fixed test first, one finding per commit
- [x] **Step 3:** walk the whole manual once in a browser: `npm run serve`, every chapter, the exploded view, one export

## Task 20: publish (waits for Erik)

- [ ] **Step 1:** Erik names the repository and the address. `REPO_URL` and `CANONICAL` in `tools/build-page.cjs` are set, with the e2e test of the source link
- [ ] **Step 2:** Erik merges `wip/positron-manual`, adds the remote and pushes. `npm run deploy` publishes `dist/`

## open while this plan runs

| item | whose | effect |
|---|---|---|
| `cp npmrc.template .npmrc` | Erik | `make preflight` fails on the npm pin audit until then |
| is the CAD's extruder Extruder V2 with the thumb screw body? | Erik | the wording of the notes in chapter 01 |
| the wording of every step | Erik | Claude drafts. a pass by Erik before the publish |
| brand colours and logo | Erik | the page keeps the engine's look until he says |
