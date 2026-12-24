# writing or fixing a chapter

how the chapters of the Positron V3.2 interactive manual are written and checked. each step of LDO's assembly guides is shown on the CAD model: the parts installed in that step fly into place, labelled, with the step text and tips beside them and a link to the guide step. paths are relative to the repository root. set up the build first (see the [README](../README.md)).

the method comes from the VORON Trident R2 interactive manual by Mairis Skuja (Iconic FAB), through the Prusawire interactive manual this project is copied from.

## ground rules

- follow the guide closely and never contradict it. where the CAD differs from the guide, show the CAD, say so in a note on the step, and write the difference down in the chapter's transcript
- never invent facts or instructions. there are two exceptions, both by the owner's decision: chapter 01, because the CAD has Extruder V2, which no guide documents, and the Lip Spool Holder in chapter 02, which stands where the guide has the Z top stopper. their steps are deduced from the CAD, and the transcript says for every instruction what it rests on. what the owner says of a part counts as a source, and the transcript names it as such. a fact that comes from the CAD and not from the guide goes in the transcript under "CAD vs guide". a part nothing documents appears in place with a note, and goes into `docs/guide-findings.md`
- write in our own words. LDO's guides state no license: no sentence and no picture of theirs goes into git, not in a step, not in a note, not in a transcript. hardware names, quantities and step titles are facts and are used as they are
- keep a fix inside the chapter it belongs to. a change to a shared file (`tools/catalog.cjs`, `tools/build-data.cjs`, `tools/snap.cjs`, `src/*`) affects every chapter: check the whole manual after it

## sources

