# 03 z drive: transcript

LDO guide 3, "3 - Positron V3.2 - Z Drive", read on 2026-12-23:
https://ldomotion.com/guides/3---positron-v32---z-drive

the guide's own text is not reproduced here. each entry says what the step shows.

a picture "not tied to an instruction" is one the guide step lists without a reference to one of its instructions. most of them show the result of an instruction.

## parts to print (2 steps)

### step 1, "Printed Parts"

three pictures, one printed part each, with the quantity to print.

| picture | shows | quantity |
|---|---|---|
| 1 | the main body, its inner face up: a long bar with a round pocket for the pulley, a bearing seat at the bottom of it, and a square opening for the idler. both pockets are empty. the entry says to remove the printed support, which the picture does not show | 1 |
| 2 | the outer housing, from its recessed side: a round recess with a hole in the middle, a ribbed wall beside it, a tab under it | 1 |
| 3 | the motor bracket: a short clamp with a curved inner face, a rounded bar with a hole along it at one end, a lip at the other and an oval hole in its sloped face | 1 |

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Parts"

seven pictures.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the main body on end, three inserts beside the three holes in its bottom face. a picture not tied to an instruction shows them pressed in | M3x4x5 heat set insert x3 | `zdrv-prep-body` |
| 2 | the main body from the other side, a small insert in front of the hole in the block between the two lugs. a picture not tied to an instruction shows it pressed in | M2.5 heat set insert x1, written M2.5x3x4 | `zdrv-prep-body-small` |
| 3 | the outer housing from its flat face, two inserts in front of the two holes at its narrow end. a picture not tied to an instruction shows them pressed in | M3x4x5 heat set insert x2 | `zdrv-prep-housing` |
| 4 | the motor bracket upside down, an insert on an arrow toward the hole in its foot | M3x4x5 heat set insert x1 | `zdrv-prep-bracket` |

## installation (8 steps)

### step 1, "Assembly Schematic Diagram"

three pictures and no instruction: the finished drive pulled apart along the motor's axis.

| picture | shows |
|---|---|
| 1 | square from above, in a row: the motor with the bracket under it, the pinion, the carrier with three gears, the gearbox cover, the outer housing, the pulley, a bearing, the idler between two washers with two inserts beside it, and the main body with four screws |
| 2 | the same in perspective from the main body's side |
| 3 | the same in perspective from the motor's side |

nothing is on the bench yet, so the page has no step of its own for it. `zdrv-flanged-bearing` cites it together with step 2.

### step 2, "Install the Planetary Shaft and Gears"

six pictures. the first two are not tied to an instruction: the bearing seated in the outer housing, and the carrier in place with a bearing on each pin.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the outer housing from its recessed side, the flanged bearing in front of the hole in the middle of the recess | MF148ZZ bearing x1 | `zdrv-flanged-bearing` |
| 2 | the carrier, a three-armed plate with a pin on each arm and a shaft in the middle, its shaft entering the bearing | planetary carrier shaft x1 | `zdrv-carrier` |
| 3 | three small bearings in front of the three pins | MR85ZZ bearing x3 | `zdrv-planet-bearings` |
| 4 | a gear on each pin | planetary gear x3 | `zdrv-planet-gears` |

the text of instruction 1 names the main body. the pictures show the outer housing.

### step 3, "Cover the Planeraty Gearbox Cover"

two pictures. the title is spelled as LDO prints it.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the cover, a ring with teeth inside and two lugs, in front of the three gears. a picture not tied to an instruction shows it seated | planetary gearbox cover x1 | `zdrv-cover` |

a warning without a picture: the cover needs a slight twist to slip over the gears, and the shaft is turned two full turns afterwards as a check. both are notes of `zdrv-cover`.

### step 4, "Add the Z Motor"

eight pictures. three are not tied to an instruction: the pulley on the shaft, the pulley with a set screw in, and the bearing on the end of the shaft.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the motor, round with two threaded lugs, in front of the gearbox cover | Z motor x1 | `zdrv-motor` |
| 2 | the motor seated. a line marks the cable leaving through the hooked slot at the edge of the outer housing | | `zdrv-motor` |
| 3 | the other side of the outer housing: the shaft with its flat stands out of the bearing, the pulley in front of it. the text asks for a small gap between pulley and printed part | 5x6mm pulley x1 | `zdrv-pulley` |
| 4 | the pulley on the shaft, a set screw on a dashed line toward a hole in the pulley. one set screw goes on the flat of the shaft and one in the other hole. the text expects threadlocker on them | M3x3 set screw x2 | `zdrv-pulley` |
| 5 | no picture: the pulley is turned two full turns as a check | | `zdrv-pulley`, as a note |
| 6 | a small bearing in front of the end of the shaft | MR85ZZ bearing x1 | `zdrv-shaft-bearing` |

