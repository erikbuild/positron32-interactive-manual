# project

**this file is for what an agent cannot figure out from reading the code.**

the interactive assembly manual for the Positron V3.2: a static web page that plays every
step of LDO's ten Positron V3.2 assembly guides on the CAD model. the build reads a STEP
export of the whole printer with OpenCascade, the chapter modules pick parts out of the CAD
product tree and describe the guide's steps, and the result is packed into `dist/` (one html
file and one model binary). it is a copy of the Prusawire interactive manual, which adapts the
VORON Trident R2 interactive manual by Mairis Skuja (Iconic FAB), GPL-3.0.

`SPEC.md` is what was agreed. `plans/` holds the implementation plan.

## apps

| path | app | stack | role |
|---|---|---|---|
| `.` | interactive manual | node 24 (commonjs build tools), python 3.12 through uv (STEP reader), three.js in the browser | the build tools, the chapters and the page |

## what the code does not say

| fact | consequence |
|---|---|
| `source/` is in Git LFS, and `.lfsconfig` makes git write a pointer file there on every checkout that writes it. the STEP is a Fusion export of the Positron CAD (398 MB) that only the CAD's owner can produce, and the chapters are pinned to it | run `git lfs pull --exclude=""` before `npm run step` on a clone: a pointer file is not a STEP. a new export replaces the file in the same commit as the chapter picks it needs |
| a chapter pins itself to the CAD by product-tree names and instance counts | a re-export with renamed or re-nested components stops the build on purpose. fix the chapter's picks. never loosen a count to get a green build |
| LDO's guides are the reference for the build, and they state no license | a step never says more than the guide step and the CAD support, except for Extruder V2 in chapter 01 and the Lip Spool Holder in chapter 02, whose steps are deduced from the CAD by the owner's decision. no sentence and no picture of LDO's goes into git: step text is written in our own words, and the fetched guide text stays in `build/guide/`. differences go in `docs/transcripts/` under "CAD vs guide" |
| LDO's guide pages carry no version and no date | `tools/guides.cjs` holds the step counts as read on 2026-12-23. a changed guide shows only when the pages are fetched again |
| `build/hardware.json` numbers its simplified meshes by the bodies of `build/assembly.json` | after `npm run step`, run `npm run build` or `npm run build:hardware` before `npm run build:data`. with a stale `hardware.json` the model gets wrong meshes and nothing complains |
| a chapter may not depend on the order in which the CAD lists its instances | `tests/chapters.test.cjs` reorders the whole list three ways and compares what every chapter draws. choose among same-named solids by geometry (`at`, `inside`, `meshVolume`, a sort by position), never by list position |
| chapters 01 to 07 are built on the bench, and a bench-built part without a parent shows on the printer from the next printer step on | a later step without `bench` must carry it on with movers marked `again`. `tests/coverage.test.cjs` names every part that is left stranded |
| `tools/teardown/` is vendored third-party code (MIT, Jakub Krehel) | keep it byte-identical to its upstream. no house headers, no reformatting |
| `src/`, `tools/` (without `tools/chapters/`), `tests/` and `scripts/` started as copies from `erikbuild/prusawire-interactive-manual` at `9d65b66` | a fix made in one manual is ported to the other by diffing against that commit. keep changes to the copied files small so the diff stays readable |
| `.claude/` is not in git | a clone has no agent rules, hooks or review setup. the Makefile, `scripts/` and the commit hooks must run without it. `tests/repo-config.test.cjs` fails when one of them names a path under `.claude/` |

## shared memory

the durable record of decisions that a future reader cannot reconstruct from the code. one
dated line each, newest first.

apply the two-search test: **if a future reader could find it with two greps, leave it out.**
what belongs here is the decision, the constraint that forced it, the alternative rejected, and
the measurement nobody will repeat.

- 2026-12-24 - the manual lives at https://manuals.positron3d.com/positron-32/, a folder of the
  site repository `Positron3D/manuals`, where the Prusawire manual is to follow as
  `/prusawire-r1`. GitHub Pages serves one custom domain from one repository, so both built
  sites are published into one. rejected: a path under `positron.positron3d.com`, and Cloudflare
  rules, whose Host header and DNS overrides are Enterprise-only. the site branch stays one
  commit, the manuals push their own folder from the machine that built them, and the root
  page's source is `site/` of that repository's `main`. the first address forwards. owner's
  call, the same day as the first publish below.
- 2026-12-24 - the site is published at https://erikbuild.github.io/positron32-interactive-manual/
  from the public repository `erikbuild/positron32-interactive-manual`, "for now" in the owner's
  words. rejected: the `Positron3D` organisation, of which the owner is a member. a transfer
  changes the page's address, which is named in `tools/build-page.cjs` and the README. the
  front page's notice names Extruder V2 and the Lip Spool Holder as the exceptions to "where
  the two differ, follow the guide". owner's calls.
