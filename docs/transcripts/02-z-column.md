# 02 z column: transcript

LDO guide 2, "2 - Positron V3.2 - Z Column", read on 2026-12-23:
https://ldomotion.com/guides/2---positron-v32---z-column

the guide's own text is not reproduced here. each entry says what the step shows.

a picture "not tied" is one the guide lists in a step without assigning it to an instruction. most of them show the result of an instruction.

the page draws the column upright, as it stands on the printer: the rail on the front of the extrusion, the latch and the left joint plate on its left side, the extruder on its right side. the guide's pictures show it lying on the bench for most steps.

## parts to print (2 steps)

### step 1, "Printed Parts"

eleven pictures, one entry each, with the quantity to print.

| picture | shows | quantity |
|---|---|---|
| 1 | Z top stopper: a low block with a flat underside and an arched top, a hole through its flat face, a step cut into one end | 1 |
| 2 | Z PCB spacer: a thin plate with a rectangular recess and a half-round cut-out in two of its edges | 1 |
| 3 | Z belt tensioner block, the part step 8 calls the Z belt retainer block: a block with two round holes in one face, two curved toothed slots below them and a low foot beside them | 1 |
| 4 | Z tension arm: a lever with a ring at one end, a square opening in its side and a round hole in the other end | 1 |
| 5 | Z tension pivot: a short tube on a T-shaped foot | 1 |
| 6 | Z tension stop: a small block with a counterbored hole and one hollowed side | 1 |
| 7 | Z tension plug: a small cube with a rounded nose on one face | 1 |
| 8 | edge connector alignment tool: an open box with a post at each corner and openings in its floor | 1 |
| 9 | Z rail alignment jig: two U-shaped blocks, stepped on the inside | 2 |
| 10 | bed cable guide: a short bar with a half-round channel along its top and two square windows in one side, on a T-shaped foot | 1 |
| 11 | tension arm, updated version for a ball plunger: the lever without the opening in its side. the entry says that kits with a 5 mm ball plunger print this arm and leave out the first arm and the plug | 1 |

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Part"

two pictures: the top stopper with a heat set insert beside the hole in its flat face (instruction 1), and, not tied, the insert seated.

hardware: M3x4x5 heat set insert x1. page step `zcol-prep-insert`, which presses the insert into the part the CAD has in the stopper's place (see "CAD vs guide").

## installation (14 steps)

the section opens with a remark: every M2.5 screw is to be driven with the screwdriver that comes with the kit. the page says so on `zcol-board-screws`.

### step 1, "Assembling the Left Z Joint Plate"

three pictures. the first serves instructions 1 to 3: an exploded view of the plate, an L with a tall arm and a short foot, two countersunk screws on one side of it, and on the other side two hex nuts, then two idlers and two nylock nuts. a pin sits in the tip of the foot. the last picture, not tied, shows the plate finished.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the two screws before two holes of the plate | M3x18 FHCS x2 | `zcol-plate-screws` |
| 2 | a hex nut and an idler for each screw, on the other side of the plate. the nuts are done up tight on the plate, which makes the screws rigid | M3 hex nut x2, 6mm idler x2 | `zcol-plate-idlers` |
| 3 | the pin in the foot: the plate comes with it | M3x5 dowel pin x1 | shown with the plate from `zcol-plate-screws` on, with a note |
| 4 | the idlers on the screws, two nylock nuts before them. the nuts must leave the idlers free to turn | M3 nylock nut x2 | `zcol-plate-nylocks` |

### step 2, "Assembling the Z Idler Latch"

five pictures, one per instruction.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the tension arm with a ball beside the opening in its side. the ball is to fall to the end of the bore and stand a little proud of the arm's end | 6mm bearing ball x1 | `zcol-latch-ball` |
| 2 | the ball seated, showing in the hole at the end of the arm, and a spring beside the opening | 0.7x5x10mm spring x1 | `zcol-latch-spring` |
| 3 | the plug closing the opening. friction holds it. super glue may be added, away from the spring and the ball | plug x1 | `zcol-latch-plug` |
| 4 | the arm drawn see-through: plug, spring and ball in a row along the bore. the test: the ball gives when pressed and comes back | | check note on `zcol-latch-plug` |
| 5 | the version for a ball plunger: the arm without the opening, a brass ball plunger before the hole in its end | ball plunger x1 | not drawn. a note on `zcol-latch-plug` |

### step 3, "Prepare the Z Sliding Idler Block"

