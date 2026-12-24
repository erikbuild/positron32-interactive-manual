# one site for the interactive manuals: manuals.positron3d.com

Erik, 2026-12-24: the manuals are to live under one address of Positron 3D's own, in a new
repository of the Positron3D organisation that holds both built sites.

| manual | address | today |
|---|---|---|
| Positron V3.2 | https://manuals.positron3d.com/positron-32/ | https://erikbuild.github.io/positron32-interactive-manual/ |
| Prusawire 2026.R1 | https://manuals.positron3d.com/prusawire-r1/ | https://erikbuild.github.io/prusawire-interactive-manual/ |

**Erik, 2026-12-24: "Go, and yes" to the name, "CNAME is done", and "let's start with just the positron and we'll add in Prusawire after once I'm happy with it".** the Prusawire followed the same day, on his word.

## what was found, 2026-12-24

- `positron3d.com` has its DNS at Cloudflare. the organisation's sites are GitHub Pages sites
  with a custom domain and a DNS-only record: `wiki.`, `prusawire.`, `cad.` and
  `configurator.positron3d.com` all point at `positron3d.github.io`
- `manuals.positron3d.com` has no DNS record, and `Positron3D/manuals` does not exist
- members of the organisation may create public repositories, so Erik's login can create it
- GitHub Pages serves one custom domain from one repository, and that repository's folders
  are the paths under it. no Cloudflare rule or Worker is needed. Cloudflare's rules could not
  do it on a plan below Enterprise: the Host header and DNS overrides are Enterprise-only
- both pages ask for their model file by a relative address, so they work in any folder

## design

| part | what |
|---|---|
| repository | `Positron3D/manuals`, public |
| its `main` | `README.md` and `site/`: the page at the root of the site, which lists the manuals, and `CNAME`. ordinary history |
| its `gh-pages` | the site as served, always one commit: the files of `main:site/` at the root, `.nojekyll`, and one folder per manual |
| Pages | source `gh-pages` at `/`, custom domain `manuals.positron3d.com`, HTTPS enforced once GitHub has issued the certificate |
| DNS | a CNAME record `manuals` to `positron3d.github.io`, DNS only, as for the organisation's other sites |
| a manual's publish | `npm run deploy` runs the tests, then `scripts/publish-pages.sh` fetches the site repository, puts `dist/` in the manual's folder, takes the root files from `main:site/`, keeps every other folder as it is, writes one commit without a parent and pushes it. the push is refused if the branch moved since the fetch, so two publishes at once cannot lose one |
| the page | `CANONICAL` in `tools/build-page.cjs` becomes the new address. `REPO_URL` stays: the source does not move |
| the old addresses | each manual's own `gh-pages` branch gets a small page that forwards to the new address and keeps the step (`#feet-tnuts`). it is pushed once and then left alone |

## decisions

| decision | reason | whose |
|---|---|---|
| a repository of its own, not a folder under `positron.positron3d.com` | Erik's call, 2026-12-24. one address for every manual, and nothing else has to live at its root | Erik |
| `manuals.positron3d.com`, with `/positron-32` and `/prusawire-r1` | Erik's words. first `interactive-manuals.` and `/prusawire` | Erik |
| the site branch stays one commit | as decided for the Prusawire page: a publish adds 8 to 10 MB that do not compress, and the history would grow by that much each time | carried over |
| the manuals push the built files themselves, no workflow in the site repository | the site can only be built on the machine that has the STEP, and the Prusawire plan chose "no workflow". rejected: a Pages workflow that collects a branch of each manual, which needs a trigger and a second branch per manual | Claude's call |
| the root page's source is in `main:site/` of the site repository, and every publish copies it | a page that exists only on a branch that is rewritten has no history. rejected: editing it on `gh-pages` directly | Claude's call |
| the old addresses forward | the Prusawire address has been public since 2026-12-18, and a viewer has written in about it. without a forward the old pages go stale or dead | Claude's call |
| the publish script is changed here first and ported to the Prusawire repository | commits are approved here. `AGENTS.md`: a fix made in one manual is ported to the other | carried over |

