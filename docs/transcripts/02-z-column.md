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

hardware: M3x12 SHCS x1. page steps `zcol-cap` and `zcol-cap-screw`, which put on what the CAD has in the stopper's place (see "CAD vs guide").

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

the CAD has no Z top stopper. where the guide has it, the CAD has a `Lip Spool Holder:1` of 21 solids. no guide has it. the Positron repository has it among its printer mods, in `Printer Mods/Spool Holders/Lip Spool Holder`, read on 2026-12-23 at `75ac17a`: a README, a STEP file and two STL files.

the README says, in short: a spool holder that takes the place of the keystone of the Z column, for spools with an inner lip. it needs an M3 heat set insert, three M3 flat head screws 6 to 10 mm long and a 608 bearing, which does not come with the kit. it prints in two parts. it does not say how the parts go together or onto the column.

| CAD | repository file | what it is |
|---|---|---|
| `=>[0:1:1:118]`, the front one of two bodies of that name: 5,800 mm³, 30.0 x 21.0 x 36.0 mm, y -100.7 to -79.7 | `Keystone - Lip Spool Holder -v11`, 5,808 mm³, the same size. the repository's `Motion/Z_Top_Stopper - 1x - Accent - HS - V1.0` is 3,080 mm³ and 11.7 x 18.0 x 30.0 mm | an arched cap on the top end of the extrusion, behind and over the end of the rail, with a plate about 3 mm thick hanging down the back of the extrusion |
| `=>[0:1:1:118]`, the back one: 4,737 mm³, 30.0 x 10.0 x 36.0 mm, y -79.7 to -69.7 | `Lip - Lip Spool Holder - v11`, 4,732 mm³, the same size | a housing on the back of the keystone part, with a hub in the middle |
| `M3x4x5 Heat Set Insert Brass`, 5.0 mm across and 4.0 mm long, y -87.1 to -83.1 at z 381.3 | an M3 heat set insert | inside the keystone part, above the end of the extrusion. the hole around it is 4.5 mm wide from the back face of the part to 9 mm deep and 3.5 mm wide from there to the front: the insert goes in from the back, and ends 3.4 mm below that face |
| `M3x16 SHCS`, head to the front | not named | through the last hole of the rail (z 381.3) into that insert. it ends level with the back face of the keystone part |
| `5972K501_Ball Bearing`, 13 solids, 22 mm across and 7 mm wide | a 608 bearing | on the hub, inside the lip part |
| `M3x10 FHCS` x3, two solids each (a head and a shank) | three M3 flat head screws, 6 to 10 mm | through the plate of the keystone part into the lip part, heads to the front: the heads lie between the keystone part and the back of the extrusion |

what the page does, after SPEC decision 4 (a CAD part no guide installs is drawn in the step that installs the part it replaces):

- the whole holder is drawn in the steps of guide step 10. in `zcol-prep-insert` the keystone part alone takes the stopper's insert. in `zcol-cap` the holder comes onto the column as one piece: the keystone part moves, and the lip part, the bearing and the three screws hang on it (`parent: zcol-cap`) and travel with it. in `zcol-cap-screw` the `M3x16 SHCS` fastens it
- the parts are named "Lip spool holder keystone", "Lip spool holder lip" and, after the README, "608 bearing"
- `zcol-cap` has one note: the CAD has the holder where the guide has the Z top stopper, it is a mod documented in the repository without assembly steps, so the page shows it coming on as one piece, with a link to the README. `zcol-prep-insert` and `zcol-cap-screw` each note their own difference: the part that takes the insert, and an M3x16 SHCS where the guide has an M3x12 SHCS
- the page gives no instruction on how to put the holder together. one fact of the CAD bears on it and stays here, not on the page: the heads of the three M3x10 FHCS lie between the keystone part and the back face of the extrusion, so they cannot be reached once the holder is on the column

### the shim on the carriage of the rail

`z_endstop_shim` is a plate about 0.5 mm thick, 30.9 x 33.6 mm, between the carriage of the rail and the bed carriage block (y -105.6 to -105.1). the four M3x12 SHCS of the block pass through four closed holes in it, and a flange runs back along the right side of the carriage (x -169.2 to -168.3), in line with the lever of the endstop on the extruder.

no guide has it. the wiki's [Mods](https://wiki.positron3d.com/en/Printers/Positron/Mods) page, read on 2026-12-23, says the endstop on the extruder is triggered by the carriage of the Z rail, and its page [Z-Endstop Upgrade](https://wiki.positron3d.com/en/Printers/Positron/Mods/Z-Endstop) mounts and wires that endstop. neither names a shim. the rest of the wiki was not searched. the repository's `Experimental Release Printed Parts/Z Column/Z_Endstop_Shim - 1x - Accent - V1.0`, an STL file without a README, is 813 mm³ and 4.8 mm deep. the CAD body is 485 mm³ and 4.4 mm deep: another version of the part.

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

- **how the Lip Spool Holder is put together.** the README does not say, and the page does not either: it shows the holder coming on in one piece
- **colour of the Lip Spool Holder.** its file names carry no colour. both parts are drawn as primary, for want of a source. the Z top stopper it replaces is accent
- **which shim.** the CAD's `z_endstop_shim` is not the body of the repository's STL file (see above), and nothing describes either. the page names no file to print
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

it has seven roots, because the guide works on each alone before they come together: the extrusion (with the rail), the bed carriage block, the Z belt retainer block, the tension arm, the sliding idler block, the keystone part of the Lip Spool Holder and the left joint plate. `assemblies.zColumn` holds them in that order, followed by the three roots of the extruder.
