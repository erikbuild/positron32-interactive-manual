# changelog

## 2026-12-24

### added

- site: published at https://erikbuild.github.io/positron32-interactive-manual/. the repository `erikbuild/positron32-interactive-manual` is public, and the page links to it and to its issues
- display: a *Reduce motion* switch, ported from the Prusawire manual. with it on, each step opens assembled, the camera jumps to each step's view instead of turning and zooming to it, the front page does not loop and the finale does not turn the printer or drop confetti. Replay still plays a step's move. it starts at the system's reduce-motion setting, which turned all of this off before, and *Reset everything* keeps it
- top bar: a Reduce motion button left of the light/dark button, a second place for the Display switch, ported from the Prusawire manual. speed lines, crossed out and orange while motion is reduced

### changed

- site: the manual lives at https://manuals.positron3d.com/positron-32/, a folder of the site of Positron 3D's interactive manuals. `npm run deploy` publishes into that folder of the site repository, [Positron3D/manuals](https://github.com/Positron3D/manuals), leaves the other manuals' folders as they are, takes the root of the site from `site/` of that repository's `main`, and keeps its `gh-pages` branch at one commit. a publish is refused when that branch changed while it was being made
- site: the first address, https://erikbuild.github.io/positron32-interactive-manual/, forwards to the new one and keeps the step named after the `#`
- front page: with *Reduce motion* on it shows the printer assembled, the loop's first frame, where it showed the exploded view at 70% spacing. turning it on while the loop plays jumps to that picture, also when the system setting turns it on, and turning it off starts the loop from it. a view or a spacing the viewer has set is left alone. ported from the Prusawire manual
- page: the notice on the front page names the two parts where the manual and not LDO's guide is to be followed, because LDO's guides do not cover them: Extruder V2 and the Lip Spool Holder
- manual: chapter 02 shows how the Lip Spool Holder is put together and put on the Z column, in steps worked out from the CAD and the Positron repository's files: the bearing onto the lip part, the keystone part, three flat head screws, then onto the column. the holder had come on as one piece. chapter 02 has 41 steps, the manual 245
- manual: the tab under the Z drive outer housing is a printed support, and chapter 03 tells the builder to break it off before the inserts go in
- manual: the Z endstop shim of chapter 02 is an optional step. the page says what the shim is for, when the builder can tell whether it is needed, and that fitting it later means taking the bed carriage block off again

### fixed

- build: a publish stops when it cannot read what the site repository holds. a listing of the site branch that failed had passed for an empty one, and the publish would have gone through without the other manuals' folders. found in review, before a second manual was there to lose. the publish also keeps a folder with any name, asks for the branch by its full name, and refuses a file in `site/` that has the name of a folder of the site
- repository: the pre-commit hook measures a staged file's size in the index, where its other checks read it, ported from the Prusawire manual. a file stored in Git LFS no longer draws the large-file warning, and a file staged large and shrunk in the working tree afterwards still does

## 2026-12-23

### added

