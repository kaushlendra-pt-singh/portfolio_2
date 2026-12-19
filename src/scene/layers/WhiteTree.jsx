// Place 2 · ABOUT — a clearing with one ancient pale-barked tree with
// blood-red leaves, roots spread over the ground, a still pool in front.
import { useMemo } from 'react';
import { ridge, plant, pine, rng } from '../shapes.js';
import { Layer, Sky, Glow, Mist } from '../parts.jsx';

// Hand-drawn trunk: wide rooted base, splitting into four great limbs.
const TRUNK =
  'M870 790 C950 778 1000 766 1026 724 C1040 660 1034 570 1042 486 ' +
  'C1046 438 1012 398 952 360 C902 330 850 310 796 300 L802 288 ' +
  'C860 292 922 306 968 330 C1012 352 1036 370 1048 344 ' +
  'C1052 300 1028 252 996 204 L1010 198 C1050 240 1070 282 1078 322 ' +
  'C1088 282 1114 232 1152 190 L1164 198 C1128 242 1108 292 1104 342 ' +
  'C1134 330 1204 302 1296 282 L1300 296 C1214 318 1152 352 1124 404 ' +
  'C1108 454 1112 560 1122 650 C1132 722 1184 762 1286 780 ' +
  'L1290 798 C1186 800 1150 786 1100 792 C1060 798 1000 792 936 800 Z';

// Darker bark shading down the right of the trunk
const SHADE =
  'M1088 420 C1100 470 1104 560 1110 650 C1118 716 1160 756 1240 776 ' +
  'C1170 780 1130 760 1112 720 C1096 660 1094 560 1088 420 Z';

const CRACKS = [
  'M1060 760 C1058 700 1066 640 1060 580',
  'M1080 740 C1084 690 1078 620 1086 540 C1090 500 1084 470 1080 440',
  'M1046 520 C1052 480 1048 450 1040 420',
  'M960 352 C930 336 890 322 850 312',
  'M1150 370 C1190 340 1230 318 1270 300',
];

// Twigs reaching out from the four limbs (drawn as tapering strokes)
const TWIGS = [
  { d: 'M800 294 C770 280 742 262 716 236', w: 7 },
  { d: 'M812 296 C780 310 748 320 704 318', w: 5 },
  { d: 'M880 318 C870 290 872 262 860 230', w: 5 },
  { d: 'M1002 202 C990 172 972 148 948 120', w: 7 },
  { d: 'M1004 204 C1018 170 1030 148 1036 116', w: 5 },
  { d: 'M1158 194 C1150 160 1136 138 1118 110', w: 6 },
  { d: 'M1158 194 C1180 164 1204 146 1232 126', w: 6 },
  { d: 'M1296 290 C1330 270 1360 256 1396 248', w: 6 },
  { d: 'M1296 290 C1330 302 1356 318 1384 340', w: 5 },
  { d: 'M1230 300 C1236 270 1250 244 1268 222', w: 5 },
  { d: 'M1078 322 C1074 280 1080 240 1072 196', w: 7 },
];

// Where the foliage gathers: each crown is filled with small leaf clumps
const CROWNS = [
  { x: 740, y: 260, clumps: 7, s: 90 },
  { x: 880, y: 250, clumps: 6, s: 90 },
  { x: 985, y: 150, clumps: 8, s: 100 },
  { x: 1080, y: 200, clumps: 9, s: 120 },
  { x: 1170, y: 140, clumps: 8, s: 100 },
  { x: 1260, y: 220, clumps: 7, s: 90 },
  { x: 1370, y: 280, clumps: 7, s: 90 },
];

