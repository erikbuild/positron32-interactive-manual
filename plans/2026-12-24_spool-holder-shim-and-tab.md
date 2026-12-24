# spool holder, shim and tab: plan

**Decisions, Erik, 2026-12-24**, on the three CAD parts that no guide covers:

| part | Erik's answer | what it means for the page |
|---|---|---|
| the tab under the Z drive outer housing | "that tab is support to remove" | the step that first handles the housing tells the builder to remove it. the tab stays undrawn |
| the Z endstop shim | "an optional part", "for if your z endstop is not touching the side of the z carriage" | its step says that it is optional and when it is needed. the shim stays drawn, as in the CAD |
| the Lip Spool Holder | "yes do the spool holder" | it is part of V3.2.2, and the page shows how it is put together. its steps are deduced from the CAD, as the extruder's are |

## decisions

| decision | reason | whose |
|---|---|---|
| the steps that build the Lip Spool Holder are a second exception to "a step never says more than the guide and the CAD support", after chapter 01 | nobody has written its assembly down: the repository's README lists the parts and no steps | Erik's call |
| they are deduced by an Opus 5.6 subagent at xhigh effort, with the method of the extruder chapter: every part's way is checked against the solids in place | Erik asked for that method for the extruder, and agreed to "the way the extruder's is" for the holder | Erik's call |
| the holder's steps say on the page that they are worked out from the CAD and are not LDO's, and they cite guide 2's steps for the Z top stopper (1.2 and 2.10), the part the holder replaces | a reader has to know which instructions come from a guide. the engine requires a citation | Claude's call, as in chapter 01 |
| the shim's step says where the builder can first tell whether it is needed, and what fitting it later takes | the endstop is on the extruder, which goes onto the column at the end of chapter 02. the shim lies under the bed carriage block with the block's four screws through it (CAD). without this the word "optional" leaves the builder guessing | Claude's call, to be confirmed by Erik |
| which shim file to print stays an open question | the CAD's body (485 mm³) is not the repository's `Z_Endstop_Shim V1.0` (813 mm³) | open |
| chapter content is checked as before: the build's catalog checks, the whole-manual tests, and every changed step's snapshot read | a test per sentence would restate the chapter. the tests on stranded parts, accounting, citations and the walk through every step cover the new steps | carried over |

## steps

- [x] the tab: `zdrv-prep-housing` tells the builder to break the support off, its note says
      why, the reason it is left out says "support". transcript 03 and the findings follow
- [x] the shim: `zcol-shim` is worded as an optional step, with when it is needed and how to
      tell. `zcol-extruder-screws` gets the check. transcript 02 and the findings follow
- [x] the spool holder: the subagent measures the holder in the CAD and against the
      repository's files, deduces the order and each part's way, and writes it up in
      transcript 02: what is deduced, from what, and how sure
- [x] it replaces `zcol-cap` in `tools/chapters/02-z-column.cjs` with the steps that build
      the holder and put it on the column, and reads every snapshot of the changed steps
- [x] `npm run build && npm test`: everything passes
- [x] Claude reviews the snapshots and the text, records the second exception in `SPEC.md`,
      `AGENTS.md` and `docs/writing-a-chapter.md`, brings the counts and the changelog in
      line, and commits
