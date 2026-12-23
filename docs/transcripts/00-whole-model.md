# the whole model

what the CAD holds, what the page draws of it, and what is left out. the per-chapter detail is in the transcripts beside this file. sources are pinned in [CREDITS.md](../../CREDITS.md). the numbers are those of the last full build of all ten chapters: `build/accounting.json`, `build/model.json` and `build/tree.txt`. the scripts that counted them are in `build/records/`.

## geometry

- `source/PositronV3.2.2_2026-01-26.step` is a Fusion export of 2026-01-26, 398 MB. its root component is `Positron V3.2.2 Clean v22`
- 3,435 unique bodies are placed 5,070 times. `tools/step/convert_ocp.py` reads the assembly tree with native OpenCascade (XCAF), meshes each body once and records every placement
- 4,996 of the placed bodies are solids. 74 are surface bodies, all of them on circuit boards (`build/nonsolid.txt`)
- 4,502 of the placed bodies belong to six circuit boards. 568 do not
- one configuration, V3.2.2. the printer stands deployed: the base unit at the bottom, the Z column upright at the back, the toolhead pointing up, the glass bed above it facing down. the touch panel stands beside the printer on its right (x from -7 to 85), and the two spool holders lie on its left (x from -483 to -355)
- axes: millimetres, Z up. the model does not sit at the origin. it reaches from x -483.0 to 84.5, from y -357.3 to -65.1 and from z 114.5 to 389.8. front is y = -357, where the front bumper is. back is y = -88, where the Z column stands. seen from the front, the left edge of the base plate is x = -319 and the right edge x = -50. more landmarks are in [writing-a-chapter.md](../writing-a-chapter.md)
- the product tree mostly follows LDO's guides, so each chapter picks from its own subtrees. the table of subtrees is in writing-a-chapter.md too

## the CAD's groups and the chapters

the root holds eight groups. a chapter is one LDO guide. the table counts placed bodies: how many each chapter draws from each group, and how many are left out.

| CAD group | bodies | on circuit boards | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | left out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `Extruder BETA v1.1:1` | 51 | 0 | 36 | 4 | | | | | | | 11 | |
| `Z-Axis Assembly:1` | 95 | 0 | | 86 | | | | | | 2 | 7 | |
| `Bed Assembly:1` | 74 | 43 | | 19 | | 11 | | | | | 42 | 2 |
| `Toolhead Assembly:1` | 713 | 652 | | | | | | 32 | | | 680 | 1 |
| `Spool Holders:1` | 10 | 0 | | | | | | | 10 | | | |
| `Motion Assembly:1` | 167 | 0 | | | 67 | | | | | 61 | 36 | 3 |
| `Touchscreen Assembly:1` | 3,358 | 3,344 | | | | | 3,358 | | | | | |
| `Base Unit Assembly:1` | 602 | 463 | | | | | | | | 598 | 2 | 2 |
| all | 5,070 | 4,502 | 36 | 109 | 67 | 11 | 3,358 | 32 | 10 | 661 | 778 | 8 |

chapter 10 draws no body and has no column.

where a chapter reaches into another chapter's group:

- chapter 02 takes from the extruder's group the two M4 nuts and the two M4x10 BHCS that hold the extruder on the column. from the bed's group it takes 19: the Z carriage block, the 6 bodies of its board, the spacer, the belt retainer with its two screws, and 8 more screws
- chapter 03 takes 67 of the 71 bodies of `Motion Assembly:1/Z Drive Assembly:1`. three are left out. the fourth screw under the drive, `M3x8 BHCS:2`, is chapter 08's
- chapter 08 takes 61 from the motion group: the A and B drives (42), the rear idler tensioner (12), the Y rail (2), the four M3x8 SHCS of the Y rail and that screw under the Z drive. from the Z axis group it takes the Z joint base block and its M3x25 SHCS
- chapter 09 takes what is left: the extruder's motor, planetary set and motor screws (11), the thumb screw and the right joint plate with its pin, nuts and screws (7), the glass bed and the M6x17 thumbscrew (42), the rest of the toolhead (680), the X rail with its idlers, standoffs and screws and the two bearing stacks (36), and from the base unit the ziptie anchor and its screw

