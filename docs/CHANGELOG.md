# changelog

## 2026-12-23

### added

- build: the STEP reader repairs component names whose Chinese text the CAD export wrote in a broken encoding (`Z¶èÂÖ` is read as `Z惰轮`)
- build: `npm run tree` prints the CAD product tree to `build/tree.txt`, with the number of solids in every branch