two pictures. the first, not tied, shows the block finished. the second serves both instructions: the block, a bar with a key along one side and an ear with a hole at one end, a countersunk screw on one side of the ear, an idler and a nylock nut on the other.

| instruction | hardware | page step |
|---|---|---|
| 1 | M3x18 FHCS x1, 6mm idler x1 | `zcol-slider-idler` |
| 2 | M3 nylock nut x1. the idler must turn freely | `zcol-slider-nylock` |

### step 4, "Prepare the Bed Carriage Block"

five pictures. the first, not tied, shows the block lying in the alignment tool and the board above it, its connector down.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the tool, the block and the board above one another | | `zcol-board` |
| 2 | the board in the pocket of the block, two countersunk screws above two of its holes | M2.5x6 FHCS x2 | `zcol-board-screws` |
| 3 | the screws in, the spacer above the board | | `zcol-spacer` |
| 4 | the spacer lying on the board. a piece of tape may hold it | | tip on `zcol-spacer` |

### step 5, "Load T-nuts"

one picture: the extrusion lying flat, seven roll-in nuts in the slot of its wide face. the text gives no number.

hardware: M3 roll-in nut x7. page step `zcol-tnuts`.

### step 6, "Install the Linear Rail onto the Extrusion"

four pictures for six instructions.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the rail on the extrusion with its carriage on it. the rail has nine holes, and one of its ends stands past the end of the extrusion | | `zcol-rail` |
| 2 | no picture. rails come greased from batch 2 on, and the text says how to tell | | check note on `zcol-rail` |
| 3 | a printed jig over rail and extrusion near either end, seven screws above the holes between them. the screws stay loose for now | M3x8 SHCS x7, by the picture | `zcol-rail-screws` |
| 4 | the same picture: the first and the last hole of the rail stay empty | | `zcol-rail-screws` |
| 5 | the thumb screw under the large hole at the end of the extrusion | M6x23 thumb screw x1 | `zcol-rail-tighten` |
| 6 | the thumb screw in, its thread showing in the first hole of the rail. the screws are tightened from the middle outwards | | `zcol-rail-tighten` |

### step 7, "Install the Bed Carriage Block"

three pictures. two are not tied: the block on the carriage of the rail with four screws above its four holes, and the screws in. the third shows the block above the carriage.

hardware: M3x12 SHCS x4, by the picture. page steps `zcol-carriage` and `zcol-carriage-screws`. before them comes `zcol-shim`, for an optional part the CAD has on the carriage of the rail and the guide does not (see "CAD vs guide").

### step 8, "Install the Z Belt Retainer Block"

four pictures. two are not tied: the block with two socket head screws seated in two holes of one face, and the block mounted.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the two screws before two holes of the block, two smaller holes beside them in the same face. the screws cut their own thread | M3x10 SHCS x2 | `zcol-retainer-screws` |
| 2 | the block beside the left side of the bed carriage block, two long screws pointing at it | M2.5x14 BHCS x2, by the picture | `zcol-retainer`, `zcol-retainer-bolts` |

### step 9, "Install the Z Sliding Idler Block"

seven pictures. three are not tied and show the column from its left side: with the stop on the slot, with the arm on the pivot above the stop, and with the sliding idler block in the end of the slot.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a side view: a nut in the slot, 88 mm from the end of the extrusion, the end the rail stands past | M4 hex nut x1 | `zcol-stop-nut` |
| 2 | the pivot in the slot, and before it the arm, a washer and a screw. the picture already has the stop beside the pivot | M3x10x1 washer x1, M3x12 wafer head screw x1 | `zcol-pivot`, `zcol-latch`, `zcol-latch-screw` |
| 3 | the stop and a button head screw before the slot, where the nut is | M4x10 BHCS x1 | `zcol-stop`, `zcol-stop-screw` |
| 4 | the long spring and the sliding idler block before the end of the slot | 0.7x5x50mm spring x1 | `zcol-slider` |

### step 10, "Install the Z Top Stopper"

two pictures: the stopper at the end of the extrusion, behind the end of the rail (not tied), and a socket head screw above the last hole of the rail.

hardware: M3x12 SHCS x1. page steps `zcol-holder-bearing`, `zcol-holder-join`, `zcol-holder-screws`, `zcol-cap` and `zcol-cap-screw`, which put together and put on what the CAD has in the stopper's place. the guide has none of the first three (see "CAD vs guide").

### step 11, "Install the Left Z Joint Plate"