## what is drawn

5,062 of the 5,070 placed bodies, as 447 parts in 241 steps.

| chapter | LDO guide | steps | parts | placed bodies |
|---|---|---|---|---|
| 01 extruder | 1 | 21 | 25 | 36 |
| 02 Z column | 2 | 38 | 74 | 109 |
| 03 Z drive | 3 | 18 | 28 | 67 |
| 04 bed V holder | 4 | 4 | 11 | 11 |
| 05 touch panel | 5 | 10 | 15 | 3,358 |
| 06 toolhead | 6 | 9 | 21 | 32 |
| 07 spool holder | 7 | 3 | 10 | 10 |
| 08 base plate | 8 | 79 | 189 | 661 |
| 09 final assembly | 9 | 48 | 74 | 778 |
| 10 folding | 10 | 11 | 0 | 0 |
| all | | 241 | 447 | 5,062 |

- chapter 10, Folding, installs nothing and adds no part. its 11 steps move nothing: each points at parts of earlier chapters, where they sit on the deployed printer. the page does not show the fold
- hardware meshes and bought-in assemblies (circuit boards, motors, fans, the hotend, the linear rails, the bowden coupler, the endstop) are simplified at build time, within 0.05 mm of the CAD: 1,604 meshes in the last build. a body the simplifier would empty, such as a marking without thickness on a circuit board, keeps its CAD mesh. the printed parts, the machined plates and blocks and the extrusion keep full detail
- a bought-in assembly that the CAD models down to the component is one part: the Z motor is 21 bodies, the MF148ZZ bearing of the Z drive 18, the 608 bearing of the Lip Spool Holder 13, the hotend 11
- chapters 01 to 07 build sub-assemblies on the bench, each drawn in the place it has on the printer. chapters 08 and 09 carry them on
- 42 of the 241 steps move nothing. 11 are the steps of chapter 10. 8 are the "Assembly Complete" steps of chapters 01 to 08. the other 23 are checks, work that adds no part (tightening, greasing, tensioning) and steps for things the CAD does not have: they point at the parts involved

## bodies without a name

outside the circuit boards, ten bodies in seven places carry no name in the CAD (`=>[0:1:1:114]` and the like). what each one is was settled in its chapter.

| CAD path | bodies | what it is | part of the page |
|---|---|---|---|
| `Z-Axis Assembly:1/Steve Idler Latch v32 v1:1/=>[0:1:1:114]` | 1 | the Z tension arm | `zcol-arm` |
| `Z-Axis Assembly:1/Lip Spool Holder:1/=>[0:1:1:118]` | 2 | the keystone part and the lip part of the Lip Spool Holder | `zcol-cap`, `zcol-cradle` |
| `Bed Assembly:1/z_belt_retainer_alternative:1/=>[0:1:1:158]` | 1 | the Z belt retainer block | `zcol-retainer` |
| `Toolhead Assembly:1/olli3D_Fan Housing_REV A v2:1/=>[0:1:1:434]` | 1 | the housing of the part fan enclosure | `final-fan-enclosure` |
| `Base Unit Assembly:1/Base Unit Electronics:1/2510 Axial Fan:1/=>[0:1:1:1196]` | 2 | housing and rotor of the right fan of the base | `base-fan-right` |
| `Base Unit Assembly:1/Base Unit Electronics:1/2510 Axial Fan (1):1/=>[0:1:1:1200]` | 2 | housing and rotor of the left fan of the base | `base-fan-left` |
| `Base Unit Assembly:1/switch_pcb_mount:1/=>[0:1:1:1219]` | 1 | the switch PCB mount | `base-switch-mount` |

## what is left out, and why

8 placed bodies: chapter 03 leaves out 3, chapter 04 2, chapter 08 2 and chapter 09 1. the reasons are those of `build/accounting.json`. nothing is unaccounted for.

