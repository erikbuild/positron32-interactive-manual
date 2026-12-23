// ABOUTME: Tests the guide downloader (tools/guide.cjs) on a page written for the test in the structure of
// ABOUTME: LDO's guide pages, served by a local web server: sections, steps, text, pictures, step counts.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {execFile} = require('node:child_process');
const {outline, text, download} = require('../tools/guide.cjs');

// A guide page of two sections and three steps. One picture goes through the page's image
// resizer, as most of LDO's do, and has a space in its file name. The other is linked directly.
const page = origin => `<!DOCTYPE html><html><head><title>7 - Example - Widget</title>
<script>var decoy = "<h3>not a step</h3>";</script><style>h3 { color: red }</style></head><body>
<nav><h2>Contents</h2><ol><li><a href="#section-1">1<!-- -->. <!-- -->Parts to Print</a><span>(<!-- -->1<!-- --> step<!-- -->)</span></li>
<li><a href="#section-2">2<!-- -->. <!-- -->Installation</a><span>(<!-- -->2<!-- --> step<!-- -->s<!-- -->)</span></li></ol></nav>
<div><section id="section-1"><div><h2 class="t">1<!-- -->. <!-- -->Parts to Print</h2><div><p>Print these first.</p></div></div>
<div><div>3</div><div><h3 class="s">Printed Parts</h3><div>Step <!-- -->1<!-- --> of <!-- -->1<!-- --> in this section</div></div>
<div><p>Widget body x1</p><div>1<!-- --> image(s) - Click to view</div></div>
<div><h4>Step Images</h4><img alt="a.png" width="400" src="/_next/image?url=${encodeURIComponent(origin + '/media/widget body.webp')}&amp;w=828&amp;q=75"/><div>Referenced by step 1</div></div></div></section>
<section id="section-2"><div><h2>2<!-- -->. <!-- -->Installation</h2></div>
<div><div><h3>Fit the Widget &amp; its Cover</h3><div>Step <!-- -->1<!-- --> of <!-- -->2<!-- --> in this section</div></div>
<div><p>Press the widget into the body.</p></div><div><h4>Step Images</h4><img alt="b.png" src="${origin}/media/second.webp"/></div></div>
<div><div><h3>Assembly Complete</h3><div>Step <!-- -->2<!-- --> of <!-- -->2<!-- --> in this section</div></div><div><p>The widget is done.</p></div></div>
</section></div><footer><img alt="logo" src="/logo.svg"/></footer></body></html>`;

// A web server with the guide page and its two pictures. Resolves to {origin, close}.
function guideServer() {
  const server = http.createServer((req, res) => {
    const origin = `http://127.0.0.1:${server.address().port}`;
    const file = decodeURIComponent(req.url);
    if (file === '/guides/widget') { res.writeHead(200, {'content-type': 'text/html; charset=utf-8'}); res.end(page(origin)); }
    else if (file === '/media/widget body.webp') { res.writeHead(200, {'content-type': 'image/webp'}); res.end(Buffer.from([1, 2, 3])); }
    else if (file === '/media/second.webp') { res.writeHead(200, {'content-type': 'image/webp'}); res.end(Buffer.from([4, 5])); }
    else { res.writeHead(404); res.end(); }
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({
    origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise(done => { server.closeAllConnections(); server.close(done); })
  })));
}

// An empty directory that is removed when the test ends.
function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'guide-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  return dir;
}

const widget = (origin, installationSteps) => ({number: 7, title: 'Widget', url: `${origin}/guides/widget`, sections: [{title: 'Parts to Print', steps: 1}, {title: 'Installation', steps: installationSteps}]});

test('outline lists the sections of a guide page with the titles of their steps', () => {
  assert.deepEqual(outline(page('https://pictures.example')), [
    {title: 'Parts to Print', steps: ['Printed Parts']},
    {title: 'Installation', steps: ['Fit the Widget & its Cover', 'Assembly Complete']}
  ]);
});

test('text gives the page as lines, with a line for every picture and its address', () => {
  const lines = text(page('https://pictures.example')).split('\n');

  assert.ok(lines.includes('### Printed Parts'));
  assert.ok(lines.includes('Step 1 of 1 in this section'));
  assert.ok(lines.includes('Widget body x1'));
  assert.ok(lines.includes('[picture https://pictures.example/media/widget body.webp]'));
  assert.ok(lines.includes('[picture https://pictures.example/media/second.webp]'));
  assert.ok(!lines.some(line => /not a step|color: red/.test(line)), 'script or style text is in the page text');
});

