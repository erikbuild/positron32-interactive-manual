# 09 final assembly: transcript

LDO guide 9, "9 - Positron V3.2 - Final Assembly", read on 2026-12-23:
https://ldomotion.com/guides/9---positron-v32---final-assembly

the guide's own text is not reproduced here. each entry says what the step shows.

a picture "not tied to an instruction" is one the guide step lists without a reference to one of its instructions. most of them show the result of an instruction.

where the text of a step gives no quantity, the entry says where the number comes from: counted in the picture, or counted in the CAD.

the page draws the printer as the CAD has it, deployed: the toolhead points up, and the glass bed hangs above it, facing down. left, right, front and back are the printer's, seen from the front.

## parts to print (2 steps)

### step 1, "Printed Parts"

three pictures, one printed part each, with the quantity to print. the colour is the one in the file names of the Positron repository at `75ac17a`.

| # | part | picture shows | quantity | colour | on the page |
|---|---|---|---|---|---|
| 1 | Part Fan Enclosure | a flat square frame around a round opening, a lip at its back and two round bosses on one side | 1 | the repository has two files: a housing, primary, and a duct, accent | `final-fan-enclosure`, `final-fan-duct` |
| 2 | Bowden Guide | a short upright block with a hole in its top end and a round hole in its side | 1 | accent | `final-bowden-guide` |
| 3 | Toolboard Cover | a long shell, open on one side, with two round holes and a rectangular window in its long face | 1 | accent | `final-toolboard-cover` |

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Parts"

four pictures and one instruction, which the guide ties to the fourth. the other three show the enclosure with two inserts seated, the bowden guide with an insert above the hole in its top end, and that insert seated.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the enclosure, two inserts in front of the two bosses on its side | M2.5x3x4 heat set insert. no quantity in the text, two in the enclosure and one in the bowden guide in the pictures | `final-fan-enclosure-inserts`, `final-bowden-guide-insert` |

## installation (16 steps)

the section opens with one remark: every M2.5 screw is driven with the screwdriver from the kit. the page carries it as a note on the steps that fasten with M2.5 screws.

### step 1, "Install the Z Column"

two pictures. one is not tied to an instruction: the printer from the back right, the Z column standing at the back tip of the base, the thumb screw in.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the same view, the thumb screw behind the column, on a dashed line to the hole at the bottom end of the extrusion | thumbscrew x1. the text gives no size. it is the M6x23 thumb screw that guide 2 uses to line up the rail | `final-z-column`, `final-z-thumb-screw` |

### step 2, "Install Right Z Joint Plate"

four pictures and three instructions. two pictures are not tied to an instruction: the printer square from the right with the column standing, and the plate on the foot of the column from the back right, two screw heads in it.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the printer square from the right. two hex nuts under the bottom end of the extrusion, one below the other | M4 hex nut. no quantity in the text, two in the picture | `final-joint-nuts` |
| 2 | from the back right: the right Z joint plate, an L-shaped plate with two holes, beside its place at the foot of the column, with two screws | M4x10 BHCS. no quantity in the text, two in the picture | `final-joint-plate`, `final-joint-screws` |
| 3 | no picture. the plate is delivered with an M3x5 dowel pin in it | M3x5 dowel pin x1 | a note on `final-joint-plate` |

### step 3, "Install the Motor to the Extruder"

four pictures and five instructions. one picture is not tied to an instruction: three gears seated on the three pins on top of the extruder.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | from the back right: a small bearing on each of the three pins, and three gears above them on dashed lines | MR85ZZ bearing and planetary gear. no quantity in the text, three of each in the picture | `final-planet-bearings`, `final-planet-gears` |
| 2 and 3 | one picture for both, from the front right: above the extruder the planetary cover, a ring with two lugs, and above it the motor. under the extruder two long screws, heads down, on dashed lines up through its two corners | planetary cover x1, motor x1, M3x20 BHCS, two in the picture | `final-gearbox-cover`, `final-extruder-motor`, `final-extruder-motor-screws` |
| 4 | the motor on. a line with the label Motor Cable leaves the motor at the top of its back, swings out to the right and runs down to the base | | a check on `final-extruder-motor` |
| 5 | no picture. the thumbscrew is not to be overtightened, and turning the pulley shows whether it moves smoothly. the text does not say which thumbscrew and which pulley. the extruder has a thumbscrew, and gears but no pulley | | a check on `final-extruder-motor-screws`, in the guide's terms |

