# 01 extruder: transcript

LDO guide 1, "1 - Positron V3.2 - Extruder", read on 2026-12-23:
https://ldomotion.com/guides/1---positron-v32---extruder

the guide's own text is not reproduced here. each entry says what the step shows.

the guide builds the first extruder of the kit. the CAD draws the later Extruder V2 (see "CAD vs guide"). the page plays the CAD in the guide's steps and order.

a picture "not tied" is one the guide lists in a step without assigning it to an instruction.

## parts to print (2 steps)

### step 1, "Printed Parts"

four pictures, one printed part each, with the quantity to print.

| picture | shows | quantity |
|---|---|---|
| 1 | extruder main body: a C-shaped body around a round opening, with a tall mounting block on one side | 1 |
| 2 | extruder motor plate: a ring-shaped plate with two ears and a block that has a large round hole | 1 |
| 3 | extruder bottom plate: a small flat plate with a round hole and screw holes | 1 |
| 4 | extruder guidler: a short lever with a fork at one end and a hole through its side | 1 |

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Part"

| instruction | pictures show | hardware | page step |
|---|---|---|---|
| 1 | the guidler with a heat set insert beside the hole in its side. a second picture, not tied, shows the insert seated | M3x6x5 heat set insert x1 | `ext-prep-guidler` |
| 2 | the main body with three heat set inserts above three holes of its large flat face. a second picture, not tied, shows them seated | M2.5x3x4 heat set insert. the text gives no number, the picture shows three | `ext-prep-body`, `ext-prep-plate` |

## installation (9 steps)

the section opens with a remark: every M2.5 screw is to be driven with the screwdriver that comes with the kit.

### step 1, "Install the Shaft and Primary Gear"

six pictures. two are not tied: an exploded view (the shaft above the motor plate with the bearing seated, the primary gear and a set screw below) and a side view (shaft and gear on the plate, the second bearing below).

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the flanged bearing above the hole of the motor plate, flange up, on the side of the plate that carries the block | MF148ZZ bearing x1 | `ext-plate-bearing` |
| 2 | the shaft, a three-pin carrier on a stub shaft, pushed through the bearing from that same side | shaft x1 | `ext-plate-shaft` |
| 3 | from the side: the primary gear on the shaft below the plate, its wide teeth toward the plate, a set screw beside it. the set screw goes on the flat of the shaft and should come with thread locker on it | primary gear x1, M3x3 set screw x1 | `ext-gear` |
| 4 | from the side: the second bearing on the end of the shaft, below the gear. shaft end and bearing are to sit flush | MR148ZZ bearing x1 | `ext-shaft-bearing` |

### step 2, "Install the Bottom Plate"

four pictures. two are not tied: the joined motor plate and main body from the side, and the finished step with the bottom plate screwed on.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the motor plate with shaft, gear and bearing above the main body, about to be joined | | `ext-join` |
| 2 | the pair turned over, the bottom plate above it and three button head screws above the plate. the screws go straight into the printed part | M2.5x18 BHCS. the text gives no number, the picture shows three | `ext-bottom`, `ext-bottom-screws` |

### step 3, "Prepare the Extruder Guidler"

three pictures. the one not tied shows the idler gear with its bushing in, and the shaft above the guidler.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the bushing above the idler gear, the 4x16 shaft and the guidler beside them | bushing x1, idler gear x1 | `ext-idler` |
| 2 | the idler gear in the fork of the guidler, held by the shaft | 4x16 shaft x1 | `ext-idler`, `ext-idler-pin` |

### step 4, "Check the Filament Path"

one picture: the body seen from the open side where the guidler will sit, with a line drawn through the filament holes of the body, past the groove of the primary gear. a piece of filament serves as the gauge. page step `ext-filament-path`, where nothing moves.

### step 5, "Install the Extruder Guidler"

four pictures. the two not tied show each screw driven in.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the guidler beside the open side of the body, and a long button head screw above a hole of the motor plate. the screw goes straight into the printed part | M3x25 BHCS x1 | `ext-guidler-in`, `ext-pivot` |
| 2 | a shorter screw above a hole in the block of the motor plate. it goes straight into the printed part | M2.5x18 BHCS x1 | not drawn: the CAD has no such screw. noted on `ext-pivot` |

### step 6, "Install the Bowden Coupler"

two pictures: the coupler seated in the end of the body (not tied), and the coupler beside the body before it goes in. any rubber comes off the coupler first, and its flange ends flush with the body. hardware: bowden coupler x1. page step `ext-bowden`.

### step 7, "Install the Thumbscrew"

two pictures: the thumbscrew in, its knob at the body (not tied), and the thumbscrew drawn out along its axis with the spring and a washer on its thread, the washer nearest the body. hardware: washer x1 (from the fastener kit), 1x5.9x11.3 spring x1, M3x30 thumbscrew x1. page step `ext-tension`.

