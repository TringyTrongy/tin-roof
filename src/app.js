import { KINDS, drop, hear, falling, rain, random } from './drops.js';
import { plan, finder, paint, splash } from './street.js';
const $ = (id) => document.getElementById(id), view = $('street'), g = view.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'), back = document.createElement('canvas'), r = random(20261225), FALL = 0.11, MANY = 10;
const LEVEL = { tin: 0.8, tile: 1, leaf: 1.1, tarp: 1, bucket: 0.6, puddle: 0.62, ground: 0.3 }, NAMES = { tin: 'the tin roof', tile: 'the tiles', leaf: 'the banana leaves', tarp: 'the tarpaulin', bucket: 'the bucket', puddle: 'the puddle', ground: 'the bare ground' };
let things = [], find = () => 0, ear = [0.5, 0.5], much = 0.5, hits = [], ctx = null, out = null, bed = null, bank = {}, on = false, last = 0, near = '', busy = 0, chosen = 'puddle';
const w = () => view.width, h = () => view.height, unit = () => Math.min(w(), h()) / 900, what = (x, y) => { const i = find(x, y); return i ? things[i - 1].kind : 'ground'; };

/* sound */
function wake() {
  ctx = new AudioContext(); const squeeze = ctx.createDynamicsCompressor(); squeeze.threshold.value = -16; squeeze.ratio.value = 5; squeeze.attack.value = 0.002; squeeze.release.value = 0.12; out = ctx.createGain(); out.gain.value = 0; out.connect(squeeze).connect(ctx.destination);
  for (const k of KINDS) bank[k] = Array.from({ length: MANY }, (_, i) => { const s = drop(k, i, ctx.sampleRate), b = ctx.createBuffer(1, s.length, ctx.sampleRate); b.copyToChannel(s, 0); return b; }); bank.ground = bank.leaf;
  const n = ctx.sampleRate * 4, b = ctx.createBuffer(2, n, ctx.sampleRate), q = random(99); for (const c of [0, 1]) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += (q() * 2 - 1 - l) * 0.3; d[i] = l; } const f = 4000; for (let i = 0; i < f; i++) d[i] = d[i] * i / f + d[n - f + i] * (1 - i / f); } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / ctx.sampleRate; bed = ctx.createGain(); bed.gain.value = 0; s.connect(bed).connect(out); s.start(); level();
}
function level() { if (bed) bed.gain.setTargetAtTime(0.16 * much ** 2.2, ctx.currentTime, 0.2); }
function sing(kind, x, y, size, wait) { const e = hear(x / w() - ear[0], (y / h() - ear[1]) * h() / w()), loud = e.loud * LEVEL[kind] * (0.35 + 0.65 * size) * (0.5 + r() * 0.5) * 0.55, i = Math.floor(r() * MANY), speed = 1.25 - 0.4 * size + r() * 0.1; window.__log?.push([kind, i, loud, e.side, speed, wait]); if (!on || !ctx || loud < 0.012 || busy > 160) return; const s = ctx.createBufferSource(), a = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = bank[kind][i]; s.playbackRate.value = speed; a.gain.value = loud; p.pan.value = e.side; s.connect(a).connect(p).connect(out); busy++; s.onended = () => busy--; s.start(ctx.currentTime + wait); }
$('go').onclick = async () => { if (!ctx) wake(); on = !on; if (on) await ctx.resume(); out.gain.setTargetAtTime(on ? 2.6 : 0, ctx.currentTime, 0.08); $('go').textContent = on ? 'Stop the sound' : 'Hear it'; };

/* rain */
function pour(dt, spread, seen) { const { rate, big } = rain(much), n = Math.min(900, falling(rate, dt, r)); for (let i = 0; i < n; i++) { const x = r() * w(), y = r() * h(), kind = what(x, y), size = big * (0.6 + r() * 0.8), late = r() * spread; if (seen) hits.push({ x, y, kind, size, t: -FALL - late }); sing(kind, x, y, Math.min(1, size), late + (seen ? FALL : 0.05)); } }
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, Math.max(0, t - last) / 1000); last = t; pour(dt, dt, true); g.drawImage(back, 0, 0); const u = unit(), cx = w() / 2, cy = h() / 2, calm = still.matches; g.lineCap = 'round';
  let keep = 0; for (const q of hits) { q.t += dt; if (q.t < 0) { if (!calm && q.t > -FALL) { const far = -q.t / FALL, a = 0.3 * far, b = a + 0.055; g.strokeStyle = `rgba(235,244,240,${(0.55 * (1 - far)).toFixed(3)})`; g.lineWidth = 1.5 * u; g.beginPath(); g.moveTo(q.x + (q.x - cx) * a, q.y + (q.y - cy) * a); g.lineTo(q.x + (q.x - cx) * b, q.y + (q.y - cy) * b); g.stroke(); } } else splash(g, q.kind, q.x, q.y, q.t / 0.75, q.size, u); if (q.t < 0.75) hits[keep++] = q; } hits.length = keep;
  const ex = ear[0] * w(), ey = ear[1] * h(); g.lineWidth = 7 * u; g.strokeStyle = 'rgba(30,10,8,.75)'; for (const [c, l] of [['rgba(30,10,8,.8)', 8], ['#ffe27a', 4]]) { g.strokeStyle = c; g.lineWidth = l * u; g.beginPath(); g.arc(ex, ey, 24 * u, 0, 7); g.stroke(); g.beginPath(); g.arc(ex, ey, 4 * u, 0, 7); g.stroke(); }
}
let hidden = 0; document.addEventListener('visibilitychange', () => { clearInterval(hidden); if (document.hidden) { let then = performance.now(); hidden = setInterval(() => { const now = performance.now(), dt = Math.min(2, (now - then) / 1000); then = now; if (on) pour(dt, dt, false); }, 250); } else { hits = []; last = performance.now(); } });

/* where you listen */
function listen(x, y) { ear = [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))]; const k = what(ear[0] * w(), ear[1] * h()); if (k !== near) { near = k; $('near').textContent = `You are over ${NAMES[k]}.`; } for (const b of document.querySelectorAll('[data-kind]')) b.setAttribute('aria-pressed', b.dataset.kind === k); }
const move = (e) => { const q = view.getBoundingClientRect(); listen((e.clientX - q.left) / q.width, (e.clientY - q.top) / q.height); };
view.addEventListener('pointerdown', (e) => { view.setPointerCapture(e.pointerId); move(e); }); view.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) move(e); });
for (const b of document.querySelectorAll('[data-kind]')) b.onclick = () => { chosen = b.dataset.kind; listen(...things.find((t) => t.kind === chosen).at); };
$('much').oninput = () => { much = +$('much').value; tell(); level(); }; function tell() { const t = much < 0.15 ? 'a few drops' : much < 0.4 ? 'drizzle' : much < 0.7 ? 'steady rain' : much < 0.9 ? 'heavy rain' : 'downpour'; $('word').textContent = t; $('much').setAttribute('aria-valuetext', t); }
let first = true; function size() { const q = view.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); view.width = back.width = Math.max(1, Math.round(q.width * d)); view.height = back.height = Math.max(1, Math.round(q.height * d)); things = plan(w(), h()); find = finder(things); paint(back, things); hits = []; if (first) { first = false; listen(...things[0].at); } else listen(...ear); }
new ResizeObserver(size).observe(view); size(); tell(); requestAnimationFrame(frame);
