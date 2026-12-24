# credits and sources

## Positron

the Positron V3.2 is designed by **the Positron Team and LDO**. it is the release version of the original Positron V3 by Kralyn: https://github.com/Positron3D/Positron

| source | used for | license |
|---|---|---|
| the Positron V3.2.2 CAD assembly, exported from Fusion as STEP on 2026-01-26 (`PositronV3.2.2_2026-01-26.step`, root component `Positron V3.2.2 Clean v22`) | all 3D geometry | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), as the Positron repository states for hardware |
| LDO's ten Positron V3.2 assembly guides at https://ldomotion.com/guides, read on 2026-12-23 | step order, step titles, what each step installs | © LDO Motion Co.,Ltd. no license is stated. the guides are cited and linked, not copied |
| the Positron wiki, https://wiki.positron3d.com, read on 2026-12-23 | the Z endstop, the changelog, terms | CC BY-SA 4.0, as the Positron repository states for documentation |
| the printed part file names in [Positron3D/Positron](https://github.com/Positron3D/Positron) at commit [`75ac17a`](https://github.com/Positron3D/Positron/tree/75ac17a) | which printed parts are accent colour | CC BY-SA 4.0 |

the STEP is kept unchanged in `source/` of this repository, under its own license. it holds 3D models of the printer's circuit boards. the Positron repository makes an exception to CC BY-SA 4.0 for its PCBs: manufacture and resale are limited to LDO Motors and authorised distributors. see the README of [Positron3D/Positron](https://github.com/Positron3D/Positron).

### what this project changed

- the STEP assembly is tessellated and rendered as line art in the browser. geometry is not edited. hardware meshes and bought-in assemblies (screws, inserts, bearings, circuit boards, motors, fans) are simplified at build time to within 0.05 mm of the CAD
- component names whose Chinese text the export wrote in a broken encoding are repaired when the STEP is read
- the model the page shows is an adaptation of the CAD. it is released with this project under GPL-3.0, which Creative Commons names as a license that BY-SA 4.0 material may be adapted under
- LDO's guide steps are split into animated steps. the step text and the tips are written for this project from what each guide step shows and from the CAD. every step names the guide step it is based on and links to it
- hardware counts and part lists are computed from the CAD model
- where the CAD and the guide differ, the drawing shows the CAD and the difference is recorded in [docs/transcripts/](docs/transcripts/)

## the interactive manuals it is built on

this project is a copy of the **Prusawire interactive manual**, [erikbuild/prusawire-interactive-manual](https://github.com/erikbuild/prusawire-interactive-manual) at commit [`9d65b66`](https://github.com/erikbuild/prusawire-interactive-manual/tree/9d65b6613a32f1f359480ac5f1122a6a4b26c460), GPL-3.0, with the Prusawire chapters replaced by the Positron's.

the Prusawire interactive manual is an adaptation of the **VORON Trident R2 interactive manual** by **Mairis Skuja · [Iconic FAB](https://iconic-fab.com)**: [mairisskuja/voron-trident-r2-interactive-manual](https://github.com/mairisskuja/voron-trident-r2-interactive-manual) at commit [`7c8e868`](https://github.com/mairisskuja/voron-trident-r2-interactive-manual/tree/7c8e868385fb2177e6ac36ebd98c83c7bfd8c6ab), GPL-3.0.

| taken from them | where it is here |
|---|---|
| the viewer: line-art rendering, step timeline, exploded view, parts panel, display options, exports | `src/` |
| the STEP reader, the model packer, the hardware simplifier, the page builder, the snapshot renderer | `tools/` |
| the catalog helpers, the chapter loader and the way a chapter is written and checked | `tools/catalog.cjs`, `docs/writing-a-chapter.md` |
| the test suite, the commit hooks and the audits | `tests/`, `scripts/` |

the VORON and Iconic FAB logos are not used.

## third-party parts

- renderer and exports: built on the *teardown* line-art renderer by Jakub Krehel ([jakubkrehel/skills](https://github.com/jakubkrehel/skills), MIT, notice in `tools/teardown/LICENSE`)
- three.js (MIT), jsPDF (MIT) and svg2pdf.js (MIT) are loaded from public CDNs at runtime
- the Nunito typeface is loaded from Google Fonts at runtime (SIL Open Font License)
- hardware mesh simplification at build time: [meshoptimizer](https://github.com/zeux/meshoptimizer) by Arseny Kapoulkine (MIT), a development dependency only
- social video encoding (`tools/record-social.mjs`): [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) by Vanilagy (MIT), a development dependency only
- STEP reading at build time: [cadquery-ocp](https://github.com/CadQuery/OCP) (Apache-2.0), Python bindings for [Open CASCADE Technology](https://dev.opencascade.org/) (LGPL-2.1 with an exception), a build tool only

## LDO's guide is the reference

where this page and LDO's assembly guide differ, follow the guide. two parts are the exception, because LDO's guides do not cover them: Extruder V2 and the Lip Spool Holder.
