# 10 folding: transcript

LDO guide 10, "10 - Positron V3.2 - Folding", read on 2026-12-23:
https://ldomotion.com/guides/10---positron-v32---folding

the guide's own text is not reproduced here. each entry says what the step shows.

a picture "not tied to an instruction" is one the guide step lists without a reference to its instruction. in steps 2 to 5 it shows the printer after the step.

the page draws the printer as the CAD has it, deployed: the Z column upright, the glass bed on the bed V holder, the toolhead on the X rail. left, right, front and back are the printer's, seen from the front. the base plate is a square that stands on a corner: the front corner carries the bumper, the Z column stands at the back corner, and the X rail points at the left and the right corner.

the chapter installs nothing and adds no part. the viewer moves parts along straight lines into their place in the CAD, so it cannot show a part leaving, sliding to another place or swinging down (decision 10 of `SPEC.md`). every step of the chapter has `movers: []` and a `focus` on the parts the guide step handles, and the first step says so in a tip.

## instructions (11 steps)

one section, "Instructions". the guide counts its steps 1 to 11 ("Step n of 11"), and the page cites that count. the numbers the guide prints beside the steps run 1 to 5 and 7 to 12.

### step 1, "Unload the Filament"

two pictures of the touch panel from the front, and one instruction: the filament is unloaded before the printer is folded, with two taps.

| instruction | picture shows | page step |
|---|---|---|
| 1 | the first page of the screen: the temperatures of extruder and heater bed and a graph on the left, the buttons Move, Temperature, Extrude, More and Print on the right. a hand marks Extrude | `fold-unload` |
| not tied | the page that Extrude opens: the buttons Extrude, Load, Unload and Retract in a row, Temperature above them, distance and speed below. a hand marks Unload | `fold-unload` |

the pictures show the touch panel alone. the page points at the touch panel and at the extruder: guide 9, step 16, speaks of filament coming back out of the extruder.

### step 2, "Remove the Glass Bed"

two pictures from the front right, above the printer, and one instruction: the glass bed is pulled outward.

| instruction | picture shows | page step |
|---|---|---|
| 1 | the finished printer: the glass bed under the bed V holder, in the rings of the two standoffs. no arrow | `fold-glass-bed` |
| not tied | the same view without the glass: the V holder alone above the base | `fold-glass-bed` |

### step 3, "Remove the Bed V Holder"

two pictures in the view of step 2, and one instruction: the thumb screw is unscrewed and the V holder taken off.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the V holder on the column, the glass gone. a dashed circle around the thumbscrew above the corner of the V, and an arrow that points away from it | thumb screw x1. the text gives no size. it is the M6x17 thumbscrew of guide 9, step 14 | `fold-v-holder-off` |
| not tied | closer, the V holder gone: the bed carriage block with the bed breakout PCB near the top of the column | | `fold-v-holder-off` |

### step 4, "Position the Z Idler Latch"

two pictures from the back left, on the left side of the Z column where the Z belt runs, and one instruction: the latch goes down until it runs along the linear rail.

| instruction | picture shows | page step |
|---|---|---|
| 1 | under the Z sliding idler block and its spring, the latch stands out from the column at a right angle, toward the back. the square opening of its plug faces the camera. a dashed arrow curves from the latch down to the column | `fold-idler-latch` |
| not tied | the latch hangs down along the column, its pivot end on top, right under the lower end of the spring | `fold-idler-latch` |

the latch is the Z tension arm that guide 2 builds in its step 2, "Assembling the Z Idler Latch". no Z tension stop can be made out in either picture.

### step 5, "Remove the Thumb Screw"

two pictures from the left, and one instruction: the thumb screw at the foot of the Z column comes out.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the knob of the thumb screw behind the foot of the column, in a dashed circle, with an arrow that points to the back | thumb screw x1. the text gives no size. it is the M6x23 thumb screw of guide 9, step 1 | `fold-thumb-screw` |
| not tied | the thumb screw out, standing on its knob on the table beside the foot of the column | | `fold-thumb-screw` |

### step 6, "Move the Toolhead and Bed Carriage Block"

one picture for two instructions: the printer from the front and above, the glass and the V holder gone.

| instruction | picture shows | page step |
|---|---|---|
| 1 | a dashed frame around the toolhead, which stands at the right end of the X rail, over the right corner of the base. an arrow points at it from the left | `fold-toolhead-carriage` |
| 2 | a dashed frame around the bed carriage block on the Z column, and an arrow from the right at the height of its top. three screws show in the linear rail above the block, and the top of the block is just below the third | `fold-toolhead-carriage` |

the text of instruction 1 names "the linear rail" without saying which: the picture has the toolhead on the X rail. the text of instruction 2 names "the third screw" and refers to the picture.

### step 7, "Position Bed V Holder"

one picture in the view of step 6, and one instruction, which refers to the picture.