four pictures. two are not tied: a side view with three nuts in the slot near the bottom end, and the plate mounted with its idlers outward.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a side view: three nuts before the bottom end of the slot | M4 hex nut x3 | `zcol-joint-nuts` |
| 2 | the plate on the extrusion, three button head screws before it. the text of this instruction names the right Z joint plate. the title of the step and the picture show the left one | M4x10 BHCS x3, by the picture | `zcol-joint-plate`, `zcol-joint-screws` |

### step 12, "Insert the Bed Cable Guide"

two pictures, neither tied: the column from its right side with the cable guide and two hex nuts before the bottom end of the slot in that side, and the cable guide in the slot, high up, with a nut lower in the slot. the text gives no number of nuts.

hardware: M4 hex nut x2, by the picture. page step `zcol-extruder-nuts`.

### step 13, "Install the Extruder"

two pictures: the column upright with the extruder beside it, two button head screws, and a dimension of 30 mm from the end of the extrusion to the underside of the extruder's printed part. the second, not tied, shows the screws in.

hardware: M4x10 BHCS x2, by the picture. page steps `zcol-extruder` and `zcol-extruder-screws`.

### step 14, "Assembly Complete"

one picture of the finished column, upright: the rail in front with the bed carriage block on its carriage, the retainer block and the latch on the left, the joint plate at the foot, the extruder without its motor on the right, the cable guide above it. the motor comes in a later guide.

page step `zcol-complete`.

## CAD vs guide

### the latch and the retainer block are the guide's parts under other names

the printed bodies were compared with the STL files of the Positron repository at `75ac17a`, by the volume each encloses and by its outer size.

| CAD body | volume | repository file | volume |
|---|---|---|---|
| `Steve Idler Latch v32 v1:1/=>[0:1:1:114]`, 7.0 x 14.3 x 47.2 mm | 2,334 mm³ | `Bed/Z_Tension_Arm - 1x - Primary - V1.3` | 2,328 mm³ |
| | | `Bed/Z_Tension_Arm_ball_plunger - 1x - Primary` | 2,807 mm³ |
| | | `Bed/TEMPORARY FOLDER - OLD PARTS/Z_Idler_Latch - 1x - Primary - V1.0` | 2,278 mm³, 10.0 mm wide |
| `Steve Idler Latch v32 v1:1/Pivot` | 554 mm³ | `Bed/Z_Tension_Pivot - 1x - Accent - V1.3` | 555 mm³ |
| `Steve Idler Latch v32 v1:1/Z_Tension_Stop` | 765 mm³ | `Bed/Z_Tension_Stop - 1x - Accent - V1.3` | 747 mm³, the same outer size |
| `Steve Idler Latch v32 v1:1/顶杆堵头` | 198 mm³ | `Bed/Z_Tension_Plug - 1x - Accent - V1.0` | 198 mm³ |
| `z_belt_retainer_alternative:1/=>[0:1:1:158]`, 15.0 x 22.5 x 31.0 mm | 7,993 mm³ | `Bed/Z_Belt_Retainer - 1x - Primary - V1.3` | 7,992 mm³ |
| | | `Bed/TEMPORARY FOLDER - OLD PARTS/Z_Belt_Retainer_Block - 1x - Primary - V1.0` | 8,381 mm³ |
| `z_pcb_spacer` | 287 mm³ | `Bed/Z_PCB_Spacer - 1x - Any - Non-Conductive - V1.0` | 287 mm³ |

the three files of `Experimental Release Printed Parts/Alternative Idler Latch by Steve Builds` are byte for byte the arm, pivot and stop V1.3 of the current release. `Bed/New Z Tension Arm.md` calls that arm the default from batch 3 on. so the CAD's "Steve Idler Latch" is the tension arm with ball, spring and plug that guide step 2 builds, and `z_belt_retainer_alternative` is the current Z belt retainer, with the two M3x10 SHCS that `Bed/New Z Belt Retainer.md` adds and guide step 8 drives in. the page draws both in the guide's steps under the guide's names. no difference is noted on the steps beyond the names.

### the top of the column

the CAD has no Z top stopper. where the guide has it, the CAD has a `Lip Spool Holder:1` of 21 solids. no guide has it. by Erik's decision for the Positron team on 2026-12-24 it is part of V3.2.2, and the page shows how it is put together. nobody has written that down, so order, directions and text are deduced from the CAD, as in chapter 01. for every statement this section says what it rests on.

