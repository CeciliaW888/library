// Draws the ink sketches with Rough.js (assets/vendor/rough.js), on a 560 x 420 page.
// One palette for everything: paper, ink, coral and blue, with yellow and green as helpers. The drawing makes each item different.
const INK = '#1d1b19', CORAL = '#e2694e', BLUE = '#2b478f', YELLOW = '#f6c95c', GREEN = '#8fb996', WHITE = '#fffdf8', SKY = '#cfe0ef';
const PAPER = { pink: '#f9d5ca', blue: '#cfe0ef', yellow: '#fbe6b4', green: '#dfe8d6' };

// Each drawing gets p(points, fill), c(x, y, diameter, fill), b(x, y, w, h, fill), l(x1, y1, x2, y2), d(path, fill), curve(points). Options last.
const ART = (() => {
  const T = Math.PI * 2, n = (k, f) => Array.from({ length: k }, (_, i) => f(i)), ring = (x, y, r, k, a = 0) => n(k, i => [x + r * Math.cos(a + i * T / k), y + r * Math.sin(a + i * T / k)]);
  const thin = { strokeWidth: 2.6 }, blue = { stroke: BLUE, strokeWidth: 9 };
  const block = (g, x, y, s, t, l, r) => { const a = s * .866, h = s / 2; g.p([[x, y], [x + a, y + h], [x, y + s], [x - a, y + h]], t); g.p([[x - a, y + h], [x, y + s], [x, y + 2 * s], [x - a, y + h + s]], l); g.p([[x + a, y + h], [x, y + s], [x, y + 2 * s], [x + a, y + h + s]], r); };
  return {
    loop(g) { g.c(280, 212, 300); g.d('M280 62A150 150 0 0 1 418 272', undefined, { stroke: CORAL, strokeWidth: 12 }); g.p([[440, 246], [414, 302], [384, 252]], CORAL); g.b(222, 168, 116, 90, WHITE); g.c(256, 206, 15, INK); g.c(304, 206, 15, INK); g.l(262, 234, 298, 234); g.l(280, 168, 280, 138); g.c(280, 130, 20, YELLOW); g.c(140, 162, 52, YELLOW); g.c(192, 336, 52, BLUE); },
    stairs(g) { g.c(420, 104, 96, YELLOW); n(5, i => g.b(60 + i * 88, 330 - i * 52, 88, 52 + i * 52, [WHITE, '#f9d5ca', WHITE, '#f9d5ca', CORAL][i])); g.l(456, 122, 456, 52); g.p([[456, 52], [506, 70], [456, 88]], BLUE); },
    bricks(g) { for (let y = 0; y < 5; y++) for (let x = -1; x < 5; x++) { const X = 70 + x * 104 + (y % 2) * 52, w = Math.min(100, 490 - X); if (X < 66 || w < 40 || (y === 2 && x === 2)) continue; g.b(X, 104 + y * 50, w - 6, 44, (y * 3 + x) & 1 ? CORAL : '#f08f78'); } g.p([[300, 70], [398, 52], [406, 96], [308, 114]], YELLOW); },
    web(g) { const q = [300, 214]; ring(...q, 185, 12).forEach(e => g.l(...q, ...e, thin)); n(5, k => g.p(ring(...q, (k + 1) * 33, 12), undefined, thin)); g.b(150, 230, 62, 48, YELLOW); g.c(372, 150, 54, INK); g.c(372, 118, 30, INK); [366, 380].forEach(x => g.c(x, 114, 8, WHITE, { strokeWidth: 1 })); },
    gpu(g) { g.b(66, 120, 428, 190, WHITE); [180, 380].forEach(x => { g.c(x, 215, 150, '#dfe8d6'); n(6, i => { const a = i * T / 6; g.curve([[x, 215], [x + 34 * Math.cos(a + .5), 215 + 34 * Math.sin(a + .5)], [x + 68 * Math.cos(a), 215 + 68 * Math.sin(a)]], { stroke: CORAL, strokeWidth: 8 }); }); g.c(x, 215, 36, BLUE); }); g.b(110, 310, 190, 26, YELLOW); n(8, i => g.l(128 + i * 22, 314, 128 + i * 22, 334, thin)); },
    nest(g) { n(3, i => g.b(70 + i * 40, 60 + i * 34, 420 - i * 80, 300 - i * 68, [WHITE, SKY, WHITE][i])); g.curve([[222, 186], [258, 212], [222, 238]], { stroke: CORAL, strokeWidth: 10 }); g.l(284, 240, 338, 240, { stroke: CORAL, strokeWidth: 10 }); [94, 118, 142].forEach((x, i) => g.c(x, 78, 14, [CORAL, YELLOW, GREEN][i], thin)); },
    graph(g) { const v = ring(280, 212, 150, 7, -T / 4); v.forEach((a, i) => v.slice(i + 1).forEach(b => g.l(...a, ...b, { stroke: BLUE, strokeWidth: 2.4, roughness: 1 }))); v.forEach((a, i) => g.c(...a, 42, i % 3 ? WHITE : YELLOW)); },
    layers(g) { n(5, i => g.p([[280, 306 - i * 40], [462, 346 - i * 40], [280, 386 - i * 40], [98, 346 - i * 40]], [CORAL, WHITE, SKY, WHITE, YELLOW][i])); [[226, 52], [262, 82], [298, 112]].forEach(([x, h]) => g.b(x, 186 - h, 28, h, BLUE)); },
    tiles(g) { const m = (p, f) => g.p(p, f); m([[70, 130], [210, 80], [210, 330], [70, 380]], WHITE); m([[210, 80], [350, 130], [350, 380], [210, 330]], '#eaf1f6'); m([[350, 130], [490, 80], [490, 330], [350, 380]], WHITE); g.curve([[96, 210], [150, 180], [200, 230], [262, 214], [300, 270], [380, 250], [470, 300]], blue); g.d('M355 226L324 176C300 130 322 92 356 92C392 92 412 132 386 176Z', CORAL); g.c(355, 138, 32, WHITE); },
    areas(g) { const q = [[[78, 190], [190, 96], [262, 150], [236, 262], [110, 300]], [[190, 96], [330, 70], [392, 132], [262, 150]], [[262, 150], [392, 132], [420, 244], [236, 262]], [[392, 132], [492, 176], [470, 296], [420, 244]], [[110, 300], [236, 262], [300, 360], [168, 366]], [[236, 262], [420, 244], [470, 296], [392, 366], [300, 360]]]; q.forEach((p, i) => g.p(p, [WHITE, CORAL, YELLOW, WHITE, SKY, WHITE][i])); g.curve([[140, 220], [220, 130], [340, 170], [380, 270], [260, 320], [150, 282], [140, 220]], { stroke: BLUE, strokeWidth: 7, strokeLineDash: [16, 13], roughness: .7 }); },
    tree(g) { [[118, 212, 240, 110], [118, 212, 240, 212], [118, 212, 240, 314], [300, 212, 420, 160], [300, 212, 420, 264]].forEach(a => g.l(...a)); g.b(56, 166, 92, 92, CORAL); [110, 212, 314].forEach((y, i) => g.b(232, y - 34, 76, 68, i === 1 ? YELLOW : WHITE)); g.c(446, 160, 62, WHITE); g.c(446, 264, 62, BLUE); },
    sphere(g) { g.c(280, 212, 290, WHITE); [90, 190].forEach(w => g.e(280, 212, w, 290, thin)); [-84, 0, 84].forEach(y => { const w = 2 * Math.sqrt(145 * 145 - y * y); g.e(280, 212 + y, w, w * .17, y ? thin : { stroke: CORAL, strokeWidth: 9 }); }); g.c(426, 212, 44, BLUE); },
    facets(g) { const o = [280, 190]; g.p([[280, 56], [416, 134], o], WHITE); g.p([[280, 56], [144, 134], o], YELLOW); g.p([[144, 134], o, [280, 368], [144, 290]], CORAL); g.p([[416, 134], o, [416, 290]], SKY); g.p([o, [416, 290], [280, 368]], BLUE); g.l(450, 92, 450, 40); g.l(424, 66, 476, 66); },
    arc(g) { g.curve([[60, 340], [150, 150], [280, 96], [410, 160], [500, 330]], { strokeLineDash: [14, 14], roughness: .6 }); [[92, 280, 36], [150, 166, 50], [256, 102, 64]].forEach(([x, y, r], i) => g.c(x, y, r, [WHITE, '#f9d5ca', '#f08f78'][i])); g.c(408, 170, 92, CORAL); [[470, 120, 506, 100], [482, 160, 522, 156], [474, 200, 508, 214]].forEach(a => g.l(...a)); g.l(50, 364, 510, 364); },
    cash(g) { [[74, 110], [122, 82], [170, 58], [218, 38]].forEach(([x, h]) => g.b(x, 356 - h, 36, h, WHITE)); n(7, i => g.b(300 + (i % 2) * 6, 312 - i * 40, 176, 40, i % 2 ? YELLOW : '#fbe6b4')); n(7, i => g.c(390 + (i % 2) * 6, 332 - i * 40, 22, CORAL, thin)); g.l(50, 358, 510, 358); },
    wafer(g) { g.c(280, 212, 320, WHITE); for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) if ([[0, 0], [1, 0], [0, 1], [1, 1]].every(([a, b]) => Math.hypot(i + a, j + b) < 3.4)) g.b(280 + i * 44 + 4, 212 + j * 44 + 4, 36, 36, i === 1 && j === -2 ? CORAL : (i + j) % 3 ? SKY : BLUE, { strokeWidth: 2.8, roughness: 1 }); },
    radar(g) { [300, 200, 100].forEach((r, i) => g.c(280, 222, r, [WHITE, SKY, WHITE][i])); g.p([[280, 222], [350, 90], [408, 148]], YELLOW); g.l(280, 72, 280, 372, thin); g.l(130, 222, 430, 222, thin); [[214, 166], [330, 292], [196, 282]].forEach(q => g.c(...q, 24, CORAL)); g.c(280, 222, 20, INK); },
    network(g) { const q = [[280, 210, 92, BLUE], [120, 110, 58, CORAL], [430, 96, 64, GREEN], [470, 290, 54, WHITE], [330, 362, 62, CORAL], [126, 318, 70, WHITE]]; [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [3, 4], [1, 2]].forEach(([a, b]) => g.l(q[a][0], q[a][1], q[b][0], q[b][1])); q.forEach(a => g.c(...a)); },
    cube(g) { const a = 40, b = 23, h = 45, k = [YELLOW, '#5c9e74', CORAL], w = { strokeWidth: 3.4, roughness: .9 }, m = (i, j, s, d) => k[(i * 3 + j * 5 + s) % 6 ? d : (d + 1) % 3]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = 280 + (i - j) * a, Y = 24 + (i + j) * b, x = 120 + i * a, y = 116 + i * b + j * h, u = 280 + i * a, v = 208 - i * b + j * h; g.p([[X, Y], [X + a, Y + b], [X, Y + 2 * b], [X - a, Y + b]], m(i, j, 1, 0), w); g.p([[x, y], [x + a, y + b], [x + a, y + b + h], [x, y + h]], m(i, j, 3, 1), w); g.p([[u, v], [u + a, v - b], [u + a, v - b + h], [u, v + h]], m(i, j, 2, 2), w); } },
    hills(g) { g.c(400, 120, 92, CORAL); g.p([[40, 380], [170, 190], [250, 300], [330, 210], [520, 380]], GREEN); g.p([[170, 190], [136, 240], [166, 254], [184, 234], [207, 240]], WHITE); g.b(206, 300, 148, 82, WHITE); g.p([[180, 302], [214, 256], [346, 256], [380, 302]], CORAL); g.b(262, 328, 38, 54, INK); g.l(30, 382, 530, 382); },
    sunsea(g) { ring(280, 220, 168, 16).forEach((e, i) => { const s = ring(280, 220, 128, 16)[i]; if (e[1] < 250) g.l(...s, ...e, { stroke: CORAL, strokeWidth: 8 }); }); g.c(280, 220, 210, CORAL); g.c(246, 206, 12, INK); g.c(314, 206, 12, INK); g.curve([[256, 234], [280, 248], [304, 234]]); g.p([[30, 272], [530, 272], [530, 384], [30, 384]], BLUE); [302, 338].forEach((y, k) => g.curve(n(13, i => [44 + i * 39, y + (i % 2 ? -9 : 9) * (k ? 1 : -1)]), { stroke: WHITE, strokeWidth: 5 })); },
    voxels(g) { const s = 62, at = (x, y, z) => [280 + (x - y) * s * .866, 150 + (x + y) * s / 2 - z * s]; [[0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0], [2, 0, 0], [0, 2, 0], [2, 1, 0], [1, 2, 0]].forEach(([x, y, h]) => { for (let z = 0; z <= h; z++) block(g, ...at(x, y, z), s, z === h ? GREEN : YELLOW, '#e9b97a', CORAL); }); },
    plain(g) { g.b(170, 60, 220, 290, WHITE); n(5, i => g.l(200, 130 + i * 42, i === 4 ? 290 : 360, 130 + i * 42, { stroke: BLUE })); g.l(200, 92, 300, 92, { stroke: CORAL, strokeWidth: 9 }); },
  };
})();

