# one site for the interactive manuals: manuals.positron3d.com

Erik, 2026-12-24: the manuals are to live under one address of Positron 3D's own, in a new
repository of the Positron3D organisation that holds both built sites.

| manual | address | today |
|---|---|---|
| Positron V3.2 | https://manuals.positron3d.com/positron-32/ | https://erikbuild.github.io/positron32-interactive-manual/ |
| Prusawire 2026.R1 | https://manuals.positron3d.com/prusawire-r1/ | https://erikbuild.github.io/prusawire-interactive-manual/ |

**not started. waits for Erik's go, his answers below, and one DNS record only he can add.**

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

## open for Erik

| # | question | what Claude assumed |
|---|---|---|
| 1 | is `Positron3D/manuals` the name? | yes |
| 2 | do the two source repositories stay under `erikbuild`? | yes: only the built sites move |
| 3 | who commits in the Prusawire repository, where "only Erik commits" holds? | Claude prepares the change, Erik commits |
| 4 | what does the root page show? | the name, one line, and a link to each manual. no logo |
| 5 | the DNS record | Erik adds it in Cloudflare. Claude has no access there |

## what could go wrong

| risk | handling |
|---|---|
| GitHub issues the certificate only after the DNS record resolves, which can take up to an hour | the Positron folder is published and checked first at `positron3d.github.io/manuals/`. the custom domain follows |
| a publish from one manual removes the other's folder | the first test written: the other folder is byte for byte as before |
| the two manuals share one origin, so their saved settings share one store | their keys differ: `positron-v3-2-manual-v1` and `prusawire-2026-r1-manual-v1` |
| a viewer's settings saved at the old address do not come along | accepted. they are per address |
| the Prusawire repository has an unpushed commit of today (`be5fd6e`) | nothing is done there before Erik says how to treat it |

## steps

- [ ] Erik: the CNAME record `manuals` to `positron3d.github.io`, DNS only
- [ ] create `Positron3D/manuals`: `README.md`, `site/index.html`, `site/CNAME`
- [ ] here, tests first in `tests/publish-pages.test.cjs`, against scratch repositories, seen
      failing: the site lands in its folder, another manual's folder stays byte for byte, the
      root files come from `main:site/`, the branch stays one commit, a second publish drops
      files that are gone, and a branch that moved since the fetch refuses the push. the
      guards of today stay: the clean tree, `dist/index.html`, the untouched working tree
- [ ] `scripts/publish-pages.sh`, `npm run deploy`, `README.md`
- [ ] here, test first: the page names `https://manuals.positron3d.com/positron-32/` as its
      address. then `CANONICAL`
- [ ] `npm run build`, `npm test`, commit, `npm run deploy`
- [ ] Pages on for `Positron3D/manuals`. check the live folder against `dist/` and in headless
      Chrome. then the custom domain, and HTTPS once the certificate is there
- [ ] the forwarding page, test first in headless Chrome: an old address with a step lands on
      the new address with the same step. push it to this repository's `gh-pages`
- [ ] the Prusawire repository: the same script change and tests, `CANONICAL`, deploy to
      `/prusawire-r1/`, the forwarding page
- [ ] records: both READMEs, both `AGENTS.md`, both changelogs, the homepage of both source
      repositories, and `SPEC.md` decision 13 here
