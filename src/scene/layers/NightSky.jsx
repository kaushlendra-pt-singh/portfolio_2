// Place 5 · PROBLEM SOLVING — the open sky: stars, a faint galactic band,
// smoke from the pyre still drifting up over dark ridges.
import { useMemo } from 'react';
import { ridge, stars } from '../shapes.js';
import { Layer, Sky, Glow } from '../parts.jsx';

const SMOKE = [
  'M1320 900 C1280 760 1380 690 1330 560 C1290 450 1360 380 1340 260',
  'M1360 900 C1340 780 1420 700 1390 600 C1360 500 1430 420 1420 320',
  'M1290 900 C1240 800 1300 720 1260 620 C1230 540 1270 470 1250 400',
];

export default function NightSky({ p, dark }) {
  const g = useMemo(
    () => ({
      stars: stars(401, 260, 640),
      r1: ridge(403, { base: 700, amp: 70, waves: 4, sharp: 0.55 }),
      r2: ridge(405, { base: 780, amp: 50, waves: 3, sharp: 0.3 }),
      r3: ridge(407, { base: 880, amp: 30, waves: 2 }),
    }),
    [],
  );

  return (
    <>
      <Layer depth={0}>
        <Sky id="n-sky" colours={p.sky} />
      </Layer>

      <Layer depth={0.04}>
        {/* galactic band */}
        <g transform="rotate(-24 800 300)">
          <Glow id="n-band" cx={800} cy={300} rx={1100} ry={120} colour={p.band} opacity={p.bandAlpha * 2.2} />
        </g>
        {g.stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={p.star}
            opacity={p.starAlpha * (s.r > 1.5 ? 1 : 0.75)}
            className={s.twinkle ? 'twinkle' : undefined}
            style={s.twinkle ? { animationDelay: `${s.delay}s` } : undefined}
          />
        ))}
        <line className="shooting-star" x1="300" y1="120" x2="420" y2="170" stroke={p.star} strokeWidth="1.6" strokeLinecap="round" />
      </Layer>

      <Layer depth={0.08}>
        <Glow id="n-moonglow" cx={300} cy={170} r={220} colour={p.moon} opacity={dark ? 0.25 : 0.4} />
        <circle cx={300} cy={170} r={38} fill={p.moon} opacity={p.moonAlpha} />
      </Layer>

      <Layer depth={0.2}>
        {/* smoke: several wide, very faint strokes stacked so the edges feel soft */}
        {SMOKE.map((d, i) =>
          [150, 100, 60].map((sw, k) => (
            <path key={`${i}-${k}`} d={d} fill="none" stroke={p.smoke} strokeWidth={sw - i * 20} strokeLinecap="round" opacity={0.025 + k * 0.012} />
          )),
        )}
        <path d={g.r1.d} fill={p.ridges[0]} />
      </Layer>
      <Layer depth={0.45}>
        <path d={g.r2.d} fill={p.ridges[1]} />
      </Layer>
      <Layer depth={0.85}>
        <path d={g.r3.d} fill={p.ridges[2]} />
      </Layer>
    </>
  );
}
