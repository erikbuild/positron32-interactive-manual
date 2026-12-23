# 04 bed V holder: transcript

LDO guide 4, "4 - Positron V3.2 - Bed V Holder", read on 2026-12-23:
https://ldomotion.com/guides/4---positron-v32---bed-v-holder

the guide's own text is not reproduced here. each entry says what the step shows.

## parts to print (1 step)

### step 1, "Printed parts"

one picture: two bed spring retainer rings as they come off the printer. each is a short cone with a hexagonal hole, a cup on its narrow end and a slot across its wide end. the step asks for two and reminds the builder to take the printed support out.

| picture | shows | quantity |
|---|---|---|
| 1 | bed spring retainer ring | 2 |

a list of parts, not a step of the page. the reminder about the support is repeated in a tip on `vh-standoffs`.

## installation (4 steps)

### step 1, "Assemble the Standoffs"

the step opens with a picture of the result: two standoffs, each standing on the disc at its lower end, with a retainer ring and a spring on it.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | a standoff as supplied, with a thumbscrew screwed into its upper end and a disc on its lower end. beside it a standoff without the thumbscrew, still on its disc, and the loose thumbscrew: the thumbscrews come out first | M3x12 thumbscrew x2, taken out | `vh-standoffs` (text and a tip) |
| 2 | an exploded view of both standoffs: the standoff standing on its disc, the ring above it with its wide end down, the spring above the ring | standoff x2, bed spring retainer ring x2, spring x2 | `vh-standoffs` |

### step 2, "Install the Thumbscrews"

the step opens with a picture of the result: the V holder with a thumbscrew seated at the end of each arm.

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the V holder lying flat, a thumbscrew above the hole at the end of each arm | M3x12 thumbscrew x2 | `vh-thumbscrews` |
| 2 | no picture. an orientation check: the ridged side of the V holder is the underside | | `vh-thumbscrews` (a check note) |

### step 3, "Fasten the Standoffs"

| instruction | picture shows | hardware | page step |
|---|---|---|---|
| 1 | the V holder with its thumbscrews in, and an assembled standoff below the end of each arm: the standoffs go onto the thumbscrews from below, and the thumbscrews are tightened | | `vh-fasten` |
| 2 | the finished holder seen from the front: the opening of each ring points at the other ring | | `vh-fasten` (a check note) |

### step 4, "Assembly Complete"

one picture of the finished V holder, the standoffs hanging under the ends of its arms. page step `vh-complete`.

## the Positron wiki

https://wiki.positron3d.com/en/Printers/Positron/Assembly/04BedVHolder, read on 2026-12-23. the page has text: a list of required parts and three steps. its five pictures did not load (each address answered 404). its text is not reproduced here.

- it lists the parts loose: two M3x12 thumbscrews, the V holder, two M3x22 hex standoffs, two M3x3 wafer head screws, two 0.8x8x10 mm springs, two printed retainer rings
- it has the builder screw the M3x3 screw into the standoff first, then fit the ring so that the screw's head stays outside it, then the spring
- it fits the thumbscrews to the V holder before it assembles the standoffs. LDO's guide has the two the other way round, and the page follows LDO
- it also asks for the gaps of the two rings to face each other

one tip on `vh-standoffs` links to it.

## CAD vs guide

| CAD | guide | the page |
|---|---|---|
| four solids named `bed_spring_retainer_ring`, two per ring: the ring (756 mm³) and an arc-shaped strip 2.3 mm high (69 mm³) that fills the ring's opening, where the glass sits on the printer | the parts list shows the ring as printed and has the printed support removed | the strip is the printed support. it is left out, and the ring is drawn without it. the two are told apart by volume. a tip on `vh-standoffs` says so |
| `M3x3 Disc Head Screw (10x0.8mm)`, a solid of its own, sits in the lower end of each `M3x22 Standoff` | "standoffs", without a size. every picture shows the standoff with the disc on its lower end. the guide does not name the screw, and no step fits or removes it | the screw is a part of its own, "M3x3 disc head screw", carried by its standoff. it is there from the start of `vh-standoffs` and does not fly in. a tip says that LDO's guide leaves it in and that the wiki screws it in first. the wiki calls it a wafer head screw. the standoff is named "M3x22 standoff" after the CAD, and the wiki gives the same size |
| the thumbscrews are drawn in their final place only: through the V holder and into the standoffs | the kit holds the thumbscrews screwed into the standoffs, and the first instruction takes them out | the page cannot show a part leaving. `vh-standoffs` starts with the standoffs without thumbscrews, its text says to unscrew them, and a tip says how the guide shows them supplied |
| `Spring 1x8x10`, modelled with a 1 mm wire | "springs", without a size. the wiki lists a 0.8x8x10 mm spring | named "1x8x10 spring" after the CAD, with a note on the part about the wiki's size |
| the spring is drawn at its free length (11 mm over the wire), so its upper end reaches 1.5 mm into the underside of the V holder. the ring is drawn 1 mm above the disc | not covered | drawn as in the CAD |
| on its ridged side the V holder has a hexagonal pocket, 8 mm deep, around each thumbscrew hole. the end of the standoff sits 5 mm inside it | the standoffs are attached to the thumbscrews. the pocket is not mentioned | the text of `vh-fasten` names the pocket |
| the ridges are at the corner of the V, on the underside (the side the standoffs hang from) | the ridged side faces down | agrees. the check note on `vh-thumbscrews` says where the ridges are |
| each ring's opening points along x at the other standoff | the openings face each other | agrees |
| the two standoffs hang 205.5 mm apart | the pictures of step 1 show them side by side | on the bench `vh-standoffs` moves the right standoff 176 mm to the left, so the two stand about 30 mm apart. from `vh-fasten` on they are where the CAD has them |
| the Positron repository's file name is `Bed_Spring_Retainer_Ring - 2x - Accent - V1.0.stl` | the pictures show the rings in orange | accent |

which standoff is which: the parts numbered 1 (`vh-standoff-1`, `vh-disc-screw-1`, `vh-ring-1`, `vh-spring-1`, `vh-thumbscrew-1`) are on the left arm (x = -287), the ones numbered 2 on the right arm (x = -82), seen from the front.

## not drawn

- the support printed into each retainer ring, two solids named `bed_spring_retainer_ring`: left out, because it is removed before assembly
- nothing the guide installs is missing from the CAD

## where the V holder ends up

in the CAD the V holder lies above the glass bed. the corner of the V sits on the Z carriage block, where the M6x17 thumbscrew holds it, and the two standoffs hang at the left and right edge of the glass. the chapter builds the holder on the bench in that position. chapter 09 carries it onto the printer: `assemblies.vHolder` holds the V holder and the two standoffs, the three parts of the chapter without a parent. the M6x17 thumbscrew and the glass bed belong to chapter 09.
