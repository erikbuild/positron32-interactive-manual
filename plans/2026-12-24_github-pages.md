# github pages: publish the manual and make the repository public

Erik, 2026-12-24: "make it public, publish under github pages for now". the manual is served
from GitHub Pages at https://erikbuild.github.io/positron32-interactive-manual/ and the
repository `erikbuild/positron32-interactive-manual` is public. this is task 20 of
`plans/2026-12-23_positron-interactive-manual.md`.

the way of publishing is the Prusawire manual's and came with the copy: `npm run deploy` runs
the tests and `scripts/publish-pages.sh` pushes `dist/` as the only commit of `gh-pages`. its
reasons are in `plans/2026-12-18_github-pages.md` there.

## decisions

| decision | reason |
|---|---|
| the repository is `erikbuild/positron32-interactive-manual` | owner's call, asked on 2026-12-24. rejected: the `Positron3D` organisation, of which the owner is a member. the Prusawire manual is under the same account. a transfer later changes the page's address |
| "for now" | the owner's words. the address may move, so it is named in one place for the page (`REPO_URL` and `CANONICAL` in `tools/build-page.cjs`) and in the README |
| the notice on the front page names two exceptions to "where the two differ, follow the guide": Extruder V2 and the Lip Spool Holder | owner's call, asked on 2026-12-24. LDO's guides do not cover either, and chapters 01 and 02 differ from them on purpose. without the exceptions the page sends a builder with Extruder V2 to LDO's guide for the first extruder |
| `main` is fast-forwarded to `wip/positron-manual` and pushed | the branch holds the whole manual, 41 commits ahead of `main`, which has only the spec and the plan |
| the STEP export goes to GitHub with the repository, in Git LFS | decided with the spec: `source/` is in LFS as in the Prusawire repository |

## what becomes public

checked before the push: 126 tracked files. no picture and no sentence of LDO's. the only
image is the page's own icon. commits carry the author address that the Prusawire repository
already shows. `docs/guide-findings.md` and the transcripts, which list where LDO's guides
differ from the CAD and from themselves, become public with the rest.

## steps

- [x] tests first, seen failing: the notice names the two exceptions, and the page links to its
      repository, to its issues and names its own address. both failed: the notice ended at
      "follow the guide", and the page had no repository link
- [x] `src/page.html` (the notice), `REPO_URL` and `CANONICAL` in `tools/build-page.cjs`
- [x] `README.md`, `AGENTS.md` shared memory, `SPEC.md`, `docs/CHANGELOG.md`. `CREDITS.md` also
      names the exception the Positron repository makes for its PCBs, whose 3D models are in
      the STEP
- [x] `npm run build` (the model file is unchanged, `model-a44528f1e1.bin`), `npm test` 170 of
      170, commit
- [x] fast-forward `main`, create the public repository, push `main` with the LFS object, set
      the repository's description and homepage. `main` is at `c9a1827`. the checkout of `main`
      left the LFS pointer in `source/`, as `.lfsconfig` makes it: the STEP was put back from
      the local LFS store with `git -c lfs.fetchexclude="" lfs checkout`
- [x] `npm run deploy` (170 of 170), the site built from `c9a1827`. GitHub turned Pages on by
      itself when the branch arrived: source `gh-pages` at `/`, HTTPS enforced
- [x] check the live page and its model file over https against `dist/`: both byte-identical
      (`index.html` 471,805 bytes, `model-a44528f1e1.bin` 8,086,680 bytes). in headless Chrome
      the live page loads and draws the model, shows 245 steps, the notice with its two
      exceptions and the links to the repository and its issues, and opens
      `#zcol-holder-screws`. no page errors
- [x] record the publish here
