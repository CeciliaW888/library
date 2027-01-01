// Draws the covers. Same size, lettering and title position every time; only the art changes.
// Shape shows the type: course = book, guide = folded sheet, play = rounded tag.
const ART = (() => {
  const C = (x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
  const R = (x, y, w, h, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${a}/>`;
  const P = (d, a = '') => `<path d="${d}" ${a}/>`;
  const line = (c, w = 2, o = 1) => `fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round"`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // one isometric block: top, left and right faces
  const block = (x, y, s, t, l, r) => { const a = s * .866, b = s / 2;
    return P(`M${x} ${y}l${a} ${b}l${-a} ${b}l${-a} ${-b}z`, `fill="${t}"`) + P(`M${x - a} ${y + b}l${a} ${b}v${s}l${-a} ${-b}z`, `fill="${l}"`) + P(`M${x + a} ${y + b}l${-a} ${b}v${s}l${a} ${-b}z`, `fill="${r}"`); };
  return {
    loop: (k, p) => C(150, 272, 84, line(k, 2, .35)) + C(150, 272, 58, line(k, 2, .35)) + P('M150 188a84 84 0 0 1 73 126', line(p, 9)) + P('M235 300l-13 18l-17 -14', line(p, 9)) + C(150, 272, 27, `fill="${p}"`) + C(77, 230, 13, `fill="${k}"`) + C(92, 333, 13, `fill="${k}"`) + C(208, 272, 8, `fill="${k}"`),
    stairs: (k, p) => C(214, 226, 44, `fill="${p}"`) + P('M0 400V362H60V332H118V300H176V268H234V236H300V400z', `fill="${k}"`) + P('M0 362H60V332H118V300H176V268H234V236H300', line('#fff', 2, .5)),
    bricks: (k, p) => range(6, r => range(5, c => { const x = -38 + c * 78 + (r % 2) * 38, y = 212 + r * 32; return r === 2 && c === 2 ? '' : R(x, y, 72, 26, `rx="2" fill="${k}" opacity="${.14 + r * .04}"`); })) + R(158, 246, 72, 26, `rx="2" fill="${p}" transform="rotate(-9 194 259)"`),
    web: (k, p) => range(12, i => { const a = i * Math.PI / 6; const l = Math.sin(a) < -.4 ? 128 : 260; return P(`M196 296L${196 + l * Math.cos(a)} ${296 + l * Math.sin(a)}`, line(k, 1.5, .55)); }) + range(6, r => P(range(13, i => { const a = i * Math.PI / 6, d = 16 + r * 21; return (i ? `Q${196 + d * .86 * Math.cos(a - .26)} ${296 + d * .86 * Math.sin(a - .26)} ` : 'M') + `${196 + d * Math.cos(a)} ${296 + d * Math.sin(a)}`; }), line(k, 1.5, .55))) + R(112, 282, 34, 34, `fill="${p}" transform="rotate(14 129 299)"`),
    gpu: (k, p) => R(30, 212, 240, 120, `rx="10" fill="${k}" opacity=".16"`) + R(30, 212, 240, 120, `rx="10" ${line(k, 2, .8)}`) + [92, 208].map(x => C(x, 272, 45, line(k, 2, .8)) + range(9, i => P(`M${x} 272q18 -14 14 -40`, line(p, 5) + ` transform="rotate(${i * 40} ${x} 272)"`)) + C(x, 272, 10, `fill="${p}"`)).join('') + R(62, 332, 120, 14, `fill="${p}"`) + range(11, i => R(66 + i * 10.5, 334, 5, 12, 'fill="#1f3b3a"')),
    nest: (k, p) => range(5, i => R(34 + i * 22, 206 + i * 15, 232 - i * 44, 158 - i * 30, `rx="${14 - i * 2}" ${line(i === 4 ? p : k, i === 4 ? 0 : 2.5, .35 + i * .15)}`)) + P('M134 274l14 11l-14 11M156 298h16', line(p, 6)),
    graph: (k, p) => { const v = [...Array(7)].map((_, i) => [150 + 92 * Math.sin(i * 2 * Math.PI / 7), 280 - 92 * Math.cos(i * 2 * Math.PI / 7)]); return v.map((a, i) => v.slice(i + 1).map(b => P(`M${a}L${b}`, line(k, 1.6, .55))).join('')).join('') + v.map((a, i) => C(a[0], a[1], 11, `fill="${i % 3 ? '#fff' : p}" stroke="${k}" stroke-width="2"`)).join(''); },
    layers: (k, p) => range(6, i => P(`M150 ${318 - i * 23}l104 34l-104 34l-104 -34z`, `fill="${i === 0 ? p : '#fff'}" fill-opacity="${i === 0 ? 1 : .82}" stroke="${k}" stroke-width="2"`)) + [0, 1, 2, 3].map(i => R(112 + i * 20, 226 - i * 9, 12, 16 + i * 9, `fill="${p}"`)).join(''),
    tiles: (k, p) => [[1, 190, 34], [2, 236, 66], [4, 296, 104]].map(([n, y, w]) => { const h = w * .36, pt = (u, v) => `${150 + (u - v) * w} ${y + (u + v - 1) * h}`; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += P(`M${pt(i / n, j / n)}L${pt((i + 1) / n, j / n)}L${pt((i + 1) / n, (j + 1) / n)}L${pt(i / n, (j + 1) / n)}z`, `fill="${i === n - 1 && j === (n >> 1) ? p : k}" fill-opacity="${i === n - 1 && j === (n >> 1) ? 1 : .2}" stroke="${k}" stroke-width="1.6"`); return s; }).join(''),
    areas: (k, p) => P('M24 250L92 196L150 222L214 186L282 236L270 322L204 372L118 352L50 366z', `fill="#fff" fill-opacity=".55" stroke="${k}" stroke-width="2.5"`) + P('M150 222L138 290L50 366M138 290L204 372M138 290L222 274L214 186M222 274L270 322M92 196L84 268L138 290M84 268L30 290', line(k, 1.8, .8)) + P('M62 312C96 232 170 250 190 224S262 262 236 318S96 372 62 312z', `fill="${p}" fill-opacity=".16" stroke="${p}" stroke-width="4" stroke-dasharray="9 7"`),
    tree: (k, p) => P('M52 292H96M96 226V358M96 226H150M96 292H150M96 358H150M172 292H206M206 262V322M206 262H232M206 322H232', line(k, 2.5, .6)) + C(46, 292, 18, `fill="${k}"`) + [226, 292, 358].map((y, i) => C(160, y, 13, `fill="${i === 1 ? p : k}"`)).join('') + C(242, 262, 9, `fill="${k}"`) + C(242, 322, 13, `fill="${p}"`),
    sphere: (k, p) => C(150, 284, 92, line(k, 2, .8)) + [26, 54, 78].map(r => `<ellipse cx="150" cy="284" rx="${r}" ry="92" ${line(k, 1.5, .55)}/>`).join('') + [-60, -30, 0, 30, 60].map(y => { const w = Math.sqrt(92 * 92 - y * y); return `<ellipse cx="150" cy="${284 + y}" rx="${w}" ry="${w * .16}" ${line(y ? k : p, y ? 1.5 : 4, y ? .55 : 1)}/>`; }).join('') + C(238, 290, 10, `fill="${p}"`),
    facets: (k, p) => P('M150 188L232 236L150 262z', 'fill="#fff"') + P('M150 188L68 236L150 262z', 'fill="#b9a8e6"') + P('M68 236L150 262L150 378L68 326z', 'fill="#7a64c4"') + P('M232 236L150 262L150 378L232 326z', `fill="${k}"`) + P('M150 262L232 326L150 378z', `fill="${p}"`),
    arc: (k, p) => P('M20 356C70 150 190 150 280 330', line(k, 2, .5)) + [[28, 326, .12], [52, 268, .2], [88, 222, .32], [134, 200, .48], [184, 212, .7]].map(([x, y, o], i) => C(x, y, 12 + i * 4, `fill="${p}" opacity="${o}"`)).join('') + C(238, 262, 34, `fill="${p}"`),
    cash: (k, p) => [[30, 62], [54, 44], [78, 30], [102, 22], [126, 15]].map(([x, h]) => R(x, 364 - h, 18, h, `fill="${k}" opacity=".55"`)).join('') + R(156, 196, 114, 168, `fill="${p}"`) + range(13, i => P(`M156 ${208 + i * 12}H270`, line('#23503d', 1.5, .45))) + P('M24 364H276', line(k, 2.5)),
    wafer: (k, p) => { let s = C(168, 290, 100, 'fill="#eef2f6"') + C(168, 290, 100, line(k, 2)); for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) { const x = 168 + i * 23, y = 290 + j * 23; if ([[0, 0], [23, 0], [0, 23], [23, 23]].every(([a, b]) => Math.hypot(x + a - 168, y + b - 290) < 95)) s += R(x + 2, y + 2, 19, 19, `fill="${i === 1 && j === -2 ? p : k}" opacity="${i === 1 && j === -2 ? 1 : .18 + ((i * 5 + j * 3 + 40) % 4) * .1}"`); } return s; },
    radar: (k, p) => [30, 62, 94, 126, 158].map(r => C(214, 318, r, line(k, 1.6, .45))).join('') + P('M214 318L96 212A159 159 0 0 1 176 164z', `fill="${p}" opacity=".35"`) + P('M214 318L96 212', line(p, 3)) + C(214, 318, 9, `fill="${p}"`) + C(112, 286, 7, `fill="${k}"`) + C(160, 236, 7, `fill="${k}"`) + C(246, 226, 7, `fill="${k}"`),
    network: (k, p) => { const n = [[150, 280, 24], [72, 226, 13], [226, 212, 15], [248, 302, 11], [196, 358, 14], [94, 348, 17], [42, 292, 8], [150, 204, 8], [270, 250, 6], [140, 372, 7]]; return [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [1, 7], [2, 7], [2, 8], [3, 8], [4, 9], [5, 9], [5, 6], [3, 4]].map(([a, b], i) => P(`M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}`, line(k, 2, .7) + (i % 3 ? '' : ' stroke-dasharray="6 6"'))).join('') + n.map(([x, y, r], i) => C(x, y, r, `fill="${i ? (i % 4 ? k : '#fff') : p}"`)).join(''); },
    cube: (k) => { const col = ['#f7cf3c', '#2f9e5b', '#e2533a'], a = 22.5, b = 13, h = 26; let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const q = `stroke="${k}" stroke-width="2.5" stroke-linejoin="round"`, mix = (n, d) => (i * 3 + j * 5 + n) % 7 === 0 ? col[(d + 1) % 3] : col[d]; s += P(`M${150 + (i - j) * a} ${178 + (i + j) * b}l${a} ${b}l${-a} ${b}l${-a} ${-b}z`, `fill="${mix(1, 0)}" ${q}`) + P(`M${60 + i * a} ${230 + i * b + j * h}l${a} ${b}v${h}l${-a} ${-b}z`, `fill="${mix(3, 1)}" ${q}`) + P(`M${150 + i * a} ${282 - i * b + j * h}l${a} ${-b}v${h}l${-a} ${b}z`, `fill="${mix(2, 2)}" ${q}`); } return s; },
    hills: (k, p) => C(214, 210, 30, `fill="${p}"`) + P('M0 300Q50 210 96 268T190 250T300 290V400H0z', `fill="${k}" opacity=".22"`) + P('M0 336Q70 254 132 318T300 318V400H0z', `fill="${k}" opacity=".45"`) + P('M0 372Q90 318 170 360T300 352V400H0z', `fill="${k}"`) + P('M70 232q9 -9 18 0q9 -9 18 0M112 212q7 -7 14 0q7 -7 14 0', line(k, 2.5)),
    sunsea: (k, p) => C(150, 290, 62, `fill="${p}"`) + range(16, i => P('M150 212V192', line(p, 5) + ` transform="rotate(${i * 22.5} 150 290)"`)) + R(0, 306, 300, 94, 'fill="#1d2b5a"') + range(4, r => P(`M${-20 - (r % 2) * 20} ${318 + r * 24}` + range(9, () => 'q20 -18 40 0'), line(k, 3.5, .9 - r * .18))),
    voxels: (k, p) => { const g = ['#8cc068', p, '#466b36'], d = ['#d9a066', '#b57a44', '#8f5c31'], s = 30, at = (x, y, z) => [150 + (x - y) * s * .866, 276 + (x + y) * s / 2 - z * s]; return [[0, 0, 2], [1, 0, 1], [0, 1, 1], [2, 0, 0], [1, 1, 0], [0, 2, 0]].map(([x, y, h]) => range(h + 1, z => block(...at(x, y, z), s, ...(z === h ? g : d)))).join('') + P('M30 232h44v-12h-12v-12h-20v12h-12zM214 214h48v-12h-14v-10h-20v10h-14z', 'fill="#fff"'); },
    plain: (k, p) => [110, 84, 58, 32].map((r, i) => C(190, 320, r, i === 3 ? `fill="${p}"` : line(k, 2, .5))).join(''),
  };
})();

