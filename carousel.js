// The turning posters at the top of the library. One ring for each shelf, built from ITEMS in library.js.
// At rest a poster hangs flat; while it travels, a small shader bends it like paper.
const TINT = { blue: '#dbe8ec', pink: '#fbe9e4', yellow: '#faf0d3', green: '#dbeae2' };
const SET = SHELVES.flatMap(s => on(s.id)).map(i => ({ id: i.id, word: i.word, tint: TINT[i.paper], i }));
const RINGS = SHELVES.map(s => SET.filter(x => x.i.shelf === s.id));
const ICON = { play: `<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"/></svg>`, pause: `<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"/></svg>` };
const hero = $('hero'), stage = $('stage'), mod = (a, n) => ((a % n) + n) % n;
// ---------- moving words: old letters fall away one by one, new ones rise into place ----------
let said = null; const wide = e => e.offsetWidth - parseFloat(getComputedStyle(e).fontSize) * .2 + 'px'; // the highlighter overshoots the word a little
 await Promise.race([document.fonts.load('200 40px Mukta', 'maps'), new Promise(r => setTimeout(r, 2500))]);
function say(s) { if (said === s) return; said = s; const w = $('word'), old = w.lastElementChild, n = document.createElement('span'); n.innerHTML = [...s.word].map(c => c === ' ' ? '&nbsp;' : `<i>${c}</i>`).join(''); w.append(n); w.style.width = wide(n); $('cap').textContent = s.i.title;
  if (!still) { n.animate([{ backgroundSize: '0% .42em' }, { backgroundSize: '100% .42em' }], { duration: 620, delay: 420, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); if (old) old.animate([{ backgroundSize: '100% .42em' }, { backgroundSize: '0% .42em' }], { duration: 200, fill: 'forwards' }); [...n.querySelectorAll('i')].forEach((e, k) => e.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'translateY(-5%)', opacity: 1, offset: .62 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 230 + k * 42, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' })); if (old) [...old.querySelectorAll('i')].forEach((e, k) => e.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-50%)', opacity: 0 }], { duration: 220, delay: k * 14, easing: 'ease-in', fill: 'forwards' })); }
  [...w.children].slice(0, -1).forEach(e => setTimeout(() => e.remove(), still ? 0 : 480)); }
document.fonts.ready.then(() => { if (said) $('word').style.width = wide($('word').lastElementChild); });