### step 5, "Prepare the Main Body"

two pictures.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the main body, the screw in front of the hole in its idler lug, and beyond the lug a washer, the idler and a washer in a row. a picture not tied to an instruction shows them on the screw | M3x20 BHCS x1, washer x2, idler x1 | `zdrv-idler` |

### step 6, "Route the Belt & Connect the Main Body"

three pictures.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the two halves side by side. a dashed line loops around the pulley, and both ends run off past the end of the outer housing that has the two inserts. the text says the belt is fastened to the Z column later | 6mm belt | `zdrv-belt` |
| 2 | the outer housing set on the main body | the M3x20 BHCS of step 5 is tightened | `zdrv-join` |

one picture is not tied to an instruction: the joined drive from the main body's side with the belt's path dashed. the belt goes around the pulley, both runs leave at the idler's end, and the run next to the idler passes under it. the page gives this as a check on `zdrv-join`.

### step 7, "Install Motor Bracket"

four pictures.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the drive from the motor's side, the bracket against the side of the motor | Z motor bracket x1 | `zdrv-bracket` |
| 2 | a photo of a built drive from below, the faces with the inserts toward the camera: the cable comes out between the motor bracket and the outer housing and runs off past the front end of the main body. the text says the cable is routed before the screws go in, and that the printed part in the photo is not the current one | | `zdrv-bracket` |
| 3 | the drive from the main body's side with three screws in front of their holes: a long one at the top left, one at the bottom in the middle, a short one at the bottom right. the first two go straight into their holes, without an insert. a picture not tied to an instruction shows the three in place | M3x25 BHCS x1, M3x20 BHCS x1, M3x8 BHCS x1 | `zdrv-close` |

### step 8, "Assembly Complete"