### step 4, "Install the Ziptie Holder"

two pictures. one is not tied to an instruction: the printer from the right, the holder seated on the base plate under the extruder, between the foot of the right Z joint plate and the arch of the rear cable panel.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the same view, the holder above its place and a button head screw above the holder, head up | M3x6 BHCS x1 | `final-ziptie-holder`, `final-ziptie-holder-screw` |

### step 5, "Route the Belt"

five pictures and three instructions. two pictures are not tied to an instruction: a photo of the foot of the column from the left, where the belt leaves the Z drive, passes the two idlers of the left joint plate and goes up the column, and a photo of the bed carriage block from above, with the bed cable plugged into its board and tied to a printed clip on the side of the column with one zip tie.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the printer square from the left, already with the V holder, the glass and the toolhead of later steps. a dashed line marks the belt: from the Z drive past the two idlers of the left joint plate, up the column, over the idler at its top, down to the retainer block on the bed carriage block, and from that block down the column to the idlers again | | `final-z-belt` |
| 2 | a photo of the column from the left: the belt along the column and over the idler at its top, both ends in the retainer block. the text asks for a short end below the block, so that it cannot get into the idler | | a check on `final-z-belt` |
| 3 | a photo of a finished printer with a dashed line along the bed cable: up beside the column on the right, in a loop above its top, and down to the board on the bed carriage block, which a label names PCB | zip ties, no quantity in the text, one in the other photo | `final-bed-cable` |

### step 6, "Install the Idlers to the Carriage Block"

two pictures. one is not tied to an instruction: two stacks of two idlers standing on the carriage of the Y rail, on its two back holes.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | above each of the two back holes, on a dashed line, from the bottom up: a washer, an idler, two washers, an idler and a wafer head screw | washers and idlers, without sizes in the text, and M3x16 wafer head screws. per stack three washers, two idlers and one screw in the picture | `final-carriage-idlers`, `final-carriage-idler-screws` |

### step 7, "Prepare X Axis Linear Rail"

three pictures and three instructions. one picture is not tied to an instruction: the rail with its carriage, an idler under one end and a hex standoff on top of that end.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | one end of the rail, exploded: under its last hole a washer, an idler and a wafer head screw, head down. above the hole a hex standoff | M3x12 wafer head screw, idler, washer and M3x6 standoff, one of each | `final-x-rail-idlers`, `final-x-rail-idler-standoffs` |
| 2 | no picture. the remark on greased rails of guide 8, step 18: from batch 2 on the rails come greased, a dry rail is greased first, and a light wipe with a clean cloth tells which it is | | a check on `final-x-rail-idlers` |
| 3 | both ends of the rail done alike | | both steps do both ends |

### step 8, "Install X Linear Rail"

five pictures and two instructions. three pictures are not tied to an instruction: the two standoffs seated on the carriage block in front of the stacks, the X rail lying across on them with a grey L-shaped block in the corner between the two rails, and the rail fastened, without that block.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | two hex standoffs with a threaded stud above the two front holes of the carriage block | H4.75xM3x12+4 standoff. no quantity in the text, two in the picture | `final-x-rail-standoffs` |
| 2 | the X rail on the standoffs, the L-shaped block in the corner between the two rails, against both, and two screws above the two holes of the X rail that lie over the standoffs. the text names the block the squaring jig, which sets the X rail square to the Y rail | M3x8 SHCS. no quantity in the text, two in the picture | `final-x-rail`, `final-x-rail-screws` |

### step 9, "Route the Belt"