| mark | meaning |
|---|---|
| **CAD** | measured in the CAD |
| **README** | the README of the holder, and the files beside it |
| **choice** | the CAD allows more than one way, and this one was chosen here |

the README is in the Positron repository among the printer mods, in `Printer Mods/Spool Holders/Lip Spool Holder`, read on 2026-12-23 and 2026-12-24 at `75ac17a`, CC BY-SA 4.0. beside it are a STEP file and two STL files. it says, in short: a spool holder that takes the place of the keystone of the Z column, for spools with an inner lip. it needs an M3 heat set insert, three M3 flat head screws 6 to 10 mm long and a 608 bearing, which does not come with the kit. it prints in two parts, flat and without supports. it does not say how the parts go together or onto the column. it has two pictures: a CAD view of the two printed parts joined, without bearing and screws, the three countersinks to the front, and a photo of a printer with a spool on the holder, behind the column.

**how it was measured.** the solids of the Z column were taken from the STEP with their exact surfaces. diameters, positions and gaps come from these surfaces. for the ways they were meshed to 0.01 mm, each moving part was stepped along its way in steps of 0.25 mm, and the volume it shares with every part already there was summed on a grid of 0.1 mm. the scripts and their output are in `build/ch02lip/`, which is not in git.

#### the parts

| CAD | repository file | what it is |
|---|---|---|
| `=>[0:1:1:118]`, the front one of two bodies of that name: 5,808 mm³, 30.0 x 21.0 x 36.0 mm, y -100.7 to -79.7 | `Keystone - Lip Spool Holder -v11`, 5,808 mm³, the same size. the repository's `Motion/Z_Top_Stopper - 1x - Accent - HS - V1.0` is 3,080 mm³ and 11.7 x 18.0 x 30.0 mm | the keystone part: a block on the top end of the extrusion, arched above, whose front edge reaches over the end of the rail, with a plate 3.0 mm thick hanging down behind the extrusion |
| `=>[0:1:1:118]`, the back one: 4,733 mm³, 30.0 x 10.0 x 36.0 mm, y -79.7 to -69.7 | `Lip - Lip Spool Holder - v11`, 4,732 mm³, the same size | the lip part: a flat back wall 2 mm thick, on it a hub in the middle and a trough around the lower side of the hub. it is open to the front and at the top |
| `M3x4x5 Heat Set Insert Brass`, 5.0 mm across and 4.0 mm long, y -87.1 to -83.1 at z 381.3 | an M3 heat set insert | inside the block of the keystone part |
| `M3x16 SHCS`, head to the front | not named | through the last hole of the rail (z 381.3) into that insert |
| `5972K501_Ball Bearing`, 13 solids, 22.0 mm across, 7.0 mm wide, bore 8.0 mm | a 608 bearing | on the hub, between the two printed parts |
| `M3x10 FHCS` x3, two solids each (a head and a shank) | three M3 flat head screws, 6 to 10 mm | through the plate of the keystone part into the lip part, heads to the front |

the bodies of the repository's STEP file have the volumes and the holes of the CAD's.

#### how it holds together

all of it **CAD**, where nothing else is said.

| question | answer |
|---|---|
| what holds the bearing | the hub, 8.0 mm across like the bore, runs through it from the back wall of the lip part to the keystone part. the bearing is caught between the two parts, in a space 8.4 mm deep for its 7.0 mm: 0.5 mm are free toward the keystone part and 0.9 mm toward the lip part. no shoulder or washer clamps its inner ring |
| what turns | the outer ring. the trough under it is 24.6 mm wide, so 1.3 mm are free around the ring, and in both parts a recess 23 mm wide and 0.2 mm deep lies opposite its faces. at the top the ring lies open between the two parts. README: the holder is for spools with an inner lip |
| the three FHCS: the keystone part | holes 3.0 mm wide with a countersink from 6.0 mm, 1.5 mm deep. the heads stand 0.2 mm out of the plate |
| the three FHCS: the lip part | holes 3.0 mm wide and 8.0 mm deep, closed at the end. an M3x10 reaches 6.8 mm into them and ends 1.2 mm above the bottom, an M3x6 reaches 2.8 mm. an M3x12 would be 0.8 mm too long, which fits the README's 6 to 10 mm. the upper screw runs through the middle of the hub |
| what the FHCS hold in | the print itself. the README has one insert, the keystone part's, and the holes are closed, so no nut can be behind them. the CAD draws hole and thread equally wide: whether the thread cuts in depends on the print. for comparison, the holes in which the two M3x10 SHCS of the Z belt retainer block cut their thread are 2.9 mm wide |
| the hole of the insert | 4.7 mm wide from the back face of the keystone part to 9.0 mm deep, then 3.5 mm to the front. the insert ends 3.4 mm below the back face. the screw from the front draws it toward the narrower hole |
| the M3x16 SHCS | ends level with the back face of the keystone part, 0.4 mm from the bearing. a longer one would touch it. the guide's M3x12 would reach 3.4 mm into the 4 mm of the insert |
| the heads of the FHCS on the column | 0.25 mm from the back face of the extrusion. the plate itself is 0.44 mm from it |
| height | the holder is drawn 0.25 mm too low: its block shares 39 mm³ with the end of the extrusion, and its hole for the column screw is at z 381.05, 0.25 mm under the screw, the insert and the hole of the rail. raised by 0.25 mm it rests on the extrusion, shares nothing with anything there, and the holes are in line. the page draws it where the CAD has it |