| bodies | CAD path, below the root | reason, as the build records it |
|---|---|---|
| 2 | `Motion Assembly:1/Z Drive Assembly:1/Z Drive Main Body [3DP]:1`, two of the three solids of that name | a support printed into a pocket of the Z drive main body: LDO's parts list has the printed support removed before assembly |
| 1 | `Motion Assembly:1/Z Drive Assembly:1/Z Drive Outer Housing [3DP]:1`, the smaller of the two solids of that name | a tab under the Z drive outer housing, 0.2 mm clear of it: it runs through the place of the motor's lug and reaches below the feet, as a printed-in support does |
| 2 | `Bed Assembly:1/bed_spring_retainer_ring:1` and `:2`, the smaller of the two solids of each | the support printed into the opening of the bed spring retainer ring: removed before assembly |
| 2 | `Base Unit Assembly:1/Left Side Walls:1/M2.5x4x3 Heatset Insert, Brass (7):1` and `Base Unit Assembly:1/Right Side Walls:1/M2.5x4x3 Heatset Insert, Brass (18):1` | a second M2.5x4x3 heat set insert in the place of another: the CAD holds this insert of a back side panel twice |
| 1 | `Toolhead Assembly:1/olli3D_Fan Housing_REV A v2:1/olli3D Part Cooling Fan Nozzle_FDM_ver 04.6 v1:1`, the smaller of the two solids of that name | a sheet 0.4 mm thin across the inlet of the part fan enclosure's duct, a solid of its own under the duct's name: it closes the way of the air, as a support printed with the part does, and LDO's picture of the printed enclosure shows the inlet open |

the transcripts of chapters 03, 04, 08 and 09 hold the sizes and places. whether the tab under the outer housing is a support is a question for LDO: it is on the list in [guide-findings.md](../guide-findings.md).

## the circuit boards

the CAD models six boards down to the component: 4,502 placed bodies. each board is drawn as one part, simplified, and five of the six are a part of their own.

| board | CAD component | CAD group | bodies | drawn as | chapter |
|---|---|---|---|---|---|
| touch panel | `Touch Panel PCB Flat Top:1` | `Touchscreen Assembly:1` | 3,344 | `touch-board`, "Touch control board" | 05 |
| toolhead | `PV3 Toolhead PCB V1.4_20230511 v1.step:1` | `Toolhead Assembly:1` | 652 | `final-toolhead-pcb`, "Toolhead PCB" | 09 |
| mainboard | `PV3 Mainboard:1` | `Base Unit Assembly:1` | 397 | `base-mainboard`, "Mainboard" | 08 |
| switch | `PV3 Switch PCB Ver1.0_20231026:1` | `Base Unit Assembly:1` | 66 | `base-switch-pcb`, "Switch PCB" | 08 |
| glass plate | `Glass Bed:1/LDO Positron Glass Plate PCB:1` | `Bed Assembly:1` | 37 | inside `final-glass-bed`, "Glass bed": 41 bodies with the glass, its two contact strips and the thermistor | 09 |
| Z carriage | `Z Carriage PCB V1.4:1` | `Bed Assembly:1` | 6 | `zcol-board`, "Bed breakout PCB" | 02 |

- the 74 surface bodies are 67 on the toolhead board, 6 on the touch panel board, and the mainboard's own circuit board, `PV3_MAIN PCB`, which the CAD draws as a surface and not as a solid
- a seventh board, `Front LED PCB` on the back of the front bumper, is one solid and is not counted among the 4,502. it is the part `base-led-pcb`
- the screen of the touch panel, `Display`, is one solid too. it is the part `touch-screen`, carried by the board
- the touch panel's board has no heat sink in the CAD. LDO's pictures show one on its back

## not in the CAD

the CAD has no belts, no wires or cables, no filament, no teflon tube, no light guide strips, no power switch and inlet, no Wi-Fi antenna, no SD card, no thermal pads, no silicone strip, no zip ties and none of the printed tools. it also has no Z top stopper and no bed cable guide: the Lip Spool Holder stands where the guide has the stopper. a step for one of these that installs nothing else moves nothing: it highlights the parts involved and points to the guide. the folded printer of guide 10 is not in the CAD either: the CAD holds the deployed printer only. the full list, with the hardware the CAD leaves out, is in [guide-findings.md](../guide-findings.md) under "in the guide, not in the CAD".
