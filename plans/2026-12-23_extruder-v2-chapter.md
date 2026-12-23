# extruder v2 chapter: plan

**Decision, Erik, 2026-12-23:** the extruder in the CAD is Extruder V2, and chapter 01 is to
show how V2 is assembled. its steps and text are deduced, by an Opus 5.6 subagent at xhigh
effort, from the CAD and from what the Positron project publishes about V2.

this is an exception to spec decision 4 ("no instruction is invented") for the extruder only.
LDO's guide 1 documents the kit's first extruder, and nobody has written V2's assembly down:
the wiki's Extruder V2 page is four exploded views marked work in progress.

## decisions

| decision | reason | whose |
|---|---|---|
| chapter 01 follows the order in which Extruder V2 can physically be put together, not the order of guide 1 | Erik's call. guide 1's order does not work for V2 in one place: the motor screws sit above the bottom plate. (the work corrected an earlier reading: the guidler does go in with both plates on, from the back, turned open about 30 degrees) | Erik |
| the chapter says on the page that its steps are worked out from the CAD and are not LDO's | a reader has to know which instructions come from a guide and which are deduced | Claude's call |
| every step still cites a step of LDO's guide 1: the one that covers the same stage of the build | the engine requires a citation and the whole-manual test requires every guide step to be cited. a V2 step without a counterpart cites the stage it falls in, with a note that the guide does not have it. no engine change | Claude's call |
| what guide 9 does to the extruder (planetary gears, cover, motor) is adjusted in chapter 09 where V2 needs it | the two motor screws have their heads inside the main body, so they have to be in before the bottom plate closes it | Claude's call |
| sources: the CAD, the wiki's Extruder V2 page and its four views, the Extruder README and the V2 files of Positron3D/Positron. all CC BY-SA 4.0. text in our own words | the project's rule on wording stays | carried over |

## steps

- [x] the subagent deduces the order and the travel of every part from the CAD, checks each
      path against the solids already in place, and writes it up in the transcript: what is
      deduced, from what, and how sure
- [x] it rewrites `tools/chapters/01-extruder.cjs` and `docs/transcripts/01-extruder.md`,
      adjusts the extruder steps of `tools/chapters/09-final-assembly.cjs` and its transcript,
      and brings `docs/guide-findings.md` and `docs/transcripts/00-whole-model.md` in line
- [x] it renders and reads every snapshot of the changed steps
- [x] `npm run build && npm test`: everything passes, the whole-manual tests included
- [x] Claude reviews the snapshots and the text, records the exception in `SPEC.md` and
      `AGENTS.md`, and commits
