# todo

open items to pick up later, newest first. an item is checked off when it is done, with the
commit that did it.

- [ ] **which Z endstop shim builders print.** asked on 2026-12-24, and Erik has no answer yet.
      the optional shim of `zcol-shim` exists as two bodies that are the same part in two
      thicknesses:

      | | plate | height over all | top end of the flange | dated |
      |---|---|---|---|---|
      | the CAD's `z_endstop_shim`, which the page draws | 0.4 mm | 4.4 mm | square | CAD export of 2026-01-26 |
      | the repository's `Z_Endstop_Shim - 1x - Accent - V1.0` (experimental parts, Z Column) | 0.8 mm | 4.8 mm | tapered over 3 mm | committed 2024-09-12 |

      outline (30.9 x 33.6 mm), the four 3.0 mm holes and the flange (1.2 mm wide, 4.0 mm above
      the plate) are the same. the page names no file to print today: it links to the folder.
      - if the repository's V1.0 is the one: `zcol-shim` names that file
      - if the CAD's is the one: its STL has to be exported to the Positron repository first,
        and `zcol-shim` names it then
      - either way: question 8 in `docs/guide-findings.md` and "which shim" in
        `docs/transcripts/02-z-column.md` are answered, and this box is checked
      still to confirm in the same step, because they are Claude's reasoning from the CAD and
      not Erik's words: that the builder can only judge the shim once the extruder is on the
      column, and that fitting it later means taking the bed carriage block off again