### step 8, "Install the Endstop"

three pictures. the one not tied shows the endstop mounted.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the endstop and two screws drawn out in front of the block of the motor plate | M2x10 self-tapping screw x2 | `ext-switch`, `ext-switch-screws` |
| 2 | from above: the path of the wires, from the endstop through the gap beside the seat of the motor. the wires are soldered on straight and may need bending | | `ext-switch-wires` |

### step 9, "Assembly Complete"

one picture of the finished extruder. the motor and the rest of the planetary gearbox come in a later guide. page step `ext-complete`.

## CAD vs guide

### which extruder the CAD draws

the CAD group is named `Extruder BETA v1.1`. its four printed bodies were compared with the STL files of the Positron repository at `75ac17a` (`Printed Parts & CAD Models/Current Release Printed Parts/Extruder`): the volume each encloses, and the volume the CAD body and the STL do not share when laid over each other.

| CAD body | volume | repository file | volume | not shared |
|---|---|---|---|---|
| `Z_ENDSTOP_Extruder Motor Plate [3DP]` | 6,244 mm³ | `[a]_extruder_v2_motor_plate` | 6,237 mm³ | 46 mm³ |
| | | `OLD Extruder v1/Extruder_Motor_Plate` | 5,364 mm³ | 1,524 mm³ |
| `Extruder Bottom Plate [3DP]` | 3,035 mm³ | `[a]_extruder_v2_bottom_plate` | 3,041 mm³ | 23 mm³ |
| | | `OLD Extruder v1/Extruder_Bottom_Plate` | 3,284 mm³ | other outer size |
| `Extruder Guidler [3DP]` | 3,690 mm³ | `[a]_extruder_v2_guidler` | 3,689 mm³ | not laid over each other: the file lies at another angle than the CAD body. the principal second moments agree: 9.83, 24.85, 111.04 mm² in the CAD and 9.86, 24.85, 111.09 mm² in the file |
| | | `OLD Extruder v1/Extruder_Guidler` | 3,524 mm³ | other outer size |
| `Extruder Main Body [3DP]` | 12,858 mm³ | `extruder_v2_main_body_m3x35` | 12,855 mm³ | 59 mm³ |
| | | `extruder_v2_main_body_m3thumbscrew` | 12,753 mm³ | 162 mm³ |
| | | `OLD Extruder v1/Extruder_Main_Body` | 8,719 mm³ | other outer size |

so the CAD draws Extruder V2, and its main body is the variant for an M3x35 screw, not the one for the thumbscrew: against the thumbscrew file the CAD body has about 100 mm³ more material, at its front. the CAD still draws a thumbscrew in it.

the README beside those files lists the hardware of the Extruder V2. it agrees with the CAD: two M2x10 self-tapping screws, three M3x25 BHCS (one through the bottom plate into an insert in the motor plate, two into the motor), two M3x8 BHCS, four M3x4x5 heat set inserts, two M4 nuts and M4x10 BHCS, the tension screw with spring and washer.

the wiki's page [Extruder V2](https://wiki.positron3d.com/en/Printers/Positron/Hardware/Extruder-V2) is marked as work in progress and holds four exploded views, which show the same arrangement as the CAD. the page's notes link to it.

### step by step