- manual: chapter 07, Spool Holder (LDO guide 7): the two spool holders, built on the bench in three steps
- manual: chapter 01, Extruder: Extruder V2 on the bench in 22 steps. the CAD holds Extruder V2 where LDO's guide 1 documents the kit's first extruder, so the chapter's steps are worked out from the CAD and from the Positron project's files, and its first note says so. the two motor screws go in before the bottom plate, and the final assembly tightens them through it
- manual: chapter 04, Bed V Holder (LDO guide 4): 4 steps
- manual: chapter 03, Z Drive (LDO guide 3): 18 steps. the supports printed into the main body and the tab under the outer housing are left out
- manual: chapter 05, Touch Panel (LDO guide 5): 10 steps. the board is one part of 3,344 solids and surface bodies
- manual: chapter 06, Toolhead (LDO guide 6): 9 steps, drawn as the toolhead sits on the printer, nozzle up
- manual: chapter 02, Z Column (LDO guide 2): 38 steps. the extruder is carried onto the column. the CAD has the Lip Spool Holder mod where the guide has the Z top stopper, and a Z endstop shim the guide does not have: both are drawn where the CAD has them, with a note
- manual: chapter 08, Base Plate (LDO guide 8): 79 steps, the printer itself. the motors, the side panels, the tensioner block and the front bumper are prepared on the bench and carried on, and the Z drive of chapter 03 is carried onto the plate
- manual: chapter 09, Final Assembly (LDO guide 9): 48 steps. the Z column, the toolhead, the bed V holder, the touch panel and the spool holders are carried onto the printer, and the printer is complete: every one of the 5,070 CAD bodies is drawn or left out with a reason
- manual: chapter 10, Folding (LDO guide 10): 11 steps that point at the parts each folding step handles. the page does not animate the fold
- records: `docs/transcripts/00-whole-model.md` accounts for every body of the CAD, and `docs/guide-findings.md` lists where LDO's guides disagree with themselves or with the CAD, with the questions for the Positron team
- docs: `README.md`, and the decisions and measurements of the build in `AGENTS.md`
- page: under every step, the guide, section and step it is based on, linked to that section of LDO's guide
- records: `docs/transcripts/07-spool-holder.md`, and `docs/writing-a-chapter.md` describes how a chapter is written and checked
- build: `tests/coverage.test.cjs` checks the whole manual: all ten guides, every installation step cited, every CAD instance accounted for, every bench-built part carried onto the printer, one finale. it passes when the last chapter is written
- build: the STEP reader repairs component names whose Chinese text the CAD export wrote in a broken encoding (`Z¶èÂÖ` is read as `Z惰轮`), and drops line breaks inside a name
- build: the STEP reader also draws surface bodies. 74 bodies of the circuit boards are surfaces and not solids, the mainboard's own board among them. the export reads as 3,435 unique bodies placed 5,070 times
- build: `npm run tree` prints the CAD product tree to `build/tree.txt`, with the number of solids in every branch
- build: `npm run guide` downloads LDO's ten guides into `build/guide/` for chapter authors (each page, its text, 378 pictures), and fails when a guide's step counts no longer match `tools/guides.cjs`. nothing of it goes into git
- build: a chapter leaves CAD instances out with a reason (`leaveOut`), and the build writes `build/accounting.json`: every CAD instance as drawn, left out, or not accounted for

### changed

everything below is against the Prusawire interactive manual this project is copied from (see `CREDITS.md`).

- chapters: a step names the section and the steps of LDO's guide it is based on (`guideSection`, `guideSteps`), in place of manual pages. `tools/guides.cjs` holds the ten guides with their step counts, and the build refuses a step that cites a step its guide does not have
- build: `tools/hardware-names.cjs` says which solids the simplifier works on: the Positron's hardware by name, and its bought-in assemblies (circuit boards, motors, fans, the hotend, rails) by their place in the CAD tree. 1,604 meshes go from 1.93 million to 0.64 million triangles. printed parts, machined plates and blocks, the extrusion and the panels keep full detail
- parts list: the part kinds are the Positron's. machined plates and blocks, standoffs, springs and glass are kinds of their own, and there are no rods, shims, belts or printed tools
- page: the notice names the page as Positron 3D's interactive manual. it is official Positron documentation, by the owner's word, and not LDO's
- page, exports, social recording: the Positron's name, links and credits. LDO's guides are named as the reference, and the CAD is credited under CC BY-SA 4.0. the source and canonical addresses in `tools/build-page.cjs` stay empty until the page has a home

### fixed

found by the review of the finished branch.

- build: the CAD name repair decodes a name as a whole or not at all. two accented Latin letters next to each other (`Größe`) were read as a Chinese character
- build: a body whose simplified mesh comes out empty keeps its CAD mesh. 1,972 thin markings on the circuit boards were counted as drawn and drew nothing, and the build now refuses an instance without triangles in the mesh it draws. the model file is 7.7 MiB
- build: the chapter loader refuses a cited guide step that is not a number, and `leaveOut` refuses an empty list
- page: the Configure panel described the build of the Prusawire. it names the Positron V3.2.2 build the CAD draws
- page: a note with a link ran off the step card, up to 694 px wide, and was cut mid-sentence. notes wrap inside the card
- page: the notice says that the page is not LDO's documentation
- build: `npm run guide` refuses a picture address that leads out of its pictures folder, and its exit code is tested: the command takes a file of guides and a folder, so the test runs it against a local server
