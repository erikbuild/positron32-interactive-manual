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
| LDO's guides are the reference for the build, and they state no license | a step never says more than the guide step and the CAD support. no sentence and no picture of LDO's goes into git: step text is written in our own words, and the fetched guide text stays in `build/guide/`. differences go in `docs/transcripts/` under "CAD vs guide" |
| LDO's guide pages carry no version and no date | `tools/guides.cjs` holds the step counts as read on 2026-12-23. a changed guide shows only when the pages are fetched again |
| `tools/teardown/` is vendored third-party code (MIT, Jakub Krehel) | keep it byte-identical to its upstream. no house headers, no reformatting |
| `src/`, `tools/` (without `tools/chapters/`), `tests/` and `scripts/` started as copies from `erikbuild/prusawire-interactive-manual` at `9d65b66` | a fix made in one manual is ported to the other by diffing against that commit. keep changes to the copied files small so the diff stays readable |
| `.claude/` is not in git | a clone has no agent rules, hooks or review setup. the Makefile, `scripts/` and the commit hooks must run without it. `tests/repo-config.test.cjs` fails when one of them names a path under `.claude/` |

## shared memory

the durable record of decisions that a future reader cannot reconstruct from the code. one
dated line each, newest first.

apply the two-search test: **if a future reader could find it with two greps, leave it out.**
what belongs here is the decision, the constraint that forced it, the alternative rejected, and
the measurement nobody will repeat.

- 2026-12-23 - the STEP export of 2026-01-26 (`Positron V3.2.2 Clean v22`) reads as 3,428
  unique solids placed 4,996 times, in about 100 seconds. 4,428 of the instances are
  components on six circuit boards (the touch panel board alone is 3,338), 568 are the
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
