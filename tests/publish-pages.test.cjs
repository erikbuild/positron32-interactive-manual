// ABOUTME: Tests the publish of dist/ into a folder of the site repository's gh-pages branch, against scratch
// ABOUTME: repositories on disk: what the branch holds, what stays, that it is one commit, and when the publish refuses.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync, spawnSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PUBLISH = path.join(__dirname, '..', 'scripts/publish-pages.sh');
const FOLDER = 'positron-32';

// A git that reads none of the machine's configuration, so identity, signing and hooks are the same everywhere.
const HERMETIC_ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'test',
  GIT_COMMITTER_EMAIL: 'test@example.com'
};

const git = (args, cwd, env = HERMETIC_ENV) => execFileSync('git', args, {cwd, env, encoding: 'utf8'}).trim();

// Runs the publish in a directory and returns its exit status and everything it printed.
function publish(cwd, args, env = HERMETIC_ENV) {
  const result = spawnSync('bash', [PUBLISH, ...args], {cwd, env, encoding: 'utf8'});
  return {status: result.status, out: result.stdout + result.stderr};
}

// Writes files under a directory, creating the folders they need.
function write(dir, files) {
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), {recursive: true});
    fs.writeFileSync(path.join(dir, name), content);
  }
}

const ROOT = {'README.md': 'the manuals\n', 'site/index.html': '<!doctype html><title>manuals</title>\n', 'site/CNAME': 'manuals.example.com\n'};

// The site repository: a bare repository whose main holds the root of the site in site/. `siteWork` is a
// checkout of it for changing main. `work` is a manual's repository with one commit that ignores dist/, as
// this one does. All are removed when the test ends.
function repositories(t, root = ROOT) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'publish-pages-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  const site = path.join(dir, 'site.git'), siteWork = path.join(dir, 'site-work'), work = path.join(dir, 'work');
  git(['init', '--quiet', '--bare', '--initial-branch=main', site], dir);
  git(['init', '--quiet', '--initial-branch=main', siteWork], dir);
  write(siteWork, root);
  git(['add', '--all'], siteWork);
  git(['commit', '--quiet', '-m', 'docs: start'], siteWork);
  git(['remote', 'add', 'origin', site], siteWork);
  git(['push', '--quiet', 'origin', 'main'], siteWork);
  git(['init', '--quiet', '--initial-branch=main', work], dir);
  write(work, {'.gitignore': 'dist/\n', 'README.md': 'the manual\n'});
  git(['add', '--all'], work);
  git(['commit', '--quiet', '-m', 'docs: start'], work);
  return {dir, site, siteWork, work};
}

const SITE = {'dist/index.html': '<!doctype html><title>manual</title>\n', 'dist/model-0123456789.bin': 'model\n'};
const ROOT_FILES = ['.nojekyll', 'CNAME', 'index.html'];

// The files a branch of a repository holds, sorted.
const filesOn = (repository, branch) => git(['ls-tree', '-r', '--name-only', branch], repository).split('\n').sort();
// The number of commits a branch of a repository holds.
const commitsOn = (repository, branch) => Number(git(['rev-list', '--count', branch], repository));
// Whether the site repository has the branch the site is served from.
const hasSiteBranch = site => git(['branch', '--list', 'gh-pages'], site) !== '';

test('the publish puts dist/ in its folder on gh-pages of the site repository, as a single commit with Jekyll turned off', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'positron-32/index.html', 'positron-32/model-0123456789.bin']);
  assert.equal(git(['show', 'gh-pages:positron-32/index.html'], site), '<!doctype html><title>manual</title>');
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the root of the site is site/ of the site repository\'s main as it is at each publish', t => {
  const {site, siteWork, work} = repositories(t);
  write(work, SITE);
  assert.equal(publish(work, [site, FOLDER]).status, 0);
  const atFirst = {index: git(['show', 'gh-pages:index.html'], site), cname: git(['show', 'gh-pages:CNAME'], site)};
  fs.rmSync(path.join(siteWork, 'site/CNAME'));
  write(siteWork, {'site/index.html': '<!doctype html><title>manuals, two of them</title>\n', 'site/404.html': 'not here\n'});
  git(['add', '--all'], siteWork);
  git(['commit', '--quiet', '-m', 'docs: list two manuals'], siteWork);
  git(['push', '--quiet', 'origin', 'main'], siteWork);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.deepEqual(atFirst, {index: '<!doctype html><title>manuals</title>', cname: 'manuals.example.com'});
  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), ['.nojekyll', '404.html', 'index.html', 'positron-32/index.html', 'positron-32/model-0123456789.bin']);
  assert.equal(git(['show', 'gh-pages:index.html'], site), '<!doctype html><title>manuals, two of them</title>');
});

test('the publish leaves another manual\'s folder as it is', t => {
  const {site, work} = repositories(t);
  write(work, {'dist/index.html': '<!doctype html><title>the other manual</title>\n', 'dist/model-ffffffffff.bin': 'the other model\n'});
  assert.equal(publish(work, [site, 'prusawire-r1']).status, 0);
  const other = git(['rev-parse', 'gh-pages:prusawire-r1'], site);
  fs.rmSync(path.join(work, 'dist'), {recursive: true});
  write(work, SITE);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.equal(git(['rev-parse', 'gh-pages:prusawire-r1'], site), other);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'positron-32/index.html', 'positron-32/model-0123456789.bin', 'prusawire-r1/index.html', 'prusawire-r1/model-ffffffffff.bin']);
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the publish names the folder and the commit the site was built from', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  const built = git(['rev-parse', '--short', 'HEAD'], work);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.equal(git(['log', '-1', '--format=%s', 'gh-pages'], site), `chore: publish positron-32 built from ${built}`);
  assert.match(out, new RegExp(`published positron-32 built from ${built} to gh-pages`));
});

