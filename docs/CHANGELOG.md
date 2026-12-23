# changelog

## 2026-12-23

### added

- build: the STEP reader repairs component names whose Chinese text the CAD export wrote in a broken encoding (`Z¶èÂÖ` is read as `Z惰轮`), and drops line breaks inside a name
- build: `npm run tree` prints the CAD product tree to `build/tree.txt`, with the number of solids in every branch
- build: a chapter leaves CAD instances out with a reason (`leaveOut`), and the build writes `build/accounting.json`: every CAD instance as drawn, left out, or not accounted for

### changed

everything below is against the Prusawire interactive manual this project is copied from (see `CREDITS.md`).

- chapters: a step names the section and the steps of LDO's guide it is based on (`guideSection`, `guideSteps`), in place of manual pages. `tools/guides.cjs` holds the ten guides with their step counts, and the build refuses a step that cites a step its guide does not have
