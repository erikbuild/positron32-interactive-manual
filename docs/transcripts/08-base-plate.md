# 08 base plate: transcript

LDO guide 8, "8 - Positron V3.2 - Base Plate", read on 2026-12-23:
https://ldomotion.com/guides/8---positron-v32---base-plate

the guide's own text is not reproduced here. each entry says what the step shows.

a picture "not tied to an instruction" is one the guide step lists without a reference to one of its instructions. most of them show the result of an instruction.

where the text of a step gives no quantity, the entry says where the number comes from: counted in the picture, or counted in the CAD.

## parts to print (1 step)

### step 1, "Printed Parts"

18 pictures, one printed part each, with the quantity to print. the pictures are not described here. the colour is the one in the file names of the Positron repository at `75ac17a` ("Any" counts as primary).

| # | part | quantity | colour | on the page |
|---|---|---|---|---|
| 1 | AB Pulley Alignment Tool | 1 | any | not in the CAD. an item of `base-pulleys` |
| 2 | Switch PCB Mount | 1 | any | `base-switch-mount` |
| 3 | Light Bar Bracket Front | 1 | any | `base-light-bracket-front` |
| 4 | Light Bar Bracket Rear | 1 | any | `base-light-bracket-rear` |
| 5 | Side Panel Back Left | 1 | primary | `base-panel-back-left` |
| 6 | Side Panel Back Right | 1 | primary | `base-panel-back-right` |
| 7 | Side Panel Front Left | 1 | primary | `base-panel-front-left` |
| 8 | Side Panel Front Right | 1 | primary | `base-panel-front-right` |
| 9 | Fish Bone Grill Large, or Slanted Grill Large | 2 | accent | `base-grill-large-left`, `base-grill-large-right` |
| 10 | Fish Bone Grill Small, or Slanted Grill Small | 2 | accent | `base-grill-small-left`, `base-grill-small-right` |
| 11 | Front Bumper | 1 | accent | `base-bumper` |
| 12 | Rear Cable Panel | 1 | primary | `base-cable-panel` |
| 13 | Mid Panel Right | 1 | accent | `base-mid-panel-right` |
| 14 | Mid Panel Left | 1 | accent | `base-mid-panel-left` |
| 15 | LED Cluster Retainer | 1 | any | `base-led-retainer` |
| 16 | Panel Cornerstone Left | 1 | accent | `base-cornerstone-left` |
| 17 | Panel Cornerstone Right | 1 | accent | `base-cornerstone-right` |
| 18 | Rear Idler Tensioner Block | 1 | primary | `base-tensioner` |

a list of parts, not a step of the page.

## installation (28 steps)

the section opens with one remark: every M2.5 screw is driven with the screwdriver from the kit. the page carries it as a note on the steps that fasten with M2.5 screws.

the guide turns the base plate over for every screw that goes in from below. the page leaves the printer standing as the CAD draws it and looks at it from below in those steps (`base-rail-standoff-screws`, `base-motor-standoff-screws`, `base-z-drive-screws`, `base-side-panel-screws-left`, `base-side-panel-screws-right`, `base-z-joint-block-screws`, `base-feet`, `base-foot-screws`), each with a note that says so. `base-bumper-screws` looks from below too: there the guide's picture leaves the plate standing and shows the screws under it.

### step 1, "Install Standoffs"

five pictures. three are not tied to an instruction: the plate from below with the four screw heads seated, the plate from its top face with a hex standoff at each of the four screws, and the same with the standoffs screwed down. the top face has a shallow rectangular groove on one side.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the base plate standing on edge, seen from below: a flat plate with the outline of a broad arrow, cut in at both sides. four screws stand in front of four holes on its centre line | M3x8 BHCS and M3x8x7x10 standoff. no quantity in the text, four of each in the pictures | `base-plate`, `base-rail-standoff-screws`, `base-rail-standoffs` |
| 2 | the plate lying flat, seen from the front right: the four hex standoffs in a row, and four small brass standoffs at the corners of a rectangle beside the row, one of them still above its hole | M2.5x4+4 standoff. no quantity in the text, four in the picture | `base-board-standoffs` |

### step 2, "Install the Switch PCB Mount"

seven pictures. three are not tied to an instruction: the mount with its inserts pressed in, the mount seated in the groove with its two screws in, and the plate from below with four screw heads seated.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the switch PCB mount: a flat plate with four raised bosses, two screw holes at one end and a cut corner at the other. an insert hovers above each boss | M2.5x3x4 heat set insert. no quantity in the text, four in the picture | `base-switch-mount-inserts` |
| 2 | the base plate from the front right, the mount above the groove, a screw above each of the two holes at the mount's end toward the middle of the plate | M3x6 BHCS. no quantity in the text, two in the picture | `base-switch-mount`, `base-switch-mount-screws` |
| 3 | the same picture. the text says what the groove is for: room for a power supply inside the printer, a later upgrade. the mount fills it | | a note on `base-switch-mount` |
| 4 | two long blocks standing on the plate, one on either side of the row of hex standoffs, from beside the second standoff toward the front | motor plate standoff x2, counted in the picture | `base-motor-standoffs` |
| 5 | the plate from below, four screws in front of four holes around the centre line | M3x8 BHCS. no quantity in the text, four in the picture | `base-motor-standoff-screws` |

### step 3, "Prepare the Motors"

