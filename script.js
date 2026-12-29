const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, W = Math.round(w * d), H = Math.round(h * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; };
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };

// ---------- The sky behind the whole page ----------
function cloud(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); for (const [a, b, r] of [[0, 0, 20], [24, -12, 26], [54, -4, 22], [78, 4, 15]]) { g.moveTo(x + a * s + r * s, y + b * s); g.arc(x + a * s, y + b * s, r * s, 0, 2 * Math.PI); } g.roundRect(x - 20 * s, y, 113 * s, 19 * s, 10 * s); g.fill('nonzero'); }
function paintSky(t) {
  const [g, w, h] = fit($('sky')), s = Sky.state, k = g.createLinearGradient(0, 0, 0, h); s.sky.forEach((c, i) => k.addColorStop(i / 2, c)); g.fillStyle = k; g.fillRect(0, 0, w, h);
  if (s.phase === 'night' || s.phase === 'dusk') { g.fillStyle = '#fff1d6'; for (let i = 0, n = Math.min(420, w * h / (s.phase === 'night' ? 6000 : 24000)); i < n; i++) { const z = 1 + hash(i * 9) * 2; g.globalAlpha = (.3 + .6 * hash(i * 3)) * (calm ? 1 : .7 + .3 * Math.sin(t * (1 + hash(i * 4)) + i)); g.fillRect(hash(i) * w, hash(i * 5) * h, z, z); } g.globalAlpha = 1; }
  g.globalAlpha = s.phase === 'night' ? .4 : s.phase === 'dusk' ? .4 : .75;
  for (let i = 0, n = Math.max(4, w / 300 | 0); i < n; i++) { const z = .7 + hash(i + 3) * 1.1, span = w + 260 * z; cloud(g, (hash(i * 7) * span + t * (4 + 5 * hash(i))) % span - 130 * z, h * (.07 + .86 * ((i + hash(i * 2) * .7) / n)), z, s.cloud); }
  g.globalAlpha = 1;
}

