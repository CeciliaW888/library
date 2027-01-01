// Checks the library list. Run: node check.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
process.chdir(import.meta.dirname);
const ctx = vm.createContext({ document: { documentElement: { dataset: {} }, addEventListener() {} } });
vm.runInContext(readFileSync('library.js', 'utf8') + readFileSync('covers.js', 'utf8') + ';globalThis.L={SHELVES,ITEMS,ART}', ctx);
const { SHELVES, ITEMS, ART } = ctx.L;
const bad = [], say = (id, m) => bad.push(`${id}: ${m}`), ids = ITEMS.map(i => i.id);

ITEMS.forEach((it, n) => {
  for (const f of ['id', 'type', 'shelf', 'title', 'paper', 'takeaway', 'size', 'url', 'find']) if (!it[f]?.length) say(it.id ?? `entry ${n + 1}`, `missing ${f}`);
  if (ids.indexOf(it.id) !== n) say(it.id, 'id is used twice');
  if (!['course', 'guide', 'play'].includes(it.type)) say(it.id, 'type must be course, guide or play');
  if (!SHELVES.some(s => s.id === it.shelf)) say(it.id, `no shelf called ${it.shelf}`);
  if (!ART[it.art]) say(it.id, 'needs its own drawing in covers.js');
  if (ITEMS.some((o, m) => m < n && o.art === it.art)) say(it.id, 'shares a drawing with another item');
  if (it.title?.length > 48) say(it.id, 'title is too long, keep it to 48 characters');
  if (it.takeaway?.length > 100) say(it.id, `takeaway is ${it.takeaway.length} characters, keep it to 100`);
  if (it.updated && !/^\d{4}-(0[1-9]|1[0-2])$/.test(it.updated)) say(it.id, 'updated should look like 2026-10');
  if (!['pink', 'blue', 'yellow', 'green'].includes(it.paper)) say(it.id, 'paper must be pink, blue, yellow or green');
  if (n && ITEMS[n - 1].shelf === it.shelf && ITEMS[n - 1].paper === it.paper) say(it.id, 'same paper as the drawing next to it');
  if (it.url && !/^https:/.test(it.url) && !existsSync(it.url.endsWith('/') ? it.url + 'index.html' : it.url)) say(it.id, `no file at ${it.url}`);
});

// Every page in this repo needs an entry. These two are parts of other pages.
const parts = ['artefacts/index.html', 'artefacts/waffle-chart-animated.html'];
const pages = [...readdirSync('artefacts').filter(f => f.endsWith('.html')).map(f => 'artefacts/' + f), ...readdirSync('tools').map(d => `tools/${d}/`)];
for (const p of pages) if (!parts.includes(p) && !ITEMS.some(i => i.url === p)) say(p, 'has no entry in library.js');

// Fonts AI picks by default. Flags one that is loaded or named first, not one sitting in a fallback list.
const no = '(Inter|Space[ +]Grotesk|Instrument[ +]Serif|Fraunces|Geist|Poppins|Montserrat|Roboto|Open[ +]Sans|Lato|Playfair[ +]Display)';
const loaded = new RegExp(`family=${no}[:&"']`), first = new RegExp(`(?:font-family|--[\\w-]*(?:font|sans|serif|mono|display|body)[\\w-]*)\\s*[:=]\\s*["']?${no}["',;}]`);
for (const p of pages) {
  const html = readFileSync(p.endsWith('/') ? p + 'index.html' : p, 'utf8'), hit = html.match(loaded) ?? html.match(first);
  if (hit) say(p, `uses ${hit[1].replace('+', ' ')}, see the font rules in DESIGN.md`);
}

console.log(bad.length ? bad.join('\n') + `\n\n${bad.length} to fix` : `All good: ${ITEMS.length} items`);
process.exit(bad.length ? 1 : 0);
