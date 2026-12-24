# 01 extruder: transcript

the chapter shows how Extruder V2 goes together, the extruder in the V3.2.2 CAD. no guide has these steps. LDO's guide 1 builds the first extruder of the kit, and the Positron wiki's page on V2 is four exploded views marked as work in progress. order, directions and text are deduced from the CAD and from what the Positron project publishes. for every statement this file says what it rests on.

## sources

| source | read on | used for |
|---|---|---|
| the CAD: `Extruder BETA v1.1:1` in `source/PositronV3.2.2_2026-01-26.step`, 51 bodies | 2026-12-23 | where every part sits, what blocks its way, sizes |
| [Positron3D/Positron](https://github.com/Positron3D/Positron) at `75ac17a`: `Printed Parts & CAD Models/Current Release Printed Parts/Extruder/README.md`, the V2 files beside it, and in `CAD Files/Subassemblies` `Extruder BETA v1.1_2026-01-26.step.zip`, `Extruder_V2_CAD.step` and `extruder_v2_main_body_m3thumbscrew.step`. CC BY-SA 4.0 | 2026-12-23 | the hardware list, which screw goes through what, the two main bodies, exact radii |
| the wiki's page [Extruder V2](https://wiki.positron3d.com/en/Printers/Positron/Hardware/Extruder-V2): a few lines and four views. CC BY-SA 4.0 | 2026-12-23 | the designers' exploded views |
| the wiki's guide to the first extruder, [Extruder](https://wiki.positron3d.com/en/Printers/Positron/Hardware/Extruder). CC BY-SA 4.0 | 2026-12-23 | how the parts V2 shares with it go together: gears, bearings, shafts, coupler, endstop |
| LDO guide 1, "1 - Positron V3.2 - Extruder": https://ldomotion.com/guides/1---positron-v32---extruder. no license stated: its text is not reproduced here | 2026-12-23 | the stage of the build each step belongs to, and the differences |

the evidence behind a statement is marked like this:

| mark | meaning |
|---|---|
| **CAD** | measured in the CAD |
| **views** | drawn in the wiki's exploded views of V2 |
| **README** | the README beside the V2 files |
| **first** | said of the same part by the wiki's guide or LDO's guide to the first extruder |
| **choice** | the CAD allows more than one way, and this one was chosen here |

the page keeps every part in the place it has on the printer and looks from below where a builder would turn the extruder over. "up" and "down" are the printer's.

### how the paths were measured

the solids were meshed again from the repository's own export of the extruder, to 0.1 mm. it holds the same 51 bodies in the same places as the printer's CAD, moved by one fixed offset. each moving part was stepped along its way in steps of 0.25 mm, and the volume it shares with every part already there was summed on a grid of 0.1 mm. the ways of the guidler were computed a second time on the exact surfaces. the radii come from the exact surfaces. the scripts and their output are in `build/ch01v2/`, which is not in git.

## which extruder the CAD draws

Extruder V2. `Extruder_V2_CAD.step`, the repository's CAD of V2 (written 2026-03-01), holds the same 51 bodies as `Extruder BETA v1.1`, with the same names and boxes. the four printed bodies also match the V2 files to print. the volume each encloses, and the volume the CAD body and the file do not share when laid over each other:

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

the main body is the variant for an M3x35 screw, and the CAD draws a thumbscrew in it. in the CAD the recess for the spring is 8.7 mm wide all the way. in `extruder_v2_main_body_m3thumbscrew.step` its first 5 mm are 11 mm wide.

the file names give the main body no prefix and the other three the prefix `[a]_`, for accent colour: main body primary, the rest accent.

## the steps

each step cites the step of LDO's guide 1 that covers the same stage of the first extruder. "2.2" is step 2 of the guide's second section.

### preparation: four inserts (cites 1.2)

all four are named `M3 Threaded Insert` in the CAD and are alike, 5.0 mm across and 3.85 mm long. the README calls them M3x4x5 and gives the same four places. the CAD does not name the hosts: from the bottom up, the lowest two are the main body's, the next is the guidler's, the highest the motor plate's.

| step | what goes where | rests on |
|---|---|---|
| 1 `ext-prep-guidler` | the insert goes into the back face of the guidler, the face with the wide window for the idler gear. the hole is 4.7 mm wide there and 3.3 mm at the front | CAD. README: into the side of the guidler |
| 2 `ext-prep-body` | two inserts go into the underside of the main body, into two holes 4.7 mm wide. the two holes beside the corners are 6.0 mm wide: they take the heads of the motor screws and stay open | CAD, README |
| | a third hole 4.7 mm wide and 5 mm deep is in the top face, beside the block that goes against the Z column (x -165.0, y -95.0). it holds nothing in the CAD, the motor plate has no hole over it, and both main body files have it. the page says it stays empty | CAD |
| 3 `ext-prep-plate` | one insert goes into the underside of the motor plate, 4.7 mm wide. the two other screw holes of that face are 3.5 mm wide | CAD, README |

### motor plate with shaft and gear (cites 2.1)

| step | what goes where | rests on |
|---|---|---|
| 4 `ext-plate-bearing` | the flanged MF148ZZ goes into the motor plate from above, the side with the raised rim. from below its flange stops at the bore | CAD, views, first |
| 5 `ext-plate-shaft` | the shaft goes through it from above, until its carrier rests on the bearing | CAD, views, first |
| 6 `ext-gear` | the primary gear goes on from below, its wide teeth up. in the CAD its upper end touches the bearing (0.01 mm), and then its groove is level with the filament hole of the main body: both have their middle at z 176.85 | CAD |
| | the gear goes on before the main body, not into the main body first. the views leave the gear inside the body, but they leave the pivot screw there too, so they do not say when it goes in. on the bench the set screw can be reached from all sides | choice, first |
| | an M3x3 set screw holds the gear on the flat of the shaft | first. the CAD has none and draws the threaded hole of the gear on the back and the flat on the front, half a turn apart |

### main body, motor screws, bottom plate (cites 2.2)

| step | what goes where | rests on |
|---|---|---|
| 7 `ext-join` | the motor plate comes down onto the main body, the gear in the round opening (14.5 mm wide, the gear 13.5 mm). no screw joins the two alone | CAD, views |
| 8 `ext-motor-screws` | the two M3x25 BHCS that will hold the motor go into the main body from below. **they have to go in before the bottom plate.** their heads are 5.7 mm wide and sit 7.3 mm above the plate, in holes 6.0 mm wide. the plate has a hole 3.6 mm wide under each: too narrow for the head, wide enough for the 2 mm hex key of the screw | CAD. README: these two go through the bottom of the main body into the motor. views: drawn between the body and the plate |
| | the page leaves them loose and draws them where they end up. in the closed extruder they can drop 7.3 mm, until the heads lie on the bottom plate. their ends then still stand 4.9 mm above the motor plate, and 2.1 mm below the face the motor sits on | CAD |
| 9 `ext-shaft-bearing` | the MR148ZZ goes onto the end of the shaft from below, until it meets the gear (cites 2.1 and 2.2: the guide has it in 2.1) | CAD |
| | it goes on now and not with the gear. both work: it is 14.0 mm wide and passes the 14.5 mm opening of the body. the views draw it between the body and the bottom plate, right over its ring | choice, after the views |
| 10 `ext-bottom` | the bottom plate goes on from below. its raised ring fits into the opening of the body (18.1 mm in 18.3 mm), and the bearing into the ring (14.0 mm in 14.1 mm) | CAD, views |
| | if the plate does not lie flat, the bearing is pressed into it first | first: the wiki says so of the first extruder |
| 11 `ext-bottom-screws` | two M3x8 BHCS go through the plate into the inserts of the main body | CAD, README, views |

### guidler with idler gear (cites 2.3)

| step | what goes where | rests on |
|---|---|---|
| 12 `ext-idler` | the bushing goes into the idler gear, the gear into the window of the guidler from the back. from the front it does not fit: it would cut 40 mm³ out of the guidler. its wide teeth are on the side of the boss, where the wide teeth of the primary gear are | CAD |
| 13 `ext-idler-pin` | the 4x16 shaft goes in from below. the hole is 4.2 mm wide with a chamfer below, and 2.5 mm wide at the boss. its end is level with the underside of the guidler | CAD |
| | one end of the shaft is knurled, and the smooth end goes in first | first. the CAD draws the shaft smooth |
| | why before the guidler goes in: the bottom plate lies 0.24 mm under this hole | CAD |

### filament path (cites 2.4)

step 14 `ext-filament-path`, nothing moves. the main body has one filament hole, 2.0 mm wide, from the seat of the coupler to the groove of the primary gear. on the other side the filament runs through the guidler, so the check of the first extruder, through two holes of the body, does not work here. CAD.

it comes before the guidler, because the guidler closes the back through which the gear and its set screw can be seen and reached. CAD. that the gear is set to the right height here with the set screw loosened: first.

### guidler into the housing (cites 2.5)

| step | what goes where | rests on |
|---|---|---|
| 15 `ext-guidler-in` | the guidler goes in between the two plates from the open back, turned open about its pivot by about 30 degrees, and is then swung shut | CAD |
| 16 `ext-pivot` | the pivot screw goes from below through the bottom plate and the guidler into the insert of the motor plate. it clamps both plates onto the main body. between them the guidler has 0.28 mm of play in height | CAD, README |

**why at an angle.** a boss on top of the guidler, 6 mm wide, stands 1.6 mm deep in a groove under the motor plate. the walls of the groove are arcs about the pivot (radii 16.16 and 22.36 mm, the boss 16.26 and 22.26 mm), and the groove runs out at the back edge of the plate. so the guidler swings freely, but it does not slide straight. how much it cuts on its way in, by the angle it is turned open:

| turned open by | straight from the back, both plates on | straight from below, bottom plate off, bearing on the shaft |
|---|---|---|
| 0° | 5.8 mm³ of the motor plate | 1.1 mm³ of the main body, 5.1 mm³ of the bearing |
| 2° | 5.6 mm³ | 0.04 mm³ of the main body, 1.0 mm³ of the bearing |
| 4° | 5.2 mm³ | free |
| 10° | 3.3 mm³ | free |
| 20° | 0.5 mm³ | free |
| 24° | 0.015 mm³ | not computed |
| 30° and 40° | free | not computed |
| 46° | free, on the grid only | not computed |
| 47° | 0.6 mm³ of the main body | not computed |

with everything but the tension screw in place it swings freely from 48° to 2°, where the gears start to mesh.

**two orders are possible.** the guidler can go in from the back after the bottom plate, or from below before it. in both it has to be turned open: from below, the wide teeth of the idler gear catch on a fin of the main body and on the bearing. the relief for these teeth in the main body (z 182.1 to 187.5) is only as high as the teeth, which suits a level way in. the views draw the guidler out to the back, level with the main body. they do not show whether the bottom plate is on.

chosen: from the back, after the bottom plate. the bottom plate is then screwed to the main body before the guidler comes, so fewer loose parts have to be held. the filament path can be checked with the shaft in both bearings. it is also the order of both guides to the first extruder. **choice.** the owner was shown both orders in pictures and chose this one on 2026-12-24.

the page moves parts along straight lines and cannot turn them. it draws the guidler closed, straight from the back, and says so in a note.

**the pivot screw.** the CAD names it `M3x24 BHCS` and draws it 24.0 mm long under the head. the README has three M3x25 BHCS and none of 24 mm, so the page calls it M3x25 BHCS. one millimetre longer it still touches nothing: it ends in the open over the motor plate. the README has this screw pass through the main body. in the CAD it passes through the guidler, and the main body has no hole there.

### coupler, tension screw, endstop (cite 2.6, 2.7, 2.8)

| step | what goes where | rests on |
|---|---|---|
| 17 `ext-bowden` | the coupler goes into the side of the main body along the axis of its seat, 8 degrees off the x axis. its flange comes to lie against the body | CAD, views |
| | rubber parts come off first | first |
| 18 `ext-tension` | the spring, then the washer go onto the screw. the screw goes through the front of the main body into the insert of the guidler, which is pressed in from the back: the pull of the screw draws it deeper into its hole | CAD, README, views |
| | the end of the CAD's screw is 0.3 mm short of the back face of the guidler. the page says level | CAD |
| 19 `ext-switch` | the endstop comes to the front of the block on the motor plate from the left. straight from the front its pins would cut the corner of the motor plate (1.1 mm³) and one of the motor screws. its lever is on the side of the Z column, hinged at the top, its free end down. its two screw holes lie even about its middle, so it could also be fitted upside down | CAD |
| 20 `ext-switch-screws` | two M2x10 self-tapping screws go through the endstop into the block, from the front | CAD, views. the README says into the main body. in the CAD the block is part of the motor plate |
| 21 `ext-switch-wires` | the wires go to the back between the block and the place of the motor. in the CAD the gap there is 3.5 mm to the planetary gearbox cover and 3.1 mm to the motor | CAD for the gap. the way of the wires: first |

these three do not depend on one another or on the steps before them, except that the tension screw needs the guidler. their order is that of the first extruder. **choice.**

### complete (cites 2.9)

step 22 `ext-complete`. its note says why the motor waits for the final assembly. **CAD**:

- the upper M4x10 BHCS that holds the extruder on the Z column (chapter 02) lies along x at y -88.0, z 196.75, its head at x -162.2, to the right. the planetary gearbox cover reaches over that line and leaves 7.3 mm in front of the head, and the motor sits on the cover. so the cover and the motor have to go on after the extruder is on the column, as LDO has it
- the right one of the two motor screws stands in line with that same head, at y -87.8, 39.4 mm away. dropped as far as it goes, its end is at z 198.3 and still in line. a hex key fits in between, a long straight driver does not
- a pin of the carrier can stand near that line too. the shaft can be turned

## the way of every part

the parts already there are those of the step before. the ways not listed here share less than 0.05 mm³ with any of them.

| step | way | shares on the way | why |
|---|---|---|---|
| 1, 2, 3 inserts | along the hole, 14 mm | 2.0 to 2.2 mm³ each with the printed part | the insert is 5.0 mm wide, the hole 4.7 mm: it is pressed in hot |
| 6 primary gear | from below, 40 mm | 0.08 mm³ with the shaft | the bore and the shaft are both 8.00 mm: the meshes touch |
| 10 bottom plate | from below, 40 mm | 2.0 mm³ with the MR148ZZ, 2.3 mm³ in place | the CAD draws the outer ring of this bearing 0.1 mm off the axis of the shaft |
| 11 M3x8 BHCS | from below | 2.2 and 0.5 mm³ with their inserts. in place 0.8 and 0.4 mm³ with the plate | threads. the left screw is drawn 0.2 mm off its insert. the heads are 0.04 mm in the plate |
| **15 guidler** | from the back, 40 mm, closed | **5.9 mm³ with the motor plate** (the boss, 5.5 mm before its place). 0.4 mm³ with the primary gear, 1.1 mm³ in place | the page cannot turn it (see above). the gears mesh |
| 16 pivot screw | from below | 0.5 mm³ with its insert | thread |
| 17 coupler | along its seat, 40 mm | 0.14 mm³ with the main body | the coupler grips in its seat |
| 18 thumbscrew | from the front, 75 mm | 1.2 mm³ with its insert | thread |
| 20 M2x10 screws | from the front | 1.9 mm³ each with the block, 0.06 mm³ each with the endstop | they cut their own thread |

the spring runs 2.3 mm into the knob of the thumbscrew: it is drawn at its full length. the washer is drawn 4 mm in front of the shoulder it will press on.

## V2 against LDO's guide 1

| guide step | the guide, first extruder | Extruder V2 on the page |
|---|---|---|
| 1.1 | lists the four printed parts, one of each | four printed parts of the same names and other shapes. a list, not a step of the page |
| 1.2 | an M3x6x5 insert in the guidler, M2.5x3x4 inserts in the main body (three in the picture) | four M3x4x5 inserts: guidler, main body (two), motor plate |
| 2.1 | flanged bearing, shaft, primary gear with an M3x3 set screw, and the MR148ZZ on the end of the shaft, which is to end flush | the same parts. the MR148ZZ goes on later, before the bottom plate. in the CAD the end of the shaft stands 0.26 mm proud of it. the page does not ask for flush |
| 2.2 | the motor plate goes on the main body, the bottom plate is fastened with M2.5x18 BHCS (three in the picture) straight into the printed part | the two motor screws go in first. the plate is fastened with two M3x8 BHCS into inserts |
| 2.3 | bushing into the idler gear, gear into the guidler, 4x16 shaft | the same parts. the gear goes in from the back only, the shaft from the side without the boss only |
| 2.4 | filament through the holes of the body, past the primary gear | the body has one hole. the filament comes from the coupler's side |
| 2.5 | the guidler goes in from the open side. an M3x25 BHCS from the motor plate and an M2.5x18 BHCS, both straight into the printed part | the guidler goes in from the open side, turned open. one M3x25 BHCS from the bottom plate into an insert of the motor plate |
| 2.6 | bowden coupler without its rubber, its flange flush with the body | the same. the flange lies against the body and stands 0.7 mm proud |
| 2.7 | washer, 1x5.9x11.3 spring, M3x30 thumbscrew | the same three, or an M3x35 screw with the other main body. the CAD draws a thumbscrew with a rod 36.5 mm long |
| 2.8 | the endstop with two M2x10 self-tapping screws, the wires beside the motor | the same |
| 2.9 | complete. motor and gearbox come later | the same, with the two motor screws already inside |
| 9, 2.3 | two M3x20 BHCS come in from below at the end and hold the motor | two M3x25 BHCS, in since step 8 of this chapter, are tightened through the bottom plate (chapter 09) |

names that differ from the CAD: the CAD calls both bearings `MF148ZZ`. `MF148ZZ:1` has a flange 15.6 mm across. `MF148ZZ (1):1` has none and is 14.0 mm across: an MR148ZZ. `Nylon Washer`, 8 mm across and 1 mm thick, is "Washer", as in the README. `BMG Spring`, 6.0 mm across and 13.0 mm long, carries the size LDO's guide gives it. `ECAS` is the bowden coupler. `Spider Shaft`, `MotorGear`, `FlyGear` and `POM` are the shaft, the primary gear, the idler gear and the bushing.

## not drawn

- M3x3 set screw x1: not in the CAD. an item of `ext-gear`
- the wires of the endstop: not in the CAD. `ext-switch-wires` points at the endstop
- the piece of filament for the check: an item of `ext-filament-path`
- M3x35 SHCS or BHCS as the tension screw: the CAD draws the thumbscrew. a note on `ext-tension`
- the hardware of the first extruder (M2.5x18 BHCS, M2.5x3x4 inserts): not part of V2

no CAD instance is left out.

## left for later chapters

38 of the 51 bodies of `Extruder BETA v1.1:1` are in the 27 parts of this chapter. 13 are not.

| bodies | count | belongs to |
|---|---|---|
| `LDO-36STH20-1004AHG` | 2 | guide 9, step 3: the motor |
| `Planetary_Gear` | 6 | guide 9, step 3: three planetary gears and their three bearings |
| `Planetary_Gearbox_Cover` | 1 | guide 9, step 3: the cover |
| `M4x10 BHCS` | 2 | guide 2, step 13: the extruder onto the Z column. the upper one passes through the motor plate, the lower one through the main body |
| `M4 Nut` | 2 | guide 2, step 13 |

## where the extruder ends up

the extruder sits on the right side of the Z column: x from -171 to -115, y from -124 to -81, z from 158 to 206. the chapter builds it on the bench in that place. it has three roots, the main body, the motor plate and the guidler, because each is worked on alone before they come together. `assemblies.extruder` holds them.

## open points

for the Positron team.

1. **the order.** answered by the owner on 2026-12-24: the guidler goes in after the bottom plate, turned open, as the page has it. the CAD allows both orders
2. **the main body and the tension screw.** the CAD draws a thumbscrew in the main body for the M3x35 screw. which pair belongs to V3.2.2?
3. **the length of the tension screw.** the wiki's page on V2 has an M3x30 socket head bolt, the README an M3x35 SHCS or BHCS. in the CAD the shoulder for the washer is 22.1 mm from the back of the guidler, so with a 1 mm washer an M3x30 leaves 6.9 mm for the spring and an M3x35 leaves 11.9 mm when their ends are level with that face. the spring is 11.3 mm long by its name and 13.0 mm in the CAD
4. **the tension.** how far is the screw to be turned in? no source on V2 says it. the page says only where the CAD's screw ends
5. **the pivot screw.** M3x24 in the CAD, M3x25 in the README. the page has M3x25
6. **the empty hole** in the top of the main body, of the width of an insert: what is it for?
7. **the set screw** of the primary gear is in neither the CAD nor the README. the page takes it from the guides to the first extruder. the CAD draws its hole half a turn away from the flat of the shaft
8. **the views and the pivot screw.** the views draw the pivot screw, head and all, above the bottom plate. it cannot sit there: its head is 5.8 mm wide, the hole of the plate 3.3 mm. the page follows the README: through the bottom plate, from below
9. **the upper column screw.** with the motor screws already in the extruder, one stands in line with the upper M4x10 BHCS of the column. is there an order or a tool the team recommends?

not checked: nothing here was tried on printed parts. the fits are those of the CAD.