export default function WhiteTree({ p, dark }) {
  const g = useMemo(() => {
    const rand = rng(1984);
    const leaves = [];
    for (const c of CROWNS) {
      for (let k = 0; k < c.clumps; k++) {
        // one clump = a tight bunch of small circles
        const a = rand() * Math.PI * 2;
        const d = Math.sqrt(rand()) * c.s;
        const kx = c.x + Math.cos(a) * d * 1.25;
        const ky = c.y + Math.sin(a) * d * 0.6;
        const back = rand() < 0.4;
        const tone = Math.floor(rand() * 5);
        const n = 9 + Math.floor(rand() * 8);
        for (let i = 0; i < n; i++) {
          const b = rand() * Math.PI * 2;
          const e = Math.sqrt(rand()) * 38;
          leaves.push({
            cx: Math.round(kx + Math.cos(b) * e * 1.3),
            cy: Math.round(ky + Math.sin(b) * e * 0.8),
            r: Math.round(9 + rand() * 15),
            // mostly the clump's tone, sometimes a neighbour for texture
            c: rand() < 0.7 ? tone : Math.floor(rand() * 5),
            back,
          });
        }
      }
    }
    // a few small hanging clusters below the crown
    const hanging = Array.from({ length: 22 }, () => ({
      cx: Math.round(720 + rand() * 680),
      cy: Math.round(300 + rand() * 80),
      r: Math.round(5 + rand() * 9),
      c: Math.floor(rand() * 5),
    }));
    const far = ridge(101, { base: 520, amp: 40, waves: 3 });
    const farTrees = plant(103, far.at, { count: 90, hMin: 60, hMax: 130, sink: 10 }).map((t) => pine(t.x, t.y, t.h));
    const mid = ridge(107, { base: 720, amp: 22, waves: 2 });
    const fg = ridge(109, { base: 900, amp: 30, waves: 3 });
    // ferns / tall grass along the foreground
    const grass = Array.from({ length: 140 }, () => {
      const x = -300 + rand() * 2200;
      const y = fg.at(x) + 6;
      const h = 30 + rand() * 60;
      const lean = (rand() - 0.5) * 30;
      return `M${x.toFixed(0)} ${y.toFixed(0)} Q${(x + lean * 0.4).toFixed(0)} ${(y - h * 0.6).toFixed(0)} ${(x + lean).toFixed(0)} ${(y - h).toFixed(0)} Q${(x + lean * 0.3 + 4).toFixed(0)} ${(y - h * 0.5).toFixed(0)} ${(x + 7).toFixed(0)} ${y.toFixed(0)} Z`;
    });
    return { leaves, hanging, far, farTrees, mid, fg, grass };
  }, []);

  const back = g.leaves.filter((l) => l.back);
  const front = g.leaves.filter((l) => !l.back);

  return (
    <>
      <Layer depth={0}>
        <Sky id="w-sky" colours={p.sky} />
      </Layer>

      <Layer depth={0.08}>
        <Glow id="w-glow" cx={1060} cy={330} rx={560} ry={380} colour={p.glow} opacity={dark ? 0.35 : 0.6} />
      </Layer>

      <Layer depth={0.16}>
        <path d={g.far.d} fill={p.far} />
        {g.farTrees.map((d, i) => (
          <path key={i} d={d} fill={p.farTrees} />
        ))}
        <Mist id="w-mist" y={560} height={170} colour={p.sky[2]} opacity={dark ? 0.25 : 0.55} />
      </Layer>

      <Layer depth={0.32}>
        <path d={g.mid.d} fill={p.mid} />
      </Layer>

      {/* The great tree */}
      <Layer depth={0.42}>
        {back.map((l, i) => (
          <circle key={i} cx={l.cx} cy={l.cy} r={l.r} fill={p.leaves[(l.c + 2) % 5]} opacity="0.85" />
        ))}
        {TWIGS.map((t, i) => (
          <path key={i} d={t.d} fill="none" stroke={p.bark} strokeWidth={t.w} strokeLinecap="round" />
        ))}
        <path d={TRUNK} fill={p.bark} />
        <path d={SHADE} fill={p.barkShade} />
        {CRACKS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={p.crack} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        ))}
        {front.map((l, i) => (
          <circle key={i} cx={l.cx} cy={l.cy} r={l.r} fill={p.leaves[l.c]} />
        ))}
        {g.hanging.map((l, i) => (
          <circle key={i} cx={l.cx} cy={l.cy} r={l.r} fill={p.leaves[l.c]} />
        ))}
      </Layer>

      {/* still pool reflecting the leaves */}
      <Layer depth={0.55}>
        <ellipse cx={1000} cy={830} rx={330} ry={46} fill={p.pool} />
        <ellipse cx={1040} cy={826} rx={170} ry={14} fill={p.leaves[0]} opacity="0.35" />
        <ellipse cx={960} cy={836} rx={90} ry={5} fill={p.poolShine} opacity="0.5" />
      </Layer>

      <Layer depth={0.9}>
        <path d={g.fg.d} fill={p.fg} />
        {g.grass.map((d, i) => (
          <path key={i} d={d} fill={p.fg} />
        ))}
      </Layer>
    </>
  );
}