- 2026-12-24 - the guidler of Extruder V2 goes in after the bottom plate, from the back, turned
  open about 30 degrees: the order chapter 01 already had. the owner was shown both orders in
  pictures and chose it. rejected: before the bottom plate, from below, which the CAD also
  allows and which needs only 4 degrees. nobody has tried either on printed parts.
- 2026-12-24 - the Lip Spool Holder is part of V3.2.2, and chapter 02 shows how it is put
  together: the second exception to "a step never says more than LDO's guide", with steps
  deduced from the CAD by an Opus 5.6 subagent at xhigh effort. what forces the order: the
  insert's hole is covered by the bearing and the lip part, the hub runs through the bearing
  from one printed part to the other, and the heads of the three screws end 0.25 mm from the
  back of the extrusion, so the holder is finished before it goes on the column. it goes on
  from above, where it presses the sliding idler block down against its spring. the manual
  stands at 245 steps. owner's call.
- 2026-12-24 - the tab under the Z drive outer housing is a printed support that the builder
  breaks off, and the Z endstop shim is an optional part, for a printer whose Z endstop does
  not touch the side of the Z carriage. both come from the owner, for the Positron team: no
  guide and no wiki page says either. what the page adds about the shim is its own reasoning
  from the CAD: that it can only be judged once the extruder is on the column, and that
  fitting it later means taking the bed carriage block off.
- 2026-12-23 - chapter 01 teaches Extruder V2 with steps deduced from the CAD (by an Opus 5.6
  subagent at xhigh effort), the one exception to "a step never says more than LDO's guide".
  the CAD's extruder is V2, and LDO's guide 1 builds the first extruder. what forced the order:
  the two motor screws have 5.7 mm heads inside the main body over 3.6 mm holes in the bottom
  plate, so they go in before the plate and are tightened through it in the final assembly.
  the guidler goes in from the back turned open about 30 degrees. the motor and the planetary
  set stay in chapter 09: with the gearbox cover on, 7 mm are left in front of the upper screw
  that holds the extruder on the Z column. owner's call.
- 2026-12-23 - the manual is official Positron 3D documentation, and not LDO's. the page says
  both. where it is published is not named yet. owner's call.
- 2026-12-23 - the manual is complete at 242 steps and 447 parts. every one of the 5,070 CAD
  bodies is drawn (5,062) or left out with a reason (8: printed-in supports, two duplicate
  inserts). the model file is 7.7 MiB, so no circuit board component was left out for size:
  the limit set in the plan was 16 MB.
- 2026-12-23 - two parts of the CAD are in no guide and are drawn where the CAD has them, with
  a note and no instruction: the Lip Spool Holder (a mod from the Positron repository, where
  the guide's Z top stopper goes) and a Z endstop shim under the bed carriage block. a tab
  under the Z drive outer housing is left out: it shares volume with the motor and reaches
  below the feet. all three were questions in `docs/guide-findings.md`. superseded by the
  owner's answers of 2026-12-24.
- 2026-12-23 - the STEP reader also reads surface bodies. 74 leaf shapes of the STEP hold no
  solid, all on circuit boards, the mainboard's own board among them. rejected: leaving them
  out, which drew the mainboard as loose components.
- 2026-12-23 - the walk through every step in `tests/e2e.test.cjs` waits 60 ms per step.
  Chrome ignores `history.replaceState` beyond 200 calls in 10 seconds, the page sets the
  step's address that way, and the walk clicked faster, so the address stopped at step 200.
  the page was not changed: a reader cannot click that fast.
- 2026-12-23 - the chapters were written by subagents, one per LDO guide, each owning only its
  module and its transcript and building into `build/chNN`. the engine, the tests, the
  rulings and the commits stayed in one hand.
- 2026-12-23 - the STEP export of 2026-01-26 (`Positron V3.2.2 Clean v22`) reads as 3,435
  unique bodies placed 5,070 times, in about two minutes. 4,502 of the instances are
  components on six circuit boards (the touch panel board alone is 3,344), 568 are the
  mechanical printer.
- 2026-12-23 - the code is a plain copy of the Prusawire interactive manual at `9d65b66`, not
  a shared engine. a shared engine means a refactor of the published Prusawire repository and
  a boundary drawn before the Positron had shown what it needs. it is the right move before a
  third manual. owner's call.
- 2026-12-23 - step text is written in our own words and LDO's guide text is not stored in
  git, because the guides state no license. the Prusawire manual is GPL-3.0, so its tips were
  taken nearly verbatim there. owner's call, open until LDO says what it allows.
- 2026-12-23 - `source/` (398 MB) is in Git LFS and left out of a plain clone, as in the
  Prusawire repository. owner's call.