const sketches = new Map();
function sketch(it) { // draws once, then reuses the same canvas
  if (sketches.has(it.id)) return sketches.get(it.id);
  const c = Object.assign(document.createElement('canvas'), { width: 1120, height: 840 }), x = c.getContext('2d'); x.scale(2, 2);
  x.fillStyle = PAPER[it.paper] || PAPER.blue; x.fillRect(6, 6, 548, 408);
  const r = rough.canvas(c), o = (fill, more) => ({ stroke: INK, strokeWidth: 4.2, roughness: 1.5, seed: 7, fill, fillStyle: 'solid', ...more });
  (ART[it.art] || ART.plain)({
    p: (q, f, m) => r.polygon(q, o(f, m)), c: (X, Y, d, f, m) => r.circle(X, Y, d, o(f, m)), b: (X, Y, w, h, f, m) => r.rectangle(X, Y, w, h, o(f, m)),
    e: (X, Y, w, h, m) => r.ellipse(X, Y, w, h, o(undefined, m)), l: (a, b, d, e, m) => r.line(a, b, d, e, o(undefined, m)), d: (s, f, m) => r.path(s, o(f, m)), curve: (q, m) => r.curve(q, o(undefined, m)),
  });
  r.rectangle(6, 6, 548, 408, o(undefined, { strokeWidth: 4.8 }));
  c.setAttribute('aria-hidden', 'true'); sketches.set(it.id, c); return c;
}

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const TYPE = { course: 'Course', guide: 'Guide', play: 'Play' };
const when = ym => { if (!ym) return ''; const [y, m] = ym.split('-'); return 'Updated ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y; };
const cardHTML = it => `<li><a class="card" href="${esc(it.url)}"><span class="pic" data-sketch="${it.id}"></span><h3>${esc(it.title)}</h3><p>${esc(it.takeaway)}</p><small><b>${TYPE[it.type]}</b> ${esc(it.size)}${it.updated ? '<br>' + when(it.updated) : ''}</small></a></li>`;
const addSketches = root => root.querySelectorAll('[data-sketch]').forEach(el => el.append(sketch(ITEMS.find(i => i.id === el.dataset.sketch))));