eight pictures and three instructions. five pictures are not tied to an instruction. one is a drawing of the base from the front with the whole path dashed: from the two stacks forward along both sides of the Y rail, around the two idlers and the pulley of either motor, and back to the two idlers of the tensioner block. four are photos: the finished toolhead from the left, a washer and a screw head over the belt ends in the recess of the retainer block. the base from above with the belt routed and the retainer block hanging on the belt at the right end of the X rail, not on the carriage. the two stacks with the belt around them. the right end of the X rail with the belt around its idler.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the carriage block with the two stacks and the X rail above them. a dashed line runs around the stacks and along the Y rail to the two idlers of one motor, an arrow at either end | | `final-xy-belt` |
| 2 | the base from the front right. a dashed line in a second colour runs along the X rail, around the idlers at both its ends, to the toolhead belt retainer block, which stands at the carriage of the X rail without the base plate and the hotend. the text says the hotend is left out to show the block, and belongs in its place | | `final-toolhead-belt` |
| 3 | the left end of the retainer block, close up: two belt ends come out under the block and lie in the recess at the M3 insert. a washer and a countersunk screw on a dotted line toward the insert. the text has the belt pulled tight before the two go on | M3x10x1 washer x1, M3x6 FHCS x1 | `final-belt-clamp` |

the text speaks of "the belt" in instructions 1 and 2 and of "the belts" in instruction 3. it does not say how many belts there are. the page lists one item, XY belt.

the guide fastens the belt in the toolhead here, and puts the toolhead on the carriage of the X rail in step 12. the page follows that order: `final-toolhead-belt` and `final-belt-clamp` show the toolhead of chapter 06 on the bench, and `final-toolhead` carries it onto the printer.

### step 10, "Belt Tensioning"

one picture and one instruction, not tied to each other: the printer from the right, the Z column tilted halfway down toward the front, an arc with arrows between its upright and its folded place, and an arrow at the back of the Z joint base block. the complete toolhead of step 13 is on the X rail in this picture.

| instruction | says | page step |
|---|---|---|
| 1 | the column is folded slowly until the screw on the base block shows. a belt that feels a little loose: tighten the screw. a belt that feels tense: loosen it a little | `final-belt-tension` |

### step 11, "Install the Fan into the Enclosure"

one picture and two instructions.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the enclosure with the fan in it: a round shell with spokes that fills the frame, its two ears in two corners | 5015 fan x1 | `final-part-fan` |
| 2 | no picture. for those who printed the experimental fan closure: the case of the fan comes off first, so that the fan fits. the text writes "5010 fan" here | | a note on `final-part-fan` |

### step 12, "Install the Toolhead"

eight pictures and four instructions. four pictures are not tied to an instruction, one result each: the toolhead on the carriage, the enclosure and the cover plate on, the screws over the heatsink in, the bowden guide in.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the toolhead of guide 6, base plate with the retainer block under it and the hotend on it, on the carriage of the X rail. four countersunk screws above four holes of the base plate beside the hotend | M3x6 FHCS. no quantity in the text, four in the picture | `final-toolhead`, `final-toolhead-screws` |
| 2 | the enclosure with the fan on the base plate, in front of the heatsink. above it the cover plate, and three long screws above three of its holes | M2.5x20 FHCS. no quantity in the text, three in the picture | `final-fan-enclosure`, `final-cover-plate`, `final-cover-plate-screws` |
| 3 | the cover plate on. three short screws above the part of it that lies over the heatsink | M2.5x6 FHCS. no quantity in the text, three in the picture, four in the CAD | `final-heatsink-screws` |
| 4 | the bowden guide beside the toolhead on the right, at the height of the gap between the two plates, and one screw above the cover plate | M2.5x6 FHCS x1 | `final-bowden-guide`, `final-bowden-guide-screw` |

### step 13, "Install Toolhead PCB"

eight pictures and four instructions. four pictures are not tied to an instruction: the board on the side of the toolhead with its two standoffs in, a photo of the toolhead before the board goes on, with three wires labelled HEF, PCF and THO and two red wires with ferrules hanging out at its side, a photo with all the wires plugged in, and the cover on.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the toolhead PCB and two brass standoffs to the right of the toolhead, in line with the two inserts in the side of the enclosure. the text warns not to scrape the components on the board with the standoffs | M2.5x4+4 standoff. no quantity in the text, two in the picture | `final-toolhead-pcb`, `final-toolhead-pcb-standoffs` |
| 2 | a wiring diagram: the board seen from the right. at its front end, from the top down, the labels HEF and PCF at two connectors, Ceramic Heater at the screw terminal, and THO at a connector below it | | `final-toolhead-wiring` |
| 3 | a photo of the board on the toolhead: the wires come out from behind it. the text wants all the wires behind the board | | `final-toolhead-wiring` |
| 4 | the toolboard cover beside the board, and two screws on dashed lines through its two round holes to the standoffs | M2.5x6 BHCS. no quantity in the text, two in the picture | `final-toolboard-cover`, `final-toolboard-cover-screws` |