| instruction | picture shows | page step |
|---|---|---|
| 1 | the bed V holder stands flat against the front of the Z column, the corner of the V to the left. one arm crosses the linear rail above the bed carriage block, the other crosses it at the foot of the column, above the two idlers of the tensioner block. the ends of both arms are right of the column: the heads of the two M3x12 thumbscrews face the camera, and the standoffs with their rings point to the back | `fold-v-holder-column` |

### step 8, "Fold the Z Column"

one picture from above, and one instruction: one hand holds the V holder while the other folds the column.

| instruction | picture shows | page step |
|---|---|---|
| 1 | the result, without hands: the column lies on the base, from the back corner to the front corner, its back face up. the V holder lies under it, the corner of the V at the left corner of the printer. the toolhead is still at the right end of the X rail | `fold-column` |

### step 9, "Move Toolhead to the Z Column"

one picture in the view of step 8, and one instruction: the toolhead goes back to the column.

| instruction | picture shows | page step |
|---|---|---|
| 1 | a dashed frame around the toolhead, which now stands beside the folded column, on its right. an arrow points at it from the right | `fold-toolhead-back` |

### step 10, "Position the Screws"

two pictures of the folded printer, and one instruction of two sentences: the thumb screws are put "here" without being screwed in, and the toolhead cable may come off where it covers "the thumbscrew hole".

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | from the front, low: a dashed frame and an arrow from above at the left corner and at the right corner of the printer. at the left corner a thumbscrew stands in the corner of the V holder, whose ridges face up: a knurled disc with a flat tab across it, a hole in the tab. at the right corner a thumb screw with a round knurled knob stands in a hole of the printed corner piece, a few turns of its thread showing | thumb screws. no quantity in the text, two in the picture | `fold-screws` |
| not tied | from the front left, above: the same two thumb screws in the same two places | | `fold-screws` |

the two are the M6x17 thumbscrew of step 3 (left, the one with the tab) and the M6x23 thumb screw of step 5 (right, the one with the round knob), told apart by their heads (see "CAD vs guide"). the text does not say which goes where.

in the picture of step 9 the toolhead cable and the teflon tube leave the toolhead across the right corner of the printer. in these two pictures and in the picture of step 11 neither leads to the toolhead, and the thumb screw stands in that corner.

### step 11, "A Tip"

one picture from straight above, the front corner of the printer to the right, and one instruction: a small push before the column is unfolded.

| instruction | picture shows | page step |
|---|---|---|
| 1 | the folded printer with both thumb screws in their places. an arrow stands at the top end of the column, the end with the cable loop, and points along the column toward its foot | `fold-unfold-tip` |

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| the printer stands deployed | every step shows the printer one step further folded | every step shows the deployed printer, with the parts of the step in focus. nothing moves. the first step says so in a tip |
| the glass bed, the V holder and both thumb screws are in place | the glass is off from step 2 on. the V holder is off from step 3 to step 6 and in another place from step 7 on. the thumb screws are out from steps 3 and 5 on and at the corners from step 10 on | no step hides them. each stays where the CAD has it, also in the steps that follow its removal |
| `Steve Idler Latch v32 v1:1`: the arm points up from its pivot (z 296.4 to 343.6, the pivot at z 298.6 to 308.6), its tip against the lower end of the Z sliding idler block (z 343.3). the stop sits right under the pivot (z 282.9 to 297.7). arm and stop both stand out to x -206.8 on the left face of the extrusion: an arm that hangs straight down would meet the stop | step 4: the arm at a right angle to the column, pointing back, then hanging down under its pivot. no stop to be made out | `fold-idler-latch` points at the arm, the pivot and the stop, as the CAD files the three together. the text follows the guide. a tip says what the CAD draws, what the pictures show, and that the CAD has the stop where the arm hangs in the picture |
| the parts are named Z tension arm, Z tension pivot and Z tension stop (chapter 02) | "Z idler latch", "idler latch" | the step uses the guide's name, and its tip says that the latch is the tension arm |
| the bed carriage block is at z 246.0 to 284.0. four screws show in the rail above it: the `M3x16 SHCS` in the top hole (z 381) and three `M3x8 SHCS` (z 351, 321, 291) | step 6: three screws above the block | not moved. the text is as vague as the guide's, and a tip says what the picture shows and that the CAD draws the block one screw lower |
| the toolhead is at x -231 to -153, on the carriage of the X rail, which reaches from x -298 to -71 | step 6: at the right end of the rail. step 9: beside the folded column | not moved. the tip of `fold-toolhead-carriage` says that the CAD draws it near the middle |
| `Thumbscrew M6x17 [CNC]`: a knurled disc 19 mm across and a flat tab 17 mm wide across its top. `M6x23 Thumb Screw [CNC]`: a round knob 25 mm across | step 10 shows a thumbscrew with a tab at the left corner and one with a round knob at the right corner | the tip of `fold-screws` says which stands where in the picture. the text does not, as the guide's does not |
| `Panel Cornerstone Left [3DP]` is 10.5 mm high and has a hole through its middle with a thread drawn in it, 5 mm across at the crests and 6 mm at the roots. `Panel Cornerstone Right [3DP]` is 3.5 mm high and has a hole about 6.5 mm across over the M6 hex nut of chapter 08 (`base-corner-nut`) | step 10 marks the left and the right corner of the printer, and speaks of "the thumbscrew hole" | `fold-screws` points at the two cornerstones and at the two thumb screws. its tip says that the cornerstones have a hole each in the CAD |
| the V holder lies on the bed carriage block, ridges down | step 7: on edge against the column, the M3x12 thumbscrew heads to the front. step 10: flat under the column, ridges up | not moved. the tips of `fold-v-holder-column` and `fold-column` describe the pictures |
| the touch panel stands right of the printer (x -7 to 84) | step 1 shows its screen | `fold-unload` points at the whole touch panel and at the extruder |
| no filament, no toolhead cable, no teflon tube | step 1 unloads the filament. step 10 allows the toolhead cable to come off, and its pictures have neither cable nor tube at the toolhead | a tip on `fold-unload` and one on `fold-screws` |

