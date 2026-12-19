// Place 3 · SKILLS — a birch ridge at sunset with stacked stone cairns.
import { useMemo } from 'react';
import { ridge, birch, rng } from '../shapes.js';
import { Layer, Sky, Glow } from '../parts.jsx';

function cairn(seed, x, y, size) {
  const rand = rng(seed);
  const stones = [];
  let cy = y;
  const n = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < n; i++) {
    const w = size * (1 - i / (n + 1.5)) * (0.8 + rand() * 0.3);
    const h = w * (0.34 + rand() * 0.12);
    cy -= h * 0.82;
    stones.push({ cx: x + (rand() - 0.5) * size * 0.12, cy, rx: w / 2, ry: h / 2, c: Math.floor(rand() * 3) });
  }
  return stones;
}

export default function Ridge({ p, dark }) {
  const g = useMemo(() => {
    const far = ridge(201, { base: 560, amp: 90, waves: 4, sharp: 0.4 });
    const mid = ridge(203, { base: 660, amp: 46, waves: 3 });
    const ground = ridge(207, { base: 790, amp: 26, waves: 2 });
    const fg = ridge(211, { base: 905, amp: 20, waves: 2 });
    const rand = rng(213);
    const birchesBack = Array.from({ length: 26 }, (_, i) => {
      const x = -280 + i * 86 + rand() * 40;
      return birch(300 + i, x, mid.at(x) + 10, 170 + rand() * 120);
    });
    const birchesFront = [-120, 90, 260, 1330, 1480, 1700].map((x, i) =>
      birch(400 + i, x, ground.at(x) + 12, 420 + rand() * 180),
    );
    const leafDots = (b, k) =>
      Array.from({ length: 10 }, () => ({
        cx: b.top.x + (rand() - 0.5) * 120 * k,
        cy: b.top.y + rand() * 160 * k,
        r: (6 + rand() * 12) * k,
        c: Math.floor(rand() * 3),
      }));
    return {
      far, mid, ground, fg,
      birchesBack: birchesBack.map((b) => ({ ...b, leaves: leafDots(b, 0.55) })),
      birchesFront: birchesFront.map((b) => ({ ...b, leaves: leafDots(b, 1.1) })),
      cairns: [cairn(9, 560, ground.at(560) + 6, 90), cairn(19, 980, ground.at(980) + 8, 120), cairn(29, 1180, ground.at(1180) + 6, 70)],
    };
  }, []);

  const Birch = ({ b, leafOpacity }) => (
    <g>
      <path d={b.trunk} fill={p.birch} />
      {b.marks.map((m, i) => (
        <rect key={i} x={m.x} y={m.y} width={m.w} height={m.h} rx="1" fill={p.birchMark} />
      ))}
      {b.leaves.map((l, i) => (
        <circle key={i} cx={l.cx} cy={l.cy} r={l.r} fill={p.birchLeaves[l.c]} opacity={leafOpacity} />
      ))}
    </g>
  );

  return (
    <>
      <Layer depth={0}>
        <Sky id="r-sky" colours={p.sky} />
      </Layer>
      <Layer depth={0.06}>
        <Glow id="r-sun" cx={820} cy={600} r={dark ? 300 : 520} colour={p.sun} opacity={dark ? 0.3 : 0.8} />
        <circle cx={820} cy={600} r={dark ? 34 : 70} fill={p.sun} opacity={dark ? 0.8 : 1} />
      </Layer>
      <Layer depth={0.15}>
        <path d={g.far.d} fill={p.far} />
      </Layer>
      <Layer depth={0.3}>
        <path d={g.mid.d} fill={p.mid} />
        {g.birchesBack.map((b, i) => (
          <Birch key={i} b={b} leafOpacity={0.75} />
        ))}
      </Layer>
      <Layer depth={0.55}>
        <path d={g.ground.d} fill={p.ground} />
        {g.cairns.flat().map((s, i) => (
          <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill={p.cairn[s.c]} />
        ))}
      </Layer>
      <Layer depth={0.85}>
        {g.birchesFront.map((b, i) => (
          <Birch key={i} b={b} leafOpacity={0.95} />
        ))}
        <path d={g.fg.d} fill={p.fg} />
      </Layer>
    </>
  );
}