one picture of the finished drive from the motor's side. page step `zdrv-complete`.

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| the MF148ZZ bearing, the carrier and the gears sit in `Z Drive Outer Housing [3DP]` | the text of installation step 2 names the main body. its pictures show the outer housing | the outer housing, with a note on `zdrv-flanged-bearing` |
| `Z Drive Main Body [3DP]` is three solids of one name: 11,212 mm³, 1,595 mm³ and 1,141 mm³. the file to print in the Positron repository (`Z_Drive_Main_Body - 1x - Primary - HS - V1.0.stl`) holds the same three as separate shells, the two small ones standing on the print bed inside the pockets | one printed part, with a printed support to remove. the picture shows the pockets empty | the largest solid is the main body. the other two fill the idler pocket and the pulley pocket, where the idler and the pulley sit: they are the supports, and are left out |
| `Z Drive Outer Housing [3DP]` is two solids of one name: 17,918 mm³ and 623 mm³. the small one is a tab under the housing (x -233.7 to -215, z 114.5 to 123.7). it shares no volume with the housing and ends 0.2 mm short of the housing's floor. it starts on the plane of the housing's flat face (x = -215) with a flared foot, and the file to print (`Z_Drive_Outer_Housing - 1x - Primary - HS - V1.1.stl`) holds it as a second shell on that plane, which is the lowest of the file. it shares 16 mm³ with a lug of the gearbox cover and 23 mm³ with a lug of the motor. it is the lowest solid of the whole CAD, 3.3 mm below the silicone feet (z 117.8) | one printed part. the parts list names no support for it. the pictures show the tab on it in every step, the finished drive included | the tab is left out, and a note on `zdrv-prep-housing` says what the CAD shows and that the page does not draw it. a solid that shares volume with the motor and reaches below the feet cannot be part of the built printer. the page does not tell the builder to remove it: whether it is a support is a question for LDO, and it is on the findings list |
| no insert in `Z Motor Bracket [3DP]`. its foot has a hole 4.8 mm wide and 5 mm deep straight above the base plate, and `M3x8 BHCS:2` stands in it | one M3x4x5 heat set insert in the motor bracket | `zdrv-prep-bracket` shows the bracket, lists the insert as not drawn and says so in a note |
| no set screw in `GT2 Pulley Low profile 20T` | two M3x3 set screws | listed as not drawn on `zdrv-pulley`, with a note |
| no belt | a 6mm belt around the pulley | `zdrv-belt` has no movers and lists the belt as not drawn |
| `M2.5x4x3 Heatset Insert, Brass`: 4 mm across, 3 mm long | written M2.5x3x4 | named M2.5x4x3 heat set insert, with a note on `zdrv-prep-body-small` |
| two `M3x8 BHCS` in the subtree. `M3x8 BHCS (5):1` lies across the drive and ends in an insert of the outer housing. `M3x8 BHCS:2` stands upright under the foot of the motor bracket, its head under the base plate (z 121.4 to 131.3, as the three `Base Plate:1/M3x8 BHCS` under the inserts of the main body) | step 7 uses one M3x8 BHCS, in the bottom right hole. guide 8, step 7 fastens the drive on the base plate with M3x8 BHCS from below, four in its picture | `zdrv-close` installs the one across the drive. the upright one is left for chapter 08 |
| two `M3x20 BHCS`: one through the idler into the upper insert of the outer housing, one through the bottom middle hole into a lug of the motor | step 5 and step 7 use one each | told apart by the idler: the screw whose box holds the centre of the idler wheel is the idler's |
| four `MR85ZZ Bearing`: one inside each planetary gear, one on the end of the shaft | three on the carrier, one "onto the pulley" | told apart by the gears: a bearing whose centre lies in the box of a gear is a carrier bearing. the fourth sits on the shaft, against the face of the pulley (x -204.6 to -202.1, the pulley ends at -204.7), and the page says "on the end of the shaft" |
| five `M3x4x5 Heatset Insert, Brass`: three stand upright in the bottom face of the main body (z 128.6), two lie in the face of the outer housing at x -215 | three in the main body, two in the outer housing | told apart by the printed part whose box holds the insert's centre |
| `Z Idler Pulley Assembly:1` is a wheel and two `693-ZZ` bearings | "an idler" | one part, named 6mm idler, as chapter 02 names the same wheel after guide 2 |
| `Washer 5*3*0.5` | "washers", without a size | named 3x5x0.5 washer after its size in the CAD, as chapters 08 and 09 name it |
| `GT2 Pulley Low profile 20T`, `Spider Shaft [CNC]`, `Molded spur gear 27 teeth`, `Molded Gear Housing (65 teeth)`, `LDO-36STH17-1004AHG` | 5x6mm pulley, planetary carrier shaft, planetary gear, planetary gearbox cover, Z motor | named as the guide does |
| the flange of the MF148ZZ bearing is on the gearbox side of the outer housing | not said | `zdrv-flanged-bearing` brings the bearing in from that side and says where the flange is |
| the M3x25 BHCS passes the main body, the outer housing, a lug of the gearbox cover and a lug of the motor, and ends 4.9 mm inside the motor bracket. the M3x20 BHCS of the bottom middle hole ends in the other lug of the motor | both go straight into their holes | `zdrv-close` says they need no insert, and no more |
| the motor bracket lies against the front of the motor, clear of the outer housing | shown in place. the guide does not show how it goes on | brought in from the front, where nothing is in its way |
| one lug of the gearbox cover (x -230.1 to -223.1) and one of the motor (x -232.5 to -230.1) sit in a notch in the floor of the outer housing, at y -154 to -144, from z 121.7 up. on the motor's side of the notch the floor goes on (x -248.9 to -233.9, z 121.7 to 123.7, the 2 mm the lugs reach down into the notch) and a corner of the housing closes the last 3 mm (x -248.9 to -245.9) | the cover and the motor come straight along the motor's axis in the pictures. the text asks for a slight twist of the cover | no straight path leads into the notch, so `zdrv-cover` and `zdrv-motor` let the part appear in place (a zero vector), each with a note |
| the pulley stands 0.9 mm off the face of the outer housing | a small gap, so that the pulley does not rub | drawn as in the CAD. the gap is in the text of `zdrv-pulley` |
| the Positron repository's file names give the main body and the outer housing as primary, the motor bracket as accent | the pictures show all three in one colour | main body and outer housing primary, motor bracket accent |

## not drawn

- M3x4x5 heat set insert x1, in the motor bracket: not in the CAD
- M3x3 set screw x2, in the pulley: not in the CAD
- 6mm belt: not in the CAD
- the motor cable: not in the CAD. `zdrv-motor` and `zdrv-bracket` say where it goes
- two solids named `Z Drive Main Body [3DP]`, the supports printed into the pulley pocket and the idler pocket: left out, because the guide has the printed support removed before assembly
- the smaller solid named `Z Drive Outer Housing [3DP]`, the tab under the housing: left out. see "CAD vs guide"
- `Z Drive Assembly:1/M3x8 BHCS:2`: not part of this chapter. it is the fourth of the screws that hold the drive on the base plate, and chapter 08 installs it

## where the drive ends up

the drive sits at the back of the base plate, in front of the Z column and to its left (x from -249 to -200, y from -193 to -115). the hole in the foot of the motor bracket starts at the top of the plate (z = 128.3), and the bottom face of the main body, the one with the three inserts, is drawn 0.3 mm above it. the motor, the outer housing and its tab reach down through the plate's cutout, the tab to z = 114.5.

the chapter builds the drive on the bench in that position and publishes its three root parts as `assemblies.zDrive`: the outer housing, the main body and the motor bracket. chapter 08 carries them onto the base plate and fastens them from below.