| source | where | how to get it |
|---|---|---|
| guide text | `build/guide/NN.txt` | `npm run guide` downloads all ten guides. headings are marked with `#`, and every picture is a line `[picture <address>]` followed by the number of the instruction it belongs to |
| guide pictures | `build/guide/pictures/NN/` | the same command. they are webp: `sips -s format png <file> --out <file>.png` makes one viewable. look at every picture: the text alone does not say where parts go |
| CAD | `build/assembly.json` | `npm run step` (about two minutes). 74 MB, query it with node. `{protos, instances: [{proto, name, path: [...product tree], matrix, bbox: [[min], [max]]}]}` |
| CAD tree | `build/tree.txt` | `npm run tree`. the product tree with the number of solids in every branch, for orientation |
| printed part colours | the file names in [Positron3D/Positron](https://github.com/Positron3D/Positron/tree/75ac17a/Printed%20Parts%20%26%20CAD%20Models/Current%20Release%20Printed%20Parts) at `75ac17a` | each name says `Accent`, `Primary` or `Any` |

`source/` is in Git LFS: `git lfs pull --exclude=""` downloads the STEP into it. `build/` is not in git.

`npm run guide` also compares the step counts of every guide with `tools/guides.cjs` and fails when LDO has changed one. the chapters cite guide steps by number, so a changed guide means reading that chapter again.

## the model

millimetres, Z up. the printer stands deployed and does not sit at the origin.

| landmark | where |
|---|---|
| base plate | x from -319 to -50, y from -357 to -88, z from 123 to 128. the feet reach down to z = 118 |
| front | y = -357, where the front bumper is |
| back | y = -88. the Z column stands there: its extrusion is x -200 to -170, y -93 to -83, z 128 to 378 |
| left and right | seen from the front: left is x = -319, right is x = -50 |
| Y rail | along y at x = -185, z 141 to 151 |
| X rail | along x at y = -233, z 163 to 170 |
| toolhead | on the X rail, pointing up. the heatsink is z 175 to 191 |
| bed | above the toolhead, facing down. the glass is z 266 to 269 |
| touch panel | beside the printer on the right, x -6 to 83 |
| spool holders | beside the printer on the left, x -483 to -355 |

a chapter is one of LDO's guides, and the CAD tree mostly follows them:

| # | chapter | id prefix | CAD subtrees |
|---|---|---|---|
| 01 | Extruder | `ext-` | `Extruder BETA v1.1:1` without the motor and the planetary set |
| 02 | Z Column | `zcol-` | `Z-Axis Assembly:1`, and the carriage block, its board and the belt retainer of `Bed Assembly:1` |
| 03 | Z Drive | `zdrv-` | `Motion Assembly:1/Z Drive Assembly:1` |
| 04 | Bed V Holder | `vh-` | the V holder, thumbscrews, standoffs, springs and retainer rings of `Bed Assembly:1` |
| 05 | Touch Panel | `touch-` | `Touchscreen Assembly:1` |
| 06 | Toolhead | `th-` | the belt retainer block, the bottom plate and the hotend of `Toolhead Assembly:1` |
| 07 | Spool Holder | `spool-` | `Spool Holders:1` |
| 08 | Base Plate | `base-` | `Base Unit Assembly:1`, the A and B drives, the rear idler tensioner and the Y rail of `Motion Assembly:1`, the Z joint base block |
| 09 | Final Assembly | `final-` | the X rail, bearing stacks and toolhead idlers of `Motion Assembly:1`, the rest of `Toolhead Assembly:1`, the right joint plate, the extruder motor, the glass bed |
| 10 | Folding | `fold-` | none |

chapters 01 to 07 build sub-assemblies on the bench. chapters 08 and 09 carry them onto the printer.

the CAD draws one configuration, V3.2.2. where the guide offers options (two grill styles, two tension arms), draw what the CAD has and describe the alternative in a note.

## what a chapter consists of

two files.

1. **`tools/chapters/NN-name.cjs`** exports `{chapter, steps}`: the title of its guide as `tools/guides.cjs` has it, and a function that receives the helpers below, adds the chapter's parts and returns its steps in guide order. `07-spool-holder.cjs` is the pattern: read it in full
2. **`docs/transcripts/NN-name.md`**, in the style of `07-spool-holder.md`:
   - per guide step: what each picture shows, the hardware, and which step of the page covers it. in our own words
   - then **"CAD vs guide"**: every place where the CAD differs or settles something the guide leaves open, and what was chosen
   - then **"not drawn"**: items of the guide that are not in the CAD, and CAD instances left out, with the reason

### helpers (from `tools/catalog.cjs`)

| helper | meaning |
|---|---|
| `pick(re, n)` | instance indices whose `path.join('/')` matches `re`. throws unless exactly `n` are found (when `n` is given). always give `n` |
| `pickIn(subtree)` | a `pick` for one subtree, with paths written as text: `pickIn('A:1/')('B', n)` is `pick(/A:1\/B/, n)`. `pickIn('')` picks anywhere in the CAD |
| `free(re, n)` | like `pick`, but only instances no earlier part has taken and none that was left out |
| `exactly(list, n, what)` | the list, when it holds exactly `n` entries. throws otherwise and names `what`. for a pick narrowed by a filter |
| `at(re, [x, y, z])` | the instance of `re` nearest to a point |
| `center(i)`, `inside(c, i, m)`, `volume(i)`, `dist(a, b)` | geometry on instance bounding boxes |
| `over(host, i)` | whether instance `i` stands in the footprint of instance `host`: seen from above, its centre lies inside the host's box |
| `meshVolume(i)` | the volume the solid encloses, in mm³. it does not change with placement or mirroring, so it tells apart solids the CAD names alike. never choose among such solids by their position in the list |
| `smallestFirst` | comparator for `sort`: by `meshVolume`, the smallest solid first |
| `leftToRight` | comparator for `sort`: instances from the left, by the centres of their boxes to a tenth of a millimetre. those in one column follow from the front to the back, then from the bottom up |
| `frontToBack` | the same from the front. those in one row follow from left to right, then from the bottom up |
| `bottomUp` | the same from the bottom. those at one height follow from the front to the back, then from left to right |
| `add(id, name, inst, kind, extra)` | adds one part, which may span several instances. returns the id. `extra` can hold `{parent, note}` |
| `each(prefix, name, list, kind, extra)` | one part per instance, for hardware. ids are `prefix-1..n`. `extra` may be a function of the instance |
| `leaveOut(inst, reason)` | marks instances the manual does not draw: a prop, a duplicate, a printed-in support. the reason is required |
| `hostOf(i, [[partId, inst], ...])` | the smallest host whose box contains the instance's centre. use it to set `parent` |
| `part(id)` | the part record |
| `solidOf(id)` | the first instance of a part: `part(id).inst[0]` |
| `auto(ids, phase, gap, start)` | movers along each fastener's own axis. for screws and inserts only (kind `bolt` or `insert`) |
| `move(ids, [dx, dy, dz], phase, gap, start)` | movers with a fixed vector in mm: the offset the part starts from |
| `along(dir, mm)` | the offset of `mm` millimetres in the direction `dir`, to a hundredth: a vector for `move` that follows no axis |
| `carried(movers)` | the movers marked `again`, for a part an earlier step built: `carried(move(ids, vec))` |
| `slideIn(ids, host, end)` | movers for nuts that go into a slot of an upright part at its `'top'` or `'bottom'` end and slide to their place. `host` is an instance of that part. they wait in a row beyond that end |
| `guideStepIn(guideSection)` | cites steps of one section of the guide: `guideStepIn(2)('Install the Extruder', 13)` is `{section: 'Install the Extruder', guideSection: 2, guideSteps: [13]}`. spread it into a step |
| `assemblies` | sub-assemblies finished for a later chapter to carry on: `assemblies.name = [root part ids]` |
| `I` | the instances, for `I[i].name`, `I[i].path`, `I[i].bbox` |

### parts

- **hardware** gets one part per instance (`each`), so each piece can fly along its own axis. name it the way the guide does: "M3x8 SHCS", "M2.5x4x3 heat set insert", "M3 hex nut", "M3 nylock nut", "605ZZ bearing", "M3 roll-in nut"
- **printed parts:** `accent` or `primary` by the colour in the file names of the Positron repository. `Any` counts as primary. name them as the guide does, in sentence case: "Spool holder part A"
- **bought-in assemblies** the CAD models down to the component (a circuit board, a motor, a fan, a rail with its carriage, the hotend) are one part spanning all their instances
- **one guide item, several CAD solids:** one part
- **kinds:** use only these: `plate extrusion primary accent motor motion bearing rail bolt washer insert standoff spring tnut nut toolhead bed glass electronics fan panel misc`
- **ids** are short, lowercase and start with the chapter's prefix. they are unique across the whole manual
- **`parent`:** a part that sits in or on another part gets `parent`: an insert in its printed part, a screw in what it holds, a bearing on its pin. it travels with its parent and only shows while the parent shows. a parent is a part of the same chapter or of an earlier one
- **target:** every CAD instance of the chapter's subtrees ends up in a part or in `leaveOut`. `npm run build:data` prints how many instances are not accounted for, and `build/accounting.json` lists them. state the expected count on every `pick`

### steps

```js
{
  id: 'spool-caps',                       // unique, starts with the chapter prefix
  section: 'Assemble the Spool Holder',   // the title of the guide step this step belongs to
  title: 'Parts A and C',                 // short, sentence case, our own
  guideSection: 2,                        // the section of the guide, counted from 1 (the page's anchor #section-2)
  guideSteps: [1],                        // the steps in that section this step is based on, ascending (required)
  bench: [...],                           // optional: work on these parts alone, off the printer (a sub-assembly)
  shift: {ids, vec},                      // optional: move identical sub-assemblies side by side on the bench
  view: {az, el},                         // camera: az in degrees around Z (0 = from the right, 90 = from the back, -90 = from the front), el above the horizon (negative = from below)
  focus: [...],                           // optional: frame the camera on these when the step has no movers
  hide: [...],                            // optional: installed parts that cover the action and that the guide's picture leaves out. what they carry goes with them
  movers: [...auto(...), ...move(...)],
  text: ['Imperative sentences, one action each. Quantities and hardware as in the guide.'],
  notes: [{kind: 'tip' | 'warn' | 'check', title, text, link}],
  extras: [{name, qty, kind}]             // items used but not in the CAD: belts, wires, zip ties, tools
}
```

- **visibility:** a part appears from the step that moves it. in a step without `bench`, everything on the printer so far shows. in a bench step only the bench parts, what they carry, and the movers show
- **every part needs a step:** it is either moved in by exactly one step, or it is in the `bench` list of a step (the piece the work starts from)
- **carrying a finished sub-assembly on:** a part is installed by one step only, so the later step uses movers marked `again`: `carried(move(ids, vec))`. move the roots of the sub-assembly: the children follow through `parent`. the chapter that builds the sub-assembly publishes its roots in `assemblies`
- **a sub-assembly stays off the printer** until a step without `bench` moves it with `again`. every part without a parent that is built on the bench needs such a step, or it shows on the printer from the next printer step on. `tests/coverage.test.cjs` checks it
- **moving a built part again on the bench:** the same `again` movers in a bench step, for example the extruder going onto the Z column
- **a parent and its child in one step:** when both are movers in different phases, the child drifts by the parent's vector during the parent's phase. put them in separate steps, or move only the parent
- **movers:** `phase` orders the motion, phase 0 first. `gap` staggers the parts within a phase. a vector is the offset the part starts from, in mm: about 30-80 for small parts and 100-300 for large ones. the direction is the way the part is put on in reality: a screw comes from its head side, a part that slides on comes along the rail or the slot
- **granularity:** about one step per instruction of a guide step that adds parts. merge instructions that add nothing. keep `guideSteps` complete. the lists of printed parts are not steps of their own
- **text voice:** plain and direct. `text` is short imperative sentences. `notes` say what the guide warns of, in our words, and where the CAD differs
- **steps with nothing to draw** (belt routing, wiring, a check, "assembly complete"): a step with `movers: []` and `focus` on the parts involved. the text says what to do, and the guide link under the step leads to the pictures

## check your work

```bash
CHAPTERS=NN,<the chapters it builds on> BUILD_OUT=build/chNN npm run build:data    # must finish without errors. after `npm run step`, run `npm run build:hardware` first
BUILD_OUT=build/chNN node tools/snap.cjs "<chapter title>"                         # or step ids, step numbers, section names
```

`snap.cjs` writes `build/chNN/snap/NNN-<id>.png`: the start pose on the left and the end pose on the right, moving parts blue and focus parts orange.

- read every snapshot and compare it with the guide's pictures: the right parts, the right places, a sensible direction of travel, and a camera that shows the action
- a part that passes through another part on its way in is a wrong vector or a wrong `parent`. the snapshot shows only the start and the end, so think the path through. where no straight path exists, let the part appear in place (a zero vector) and say so in a tip
- compare the hardware the chapter installs with the guide step, line by line. a difference is either a mistake or an entry for "CAD vs guide"
- choose among solids the CAD names alike by geometry, and number hardware by position. `tests/chapters.test.cjs` reorders the CAD's whole instance list three ways and fails when anything a chapter draws changes

then the manual so far:

```bash
npm run build     # hardware, model, page
node --test tests/catalog.test.cjs tests/chapters.test.cjs tests/model.test.cjs tests/accounting.test.cjs tests/coverage.test.cjs
npm run serve     # http://localhost:8766/
```

`npm test` runs everything, the walk through every step in headless Chrome included.