// ---------- Nimbus ----------
const INK = '#2b1810', TAN = '#d9853f', DEEP = '#b56a2e', CREAM = '#fff3df', BLUE = '#5fb4e0';
function ell(g, x, y, a, b, f, r = 0, line = 2.2) { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); if (line) { g.strokeStyle = INK; g.lineWidth = line * 2; g.stroke(); } g.fillStyle = f; g.fill(); }
function limb(g, x, y, x2, y2, w, f, sock) { g.lineCap = 'round'; for (const [c, k] of [[INK, w + 4], [f, w]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.strokeStyle = c; g.lineWidth = k; g.stroke(); } if (sock) { g.beginPath(); g.moveTo(x + (x2 - x) * .55, y + (y2 - y) * .55); g.lineTo(x2, y2); g.strokeStyle = CREAM; g.lineWidth = w; g.stroke(); } }
function tail(g, t, still) { // the famous one: grows out of his back, curls over, white at the tip
  const wag = still ? 0 : Math.sin(t * 13) * .09, pts = []; for (let i = 0; i < 19; i++) { const q = i / 18, a = 1.15 + q * 4.9 + wag * q * 2, r = 12 - q * 1.2; pts.push([-34.5 + Math.cos(a) * r + q * 1.5, -43.5 + Math.sin(a) * r, (6.5 + Math.sin(Math.min(1, q * 1.35 + .12) * Math.PI * .86) * 7 - q * .8) * .9]); }
  for (const p of pts) ell(g, p[0], p[1], p[2], p[2], TAN); pts.forEach((p, i) => { g.beginPath(); g.arc(p[0], p[1], p[2], 0, 7); g.fillStyle = i > 13 ? CREAM : TAN; g.fill(); });
}
function ear(g, x, y, r) { g.save(); g.translate(x, y); g.rotate(r); g.lineJoin = 'round'; for (const [k, f] of [[1, TAN], [.55, '#f2a9a0']]) { g.beginPath(); g.moveTo(-8 * k, 3); g.quadraticCurveTo(-9 * k, -15 * k, -1, -25 * k); g.quadraticCurveTo(9 * k, -14 * k, 8 * k, 3); g.closePath(); if (k === 1) { g.strokeStyle = INK; g.lineWidth = 4.4; g.stroke(); } g.fillStyle = f; g.fill(); } g.restore(); }
function face(g, t, asleep, bark) {
  ear(g, -11, -11, -.3); ear(g, 8, -12, .3); ell(g, 0, 0, 18, 16, TAN);
  g.save(); g.beginPath(); g.ellipse(0, 0, 18, 16, 0, 0, 7); g.clip(); g.fillStyle = CREAM; g.beginPath(); g.moveTo(3, -17); g.quadraticCurveTo(9, -17, 8, -9); g.quadraticCurveTo(8, -2, 22, 1); g.lineTo(22, 20); g.lineTo(-6, 20); g.quadraticCurveTo(-4, 6, 1, 0); g.quadraticCurveTo(5, -8, 3, -17); g.fill(); g.restore();
  if (!asleep) { ell(g, 11, 12, bark ? 7 : 6, bark ? 7 : 5, INK, 0, 0); ell(g, 12, 14.5, 3.6, bark ? 5.4 : 4.2, '#ff7f8d', .15, 0); }
  ell(g, 14, 5.6, 10.5, 6, CREAM, .05); ell(g, 22, 2, 4, 3.2, INK, 0, 0); g.fillStyle = CREAM; g.beginPath(); g.ellipse(9, 5, 9, 5.4, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 2.2; g.lineCap = 'round';
  if (asleep) { for (const x of [-1, 11]) { g.beginPath(); g.arc(x, -6, 3.4, .3, 2.8); g.stroke(); } }
  else { const blink = !calm && t % 3.7 < .12; for (const [x, a] of [[-1, 3.2], [11.5, 2.7]]) { ell(g, x, -6.2, a, blink ? .7 : 4, INK, 0, 0); if (!blink) ell(g, x + .9, -7.7, 1.2, 1.2, '#fff', 0, 0); } }
}
function running(g, t, run, air) {
  const s = Math.sin, bob = air ? 0 : Math.abs(s(run)) * 3, leg = (x, ph, f) => { const k = air ? (x > 0 ? 13 : -13) : s(run + ph) * 11; limb(g, x, -15, x + k, (air ? -6 : -5) - Math.max(0, Math.cos(run + ph)) * 6, 8.5, f, true); };
  g.save(); g.translate(0, -bob); leg(-19, 2.6, DEEP); leg(17, .6, DEEP); tail(g, t);
  ell(g, 0, -26, 33, 15, TAN); g.save(); g.beginPath(); g.ellipse(0, -26, 33, 15, 0, 0, 7); g.clip(); ell(g, 2, -12, 28, 7, CREAM, 0, 0); ell(g, 31, -25, 15, 20, CREAM, 0, 0); g.strokeStyle = BLUE; g.lineWidth = 6; g.beginPath(); g.moveTo(9, -44); g.quadraticCurveTo(14, -26, 10, -8); g.moveTo(12, -31); g.lineTo(34, -27); g.stroke(); g.restore();
  leg(-15, 0, TAN); leg(21, 3.4, TAN); g.translate(30, -46 + (air ? -2 : s(run * 2) * .8)); face(g, t, false, air); g.restore();
}
function sleeping(g, t) {
  const b = calm ? 0 : Math.sin(t * 1.5) * 1.2; g.save(); g.translate(2, 13); tail(g, 0, true); g.restore();
  ell(g, 0, -14 - b * .4, 36, 15 + b * .7, TAN); g.save(); g.beginPath(); g.ellipse(0, -14 - b * .4, 36, 15 + b * .7, 0, 0, 7); g.clip(); ell(g, 6, 2, 34, 8, CREAM, 0, 0); g.restore();
  limb(g, 26, -4, 52, -4, 8.5, TAN, true); g.save(); g.translate(35, -17 + b * .3); g.rotate(.12); face(g, t, true); g.restore();
  g.fillStyle = '#fff1d6'; for (let i = 0; i < 3; i++) { const q = calm ? i / 3 + .15 : (t * .28 + i / 3) % 1; g.globalAlpha = Math.sin(q * Math.PI); g.font = `${11 + q * 12}px Lilita, sans-serif`; g.fillText('z', 56 + q * 24 + Math.sin(q * 6) * 4, -36 - q * 42); } g.globalAlpha = 1;
}
function sock(g) { g.save(); g.lineJoin = g.lineCap = 'round'; const p = new Path2D('M-7 -17 L6 -17 L6 -2 Q7 3 13 4 Q19 6 17 11 Q15 15 8 14 L-2 13 Q-8 12 -7 4 Z'); g.strokeStyle = INK; g.lineWidth = 4.4; g.stroke(p); g.fillStyle = '#fff3df'; g.fill(p); g.clip(p); g.fillStyle = '#ff6b57'; for (const y of [-14, -7, 0]) g.fillRect(-9, y, 20, 3.4); g.beginPath(); g.arc(17, 10, 7, 0, 7); g.fill(); g.restore(); }

// ---------- The park: Nimbus chases a sock by day and sleeps at night. Tap to make him jump, or wake him up. ----------
let jumpAt = -9, wokeAt = -99, visible = true;
function paintPark(t) {
  const [g, w, h] = fit($('park')), s = Sky.state, big = w > 760, z = Math.max(1.15, Math.min(big ? 3.2 : 2, h / 300, w / 330)), lawn = Math.max(96, h * .19), top = h - lawn, floor = h - lawn * .42;
  g.clearRect(0, 0, w, h);
  const r = Math.max(42, Math.min(w * .075, h * .13)), f = s.along, mx = big ? w * (.56 + .36 * f) : w * (.2 + .6 * f), my = (big ? h * .5 : h * .66) - Math.sin(f * Math.PI) * h * (big ? .27 : .07);
  if (s.sun) {
    const warm = s.phase !== 'day', c = s.phase === 'dusk' ? '#ffb35c' : '#ffe066'; g.fillStyle = warm ? 'rgba(255,205,120,.3)' : 'rgba(255,250,215,.55)'; g.beginPath(); g.arc(mx, my, r * 1.75, 0, 7); g.fill();
    g.fillStyle = c; for (let i = 0; i < 12; i++) { g.save(); g.translate(mx, my); g.rotate((calm ? 0 : t * .12) + i * Math.PI / 6); g.beginPath(); g.moveTo(r * 1.12, -r * .15); g.lineTo(r * 1.5, 0); g.lineTo(r * 1.12, r * .15); g.fill(); g.restore(); } g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
  } else { g.fillStyle = 'rgba(140,190,245,.18)'; g.beginPath(); g.arc(mx, my, r * 1.7, 0, 7); g.fill(); g.fillStyle = '#fff1d6'; g.beginPath(); g.arc(mx, my, r * 1.2, 0, 7); g.fill(); g.fillStyle = '#ead7b4'; for (const [a, b, q] of [[-.4, -.3, .2], [.35, .3, .27], [.3, -.55, .12], [-.25, .55, .14]]) { g.beginPath(); g.arc(mx + a * r, my + b * r, q * r, 0, 7); g.fill(); } }
  const asleep = s.phase === 'night' && t - wokeAt > 4, trot = s.phase !== 'night', go = calm || !trot ? 0 : t;
  const hill = (col, base, amp, len, sp) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 12; x += 12) { const q = (x + go * sp) / len; g.lineTo(x, base - amp * (.55 + .3 * Math.sin(q) + .2 * Math.sin(q * 2.3 + 1))); } g.lineTo(w, h); g.fill(); };
  hill(s.far, top + 6, h * .16, 260, 7); hill(s.hill, top + 8, h * .08, 170, 16);
  const step = 330 * Math.min(1.6, z * .6), off = go * 34; for (let i = Math.floor(off / step) - 1; i < (off + w) / step + 1; i++) { const x = i * step - off + hash(i + 5) * step * .5, q = (.8 + hash(i + 9) * .5) * Math.min(1.9, z * .7), y = top + 10; g.fillStyle = s.phase === 'night' ? '#0e2b2a' : s.phase === 'dusk' ? '#3a2438' : '#8a5a3a'; g.fillRect(x - 5 * q, y - 52 * q, 10 * q, 54 * q); g.fillStyle = s.phase === 'night' ? '#123a37' : s.phase === 'dusk' ? '#34474a' : s.phase === 'dawn' ? '#8fbd6b' : '#4aa34d'; for (const [a, b, c] of [[-17, -58, 20], [17, -60, 20], [0, -78, 24], [0, -54, 20]]) { g.beginPath(); g.arc(x + a * q, y + b * q, c * q, 0, 7); g.fill(); } }
  g.fillStyle = s.grass; g.fillRect(0, top, w, lawn); const run = go * 210;
  for (let i = Math.floor(run / 46) - 1; i < (run + w) / 46 + 1; i++) { const x = i * 46 - run + hash(i) * 30, y = top + 12 + hash(i * 3) * (lawn - 24), q = .8 + (y - top) / lawn; g.strokeStyle = s.blade; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); for (const a of [-5, 0, 5]) { g.moveTo(x + a * .4 * q, y); g.lineTo(x + a * q, y - (a ? 8 : 11) * q); } g.stroke(); if (hash(i * 11) > .72) { const u = x + 20; g.fillStyle = s.phase === 'night' ? '#9fb4dd' : '#fff'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(u + Math.cos(k * 1.257) * 4 * q, y - 5 + Math.sin(k * 1.257) * 4 * q, 2.7 * q, 0, 7); g.fill(); } g.fillStyle = '#ffc93c'; g.beginPath(); g.arc(u, y - 5, 2.6 * q, 0, 7); g.fill(); } }
  if (s.phase === 'night' || s.phase === 'dusk') for (let i = 0; i < 16; i++) { const x = (hash(i + 60) * w + Math.sin(t * .4 + i) * 26) % w, y = top - h * .1 + hash(i + 80) * (lawn + h * .02) + Math.cos(t * .6 + i * 2) * 14; g.fillStyle = '#ffe98a'; g.globalAlpha = calm ? .7 : .35 + .45 * Math.sin(t * 2.2 + i * 1.7); if (g.globalAlpha > 0) { g.beginPath(); g.arc(x, y, 2.8, 0, 7); g.fill(); } } g.globalAlpha = 1;
  const a = t - jumpAt, up = a > 0 && a < .8 ? 4 * a / .8 * (1 - a / .8) : 0, x = big ? w * .7 : w * .4;
  g.fillStyle = 'rgba(20,20,40,.2)'; g.beginPath(); g.ellipse(x, floor + 3, 42 * z * (1 - up * .3), 5 * z, 0, 0, 7); g.fill();
  g.save(); g.translate(x, floor - up * 62 * z); g.scale(z, z); if (asleep) sleeping(g, t); else running(g, t, trot ? (calm ? 1 : t * 17) : 0, up > 0); g.restore();
  if (trot) { const hop = calm ? .4 : Math.abs(Math.sin(t * 5.2)); g.save(); g.translate(x + (92 + (calm ? 0 : Math.sin(t * 1.3) * 7)) * z, floor - (16 + hop * 26) * z); g.rotate(calm ? .2 : Math.sin(t * 5.2) * .45); g.scale(z, z); sock(g); g.restore(); }
}
document.querySelector('header').addEventListener('pointerdown', () => { const t = performance.now() / 1000; if (Sky.state.phase === 'night' && t - wokeAt > 4) { wokeAt = t; $('now').textContent = "I'm awake! Did you bring a sock?"; setTimeout(clock, 4200); } else { wokeAt = Math.max(wokeAt, Sky.state.phase === 'night' ? t : -99); if (t - jumpAt > .8) jumpAt = t; } });
new IntersectionObserver(e => visible = e.at(-1).isIntersecting).observe($('park'));
let skyAt = -1;
function frame(ms) { const t = ms / 1000; if (visible) paintPark(t); if (t - skyAt > .07 || skyAt < 0) { skyAt = t; paintSky(t); } if (!calm) requestAnimationFrame(frame); }
const still = () => { if (calm) { skyAt = -1; visible = true; frame(0); } }; addEventListener('resize', still); document.fonts.ready.then(still); requestAnimationFrame(frame);

