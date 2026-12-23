# 05 touch panel: transcript

LDO guide 5, "5 - Positron V3.2 - Touch Panel", read on 2026-12-23:
https://ldomotion.com/guides/5---positron-v32---touch-panel

the guide's own text is not reproduced here. each entry says what the step shows.

## parts to print (2 steps)

### step 1, "Printed Parts"

three pictures, one printed part each, with the quantity to print.

| picture | shows | quantity |
|---|---|---|
| 1 | touch enclosure: a rectangular frame with a window in front and an open back. two screw holes in each long wall, an opening for the USB-C socket in one long wall, an opening for the SD card in one short wall, and a small boss with a hole at one end of each short wall | 1 |
| 2 | cover stand: a flat plate with an arm at two of its corners, each arm ending in an ear with a hole | 1 |
| 3 | back plate: a U-shaped plate with a wide arm and a narrow arm, and two holes in each of its two long edges | 1 |

a list of parts, not a step of the page.

### step 2, "Preparation for the Printed Part"

| instruction | pictures show | hardware | page step |
|---|---|---|---|
| 1 | two pictures. the back plate with four heat set inserts beside it, one in line with each hole in its long edges. and the back plate with the inserts in | M2.5x3x4 heat set insert. the text gives no quantity, the picture shows four | `touch-inserts` |

## installation (5 steps)

the section opens with one remark: every M2.5 screw is driven with the screwdriver from the kit. the page carries it as a note on the two screw steps.

### step 1, "Install the Wifi Antenna"

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the touch control seen from the screen side: the screen on its circuit board, a finned heat sink under the board. the outline of the screen's face is marked | the film on the screen, which comes off | `touch-film` |
| 2 | a photograph. the back of the touch control (board, heat sink, card slot, USB-C socket) lies beside the back plate, whose pocketed face is up. the antenna, a flat strip, is stuck on the bar that joins the two arms of the plate, at the end nearer the wide arm. its lead runs to the wireless module on the board | Wi-Fi antenna | `touch-antenna` |

### step 2, "Install the Touch Control"

two pictures, shared by both instructions. one is exploded: the enclosure lies on its face with the touch control in it, heat sink up, the back plate hovers above with its flat face up, and four countersunk screws wait in line with the holes in the two long walls. the other shows the result: the back plate in, the heat sink standing in its opening, the screws in.

| instruction | what it covers | hardware | page step |
|---|---|---|---|
| 1 | the touch control goes into the enclosure and the back plate closes it | | `touch-control`, `touch-back-plate` |
| 2 | the screws | M2.5x6 FHCS. no quantity in the text, four in the picture | `touch-cover-screws` |

### step 3, "Assemble the Cover Stand"

| instruction | pictures show | hardware | page step |
|---|---|---|---|
| 1 | two pictures of the closed enclosure lying on its back. the cover stand is folded flat over the screen side: its plate covers the screen but for a strip, and its ears lie against the short walls, at the two ends of one long wall. one picture has a screw in each ear, the other has the two screws drawn out sideways | M2.5x6 FHCS. no quantity in the text, two in the picture | `touch-stand`, `touch-stand-screws` |

### step 4, "Install SD Card"

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the finished panel standing on its cover stand, seen from the front. an arrow points at the opening in the short wall on the right | SD card | `touch-sd-card` |
| 2 | no picture. the card is flashed already | | a note on `touch-sd-card` |

### step 5, "Assembly Complete"

one picture of the finished panel, standing on its cover stand. page step `touch-complete`.

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| six solids named `M2.5x6 BHCS`. their shape is a countersunk screw: a cone from the 2.4 mm shank to a 5.1 mm head, 6.0 mm long over all, the head flush in a countersunk hole. the solids the CAD names `M2.5x6 BHCS` in other assemblies have a domed head and are 7.2 mm long over all | M2.5x6 FHCS, four for the back plate and two for the cover stand | drawn as in the CAD and named M2.5x6 FHCS, as the guide names them, with a note on both screw steps that the CAD's name for them is BHCS. the CAD's shape and the guide agree: only the CAD's name differs |
| four `M2.5x4x3 Heatset Insert Brass`, 4.0 mm across and 3.0 mm long | "M2.5x3x4" heat set inserts | named M2.5x4x3 heat set insert, with a note on `touch-inserts` |
| the printed parts are `Touch Enclosure Flat Top [3DP]`, `Back Plate Flat Top [3DP]` and `Cover Stand Flat Top [3DP]`, and the board is `Touch Panel PCB Flat Top` | touch enclosure, back plate, cover stand. no variant is named, and the file names of the Positron repository name none either | drawn as the CAD has them, named as the guide names them. their shapes match the guide's pictures as far as the pictures show. what "Flat Top" sets apart was not found |
| `Display` (one solid) and `Touch Panel PCB Flat Top:1` (3,344 solids and surface bodies) | one bought-in unit, the "touch control" | two parts: the board `touch-board`, and the screen `touch-screen` carried by it. they move as one. a note on `touch-film` says what the guide means by touch control |
| the board has no heat sink: the compute module is bare | a finned heat sink on the back of the board, standing in the opening of the back plate | drawn as in the CAD, with a note on `touch-film` |
| the panel stands on its cover stand, the screen tilted 40° up from the table and facing the front. the stand is swung out behind the enclosure | step 3 fits the stand folded over the screen. steps 4 and 5 show it swung out | drawn swung out, with a note on `touch-stand`. the stand comes on from behind, level with the table |
| a conical boss around each pivot hole of the enclosure, 5.6 mm across at its foot and 1.6 mm high, sits in a countersink on the inside of the ear | the bosses show in the pictures. the text does not mention them | the stand travels in a straight line, so its ears cross the bosses on the last millimetres. a note on `touch-stand` says the ears have to spring over them |
| the board's USB-C socket (`J3`) sits at the opening in the top wall of the enclosure, its card socket (`J1`) at the opening in the right wall | the pictures agree. the text does not say which way round the touch control goes | a note on `touch-control` |
| the six screws share one name, and so do the four inserts | | told apart by place. the two screws beside the screen (left and right of the display) are the cover stand's. the other four screws and the four inserts lie in a top row and a bottom row of two, above and below the middle of the display. within a row they are numbered from the left |
| the inserts are in the two long edges of the back plate and the back plate's screws in the two long walls of the enclosure: the top and the bottom of the panel as it stands | the same | inserts and screws travel along the screen, the top row from above and the bottom row from below |
| the file names of the Positron repository: `Touch_Enclosure` accent, `Cover_Stand` primary, `Back_Plate` primary. the README of that folder calls the back plate accent | the pictures show all three in one colour | by the file names: enclosure accent, cover stand and back plate primary |

## not drawn

- Wi-Fi antenna: not in the CAD. an item of `touch-antenna`
- the protective film on the screen: not in the CAD. an item of `touch-film`
- SD card: not in the CAD. an item of `touch-sd-card`
- the heat sink of the touch control: not in the CAD. it is part of the bought-in unit, and no step installs it
- the screwdriver from the kit: a tool, named in a note

no CAD instance of `Touchscreen Assembly:1` is left out: all 3,352 are in parts.

## where the panel ends up

the panel stands beside the printer in the CAD, on its right (x from -7 to 85, y from -289 to -209). the chapter builds it on the bench in that place and that pose, and a later chapter carries it there: `assemblies.touchPanel` holds the enclosure, the board and the back plate, and everything else follows them.

the back plate and the touch control are worked on alone before they go into the enclosure (inserts, film, antenna), so they show on the bench in those steps and are moved in by `touch-back-plate` and `touch-control`.