test('download writes the page, its text and the pictures of its steps', async t => {
  const site = await guideServer();
  t.after(() => site.close());
  const dir = scratch(t);

  await download([widget(site.origin, 2)], dir);

  assert.equal(fs.readFileSync(path.join(dir, '07.html'), 'utf8'), page(site.origin));
  assert.equal(fs.readFileSync(path.join(dir, '07.txt'), 'utf8'), text(page(site.origin)));
  assert.deepEqual(fs.readdirSync(path.join(dir, 'pictures/07')).sort(), ['second.webp', 'widget body.webp']);
  assert.deepEqual([...fs.readFileSync(path.join(dir, 'pictures/07/widget body.webp'))], [1, 2, 3]);
  assert.deepEqual([...fs.readFileSync(path.join(dir, 'pictures/07/second.webp'))], [4, 5]);
});

test('download reports for every section how many steps the page has against how many are expected', async t => {
  const site = await guideServer();
  t.after(() => site.close());

  const same = await download([widget(site.origin, 2)], scratch(t));
  const changed = await download([widget(site.origin, 3)], scratch(t));

  assert.deepEqual(same, [{number: 7, section: 'Parts to Print', expected: 1, found: 1}, {number: 7, section: 'Installation', expected: 2, found: 2}]);
  assert.deepEqual(changed, [{number: 7, section: 'Parts to Print', expected: 1, found: 1}, {number: 7, section: 'Installation', expected: 3, found: 2}]);
});

test('download reports a section the page no longer has, and one it has gained', async t => {
  const site = await guideServer();
  t.after(() => site.close());
  const renamed = {...widget(site.origin, 2), sections: [{title: 'Parts to Print', steps: 1}]};
  const gone = {...widget(site.origin, 2), sections: [{title: 'Parts to Print', steps: 1}, {title: 'Wiring', steps: 4}]};

  assert.deepEqual((await download([renamed], scratch(t))).at(-1), {number: 7, section: 'Installation', expected: 0, found: 2});
  assert.deepEqual((await download([gone], scratch(t))).slice(1), [{number: 7, section: 'Wiring', expected: 4, found: 0}, {number: 7, section: 'Installation', expected: 0, found: 2}]);
});

test('a guide page that is not there is an error that names it', async t => {
  const site = await guideServer();
  t.after(() => site.close());
  const missing = {...widget(site.origin, 2), url: `${site.origin}/guides/gone`};

  await assert.rejects(download([missing], scratch(t)), new RegExp(`guide 7: ${site.origin}/guides/gone answered 404`));
});

test('a picture whose address climbs out of the pictures folder is refused', async t => {
  const page = origin => `<section id="section-1"><h2>1. Installation</h2><h3>Fit</h3><img src="${origin}/media/..%2F..%2Fescaped.webp"/></section>`;
  const server = http.createServer((req, res) => { res.writeHead(200); res.end(req.url === '/guides/widget' ? page(`http://127.0.0.1:${server.address().port}`) : 'picture'); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(done => { server.closeAllConnections(); server.close(done); }));
  const dir = scratch(t);
  const guide = {number: 7, title: 'Widget', url: `http://127.0.0.1:${server.address().port}/guides/widget`, sections: [{title: 'Installation', steps: 1}]};

  await assert.rejects(download([guide], path.join(dir, 'out')), /guide 7, picture: .* is not a file name/);

  assert.deepEqual(fs.readdirSync(dir), ['out']);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'out')).sort(), ['07.html', '07.txt', 'pictures']);
});

// Runs tools/guide.cjs as `npm run guide` does, on a file of guides and a folder to write into.
// Resolves to {code, stdout}.
function runGuide(guides, dir) {
  const file = path.join(dir, 'guides.json');
  fs.writeFileSync(file, JSON.stringify(guides));
  return new Promise(resolve => execFile(process.execPath, [path.join(__dirname, '../tools/guide.cjs'), file, path.join(dir, 'out')], (error, stdout) => resolve({code: error ? error.code : 0, stdout})));
}

test('the guide command exits without an error when every section has the steps expected', async t => {
  const site = await guideServer();
  t.after(() => site.close());

  const {code, stdout} = await runGuide([widget(site.origin, 2)], scratch(t));

  assert.equal(code, 0);
  assert.deepEqual(stdout.trim().split('\n'), ['guide 7, Parts to Print: 1 steps, expected 1', 'guide 7, Installation: 2 steps, expected 2']);
});

test('the guide command exits with an error and marks the section when a guide has changed', async t => {
  const site = await guideServer();
  t.after(() => site.close());

  const {code, stdout} = await runGuide([widget(site.origin, 3)], scratch(t));

  assert.equal(code, 1);
  assert.deepEqual(stdout.trim().split('\n'), ['guide 7, Parts to Print: 1 steps, expected 1', 'guide 7, Installation: 2 steps, expected 3  <- differs']);
});