#### the steps

`zcol-prep-insert` cites guide step 1.2, the others cite 2.10, the stage of the build at which the guide puts on the stopper.

| step | what goes where | rests on |
|---|---|---|
| `zcol-prep-insert` | the insert goes into the keystone part from the back. from the front the hole is too narrow | CAD, README for the insert |
| | it has to sit below the surface, because the bearing turns in front of the hole | CAD |
| `zcol-holder-bearing` | the bearing goes onto the hub of the lip part from the front, the only side the hub is open to | CAD |
| | the lip part lies on its flat back | choice, see below |
| | how firmly the bearing sits on the hub is not said on the page: both are drawn 8.0 mm | not determined |
| `zcol-holder-join` | the keystone part goes onto the lip part from the front. the flat faces of the two meet, and the end of the hub meets the keystone part | CAD |
| `zcol-holder-screws` | the three FHCS go in from the front | CAD, README |
| | the outer ring has to turn freely afterwards | CAD: nothing touches it |
| `zcol-cap` | the holder goes onto the column from above, the plate behind the extrusion | CAD. from above and not from behind: choice, see below |
| | it presses the sliding idler block down against its spring | CAD: with the spring at 50 mm on top of the pivot the block sits 15.3 mm higher than drawn, and its key in the slot stands 5.3 mm out of the end of the extrusion, in the place of the holder's block. in place, the holder leaves the block 10 mm of travel. that the pivot stays where it is follows from the tension arm, which rests on the tension stop |
| `zcol-cap-screw` | the M3x16 SHCS goes through the last hole of the rail into the insert | CAD. the guide fastens the stopper through the same hole |

**what forces the order.** CAD, all of it.

- **the insert before the bearing and the lip part.** its hole opens in the back face, 5 to 10 mm from the axis of the bearing. the bearing covers it, and behind the bearing the closed back wall of the lip part. with both on, the insert would have to pass through 35 mm³ of the bearing and 23 mm³ of the wall
- **the bearing before the two printed parts are joined.** the hub runs through its bore and touches the keystone part. from above, through the open top, the bearing meets the hub (206 mm³)
- **the bearing and the keystone part before the screws**, which pass through one part into the other
- **the screws before the column.** their heads are 0.25 mm from the back face of the extrusion. no tool gets there
- **the spring and the sliding idler block before the holder.** the block of the holder covers the end of the slot they go in through
- **the holder before the M3x16 SHCS**, which ends in its insert

nothing after the holder depends on it: the nuts of the left joint plate come in from the bottom end of the slot. so the holder keeps the place of the stopper in the guide's order.

#### the way of every part

the parts already there are those of the step before.

| step | way | shares on the way | why |
|---|---|---|---|
| insert | from the back, 14 mm | 7.1 mm³ with the keystone part, all of it in place | the insert is 5.0 mm wide, the hole 4.7 mm: it is pressed in hot. drawn on the axis of its hole it would share 5.7 mm³ |
| bearing | from the front, 30 mm | nothing | the bore and the hub are both 8.0 mm |
| keystone part with the insert | from the front, 45 mm | nothing | |
| three FHCS | from the front, 40 mm | 0.01 mm³ with the lip part | thread and hole are both 3.0 mm. the head of the upper screw passes 1.3 mm under the block of the keystone part, and 4.3 mm are left between its axis and the block: room for a hex key or a slim driver |
| holder | from above, 45 mm | 38.9 mm³ with the extrusion, in place only | the holder is drawn 0.25 mm too low (see above). raised by that it shares nothing |
| M3x16 SHCS | from the front, 40 mm | 2.2 mm³ with the insert | thread |

