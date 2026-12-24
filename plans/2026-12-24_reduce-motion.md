# page: Reduce motion, ported from the Prusawire manual

Erik asked on 2026-12-24 to pull in the two Reduce motion changes made to the Prusawire
interactive manual that day. `AGENTS.md` says how: a fix made in one manual is ported to the
other by diffing against the copy point `9d65b66`.

## what is ported

| Prusawire commit | what it adds | its design |
|---|---|---|
| `0089829` | a *Reduce motion* switch in the Display panel | `plans/2026-12-24_reduce-motion.md` there |
| `44ce572` | a Reduce motion button in the top bar, left of the light/dark button | `plans/2026-12-24_motion-topbar-button.md` there |

with Reduce motion on, each step opens assembled, the camera jumps to each step's view, the
front page does not loop, and the finale does not turn the printer or drop confetti. Replay
still plays a step's move. it starts at the system's reduce-motion setting, both controls set
one choice, and *Reset everything* keeps it. the design and its reasons are in the two
Prusawire plans and are not repeated here.

## what differs here

| difference | reason |
|---|---|
| the tests read the saved choice under `positron-v3-2-manual-v1` | this page's preference key |
| the finale test opens the step marked `finale`, and the wording says "the finale" where the Prusawire's says "the last step" | here the Folding chapter follows the finale |
| the header of `tests/e2e.test.cjs` does not name a parts list count | that test belongs to Prusawire commit `93546a7`, which is not ported |
| the hunks are applied by hand to `src/` and `tests/e2e.test.cjs`, and as a patch to `tests/support/` | `src/` and the e2e test differ from the copy point, `tests/support/` does not |
| two commits, as in the Prusawire repository | the two manuals stay comparable commit by commit |

## not ported

two fixes made to the Prusawire manual since the copy point are left alone, because they were
not asked for: `93546a7` (the parts list counts a reused tool or supply once) and `f0e345c`
(the pre-commit hook measures a staged file's size in the index). the commits that record a
publish in a plan have nothing to record here.

## steps

- [x] the switch: its six tests and the browser helper's `media` option first, seen failing for
      the missing switch: all six failed, on the switch being absent, a step still playing, the
      loop still moving, the confetti still falling and nothing stored
- [x] the switch: `src/app.js` and `src/page.html`, the tests seen passing: six of six
- [x] the switch: README display line, `docs/CHANGELOG.md`, `npm run build` (the model file is
      unchanged, `model-a44528f1e1.bin`), `npm test` 164 of 164, commit
- [ ] the button: its two tests first, seen failing for the missing button
- [ ] the button: `src/app.js` and `src/page.html`, the tests seen passing
- [ ] the button: README display line, `docs/CHANGELOG.md`, `npm run build`, `npm test`, a look
      at the top bar in a screenshot, commit