### step 14, "Install the Glass Bed"

five pictures and four instructions. one picture is not tied to an instruction: the glass in its place under the arms of the V holder.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the bed V holder on the bed carriage block, its two arms toward the front, a standoff with a ring under the end of each. the thumbscrew above the corner of the V, on a dashed line | M6x17 thumbscrew x1 | `final-v-holder`, `final-bed-thumbscrew` |
| 2 | a photo of the glass bed lying flat: a black strip with a connector tab along one edge, and a dashed frame around the corner of the glass at one end of that strip, where a small pad sits. the text has a piece of 10 x 8 mm cut off the silicone strip, says what the pad is for, and lets those who do not need it skip this instruction and the macro of instruction 4 | silicone strip | `final-silicone-pad` |
| 3 | the glass bed in front of the printer, flat, at the height of the two retainer rings, its black strip toward the column | | `final-glass-bed` |
| 4 | a photo, close up: the nozzle under a corner of the glass, touching the pad. the text connects the touch panel, powers the printer on and runs the Nozzle Dock macro, which sends the toolhead to its far upper left place and brings the bed down to the nozzle. the nozzle is to meet the middle of the pad, and the pad is moved if it does not | | `final-nozzle-dock` |

the photo of instruction 2 does not tell which face of the glass carries the pad, nor which corner it is on the printer. the page points to the picture.

### step 15, "Assembly Complete"

one picture and three instructions. the picture is a photo of the finished printer, the touch panel standing on the table beside it.

| instruction | says | page step |
|---|---|---|
| 1 | the assembly is complete | `final-complete` |
| 2 | a zip tie may hold the teflon tube and the toolhead cable together | `final-teflon-tube` |
| 3 | the teflon tube is pushed into the extruder hard, and has to be inserted into the heatbreak | `final-teflon-tube`, in the guide's terms. in the CAD the heatbreak is a part of the hotend |

### step 16, "Tips"

no picture. two tips, which the page carries as notes on `final-complete`.