ways that do not work: the insert from the front (32 mm³ of the keystone part), the holder from the front (the plate and the lip part cut through rail, extrusion and sliding idler block). the FHCS with the holder on the column cut through the extrusion.

#### choices

- **the lip part lies on its back, and the keystone part comes onto it.** the CAD allows the other way round as well: only the motion of one against the other counts. lying on its flat back wall, the lip part holds the bearing without a hand, whatever the fit on the hub is, and everything that follows comes from the same side: bearing, keystone part, screws
- **from above.** from behind the way is free too, once the holder is raised by the 0.25 mm. but the key of the sliding idler block then stands in its way and has to be held down. from above the holder pushes it down itself, and its plate slides along the back of the extrusion
- **when the holder is built.** right before it goes on. it could be built at any time after the insert is in

#### what the page does

- the keystone part and the lip part are two roots, because the lip part is worked on alone. the bearing hangs on the lip part (`parent: zcol-cradle`), the insert and all screws on the keystone part (`parent: zcol-cap`). `spoolHolder` in the chapter holds the two roots, and `assemblies.zColumn` carries them on
- the parts are named "Lip spool holder keystone", "Lip spool holder lip" and, after the README, "608 bearing"
- the first note of `zcol-prep-insert`, the first step of the chapter, says that the holder stands in the stopper's place, that its steps are worked out from the CAD and the files of the repository and are in no guide, and links to the README. `zcol-holder-bearing` says that the bearing does not come with the kit. `zcol-cap-screw` notes the M3x16 SHCS where the guide has an M3x12 SHCS
- the page draws every part in the place it has on the printer. so the lip part stands upright where the text lays it on its back
- the sliding idler block is drawn at its final height before the holder comes. `zcol-cap` says so
- the mesh of the keystone part lacks one face: the converter gives the cone of the upper countersink no triangles. in the steps before the screws are in, that hole shows without its cone

nothing here was tried on printed parts. the fits are those of the CAD.

### the shim on the carriage of the rail

`z_endstop_shim` is a plate 0.4 mm thick, 30.9 x 33.6 mm, between the carriage of the rail and the bed carriage block (y -105.57 to -105.17). the four M3x12 SHCS of the block pass through four closed holes in it, and a flange 1.2 mm wide runs 4.0 mm back along the right side of the carriage (x -169.5 to -168.3), in line with the lever of the endstop on the extruder.

no guide has it. the wiki's [Mods](https://wiki.positron3d.com/en/Printers/Positron/Mods) page, read on 2026-12-23, says the endstop on the extruder is triggered by the carriage of the Z rail, and its page [Z-Endstop Upgrade](https://wiki.positron3d.com/en/Printers/Positron/Mods/Z-Endstop) mounts and wires that endstop. neither names a shim. the rest of the wiki was not searched. the repository's `Experimental Release Printed Parts/Z Column/Z_Endstop_Shim - 1x - Accent - V1.0`, an STL file without a README, is 813 mm³ and 4.8 mm deep. the CAD body is 485 mm³ and 4.4 mm deep: another version of the part. laid over each other on 2026-12-24, the two have the same outline, the same four 3.0 mm holes and the same flange. the STL's plate is 0.8 mm thick, twice the CAD's, and its flange is tapered at both ends, where the CAD's is tapered at the bottom end (over 6 mm) and square at the top. the STL was committed on 2024-09-12 and has not changed since. the CAD export is of 2026-01-26.

what it is for, from Erik for the Positron team on 2026-12-24: the shim is an optional part, for a printer whose Z endstop does not touch the side of the Z carriage.

what the page does: the shim is drawn where the CAD has it, in the steps of guide step 7. `zcol-shim` puts it on the carriage of the rail from the front, before `zcol-carriage` brings the bed carriage block. its text says that the shim is optional and what it is for. one note says how to tell: the endstop is on the extruder, which comes onto the column at the end of the chapter, and fitting the shim later means taking the bed carriage block off again, because the block's four screws pass through it (CAD). that note is the page's own reasoning, not the team's words. the other note says that LDO's guide does not have the part, and links to the repository's folder. `zcol-extruder-screws` has the check: the endstop has to touch the side of the carriage, and the shim is for a printer where it does not. the shim hangs on the rail (`parent: zcol-rail`) and is drawn as accent, after the file name.

### step by step

