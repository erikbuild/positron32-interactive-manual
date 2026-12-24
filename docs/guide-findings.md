# findings in LDO's assembly guides

for LDO and the Positron team. places where the Positron V3.2 assembly guides at https://ldomotion.com/guides (read on 2026-12-23) disagree with themselves or with the V3.2.2 CAD (`PositronV3.2.2_2026-01-26.step`, export of 2026-01-26), parts the CAD has that no guide documents, and questions only they can answer. found while writing the ten chapters of the interactive manual, one chapter per guide. each chapter's transcript in [transcripts/](transcripts/) holds the detail under "CAD vs guide". what the page currently shows is stated for every finding, so an answer either confirms it or names the step to change.

how to read the tables:

- a step is written as the page cites it, section.step. section 1 is the guide's first section (Parts to Print), section 2 its second (Installation). guide 8, step 2.19 is step 19 of Installation in guide 8. guide 10 has one section, Instructions: its steps are 1.1 to 1.11
- a name in `code` is a component name of the CAD or a step id of the page. a step id starts with its chapter: `ext-` (guide 1), `zcol-` (2), `zdrv-` (3), `vh-` (4), `touch-` (5), `th-` (6), `spool-` (7), `base-` (8), `final-` (9), `fold-` (10)
- the page draws the CAD and states a difference in a note on the step. where the page and LDO's guide differ, the builder follows the guide
- "the repository" is [Positron3D/Positron](https://github.com/Positron3D/Positron) at commit `75ac17a`. "the wiki" is https://wiki.positron3d.com, read on 2026-12-23
- many steps give no quantity in their text. the page then counts in the step's picture, and the transcript says so. two counts come from the CAD alone: they are in the table of hardware below
- differences of view are not listed. the guides turn a part over for a screw that goes in from below. the page leaves every part as it sits on the printer and looks from below
- the page does not show the fold of guide 10. every step of chapter 10 moves nothing and points at the parts the guide step handles

## likely slips in a guide

wrong names, wrong words, sizes written in another order, and places where the text of a step and its pictures do not agree.

| guide | step | the guide says | its pictures, its other steps and the CAD say | the page shows |
|---|---|---|---|---|
| 2 | 1.1, 2.8 | the list of printed parts calls the block Z belt tensioner block. step 2.8 calls it Z belt retainer block | one part. the repository's file is `Z_Belt_Retainer - 1x - Primary - V1.3` | "Z belt retainer block" |
| 2 | 2.11 | the text of instruction 2 names the right Z joint plate | the title of the step and the picture show the left plate. the right plate comes in guide 9, step 2.2 | the left plate, in `zcol-joint-plate` |
| 3 | 2.2 | the text of instruction 1 names the main body | the pictures show the outer housing. in the CAD the MF148ZZ bearing, the carrier and the gears sit in `Z Drive Outer Housing [3DP]` | the outer housing, with a note on `zdrv-flanged-bearing` |
| 3 | 2.3 | the title reads "Cover the Planeraty Gearbox Cover" | the title of step 2.2 has "Planetary" | the title as LDO prints it, over `zdrv-cover` |
| 3 | 2.4 | instruction 6 has the last MR85ZZ bearing go onto the pulley | its picture shows the bearing in front of the end of the shaft. in the CAD it sits on the shaft, against the face of the pulley | "on the end of the shaft", in `zdrv-shaft-bearing` |
| 3, 5, 6, 8, 9 | 1.2 in guides 3, 5, 6 and 9. 2.2, 2.10, 2.12, 2.14 and 2.20 in guide 8 | the small heat set insert is written M2.5x3x4 | the CAD's insert is 4 mm across and 3 mm long, and the CAD names it M2.5x4x3. the same numbers in another order | "M2.5x4x3 heat set insert", with a note where one is pressed in |
| 8 | 2.7 | instruction 2 lists the screws. instruction 3 then sets the Z drive on the plate | the picture of instruction 2 shows the plate from below with the drive on it | the drive first (`base-z-drive`), then the screws (`base-z-drive-screws`) |
| 8 | 2.8 | instruction 2 has the toolhead cable and the toolhead PCB plugged together, and refers to a picture | the step has one picture, the wiring diagram, and it does not show this. the photo of step 2.13 shows the toolhead cable with a board on its end | the instruction is in the text of `base-wiring`, and no picture is named |
| 8 | 2.8 | the wiring diagram shows the two fans and the front LED PCB | the guide prepares them later, in steps 2.9 and 2.12 | a note on `base-wiring` says so |
| 8 | 2.8 | instruction 3 refers to the Positron wiki, without a link | the wiki has this jumper on its page Z-Endstop Upgrade | `base-wiring` links to that page |
| 8 | 2.16 | instruction 2 writes "cornerstones" | the list of parts to print has one left cornerstone. the CAD has one `Panel Cornerstone Left [3DP]` | one |
| 8 | 2.17, 2.19, 2.23 | all three steps call their idlers 3mm idlers | the picture of step 2.19 shows a wider wheel. in the CAD the wheels on the motor plates are 17 mm across (`Idler 9*17*5mm [CNC]`), the two on the tensioner block 20.2 mm (`Idler 9*20.2*5mm [CNC]`) | "3mm idler" on the motor plates, "3mm idler, large" on the tensioner block, with a note on `base-tensioner-idlers` |
| 8 | 2.19 | the inserts of the tensioner block are written M3x6x5 | the CAD's insert is 5 mm across and 6 mm long, and the CAD names it M3x5x6. the same numbers in another order | "M3x5x6 heat set insert", with a note |
| 8 | 2.22 | instruction 3 has the cornerstone, instruction 4 the cover | the pictures come in the other order, and in the CAD the cornerstone lies on the cover | the cover first, with a note on `base-top-cover-right` |
| 8 | 2.24 | no instruction puts the bumper in its place. the picture shows it there | the bumper was prepared in step 2.9 | `base-bumper` carries it onto the printer, then `base-bumper-screws` |
| 9 | 2.3 | instruction 5 speaks of a thumbscrew and of turning a pulley. it does not say which thumbscrew or which pulley | the extruder has a thumbscrew, and gears but no pulley | a check on `final-extruder-motor-screws`, in the guide's terms |
| 9 | 2.9 | instructions 1 and 2 speak of one belt, instruction 3 of several | the text does not say how many belts there are | one item, "XY belt" |
| 9 | 2.11 | instruction 2 writes "5010 fan" | instruction 1 installs a 5015 fan, and the CAD has `5015 Blower Fan` | "5015 fan" |
| 10 | all | the numbers printed beside the steps run 1 to 5 and 7 to 12 | the guide's own count of its steps runs 1 to 11 | the page cites the count, 1.1 to 1.11 |
| 10 | 1.2 | the glass bed is pulled outward. no direction is given | the picture has no arrow. chapter 09 slides the glass in from the front | `fold-glass-bed` says "outward" and no more |
| 10 | 1.4 | the part is called Z idler latch | guide 2 lists it among the printed parts as Z tension arm and builds it in its step 2.2, "Assembling the Z Idler Latch". the CAD files arm, pivot and stop together | `fold-idler-latch` uses the guide's name, and its tip says that the latch is the tension arm |
| 10 | 1.4 | the latch goes down until it runs along "the linear rail". the text does not say which rail | in the picture the latch ends up along the Z column, parallel to the column's rail | the step says "the linear rail", and its tip says where the latch hangs in the picture |
| 10 | 1.6 | instruction 1 names "the linear rail" without saying which. instruction 2 names "the third screw" without saying from where to count | the picture has the toolhead on the X rail, and the bed carriage block under the third screw from the top | the step text does not count. its tip describes the picture |
| 10 | 1.3, 1.5, 1.10 | step 1.10 puts the thumb screws in their places. the text does not say which goes where, and steps 1.3 and 1.5 give no size for either | the picture of step 1.10 shows a thumbscrew with a flat tab at the left corner and one with a round knob at the right corner. by their heads these are the M6x17 thumbscrew of the bed V holder and the M6x23 thumb screw of the Z column | the steps name the M6x17 thumbscrew and the M6x23 thumb screw. the text of `fold-screws` does not say which goes where, and its tip says which stands where in the picture |
| 10 | 1.10 | the toolhead cable may come off where it covers "the thumbscrew hole". the text does not say which hole | in the picture of step 1.9 the cable crosses the right corner | `fold-screws` says "the hole for the thumbscrew" and no more |
| 10 | 1.9 to 1.11 | no step takes the teflon tube off | in the picture of step 1.9 the toolhead cable and the teflon tube leave the toolhead across the right corner. in the pictures of steps 1.10 and 1.11 neither leads to the toolhead, and a thumb screw stands in that corner | a tip on `fold-screws` says what the pictures show |
| 10 | 1.11 | a small push before the column is unfolded. the text names neither what is pushed nor where to, and does not say what the push is for | the arrow in the picture stands at the top end of the folded column and points toward its foot | `fold-unfold-tip` refers to the arrow, and its tip describes it |
| 10 | after 1.11 | the guide has no steps for unfolding | | none |

a caution on the two rows about insert sizes. the guides write their M3 insert M3x4x5 (guide 2, step 1.2, and guide 3, step 1.2), and the CAD's M3 insert there is 5 mm across and 4 mm long. read in that order, M2.5x3x4 is 3 mm long and 4 mm across, and M3x6x5 is 6 mm long and 5 mm across: the inserts the CAD has in those places. so the guides may use one order throughout, and the CAD's names two. no transcript draws this conclusion: it follows from the sizes they give. it does not touch the two places where the guide's M3x6x5 meets a CAD insert 4 mm long: the guidler of the extruder and the front bumper, both in the next section.

## the CAD differs from the guide

### the extruder: guide 1, and step 2.3 of guide 9

guide 1 builds the first extruder of the kit. the CAD's group is named `Extruder BETA v1.1`, and it holds the later Extruder V2: the repository's `Extruder_V2_CAD.step` has the same 51 bodies in the same places. its four printed bodies were laid over the STL files of the repository (`Current Release Printed Parts/Extruder`):

| CAD body | repository file | volume the two do not share |
|---|---|---|
| `Z_ENDSTOP_Extruder Motor Plate [3DP]`, 6,244 mm³ | `[a]_extruder_v2_motor_plate`, 6,237 mm³ | 46 mm³ |
| `Extruder Bottom Plate [3DP]`, 3,035 mm³ | `[a]_extruder_v2_bottom_plate`, 3,041 mm³ | 23 mm³ |
| `Extruder Guidler [3DP]`, 3,690 mm³ | `[a]_extruder_v2_guidler`, 3,689 mm³ | not laid over each other: the file lies at another angle. the principal second moments agree |
| `Extruder Main Body [3DP]`, 12,858 mm³ | `extruder_v2_main_body_m3x35`, 12,855 mm³ | 59 mm³ |
| | `extruder_v2_main_body_m3thumbscrew`, 12,753 mm³ | 162 mm³ |

the files of the first extruder (`OLD Extruder v1`) are further off: 1,524 mm³ not shared for the motor plate, another outer size for the other three.

the main body is the variant for an M3x35 screw, not the one for the thumbscrew: the recess for the spring is 8.7 mm wide all the way, and in the thumbscrew file its first 5 mm are 11 mm wide. the CAD still draws a thumb screw in it. the hardware list in the README beside those files agrees with the CAD, but for the length of the pivot screw (below). the wiki's page Extruder V2 is marked as work in progress. its four exploded views show the same arrangement as the CAD.

the page builds Extruder V2, and not the extruder of guide 1. nobody has written its assembly down, so chapter 01 deduces the steps, their order and their text from the CAD, the README and the wiki's views. each step cites the step of guide 1 at the same stage. the first step says so in a note, and sends a builder with the printed parts of the first extruder to guide 1. what each step rests on is in [the transcript](transcripts/01-extruder.md).

| guide | step | the CAD has | the guide says | the page shows |
|---|---|---|---|---|
| 1 | 1.2 | four `M3 Threaded Insert`, all alike, 5.0 mm across and 3.85 mm long: two in the underside of the main body, one in the back face of the guidler, one in the underside of the motor plate | one M3x6x5 insert in the guidler. three M2.5x3x4 inserts in the main body, counted in the picture. none in the motor plate | as the CAD, named M3x4x5 heat set insert after the measured size and the repository's parts list. the motor plate's insert has a step of its own, `ext-prep-plate`, with a note |
| 1 | 2.1 | the MR148ZZ bearing on the end of the shaft fits through the opening of the main body, so it can go on before or after the two halves are joined. the wiki's views draw it between the main body and the bottom plate | on the shaft, before the motor plate goes onto the main body | right before the bottom plate, in `ext-shaft-bearing`, with a note |
| 1 | 2.2 | two `M3x8 BHCS` from below, through the bottom plate into the inserts of the main body | three M2.5x18 BHCS, counted in the picture, straight into the printed part | as the CAD, with a note on `ext-bottom-screws` |
| 1 | 2.2, 2.5 | no screw joins the motor plate and the main body alone. the pivot screw clamps the motor plate against the bottom plate, and the two motor screws pass through both | an M2.5x18 BHCS through the block of the motor plate (step 2.5, instruction 2) | not drawn. a note on `ext-join`, and the screw is named in the note on `ext-pivot` |
| 1 | 2.3 | the idler gear fits into the fork of the guidler from the back face only. the hole for the 4x16 shaft is closed at the top but for a small hole | the pictures show an open fork, and the shaft above the guidler | as the CAD has it, in `ext-idler` and `ext-idler-pin`: the gear from the back, the shaft from below |
| 1 | 2.4 | the main body has one filament hole, on the side of the coupler. on the other side the filament runs through the guidler | the filament goes through the holes of the main body | the check from the side of the coupler, in `ext-filament-path`, with a note |
| 1 | 2.5 | a boss on top of the guidler runs 1.6 mm deep in a curved groove under the motor plate, which is open at the back edge. with both plates on, the guidler goes in freely from the back when it is turned open by 25 to 45 degrees. held straight, its boss cuts 5.8 mm³ out of the wall of the groove | the guidler goes into the open side of the body after the bottom plate is on | the same order. the text of `ext-guidler-in` turns the guidler open. the page cannot turn parts and draws it straight, with a note |
| 1 | 2.5 | one screw, named `M3x24 BHCS`, 24.0 mm long under the head: its head under the bottom plate, through the bottom plate and the guidler, into the insert of the motor plate | an M3x25 BHCS from the motor plate side, straight into the printed part. the repository's parts list for V2 has an M3x25 BHCS here | from below, as in the CAD, and named M3x25 BHCS after the parts list, with a note on `ext-pivot` |
| 1 | 2.7 | `M3 Thumb Screw`: a threaded rod 36.5 mm long and a knob 12 mm across | M3x30 thumbscrew. the repository's parts list for V2 has an M3x35 SHCS or BHCS, or the thumbscrew, each with its own main body. the wiki's page on V2 has an M3x30 socket head bolt | "M3 thumbscrew", with notes on `ext-prep-body` and `ext-tension` |
| 1 | 2.7 | `BMG Spring`, 6.0 mm across and 13.0 mm long, drawn at full length | 1x5.9x11.3 spring | named as in the guide |
| 1 and 9 | 2.2 of guide 1, 2.3 of guide 9 | two `M3x25 BHCS` hold the motor. their heads sit inside the main body, above the bottom plate. the holes of the bottom plate in line with them are 3.6 mm wide and the heads 5.7 mm: the screws cannot go in through the plate | the bottom plate goes on in guide 1. the motor screws go in from below in guide 9, as M3x20 BHCS | named M3x25 BHCS. they go into the main body in chapter 01, before the bottom plate (`ext-motor-screws`, with a warning), and stay loose. `final-extruder-motor-screws` tightens them through the holes of the plate |

### hardware: another size or count

| guide | step | the CAD has | the guide says | the page shows |
|---|---|---|---|---|
| 2 | 2.9 | `M3x10x0.5 Washer`: 10.0 mm across, 0.8 mm thick | M3x10x1 washer | named as in the guide, with a note on `zcol-latch-screw` |
| 4 | 2.1 | `M3x3 Disc Head Screw (10x0.8mm)`, a solid of its own in the lower end of each `M3x22 Standoff` | "standoffs", without a size. every picture shows a disc on the lower end. no step names the screw, fits it or removes it | a part of its own, "M3x3 disc head screw", in its standoff from the start of `vh-standoffs`, with a tip. the standoff is "M3x22 standoff", after the CAD. the wiki gives the same size and calls the screw a wafer head screw |
| 4 | 2.1 | `Spring 1x8x10`, modelled with a 1 mm wire | "springs", without a size. the wiki lists a 0.8x8x10 mm spring | "1x8x10 spring", with a note on the part about the wiki's size |
| 8 | 2.1 | four `M2.5x4+5 Standoff`: a hex body 4 mm tall on a thread 5 mm long, which is the thickness of the plate | M2.5x4+4 standoffs | "M2.5x4+5 standoff", with a note on `base-board-standoffs` |
| 8 | 2.9 | two `M3x4x5 Heatset Insert, Brass` in the front bumper: 5 mm across, 4 mm long | M3x6x5 heat set inserts | "M3x4x5 heat set insert", with a note on `base-bumper-inserts` |
| 8 | 2.9 | `M2.5x10 BHCS` holds the front LED PCB: 11.6 mm from head to tip, the same solid as the M2.5x10 BHCS under the plate | M2.5x6 BHCS | drawn and named M2.5x10 BHCS, with a note on `base-bumper-led-screw` |
| 8 | 2.12 | two `M2.5x14 BHCS` per fan, through its upper two holes | M2.5x14 BHCS, without a quantity | two per fan, counted in the CAD |
| 8 | 2.16 | two `M2.5x10 BHCS` in the footprint of the left cornerstone | M2.5x10 BHCS, without a quantity | two, counted in the CAD |
| 8 | 2.17, 2.19, 2.23 | six `Washer 5*3*0.5`, 5 mm across, one under each idler | 3x6x0.5 washers | "3x5x0.5 washer", with a note |
| 9 | 2.6 | `M3 Wafer Head`: 14 mm under the head, 15 mm over all. it ends 2.5 mm deep in the carriage | M3x16 wafer head screws | named as in the guide, with a note on `final-carriage-idler-screws` |
| 9 | 2.9 | `M3x10x0.5 Washer` on the belts: 10 mm across, 0.8 mm thick | M3x10x1 washer | named as in the guide and in chapter 02, with a note |
| 9 | 2.12 | four `M2.5x6 FHCS` with their heads in the cover plate, over the corners of the heatsink | M2.5x6 FHCS, without a quantity. three in the picture | four, in `final-heatsink-screws`, with a note |
| 9 | 2.13 | two `M2.5x4+5 Standoff, Brass`: a hex body 4 mm long on a thread of 5 mm, through the board into the inserts of the enclosure | M2.5x4+4 standoffs | "M2.5x4+5 standoff", as in chapter 08, with a note |

### parts: another version, or one of two options

| guide | step | the CAD has | the guide says | the page shows |
|---|---|---|---|---|
| 2 | 1.1, 2.2 | the tension arm with ball, spring and plug (in `Steve Idler Latch v32 v1`). by volume the arm is the repository's `Z_Tension_Arm - 1x - Primary - V1.3` (2,334 against 2,328 mm³), not `Z_Tension_Arm_ball_plunger - 1x - Primary` (2,807 mm³). the repository calls the V1.3 arm the default from batch 3 on | two arms: the tension arm with a plug, and an updated arm for kits with a 5 mm ball plunger, which leaves out the first arm and the plug | the arm with ball, spring and plug. the ball plunger is a note on `zcol-latch-plug` |
| 2 | 1.1, 1.2, 2.10 | no Z top stopper. the Lip Spool Holder stands in its place | Z top stopper, with one M3x4x5 heat set insert and one M3x12 SHCS | the holder. see "in the CAD, in no guide" |
| 8 | 1.1, 2.12 | fish bone grills only | fish bone or slanted grills. either may be used | the fish bone grills, with a note on `base-grills` |
| 9 | 1.1 | `olli3D_Fan Housing_REV A v2:1` holds a housing (15,084 mm³) and a duct at its back, toward the nozzle (901 mm³). the repository has a file for each: a housing of 15,442 mm³, an Alt housing of 15,607 mm³ and a duct of 968 mm³. near the CAD's bodies, not equal to them | Part Fan Enclosure, quantity 1, one picture | two parts: "Part fan enclosure", primary, and "Part fan enclosure duct", accent. a note on `final-fan-enclosure-inserts` |
| 9 | 2.11 | `5015 Blower Fan`: an impeller, and a shell over it with two ears, open at the bottom. the floor of the enclosure lies under the impeller | 5015 fan. a remark for those who printed the experimental enclosure has the fan's case taken off | one part, "5015 fan". a note on `final-part-fan` says what the CAD draws. whether the CAD's enclosure is the one the guide calls experimental is not known |

### parts in another place

| guide | step | the CAD has | the guide says | the page shows |
|---|---|---|---|---|
| 1 | 2.1 | the end of the shaft stands 0.25 mm proud of the MR148ZZ bearing | flush | nothing: the page does not ask for flush |
| 1 | 2.6 | the flange of the bowden coupler (`ECAS`) stands 0.7 mm proud of the body | flush | the flange meets the body, in the text of `ext-bowden` |
| 2 | 2.6 | the carriage of the rail stands over the hole at z 261.3, the middle one of the rail's nine | the picture has the carriage between two holes | the middle one of the seven M3x8 SHCS passes through the carriage on its way in, with a note on `zcol-rail-screws` |
| 2 | 2.9 | the centre of the tension stop's nut is 89.4 mm below the top end of the extrusion | about 88 mm from the end | the text follows the guide |
| 2 | 2.9 | `0.7*5*50 Spring` is drawn 50.5 mm long. it passes through the pivot and ends 5.3 mm above the lower end of the sliding block | the spring goes into the slot before the block | as the CAD, with a note on `zcol-slider` |
| 5 | 2.3 | the cover stand is swung out behind the enclosure, and the panel stands on it, the screen tilted 40° up from the table | step 2.3 fits the stand folded over the screen. steps 2.4 and 2.5 show it swung out | swung out, with a note on `touch-stand` |
| 8 | 2.10 | the tops of the Y axis standoffs are at z 138.3, the middle strip of the front bracket at 138.1 and of the rear bracket at 137.7 | the standoffs are level with the middle of the brackets | the guide's check as it is, on `base-light-brackets` |
| 8 | 2.15, 2.20 | the edge of each motor plate lies in a groove on the inside of the front side panel. on the right, connectors of the mainboard reach into the openings of the back side panel. a straight path down cuts the motor plates and the mainboard | step 2.15 shows the left panels beside the plate, step 2.20 the right panels above it | both pairs of panels come in from the side, 90 mm along x, with a note |
| 8 | 2.15 | the underside of the left mid panel's arm lies 0.4 mm inside the top of the Z drive main body. the tops of the left mid panel and the left top cover are 0.3 mm higher than those on the right | not covered | as the CAD |
| 8 | 2.24 | the front LED PCB on the back of the bumper lies under the front end of the Y rail | the bumper is shown in its place | the bumper slides in from the front, with a note on `base-bumper` |
| 8 | 2.25 | `Front Stopper Plate [CNC]` lies on the front ends of the two mid panels, in front of the top covers and level with them | the plate goes on the front end of the top covers | as the CAD, named Y axis bumper plate, with a note on `base-y-bumper-plate` |
| 8 | 2.26 | the tensioner block stands against the upright of the Z joint base block, flush with the back end of the rail. no gap | a gap of 4 mm between the two, which the belt tensioning of a later step uses | as the CAD. the gap is in the text of `base-z-joint-screw` and a check there, with a note that the CAD has none |
| 9 | 2.14, 2.15 | `Touchscreen Assembly:1` stands to the right of the printer, `Spool Holders:1` lie to its left | step 2.14 connects the touch panel, and the photo of step 2.15 shows it beside the printer. no step of guide 9 names the spool holders | `final-complete` sets both down in the CAD's places, and its text says that these are the CAD's |

### the fold: guide 10

the CAD stands deployed, and the viewer moves parts along straight lines into their place in the CAD. so chapter 10 installs nothing and moves nothing: each step points at the parts the guide step handles, and the first step says so in a tip.

| guide | step | the CAD has | the guide shows | the page shows |
|---|---|---|---|---|
| 10 | all | the printer stands deployed. the glass bed, the V holder and both thumb screws are in place | every step shows the printer one step further folded. the glass is off from step 1.2 on. the V holder is off from step 1.3 to 1.6 and in another place from 1.7 on. the thumb screws are out from steps 1.3 and 1.5 on and at the corners from 1.10 on | every step shows the deployed printer, with the parts of the step in focus. no step hides a part: each stays where the CAD has it, also in the steps that follow its removal |
| 10 | 1.4 | `Steve Idler Latch v32 v1:1`: the arm points up from its pivot, its tip against the lower end of the Z sliding idler block. the stop sits right under the pivot. arm and stop both stand out to x -206.8 on the left face of the extrusion: an arm that hangs straight down would meet the stop | the arm at a right angle to the column, pointing back, then hanging down under its pivot. no stop can be made out in either picture. guide 2 has the stop right under the pivot, as the CAD does | `fold-idler-latch` points at the arm, the pivot and the stop. the text follows the guide. a tip says what the CAD draws, what the pictures show, and that the CAD has the stop where the arm hangs in the picture |
| 10 | 1.6 | the bed carriage block is at z 246.0 to 284.0. four screws show in the rail above it: the `M3x16 SHCS` in the top hole and three `M3x8 SHCS` | three screws above the block | not moved. a tip on `fold-toolhead-carriage` says what the picture shows and that the CAD draws the block one screw lower |
| 10 | 1.6, 1.9 | the toolhead is at x -231 to -153, on the carriage of the X rail, which reaches from x -298 to -71 | step 1.6: at the right end of the rail. step 1.9: beside the folded column | not moved. the tip of `fold-toolhead-carriage` says that the CAD draws it near the middle |
| 10 | 1.7, 1.10 | the V holder lies on the bed carriage block, ridges down | step 1.7: on edge against the column, the heads of the M3x12 thumbscrews to the front. step 1.10: flat under the column, ridges up | not moved. the tips of `fold-v-holder-column` and `fold-column` describe the pictures |
| 10 | 1.10 | `Thumbscrew M6x17 [CNC]`: a knurled disc 19 mm across and a flat tab 17 mm wide across its top. `M6x23 Thumb Screw [CNC]`: a round knob 25 mm across | a thumbscrew with a tab at the left corner, one with a round knob at the right corner | the tip of `fold-screws` says which stands where in the picture |
| 10 | 1.10 | `Panel Cornerstone Left [3DP]` is 10.5 mm high and has a hole through its middle with a thread drawn in it, 5 mm across at the crests and 6 mm at the roots. `Panel Cornerstone Right [3DP]` is 3.5 mm high and has a hole about 6.5 mm across, over the M6 hex nut of guide 8, step 2.22 | the left and the right corner of the printer are marked | `fold-screws` points at the two cornerstones and at the two thumb screws. its tip says that the cornerstones have a hole each in the CAD |

### the CAD's name says something else than the part is

| guide | step | the CAD's name | what the solid is | the page shows |
|---|---|---|---|---|
| 1 | 2.1 | both bearings of the extruder are named `MF148ZZ` | one has a flange and is 15.6 mm across. the other has none and is 14.0 mm across: the guide's MR148ZZ | named as in the guide, with a note on `ext-shaft-bearing` |
| 2 | 2.2, 2.9 | `Steve Idler Latch v32 v1` | by volume its printed bodies are the repository's Z tension arm, pivot and stop V1.3 and plug V1.0: the parts guide 2 builds. the repository's "Alternative Idler Latch by Steve Builds" files are byte for byte those of the current release | the guide's names |
| 2 | 2.8 | `z_belt_retainer_alternative` | by volume the repository's current `Z_Belt_Retainer - 1x - Primary - V1.3` (7,993 against 7,992 mm³), with the two M3x10 SHCS that step 2.8 drives in | "Z belt retainer block" |
| 2 | 2.4 | two `M2.5x6 SHCS` | a countersunk head 5.0 mm across, 7.0 mm long over all. the guide's M2.5x6 FHCS | named as in the guide, with a note on `zcol-board-screws` |
| 2 | 2.9 | `M3x12 SHCS v1 (2)` | a head 6.1 mm across and under 2 mm high, 13.0 mm long over all. the guide's M3x12 wafer head screw | named as in the guide, with a note on `zcol-latch-screw` |
| 5 | 2.2, 2.3 | six `M2.5x6 BHCS` | countersunk: a cone from the 2.4 mm shank to a 5.1 mm head, 6.0 mm long over all, flush in a countersunk hole. the solids of that name in other assemblies have a domed head and are 7.2 mm long over all. the guide's M2.5x6 FHCS | named as in the guide, with a note on both screw steps |
| 5 | 1.1 | `Touch Enclosure Flat Top [3DP]`, `Back Plate Flat Top [3DP]`, `Cover Stand Flat Top [3DP]`, `Touch Panel PCB Flat Top` | the guide names no variant, and neither do the repository's file names. the shapes match the guide's pictures as far as the pictures show | the guide's names. what "Flat Top" sets apart was not found |
| 8 | 2.16, 2.22 | `Top Cover Left`, `Top Cover Right` | the names carry neither `[3DP]` nor `[CNC]`, and the guide does not list the covers among the parts to print | kind panel, "Top cover left" and "Top cover right" |
| 8 | 2.24 | `Base Plate:1/M4x10 BHCS (3)` and `(4)` | the solid of the M3x8 BHCS (83 mm³, where an M4x10 BHCS is 194 mm³), under the two inserts of the front bumper. the guide's M3x8 BHCS | "M3x8 BHCS", with a note on `base-bumper-screws` |
| 9 | 2.7 | two `M3x12 SHCS` in the toolhead idlers | a flat head 6.1 mm across. the guide's M3x12 wafer head screw | named as in the guide |

names that differ and mean the same part: `Toolhead Bottom Plate` is the guide's toolhead base plate, `Toolhead Top Plate` its toolhead cover plate, `Front Stopper Plate` its front Y axis bumper plate, `Ziptie Anchor` its ziptie holder, `Silicone Feet` its rubber feet, `Motor Drive Standoff` its motor plate standoff, `Y Axis Standoff` its M3x8x7x10 standoff, `M3x4.7x6 Standoff, Steel` its M3x6 hex female standoff, `M3x4.7x12 Standoff, Steel` its H4.75xM3x12+4 standoff, `olli3D_Fan Housing_REV A` its part fan enclosure. the page uses the guide's names.

## in the CAD, in no guide

| the CAD has | what is known about it | where the page draws it |
|---|---|---|
| `Lip Spool Holder:1`, 21 solids, on the top end of the Z column, where guide 2 has the Z top stopper. a keystone part (5,808 mm³) caps the extrusion behind and over the end of the rail. a lip part (4,733 mm³) sits on its back, with a hub. on the hub a `5972K501_Ball Bearing`, 22 mm across and 7 mm wide. three `M3x10 FHCS` go through the plate of the keystone part into the lip part. beside the group the CAD files an `M3x4x5 Heat Set Insert Brass`, which sits inside the keystone part, and an `M3x16 SHCS` through the last hole of the rail into it | a printer mod of the repository (`Printer Mods/Spool Holders/Lip Spool Holder`: a README, a STEP file and two STL files of 5,808 and 4,732 mm³). the README says it takes the place of the keystone of the Z column, for spools with an inner lip, and needs an M3 heat set insert, three M3 flat head screws 6 to 10 mm long and a 608 bearing, which does not come with the kit. it does not say how the parts go together or onto the column | in the steps of the Z top stopper (guide 2, steps 1.2 and 2.10). by the owner's decision of 2026-12-24 the holder is part of V3.2.2 and the page shows how it is put together, with steps deduced from the CAD: `zcol-prep-insert` presses the insert into the keystone part, `zcol-holder-bearing` puts the bearing on the hub of the lip part, `zcol-holder-join` sets the keystone part on it, `zcol-holder-screws` joins the two with the three FHCS, `zcol-cap` puts the holder on the column from above, and `zcol-cap-screw` fastens it with the M3x16 SHCS, where the guide has an M3x12 SHCS. the first of these steps says that they are worked out from the CAD and are in no guide. parts: "Lip spool holder keystone", "Lip spool holder lip", "608 bearing". both printed parts are drawn as primary, for want of a source. the transcript of chapter 02 says what each step rests on |
| `z_endstop_shim`: a plate about 0.5 mm thick, 30.9 x 33.6 mm, between the carriage of the Z rail and the bed carriage block. the four M3x12 SHCS of the block pass through four closed holes in it. a flange runs back along the right side of the carriage, in line with the lever of the endstop on the extruder | the wiki's Mods page says the endstop on the extruder is triggered by the carriage of the Z rail, and its page Z-Endstop Upgrade mounts and wires that endstop. neither names a shim. the rest of the wiki was not searched. the repository has `Experimental Release Printed Parts/Z Column/Z_Endstop_Shim - 1x - Accent - V1.0`, an STL file without a README: 813 mm³ and 4.8 mm deep. the CAD body is 485 mm³ and 4.4 mm deep, another version of the part. Erik, for the Positron team, on 2026-12-24: it is an optional part, for a printer whose Z endstop does not touch the side of the Z carriage | in the steps of guide 2, step 2.7. `zcol-shim` puts it on the carriage of the rail from the front, before `zcol-carriage` brings the bed carriage block. the step says that the shim is optional and what it is for, and that it can only be judged once the extruder is on the column. `zcol-extruder-screws` has the check. a note says that LDO's guide does not have the part, and links to the repository's folder. drawn as accent, after the file name |
| an M3 heat set insert in the underside of the extruder motor plate, one of the four of Extruder V2 | it holds the screw the guidler pivots on. the motor plate of guide 1 takes no insert | `ext-prep-plate`, among the steps of guide 1, step 1.2, with a note |

the heads of the three M3x10 FHCS lie between the keystone part and the back face of the extrusion, so they cannot be reached once the holder is on the column. the holder is put together before it goes on, and `zcol-holder-screws` says so.

## in the guide, not in the CAD

an item the CAD does not have is listed on its step as not drawn. a step that installs nothing else moves nothing and points at the parts involved.

| what | where the guides have it | the page |
|---|---|---|
| belts: the Z belt, a 6mm belt, and the XY belt | guide 3, step 2.6. guide 9, steps 2.5, 2.9 and 2.10 | `zdrv-belt`, `final-z-belt`, `final-xy-belt`, `final-toolhead-belt` and `final-belt-tension` point at the parts the belts run over |
| wires and cables: the wires of the endstop, the cable of the Z motor, the wires of the hotend and its fan, the wiring of the base with the toolhead cable, the cable of the extruder motor, the bed cable, the wires of the toolhead | guide 1, step 2.8. guide 3, steps 2.4 and 2.7. guide 6, steps 2.2 and 2.3. guide 8, steps 2.8 and 2.13. guide 9, steps 2.3, 2.5, 2.13 and 2.15 | `ext-switch-wires`, `base-wiring`, `base-power-cables`, `final-bed-cable` and `final-toolhead-wiring` point at the endstop and the boards. the other steps say where the cable goes, or point to the guide's photographs |
| the teflon tube | guide 9, step 2.15 | an item of `final-teflon-tube` |
| printed tools: edge connector alignment tool, two Z rail alignment jigs, AB pulley alignment tool, squaring jig | guide 2, steps 1.1, 2.4 and 2.6. guide 8, steps 1.1 and 2.3. guide 9, step 2.8 | items of `zcol-board`, `zcol-rail-screws`, `base-pulleys` and `final-x-rail` |
| printed parts: Z top stopper, bed cable guide, the tension arm for a ball plunger, slanted grills | guide 2, steps 1.1, 1.2, 2.2, 2.10 and 2.12. guide 8, steps 1.1 and 2.12. guide 9, step 2.5 | the Lip Spool Holder stands in the stopper's place. the bed cable guide is an item of `zcol-extruder-nuts`. the other two are notes on `zcol-latch-plug` and `base-grills` |
| M3x3 set screws, five: one in the primary gear of the extruder, two in the pulley of the Z drive, one in the pulley of each AB motor | guide 1, step 2.1. guide 3, step 2.4. guide 8, step 2.3 | items of `ext-gear`, `zdrv-pulley` and `base-pulleys` |
| one M3x4x5 heat set insert in the Z motor bracket. in the CAD the foot of the bracket has a hole 4.8 mm wide and 5 mm deep, and `M3x8 BHCS:2` stands in it | guide 3, step 1.2 | `zdrv-prep-bracket` shows the bracket and lists the insert |
| four M3x10 FHCS, one through part A and one through part C of each spool holder | guide 7, step 2.1 | items of `spool-caps`, with a note |
| four M4x8x0.5 washers, one on the screw of each rubber foot | guide 8, step 2.27 | items of `base-foot-screws` |
| two light guide strips and their two M2.5x6 BHCS | guide 8, step 2.11 | items of `base-light-guides`, counted in LDO's picture |
| hardware of the first extruder: four M2.5x18 BHCS, three M2.5x3x4 heat set inserts | guide 1, steps 1.2, 2.2 and 2.5 | not drawn. named in the notes of chapter 01 |
| the ball plunger. the M3x12 SHCS of the Z top stopper | guide 2, steps 2.2 and 2.10 | a note on `zcol-latch-plug`. the CAD has an M3x16 SHCS in the stopper's place |
| bought-in parts: power switch and power inlet, three thermal silicone pads, Wi-Fi antenna, SD card, the heat sink on the back of the touch control | guide 8, steps 2.5 and 2.13. guide 5, steps 2.1, 2.2 and 2.4 | `base-power-switch` points at the back left panel, which has the two round holes. the pads, the antenna and the card are items of `base-thermal-pads`, `touch-antenna` and `touch-sd-card`. no step installs the heat sink: a note on `touch-film` |
| for the fold: the filament that is unloaded, the toolhead cable and the teflon tube at the toolhead, what the screen of the touch panel shows | guide 10, steps 1.1 and 1.10 | a tip on `fold-unload` and one on `fold-screws`. `fold-unload` points at the touch panel and at the extruder. the CAD has the screen without a picture on it |
| small things: the protective film on the screen, zip ties, the silicone strip, the piece of filament for the check, the tape on the Z PCB spacer | guide 5, step 2.1. guide 9, steps 2.5, 2.14 and 2.15. guide 1, step 2.4. guide 2, step 2.4 | items of `touch-film`, `final-bed-cable`, `final-teflon-tube`, `final-silicone-pad` and `ext-filament-path`. the tape is a tip on `zcol-spacer` |

the page does not move the Z column in guide 9, step 2.10, where the guide folds it to reach the tensioning screw. `final-belt-tension` points at the screw and the tensioner block. the folded printer of guide 10 is not drawn either, nor any move that leads to it: the glass bed and the V holder coming off, the V holder going to the column, the latch swinging, the thumb screws coming out and going to the corners, the toolhead and the bed carriage block sliding, the column folding.

## solids left out, and why

eight placed solids of the CAD are in no part of the page. the list and the reasons are those of `build/accounting.json`, written by the build of all ten chapters. paths are below the root `Positron V3.2.2 Clean v22`.

| # | CAD path | reason, as the build records it | guide and step | on the page |
|---|---|---|---|---|
| 1 | `Motion Assembly:1/Z Drive Assembly:1/Z Drive Main Body [3DP]:1` | a support printed into a pocket of the Z drive main body: LDO's parts list has the printed support removed before assembly | 3, step 1.1 | a tip on `zdrv-prep-body` |
| 2 | `Motion Assembly:1/Z Drive Assembly:1/Z Drive Main Body [3DP]:1` | a support printed into a pocket of the Z drive main body: LDO's parts list has the printed support removed before assembly | 3, step 1.1 | the same tip |
| 3 | `Motion Assembly:1/Z Drive Assembly:1/Z Drive Outer Housing [3DP]:1` | the support printed under the Z drive outer housing, a tab 0.2 mm clear of it: removed before assembly | 3, step 1.1 | an instruction and a warning on `zdrv-prep-housing` |
| 4 | `Bed Assembly:1/bed_spring_retainer_ring:1` | the support printed into the opening of the bed spring retainer ring: removed before assembly | 4, step 1.1 | a tip on `vh-standoffs` |
| 5 | `Bed Assembly:1/bed_spring_retainer_ring:2` | the support printed into the opening of the bed spring retainer ring: removed before assembly | 4, step 1.1 | the same tip |
| 6 | `Base Unit Assembly:1/Left Side Walls:1/M2.5x4x3 Heatset Insert, Brass (7):1` | a second M2.5x4x3 heat set insert in the place of another: the CAD holds this insert of a back side panel twice | 8, step 2.12 | no note |
| 7 | `Base Unit Assembly:1/Right Side Walls:1/M2.5x4x3 Heatset Insert, Brass (18):1` | a second M2.5x4x3 heat set insert in the place of another: the CAD holds this insert of a back side panel twice | 8, step 2.12 | no note |
| 8 | `Toolhead Assembly:1/olli3D_Fan Housing_REV A v2:1/olli3D Part Cooling Fan Nozzle_FDM_ver 04.6 v1:1` | a sheet 0.4 mm thin across the inlet of the part fan enclosure's duct, a solid of its own under the duct's name: it closes the way of the air, as a support printed with the part does, and LDO's picture of the printed enclosure shows the inlet open | 9, step 1.1 | a tip on `final-fan-enclosure-inserts` |

what the transcripts add:

- 1 and 2: `Z Drive Main Body [3DP]` is three solids of one name, of 11,212, 1,595 and 1,141 mm³. the two small ones fill the pulley pocket and the idler pocket. the repository's file to print holds the same three as separate shells
- 3: `Z Drive Outer Housing [3DP]` is two solids of one name, of 17,918 and 623 mm³. the small one is the tab. it shares no volume with the housing. it shares 16 mm³ with a lug of the gearbox cover and 23 mm³ with a lug of the motor. it is the lowest solid of the whole CAD, 3.3 mm below the silicone feet. the repository's file to print holds it as a second shell. guide 3's parts list names no support for the housing, and its pictures show the tab on the part in every step, the finished drive included. it is a support to remove: Erik, for the Positron team, on 2026-12-24. `zdrv-prep-housing` tells the builder to break it off
- 4 and 5: each ring is two solids named `bed_spring_retainer_ring`, the ring (756 mm³) and an arc-shaped strip 2.3 mm high (69 mm³) that fills the ring's opening, where the glass sits on the printer
- 6 and 7: on the left the copy is in the bottom face of the back panel (x -307.6, y -209.2), on the right in the top face of the back panel (x -61.6, y -209.2). of two copies the one whose path sorts first is drawn
- 8: `olli3D Part Cooling Fan Nozzle_FDM_ver 04.6` is two solids, the duct (901 mm³) and the sheet (91 mm³, 19.4 x 6.9 mm). the sheet stands between the outlet of the fan and the duct. guide 9 does not mention it

## open questions for the Positron team

most important first. questions 13 to 21 are about the wording and the pictures of guides 9 and 10 and are LDO's to answer. a question keeps its number when it is answered: the answered ones are listed below the table.

| # | question | the page shows |
|---|---|---|
| 1 | which main body and which tension screw of Extruder V2 belong to V3.2.2: the CAD draws a thumb screw in the body for an M3x35 screw (`extruder_v2_main_body_m3x35`), the README has a body for either, and the wiki has an M3x30 bolt? the smaller questions about V2 are at the end of the transcript of chapter 01 | the CAD's thumbscrew in the CAD's body, in `ext-tension`. a note on `ext-prep-body` says that there are two bodies |
| 4 | how is the Z idler latch set for folding on a column that has the Z tension stop right under the pivot, as the CAD and guide 2 have it, when the pictures of guide 10, step 1.4 show the arm hanging down where the stop sits and show no stop? | `fold-idler-latch` keeps the guide's instruction, and its tip says what differs |
| 5 | is two the right count for the right Z joint plate: the CAD and the pictures of guide 9, step 2.2 have two M4 nuts and two M4x10 BHCS, the text gives no number, and the left plate has three of each (guide 2, step 2.11)? | two nuts and two screws, in `final-joint-nuts` and `final-joint-screws` |
| 7 | which tension arm belongs to V3.2.2: the CAD draws the arm with ball, spring and plug, which the repository calls the default from batch 3 on, and guide 2 offers the arm for a ball plunger as the updated version? | the arm with ball, spring and plug. the ball plunger is a note on `zcol-latch-plug` |
| 8 | which Z endstop shim is the current one: the CAD's body, with a plate 0.4 mm thick (485 mm³, 4.4 mm deep), or the repository's `Z_Endstop_Shim - 1x - Accent - V1.0`, with a plate 0.8 mm thick (813 mm³, 4.8 mm deep)? they are the same part otherwise, and nothing describes either. open with the owner: `todo.md` | the CAD's body, in `zcol-shim` |
| 9 | is the order the page deduced for the Lip Spool Holder the intended one: the insert, the bearing onto the hub of the lip part, the keystone part, three M3x10 FHCS straight into the print, and then onto the column from above, against the spring of the sliding idler block? its README has no steps. the smaller questions are in the transcript of chapter 02: the fit of the bearing on its hub, whether the FHCS cut their thread in holes 3.0 mm wide, M3x16 or M3x12 for the column screw, and the 0.25 mm by which the CAD draws the holder too low | that order, in `zcol-holder-bearing`, `zcol-holder-join`, `zcol-holder-screws` and `zcol-cap` |
| 10 | is the `M3x16 SHCS` that the CAD lists beside `z_endstop_shim` the screw of the top stopper's place, as its position says, and not a part of the shim? | it fastens the Lip Spool Holder, in `zcol-cap-screw` |
| 11 | is the CAD's part fan enclosure (`olli3D_Fan Housing_REV A v2`, a housing and a duct) the one that guide 9, step 2.11 calls experimental? | the CAD's enclosure. the guide's remark is a note on `final-part-fan` |
| 12 | is the sheet across the inlet of the part fan enclosure's duct a support to remove, which guide 9 does not mention? | the sheet is left out, with a note on `final-fan-enclosure-inserts` |
| 13 | which thumb screw goes in which corner of the folded printer, and which hole is the one the toolhead cable may cover (guide 10, step 1.10)? | the text of `fold-screws` names neither. its tip says what the picture shows: the M6x17 thumbscrew at the left corner, the M6x23 thumb screw at the right |
| 14 | when is the teflon tube taken off, which is gone from the pictures of guide 10, steps 1.10 and 1.11 while no step removes it? | a tip on `fold-screws` says what the pictures show |
| 15 | how is the printer unfolded, for which guide 10 has no steps beyond the tip of step 1.11? | no steps |
| 16 | is the XY belt one belt or two (guide 9, step 2.9)? | one item, "XY belt" |
| 17 | which face of the glass takes the silicone pad, and which corner is it on the printer (guide 9, step 2.14)? | `final-silicone-pad` points to LDO's picture |
| 18 | what is pushed in guide 10, step 1.11, where to, and what is the push for? | `fold-unfold-tip` refers to the arrow in LDO's picture, and its tip describes the arrow |
| 19 | from where is the third screw of guide 10, step 1.6 counted, and which rail is the linear rail of steps 1.4 and 1.6? | the step texts do not count and do not say which rail. the tips describe the pictures: the top of the block just below the third of the screws above it, the latch hanging along the Z column |
| 20 | which way is the glass bed pulled off in guide 10, step 1.2? | "outward" and no more. chapter 09 slides the glass in from the front |
| 21 | which thumbscrew and which pulley does instruction 5 of guide 9, step 2.3 mean? | a check on `final-extruder-motor-screws`, in the guide's terms |
| 22 | in which colour is the Lip Spool Holder printed, when its file names carry no colour? | both parts primary. the Z top stopper it replaces is accent |
| 23 | is the back plate of the touch panel primary, as its file name says, or accent, as the README of that folder says? | primary, by the file name |
| 24 | what does "Flat Top" set apart in the CAD's names of the touch panel parts? | the parts as the CAD has them, under the guide's names |

### answered

| # | question | answer | the page |
|---|---|---|---|
| 2 | is the tab under the Z drive outer housing a printed-in support that the builder removes? | yes: "that tab is support to remove". Erik, 2026-12-24 | `zdrv-prep-housing` tells the builder to break it off. the tab is not drawn |
| 3 | are the Lip Spool Holder and the Z endstop shim part of V3.2.2 as shipped? | the holder: yes, and the page is to show how it goes together. the shim: "an optional part", "for if your z endstop is not touching the side of the z carriage". Erik, 2026-12-24 | the holder in the steps of the Z top stopper. `zcol-shim` is worded as an optional step |
| 6 | is chapter 01's order for Extruder V2 the intended one: the motor screws into the main body before the bottom plate, and the guidler after it, turned open, from the back? the CAD lets the guidler go in before the bottom plate too | the guidler after the bottom plate, from the back: "regarding the guidler, I choose a", of the two orders shown in pictures. Erik, 2026-12-24. the motor screws before the plate were not asked: the CAD leaves no other way | unchanged: `ext-motor-screws` and `ext-guidler-in` |

## the page is not consistent with itself

for the integrator. each item names the transcripts it comes from. items marked "checked" were also looked up in `build/model.json` or measured in `build/assembly.json` (scripts in `build/records/`).

- **which size wins.** where the CAD's solid and the guide's name differ in size, most chapters name the part after the CAD: M3x4x5 heat set insert for the guide's M3x6x5 (01, 08), M2.5x4+5 standoff for M2.5x4+4 (08, 09), 3x5x0.5 washer for 3x6x0.5 (08), M2.5x10 BHCS for M2.5x6 (08), M3x25 BHCS for the motor screws, M3x20 in the guide (01). four names go against the solid: "M3x25 BHCS" for the pivot screw of the extruder, 24 mm long and named M3x24 in the CAD, after the parts list of Extruder V2 (01), and three after the guide: "M3x10x1 washer" for a washer 0.8 mm thick that the CAD names M3x10x0.5 (02, 09), "M3x16 wafer head screw" for a screw 14 mm long under the head (09), "1x5.9x11.3 spring" for a spring drawn 6.0 mm across and 13.0 mm long (01). "M3 thumbscrew" (01) follows neither: the guide has M3x30, the CAD a rod 36.5 mm long
- **one name, two screws.** "M2.5x6 FHCS" is a countersunk screw 7.0 mm long over all in chapter 02 (`M2.5x6 SHCS`) and 6.0 mm long over all in chapter 05 (`M2.5x6 BHCS`). checked: it is also 6.0 mm in chapters 06, 08 and 09 (`M2.5x6 FHCS`)
- **the order of the numbers in insert names.** "M3x4x5 heat set insert" is 4 mm long and 5 mm across. "M2.5x4x3 heat set insert" is 4 mm across and 3 mm long, and "M3x5x6 heat set insert" 5 mm across and 6 mm long (01, 03, 05, 06, 08). each follows the CAD's name
- **thumb screw and thumbscrew.** "M6x23 thumb screw" (02, 09) beside "M6x17 thumbscrew" (09), "M3x12 thumbscrew" (04) and "M3 thumbscrew" (01)
- **linear rail.** the Z rail (02) and the Y rail (08) are both named "Linear rail", the Y rail with a note on the part. the X rail is "X linear rail" (09). checked
- **the remark on the M2.5 screwdriver.** chapters 02 and 06 carry it on their first step with an M2.5 screw only (`zcol-board-screws`, `th-plate-screws`). chapters 05, 08 and 09 carry it on every step that fastens with M2.5 screws. checked: `zcol-retainer-bolts`, `th-fan-screws` and `th-base-screws` have no such note
- **no straight path.** where the CAD leaves no free straight path, chapters 03 and 09 let the part appear in place (`zdrv-cover`, `zdrv-motor`, `final-z-column`, `final-joint-plate`). chapters 01, 02 and 05 move the part through another one and say so in a note (`ext-guidler-in`, the middle screw of `zcol-rail-screws`, `touch-stand`). chapter 02 also shows the ball and the spring of the tension arm on the last part of their way only, along the bore (`zcol-latch-ball`, `zcol-latch-spring`)
- **cables as items.** the toolhead cable (08) and the bed cable (09) are listed as items that are not drawn. the wires of the endstop (01), the cable of the Z motor (03), the wires of the hotend (06) and the wires of the toolhead (09) are named in text or notes only. checked: the cable of the extruder motor is an item of `final-extruder-motor`
- **the two dowel pins.** the pin of the left Z joint plate is no mover: it is there with its plate from `zcol-plate-screws` on (02). the pin of the right plate is a mover of `final-joint-plate` (09). checked