seven pictures. one is not tied to an instruction: a motor with its plate screwed on.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | exploded: a flat motor, shaft up. above it the motor plate, a square with a large round hole and a tongue reaching out from one corner. four screws above the plate | M3x6 BHCS. no quantity in the text, four in the picture | `base-motor-plates`, `base-motor-plate-screws` |
| 2 | a photo of both motors with their plates, from above, the tongues toward the viewer. the two are mirror images, the tongues on the sides where the motors face each other. the cable leaves each motor on the side its tongue points to, beside the tongue. the text names the left one motor A and the right one motor B | | `base-motor-plates` |
| 3 | a pulley on the shaft, its teeth up and its hub toward the motor. a printed wedge lies on the motor plate with its tip under the pulley | 5x3mm pulley, AB pulley alignment tool | `base-pulleys` |
| 4 | a set screw on a dashed line toward the hole in the hub of the pulley, the tool still in place. the text puts it on the flat of the shaft | M3x3 set screw, one per pulley | `base-pulleys` |
| 5 | two hex standoffs with a threaded stud, above two holes in the tongue of the plate | H4.75xM3x5+6 hex standoff. no quantity in the text, two per motor in the pictures | `base-idler-standoffs` |
| 6 | both motors finished, side by side, mirror images: on each a standoff at the tip of the tongue and one at its root | | every bench step of this guide step prepares both motors |

### step 4, "Install AB Motors"

three pictures. one is not tied to an instruction: motor A seated, its plate on the left motor plate standoff, the motor hanging in the cutout of the base plate.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | motor A above its place, two screws above the two holes at the inner edge of its plate | M3x8 BHCS. no quantity in the text, two per motor in the picture | `base-motors`, `base-motor-screws` |
| 2 | both motors seated, A on the left and B on the right, the tongues of the plates toward the front | | `base-motors` |

### step 5, "Install the Mainboard"

three pictures. one is not tied to an instruction: the mainboard seated.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a photo of the underside of the mainboard with three square blue pads on it: two side by side along one edge, the third near the next corner | thermal silicone pad. no quantity in the text, three in the photo | `base-thermal-pads` |
| 2 | the mainboard above the four brass standoffs, a screw above each of its four holes | M2.5x4 SHCS. no quantity in the text, four in the picture | `base-mainboard`, `base-mainboard-screws` |

### step 6, "Install the Switch PCB"

two pictures. one is not tied to an instruction: the switch PCB seated on the four bosses.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a small board with a white connector and a two-pole screw terminal, above the switch PCB mount. a screw above each of its four corners | M2.5x4 SHCS. no quantity in the text, four in the picture | `base-switch-pcb`, `base-switch-pcb-screws` |

### step 7, "Install Z Drive to the Base Plate"

four pictures and three instructions. two pictures are not tied to an instruction: the drive seated at the back of the plate, left of the row of standoffs, and the plate from below with four screw heads around the drive.

the guide lists the screws (instruction 2) before it sets the drive on the plate (instruction 3). the page sets the drive on the plate first.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | no picture. a check on the belt in the drive: its teeth face the pulley | | a note on `base-z-drive` |
| 2 | the plate from below, the motors and the drive on it. four screws stand in front of four holes marked with rings: three in a line along the drive, the fourth to the side of them | M3x8 BHCS. no quantity in the text, four in the picture | `base-z-drive-screws` |
| 3 | the drive above its place at the back of the plate, on its way down | | `base-z-drive` |

### step 8, "Base Plate Wiring"

one picture and three instructions. the picture is a wiring diagram: the plate from the top with the Z drive, the mainboard, the switch PCB and both motors, and coloured lines from labels to connectors. the labels are E Motor, Bed Cable, Z Stop, Toolhead Cable, Power Inlet, Power Switch, Left 2510 Fan, Right 2510 Fan, A Motor, B Motor and Front LED PCB. the power inlet goes to the screw terminal of the switch PCB and the power switch to its white connector. three lines have no label: one from the Z drive to the mainboard, and two from the switch PCB to the mainboard.

| instruction | says | page step |
|---|---|---|
| 1 | every wire is connected now, but for three cables: toolhead, power inlet and power switch. later the light strips, the side panels and the top covers are in the way | `base-wiring` |
| 2 | the toolhead cable and the toolhead PCB are plugged together now, and the PCB is installed in a later step. the text refers to a picture, and the diagram of this step does not show it. the photo of step 13 shows the toolhead cable with a board on its end | `base-wiring` |
| 3 | the jumper that sits over the Z_Endstop pin of the mainboard moves to the left, onto ZSTOP and SIG. the text refers to the Positron wiki, without a link | `base-wiring`, with a link to the wiki page |