// ---------- The time where the visitor is ----------
const SAY = { dawn: "Good morning! I'm up early for breakfast.", day: "It's daytime, so I'm at the park.", dusk: 'The sun is setting. One more sock!', night: "It's nighttime, so I'm asleep. Tap to wake me up." };
function clock() { Sky.update(); const s = Sky.state, d = new Date(); if (s.preview) d.setHours(Math.floor(s.hour), s.hour % 1 * 60); $('now').textContent = `${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} · ${SAY[s.phase]}`; still(); }
clock(); setInterval(clock, 15000); addEventListener('visibilitychange', () => { if (!document.hidden) clock(); });
{ const b = new Date(2025, 6, 26), n = new Date(); let m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth() - (n.getDate() < b.getDate() ? 1 : 0); const y = Math.floor(m / 12); m %= 12; $('age').textContent = n.getMonth() === 6 && n.getDate() === 26 ? "(it's today!)" : `(I'm ${y} year${y > 1 ? 's' : ''}${m ? ` and ${m} month${m > 1 ? 's' : ''}` : ''} old)`; }

// ---------- Menu ----------
{ const links = [...document.querySelectorAll('nav a:not(.corner)')], mark = () => { let at = -1; links.forEach((a, i) => { if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .4) at = i; }); links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }; addEventListener('scroll', mark, { passive: true }); mark(); }

