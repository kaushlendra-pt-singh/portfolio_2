// Place 4 · PROJECTS — a ring of standing stones around a great burning pyre.
import { useMemo } from 'react';
import { ridge, rng } from '../shapes.js';
import { Layer, Sky, Glow } from '../parts.jsx';

const FIRE_X = 1190;
const FIRE_Y = 742;

// One flame silhouette, base centred at (0,0), drawn upward. Scaled per layer.
const FLAME =
  'M-110 0 C-128 -70 -86 -120 -92 -190 C-66 -150 -52 -160 -40 -230 ' +
  'C-22 -180 -8 -200 4 -320 C22 -220 44 -212 58 -262 C66 -196 92 -168 84 -120 ' +
  'C104 -140 112 -96 108 -60 C118 -36 114 -14 104 0 Z';

// A rough standing stone (menhir): tapered, chipped edges, slanted broken top.
function stone(seed, x, y, h) {
  const rand = rng(seed);
  const w = h * (0.3 + rand() * 0.16);
  const lean = (rand() - 0.5) * w * 0.5;
  const slant = (rand() - 0.5) * h * 0.22;
  const pts = [
    [x - w / 2, y],
    [x - w * 0.56 + lean * 0.3, y - h * 0.35],
    [x - w * 0.47 + lean * 0.6, y - h * 0.62],
    [x - w * 0.4 + lean, y - h * 0.9 + slant],
    [x - w * 0.1 + lean, y - h - slant * 0.2],
    [x + w * 0.22 + lean, y - h * 0.97 - slant * 0.5],
    [x + w * 0.42 + lean, y - h * 0.84 - slant],
    [x + w * 0.5 + lean * 0.6, y - h * 0.55],
    [x + w * 0.56 + lean * 0.2, y - h * 0.28],
    [x + w / 2, y],
  ];
  return 'M' + pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L') + ' Z';
}

export default function Pyre({ p, dark }) {
  const g = useMemo(() => {
    const far = ridge(301, { base: 600, amp: 70, waves: 4, sharp: 0.5 });
    const ground = ridge(303, { base: 760, amp: 12, waves: 2 });
    const fg = ridge(307, { base: 900, amp: 22, waves: 2 });
    const rand = rng(311);
    // stones on an ellipse around the fire; back ones smaller
    const stones = Array.from({ length: 11 }, (_, i) => {
      const a = (i / 11) * Math.PI * 2 + 0.3;
      const x = FIRE_X + Math.cos(a) * 560;
      const depth = Math.sin(a); // -1 back … 1 front
      const y = FIRE_Y + depth * 70;
      const h = 120 + (depth + 1) * 70 + rand() * 40;
      return { d: stone(500 + i, x, y, h), front: depth > 0.2, x };
    });
    // a pyramid of crossed logs
    const logs = [];
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      const y = FIRE_Y - r * 26;
      const span = 260 - r * 44;
      const n = rows - r + 1;
      for (let k = 0; k < n; k++) {
        const x = FIRE_X - span / 2 + (span / Math.max(1, n - 1)) * k;
        logs.push({ x, y, len: 150 - r * 14, rot: (r % 2 ? 1 : -1) * (10 + rand() * 8) });
      }
    }
    return { far, ground, fg, stones, logs };
  }, []);

  const back = g.stones.filter((s) => !s.front);
  const front = g.stones.filter((s) => s.front);

  return (
    <>
      <Layer depth={0}>
        <Sky id="p-sky" colours={p.sky} />
      </Layer>
      <Layer depth={0.12}>
        <path d={g.far.d} fill={p.far} />
      </Layer>
      <Layer depth={0.3}>
        <path d={g.ground.d} fill={p.ground} />
        <Glow id="p-groundglow" cx={FIRE_X} cy={FIRE_Y + 10} rx={700} ry={150} colour={p.glow} opacity={dark ? 0.55 : 0.4} />
        {back.map((s, i) => (
          <path key={i} d={s.d} fill={p.stones} />
        ))}
      </Layer>

      {/* the pyre */}
      <Layer depth={0.45}>
        <g className="fire-glow">
          <Glow id="p-glow" cx={FIRE_X} cy={FIRE_Y - 160} r={dark ? 520 : 420} colour={p.glow} opacity={dark ? 0.6 : 0.45} />
        </g>
        {g.logs.map((l, i) => (
          <rect
            key={i}
            x={l.x - l.len / 2}
            y={l.y - 12}
            width={l.len}
            height={22}
            rx={10}
            fill={i % 3 ? p.logs : p.logsLit}
            transform={`rotate(${l.rot.toFixed(1)} ${l.x.toFixed(1)} ${l.y.toFixed(1)})`}
          />
        ))}
        <g transform={`translate(${FIRE_X} ${FIRE_Y - 90})`}>
          {/* scale lives on the <g>, so the CSS flicker on the <path> doesn't override it */}
          <g transform="scale(1.25 1.3)"><path className="flame flame-a" d={FLAME} fill={p.fire.outer} /></g>
          <g transform="scale(0.95 1.05)"><path className="flame flame-b" d={FLAME} fill={p.fire.mid} /></g>
          <g transform="scale(0.62 0.72)"><path className="flame flame-c" d={FLAME} fill={p.fire.inner} /></g>
          <g transform="scale(0.3 0.4)"><path className="flame flame-d" d={FLAME} fill={p.fire.core} /></g>
        </g>
      </Layer>

      <Layer depth={0.6}>
        {front.map((s, i) => (
          <path key={i} d={s.d} fill={s.x > FIRE_X - 300 && s.x < FIRE_X + 300 ? p.stonesLit : p.stones} />
        ))}
      </Layer>
      <Layer depth={0.9}>
        <path d={g.fg.d} fill={p.fg} />
      </Layer>
    </>
  );
}
