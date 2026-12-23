// ABOUTME: Downloads LDO's Positron guides into build/guide/ for chapter authors: every page, its text and
// ABOUTME: the pictures of its steps. Reports where a guide's step counts differ from tools/guides.cjs.
//
// LDO's guide text and pictures state no license: build/ is not in git, and they stay there.
// Usage: npm run guide
//        node tools/guide.cjs <file of guides as JSON> <folder to write into>
const fs = require('fs');
const path = require('path');

const unescaped = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
// The page without what a reader does not see as text.
const visible = html => html.replace(/<(script|style|svg)\b.*?<\/\1>/gs, '').replace(/<!--.*?-->/gs, '');
// The words inside a piece of markup.
const words = html => unescaped(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
// A guide page is a list of sections (`<section id="section-1">`), each with its title in an
// `<h2>` ("1. Parts to Print") and one `<h3>` per step.
const sections = html => visible(html).match(/<section id="section-\d+".*?<\/section>/gs) || [];
// The page shows most pictures through an image resizer that takes the picture's address as `url`.
const pictureAddress = src => { const url = unescaped(src).match(/[?&]url=([^&]+)/); return url ? decodeURIComponent(url[1]) : unescaped(src); };
const PICTURE = /<img\b[^>]*?\ssrc="([^"]*)"[^>]*>/g;

// The sections of a guide page, each with the titles of its steps.
function outline(html) {
  return sections(html).map(section => ({
    title: words(section.match(/<h2[^>]*>(.*?)<\/h2>/s)[1]).replace(/^\d+\.\s*/, ''),
    steps: [...section.matchAll(/<h3[^>]*>(.*?)<\/h3>/gs)].map(step => words(step[1]))
  }));
}

// The page as lines of text: headings marked with #, and a line `[picture <address>]` where a picture is.
function text(html) {
  const marked = visible(html)
    .replace(PICTURE, (_, src) => `\n[picture ${pictureAddress(src)}]\n`)
    .replace(/<h([2-4])[^>]*>/g, (_, level) => '\n' + '#'.repeat(+level) + ' ')
    .replace(/<\/(h[1-6]|p|div|li|section|nav)>/g, '\n');
  return marked.split('\n').map(words).filter(Boolean).join('\n') + '\n';
}

async function answered(address, what) {
  const response = await fetch(address);
  if (!response.ok) throw Error(`${what}: ${address} answered ${response.status}`);
  return response;
}

// Writes <dir>/NN.html, <dir>/NN.txt and <dir>/pictures/NN/<file name> for every guide, and
// returns, per section, how many steps the page has against how many the guide record expects.
async function download(guides, dir) {
  const report = [];
  for (const guide of guides) {
    const nn = String(guide.number).padStart(2, '0');
    const html = await (await answered(guide.url, `guide ${guide.number}`)).text();
    fs.mkdirSync(path.join(dir, 'pictures', nn), {recursive: true});
    fs.writeFileSync(path.join(dir, `${nn}.html`), html);
    fs.writeFileSync(path.join(dir, `${nn}.txt`), text(html));
    const pictures = new Set(sections(html).flatMap(section => [...section.matchAll(PICTURE)].map(picture => new URL(pictureAddress(picture[1]), guide.url).href)));
    for (const address of pictures) {
      const name = decodeURIComponent(path.posix.basename(new URL(address).pathname));
      // The name comes from the page: it must not lead out of the pictures folder.
      if (!name || name === '.' || name === '..' || /[\\/]/.test(name)) throw Error(`guide ${guide.number}, picture: ${address} is not a file name`);
      fs.writeFileSync(path.join(dir, 'pictures', nn, name), Buffer.from(await (await answered(address, `guide ${guide.number}, picture`)).arrayBuffer()));
    }
    const found = outline(html);
    for (const section of guide.sections) report.push({number: guide.number, section: section.title, expected: section.steps, found: found.find(f => f.title === section.title)?.steps.length || 0});
    for (const section of found) if (!guide.sections.some(s => s.title === section.title)) report.push({number: guide.number, section: section.title, expected: 0, found: section.steps.length});
  }
  return report;
}

module.exports = {outline, text, download};

if (require.main === module) {
  const [file, dir] = process.argv.slice(2);
  const guides = file ? JSON.parse(fs.readFileSync(file, 'utf8')) : require('./guides.cjs');
  download(guides, dir || path.join(__dirname, '../build/guide')).then(report => {
    for (const r of report) console.log(`guide ${r.number}, ${r.section}: ${r.found} steps, expected ${r.expected}${r.found === r.expected ? '' : '  <- differs'}`);
    if (report.some(r => r.found !== r.expected)) process.exitCode = 1;
  });
}