let coverCount = 0;
function esc(s) { return String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`); }
function coverSVG(it) {
  const id = 'cv' + coverCount++, { bg, ink, pop, type } = it;
  const shape = {
    course: 'M0 5Q0 0 5 0H278Q288 0 288 10V382Q288 392 278 392H5Q0 392 0 387z',
    guide: 'M0 0H258L300 42V400H0z',
    play: 'M34 0H266Q300 0 300 34V366Q300 400 266 400H34Q0 400 0 366V34Q0 0 34 0zM130 18a7 7 0 0 0 0 14h40a7 7 0 0 0 0 -14z',
  }[type];
  const back = type === 'course' ? '<path d="M8 8H290Q300 8 300 18V390Q300 400 290 400H8z" fill="#fff" stroke="#b9b0c6" stroke-width="1.5"/><path d="M8 396H293Q296 396 296 390V16" fill="none" stroke="#b9b0c6"/>' : '';
  const front = type === 'course' ? `<path d="M0 0H15V392H0z" fill="#000" opacity=".16"/><path d="M16.5 0V392" stroke="#fff" opacity=".3"/>`
    : type === 'guide' ? `<path d="M258 0V42H300z" fill="#fff" opacity=".45"/><path d="M258 42H300L268 52z" fill="#000" opacity=".13"/>` : '';
  const big = it.cover.length > 2 ? 35 : 41, zh = /[\u4e00-\u9fff]/;
  const text = it.cover.map((l, i) => `<text x="32" y="${({ course: 72, guide: 90, play: 86 })[type] + i * big * 1.1}" font-size="${zh.test(l) ? big * .95 : big}" fill="${ink}" ${zh.test(l) ? 'class="zh"' : ''}>${esc(l)}</text>`).join('');
  return `<svg class="cover" viewBox="0 0 300 400" aria-hidden="true">${back}<clipPath id="${id}"><path d="${shape}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${id})"><path d="M0 0H300V400H0z" fill="${bg}"/>${(ART[it.art] || ART.plain)(ink, pop)}${front}</g>${text}</svg>`;
}

// ---------- shared by the library and the learning path ----------
const BASE = document.documentElement.dataset.base || '';
const TYPE = { course: 'Course', guide: 'Guide', play: 'Play' };
const byId = id => ITEMS.find(i => i.id === id);
const href = it => /^https?:/.test(it.url) ? it.url : BASE + it.url;
function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
// Courses save finished days in this browser. Same web address, so the library can read them.
function done(it) {
  if (!it.progress) return 0;
  const d = read(it.progress[0], []);
  return Array.isArray(d) ? Math.min(new Set(d).size, it.progress[1]) : 0;
}
function progressHTML(it) {
  const n = done(it); if (!n) return '';
  const t = it.progress[1];
  return `<span class="prog"><span class="bar"><i style="width:${n / t * 100}%"></i></span>${n === t ? 'Finished' : `${n} of ${t} done`}</span>`;
}
function when(ym) { if (!ym) return ''; const [y, m] = ym.split('-'); return 'Updated ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y; }
function cardHTML(it) {
  return `<li><a class="card" href="${esc(href(it))}" data-id="${it.id}">${coverSVG(it)}
    <h3>${esc(it.title)}</h3><p>${esc(it.takeaway)}</p>${progressHTML(it)}
    <small><b>${TYPE[it.type]}</b> ${esc(it.size)}${it.updated ? '<br>' + when(it.updated) : ''}</small></a></li>`;
}
// Remember what was opened, in this browser only.
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-id]'); if (!a) return;
  try { localStorage.setItem('library-recent', JSON.stringify([a.dataset.id, ...read('library-recent', []).filter(x => x !== a.dataset.id)].slice(0, 8))); } catch {}
});
