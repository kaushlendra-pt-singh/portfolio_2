// Place 1 · HOME — a wide autumn valley. Sun by day, moon by night.
import { useMemo } from 'react';
import { ridge, plant, pine, roundTree } from '../shapes.js';
import { Layer, Sky, Glow, Mist, RoundTrees } from '../parts.jsx';

export default function Valley({ p, dark }) {
  const g = useMemo(() => {
    const far1 = ridge(11, { base: 440, amp: 130, waves: 4, sharp: 0.75 });
    const far2 = ridge(23, { base: 520, amp: 85, waves: 4, sharp: 0.45 });
    const mid = ridge(37, { base: 640, amp: 50, waves: 3 });
    const near = ridge(53, { base: 760, amp: 42, waves: 3 });
    const fg = ridge(71, { base: 880, amp: 26, waves: 2 });
    return {
      far1, far2, mid, near, fg,
      midTrees: plant(41, mid.at, { count: 78, hMin: 38, hMax: 66, sink: 14 }).map((t) => roundTree(t.seed, t.x, t.y, t.h, 5)),
      pines: plant(61, near.at, { count: 52, hMin: 70, hMax: 150, sink: 14 }).map((t) => pine(t.x, t.y, t.h)),
      bigTrees: [
        roundTree(7, -40, 960, 640, 4),
        roundTree(8, 210, 990, 440, 4),
        roundTree(9, 1520, 970, 600, 4),
        roundTree(10, 1760, 990, 480, 4),
      ],
    };
  }, []);

  return (
    <>
      <Layer depth={0}>
        <Sky id="v-sky" colours={p.sky} />
      </Layer>

      <Layer depth={0.06}>
        <Glow id="v-sunglow" cx={1170} cy={300} r={dark ? 260 : 420} colour={p.sunGlow} opacity={dark ? 0.45 : 0.75} />
        <circle cx={1170} cy={300} r={dark ? 46 : 62} fill={p.sun} />
        {/* faint "seas" on the moon */}
        {dark && (
          <g fill={p.sky[2]} opacity="0.12">
            <circle cx={1156} cy={290} r={12} />
            <circle cx={1184} cy={314} r={8} />
            <circle cx={1180} cy={284} r={5} />
          </g>
        )}
      </Layer>

      <Layer depth={0.12}>
        <path d={g.far1.d} fill={p.far[0]} />
      </Layer>
      <Layer depth={0.18}>
        <path d={g.far2.d} fill={p.far[1]} />
        <Mist id="v-mist1" y={470} height={160} colour={p.mist} opacity={dark ? 0.18 : 0.55} />
      </Layer>

      <Layer depth={0.3}>
        <path d={g.mid.d} fill={p.mid} />
        <RoundTrees trees={g.midTrees} colours={p.midTrees} trunk={p.trunk} />
        <Mist id="v-mist2" y={600} height={150} colour={p.mist} opacity={dark ? 0.14 : 0.4} />
      </Layer>

      <Layer depth={0.5}>
        <path d={g.near.d} fill={p.nearHill} />
        {g.pines.map((d, i) => (
          <path key={i} d={d} fill={p.pines} />
        ))}
      </Layer>

      <Layer depth={0.9}>
        <path d={g.fg.d} fill={p.fg} />
        <RoundTrees trees={g.bigTrees} colours={p.fgTrees} trunk={p.trunk} />
      </Layer>
    </>
  );
}
