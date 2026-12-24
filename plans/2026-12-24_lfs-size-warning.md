# pre-commit: measure a staged file's size in the index, ported from the Prusawire manual

Erik asked on 2026-12-24 to port the Prusawire manual's fix `f0e345c`. the cause and the
decisions are in `plans/2026-12-23_lfs-size-warning.md` there and are not repeated here.

## the defect here

the pre-commit hook's large-file check measures the file in the working tree with `wc -c`.
the STEP export in `source/` is in Git LFS: git holds its pointer of some 130 bytes, and the
working tree holds 398 MB. so a commit that stages a new export draws "consider git lfs or
.gitignore" although the file is in LFS. the hook's other checks read the staged blob.

## what is ported

| file | change |
|---|---|
| `scripts/pre-commit` | check 3 measures the staged blob with `git cat-file -s ":0:$file"`, and its `[ -f "$file" ]` guard goes |
| `tests/repo-config.test.cjs` | three tests: a staged file over 2 MB draws the warning, a large file staged through Git LFS draws none, and a file staged large and shrunk in the working tree afterwards still draws it |

`scripts/pre-commit` and the test helpers are the same here as in the Prusawire repository
before its fix, so both hunks apply as they are.

## steps

- [x] the three tests first. the first describes what the hook already does and passes. the
      other two seen failing: the LFS file drew the warning, the shrunk file drew none
- [x] the check in `scripts/pre-commit`, the three tests seen passing
- [x] `docs/CHANGELOG.md`, the note in `plans/2026-12-24_reduce-motion.md` that this fix was
      left out, `npm test` 169 of 169
- [x] `make install-hooks`, so this clone's hook is the fixed one, then commit
