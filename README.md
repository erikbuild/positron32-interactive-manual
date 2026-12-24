# positron v3.2 interactive manual

an animated 3D companion to [LDO's Positron V3.2 assembly guides](https://ldomotion.com/guides). every step of the ten guides is shown on the Positron CAD model: the parts of the step fly into place, labelled, with the step text and tips beside them and a link to the guide step they come from. it runs in the browser as a static page with no install. LDO's guides stay the reference: where the two differ, follow the guide.

it is a copy of the [Prusawire interactive manual](https://github.com/erikbuild/prusawire-interactive-manual), which is built on the [VORON Trident R2 interactive manual](https://github.com/mairisskuja/voron-trident-r2-interactive-manual) by Mairis Skuja (Iconic FAB). see [CREDITS.md](CREDITS.md).

## links

| what | where |
|---|---|
| this interactive manual | https://manuals.positron3d.com/positron-32/ |
| LDO's assembly guides | https://ldomotion.com/guides |
| Positron (printer, CAD, printed parts) | https://github.com/Positron3D/Positron |
| Positron wiki | https://wiki.positron3d.com |
| build help | the Positron 3D Discord: https://discord.gg/positron |
| what was agreed, and the plan | [SPEC.md](SPEC.md), [plans/](plans/) |
| how a chapter is written and checked | [docs/writing-a-chapter.md](docs/writing-a-chapter.md) |
| where the guides and the CAD disagree | [docs/guide-findings.md](docs/guide-findings.md) |
| what changed | [docs/CHANGELOG.md](docs/CHANGELOG.md) |

## commands

needs Node (`.node-version` pins 24.22.2, as the Prusawire project does. this manual was built and tested on Node 26.13.0, and has not been run on 24), [uv](https://docs.astral.sh/uv/) for Python 3.12 and native OpenCascade, [Git LFS](https://git-lfs.com) for the file in `source/`, and Google Chrome for the browser tests.

| command | does |
|---|---|
| `cp npmrc.template .npmrc` | once: npm's install policy for this project (no lifecycle scripts, exact versions, no release younger than 7 days) |
| `npm ci` | installs the build tools from the lockfile |
| `npm run setup` | once: a Python environment in `.venv/` with the locked `cadquery-ocp` |
| `git lfs pull --exclude=""` | once, on a clone: downloads the STEP into `source/` (380 MiB). a plain clone leaves a pointer file there |
| `npm run step` | reads the STEP in `source/` into `build/assembly.json` (about two minutes) |
| `npm run tree` | prints the CAD product tree to `build/tree.txt` |
| `npm run guide` | downloads LDO's ten guides into `build/guide/` (pages, text, pictures) and fails when a guide's step counts differ from `tools/guides.cjs` |
| `npm run build` | simplifies the hardware meshes, builds the model and writes `dist/` |
| `npm run build:all` | `step`, then `build` |
| `npm run serve` | serves `dist/` at http://localhost:8766/ |
| `npm test` | every test: the tools, the chapters against the CAD, the built model, the whole manual against the guides, and a walk through every step in headless Chrome. needs `npm run build` first |
| `npm run deploy` | `npm test`, then publishes `dist/` into the `positron-32` folder of the site repository, [Positron3D/manuals](https://github.com/Positron3D/manuals), whose `gh-pages` branch GitHub Pages serves. the other folders of that branch stay, its root is `site/` of that repository's `main`, and the branch stays one commit. refuses uncommitted changes |
| `make test` | the same suite through the Makefile |
| `node tools/snap.cjs <step id, number, section or chapter>` | renders steps to PNG without a browser, for checking |
| `make preflight` | the repository's audits: gitignore coverage, sensitive files and secrets in git, `.env.example`, npm and Python dependency pins |
| `make install-hooks` | once: installs the two commit hooks |

after `npm run step`, run `npm run build` (or `npm run build:hardware`) before `npm run build:data`: the simplified meshes in `build/hardware.json` are numbered by the bodies of `build/assembly.json`.

## the CAD is in Git LFS

`source/` holds the one file the build reads, stored through [Git LFS](https://git-lfs.com). a plain clone leaves it as a small pointer file, because every download counts against the repository owner's LFS bandwidth. `git lfs pull --exclude=""` downloads it, or restores it from the local LFS store.

| file | what it is |
|---|---|
| `source/PositronV3.2.2_2026-01-26.step` | the full Positron V3.2.2 assembly (`Positron V3.2.2 Clean v22`), exported from Fusion as STEP on 2026-01-26. 398 MB. the chapters are pinned to this export |

LDO's guides are not in the repository: they state no license. `npm run guide` fetches them into `build/guide/` for chapter authors.

`build/` and `dist/` are build output and are not in git. `dist/` is the whole site: `index.html` and one `model-<hash>.bin`.

## environment variables

| var | required | default | description |
|---|---|---|---|
| `CHAPTERS` | no | all chapters | chapter numbers to build, as `01,02,09`. for checking one chapter with the chapters it builds on |
| `BUILD_OUT` | no | `build` | where `build-data.cjs` writes the model and the accounting, and `snap.cjs` reads the model and writes snapshots |
| `CHROME` | no | Google Chrome in `/Applications` | the Chromium-family browser the browser tests and `record-social.mjs` drive |

## key files

| path | purpose |
|---|---|
| `tools/chapters/NN-*.cjs` | one module per LDO guide: parts, steps, text, the guide steps cited. edit these to change the manual |
| `docs/transcripts/NN-*.md` | per chapter: what each guide step shows, every "CAD vs guide" decision and what is not drawn. `00-whole-model.md` accounts for every body of the CAD |
| `docs/guide-findings.md` | where LDO's guides disagree with themselves or with the CAD, and the questions for the Positron team |
| `tools/guides.cjs` | LDO's ten guides: address, sections, step counts |
| `tools/catalog.cjs` | the helpers every chapter uses, and the chapter loader |
| `tools/step/convert_ocp.py`, `tools/step/names.py` | read the STEP assembly into `build/assembly.json`, with its component names repaired |
| `tools/hardware-names.cjs`, `tools/simplify-hardware.cjs` | say which solids are hardware or bought-in assemblies, and simplify their meshes |
| `tools/build-data.cjs` | checks the catalog against the CAD, packs the model, and writes `build/accounting.json` |
| `tools/build-page.cjs` | inlines the model description, the renderer and the viewer into `dist/index.html`. the repository and site addresses are set here |
| `tools/guide.cjs`, `tools/tree.cjs`, `tools/snap.cjs` | for chapter authors: fetch the guides, print the CAD tree, render steps to PNG |
| `tools/record-social.mjs` | records the opening animation as MP4 |
| `tools/teardown/` | the hidden-line renderer used for exports (MIT, Jakub Krehel) |
| `src/` | the page: template, viewer, export worker |
| `tests/` | the test suite and its fixtures |
| `scripts/` | the commit hooks, the audits behind `make preflight`, and the publish to GitHub Pages |
| `AGENTS.md` | notes for coding agents: what the code does not say, and the record of decisions |

## commit hooks

| hook | checks |
|---|---|
| `pre-commit` | no secrets in the staged change, and no env files, key files, credential json, registry config (`.npmrc`, `.pypirc`), dumps or source maps |
| `commit-msg` | the subject reads `prefix: lowercase imperative`, 72 characters at most, with one of the prefixes `checkpoint`, `feat`, `fix`, `refactor`, `wip`, `docs`, `style`, `perf`, `test`, `infra`, `schema`, `chore`. a `feat`, `fix`, `perf`, `schema` or `infra` commit carries a `Changelog:` trailer and stages its entry in `docs/CHANGELOG.md`. no `Co-Authored-By` |

## what the page does

- **steps:** play, scrub or replay each step. jump between chapters. *Auto* plays through the build
- **the guide step:** under every step, the guide, section and step it is based on, linked to that section of LDO's guide
- **exploded view:** pull the whole printer apart along its assembly paths with the spacing slider
- **parts:** click any part to see its name and jump to the step that installs it. isolate or recolour it. *Configure* lists the parts and hardware
- **navigation:** drag to orbit, scroll to zoom, right-drag or the hand tool (H) to move the drawing
- **display:** linework styles, filled or outline parts, filament colours, line colour, light and dark mode. *Reduce motion*, in Display and as the speed-lines button left of the light/dark button, opens each step assembled, holds the camera still and shows the assembled printer on the front page in place of the loop. it starts at the system's reduce-motion setting
- **export:** save the current view as SVG, PNG or PDF (A3 hidden-line drawing)
- **deep links:** every step has its own address, for example `#spool-caps`

the CAD has no belts, wires or tubes, so belt and wiring steps highlight the parts involved and point to the guide. the same goes for folding: the page does not animate the fold.

## how it is made

- **geometry:** the Positron V3.2.2 CAD assembly, read with native OpenCascade: 3,435 unique bodies placed 5,070 times. 4,502 of them are components of six circuit boards, 568 are the mechanical printer. hardware meshes and bought-in assemblies are simplified to within 0.05 mm of the CAD. printed parts, machined plates and blocks, the extrusion and the panels keep full detail
- **steps:** 245 steps in ten chapters, one chapter per LDO guide. each chapter is a module that picks parts from the CAD product tree and describes the guide's steps: which parts move, from where, the camera, the text, the notes and the guide steps cited. every pick states how many instances it expects, so the build stops when the CAD no longer matches. chapters 01 to 07 build sub-assemblies on the bench, and chapters 08 and 09 carry them onto the printer
- **the extruder:** the CAD has Extruder V2, which no guide documents: LDO's guide 1 builds the kit's first extruder. chapter 01 shows how V2 goes together, worked out from the CAD and from the Positron project's own files, and says so on the page. it is the one chapter whose instructions are not LDO's
- **text:** written for this page from what each guide step shows and from the CAD. no sentence and no picture of LDO's is in the repository
- **records:** `docs/transcripts/` holds, for every chapter, what each guide step shows, a "CAD vs guide" section for every place the CAD settles or differs from the guide, and a "not drawn" list. every body of the CAD is drawn or left out with a reason, and a test checks it
- **rendering:** three.js line art in the browser. exports use the teardown hidden-line renderer

## license

GPL-3.0, the same as the interactive manuals this is built on. see [LICENSE](LICENSE). the Positron CAD is CC BY-SA 4.0. third-party parts, their licenses and what this project changed are listed in [CREDITS.md](CREDITS.md).
