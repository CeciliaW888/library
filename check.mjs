// Checks the library list. Run: node check.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
process.chdir(import.meta.dirname);
const ctx = vm.createContext({ document: { documentElement: { dataset: {} }, addEventListener() {} } });
vm.runInContext(readFileSync('library.js', 'utf8') + readFileSync('covers.js', 'utf8') + ';globalThis.L={SHELVES,ITEMS,PATH,SIDE_TRIPS,ART}', ctx);
const { SHELVES, ITEMS, PATH, SIDE_TRIPS, ART } = ctx.L;
const bad = [], say = (id, m) => bad.push(`${id}: ${m}`), ids = ITEMS.map(i => i.id);
const light = h => { const n = h.length === 4 ? h.slice(1).replace(/./g, '$&$&') : h.slice(1);
  const [r, g, b] = [0, 2, 4].map(i => parseInt(n.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b; };

ITEMS.forEach((it, n) => {
  for (const f of ['id', 'type', 'shelf', 'title', 'cover', 'bg', 'ink', 'pop', 'takeaway', 'size', 'url', 'find']) if (!it[f]?.length) say(it.id ?? `entry ${n + 1}`, `missing ${f}`);
  if (ids.indexOf(it.id) !== n) say(it.id, 'id is used twice');
  if (!['course', 'guide', 'play'].includes(it.type)) say(it.id, 'type must be course, guide or play');
  if (!SHELVES.some(s => s.id === it.shelf)) say(it.id, `no shelf called ${it.shelf}`);
  if (!ART[it.art]) say(it.id, 'needs its own drawing in covers.js');
  if (ITEMS.some((o, m) => m < n && o.art === it.art)) say(it.id, 'shares a drawing with another item');
  if (it.cover?.length > 3 || it.cover?.some(l => l.length > 14)) say(it.id, 'cover title is too long (3 lines, 14 letters each)');
  if (it.takeaway?.length > 100) say(it.id, `takeaway is ${it.takeaway.length} characters, keep it to 100`);
  if (it.updated && !/^\d{4}-(0[1-9]|1[0-2])$/.test(it.updated)) say(it.id, 'updated should look like 2026-10');
  if ([it.bg, it.ink].every(c => /^#([\da-f]{3}|[\da-f]{6})$/i.test(c))) { const [a, b] = [light(it.bg), light(it.ink)].sort((x, y) => y - x); if ((a + .05) / (b + .05) < 3) say(it.id, 'cover title is hard to read on that colour'); }
  else say(it.id, 'bg and ink must be hex colours');
  if (n && ITEMS[n - 1].shelf === it.shelf && ITEMS[n - 1].bg === it.bg) say(it.id, 'same colour as the cover next to it');
  if (it.url && !/^https:/.test(it.url) && !existsSync(it.url.endsWith('/') ? it.url + 'index.html' : it.url)) say(it.id, `no file at ${it.url}`);
});
for (const id of [...PATH.map(p => p.id), ...SIDE_TRIPS]) if (!ids.includes(id)) say(id, 'is on the learning path but not in the library');

// Every page in this repo needs an entry. These two are parts of other pages.
const parts = ['artefacts/index.html', 'artefacts/waffle-chart-animated.html'];
const pages = [...readdirSync('artefacts').filter(f => f.endsWith('.html')).map(f => 'artefacts/' + f), ...readdirSync('tools').map(d => `tools/${d}/`)];
for (const p of pages) if (!parts.includes(p) && !ITEMS.some(i => i.url === p)) say(p, 'has no entry in library.js');

console.log(bad.length ? bad.join('\n') + `\n\n${bad.length} to fix` : `All good: ${ITEMS.length} items`);
process.exit(bad.length ? 1 : 0);