the wiki page with this jumper is [Z-Endstop Upgrade](https://wiki.positron3d.com/en/Printers/Positron/Mods/Z-Endstop), read on 2026-12-23. the wiki's own page for the base plate (`Assembly/08Baseplate`) is empty.

the diagram shows the two fans and the front LED PCB, which the guide prepares in steps 9 and 12. the page says so in a note.

### step 9, "Prepare the Front Bumper"

four pictures. two are not tied to an instruction: the inserts pressed in, and the PCB screwed on.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the front bumper with its bottom face toward the viewer, an insert in front of each of the two holes in that face | M3x6x5 heat set insert. no quantity in the text, two in the picture | `base-bumper-inserts` |
| 2 | the bumper from behind, the front LED PCB and a screw in a row. the PCB is a small board with two arms, a block on each, and a hole in the middle. it goes into the recess in the back of the bumper, arms up | M2.5x6 BHCS x1 | `base-bumper-led`, `base-bumper-led-screw` |

### step 10, "Position Light Bar Brackets"

four pictures. one is not tied to an instruction: the rear bracket with its two inserts pressed in.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the rear light bar bracket: a flat bar with a raised strip along its middle, two large round holes in the strip and a tab at one end. two inserts in front of the two small holes beside the large hole at the end with the tab | M2.5x3x4 heat set insert. no quantity in the text, two in the picture | `base-light-bracket-inserts` |
| 2 | the base plate from above. the two brackets lie along its centre line, over the hex standoffs: the front one between the two motors, the rear one between the Z drive and the mainboard. the standoffs show in the large holes | | `base-light-brackets` |
| 3 | the same from a flatter angle. the text asks for the standoffs to be level with the middle of the brackets, and for no wire under a bracket | | two checks on `base-light-brackets` |

### step 11, "Install Light Guide Strip"

two pictures and two instructions. one picture is not tied to an instruction: two clear strips lie on the shoulders of the brackets, one on either side of the row of standoffs, from the back end of the rear bracket to the front of the plate, with a screw at the back end of each.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a clear strip beside the plate, on its way to the brackets, a screw at its back end | light guide strip and M2.5x6 BHCS. no quantity in the text, two of each in the pictures | `base-light-guides` |
| 2 | no picture. the clear film comes off, and that side faces outward. the white film elsewhere on the strip stays | | `base-light-guides` |

### step 12, "Prepare Side Panels"

seven pictures. two are not tied to an instruction: the left panels with five inserts in front of the five holes of one face, and the right panels with five inserts in front of the five holes of their other face. the pictures show the back panel and the front panel of a side together, as an L.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the left side panels from the other face, five inserts in front of five holes: one at the far end of the back panel, two at the corner where the panels meet, two toward the front end of the front panel | M2.5x3x4 heat set insert. no quantity in the text, five on each face in the pictures | `base-panel-inserts-left` |
| 2 | the right side panels, five inserts in front of five holes of one face, at the matching places. the corner of the right panels has a hexagonal pocket | M2.5x3x4 heat set insert, five on each face in the pictures | `base-panel-inserts-right` |
| 3 | the left panels with their inserts in. a large and a small grill stand in front of the two windows of the front panel, on its inside. the text asks for a little glue | fish bone grill large and small, one of each per side | `base-grills` |
| 4 | the same picture. two styles of grill exist, fish bone and slanted, and either may be used | | a note on `base-grills` |
| 5 | the left panels with the grills in and a fan standing against the inside of the front panel, between the two windows. the text asks that the grills match the way the fans blow, to let air in | | a check on `base-grills` |
| 6 | the same picture. a frame marks the place where the cable leaves the fan. the fan with the 180 mm wire goes on the front left panel | 2510 fan, M2.5x14 BHCS. no quantity in the text, two per fan in the CAD | `base-fans`, `base-fan-screws` |
| 7 | the right panels with grills and fan, the cable's place marked in the same way. the fan with the 40 mm wire goes on the front right panel | 2510 fan, M2.5x14 BHCS | `base-fans`, `base-fan-screws` |

### step 13, "Install the Power Switch"

five pictures. two are not tied to an instruction: the left panels with one round part seated in the round hole nearer the corner where the panels meet, and with both round holes filled.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the left panels with grills and fan. a round threaded part hovers outside the back left panel and its nut inside | power switch | `base-power-switch` |
| 2 | the first part seated in the hole nearer the corner. a second round part hovers outside the other hole, its nut inside | power inlet | `base-power-switch` |
| 3 | a photo of a wired base plate from above. the two round parts hang on their cables, which end at the switch PCB. the photo also shows the two fans, both motors, the Z drive, a round motor on its cable and two long cables with a board at the end of each | | `base-power-cables` |

### step 14, "Install the Heatset Inserts"

two pictures. one is not tied to an instruction: the two mid panels, long narrow plates that widen to a triangle with three large round holes at one end, an insert above one hole of each. on one panel the hole is in a small ear beside the narrow arm, on the other it is on the narrow arm itself.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the two inserts pressed in | M2.5x3x4 heat set insert. no quantity in the text, one per panel in the pictures | `base-mid-panel-inserts` |

### step 15, "Install the Left Side & Mid Panel"

six pictures. three are not tied to an instruction: the left panels seated along the two left edges of the plate, the plate from below with five screw heads seated along those edges, and the left mid panel seated: its wide end over motor A, the pulley in the largest of its three round holes and a hex standoff in each of the other two, its narrow arm along the left of the row of standoffs as far as the Z drive.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the plate square from above, its front tip toward the bottom of the picture. the two left side panels, joined as an L, with the fan and the two round parts of step 13 on them, lie beside the plate on its left | | `base-side-panels-left` |
| 2 | the plate from below. five screws on dashed lines toward five holes along its two left edges: one at the back end of the back panel, two at the left corner, two toward the front tip. the text sends them in from the back of the plate, its underside | M2.5x10 BHCS. no quantity in the text, five in the picture | `base-side-panel-screws-left` |
| 3 | the plate from above, the left mid panel beside it on the right, turned the way it will lie. a screw with the marker 1 beside the hole in its wide end, a screw with the marker 2 beside the back end of its narrow arm. the text gives an M3x6 FHCS for 1, the front hole, and an M2.5x6 FHCS for 2, the back hole | M3x6 FHCS x1, M2.5x6 FHCS x1 | `base-mid-panel-left`, `base-mid-panel-screws-left` |

### step 16, "Install Left Upper Top Cover"

four pictures and two instructions. three pictures are not tied to an instruction: the cover seated, a grey triangular plate over the left quarter of the printer, with markers at three of its holes (2 near the back end of the back side panel, 1 near the Z drive, 2 beside the pulley of motor A); the cover beside the plate on its way in; and the cornerstone seated on the left corner.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | no picture of its own. the markers of the first picture belong to it: M2.5x10 BHCS in the holes marked 2, near the side panels, and an M2.5x6 BHCS in the hole marked 1, near the Z drive | M2.5x10 BHCS x2 and M2.5x6 BHCS x1, counted from the markers | `base-top-cover-left`, `base-top-cover-screws-left` |
| 2 | the printer from the front at a low angle, the cover seated. at the left corner the cover shows a round hole and two small holes. the text puts the left panel cornerstone on the cover and fastens it | M2.5x10 BHCS. no quantity in the text, two in the CAD | `base-cornerstone-left`, `base-cornerstone-screws-left` |

### step 17, "Install the Idlers"

two pictures. one is not tied to an instruction: two flanged idlers seated on the two hex standoffs of motor A's plate, in the round holes of the mid panel.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | above each of the two standoffs, on a dashed line: a washer, an idler and a wafer head screw | 3x6x0.5 washer, 3mm idler, M3x8 wafer head screw. no quantity in the text, two of each in the picture | `base-idlers-a`, `base-idler-screws-a` |

### step 18, "Install the Linear Rail"

two pictures and two instructions. one picture is not tied to an instruction: the rail seated along the centre line of the printer, from the front tip to the Z drive, its carriage near the middle.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the rail on the standoffs, four screws above four of its holes | M3x8 SHCS. no quantity in the text, four in the picture | `base-y-rail`, `base-y-rail-screws` |
| 2 | no picture. from batch 2 on the kit's rails come greased, and a rail that is not must be greased first. the test is a light wipe with a clean cloth or a tissue: an oily feel or a thin glossy film means greased, a dry look and a clean cloth mean the rail needs grease | | a check on `base-y-rail` |

### step 19, "Install the Printed Tensioner Block"

six pictures and four instructions. three pictures are not tied to an instruction: one idler on and the second set of parts in a row above the other shoulder, the standoff seated in its pocket, and the block seated on the back end of the rail, behind the Z drive.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 and 2 | one picture for both. the tensioner block: two sloping shoulders, like a roof, with a hole in the top of each, a hexagonal pocket in the face between them and a slot underneath. above one hole, in a row: an insert, a washer, a wide flanged idler and a wafer head screw | M3x6x5 heat set insert, 3x6x0.5 washer, 3mm idler, M3x12 wafer head screw. one of each per shoulder in the pictures | `base-tensioner-inserts`, `base-tensioner-idlers`, `base-tensioner-idler-screws` |
| 3 | both idlers on, leaning outward. a hex standoff in front of the hexagonal pocket | M3x6 hex female standoff x1 | `base-tensioner-standoff` |
| 4 | the printer from the front right, the block with its idlers above the back end of the rail | | `base-tensioner` |

### step 20, "Install the Right Side Panels"

six pictures. three are not tied to an instruction: the two inserts pressed in, the panels seated, and the plate from below with six screw heads seated.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the rear cable panel: a flat tab with a hole, on a round post, and a bridge from the tab to a ribbed upright. one insert above the hole in the tab, one below the foot of the post | M2.5x3x4 heat set insert. no quantity in the text, two in the picture | `base-cable-panel-inserts` |
| 2 | the printer from the front right. the two right side panels, joined as an L with grills and fan, above the two right edges of the plate. the rear cable panel at the back end of the back panel, beside the tensioner block. the corner of the L holds the hexagonal pocket | | `base-side-panels-right` |
| 3 | the plate from below. six screws on dashed lines: two at the back end, two at the right corner, two toward the front tip | M2.5x10 BHCS. no quantity in the text, six in the picture | `base-side-panel-screws-right` |

### step 21, "Install the Right Mid Panel"

two pictures. one is not tied to an instruction: the panel seated, the pulley of motor B and the two hex standoffs in its three round holes, its arm along the right of the rail.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the right mid panel above its place. the marker 1 at a screw above the hole in its wide end, the marker 2 at a screw above the back end of its arm, beside the tensioner block. the text gives an M3x6 FHCS for 1, the front hole, and an M2.5x6 FHCS for 2, the back hole | M3x6 FHCS x1, M2.5x6 FHCS x1 | `base-mid-panel-right`, `base-mid-panel-screws-right` |

### step 22, "Install the Right Upper Top Cover"

eight pictures and four instructions. four pictures are not tied to an instruction: the retainer seated around the window, the nut seated in its pocket, the cover seated with its three screws in, and the cornerstone seated.

the guide names the cornerstone (instruction 3) before the cover (instruction 4). its pictures come in the other order, and the cornerstone lies on the cover. the page puts the cover on first and says so in a note.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the right top cover lying upside down: a grey triangular plate with a square window with rounded corners, the rim around the window marked blue. above it the LED cluster retainer, a square frame, with the LED diffuser cover inside it. the text asks for some glue on the blue rim | | `base-led-diffuser`, `base-led-retainer` |
| 2 | the printer from the front right, a hex nut above the hexagonal pocket at the right corner | M6 hex nut x1 | `base-corner-nut` |
| 3 | the cover seated. the cornerstone above the right corner, two screws above it | M2.5x10 BHCS. no quantity in the text, two in the picture | `base-cornerstone-right`, `base-cornerstone-screws-right` |
| 4 | the cover above its place, a screw above three of its holes: one toward the front, beside the pulley of motor B, one in the middle, beside the rail, one at the back. the text gives an M2.5x6 BHCS for the middle hole and M2.5x10 BHCS for the holes left and right of it | M2.5x6 BHCS x1, M2.5x10 BHCS x2 | `base-top-cover-right`, `base-top-cover-screws-right` |

### step 23, "Install the Idlers"

two pictures. one is not tied to an instruction: two idlers seated on the two hex standoffs of motor B's plate.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | above each of the two standoffs, on a dashed line: a washer, an idler and a wafer head screw | 3x6x0.5 washer, 3mm idler, M3x8 wafer head screw. no quantity in the text, two of each in the picture | `base-idlers-b`, `base-idler-screws-b` |

### step 24, "Install the Front Bumper"

two pictures. one is not tied to an instruction: the bumper seated, the screws in.

the guide has no instruction that puts the bumper in its place: its picture shows it there. the page carries the bumper of step 9 onto the printer in `base-bumper`.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the front bumper at the front tip of the plate, between the front ends of the two front side panels. two screws under the plate below it, heads down | M3x8 BHCS. no quantity in the text, two in the picture | `base-bumper`, `base-bumper-screws` |

### step 25, "Install the Y Axis Bumper Plate"

two pictures and one instruction, which refers to neither: a small grey plate, bent like a shallow V, above the front tip of the printer with a screw above each of its ends, and the plate seated across the tip, over the front bumper and in front of the two top covers.

| instruction | says | hardware | page step |
|---|---|---|---|
| 1 | the front Y axis bumper plate goes on the front end of the top covers and is fastened | M2.5x10 BHCS. no quantity in the text, two in the picture | `base-y-bumper-plate`, `base-y-bumper-plate-screws` |

### step 26, "Install the Z Joint Base Block"

six pictures and four instructions. two pictures are not tied to an instruction: the base block seated on the back tip of the plate, behind the tensioner block, and the plate from below with three screw heads seated at its back tip.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the printer from the back right. the base block, an upright on a foot, lies behind the back tip of the plate, a long screw behind it in line with the tensioner block | M3x25 SHCS x1 | `base-z-joint-block`, `base-z-joint-screw` |
| 2 | the back tip from the right side: the tensioner block and the upright of the base block, two dashed lines marking the gap between them. the text asks for 4 mm, which the belt tensioning of a later step uses | | a check on `base-z-joint-screw` |
| 3 | the same view, the side face of the base block tinted and the curved slot in it marked. the text asks for grease there on both sides of the block: the faces may go without, the slots should have it, for smoother folding and unfolding | | `base-z-joint-grease` |
| 4 | the plate from below, three screws at its back tip. the text turns the plate over for them | M4x10 BHCS. no quantity in the text, three in the picture | `base-z-joint-block-screws` |

### step 27, "Install the Rubber Feet"

two pictures. one is not tied to an instruction: the plate from below with a round foot at each of its four tips.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the plate from below. at each tip, in a row away from the plate: a foot, a washer and a screw | M4x8x0.5 washer, M4x6 BHCS. no quantity in the text, four of each in the picture | `base-feet`, `base-foot-screws` |

### step 28, "Assembly Complete"

one picture: the finished base from the back right, the picture of the seated base block of step 26. page step `base-complete`.

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| the printer stands on its feet | the base plate is turned over for the screws from below (steps 1, 2, 7, 15, 20, 26 and 27) | the printer stays as the CAD draws it, and those steps look at it from below, with a note |
| `Y Axis Standoff [CNC]` x4: hexagonal, 7 mm across the flats, 10 mm tall, on the centre line (x -184.7) at y -312.7, -262.7, -187.7 and -137.7 | "M3x8x7x10 standoffs", no quantity | named M3x8x7x10 standoff. four, numbered from the front |
| `M2.5x4+5 Standoff` x4 (one of them named "Brass"): a hex body 4 mm tall on a thread 5 mm long, which is the thickness of the plate | "M2.5x4+4 standoffs" | named M2.5x4+5 standoff, with a note on `base-board-standoffs` |
| eleven `Base Plate:1/M3x8 BHCS` stand under the plate, heads down | M3x8 BHCS from below in steps 1, 2 and 7 | told apart by what stands over them: four under the Y axis standoffs, two under each motor plate standoff, three under the inserts of the Z drive main body |
| `switch_pcb_mount:1` holds a body without a name (`=>[0:1:1:1219]`) | Switch PCB mount | that body is the mount |
| `M2.5x4x3 Heatset Insert, Brass`: 4 mm across, 3 mm long | written M2.5x3x4 | named M2.5x4x3 heat set insert, with a note on every step that presses one in |
| the two `M3x6 BHCS` of the mount have their heads in the top of the mount and end in the base plate | the picture brings them in from above | from above |
| `Motor Drive Standoff [CNC]`, one in `A Drive Assembly:1` and one in `B Drive Assembly:1` | "motor plate standoffs", installed in step 2, before the motors | named Motor plate standoff and drawn in step 2, where the guide installs them. the page does not describe which way round they stand, and points to LDO's picture |
| `A Drive Assembly:1` is on the left (x -251 to -200), `B Drive Assembly:1` on the right (x -169 to -119) | motor A left, motor B right | as both say |
| each motor `LDO-42STH20-1004ASH` is two solids, a stator and a shaft | one motor | one part per motor |
| `Pulley 2GT 20T 5x3mm`: hub toward the motor, teeth away from it, 0.5 mm clear of the motor plate. no set screw | "5x3mm pulley", set with the alignment tool, one M3x3 set screw | drawn as in the CAD. the tool and the set screws are items of `base-pulleys`, marked as not drawn |
| the CAD keeps each `Standoff H4.75*M3*5+6` inside a `Small Idler Assembly`, with the idler, bearing, washer and screw that guide steps 17 and 23 install | "H4.75xM3x5+6 hex standoffs" in step 3 | the standoffs are drawn in step 3, the rest of the small idler assemblies in steps 17 and 23 |
| `PV3 Mainboard:1` is 397 bodies: 396 components, and the circuit board `PV3_MAIN PCB`, which the CAD draws as a surface and not as a solid | the mainboard, one item | one part of all 397. the STEP reader draws surface bodies too |
| no thermal pads | three pads on the underside of the mainboard | an item of `base-thermal-pads`, marked as not drawn |
| the mainboard's screws are `Base Plate:1/M2.5x4 SHCS` x4, the switch PCB's `switch_pcb_mount:1/Screw, SHCS M2.5x4` x4 | M2.5x4 SHCS for both | both named M2.5x4 SHCS |
| four M3x8 BHCS stand under the Z drive: three `Base Plate:1/M3x8 BHCS` under the inserts of the main body, and `Z Drive Assembly:1/M3x8 BHCS:2` under the foot of the motor bracket, where the CAD has no insert (see the transcript of chapter 03) | M3x8 BHCS from below, four in the picture | four screws in `base-z-drive-screws`. the three belong to the main body, the fourth to the motor bracket |
| no wire, no cable | a wiring diagram, and wiring in steps 8 and 13 | `base-wiring` and `base-power-cables` have no movers and point at the boards |
| `Front Bumper LED Assembly:1/M3x4x5 Heatset Insert, Brass` x2: 5 mm across, 4 mm long | M3x6x5 heat set inserts | named M3x4x5 heat set insert, with a note on `base-bumper-inserts` |
| `Front Bumper LED Assembly:1/M2.5x10 BHCS`: 11.6 mm from head to tip, the same solid as the M2.5x10 BHCS under the plate | M2.5x6 BHCS for the front LED PCB | drawn and named M2.5x10 BHCS, with a note on `base-bumper-led-screw` |
| `Front LED PCB` is one solid, against the back of the bumper, its two arms up | the same | one part |
| `Light Bar Bracket Rear [3DP]` holds two M2.5 inserts at its back end (y -134.7, at x -195.7 and -173.7). the front bracket holds none. no screw holds a bracket: the Y rail will lie on the standoffs, 0.2 mm above the front bracket and 0.6 mm above the rear one | inserts in the rear bracket. both brackets are laid over the standoffs | drawn as in the CAD, both from above |
| the tops of the Y axis standoffs are at z 138.3, the middle strip of the front bracket at 138.1 and of the rear bracket at 137.7 | the standoffs are level with the middle of the brackets | the guide's check is given as it is |
| no light guide strip, and no M2.5x6 BHCS for one | light guide strips fastened with M2.5x6 BHCS | `base-light-guides` has no movers. two strips and two screws are listed as not drawn, counted in LDO's picture |
| `Left Side Walls:1` holds 11 `M2.5x4x3 Heatset Insert, Brass`, `Right Side Walls:1` holds 13. on each side ten are in the two side panels: five in the top faces and five in the bottom faces, at the same five places. three of the five places are in the front panel, two in the back panel | five inserts per face of the left panels, and of the right panels | ten inserts per side, each with the panel whose box holds its centre as parent |
| one insert of each side is there twice, in exactly the same place: on the left in the bottom face of the back panel (x -307.6, y -209.2), on the right in the top face of the back panel (x -61.6, y -209.2) | | the second copy is left out |
| two of the 13 inserts on the right are in `Rear Cable Panel [3DP]` (x -165.3, y -134.7, one in its top face and one in its foot) | step 20 presses inserts into the rear cable panel, two in the picture | drawn in `base-cable-panel-inserts`: the two inserts in the footprint of the rear cable panel, numbered from the bottom |
| fish bone grills only | fish bone or slanted grills | the fish bone grills, with a note |
| the grills sit in the windows of the front panels, which stand at 45° to the front | the grills come from the inside | they come in from the inside, square to the panel |
| `2510 Axial Fan:1` (right, x -105) and `2510 Axial Fan (1):1` (left, x -264): two bodies without a name each, a housing and a rotor, and two `M2.5x14 BHCS` through the upper two holes, their heads toward the back. each fan stands across the printer (its axis along y) against a frame of the front panel, between the two windows. it reaches down to z 123.0, below the top of the base plate (128.3) | a fan with a 180 mm wire on the front left panel, one with a 40 mm wire on the front right panel, M2.5x14 BHCS | one part per fan, told apart by the side of the centre line it is on, named Left 2510 fan and Right 2510 fan as in LDO's wiring diagram. the screws come from the back |
| no power switch, no power inlet. `Side Panel Back Left` has two round holes | switch and inlet through the back left panel | `base-power-switch` has no movers and points at the back left panel |
| `Top Panels:1` holds two `M2.5x4x3 Heatset Insert, Brass`: one in the top face of `mid_panel_left` (x -218.2, y -187.7, in a small ear), one in the top face of `mid_panel_right` (x -157.7, y -182.7, on its narrow arm) | one insert per mid panel | each with the mid panel whose box holds its centre as parent |
| the Positron repository's file names give the switch PCB mount and both light bar brackets as "Any", the four side panels as primary, the grills, the front bumper and the mid panels as accent | the pictures show the printed parts in one colour | "Any" is drawn as primary |
| eleven `Base Plate:1/M2.5x10 BHCS` stand under the plate, heads down: one under each bottom insert of the four side panels, and one under the insert in the foot of the rear cable panel | M2.5x10 BHCS from below in steps 15 and 20, five and six in the pictures | a screw belongs to the panel that holds the insert it ends in. five on the left, five and one on the right |
| the edge of each motor plate lies in a groove on the inside of the front side panel: the panel reaches about 1.8 mm over the edge of the plate along its length, and under it near the tip of the plate's tongue. on the right, connectors of the mainboard reach into the openings of the back side panel | step 15 shows the left panels beside the plate, on its left. step 20 shows the right panels above the plate | both pairs of panels come in from the side, 90 mm along x, with a note. a straight path down cuts the motor plates and the mainboard |
| `Top Panels:1/M3x6 FHCS` x2 end in the motor plates. `Top Panels:1/M2.5x6 FHCS` x2: the left one ends in the M2.5 insert on top of the Z drive main body (`zdrv-body-insert-m25` of chapter 03), the right one in the top insert of the rear cable panel | an M3x6 FHCS in the front hole and an M2.5x6 FHCS in the back hole of each mid panel | as both say. a screw belongs to the mid panel in whose footprint it stands. a note says where the screws end |
| the underside of the left mid panel's arm (z 148.7) lies 0.4 mm inside the top of the Z drive main body (z 149.1). the tops of the left mid panel and the left top cover are drawn 0.3 mm higher than those on the right | | drawn as the CAD has it |
| ten `Top Panels:1/M2.5x10 BHCS`, one over each top insert of the side panels. on either side the front-most one passes through the front stopper plate and the mid panel, the second from the front through the top cover and the mid panel, the two at the corner through the cornerstone and the top cover, the one at the back end through the top cover | M2.5x10 BHCS for the top covers (the holes near the side panels on the left, the outer two holes on the right), for the cornerstones and for the bumper plate | told apart by footprint: a screw in the footprint of the cornerstone is the cornerstone's, one in the footprint of the cover alone is the cover's, one in the footprint of the front stopper plate is that plate's. two each. notes say where the screws end |
| `Top Panels:1/M2.5x6 BHCS` x2, one over the insert of each mid panel | an M2.5x6 BHCS near the Z drive (left), in the middle hole (right) | as both say |
| `Top Cover Left` and `Top Cover Right` carry neither `[3DP]` nor `[CNC]` in their names, and the guide does not list them among the parts to print | "upper top cover", "top cover" | kind panel, named Top cover left and Top cover right |
| one `Panel Cornerstone Left [3DP]` | step 16 writes "cornerstones". the list of parts to print has one | one |
| `Washer 5*3*0.5` x6, 5 mm across: one under each small idler and each large idler | "3x6x0.5 washers" | named 3x5x0.5 washer, with a note |
| every idler is a wheel and a `603-ZZ` bearing. the wheels on the motor plates are `Idler 9*17*5mm [CNC]`, 17 mm across, in assemblies named Small Idler. the wheels on the tensioner block are `Idler 9*20.2*5mm [CNC]`, 20.2 mm across, in assemblies named Large Idler | "3mm idlers" in steps 17, 19 and 23 alike. the picture of step 19 shows a wider wheel | one part per idler. the four on the motor plates are named 3mm idler, the two on the tensioner block "3mm idler, large", with a note on `base-tensioner-idlers` |
| `MGN12C-235:1` is a rail (`MGN12 Rail`, y -342.7 to -107.7, 235 mm) and a carriage (`MGN12C1R300ZFCM`) | "the linear rail" | one part, kind rail, named Linear rail, with a note on the part that it is the Y rail |
| six `XY Axis Assembly:1/M3x8 SHCS`. four stand over the Y axis standoffs (z 133.8 to 144.7). two stand on the carriage (z 158.3 to 169.2), on two `M3x4.7x12 Standoff, Steel` | M3x8 SHCS for the rail, four in the picture | the four over the standoffs are the rail's. the two on the carriage and their standoffs belong to guide 9 |
| `M3x5x6 Heatset Insert, Brass` x2 in the tensioner block: 5 mm across, 6 mm long | "M3x6x5 heatset inserts" | named M3x5x6 heat set insert, with a note. the numbers stand in another order, as with the M2.5 insert. this is not the M3x4x5 insert of the bumper |
| the two shoulders of the tensioner block, and everything on them, lean outward by 20° | the picture shows the idlers leaning | inserts, washers, idlers and screws come in along that axis: the line from the washer through the bearing of each idler |
| `M3x4.7x6 Standoff, Steel`: hexagonal, 6 mm long, in a pocket that opens in the front face of the block (y -128.7). the floor of the pocket is behind it | an M3x6 hex female standoff in the middle hole | named M3x6 hex female standoff. it comes in from the front, with a note |
| the tensioner block ends flush with the back end of the rail (y -107.7), against the upright of the Z joint base block. no gap | step 26 leaves a gap of 4 mm between the two | drawn as in the CAD. the gap is a check on `base-z-joint-screw`, with a note that the CAD has none |
| the pocket of the M6 nut is cut half into `Side Panel Front Right` and half into `Side Panel Back Right`. holes in the top cover and in the cornerstone lie over it | an M6 hex nut at the right corner | the nut drops in from above and has the back right panel as its parent |
| `LED Cluster Retainer [3DP]` is a frame without a ledge inside. `LED Diffuser` sits in its upper end, flush with it. both reach 0.5 mm into a rebate around the window of the right top cover, and the window is smaller than the diffuser | the diffuser goes inside the retainer and the retainer onto the cover, with glue on the rim of the window. the picture shows the cover upside down | drawn from below: the diffuser enters the retainer through its open side, then the retainer goes up against the cover. the retainer has no parent and is carried onto the printer with the cover |
| `Panel Cornerstone Right [3DP]` lies on the top cover (z 153.3 to 156.8, the cover 150.8 to 153.3) | the cornerstone in instruction 3, the cover in instruction 4. the pictures show the cover on first | cover first, with a note |
| the front LED PCB on the back of the bumper lies under the front end of the Y rail, and the bumper fills the gap between the front ends of the side panels and of the mid panels (x -198.6 to -170.8) | the bumper is shown in its place | the bumper slides in from the front, with a note. it cannot come down from above |
| `Base Plate:1/M4x10 BHCS (3)` and `(4)` carry the name of the M4 screws but are the solid of the M3x8 BHCS (83 mm³, where an M4x10 BHCS is 194 mm³). they stand under the two inserts of the front bumper | M3x8 BHCS for the bumper | named M3x8 BHCS, with a note on `base-bumper-screws` |
| `Front Stopper Plate [CNC]` lies on the front ends of the two mid panels, in front of the top covers and level with them (z 150.8 to 153.3) | the front Y axis bumper plate, on the front end of the top covers | named Y axis bumper plate, with a note |
| the foot of `Z Joint Base Block [CNC]` reaches forward under the end of the rail and under the tensioner block (to y -125.7). `M3x25 SHCS` runs from the back of its upright through the tensioner block, and through the standoff in it | the block is positioned on the plate and screwed to the tensioner block | the block slides in from behind, with a note. the screw comes from behind |
| three `Base Plate:1/M4x10 BHCS` stand under the base block | M4x10 BHCS from below, three in the picture | as both say |
| `Silicone Feet` x4, one under each tip of the plate, each held by an `M4x6 BHCS`. no washer | rubber feet, M4x8x0.5 washers, M4x6 BHCS | named Rubber foot. four washers are listed on `base-foot-screws` as not drawn |
| the Positron repository's file names give the rear cable panel and the rear idler tensioner block as primary, the two cornerstones as accent and the LED cluster retainer as "Any" | | "Any" is drawn as primary |

## not drawn

- thermal silicone pad x3: not in the CAD
- AB pulley alignment tool: a printed tool, not in the CAD
- M3x3 set screw x2, one in each pulley: not in the CAD
- every wire and cable, the toolhead cable among them: not in the CAD
- light guide strip x2 and M2.5x6 BHCS x2: not in the CAD
- power switch and power inlet: not in the CAD
- slanted grills: the CAD has the fish bone grills
- `Left Side Walls:1/M2.5x4x3 Heatset Insert, Brass (7)` and `Right Side Walls:1/M2.5x4x3 Heatset Insert, Brass (18)`: left out, each a second copy of an insert in the same place. of two copies the one whose path sorts first is drawn
- M4x8x0.5 washer x4, one on the screw of each rubber foot: not in the CAD
- the 4 mm gap between the tensioner block and the Z joint base block: the CAD draws the two against each other
- `Base Unit Assembly:1/Ziptie Anchor` and `Base Unit Assembly:1/Base Plate:1/M3x6 BHCS (10)`, the screw under it: in the CAD, but no step of guide 8 installs them. they are in no part of this chapter and wait for the final assembly chapter
- `XY Axis Assembly:1/M3x8 SHCS (4)` and `(5)` and the two `M3x4.7x12 Standoff, Steel` on the carriage of the Y rail: they hold the X rail, which guide 9 installs

## after step 28

everything the chapter builds is on the printer. each part that was prepared on the bench is carried on by a later step:

| prepared in | part | carried on by |
|---|---|---|
| step 2 | switch PCB mount | `base-switch-mount` |
| step 3 | motor A and motor B | `base-motors` |
| step 5 | mainboard | `base-mainboard` |
| chapter 03 | Z drive | `base-z-drive` |
| step 9 | front bumper with the front LED PCB | `base-bumper` |
| step 10 | light bar bracket rear | `base-light-brackets` |
| steps 12 and 13 | left side panels | `base-side-panels-left` |
| step 12 | right side panels | `base-side-panels-right` |
| step 14 | mid panel left, mid panel right | `base-mid-panel-left`, `base-mid-panel-right` |
| step 19 | rear idler tensioner block | `base-tensioner` |
| step 20 | rear cable panel | `base-side-panels-right` |
| step 22 | right top cover and LED cluster retainer | `base-top-cover-right` |

what later chapters build on:

| part | id | parent |
|---|---|---|
| the Y rail with its carriage | `base-y-rail` | `base-plate` |
| rear idler tensioner block | `base-tensioner` | none |
| Z joint base block | `base-z-joint-block` | `base-plate` |
| top covers | `base-top-cover-left`, `base-top-cover-right` | none |
| Y axis bumper plate (the CAD's front stopper plate) | `base-y-bumper-plate` | none |
| rear cable panel | `base-cable-panel` | none |
| panel cornerstones | `base-cornerstone-left`, `base-cornerstone-right` | their top cover |
| hex standoff in the tensioner block | `base-tensioner-standoff` | `base-tensioner` |

of `Base Unit Assembly:1`, the A and B drive assemblies and `Rear Idler Tensioner Assembly:1`, two instances are in no part: the zip tie anchor and the M3x6 BHCS under it (see "not drawn").