## answered by Erik

| # | question | answer |
|---|---|---|
| 1 | is `Positron3D/manuals` the name? | yes |
| 2 | do the two source repositories stay under `erikbuild`? | not objected to: they stay |
| 3 | who commits in the Prusawire repository, where "only Erik commits" holds? | open: the Prusawire follows once he is happy with the Positron |
| 4 | what does the root page show? | not objected to: the name, one line, and a link to each manual. no logo |
| 5 | the DNS record | done by Erik. it resolved at Cloudflare's own servers and at 1.1.1.1 and 8.8.8.8 before the publish |

## rulings made while building

| ruling | why | what it costs if wrong |
|---|---|---|
| the commit is made in a scratch repository, not in the manual's own | the other manuals' files would land in this repository's objects otherwise. a test holds its references and its object count still | one fetch of the whole site branch per publish, about 10 MB per manual |
| `site/` of the site repository holds files only, and the publish refuses a folder there | every folder at the root of the site can then be taken for a manual's and carried over. no list of manuals is needed | a root page that wants a folder of pictures needs the rule changed |
| a folder is a plain lowercase name | the publish replaces everything under it | a folder with a capital or a dot is refused |
| the published commit carries the identity the manual's repository is configured with | as before, when the commit was made in that repository | none seen |
| the page at the first address is `src/moved.html`, pushed once by hand | it never changes after that. a script for one push is not worth its tests | a second push, should the address change again, repeats the commands recorded below |
| the site repository has no tests | it holds one static page and a `CNAME`. the publish tests here cover how its `site/` reaches the site | a broken link on the root page is found by eye. to be said to Erik |

## the review

a reviewer with a fresh context read the publish script and its tests after the first publish
and tried it against scratch repositories. fixed, each with a test seen failing first:

| finding | what the script does now |
|---|---|
| a listing of the site branch that failed passed for an empty one: the publish went through without the other manuals' folders and said "published". reached only with a git made to fail | every answer of git is kept before it is used, so a command that fails stops the publish |
| a failed question for the branch passed for "no branch yet", and the refused push then blamed another publish. the branch was asked for by the end of its name, so a branch `backup/gh-pages` counted | the branch is asked for by its full name, and a failure stops the publish |
| a folder at the root of the site with a name git quotes (`café`), or a gitlink there, stopped every publish | the root is put together from git's own listing, entry by entry: everything that is not a file stays, whatever its name |
| `site` as a file on `main` ended in git's own error | the publish refuses with its own message |
| a file in `site/` with the name of a folder of the site was dropped without a word | the publish refuses and names it |
| a `.nojekyll` in `site/` would have been listed twice | the marker is added only when `site/` has none |
| no test for: the lease on a first publish, more than one other folder, a file of `dist/` that an ignore rule names, the folder of `npm run deploy` against the page's address | tests for each. the last one keeps a port to another manual from publishing over this one's folder |

each of 11 breakages of these guards fails a test. left as they are, all minor:

- `dist/` is not published byte for byte under a `core.autocrlf` of the user or a
  `.gitattributes` in `dist/`. a git repository inside `dist/` is published as a link without
  its files, a symbolic link as a link, and an empty folder not at all. none of this occurs
  with the two files of today's `dist/`
- `GIT_DIR`, `GIT_WORK_TREE` and `GIT_OBJECT_DIRECTORY` of the caller are inherited
- with `status.showUntrackedFiles=no` an untracked file does not stop the publish, and a
  `git status` that fails reads as a clean tree. both are older than this change
- a relative path to the site repository is read from the root of this repository
- a pre-push hook of the user's own runs for the publish's push
- if `main` of the site repository changes and another manual publishes inside one publish, the
  root is the older one until the next publish
- nothing tests that the scratch folder is removed, nor the forwarding page's refresh for a
  browser without scripts

## what could go wrong