| CAD | guide | the page |
|---|---|---|
| four `M3 Threaded Insert`, all alike, 5.0 mm across and 3.85 mm long: two in the underside of the main body, one in the back face of the guidler, one in the underside of the motor plate | one M3x6x5 insert in the guidler, three M2.5x3x4 inserts in the main body. none in the motor plate | drawn as in the CAD and named M3x4x5 heat set insert, after the measured size and the repository's parts list. the motor plate's insert gets its own step, `ext-prep-plate`, with a note that the guide does not have it |
| the four inserts share one name | | told apart by height: the lowest two are the main body's, the next is the guidler's, the highest the motor plate's |
| both bearings are named `MF148ZZ`. `MF148ZZ:1` has a flange, 15.6 mm across. `MF148ZZ (1):1` has none, 14.0 mm across | MF148ZZ in the motor plate, MR148ZZ on the end of the shaft | named as in the guide. a note on `ext-shaft-bearing` |
| no set screw | an M3x3 set screw holds the primary gear on the flat of the shaft | listed as an item of `ext-gear`, marked as not drawn, with a note |
| the end of the shaft stands 0.25 mm proud of the bearing | flush | the guide's check is kept as a note |
| nothing joins the motor plate and the main body alone. the pivot screw clamps the motor plate against the bottom plate, and the two M3x25 BHCS of the motor pass through both | an M2.5x18 BHCS through the block of the motor plate (step 5) | a note on `ext-join` |
| two `M3x8 BHCS` from below, through the bottom plate into the inserts of the main body | three M2.5x18 BHCS, straight into the printed part | drawn as in the CAD, with a note on `ext-bottom-screws` |
| the heads of the two `M3x25 BHCS` of the motor sit inside the main body, above the bottom plate. the holes of the bottom plate in line with them are 3.6 mm wide, and the heads are 5.7 mm: the screws cannot go in through the plate | the motor screws go in from below in guide 9, long after the bottom plate is on | the screws stay with the final assembly chapter. a note on `ext-bottom` states what the CAD shows |
| the bottom plate goes on from below | the guide turns the extruder over and puts the bottom plate on from above | the page keeps every part in its place on the printer and looks from below |
| the idler gear fits into the fork of the guidler from the back face only | the picture shows an open fork | drawn from the back |
| the hole for the 4x16 shaft is closed at the top of the guidler but for a small hole: the shaft goes in from below | the picture shows the shaft above the guidler | drawn from below |
| a boss on top of the guidler, over the shaft, sits 1.6 mm deep in a groove under the motor plate. the groove curves about the pivot and runs out at the back edge of the plate. with both plates in place no straight path into the pocket is free: from the back the boss cuts the wall of the groove in a strip 1.3 mm wide | the guidler goes into the open side of the body after the bottom plate is on | drawn from the back, in the guide's order, with a note on `ext-guidler-in` |
| one screw, named `M3x24 BHCS` and 24.25 mm long under the head: head under the bottom plate, through the bottom plate and the guidler, into the insert of the motor plate | an M3x25 BHCS from the motor plate side, straight into the printed part | drawn as in the CAD and named M3x24 BHCS, with a note that the guide and the repository's parts list name an M3x25 BHCS |
| no further screw at the guidler | a second screw, M2.5x18 BHCS, through the block of the motor plate | not drawn. named in the note on `ext-pivot` |
| `ECAS`, two solids. its flange stands 0.7 mm proud of the body | the flange ends flush | one part, bowden coupler. the text follows the guide |
| `M3 Thumb Screw`, two solids: a threaded rod 36.5 mm long and a knob 12 mm across | M3x30 thumbscrew | one part, named M3 thumbscrew, with a note on `ext-tension` |
| `BMG Spring`, 6.0 mm across and 13.0 mm long, drawn at full length so that it runs 2.3 mm into the knob | 1x5.9x11.3 spring | named as in the guide |
| `Nylon Washer`, 8 mm across and 1 mm thick, between the spring and the body | a washer from the fastener kit, nearest the body | named washer |
| the endstop is four solids named `限位开关.step`. its two screws go in from the front, through the endstop into the block of the motor plate | the endstop is screwed to the printed part | one part, endstop |
| the motor plate is named `Z_ENDSTOP_Extruder Motor Plate`: the block that carries the endstop is part of it | the guide's motor plate carries that block too | no difference |
| the file names give the main body no prefix and the other three the prefix `[a]_`. the files of the first extruder say the same: main body primary, the rest accent | the pictures show all four in one colour | main body primary, motor plate, bottom plate and guidler accent |

## not drawn

- M3x3 set screw x1: not in the CAD. an item of `ext-gear`
- M2.5x18 BHCS x4 (three in the bottom plate, one in the motor plate) and M2.5x3x4 heat set insert x3: hardware of the guide's first extruder. the CAD's Extruder V2 has none
- the wires of the endstop: not in the CAD. `ext-switch-wires` points at the endstop
- the piece of filament for the check: an item of `ext-filament-path`

no CAD instance is left out.

## left for later chapters

15 of the 51 instances of `Extruder BETA v1.1:1` are not this chapter's.

| instances | count | belongs to |
|---|---|---|
| `LDO-36STH20-1004AHG` | 2 | guide 9, step 3: the motor |
| `Planetary_Gear` | 6 | guide 9, step 3: three planetary gears and their three bearings |
| `Planetary_Gearbox_Cover` | 1 | guide 9, step 3: the cover |
| `M3x25 BHCS` | 2 | guide 9, step 3: the motor screws. their heads sit inside the main body, above the bottom plate, and they pass through the main body and the motor plate. their straight way in from below is closed by the bottom plate (see "CAD vs guide"). the guide names M3x20 BHCS |
| `M4x10 BHCS` | 2 | guide 2, step 13: the extruder onto the Z column. the upper one passes through the motor plate, the lower one through the main body |
| `M4 Nut` | 2 | guide 2, step 13 |

## where the extruder ends up

the extruder sits on the right side of the Z column: x from -171 to -115, y from -124 to -81, z from 158 to 202. the chapter builds it on the bench in that place. it has three roots, the main body, the motor plate and the guidler, because the guide works on each alone before they come together.
