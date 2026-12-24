# positron v3.2 interactive manual: spec

status: **agreed by Erik on 2026-12-23** ("spec is fine") and built the same day. it stands at 245
steps in ten chapters. the implementation plan is
[plans/2026-12-23_positron-interactive-manual.md](plans/2026-12-23_positron-interactive-manual.md).
what the chapter work found is in [docs/guide-findings.md](docs/guide-findings.md).

a call marked **(Claude's call)** was made by Claude and accepted with the spec. Erik can
still overturn it. the questions he has not answered in so many words are collected under
[open for Erik](#open-for-erik): until he does, what Claude assumed there stands. facts below
were measured on 2026-12-23 from the STEP in `source/`, LDO's guide pages and the wiki.

## what it is

an animated 3D companion to LDO's Positron V3.2 assembly guides, built the way the
[Prusawire interactive manual](https://github.com/erikbuild/prusawire-interactive-manual)
is: a static web page that plays every assembly step on the Positron CAD model. the parts of a
step fly into place, labelled, with the step text and tips beside them and a link to the guide
step they come from. no install.

## who it is for **(Claude's call)**

people building an LDO Positron V3.2 kit, with LDO's guide open beside it. LDO's guide stays
the reference: where the two differ, the builder follows the guide (but for Extruder V2 and
the Lip Spool Holder, which LDO's guides do not cover: decision 4). the page adds what the
guide's still pictures cannot show: which part goes where, from which side, in which order.

the other reading is that this page becomes the V3.2.2 assembly manual the wiki does not have
yet (its assembly pages are placeholders, and Getting Started sends builders to LDO). that
would change the chapter order, let steps carry instructions no guide has, and make Erik the
author of new instruction text. it is not what this spec describes.

## sources

| source | pinned at | used for | licence |
|---|---|---|---|
| `source/PositronV3.2.2_2026-01-26.step` | Fusion export, 2026-01-26. root component `Positron V3.2.2 Clean v22`. 398 MB (380 MiB) | all 3D geometry | CC BY-SA 4.0, as the README of [Positron3D/Positron](https://github.com/Positron3D/Positron) states for hardware |
| LDO's guides `1 - Positron V3.2 - Extruder` to `10 - Positron V3.2 - Folding` at https://ldomotion.com/guides | read 2026-12-23. the pages carry no version and no date | step order, step titles, what each step installs, tips | none stated. the pages say "© 2026 LDO Motion Co.,Ltd." |
| https://wiki.positron3d.com (30 pages) | read 2026-12-23 | the Z endstop wiring, the changelog that names the V3.2.2 parts, the terms "deployed" and "folded", tools and supplies | CC BY-SA 4.0, as the same README states for documentation |
| [Positron3D/Positron](https://github.com/Positron3D/Positron), `Printed Parts & CAD Models` | commit `75ac17a` (2026-09-19) | which printed parts are accent colour and which primary, from the file names | CC BY-SA 4.0 |
| `erikbuild/prusawire-interactive-manual` | commit `9d65b66` | viewer, STEP converter, build tools, catalog helpers, tests, repository config | GPL-3.0 |

LDO's site also lists an unnumbered `Positron V3.2 - Spool Holder` guide with the same three
steps as guide 7. it is not used.

## goals

- every installation step of LDO guides 1 to 9 is shown on the CAD, in LDO's order
- guide 10 (folding) is shown as steps that point at the parts involved
- every step names the guide, section and step it is based on, and links to the guide page
- every CAD instance is accounted for: moved in by a step, or listed as not drawn with the
  reason. (as first written: the 568 instances outside the circuit boards. the boards are
  drawn as one part each, so all 5,070 are covered)
- a transcript per chapter records what each guide step shows, every place the CAD differs
  from the guide, and what is not drawn
- one list of findings for the Positron team and LDO: where the guide disagrees with itself
  or with the CAD
- the page does everything the Prusawire page does: steps, exploded view, parts panel,
  display options, exports, deep links
- unit, integration and end-to-end tests, as in the Prusawire project

## not in this version

- wiring diagrams, firmware and software setup. those steps link to the wiki and to
  [LDO's hardware repository](https://github.com/MotorDynamicsLab/PositronHardware/tree/master/PositronV3.2)
- sourcing, the BOM, print settings
- an animated fold: the Z column rotating down onto the base **(Claude's call)**
- a shared engine for both interactive manuals **(Claude's call)**
- the original Positron V3 and mods

## what must not happen

- a step that says more than the guide and the CAD support
- a part count loosened to get a green build
- LDO's wording or pictures published without LDO's permission
- a page that reads as official LDO or Positron 3D documentation without their say. (Erik has since said it is Positron 3D's own. it is not LDO's, and the page says both)

## the printer in the CAD

3,435 unique bodies placed 5,070 times, read in about two minutes (`assembly.json` is 75 MB).
the first reading, with the Prusawire project's converter, gave 3,428 solids placed 4,996
times: the reader has since learned to read the 74 surface bodies on the circuit boards. millimetres, Z up. the printer stands deployed: base unit
at the bottom, Z column upright, the toolhead pointing up and the glass bed above it facing
down. the model does not sit at the origin.

| CAD group | instances | of which circuit-board solids | x, y, z extent in mm |
|---|---|---|---|
| `Extruder BETA v1.1:1` | 51 | 0 | 60 x 43 x 62 |
| `Z-Axis Assembly:1` | 95 | 0 | 56 x 64 x 262 |
| `Bed Assembly:1` | 74 | 43 | 220 x 228 x 61 |
| `Toolhead Assembly:1` | 713 | 652 | 78 x 83 x 37 |
| `Spool Holders:1` | 10 | 0 | 128 x 72 x 20 |
| `Motion Assembly:1` | 167 | 0 | 237 x 235 x 59 |
| `Touchscreen Assembly:1` | 3,358 | 3,344 | 92 x 80 x 61 |
| `Base Unit Assembly:1` | 602 | 463 | 269 x 269 x 46 |

4,502 of the 5,070 instances are components on six circuit boards. the touch panel board alone
is 3,344.

## chapters

one chapter per LDO guide, in LDO's order **(Claude's call)**. the wiki numbers its assembly
pages differently (printed parts first, then spool holder, touch screen), and those pages are
empty.

| # | chapter | LDO guide | guide steps (parts and preparation + installation) | CAD subtrees, as expected before the chapter work |
|---|---|---|---|---|
| 01 | Extruder | 1 | 2 + 9 | `Extruder BETA v1.1:1` without the motor and the planetary set |
| 02 | Z Column | 2 | 2 + 14 | `Z-Axis Assembly:1` without the base block, the right joint plate and the thumb screw. the carriage block, its board and the belt retainer of `Bed Assembly:1`. the extruder is carried on |
| 03 | Z Drive | 3 | 2 + 8 | `Motion Assembly:1/Z Drive Assembly:1` |
| 04 | Bed V Holder | 4 | 1 + 4 | the V holder, thumbscrews, standoffs, springs and retainer rings of `Bed Assembly:1` |
| 05 | Touch Panel | 5 | 2 + 5 | `Touchscreen Assembly:1` |
| 06 | Toolhead | 6 | 2 + 4 | the belt retainer block, the bottom plate and the hotend with its fan in `Toolhead Assembly:1` |
| 07 | Spool Holder | 7 | 1 + 2 | `Spool Holders:1` |
| 08 | Base Plate | 8 | 1 + 28 | `Base Unit Assembly:1`, the A and B drives, the rear idler tensioner and the Y rail of `Motion Assembly:1`, the Z joint base block. the Z drive is carried on |
| 09 | Final Assembly | 9 | 2 + 16 | the X rail, bearing stacks and toolhead idlers of `Motion Assembly:1`, the rest of `Toolhead Assembly:1`, the right joint plate, the extruder motor, the glass bed. the Z column, the toolhead and the bed V holder are carried on |
| 10 | Folding | 10 | 11 | none |

116 guide steps: 15 list printed parts or prepare them, 90 install, 11 fold. a guide step holds
up to seven instructions, each with its own picture (254 pictures in all), so the page will
have more steps than the guide: an estimate of 150 to 200.

chapters 01 to 07 build sub-assemblies off the printer, and chapters 08 and 09 carry them on.
the Prusawire viewer already does this (`bench`, `assemblies`, movers marked `again`). a
sub-assembly on the bench is drawn in the position it has on the printer.

### where the CAD and the guide are known to differ

found by comparing names, before the chapters were written. the chapter work settled each one,
and [docs/guide-findings.md](docs/guide-findings.md) holds the result. three rows turned out
otherwise than the names suggested: the idler latch and the Z belt retainer are the guide's own
current parts, the `M3x16 SHCS` belongs to the Lip Spool Holder and not to the shim, and the
extruder is Extruder V2.

| CAD | LDO's guide |
|---|---|
| `Steve Idler Latch v32` (plug, 6 mm ball, spring, pivot, tension stop) | guide 2 step 2: a printed tension arm with a plug, or the updated arm for a ball plunger |
| `z_belt_retainer_alternative` | guide 2 step 8: Z belt retainer block |
| `Lip Spool Holder` on the Z column (a ball bearing, six M3x10 FHCS, two unnamed bodies) | not in any guide. guide 7 builds the two portable spool holders, which the CAD also has |
| `Z_ENDSTOP_Extruder Motor Plate`, and on the Z column a `z_endstop_shim` with one M3x16 SHCS | guide 1 step 8 installs the endstop on the extruder. no guide and no wiki page names the shim |
| the extruder is named `Extruder BETA v1.1`. it has a thumb screw, a spring and a nylon washer, and no M2.5 hardware | guide 1 builds the kit's first extruder. the public repository holds an Extruder V2 body for an M3 thumb screw (`extruder_v2_main_body_m3thumbscrew`), so the CAD's extruder is probably Extruder V2 in that form. Erik to confirm |
| extruder screws: one M3x24 BHCS, two M3x25 BHCS, two M3x8 BHCS, four M3 threaded inserts. no M2.5 screw or insert | guide 1: M2.5x18 BHCS into M2.5 inserts, one M3x25 BHCS, one M3 insert. guide 9: M3x20 BHCS for the motor |
| `olli3D_Fan Housing_REV A` | guide 9: "part fan enclosure", and an "experimental fan closure" |
| touch panel parts named `Flat Top` | guide 5: touch enclosure, cover stand, back plate |
| fish bone grills only | guide 8: fish bone or slanted grills |

### in the guide, not in the CAD

belts (Z and XY), every wire and cable, the bowden tube, the light guide strips, the power
switch and inlet, the Wi-Fi antenna, the SD card, thermal pads, the silicone strip on the bed,
zip ties, and the printed tools (AB pulley alignment tool, Z rail alignment jigs, edge
connector alignment tool, squaring jig). by name the CAD also has no bed cable guide and no Z
top stopper: the unnamed bodies in the CAD may turn out to be one of them.

steps for these highlight the parts involved and point to the guide, as the Prusawire page
does for wiring and belts.

## decisions

| # | decision | reason | whose |
|---|---|---|---|
| 1 | the page is a companion to LDO's guide. the guide is the reference | "the same thing we did" for the Prusawire. see [who it is for](#who-it-is-for-claudes-call) | Claude's call |
| 2 | one chapter per LDO guide, in LDO's order | the kit's bags and the builder's place in the guide follow it | Claude's call |
| 3 | the page draws the CAD. a difference from the guide is stated in a note on the step and recorded in the transcript under "CAD vs guide" | the Prusawire rule, unchanged | carried over |
| 4 | a CAD part no guide installs is drawn in the step that installs the part it replaces or sits on, with a note that it is not in LDO's guide. its text comes from the wiki where the wiki covers it. where nothing covers it, the part appears in place and the gap goes on the findings list. no instruction is invented. **exception, Erik, 2026-12-23: the extruder.** the CAD has Extruder V2, and chapter 01 teaches its assembly with steps deduced from the CAD ([plans/2026-12-23_extruder-v2-chapter.md](plans/2026-12-23_extruder-v2-chapter.md)). the chapter says so on the page. **second exception, Erik, 2026-12-24: the Lip Spool Holder.** it is part of V3.2.2, and chapter 02 shows how it is put together, with steps deduced from the CAD and the repository's files ([plans/2026-12-24_spool-holder-shim-and-tab.md](plans/2026-12-24_spool-holder-shim-and-tab.md)). its first step says so on the page. what the owner says of a part counts as a source: the tab under the Z drive outer housing is a support to break off, and the Z endstop shim is optional | the page may not say more than its sources | Claude's call, with Erik's exception |
| 5 | a step names its source as guide, section and step numbers, in place of the Prusawire's `pages`. the page links to the guide page's section (`#section-1`, `#section-2`) | LDO's guides are web pages. they have no PDF and no anchor per step | Claude's call |
| 6 | step text and tips are written in our own words from what the guide step shows and the CAD. LDO's sentences and pictures are not copied. transcripts hold our description of each guide step and its hardware, not LDO's text. a copy of the guide text for checking stays in `build/`, out of git | the Prusawire manual is GPL-3.0, so its tips were taken nearly verbatim. LDO's guide states no licence | Claude's call, until Erik says what LDO allows |
| 7 | the project is GPL-3.0. the CAD is credited as CC BY-SA 4.0 in `CREDITS.md`, with the changes made to it | the viewer is GPL-3.0. Creative Commons names GPLv3 as a licence BY-SA 4.0 material may be adapted under, in that direction only | Claude's call |
| 8 | each circuit board is one part, drawn simplified | as the Prusawire page draws bought-in assemblies. 4,502 bodies are board components | carried over |
| 9 | the code starts as a plain copy of the Prusawire interactive manual at `9d65b66`, recorded in `CREDITS.md` | see [approaches](#approaches-for-the-code) | Claude's call |
| 10 | folding is shown as steps that point at parts. nothing rotates | the viewer moves parts along straight lines into their CAD position. a part that leaves, slides to another place or swings down needs a new kind of motion and a pose that lasts across steps | Claude's call |
| 11 | one configuration is drawn: the CAD's V3.2.2. the guide's options are described in notes | the Prusawire rule: draw what the CAD has | carried over |
| 12 | `source/` is in Git LFS and left out of a plain clone | done at `git init`, as approved | Erik |
| 13 | published like the Prusawire page: `npm run deploy` replaces an orphan `gh-pages` branch. the address is https://manuals.positron3d.com/positron-32/: the built site is published into a folder of `Positron3D/manuals`, the site of the interactive manuals. the source stays in the public repository `erikbuild/positron32-interactive-manual`, whose own Pages address, the first one, forwards | "make it public, publish under github pages for now", then "manuals.positron3d.com actually should be that base", with `/positron-32` and `/prusawire-r1`. `plans/2026-12-24_manuals-site.md` | Erik, 2026-12-24 |
| 14 | the page is titled "Positron V3.2 interactive manual" and states the CAD version (V3.2.2, export of 2026-01-26). no logo. colours follow once Erik says whether the Positron brand tokens may be used | the guide says V3.2, the CAD says V3.2.2 | Claude's call |
| 15 | Node 24, Python 3.12 through uv with `cadquery-ocp==8.0.1.1.0`, Chrome for the browser tests | the Prusawire project's pins. the converter read this STEP with them | carried over |
| 16 | repository config as in the Prusawire project: commit hooks, audits, `AGENTS.md` with a `CLAUDE.md` shim, `.claude/` out of git, the changelog at `docs/CHANGELOG.md` | house convention | carried over |
| 17 | the Prusawire test suite carries over. everything written or changed here is written test first | house rule | carried over |

## approaches for the code

| approach | what it means | cost |
|---|---|---|
| **A. copy the Prusawire project's code** (chosen, Claude's call) | its tools, viewer, tests and repository config are copied in at `9d65b66`. chapters, transcripts and branding are replaced | the engine (about 5,000 lines) now exists twice. a fix in one is ported to the other by hand, as the Prusawire project already does against the Trident manual |
| B. shared engine | the parts that do not depend on the printer move to a repository of their own. both manuals depend on it and keep only chapters, transcripts and settings | a refactor of the published Prusawire repository first, a third repository, versions to keep in step. the boundary would be drawn before the Positron has shown what it needs from the engine |
| C. fork with history | this repository starts as a clone of the Prusawire repository | the Prusawire chapters and its 258 MB of LFS objects come along in history |

A is chosen because the second manual is what shows where the printer-specific code really
is. B is the right move before a third manual. this goes against the house rule on
duplication, and it is Erik's to overturn.

## what changes against the Prusawire code

| area | change |
|---|---|
| `tools/chapters/`, `docs/transcripts/`, `docs/manual-findings.md` | replaced by the Positron's |
| step source | `pages` becomes a guide reference (decision 5): the chapter module, the build's checks, the line under the step text, the tests, `docs/writing-a-chapter.md` |
| `tools/simplify-hardware.cjs` | the name patterns for hardware and for bought-in assemblies are the Positron's |
| part kinds | reviewed against the Positron: it has standoffs, springs, idlers, CNC plates and one extrusion, and no rods |
| CAD names | some component names carry Chinese text, part of it in a broken encoding (GBK bytes read as Latin-1: `Z¶èÂÖ` is `Z惰轮`). the converter repairs it so the parts panel shows the CAD's real names |
| circuit boards | measured first. if the model file grows far beyond the Prusawire's 10.9 MB, the smallest board components are left out |
| page, exports, social recording | the Positron's name, links and credits |
| `tests/` | the tests tied to Prusawire parts are replaced by the Positron's. the rest carries over |
| `README.md`, `AGENTS.md`, `CREDITS.md`, `docs/CHANGELOG.md`, `docs/writing-a-chapter.md` | rewritten for this project |

## risks

| risk | consequence |
|---|---|
| LDO's guide has no version and can change without notice | the transcripts state the day the guide was read. a changed guide is found only by reading it again |
| seven places in the CAD hold bodies without a name (`=>[0:1:1:114]` and others): the idler latch, the spool holder on the Z column, the Z belt retainer, the fan housing, the switch board mount and the two base fans | what they are is settled by looking at them, per chapter |
| the base plate chapter is 28 guide steps and about 80 pictures | it is the largest chapter by far, a third of the work |
| a part's path into place is checked by eye only | a part that passes through another on its way in does not fail the build. inherited from the Prusawire project |
| two known issues are inherited: `auto` picks a wrong axis for a fastener lying between two axes, and an item not in the CAD is counted once per step in the parts list | the same workarounds apply |

## open for Erik

| # | question | what Claude assumed | what the answer changes |
|---|---|---|---|
| 1 | is this a companion to LDO's guide, or the V3.2.2 manual in its own right? | companion | chapter order, whether undocumented parts get full steps, who writes that text |
| 2 | what may we do with LDO's wording and pictures? | nothing copied | whether tips can be taken nearly verbatim and transcripts can hold the guide text, as in the Prusawire project |
| 3 | copy the Prusawire code, or build the shared engine now? | copy | the first week of work, and the Prusawire repository |
| 4 | should the fold be animated? | no, not in this version | a new kind of motion in the viewer, with its own plan |
| 5 | where is it published, and under whose name: `erikbuild` or `Positron3D`? | **answered by Erik on 2026-12-23: it is official Positron 3D documentation.** the page says so. **the address, answered on 2026-12-24: https://manuals.positron3d.com/positron-32/, GitHub Pages of `Positron3D/manuals`. the source stays under `erikbuild`** | links, credits, whether the wiki points to it |
| 6 | may this STEP be published in a public repository? it holds 3D models of the circuit boards, and the Positron README limits what may be done with the board designs | yes, as the Prusawire STEP was. **the repository was made public with the STEP on Erik's word of 2026-12-24.** `CREDITS.md` names the exception the Positron repository makes for its PCBs | whether the boards are drawn in detail, as outlines, or the STEP stays private |
| 7 | may the page use the Positron brand colours and logo? | name only, no logo | the look of the page |
| 8 | the wording of every step | Claude drafts, Erik is the author | nothing until the chapters are written |

## order of work

the implementation plan (`plans/`) follows once this spec is agreed. in outline, as for the
Prusawire: import the code and the repository config, set up the toolchain, convert the STEP
and record the tree, adapt the shared code (step source, hardware names, CAD names, branding),
write the first chapter end to end as the pattern, then the remaining chapters one at a time
(transcript, module, snapshots against the guide's pictures, browser check), then the
whole-model record, the findings list, the docs, a review, and the first publish.