test('a second publish replaces the folder and gh-pages stays one commit', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  assert.equal(publish(work, [site, FOLDER]).status, 0);
  fs.rmSync(path.join(work, 'dist'), {recursive: true});
  write(work, {'dist/index.html': '<!doctype html><title>manual, rebuilt</title>\n', 'dist/model-abcdefabcd.bin': 'model\n'});

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'positron-32/index.html', 'positron-32/model-abcdefabcd.bin']);
  assert.equal(commitsOn(site, 'gh-pages'), 1);
});

test('the publish is refused when gh-pages changed after it was read, and what the other publish put there stays', t => {
  const {dir, site, work} = repositories(t);
  write(work, SITE);
  assert.equal(publish(work, [site, FOLDER]).status, 0);
  // Another publish that lands while this one is being made: a git that moves the branch just before the
  // first push it is asked for, and is git in everything else.
  const other = git(['commit-tree', 'main^{tree}', '-m', 'chore: publish prusawire-r1'], site);
  const realGit = execFileSync('bash', ['-c', 'command -v git'], {encoding: 'utf8'}).trim();
  const bin = path.join(dir, 'bin');
  write(bin, {git: `#!/usr/bin/env bash
for arg in "$@"; do
  if [ "$arg" = push ] && [ ! -e "${dir}/pushed" ]; then
    touch "${dir}/pushed"
    "${realGit}" --git-dir="${site}" update-ref refs/heads/gh-pages ${other}
  fi
done
exec "${realGit}" "$@"
`});
  fs.chmodSync(path.join(bin, 'git'), 0o755);

  const {status, out} = publish(work, [site, FOLDER], {...HERMETIC_ENV, PATH: `${bin}:${process.env.PATH}`});

  assert.equal(status, 1, out);
  assert.match(out, /nothing was published/);
  assert.equal(git(['rev-parse', 'gh-pages'], site), other);
});

test('the publish leaves the manual\'s repository as it was: its branch, index, working tree, references and objects', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  const state = () => ({
    head: git(['rev-parse', 'HEAD'], work), branch: git(['branch', '--show-current'], work), status: git(['status', '--porcelain'], work),
    references: git(['for-each-ref'], work), objects: git(['count-objects', '-v'], work)
  });
  const before = state();

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(state(), before);
  assert.equal(before.branch, 'main');
});

test('the published commit carries the identity of the manual\'s repository', t => {
  const {site, work} = repositories(t);
  write(work, SITE);
  git(['config', 'user.name', 'the manual\'s author'], work);
  git(['config', 'user.email', 'author@example.com'], work);
  const {GIT_AUTHOR_NAME, GIT_AUTHOR_EMAIL, GIT_COMMITTER_NAME, GIT_COMMITTER_EMAIL, ...withoutIdentity} = HERMETIC_ENV;

  const {status, out} = publish(work, [site, FOLDER], withoutIdentity);

  assert.equal(status, 0, out);
  assert.equal(git(['log', '-1', '--format=%an <%ae> / %cn <%ce>', 'gh-pages'], site), 'the manual\'s author <author@example.com> / the manual\'s author <author@example.com>');
});

test('the publish refuses when dist/index.html is missing and pushes nothing', t => {
  const {site, work} = repositories(t);

  const {status, out} = publish(work, [site, FOLDER]);

  assert.equal(status, 1, out);
  assert.match(out, /dist\/index\.html is missing/);
  assert.equal(hasSiteBranch(site), false);
});

test('the publish refuses a working tree with uncommitted or untracked files and pushes nothing', t => {
  for (const change of [{'README.md': 'the manual, edited\n'}, {'tools/chapters/19-extra.cjs': 'module.exports = {};\n'}]) {
    const {site, work} = repositories(t);
    write(work, {...SITE, ...change});

    const {status, out} = publish(work, [site, FOLDER]);

    assert.equal(status, 1, out);
    assert.match(out, /uncommitted changes/);
    assert.equal(hasSiteBranch(site), false);
  }
});

test('the publish refuses without a site repository and a plain folder name, and pushes nothing', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  for (const args of [[], [site], [site, ''], [site, '.'], [site, '..'], [site, '../elsewhere'], [site, 'a/b'], [site, '-x'], [site, 'Positron 32'], [site, FOLDER, 'more']]) {
    const {status, out} = publish(work, args);

    assert.equal(status, 2, `${JSON.stringify(args.slice(1))}: ${out}`);
    assert.match(out, /usage: scripts\/publish-pages\.sh <site repository> <folder>/);
  }
  assert.equal(hasSiteBranch(site), false);
});

test('the publish refuses a site repository whose main has no site/ folder, or has a folder in it, and pushes nothing', t => {
  for (const [root, message] of [[{'README.md': 'the manuals\n'}, /has no site\/ folder/], [{...ROOT, 'site/assets/logo.svg': '<svg/>\n'}, /site\/ holds a folder/]]) {
    const {site, work} = repositories(t, root);
    write(work, SITE);

    const {status, out} = publish(work, [site, FOLDER]);

    assert.equal(status, 1, out);
    assert.match(out, message);
    assert.equal(hasSiteBranch(site), false);
  }
});

test('the publish works from a folder inside the repository', t => {
  const {site, work} = repositories(t);
  write(work, SITE);

  const {status, out} = publish(path.join(work, 'dist'), [site, FOLDER]);

  assert.equal(status, 0, out);
  assert.deepEqual(filesOn(site, 'gh-pages'), [...ROOT_FILES, 'positron-32/index.html', 'positron-32/model-0123456789.bin']);
});
