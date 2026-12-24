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

`f0e345c` was ported the same day on Erik's word: `plans/2026-12-24_lfs-size-warning.md`.

## steps

- [x] the switch: its six tests and the browser helper's `media` option first, seen failing for
      the missing switch: all six failed, on the switch being absent, a step still playing, the
      loop still moving, the confetti still falling and nothing stored
- [x] the switch: `src/app.js` and `src/page.html`, the tests seen passing: six of six
- [x] the switch: README display line, `docs/CHANGELOG.md`, `npm run build` (the model file is
      unchanged, `model-a44528f1e1.bin`), `npm test` 164 of 164, commit
- [x] the button: its two tests first, seen failing for the missing button: no button, and the
      loop still moving
- [x] the button: `src/app.js` and `src/page.html`, the tests seen passing: two of two, and the
      switch's six
- [x] the button: README display line, `docs/CHANGELOG.md`, `npm run build` (the model file is
      unchanged, `model-a44528f1e1.bin`), `npm test` 166 of 166, a look at the top bar in a
      screenshot, commit. the top bar keeps one row on a 1400 px desktop, light and dark

## the phone top bar

measured in headless Chrome on the built page, with the button and with it hidden:

| page width | top bar with the button | without it |
|---|---|---|
| 360 and 375 px | 96 px, two rows | 96 px, two rows |
| 390 and 412 px | 96 px, two rows: the light/dark button alone on the second | 56 px, one row |
| 430 px | 56 px, one row | 56 px, one row |

so on phones 390 to 412 px wide the button costs a second row of 40 px. nothing is covered.
the Prusawire page has two rows at 390 px with or without the button, so the question did not
come up there. left as ported: whether to win the row back is the owner's call.

Erik, 2026-12-24: "leave it". the second row stays.

## the front page assembled

Erik, 2026-12-24: "port that third reduce motion over". the Prusawire manual's `6e7fcd2`, made
after the two above were ported: with Reduce motion on, the front page loop waits on its first
frame, the assembled printer at 0% spacing, where it showed the exploded view at 70%. its
design is in `plans/2026-12-24_front-page-assembled.md` there.

- [x] its tests first: five seen failing for the reason named (Spacing 70 or mid-loop where 0 is
      wanted, the drawing not the one at no spacing), and the guard for a spacing the viewer
      has set passing, as there
- [x] `src/app.js`: the same lines as the Prusawire commit but for "the finale" in a comment.
      twelve of twelve Reduce motion tests pass
- [x] README display line, `docs/CHANGELOG.md`, `npm run build`, `npm test`, commit