### what the guide leaves unclear

- **the latch with a stop.** the pictures of step 4 show an arm that swings down past its pivot. the CAD, and guide 2, have the tension stop right under the pivot. how the arm of such a column is set for folding, the guide does not show. the page keeps the guide's instruction and says in a tip what differs
- **"outwards" in step 2.** no direction is given and no arrow drawn. chapter 09 slides the glass in from the front. the page says "outward" and no more
- **"the linear rail" in step 4.** the text does not say which. the latch ends up along the Z column in the picture, parallel to the column's rail. the step says "the linear rail", as the guide does, and its tip says where the latch hangs in the picture
- **"the third screw" in step 6.** the text does not say from where to count. in the picture the block is under the third screw from the top. the step text does not count, and the tip describes the picture
- **which thumb screw goes where in step 10.** read from the heads in the picture, not from the text
- **"the thumbscrew hole" in step 10.** the text does not say which hole the toolhead cable covers. in the picture of step 9 the cable crosses the right corner. the step says "the hole for the thumbscrew" and no more
- **the teflon tube.** it is gone from the pictures of steps 10 and 11, and no step takes it off. the tip of `fold-screws` says what the pictures show
- **"push ahead" in step 11.** the text names neither what is pushed nor where to. the arrow in the picture is at the top end of the folded column and points toward its foot. the step refers to the arrow, and its tip describes it. what the push is for is not said
- **unfolding.** the guide has no steps for it beyond step 11

## not drawn

- the folded printer, and every move that leads to it: the glass bed coming off, the V holder coming off and going to the column, the latch swinging, the thumb screws coming out and going to the corners, the toolhead and the bed carriage block sliding, the column folding
- filament: not in the CAD
- toolhead cable and teflon tube: not in the CAD
- what the screen of the touch panel shows: the CAD has the screen without a picture on it
- the hands of step 8

## what the steps point at

every part comes from an earlier chapter. a group is named with everything it carries (`parent`), so that a sub-assembly is marked as a whole.

| page step | guide step | in focus |
|---|---|---|
| `fold-unload` | 1 | the touch panel (`touch-enclosure`, `touch-board`, `touch-back-plate`) and the extruder (`ext-main-body`, `ext-motor-plate`, `ext-guidler`, with the motor `final-extruder-motor`) |
| `fold-glass-bed` | 2 | `final-glass-bed` |
| `fold-v-holder-off` | 3 | `final-bed-thumbscrew`, and the V holder (`vh-holder`, `vh-standoff-1`, `vh-standoff-2`) |
| `fold-idler-latch` | 4 | `zcol-arm`, `zcol-pivot`, `zcol-stop` |
| `fold-thumb-screw` | 5 | `final-z-thumb-screw` |
| `fold-toolhead-carriage` | 6 | the toolhead (`th-block`, `th-hotend`, `final-fan-enclosure`, `final-bowden-guide`) and its rail `final-x-rail`. the bed carriage block (`zcol-carriage`, with the Z belt retainer block `zcol-retainer` that is screwed to it) and its rail `zcol-rail` with the rail's screws |
| `fold-v-holder-column` | 7 | the V holder, without `final-bed-thumbscrew` |
| `fold-column` | 8 | the Z column with all that stands on it (the roots of `assemblies.zColumn`, the extruder among them), without `final-z-thumb-screw`. the V holder, without `final-bed-thumbscrew` |
| `fold-toolhead-back` | 9 | the toolhead and `final-x-rail` |
| `fold-screws` | 10 | `final-bed-thumbscrew`, `final-z-thumb-screw`, `base-cornerstone-left`, `base-cornerstone-right` |
| `fold-unfold-tip` | 11 | the Z column as in `fold-column` |

a rail is in focus where the step slides a part along it. the cornerstones are in focus in `fold-screws` because they are the two places the picture marks.

the glass bed is of kind `glass`, which `tools/snap.cjs` draws as edges only: the snapshot of `fold-glass-bed` has no orange part.
