# 06 toolhead: transcript

LDO guide 6, "6 - Positron V3.2 - Toolhead", read on 2026-12-23:
https://ldomotion.com/guides/6---positron-v32---toolhead

the guide's own text is not reproduced here. each entry says what the step shows.

the page draws the toolhead as it sits in the CAD, on the printer: nozzle up, the base plate lying flat, the belt retainer block under the plate, the hotend's heatsink on top of the plate and its fan hanging under the heatsink, in the cut-out of the plate. left, right, front and back below are the printer's.

## parts to print (2 steps)

### step 1, "Printed Parts"

one picture: the toolhead belt retainer block, a C-shaped block with six holes in its flat face and slots in its outer walls. quantity 1.

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Parts"

two instructions and four pictures. the guide ties picture 3 to instruction 1 and picture 4 to instruction 2. pictures 1 and 2 show the results.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | picture 3: the block seen from its recessed end, a brass insert in front of the round hole in the recess. picture 1: the same view with the insert seated | M3x4x5 heat set insert x1 | `th-belt-insert` |
| 2 | picture 4: four brass inserts above four holes of the flat face, two in each arm of the C. picture 2: the four inserts seated. the two chamfered holes near the corners stay empty in both | M2.5x3x4 heat set insert, no quantity in the text, four in the pictures | `th-inserts` |

## installation (4 steps)

the section opens with a remark that holds for the whole guide: every M2.5 screw is driven with the screwdriver from the kit. the page says so in a tip on `th-plate-screws`, the first step with an M2.5 screw.

### step 1, "Prepare the Toolhead Base Plate"

one instruction and two pictures. the guide ties picture 1 to the instruction. picture 2 shows the result.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | picture 1: the block with its inserts up, the base plate above it, countersinks up, and four countersunk screws above the four holes of the plate that lie over the inserts. picture 2: the plate screwed to the block | M2.5x6 FHCS, no quantity in the text, four in the picture | `th-plate`, `th-plate-screws` |

### step 2, "Install the Fan"

three instructions, one picture each.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the hotend as it comes, lying with the fan side of the heatsink up: heater block with sock and nozzle at one end, the finned heatsink with its threaded holes at the other. the instruction is to check that the nozzle is tight | | `th-fan`, as a check |
| 2 | the fan on the heatsink, four long screws above its corners | M2.5x14 wafer head screw, no quantity in the text, four in the picture | `th-fan`, `th-fan-screws` |
| 3 | a photograph of the hotend with the fan screwed on, seen on the fan: where the fan wire leaves the fan and how it lies | | `th-fan-screws`, as a check that points to the guide |

### step 3, "Install the Toolhead Base Plate"

two instructions and three pictures. the guide ties picture 2 to instruction 1 and picture 3 to instruction 2. picture 1 shows the result.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | picture 2: seen on the fan, the base plate with the block beside the hotend, the open end of the plate's cut-out toward the fan, and four button head screws at the holes on both sides of the cut-out. picture 1: the result, the fan in the cut-out and the screw heads on the fan's side of the plate | M2.5x6 BHCS, no quantity in the text, four in the picture | `th-base`, `th-base-screws` |
| 2 | picture 3: a photograph of the built toolhead, seen on the fan: the way the fan wire runs past the plate | | `th-base-screws`, as a check that points to the guide |

### step 4, "Assembly Complete"

the picture of the result from step 3 again, with the remark that the rest of the toolhead follows later. page step `th-complete`.

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| the toolhead stands nozzle up. the fan hangs under the heatsink and its screws go in from below. the four M2.5x6 BHCS also go in from below | the pictures show the hotend turned over, the fan set on top and the screws from above | drawn as in the CAD, seen from below, with a tip on `th-fan` |
| `Heatset Insert, Brass, M2.5x4x3`: 4 mm across, 3 mm long | "M2.5x3x4" | named M2.5x4x3 heat set insert, as in the CAD and the other chapters, with a tip on `th-inserts` |
| `Toolhead Bottom Plate [CNC]` | "toolhead base plate" | named Toolhead base plate |
| `Hotend Assembly` holds 17 solids: the hotend (11), the fan (2) and the fan's four screws | the hotend comes assembled. the fan and its screws are put on | the hotend is one part of 11 solids. the fan and each screw are parts of their own |
| the toolhead has seven M2.5x4x3 inserts | four in the block (pictures) | the four whose centre lies in the block. the other three sit in the fan housing and the bowden guide: guide 9 |
| the toolhead has nine M2.5x6 FHCS | four through the plate into the block (picture) | the four that end in the block's inserts. the other five go through the top plate: guide 9 |
| the toolhead has six M2.5x6 BHCS | four through the plate into the heatsink (picture) | the four that reach into the heatsink. the other two hold the toolboard cover: guide 9 |
| the cut-out of the plate is 25.6 mm wide and open toward the back. the fan is 25 mm wide. the heatsink is 35 mm wide and lies on the two arms beside the cut-out | step 3 shows plate and hotend side by side and says to line up the holes | `th-base` slides the plate with the block onto the hotend in the plane of the plate, from the open end of the cut-out |
| the two chamfered holes near the front corners of the block hold nothing. the tips of two M2.5x20 FHCS of guide 9 end in them | empty in the pictures | `th-inserts` says they take no insert |
| the Positron repository's file name gives the block as primary (`Toolhead_Belt_Retainer_Block - 1x - Primary - HS - V1.0.stl`) | drawn in the colour of all printed parts | primary |

quantities agree: one M3x4x5 insert, four M2.5 inserts, four M2.5x6 FHCS, four M2.5x14 wafer head screws and four M2.5x6 BHCS in the CAD and in the guide's pictures.

## not drawn

- the fan wire, the heater wires and the thermistor wire: not in the CAD. the two steps that mention the fan wire point to the guide's photographs
- no CAD instance is left out by this chapter

## what stays for chapter 09

the chapter takes 32 of the 713 instances of `Toolhead Assembly:1`. the other 681 are installed by guide 9 ("Route the Belt", "Install the Fan into the Enclosure", "Install the Toolhead", "Install Toolhead PCB"):

| instances | count | where |
|---|---|---|
| `PV3 Toolhead PCB V1.4_20230511` | 652 | the toolhead board, on the right |
| `5015 Blower Fan` | 2 | in the fan housing |
| `olli3D_Fan Housing_REV A` | 3 | between the plates |
| `Toolhead Top Plate` | 1 | on the heatsink and the fan housing |
| `Toolboard Cover` | 1 | over the board |
| `Bowden Guide [3DP]` | 1 | between the plates, at the right back |
| `M2.5x4+5 Standoff, Brass` | 2 | between the fan housing and the board |
| `M2.5x20 FHCS` | 3 | through the top plate and the fan housing into the base plate |
| `M3x6 FHCS` | 5 | four through the base plate into the carriage of the X rail, one into the M3 insert of the block |
| `M3x10x0.5 Washer` | 1 | under that one M3x6 FHCS, on the belts |
| `Heatset Insert, Brass, M2.5x4x3` | 3 of 7 | two in the fan housing, one in the bowden guide |
| `M2.5x6 BHCS` | 2 of 6 | along x, into the standoffs |
| `M2.5x6 FHCS` | 5 of 9 | four through the top plate into the heatsink, one into the bowden guide |

## where the toolhead ends up

the toolhead is built on the bench in the place it has on the printer. the chapter publishes it as `assemblies.toolhead`: the belt retainer block, which carries the inserts, the base plate and the plate's screws, and the hotend, which carries the fan and the fan's screws. chapter 09 carries both onto the carriage of the X rail.
