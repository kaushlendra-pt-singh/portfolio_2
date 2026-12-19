// ─────────────────────────────────────────────────────────────────────────────
// shapes.js — small generators that draw the landscape procedurally.
// Everything is seeded, so the scene looks identical on every load.
// The scene canvas is 1600 × 900 (SVG viewBox); shapes extend past the edges so
// layers can drift with scroll / mouse without showing gaps.
// ─────────────────────────────────────────────────────────────────────────────

export const VIEW = { w: 1600, h: 900, left: -320, right: 1920, bottom: 1250 };

/** Deterministic random number generator (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

/**
 * A hill / mountain silhouette.
 * Returns { d, at(x) } — the SVG path and a function giving the ridge height at x
 * (useful for planting trees exactly on the ridge).
 */
export function ridge(seed, { base, amp, waves = 4, sharp = 0, step = 16 }) {
  const rand = rng(seed);
  const octaves = Array.from({ length: waves }, (_, i) => ({
    f: (0.0016 + rand() * 0.0022) * (i + 1) * 1.35,
    p: rand() * Math.PI * 2,
    a: amp / (i + 1) ** 0.9,
  }));
  const at = (x) => {
    let y = 0;
    for (const o of octaves) {
      const s = Math.sin(x * o.f + o.p);
      // `sharp` pushes the shape from soft hills (0) toward craggy peaks (1)
      y += o.a * (sharp ? s * (1 - sharp) + (1 - Math.abs(s)) * sharp * 1.6 - sharp * 0.5 : s);
    }
    return base - y;
  };
  let d = `M${VIEW.left} ${VIEW.bottom} L${VIEW.left} ${r1(at(VIEW.left))}`;
  for (let x = VIEW.left + step; x <= VIEW.right; x += step) d += ` L${x} ${r1(at(x))}`;
  d += ` L${VIEW.right} ${VIEW.bottom} Z`;
  return { d, at };
}

/** A layered pine / fir silhouette standing at (x, y) with height h. */
export function pine(x, y, h, w = h * 0.42) {
  const tiers = 5;
  const right = [];
  for (let i = 1; i <= tiers; i++) {
    const ty = y - h + h * 0.86 * (i / tiers);
    const tw = (w * (0.28 + 0.72 * (i / tiers))) / 2;
    right.push([x + tw, ty]);
    if (i < tiers) right.push([x + tw * 0.38, ty - h * 0.035]);
  }
  const trunkW = Math.max(1.5, w * 0.06);
  const lastY = right[right.length - 1][1];
  const pts = [
    [x, y - h],
    ...right,
    [x + trunkW, lastY],
    [x + trunkW, y],
    [x - trunkW, y],
    [x - trunkW, lastY],
    ...right.map(([px, py]) => [2 * x - px, py]).reverse(),
  ];
  return 'M' + pts.map(([px, py]) => `${r1(px)} ${r1(py)}`).join(' L') + ' Z';
}

/**
 * A round deciduous tree (maple / oak) — returns a trunk path and canopy circles,
 * each circle tagged with a colour index so the caller can paint autumn variety.
 */
export function roundTree(seed, x, y, h, colours = 4) {
  const rand = rng(seed);
  const cx = x + (rand() - 0.5) * h * 0.08;
  const cy = y - h * 0.62;
  const R = h * 0.34;
  const blobs = [];
  const n = 7 + Math.floor(rand() * 5);
  for (let i = 0; i < n; i++) {
    const ang = rand() * Math.PI * 2;
    const dist = rand() * R * 0.62;
    blobs.push({
      cx: r1(cx + Math.cos(ang) * dist * 1.15),
      cy: r1(cy + Math.sin(ang) * dist * 0.8),
      r: r1(R * (0.42 + rand() * 0.35)),
      c: Math.floor(rand() * colours),
    });
  }
  const tw = h * 0.045;
  const trunk = `M${r1(x - tw)} ${y} L${r1(x - tw * 0.6)} ${r1(cy)} L${r1(x + tw * 0.6)} ${r1(cy)} L${r1(x + tw)} ${y} Z`;
  return { trunk, blobs };
}

/** Plant `count` trees along a ridge between x0 and x1. */
export function plant(seed, ridgeAt, { x0 = VIEW.left, x1 = VIEW.right, count, hMin, hMax, sink = 6 }) {
  const rand = rng(seed);
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = x0 + ((i + rand() * 0.9) / count) * (x1 - x0);
    out.push({ x: r1(x), y: r1(ridgeAt(x) + sink), h: r1(hMin + rand() * (hMax - hMin)), seed: Math.floor(rand() * 1e6), k: rand() });
  }
  return out;
}

/** A thin birch trunk with bark marks. */
export function birch(seed, x, y, h) {
  const rand = rng(seed);
  const lean = (rand() - 0.5) * h * 0.05;
  const w = h * 0.028;
  const trunk = `M${r1(x - w)} ${y} Q${r1(x - w * 0.8 + lean * 0.5)} ${r1(y - h * 0.5)} ${r1(x - w * 0.35 + lean)} ${r1(y - h)} L${r1(x + w * 0.35 + lean)} ${r1(y - h)} Q${r1(x + w * 0.8 + lean * 0.5)} ${r1(y - h * 0.5)} ${r1(x + w)} ${y} Z`;
  const marks = Array.from({ length: 6 + Math.floor(rand() * 5) }, () => {
    const t = 0.08 + rand() * 0.85;
    const my = y - h * t;
    const mx = x + lean * t;
    const side = rand() > 0.5 ? 1 : -1;
    return { x: r1(mx + side * w * 0.1 - w * 0.5), y: r1(my), w: r1(w * (0.5 + rand() * 0.6)), h: r1(1.5 + rand() * 2.5) };
  });
  return { trunk, marks, top: { x: x + lean, y: y - h } };
}

/** Scatter `count` stars across the upper sky. */
export function stars(seed, count, maxY = 560) {
  const rand = rng(seed);
  return Array.from({ length: count }, () => ({
    x: r1(VIEW.left + rand() * (VIEW.right - VIEW.left)),
    y: r1(-140 + rand() * (maxY + 140)),
    r: r1(rand() < 0.08 ? 1.6 + rand() * 1.2 : 0.5 + rand() * 0.9),
    twinkle: rand() < 0.18,
    delay: r1(rand() * 6),
  }));
}