| CAD | guide | the page |
|---|---|---|
| the M3x18 FHCS of the left plate have their heads in countersinks of the face that lies against the extrusion | the screws go in before anything else | drawn so |
| `M3*5 Threaded Dowel GB878` x2, one in the foot of each joint plate | the left plate comes with an M3x5 dowel pin | the one inside the left plate's box is drawn with that plate and named M3x5 dowel pin. the other belongs to the right plate |
| three `GT2 6mm Idler Pulley` groups of three solids, a wheel (`Z Idler`) and two `693-ZZ` | 6mm idler | one part each, named 6mm idler |
| the three `M3x18 FHCS` and the three `M3 Nylock` share their names | two on the left plate, one on the sliding block | told apart by height: the highest of each is the sliding block's |
| the opening of the tension arm is in its outer face. the bore runs from it to the tip of the arm, closed on all sides | the ball and the spring go in through the opening | no straight way leads from outside to their places. the page shows each on the last part of its way, along the bore, and says so in a tip |
| `0.7x5x10MM 弹簧`, 10.0 mm long. the opening is about 7 mm high | 0.7x5x10mm spring | the spring starts in the opening and ends in the bore |
| `M3x10x0.5 Washer`, 10.0 mm across and 0.8 mm thick | M3x10x1 washer | named as in the guide, with a note on `zcol-latch-screw` |
| `M3x12 SHCS v1 (2)`: a head 6.1 mm across and under 2 mm high, 13.0 mm long over all | M3x12 wafer head screw | named as in the guide, with the same note |
| `0.7*5*50 Spring` is drawn 50.5 mm long, from z 298.1 to 348.6: it passes through the pivot (z 298.6 to 308.6) and ends 5.3 mm above the lower end of the sliding block | the spring goes into the slot before the block | drawn as in the CAD, with a note on `zcol-slider` |
| the nut of the tension stop has its centre 89.4 mm below the top end of the extrusion | about 88 mm from the end | the text follows the guide |
| `Linear Rail MGW9C:1`: the rail is 257 mm long, 7 mm longer than the extrusion, and stands past its top end. nine holes 30 mm apart, from z 141.3 to 381.3. the first is 6 mm wide all the way through, as is the hole of the extrusion behind it. the others are 3.5 mm wide with a counterbore | the holes at either end take no M3x8 SHCS. the thumb screw goes into the first, large hole | the first hole is the thumb screw's, the last the holder screw's |
| the carriage of the rail stands at z 241.6 to 281.3, over the hole at z 261.3 | the picture has the carriage between two holes | the middle one of the seven M3x8 SHCS passes through the carriage on its way in. a note on `zcol-rail-screws` |
| `M3 Roll-in T-Nut`, 8.0 mm wide, in a slot whose opening is about 6 mm wide | the nuts are loaded into the extrusion | the page slides them in from the top end of the slot, one after another |
| `M2.5x6 SHCS` x2: a countersunk head 5.0 mm across, 7.0 mm long over all, heads at the back of the board | M2.5x6 FHCS | named as in the guide, with a note on `zcol-board-screws` |
| the board lies in a pocket in the back face of the carriage block, the face that meets the carriage of the rail. its edge connector points forward through an opening of the block, and one wing of the board, with a second connector, stands out past the left side of the block | the board is fastened in the alignment tool | drawn from behind |
| `z_pcb_spacer`, 1.0 mm thick, behind the board | Z PCB spacer on the back of the PCB | no difference |
| the two `M3x10 SHCS` of the retainer block have their heads in the face that meets the bed carriage block and the carriage of the rail. the screws end 1.6 mm short of the outer face | the picture shows them going into the face with four holes | drawn from that side. once the block is mounted the heads are covered |
| the main body of the extruder begins 30.0 mm above the bottom end of the extrusion | 30 mm | no difference |
| the two `M4 Nut` and two `M4x10 BHCS` that hold the extruder are filed under `Extruder BETA v1.1:1`. the upper screw passes through an ear of the motor plate, the lower one through an ear of the main body | step 12 loads the nuts, step 13 drives the screws | the nuts belong to the extrusion, each screw to the printed part it passes through |
| on the right side of the extrusion the CAD has two more `M4 Nut` and two `M4x10 BHCS`, at z 133.3 and 151.3, in the right joint plate | guide 9 step 2 | left for the final assembly chapter. two of each, not three |

### open questions