let THREE, gl; try { THREE = await import('./assets/vendor/three.module.min.js'); gl = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { gl = null; }
if (!gl) { stage.innerHTML = `<div class="plain">${SET.map(s => `<a href="${s.i.url}"><img src="posters/${s.id}.webp" alt="${safe(s.i.title)}"></a>`).join('')}</div>`; document.querySelector('.foot').hidden = true; say(SET[0]); } else start();

function start() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(44, 1, 10, 9000), geo = new THREE.PlaneGeometry(1, 1, 36, 48); stage.append(gl.domElement); gl.outputColorSpace = THREE.LinearSRGBColorSpace;
  const loader = new THREE.TextureLoader(), sheet = new THREE.PlaneGeometry(1, 1);
  const vert = `uniform float uT,uV,uK,uH; uniform vec2 uS; varying vec2 vU; varying vec3 vP;
    void main(){ vU=uv; vec3 p=vec3(position.xy*uS,0.); float a=uS.x; 
      // hung from the top: calm there, freer toward the hem. Speed bends the whole sheet.
      float loose=.35+.65*(1.-uv.y);
      float w=sin(uv.y*6.2+uT*1.15+uK)*.5+sin(uv.x*5.1-uT*.9+uK*2.1+uv.y*2.4)*.5+sin((uv.x+uv.y)*9.3+uT*1.7+uK)*.18;
      p.z+=w*a*.052*loose*uH; p.x+=sin(uv.y*4.4+uT*.8+uK)*a*.016*loose*uH; p.y+=sin(uv.x*6.1+uT*.9+uK*1.7)*a*.014*uH;
      p.z-=abs(uV)*a*.16*pow(abs(uv.x-.5)*2.,2.); p.x-=uV*a*.16*sin(uv.y*3.1416); p.z+=uV*a*.12*sin(uv.x*6.283);
      vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; gl_Position=projectionMatrix*m; }`;
  const frag = `uniform sampler2D uA; uniform float uF,uK,uD; varying vec2 vU; varying vec3 vP;
    float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    float fold(float x,float c){ float d=(x-c); return smoothstep(.010,0.,abs(d))*sign(d)*.5; }
    void main(){ vec3 c=texture2D(uA,vU).rgb; vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); float l=dot(n,normalize(vec3(-.42,.5,.9)));
      float e=.815; float shade=1.+(l-e)*.8; c*=clamp(shade,.84,1.16);
      c*=1.+.11*(fold(vU.x,.5)+fold(vU.y,.335)+fold(vU.y,.667)); c+=(h(floor(vU*vec2(620.,826.)))-.5)*.035; 
      c=mix(c,vec3(1.),uD); gl_FragColor=vec4(c,uF); }`;
  const P = SET.map((s, k) => { const u = { uA: { value: null }, uT: { value: 0 }, uV: { value: 0 }, uK: { value: k * 1.7 }, uH: { value: 1 }, uF: { value: 1 }, uD: { value: 0 }, uS: { value: new THREE.Vector2(1, 1) } }, m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, transparent: true, side: THREE.DoubleSide }));
    const sh = new THREE.Mesh(sheet, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uF: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uF; varying vec2 u; void main(){vec2 d=abs(u-.5)*2.; float a=(1.-smoothstep(.45,1.,d.x))*pow(max(0.,1.-d.y),1.5); gl_FragColor=vec4(0.,.16,.13,a*.34*uF);}' })); sh.renderOrder = -1; m.frustumCulled = false; scene.add(sh, m);
    const t = loader.load(`posters/${s.id}.webp`, () => { u.uA.value ||= t; P[k].ready = true; }); t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; m.visible = sh.visible = false; return { s, m, sh, u, still: t, film: null, b: 0, sc: 1, f: 1, ring: SHELVES.findIndex(h => h.id === s.i.shelf), at: RINGS.find(g => g.includes(s)).indexOf(s) }; });
  // a poster's film is only fetched and played while it is near the middle
  const play = p => { if (still || held) return; if (!p.film) { const v = p.film = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = `posters/${p.s.id}.mp4`; v.addEventListener('playing', () => { if (!p.vt) { p.vt = new THREE.VideoTexture(v); p.vt.colorSpace = THREE.NoColorSpace; } setTimeout(() => { p.u.uA.value = p.vt; }, 60); }); } if (p.film.paused) p.film.play().catch(() => {}); }, rest = p => p.film && !p.film.paused && p.film.pause();
  let W, H, pw, ph, eye, cy, D, g = 0, drag = null, moved = 0, held = still, hover = false, open = null, idle = 0, steps = 0, seen = true, raf = 0, last = 0, T = 0, bend = 0;
  const R = RINGS.map((list, k) => ({ n: list.length, pos: 0, to: 0, v: k ? 1 : 0 })), phone = () => W < 760;
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; const top = $('h').offsetTop + $('h').offsetHeight + H * .045, bot = H - document.querySelector('.foot').offsetTop + H * .03; ph = Math.min((H - top - bot) * .86, W * (phone() ? .56 : .3) * 4 / 3); eye = ph * .34; pw = ph * .75; cy = H / 2 - (top + (H - top - bot) / 2); gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(W, H); D = H / 2 / Math.tan(22 * Math.PI / 180); cam.aspect = W / H; cam.position.set(0, eye, D); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -eye / (H / 2); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); };
  const near = () => mod(Math.round(R[g].pos), R[g].n), front = () => RINGS[g][near()], go = d => { R[g].to = Math.round(R[g].to) + d; idle = 0; };
  function ring(k) { if (k === g) return; g = k; idle = steps = 0; tabs(); }
  const tabs = () => $('tabs').querySelectorAll('[data-k]').forEach(b => { const me = +b.dataset.k === g; b.setAttribute('aria-pressed', me); if (me && W < 1180) $('tabs').scrollTo({ left: b.offsetLeft - W / 2 + b.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' }); });
  function show(p) { open = p; const s = p.s, q = R[p.ring]; $('ok').textContent = `${KIND[s.i.type]}, ${s.i.size}`; $('ot').textContent = s.i.title; $('op').textContent = s.i.takeaway; $('og').href = s.i.url; hero.classList.add('is-open'); hero.style.backgroundColor = s.tint; let d = mod(p.at - Math.round(q.to), q.n); if (d > q.n / 2) d -= q.n; q.to = Math.round(q.to) + d; setTimeout(() => $('og').focus({ preventScroll: true }), 300); }
  function shut() { if (!open) return; open = null; hero.classList.remove('is-open'); hero.style.backgroundColor = ''; idle = 0; setTimeout(() => $('next').focus({ preventScroll: true }), 50); }
  const ease = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;
  function frame(now) { raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016), k60 = dt * 60, q = still ? 1 : 1 - Math.pow(.9, k60); last = now; if (!held) T += dt; idle += dt;
    // the ring steps round on its own; after one full turn it hands over to the next category
    if (!held && !drag && !hover && !open && idle > 3.4) { if (++steps >= R[g].n) ring((g + 1) % R.length); else go(1); idle = 0; }
    R.forEach((r, k) => { const was = r.pos; r.pos = drag && k === g || still ? r.to : ease(r.pos, r.to, 1 - Math.pow(.93, k60)); let v = mod(k - g + 2, R.length) - 2; if (Math.abs(v - r.v) > 2.5) r.v = v; r.v = ease(r.v, v, still ? 1 : 1 - Math.pow(.925, k60)); if (k === g) bend = ease(bend, Math.max(-1, Math.min(1, (r.pos - was) / Math.max(dt, .001) * .36)), 1 - Math.pow(.86, k60)); });
    if (!open) say(front());
    P.forEach(p => { const r = R[p.ring], sel = open === p, live = p.ring === g; if (Math.abs(r.v) > .97 && !sel) { p.m.visible = p.sh.visible = false; rest(p); return; } p.m.visible = p.sh.visible = p.ready === true;
      // rings are stacked like floors: changing category climbs, and unwinds, to the next one
      const a0 = mod((p.at - r.pos) / r.n + .5, 1) * TAU - Math.PI, a = a0 - (r.n < 6 ? .56 : .1) * Math.sin(a0) + r.v * 1.5, // small rings draw their neighbours forward, so the sides stay readable
        rx = Math.min(pw * 1.9, W * (phone() ? .74 : .5)), rz = rx * 1.12, c = Math.cos(a); let x = Math.sin(a) * rx, z = (c - 1) * rz, y = cy - r.v * H * 1.15, ry = Math.sin(a) * .66;
      p.b = ease(p.b, sel ? 1 : 0, q); p.f = ease(p.f, open && !sel ? 0 : 1, q); const big = phone() ? Math.min(H * .36, W * .9) : Math.min(H * .78, W * .4 * 4 / 3), sc = ease(1, big / ph, p.b); x = ease(x, phone() ? 0 : -W * .24, p.b); y = ease(y, phone() ? H / 2 - 62 - big / 2 : -14, p.b); z *= 1 - p.b; ry *= 1 - p.b; if (open && !sel) y -= (1 - p.f) * H * .12;
      p.x = x; p.y = y; p.z = z; p.sc = sc; p.m.position.set(x, y, z); p.m.rotation.y = ry; p.m.renderOrder = z; p.sh.renderOrder = z - .5; p.u.uS.value.set(pw * sc, ph * sc); p.u.uT.value = T; p.u.uV.value = live ? bend : 0; const fade = p.f * (1 - Math.min(1, Math.max(0, (Math.abs(r.v) - .18) / .5))); p.u.uF.value = fade; p.u.uD.value = (1 - c) * .22 * (1 - p.b); p.u.uH.value = ease(p.u.uH.value, still ? .04 : .07 + Math.min(.95, Math.abs(bend) * 1.5 + Math.abs(r.v) * 1.6) * (1 - p.b), 1 - Math.pow(.93, k60)); // flat at rest, cloth only while it travels
      p.sh.position.set(x, y - ph * sc * .5 - pw * .03, z + pw * .05); p.sh.rotation.set(-Math.PI / 2, 0, ry); p.sh.scale.set(pw * sc * 1.28, pw * sc * .62, 1); p.sh.material.uniforms.uF.value = fade * (.8 + .2 * c); (live && (open ? sel : c > .1)) ? play(p) : rest(p); });
    gl.render(scene, cam); }
  const hit = e => { const b = gl.domElement.getBoundingClientRect(), X = e.clientX - b.left - W / 2, Y = H / 2 - (e.clientY - b.top); return P.filter(p => p.m.visible && p.f > .5 && p.ring === g && (k => Math.abs(X - p.x * k) < pw * p.sc * k / 2 * Math.cos(p.m.rotation.y) && Math.abs(Y - (p.y - eye) * k - eye) < ph * p.sc * k / 2)(D / (D - p.z))).sort((a, b) => b.z - a.z)[0] || null; };
  stage.addEventListener('pointerdown', e => { if (open || e.button) return; drag = { x: e.clientX, v: 0 }; moved = 0; R[g].to = R[g].pos; });
  addEventListener('pointermove', e => { if (drag) { const dx = e.clientX - drag.x; drag.x = e.clientX; moved += Math.abs(dx); const d = -dx / (pw * 1.3); R[g].to += d; drag.v = ease(drag.v, d, .4); if (moved > 6) stage.classList.add('drag'); } else if (e.target === gl.domElement) { const h = hit(e); hover = !!h && e.pointerType === 'mouse'; stage.style.cursor = h ? 'pointer' : ''; } else hover = false; });
  const up = () => { if (!drag) return; R[g].to = Math.round(R[g].to + drag.v * 7); drag = null; idle = 0; stage.classList.remove('drag'); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  stage.addEventListener('click', e => { if (moved > 6) return; const p = hit(e); if (open) return p === open ? $('og').click() : shut(); if (p) show(p); });
  // sideways wheel moves the posters; up and down still scrolls the page
  let wheel; stage.addEventListener('wheel', e => { if (open || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); R[g].to += e.deltaX / pw * .8; idle = 0; clearTimeout(wheel); wheel = setTimeout(() => { R[g].to = Math.round(R[g].to); }, 130); }, { passive: false });
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1); $('shut').onclick = shut; $('tabs').innerHTML = SHELVES.map((s, k) => `<button data-k="${k}"><em>${RINGS[k].length} pieces</em><b>${s.name}</b></button>`).join('') + '<button id="hold"></button>'; $('tabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) ring(+b.dataset.k); }); const face = () => { $('hold').innerHTML = ICON[held ? 'play' : 'pause']; $('hold').setAttribute('aria-label', held ? 'Start the movement' : 'Pause the movement'); }; $('hold').onclick = () => { held = !held; idle = 0; face(); if (held) P.forEach(rest); }; face();
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || !seen) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const d = e.key === 'ArrowRight' ? 1 : -1; if (!open) go(d); else show(P.find(p => p.ring === g && p.at === mod(open.at + d, R[g].n))); } });
  new ResizeObserver(size).observe(hero); size(); ring(Math.max(0, SHELVES.findIndex(s => s.id === asked))); tabs(); R.forEach((r, k) => { r.v = k === g ? 0 : 1; }); new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) { last = performance.now(); raf = requestAnimationFrame(frame); } else P.forEach(rest); }).observe(hero);
}
