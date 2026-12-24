/** What one raindrop sounds like on six things. All made from sines and noise, no recordings. */
export const KINDS = ['tin', 'tile', 'leaf', 'tarp', 'bucket', 'puddle', 'ground'];
export const random = (seed) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const TAU = Math.PI * 2;
/** Partials: [frequency, loudness, seconds to fade to about a third]. */
function voice(kind, r) {
  const k = 0.88 + r() * 0.24;
  switch (kind) {
    case 'tin': return { long: 0.42, tones: [[610, .5, .05], [1130, .8, .07], [1870, 1, .06], [2710, .7, .045], [3940, .5, .03], [5320, .3, .02]].map(([f, a, d]) => [f * k * (0.985 + r() * 0.03), a * (0.4 + r() * 0.9), d * (0.7 + r() * 0.8)]), noise: [.7, .004, .75] };
    case 'tile': return { long: 0.12, tones: [[690, 1, .013], [1240, .5, .008], [2050, .25, .005]].map(([f, a, d]) => [f * k, a, d * (0.8 + r() * 0.5)]), noise: [.5, .005, .45] };
    case 'leaf': return { long: 0.14, tones: [[205, .7, .02], [330, .3, .012]].map(([f, a, d]) => [f * k, a, d]), noise: [1, .012, .16] };
    case 'tarp': return { long: 0.3, tones: [[118, 1, .06], [189, .6, .04], [270, .35, .03]].map(([f, a, d]) => [f * k, a, d * (0.8 + r() * 0.5)]), noise: [.9, .006, .3] };
    case 'bucket': return { long: 0.9, tones: [[1420, 1, .22], [2380, .5, .16], [3710, .3, .09]].map(([f, a, d]) => [f * (0.99 + r() * 0.02), a * (0.5 + r() * 0.7), d]), noise: [.35, .003, .6] };
    case 'ground': return { long: 0.07, tones: [[150, .5, .011]].map(([f, a, d]) => [f * k, a, d]), noise: [1, .006, .07] };
    default: return { long: 0.2, bubble: [1500 + r() * r() * 3800, .012 + r() * .022], tones: [], noise: [.16, .004, .4] };
  }
}
/** One drop as samples between -1 and 1. */
export function drop(kind, seed, rate = 44100) {
  const r = random(seed * 7919 + KINDS.indexOf(kind) * 101 + 1), v = voice(kind, r), n = Math.ceil(v.long * rate), out = new Float32Array(n); let low = 0;
  for (const [f, a, d] of v.tones) { const p = r() * 0.6; for (let i = 0; i < n; i++) { const t = i / rate; out[i] += a * Math.sin(TAU * f * t + p) * Math.exp(-t / d); } }
  if (v.bubble) { const [f, d] = v.bubble; let p = 0; for (let i = 0; i < n; i++) { const t = i / rate - 0.006; if (t < 0) continue; p += TAU * f * (1 + 4 * t) / rate; out[i] += Math.sin(p) * Math.exp(-t / d); } }
  const [a, d, open] = v.noise, tilt = 1 - (1 - open) ** (44100 / rate); for (let i = 0; i < n; i++) { low += (r() * 2 - 1 - low) * tilt; out[i] += a * low * Math.exp(-i / rate / d); }
  const rise = Math.ceil(rate * 0.0006), end = Math.ceil(rate * 0.01); let top = 0; for (let i = 0; i < n; i++) { out[i] *= Math.min(1, i / rise, (n - 1 - i) / end); top = Math.max(top, Math.abs(out[i])); } for (let i = 0; i < n; i++) out[i] /= top; return out;
}
/** How loud a drop is at your ear, and from which side. Distances are in shares of the picture's width. */
export function hear(dx, dy) { const d = Math.hypot(dx, dy); return { loud: 1 / (1 + (d / 0.09) ** 2), side: Math.max(-0.9, Math.min(0.9, dx / 0.3)) }; }
/** Drops in the next `dt` seconds when `rate` fall each second on average: gaps are random, as they are in rain. */
export function falling(rate, dt, r) { let n = 0, t = -Math.log(1 - r()) / rate; while (t < dt) { n++; t -= Math.log(1 - r()) / rate; } return n; }
/** Drizzle to downpour: 0..1 to drops a second. Heavier rain has bigger drops too. */
export const rain = (x) => ({ rate: 4 * 130 ** x, big: 0.45 + 0.55 * x });