- **the order of the Lip Spool Holder.** is it meant to go together as the page has it: insert, bearing on the hub, keystone part, three screws, and then from above onto the column?
- **the bearing on its hub.** the CAD draws both 8.0 mm. is it to be a press fit or loose, and how far does the bearing go onto the hub? between the two parts it has 1.4 mm of play along the hub
- **the holes for the three FHCS in the lip part.** 3.0 mm wide, as wide as the screws. are the screws meant to cut their thread there?
- **the column screw of the Lip Spool Holder.** the README does not name the M3x16 SHCS. the guide's M3x12 SHCS would reach 3.4 mm into the insert. which one belongs to V3.2.2?
- **the height of the Lip Spool Holder.** the CAD draws it 0.25 mm into the end of the extrusion
- **colour of the Lip Spool Holder.** its file names carry no colour. both parts are drawn as primary, for want of a source. the README's CAD view has them in two colours and does not name them. the Z top stopper it replaces is accent
- **which shim.** the CAD's `z_endstop_shim` (plate 0.4 mm) is not the body of the repository's STL file (plate 0.8 mm, see above), and nothing describes either. the page names no file to print. open with the owner: `todo.md`
- **`M3x16 SHCS`.** the CAD lists it beside `z_endstop_shim`. by position it is the screw of the top stopper's place, not a part of the shim
- **ball plunger.** the CAD draws the arm with ball, spring and plug, which the repository calls the default from batch 3 on. the guide offers the ball plunger arm as the updated version

### colours

by the file names of the repository: Z tension arm and Z belt retainer primary, Z tension pivot, stop and plug accent, Z PCB spacer "Any", drawn as primary. the tools (edge connector alignment tool, Z rail alignment jig) are "Any", the bed cable guide accent: these three are items of their steps, not parts.

## not drawn

- edge connector alignment tool x1: not in the CAD. an item of `zcol-board`
- Z rail alignment jig x2: not in the CAD. an item of `zcol-rail-screws`
- bed cable guide x1: not in the CAD. an item of `zcol-extruder-nuts`
- Z top stopper x1 and its M3x12 SHCS: not in the CAD, which has the Lip Spool Holder and an M3x16 SHCS in their place
- the ball plunger and the tension arm for it: not in the CAD. a note on `zcol-latch-plug`
- the piece of tape on the spacer: a tip on `zcol-spacer`
- M6x23 thumb screw: in the CAD, and used in guide step 6 to set the rail. `zcol-rail-tighten` names it. the final assembly chapter draws it

no CAD instance is left out.

## left for later chapters

9 of the 95 instances of `Z-Axis Assembly:1` are not this chapter's.

| instances | count | belongs to |
|---|---|---|
| `Z Joint Base Block [CNC]` | 1 | guide 8, step 26 |
| `M3x25 SHCS` | 1 | guide 8, step 26 |
| `M6x23 Thumb Screw [CNC]:1` | 1 | guide 9, step 1 |
| `Z Joint Right Plate [CNC]` | 1 | guide 9, step 2 |
| `M3*5 Threaded Dowel GB878`, the one at x -169.2 | 1 | guide 9, step 2: it sits in the right plate |
| `M4 Nut`, the two right of the middle of the extrusion (x -174.2, z 133.3 and 151.3) | 2 | guide 9, step 2 |
| `M4x10 BHCS`, the two right of the middle of the extrusion (x -169.5, z 133.3 and 151.3) | 2 | guide 9, step 2 |

of `Bed Assembly:1` the chapter takes 19 instances: `Z Carriage Block [CNC]`, the 6 solids of `Z Carriage PCB V1.4:1`, `z_pcb_spacer`, the 3 solids of `z_belt_retainer_alternative:1`, 2 `M2.5x6 SHCS`, 2 `M2.5x14 BHCS` and 4 `M3x12 SHCS`. the V holder parts belong to chapter 04, `Thumbscrew M6x17 [CNC]` and `Glass Bed:1` to the final assembly chapter.

of `Extruder BETA v1.1:1` it takes the 2 `M4x10 BHCS` and the 2 `M4 Nut`.

## where the column ends up

the column stands at the back of the printer: the extrusion at x -199.7 to -169.7, y -93.1 to -83.1, z 128.3 to 378.3. the chapter builds it on the bench in that place.

it has eight roots, because each is worked on alone before they come together: the extrusion (with the rail), the bed carriage block, the Z belt retainer block, the tension arm, the sliding idler block, the keystone part and the lip part of the Lip Spool Holder, and the left joint plate. `assemblies.zColumn` holds them in that order, followed by the three roots of the extruder.