| risk | handling |
|---|---|
| GitHub issues the certificate only after the DNS record resolves, which can take up to an hour | the Positron folder is published and checked first at `positron3d.github.io/manuals/`. the custom domain follows |
| a publish from one manual removes the other's folder | the first test written: the other folder is byte for byte as before |
| the two manuals share one origin, so their saved settings share one store | their keys differ: `positron-v3-2-manual-v1` and `prusawire-2026-r1-manual-v1` |
| a viewer's settings saved at the old address do not come along | accepted. they are per address |
| the Prusawire repository has an unpushed commit of today (`be5fd6e`) | nothing is done there before Erik says how to treat it |

## steps

- [x] Erik: the CNAME record `manuals` to `positron3d.github.io`, DNS only
- [x] create `Positron3D/manuals`: `README.md`, `site/index.html`, `site/CNAME`. its `main` is
      at `92e07d2`. a checkout is at `/Users/erik/Code/Positron3D-manuals` on Erik's Mac
- [x] here, tests first in `tests/publish-pages.test.cjs`, against scratch repositories, seen
      failing: 11 of 13 failed against the script as it was, the two guards it already had
      passed. each of 9 breakages of the changed script fails a test
- [x] `scripts/publish-pages.sh`, `npm run deploy`, `README.md`
- [x] here, test first: the page names `https://manuals.positron3d.com/positron-32/` as its
      address, seen failing on the first address. then `CANONICAL`
- [x] `npm run build`, `npm test` 182 of 182, commits `d674d47` and `b7e531e`, `npm run deploy`
- [x] the review, above: fixed test-first, `npm test` 190 of 190, commit `655e184`, and a second
      `npm run deploy` with the fixed script, onto a branch that already held the folder. the
      site branch is one commit, `f0d61d7`, "publish positron-32 built from 655e184"
- [x] Pages for `Positron3D/manuals`: GitHub turned it on when the branch arrived and took the
      custom domain from `CNAME`. the certificate was approved within a quarter of an hour, and
      HTTPS is enforced. the live folder is byte-identical to `dist/` (`index.html` 472,388
      bytes, `model-a44528f1e1.bin` 8,086,680 bytes). in headless Chrome it loads and draws the
      model, shows 245 steps and opens `#zcol-holder-screws`, no page errors. the root page is
      byte-identical to `site/index.html`. `http:`, the address without its last slash and
      `positron3d.github.io/manuals/positron-32/` all answer 301 to the address
- [x] the forwarding page, test first in headless Chrome: seen failing for the missing page, and
      again with the step left out. pushed to this repository's `gh-pages` as its only commit,
      `b465f36`, with the commands below. in headless Chrome
      `https://erikbuild.github.io/positron32-interactive-manual/#zcol-cap` lands on
      `https://manuals.positron3d.com/positron-32/#zcol-cap` and shows that step
- [x] records here: README, `AGENTS.md`, changelog, `SPEC.md` decision 13, and the homepage of
      `erikbuild/positron32-interactive-manual`
- [x] the Prusawire repository. Erik, 2026-12-24: "add in the prusawire now, you can commit
      there". the same script and tests, its address and folder `prusawire-r1`, a line on the
      root page and a row in the site repository's README (`29444db` there), the forwarding
      page, its records: `e3ac9dc`, `f2c1bfe` and its own plan there. its publish left this
      manual's folder the same tree, `ea564a9`, and the site branch one commit, `d6fb45f`.
      both live folders are byte-identical to their builds, the root page lists both, and both
      first addresses forward with the step

## the forwarding page's push

run once, in this repository, from a clean `main`. zsh reads `$commit:r` as "without its
extension", so the name is in braces:

```sh
export GIT_INDEX_FILE="$(mktemp -u)"
git update-index --add --cacheinfo "100644,$(git rev-parse HEAD:src/moved.html),index.html"
git update-index --add --cacheinfo "100644,$(git hash-object -w --stdin </dev/null),.nojekyll"
commit=$(git commit-tree "$(git write-tree)" -m "chore: forward the first address to manuals.positron3d.com")
rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
git push --force origin "${commit}:refs/heads/gh-pages"
```