// ---------- Photos ----------
{
  const box = $('viewer'), all = [...document.querySelectorAll('.gallery [data-full]')]; let at = 0;
  const show = i => { at = (i + all.length) % all.length; $('photo').src = all[at].dataset.full; $('photo').alt = all[at].firstElementChild.alt; };
  document.querySelectorAll('[data-full]').forEach(b => b.onclick = () => { show(all.findIndex(a => a.dataset.full === b.dataset.full)); box.showModal(); });
  $('prev').onclick = () => show(at - 1); $('next').onclick = () => show(at + 1); $('close').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); };
  box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
}

// ---------- Videos ----------
{
  const box = $('tv'), note = document.querySelector('.offline'), net = () => note.hidden = navigator.onLine; addEventListener('online', net); addEventListener('offline', net); net();
  document.querySelectorAll('[data-video]').forEach(b => b.onclick = () => {
    const id = b.dataset.video, wide = 'wide' in b.dataset, name = (b.querySelector('strong') || b.firstElementChild).textContent || b.firstElementChild.alt; $('tvbox').className = wide ? 'wide' : ''; $('tvlink').href = 'https://www.youtube.com/' + (wide ? 'watch?v=' : 'shorts/') + id;
    if (navigator.onLine) { const f = document.createElement('iframe'); Object.assign(f, { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, title: name, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', referrerPolicy: 'strict-origin-when-cross-origin' }); $('tvbox').replaceChildren(f); }
    else $('tvbox').innerHTML = "<p>This video needs the internet. Come back when you're online!</p>";
    box.showModal();
  });
  $('tvclose').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.onclose = () => $('tvbox').replaceChildren();
}

// ---------- Works with no internet after the first visit ----------
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