| tip | says |
|---|---|
| 1 | filament with a blob on its end does not come back out of the extruder. the bowden tube is taken off and the end cut |
| 2 | printed objects cool down before they are pulled off the glass bed |

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| the printer stands deployed, the toolhead pointing up and the glass above it | the same | drawn as in the CAD |
| `olli3D_Fan Housing_REV A v2:1` holds three solids: a housing without a name (`=>[0:1:1:434]`, 15,084 mm³) and two named `olli3D Part Cooling Fan Nozzle_FDM_ver 04.6`. the larger of those (901 mm³) is a duct at the back of the housing, toward the nozzle. the repository has `Part_Fan_Enclosure … Olli3D - Housing` (15,442 mm³, and an Alt housing of 15,607 mm³) and `Part_Fan_Enclosure … Olli3D - Duct` (968 mm³): near the CAD's bodies, not equal to them | "Part Fan Enclosure x1", one picture, one colour | two parts: `final-fan-enclosure`, primary, and `final-fan-duct`, accent, with the housing as its parent. a note on `final-fan-enclosure-inserts` |
| the smaller solid of that name (91 mm³) is a sheet across the upper part of the duct's inlet, 19.4 x 6.9 mm, its face 0.4 mm thin, with a rim 1.5 mm wide at the top and the sides. it stands between the outlet of the fan and the duct | the picture of the printed enclosure shows the inlet open: the vanes inside the duct are in view | left out, as a support printed with the part. a note on `final-fan-enclosure-inserts`. the guide does not mention it |
| `Bowden Guide [3DP]` (792 mm³, the repository's file 793 mm³) and `Toolboard Cover [3DP]` (5,480 mm³, the file 5,443 mm³) | the same parts | accent, as the file names say |
| three `Heatset Insert, Brass, M2.5x4x3` that chapter 06 left: two in the right side of the housing, their axes along x (y -265.0 and -246.8, z 183.0), one in the top of the bowden guide | "M2.5x3x4 heatset inserts" in the enclosure and the guide | named M2.5x4x3 heat set insert, with the note on the size. an insert belongs to the part whose box holds its centre |
| the dowel pin of the left Z joint plate (chapter 02) reaches 1.7 mm into a slot in the left face of `Z Joint Base Block [CNC]`. the slot is 2 mm deep. it starts 1.2 mm behind the front face of the block's foot, runs back along the foot and then up the upright to z 152.5, and is closed at both ends. the right face has the same slot | the column is installed on the base block | see the next two rows |
| the linear rail of the column stands in a channel in the back of the base block's upright (x -193.7 to -175.7), with walls on both sides. the Z drive stands 1.7 mm to the left of the foot of the left joint plate | step 1 shows the column in place and the thumb screw on its way | the column cannot move sideways into its place, and a pin in a closed slot cannot come from behind or above. `final-z-column` lets the column appear in place, with a note |
| `M6x23 Thumb Screw [CNC]:1`: its axis runs from back to front (y), the knob behind the extrusion. the thread is 23 mm long: through the extrusion and the rail, and 5.8 mm into the upright of the base block | "the thumbscrew" | named M6x23 thumb screw, as in chapter 02. it comes from behind. parent `zcol-extrusion` |
| right of the middle of the extrusion: two `M4 Nut` in the slot (z 133.3 and 151.3) and two `M4x10 BHCS` | M4 hex nuts and M4x10 BHCS, two of each in the pictures | two and two. the hardware right of the middle of the extrusion is the right plate's, the rest is chapter 02's |
| the back tip of the base plate is narrower than the extrusion: the bottom end of the slot on the right side of the extrusion is open from below. one corner of the nut's box lies 0.45 mm inside the outline of the plate | the nuts are shown under the bottom end of the extrusion | the nuts slide up into the slot from below the base plate |
| `Z Joint Right Plate [CNC]`: 4 mm thick, L-shaped, its foot forward to y -126.6, its top at z 158.3, the underside of the extruder main body. its dowel pin (`M3*5 Threaded Dowel GB878 v1 (1)`) reaches 1.8 mm into the slot of the base block, so the plate has to arrive from the right. the head of the lower M4x10 BHCS of the extruder (chapter 02) reaches down to z 157.2, 1.1 mm below the top edge of the plate, 0.9 mm to the right of it | the plate is shown to the right of its place | no straight path is free: `final-joint-plate` lets the plate appear in place, with a note. the dowel pin is a mover of the same step, as the plate comes with it |
| `Planetary_Gear:1` to `:3` hold two solids each: a gear (393 mm³) and a bearing 8 mm across (70 mm³). `Planetary_Gearbox_Cover` is 3,185 mm³. these are the solids of the Z drive's gears, MR85ZZ bearings and cover | MR85ZZ bearings, planetary gears, "planetary cover" | three bearings, three gears, and the cover under the name chapter 03 uses, Planetary gearbox cover. parent of bearings and gears: the extruder shaft |
| `LDO-36STH20-1004AHG` is two solids, the motor and its pinion | the motor | one part, Extruder motor |
| two `M3x25 BHCS`, 25 mm under the head, heads down at z 178.9 inside the extruder main body, above the bottom plate, whose holes are narrower than the heads. their tips stand in the two lugs of the motor | "M3x20 BHCS" from below, for the first extruder | parts of chapter 01, `ext-motor-screw-1` and `ext-motor-screw-2`: they have to go in before the bottom plate (see the transcript of chapter 01). `final-extruder-motor-screws` tightens them. it has no movers and shows the extruder alone, from below, where the heads are seen through the two open holes of the bottom plate. its text names a 2 mm hex key: the socket of the CAD's screws is 2.0 mm wide, the holes are 3.6 mm. 40 mm below the bottom plate lies the base plate of the printer, with nothing in between |
| the ends of these two screws stand above the motor plate, through the ears of the cover and the lugs of the motor | the cover and the motor come first, then the screws | `final-gearbox-cover` and `final-extruder-motor` put the cover and the motor over the screws, straight down. loose, the screws can drop until they end 2.1 mm below the top of the cover: they do not keep the motor off it |
| the planetary gearbox cover leaves 7.3 mm in front of the head of the extruder's upper M4x10 BHCS (chapter 02), and the motor sits on the cover | the extruder goes onto the column in guide 2, the motor onto the extruder here | the guide's order, which Extruder V2 needs too: with the cover on, that screw cannot be driven |
| `Ziptie Anchor` stands on the base plate to the right of the right joint plate's foot (x -162.8 to -148.2), behind the rear cable panel and under the extruder. `Base Plate:1/M3x6 BHCS (10)` has its head on top, inside the anchor, and ends in the base plate | "ziptie holder", one M3x6 BHCS, which the picture shows above the holder | named Ziptie holder. the holder and the screw come from above. the holder rises 22 mm at most: the extruder is 23 mm above it |
| no belt | steps 5, 9 and 10 route and tension belts | `final-z-belt`, `final-xy-belt`, `final-toolhead-belt` and `final-belt-tension` have no movers and point at the parts the belts run over |
| no bed cable, no bed cable guide (see the transcript of chapter 02) | the bed cable is plugged in and tied to the bed cable guide | `final-bed-cable` has no movers and points at the bed breakout PCB |
| `Bearing Stack - Left:1` and `- Right:1`, 8 solids each, on the two back holes of the Y rail's carriage (y -218.9). from the bottom up: `Washer 5*3*0.5`, an idler, two washers, an idler | washers and idlers, in the order of the picture | as both show. the washer carries the name of chapter 08, 3x5x0.5 washer, and the idler is the 3mm idler of chapter 08: a wheel `Idler 9*17*5mm [CNC]` with a `603-ZZ` bearing |
| `M3 Wafer Head`: 14 mm under the head, 15 mm over all. it ends 2.5 mm deep in the carriage | M3x16 wafer head screws | named as in the guide, with a note on `final-carriage-idler-screws` |
| `MGN9C-227:1` is six solids: the rail, 227 mm long, along x at y -233.9, and five solids of its carriage, which stands left of the middle (x -228.1 to -199.2) | "X axis linear rail" | one part, X linear rail, kind rail |
| `Toolhead Idler - Left:1` and `- Right:1`, 5 solids each: the idler hangs under the end of the rail, a washer between it and the rail. `M3x12 SHCS` has a flat head 6.1 mm across, under the idler. `M3x4.7x6 Standoff, Steel` stands 3.5 mm deep in the counterbore of the rail's last hole | M3x12 wafer head, idler, washer, "M3x6 standoff" | drawn as in the CAD. the screw is named as in the guide. the standoff is the solid of chapter 08's M3x6 hex female standoff and carries that name |
| `M3x4.7x12 Standoff, Steel` x2: a hex body 12 mm long on a stud of 4 mm, in the two front holes of the Y rail's carriage (y -233.9) | H4.75xM3x12+4 standoffs | named as in the guide |
| two of the six `XY Axis Assembly:1/M3x8 SHCS` stand over these standoffs, through the X rail | M3x8 SHCS, two in the picture | the two in the footprint of the standoffs. chapter 08 has the other four |
| no squaring jig | the X rail is squared with the squaring jig | an item of `final-x-rail`, marked as not drawn. the repository has it as a printed tool, `XY_Rail_Squaring_Jig`, colour "Any" |
| five `Toolhead Assembly:1/M3x6 FHCS`. one lies along x at the M3 insert in the left end of the belt retainer block, with `M3x10x0.5 Washer` (10 mm across, 0.8 mm thick) 2 mm off the insert. four stand in the base plate over the carriage of the X rail | an M3x10x1 washer and an M3x6 FHCS on the belts. M3x6 FHCS for the base plate, four in the picture | the one within 1 mm of the insert's box is the belt's, the four in the footprint of the carriage are the base plate's. the washer is named as in the guide and in chapter 02, with a note |
| the toolhead of chapter 06 is not on the carriage when the belt is fastened in it | step 9 fastens the belt, step 12 installs the toolhead | `final-toolhead-belt` and `final-belt-clamp` are bench steps on the toolhead. `final-toolhead-belt` hides the hotend, as LDO's picture does |
| `M3x25 SHCS` of chapter 08 joins the base block to the tensioner block. its head sits in the upright of the base block, at the floor of the channel, 0.6 mm in front of the column's rail | the column is folded until the screw on the base block shows | `final-belt-tension` points at the screw and the tensioner block, with a note that the page does not fold the column |
| `5015 Blower Fan v5.step:1` is two solids: an impeller, and a shell over it with two ears, open at the bottom. the floor of the enclosure lies under the impeller | "5015 fan". the remark on the experimental enclosure has the fan's case removed | one part, 5015 fan. a note on `final-part-fan` says what the CAD draws. whether the CAD's enclosure is the one the guide calls experimental is not known |
| the toolhead comes down on the X rail: the belt retainer block in front of the rail, the hotend's fan behind it, the base plate on the carriage | the toolhead base plate is placed on the carriage | `final-toolhead` carries both roots of the toolhead down from above |
| `Toolhead Top Plate [CNC]` | "toolhead cover plate". `Toolhead Bottom Plate` is the guide's base plate | named Toolhead cover plate |
| three `M2.5x20 FHCS`, heads in the cover plate, through the enclosure, ends in the base plate | M2.5x20 FHCS, three in the picture | as both show |
| of the nine `M2.5x6 FHCS`, five have their heads in the cover plate: four over the corners of the heatsink, one over the bowden guide | M2.5x6 FHCS into the heatsink, three in the picture. one into the bowden guide | four in `final-heatsink-screws`, with a note. the screws above the middle of the heatsink are the cover plate's, and each belongs to the part in whose footprint it stands |
| `Bowden Guide [3DP]` stands between the plates at the right of the heatsink (x -162.7 to -153.7), 0.5 mm above the base plate, its insert up | the bowden guide is positioned between the plates | it slides in from the right |
| `PV3 Toolhead PCB V1.4_20230511` is 652 bodies: the board, 1.6 mm thick, on the right of the enclosure, and 651 components | the toolhead PCB | one part, kind electronics |
| `M2.5x4+5 Standoff, Brass` x2: a hex body 4 mm long on a thread of 5 mm, through the board into the inserts of the enclosure | "M2.5x4+4 standoffs" | named M2.5x4+5 standoff, as in chapter 08, with a note |
| of the six `M2.5x6  BHCS` (two spaces in the name), two lie along x on the axes of the two standoffs, heads to the right, in the toolboard cover | M2.5x6 BHCS for the cover, two in the picture | the two on the axes of the standoffs |
| no wires | wiring diagram and photos | `final-toolhead-wiring` has no movers and points at the board. its note names the four connections of the diagram |
| the V holder of chapter 04 lies on the bed carriage block, 1.4 mm lower than the block's top: the ridges of the two mesh. `Thumbscrew M6x17 [CNC]`: knob on top, thread down into the block | the V holder goes on the bed carriage block, M6x17 thumbscrew | the V holder comes down from above, and the thumbscrew after it |
| `Glass Bed:1` is 41 bodies: the glass, 200 x 200 x 3 mm, two contact strips, a circuit board with 36 components along its back edge, on the top face, and the thermistor. the glass lies in the slots of the two retainer rings, which stand left and right of it at y -268.5, and the tab of its board reaches to the bed breakout PCB | the glass is inserted through the slots of the rings and its pins connect to the bed breakout PCB | one part, kind glass. it slides in from the front, 230 mm along y, the strip first and on top |
| no silicone pad | a piece of silicone strip on the glass | an item of `final-silicone-pad`, marked as not drawn |
| `Touchscreen Assembly:1` stands on its cover stand to the right of the printer (x -7 to 85), `Spool Holders:1` lie to its left (x -483 to -355) | step 14 connects the touch panel. the photo of step 15 shows it beside the printer. no step of guide 9 names the spool holders | `final-complete` sets the touch panel and the two spool holders down in the CAD's places, and its text says that these are the CAD's |
| no teflon tube, no toolhead cable, no zip tie | step 15 | items of `final-teflon-tube`, marked as not drawn. the toolhead cable is an item of chapter 08 |

## not drawn

- `olli3D_Fan Housing_REV A v2:1/olli3D Part Cooling Fan Nozzle_FDM_ver 04.6 v1:1`, the smaller of the two solids of that name: left out, a sheet across the inlet of the duct (see "CAD vs guide"). of the two the one that encloses less is left out
- Z belt: not in the CAD. it is the 6mm belt of chapter 03, which lists it as an item. `final-z-belt` does not list it a second time
- bed cable and bed cable guide: not in the CAD
- zip tie: not in the CAD. one on `final-bed-cable`, counted in LDO's photo, one on `final-teflon-tube`
- motor cable of the extruder motor: not in the CAD
- XY belt: not in the CAD. `final-xy-belt` lists it as an item, once
- squaring jig: a printed tool, not in the CAD
- the wires of the toolhead (hotend fan, part fan, thermistor, heater): not in the CAD
- silicone strip: not in the CAD
- teflon tube: not in the CAD
- the fold of the Z column in step 10: the page does not move the column
- a fourth screw is drawn where LDO's picture of step 12 has three M2.5x6 FHCS over the heatsink: the CAD has four

## after step 16

every one of the 5,070 CAD instances is in a part or left out. the chapter takes 777: 776 in its 72 parts, and the sheet in the duct, which it leaves out.

| CAD group | instances of this chapter |
|---|---|
| `Z-Axis Assembly:1` | 7: thumb screw, right joint plate, its dowel pin, two nuts, two screws |
| `Extruder BETA v1.1:1` | 9: motor (2), three gears, three bearings, cover |
| `Base Unit Assembly:1` | 2: ziptie anchor and its screw |
| `Motion Assembly:1` | 36: two bearing stacks (16), two toolhead idlers (10), X rail (6), two standoffs, two M3x8 SHCS |
| `Toolhead Assembly:1` | 681: board (652), fan (2), enclosure (3, one left out), cover plate, toolboard cover, bowden guide, 2 standoffs, 3 M2.5x20 FHCS, 5 M3x6 FHCS, washer, 3 inserts, 2 M2.5x6 BHCS, 5 M2.5x6 FHCS |
| `Bed Assembly:1` | 42: glass bed (41), M6x17 thumbscrew |

every part that was built on a bench is on the printer after `final-complete`:

| built in | sub-assembly | roots | carried on by |
|---|---|---|---|
| chapters 01 and 02 | Z column with the extruder | `zcol-extrusion`, `zcol-carriage`, `zcol-retainer`, `zcol-arm`, `zcol-slider`, `zcol-cap`, `zcol-left-plate`, `ext-main-body`, `ext-motor-plate`, `ext-guidler` | `final-z-column` |
| step 7 | X linear rail with its two idlers | `final-x-rail` | `final-x-rail` |
| chapter 06 | toolhead | `th-block`, `th-hotend` | `final-toolhead` |
| section 1 and step 11 | part fan enclosure with the fan | `final-fan-enclosure` | `final-fan-enclosure` |
| section 1 | bowden guide | `final-bowden-guide` | `final-bowden-guide` |
| chapter 04 | bed V holder | `vh-holder`, `vh-standoff-1`, `vh-standoff-2` | `final-v-holder` |
| step 14 | glass bed | `final-glass-bed` | `final-glass-bed` |
| chapter 05 | touch panel | `touch-enclosure`, `touch-board`, `touch-back-plate` | `final-complete` |
| chapter 07 | spool holders | `spool-b-1`, `spool-b-2` | `final-complete` |

what the folding chapter points at:

| part | id | parent |
|---|---|---|
| glass bed | `final-glass-bed` | none |
| M6x17 thumbscrew of the bed V holder | `final-bed-thumbscrew` | `vh-holder` |
| M6x23 thumb screw of the Z column | `final-z-thumb-screw` | `zcol-extrusion` |
| right Z joint plate | `final-joint-plate` | `zcol-extrusion` |
| X linear rail with its carriage | `final-x-rail` | none |
| toolhead PCB | `final-toolhead-pcb` | `final-fan-enclosure` |
| toolboard cover | `final-toolboard-cover` | `final-toolhead-pcb` |
| toolhead cover plate | `final-cover-plate` | `final-fan-enclosure` |
| extruder motor | `final-extruder-motor` | `ext-motor-plate` |
