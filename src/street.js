/** A lane in the monsoon, seen straight from above. The same outlines are used for painting and for finding out what a drop hits. */
import { random } from './drops.js';
const TAU = Math.PI * 2;
/** Outlines for a picture w wide and h high. Later ones lie on top. */
export function plan(w, h) {
  const tall = h > w * 1.05, P = (pts) => pts.map(([x, y]) => [x * w, y * h]), m = Math.min(w, h), n = Math.min(w * 0.62, h), bx = w < h * 1.35 ? 0.74 : 0.625;
  const blob = (cx, cy, r, sx, sy, seed) => { const q = random(seed), a = [q() * 6, q() * 6, q() * 6]; return Array.from({ length: 60 }, (_, i) => { const t = i / 60 * TAU, k = r * (1 + 0.1 * Math.sin(2 * t + a[0]) + 0.07 * Math.sin(3 * t + a[1]) + 0.03 * Math.sin(5 * t + a[2])); return [cx * w + Math.cos(t) * k * sx, cy * h + Math.sin(t) * k * sy]; }); };
  const leaf = (cx, cy, len, wide, turn) => { const c = Math.cos(turn), s = Math.sin(turn), out = []; for (let i = 0; i <= 24; i++) { const t = i / 24, y = Math.sin(Math.PI * t ** 0.8) ** 0.7 * wide; out.push([t * len, y]); } for (let i = 24; i >= 0; i--) { const t = i / 24, y = -(Math.sin(Math.PI * t ** 0.8) ** 0.7) * wide; out.push([t * len, y]); } return out.map(([x, y]) => [cx * w + x * c - y * s, cy * h + x * s + y * c]); };
  const round = (cx, cy, r) => Array.from({ length: 48 }, (_, i) => [cx * w + r * Math.cos(i / 48 * TAU), cy * h + r * Math.sin(i / 48 * TAU)]);
  return tall ? [
    { kind: 'puddle', at: [0.3, 0.58], shape: blob(0.3, 0.58, m * 0.24, 1.05, 0.8, 5) },
    { kind: 'tin', at: [0.7, 0.2], shape: P([[0.36, -0.02], [1.02, -0.02], [1.02, 0.37], [0.42, 0.4]]) },
    { kind: 'tile', at: [0.18, 0.86], shape: P([[-0.02, 0.76], [0.47, 0.73], [0.5, 1.02], [-0.02, 1.02]]) },
    { kind: 'tarp', at: [0.8, 0.87], shape: P([[0.58, 0.77], [1.02, 0.74], [1.02, 1.02], [0.55, 1.02]]) },
    ...[[1.02, 0.52, 0.62, 0.105, 2.85], [1.04, 0.6, 0.55, 0.1, 3.3], [1.02, 0.46, 0.5, 0.09, 2.5]].map(([x, y, l, q, t]) => ({ kind: 'leaf', at: [0.78, 0.54], shape: leaf(x, y, l * m, q * m, t), root: [x * w, y * h], turn: t, len: l * m, wide: q * m })),
    { kind: 'bucket', at: [0.18, 0.17], shape: round(0.18, 0.17, m * 0.11), r: m * 0.11 },
  ] : [
    { kind: 'puddle', at: [0.39, 0.55], shape: blob(0.39, 0.55, m * 0.2, 1.25, 0.8, 5) },
    { kind: 'tin', at: [0.76, 0.2], shape: P([[0.5, -0.02], [1.02, -0.02], [1.02, 0.46], [0.55, 0.42]]) },
    { kind: 'tile', at: [0.13, 0.84], shape: P([[-0.02, 0.66], [0.27, 0.69], [0.25, 1.02], [-0.02, 1.02]]) },
    { kind: 'tarp', at: [0.48, 0.88], shape: P([[0.335, 0.8], [0.62, 0.76], [0.64, 1.02], [0.32, 1.02]]) },
    ...[[1.03, 0.78, 0.62, 0.095, 3.0], [1.02, 0.92, 0.6, 0.09, 3.45], [1.01, 0.66, 0.5, 0.08, 2.62]].map(([x, y, l, q, t]) => ({ kind: 'leaf', at: [0.86, 0.76], shape: leaf(x, y, l * n, q * n, t), root: [x * w, y * h], turn: t, len: l * n, wide: q * n })),
    { kind: 'bucket', at: [bx, 0.57], shape: round(bx, 0.57, m * 0.085), r: m * 0.085 },
  ];
}
const trace = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
/** Which thing is at x, y: 0 for the ground, else index + 1. The last one that covers the point lies on top. */
export const inside = (shape, x, y) => { let yes = false; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) { const [a, b] = shape[i], [c, d] = shape[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) yes = !yes; } return yes; };
export const finder = (things) => (x, y) => { for (let i = things.length - 1; i >= 0; i--) if (inside(things[i].shape, x, y)) return i + 1; return 0; };
export function paint(canvas, things) {
  const g = canvas.getContext('2d'), w = canvas.width, h = canvas.height, m = Math.min(w, h), r = random(17), u = m / 900;
  g.fillStyle = '#5a2a20'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(35,14,12,.16)' : 'rgba(190,110,80,.09)'; g.beginPath(); g.ellipse(r() * w, r() * h, (1 + r() * 5) * u, (1 + r() * 3) * u, r() * 3, 0, TAU); g.fill(); }
  const shade = (pts, x, y, a) => { g.save(); g.translate(x * u, y * u); g.fillStyle = `rgba(22,8,10,${a})`; trace(g, pts); g.fill(); g.restore(); };
  for (const t of things) {
    if (t.kind !== 'puddle') shade(t.shape, 14, 20, 0.5); g.save(); trace(g, t.shape); g.clip(); const xs = t.shape.map((p) => p[0]), ys = t.shape.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (t.kind === 'puddle') { g.fillStyle = '#8fa3a0'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#b4c3bd'; g.beginPath(); g.ellipse((x0 + x1) / 2 + 20 * u, (y0 + y1) / 2 - 14 * u, (x1 - x0) * 0.36, (y1 - y0) * 0.3, -0.2, 0, TAU); g.fill(); g.lineWidth = 12 * u; g.strokeStyle = '#6d5a50'; trace(g, t.shape); g.stroke(); }
    if (t.kind === 'tin') { // ribs run downhill, square to the lower edge
      const [p, q] = [t.shape[3], t.shape[2]], step = 26 * u, long = Math.hypot(x1 - x0, y1 - y0) * 1.2, wide = Math.ceil(long / step) + 3; g.translate(...p); g.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); g.fillStyle = '#7f8f90'; g.fillRect(-long, -long, long * 3, long * 1.4);
      for (let i = -4; i < wide; i++) { g.fillStyle = '#a9b7b4'; g.fillRect(i * step, -long, step * 0.34, long * 1.4); g.fillStyle = '#566567'; g.fillRect((i + 0.62) * step, -long, step * 0.24, long * 1.4); }
      const seam = -(y1 - y0) * 0.5, drip = (i, y, l, c) => { g.fillStyle = c; g.beginPath(); g.moveTo((i + 0.02) * step, y); g.lineTo((i + 0.6) * step, y); g.lineTo((i + 0.44) * step, y + l * 0.7); g.quadraticCurveTo((i + 0.32) * step, y + l * 1.1, (i + 0.2) * step, y + l * 0.7); g.fill(); };
      for (let i = 0; i < 11; i++) { const k = 2 + i * 4 - (i % 3 === 1 ? 1 : 0); drip(k, i % 2 ? seam : seam * (i % 4 ? 0.12 : 1.9), (60 + r() * 130) * u, i % 3 ? '#a5532b' : '#7d3d24'); }
      g.fillStyle = '#39474a'; g.fillRect(-long, seam - 5 * u, long * 3, 5 * u); for (let i = 2; i < wide; i += 4) for (const y of [seam * 0.12, seam * 1.06, seam * 1.9]) { g.beginPath(); g.arc((i + 0.3) * step, y, 4.4 * u, 0, TAU); g.fill(); } }
    if (t.kind === 'tile') { const s = 46 * u; g.fillStyle = '#8c3520'; g.fillRect(x0, y0, x1 - x0, y1 - y0); let row = 0; for (let y = y1 + s; y > y0 - s; y -= s * 0.78, row++) for (let x = x0 - s; x < x1 + s; x += s * 0.92) { const c = ['#c2552f', '#b54a29', '#cd6538', '#a84428', '#7d5a3c'][Math.floor(r() * 4.25)], X = x + (row % 2) * s * 0.46; g.fillStyle = 'rgba(50,14,10,.55)'; g.beginPath(); g.roundRect(X + 2 * u, y - s * 0.1, s * 0.88, s * 1.05, [0, 0, s * 0.42, s * 0.42]); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(X, y - s * 0.15, s * 0.86, s, [0, 0, s * 0.42, s * 0.42]); g.fill(); g.fillStyle = 'rgba(255,190,140,.22)'; g.fillRect(X + s * 0.14, y, s * 0.12, s * 0.5); } }
    if (t.kind === 'tarp') { g.fillStyle = '#1c62a8'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.lineWidth = 1.4 * u; g.strokeStyle = 'rgba(255,255,255,.1)'; for (let x = x0; x < x1; x += 9 * u) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 8 * u, y1); g.stroke(); } for (let i = 0; i < 7; i++) { const a = [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)], b = r() * TAU, l = (70 + r() * 140) * u; g.fillStyle = i % 2 ? 'rgba(8,36,80,.4)' : 'rgba(120,180,230,.35)'; g.beginPath(); g.moveTo(...a); g.lineTo(a[0] + Math.cos(b) * l, a[1] + Math.sin(b) * l); g.lineTo(a[0] + Math.cos(b + 0.14) * l * 0.95, a[1] + Math.sin(b + 0.14) * l * 0.95); g.fill(); } g.lineWidth = 9 * u; g.strokeStyle = '#114a86'; trace(g, t.shape); g.stroke(); for (const [x, y] of t.shape.slice(0, 2)) { const cx = x + (x < (x0 + x1) / 2 ? 24 : -24) * u, cy = y + 24 * u; g.fillStyle = '#d8dcd0'; g.beginPath(); g.arc(cx, cy, 8 * u, 0, TAU); g.fill(); g.fillStyle = '#5a2a20'; g.beginPath(); g.arc(cx, cy, 4 * u, 0, TAU); g.fill(); } }
    if (t.kind === 'leaf') { g.fillStyle = '#3f8f3a'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.translate(...t.root); g.rotate(t.turn); g.fillStyle = '#58a845'; g.fillRect(0, 0, t.len, t.wide * 1.2); g.lineWidth = 1.6 * u; for (let i = 1; i < 34; i++) { const x = t.len * i / 34; g.strokeStyle = i % 2 ? 'rgba(20,70,30,.45)' : 'rgba(190,225,120,.3)'; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + 14 * u, q * t.wide * 0.6, x + 34 * u, q * t.wide * 1.2); g.stroke(); } } g.fillStyle = '#cfe08a'; g.beginPath(); g.moveTo(0, -7 * u); g.lineTo(t.len, 0); g.lineTo(0, 7 * u); g.fill(); g.fillStyle = '#5a2a20'; for (let i = 0; i < 3; i++) { const x = t.len * (0.3 + r() * 0.5), q = r() < 0.5 ? -1 : 1; g.beginPath(); g.moveTo(x, q * t.wide * 0.35); g.lineTo(x + 24 * u, q * t.wide * 1.1); g.lineTo(x + 33 * u, q * t.wide * 1.1); g.fill(); } }
    if (t.kind === 'bucket') { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.fillStyle = '#c9cfca'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#6c7775'; g.beginPath(); g.arc(cx, cy, t.r * 0.9, 0, TAU); g.fill(); g.fillStyle = '#4f6f7a'; g.beginPath(); g.arc(cx + 3 * u, cy + 5 * u, t.r * 0.8, 0, TAU); g.fill(); g.fillStyle = '#86a4aa'; g.beginPath(); g.ellipse(cx - t.r * 0.2, cy - t.r * 0.2, t.r * 0.42, t.r * 0.26, -0.7, 0, TAU); g.fill(); }
    g.restore();
    if (t.kind === 'bucket') { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.strokeStyle = '#e4e8e0'; g.lineWidth = 6 * u; g.beginPath(); g.arc(cx, cy, t.r * 1.08, 0.5, 2.5); g.stroke(); }
  }
}
/** One hit: p goes from 0 (it lands) to 1 (gone). */
export function splash(g, kind, x, y, p, size, u) {
  if (p >= 1) return; const s = size * u; g.lineWidth = Math.max(1, 2.2 * u * (1 - p * 0.6));
  if (kind === 'puddle' || kind === 'bucket') { const far = kind === 'puddle' ? 46 : 26; for (const q of [0, 0.22, 0.44]) { const e = p - q * 0.6; if (e <= 0) continue; const a = (1 - p) ** 1.3; g.strokeStyle = `rgba(48,74,76,${(0.55 * a).toFixed(3)})`; g.beginPath(); g.arc(x, y + 1.8 * u, far * s * e, 0, TAU); g.stroke(); g.strokeStyle = `rgba(252,255,250,${(0.95 * a).toFixed(3)})`; g.beginPath(); g.arc(x, y, far * s * e, 0, TAU); g.stroke(); } return; }
  if (p > 0.45) return; const e = p / 0.45, reach = { tin: 22, tile: 17, tarp: 20, leaf: 15, ground: 9 }[kind] * s, a = (kind === 'ground' ? 0.35 : 0.85) * (1 - e); g.strokeStyle = g.fillStyle = `rgba(250,252,246,${a.toFixed(3)})`;
  const n = kind === 'ground' ? 3 : 5; g.lineWidth = 2.6 * s * (1 - e * 0.5); for (let i = 0; i < n; i++) { const odd = Math.sin(x * 7.1 + y * 3.3 + i * 2.4), b = (i + odd * 0.35) / n * TAU + x * 1.3, to = reach * (1.35 + odd * 0.5) * e ** 0.55, from = to * (0.35 + 0.5 * e); g.beginPath(); g.moveTo(x + Math.cos(b) * from, y + Math.sin(b) * from); g.lineTo(x + Math.cos(b) * to, y + Math.sin(b) * to); g.stroke(); } if (kind !== 'ground') { g.beginPath(); g.arc(x, y, 3.4 * s * (1 - e), 0, TAU); g.fill(); }
}
