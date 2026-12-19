// Place 6 · CONTACT — a small wooden cabin among pines. Through its lit window:
// a study desk with a lamp, a glowing monitor, books and a plant.
import { useMemo } from 'react';
import { ridge, plant, pine, stars } from '../shapes.js';
import { Layer, Sky, Glow } from '../parts.jsx';

// Cabin geometry (in scene coordinates)
const C = { x: 1010, y: 560, w: 400, h: 200 }; // body
const W = { x: 1100, y: 600, w: 190, h: 118 }; // window

export default function Cabin({ p, dark }) {
  const g = useMemo(() => {
    const h1 = ridge(601, { base: 640, amp: 70, waves: 3, sharp: 0.3 });
    const h2 = ridge(603, { base: 740, amp: 34, waves: 3 });
    const ground = ridge(607, { base: 790, amp: 10, waves: 2 });
    return {
      stars: stars(609, 150, 520),
      h1, h2, ground,
      backPines: plant(611, h2.at, { count: 46, hMin: 90, hMax: 170, sink: 12 })
        .filter((t) => t.x < C.x - 30 || t.x > C.x + C.w + 30)
        .map((t) => pine(t.x, t.y, t.h)),
      frontPines: [
        pine(-60, 940, 620), pine(120, 960, 460), pine(1560, 950, 560), pine(1760, 970, 640), pine(880, 900, 300),
      ],
      planks: Array.from({ length: 9 }, (_, i) => C.y + 18 + i * 21),
    };
  }, []);

  const roof = `M${C.x - 40} ${C.y + 6} L${C.x + C.w / 2} ${C.y - 120} L${C.x + C.w + 40} ${C.y + 6} Z`;

  return (
    <>
      <Layer depth={0}>
        <Sky id="c-sky" colours={p.sky} />
      </Layer>
      <Layer depth={0.04}>
        {g.stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={p.star} opacity={p.starAlpha * 0.8} className={s.twinkle ? 'twinkle' : undefined} style={s.twinkle ? { animationDelay: `${s.delay}s` } : undefined} />
        ))}
      </Layer>
      <Layer depth={0.14}>
        <path d={g.h1.d} fill={p.hills[0]} />
      </Layer>
      <Layer depth={0.3}>
        <path d={g.h2.d} fill={p.hills[1]} />
        {g.backPines.map((d, i) => (
          <path key={i} d={d} fill={p.pines} />
        ))}
      </Layer>

      {/* the cabin */}
      <Layer depth={0.48}>
        <path d={g.ground.d} fill={p.ground} />
        <Glow id="c-spill" cx={W.x + W.w / 2} cy={C.y + C.h + 40} rx={420} ry={80} colour={p.lightSpill} opacity={dark ? 0.45 : 0.35} />

        {/* chimney + smoke */}
        <rect x={C.x + C.w - 110} y={C.y - 130} width={40} height={110} fill={p.roof} />
        <g className="smoke">
          <path d={`M${C.x + C.w - 90} ${C.y - 140} C${C.x + C.w - 70} ${C.y - 200} ${C.x + C.w - 120} ${C.y - 250} ${C.x + C.w - 90} ${C.y - 320}`} fill="none" stroke={p.smoke} strokeWidth="26" strokeLinecap="round" opacity="0.18" />
        </g>

        <rect x={C.x} y={C.y} width={C.w} height={C.h} fill={p.wood} />
        {g.planks.map((y, i) => (
          <line key={i} x1={C.x} x2={C.x + C.w} y1={y} y2={y} stroke={p.woodLine} strokeWidth="2" />
        ))}
        <path d={roof} fill={p.roof} />

        {/* window glow */}
        <Glow id="c-winglow" cx={W.x + W.w / 2} cy={W.y + W.h / 2} r={260} colour={p.window} opacity={dark ? 0.55 : 0.4} />

        {/* window interior */}
        <defs>
          <linearGradient id="c-room" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.windowDeep} />
            <stop offset="1" stopColor={p.window} />
          </linearGradient>
          <clipPath id="c-winclip">
            <rect x={W.x} y={W.y} width={W.w} height={W.h} />
          </clipPath>
        </defs>
        <rect x={W.x} y={W.y} width={W.w} height={W.h} fill="url(#c-room)" />
        <g clipPath="url(#c-winclip)">
          {/* shelf of books */}
          <rect x={W.x + 12} y={W.y + 30} width={70} height={3} fill={p.woodLine} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={W.x + 14 + i * 10} y={W.y + 12 + (i % 2) * 3} width={7} height={18 - (i % 2) * 3} fill={i % 2 ? '#7a3b2a' : '#4a2f3a'} />
          ))}
          {/* lamp light cone */}
          <path d={`M${W.x + 36} ${W.y + 52} L${W.x + 6} ${W.y + 98} L${W.x + 92} ${W.y + 98} Z`} fill="#fff3c4" opacity="0.45" />
          {/* lamp */}
          <path d={`M${W.x + 26} ${W.y + 54} L${W.x + 36} ${W.y + 40} L${W.x + 50} ${W.y + 54} Z`} fill={p.woodLine} />
          <line x1={W.x + 38} y1={W.y + 54} x2={W.x + 46} y2={W.y + 98} stroke={p.woodLine} strokeWidth="2.5" />
          {/* monitor */}
          <rect x={W.x + 92} y={W.y + 54} width={56} height={36} rx="2" fill={p.woodLine} />
          <rect x={W.x + 95} y={W.y + 57} width={50} height={30} fill={p.screen} />
          <rect x={W.x + 99} y={W.y + 62} width={22} height={2} fill="#6c8fd1" />
          <rect x={W.x + 99} y={W.y + 67} width={34} height={2} fill="#6c8fd1" opacity="0.7" />
          <rect x={W.x + 99} y={W.y + 72} width={18} height={2} fill="#d18f6c" />
          <rect x={W.x + 117} y={W.y + 90} width={6} height={8} fill={p.woodLine} />
          {/* plant */}
          <rect x={W.x + 160} y={W.y + 84} width={14} height={14} fill="#5a3a2a" />
          {[-14, -6, 2, 10].map((dx, i) => (
            <ellipse key={i} cx={W.x + 167 + dx * 0.6} cy={W.y + 74 - (i % 2) * 6} rx={5} ry={12} fill="#3f5a33" transform={`rotate(${dx * 2} ${W.x + 167} ${W.y + 84})`} />
          ))}
          {/* desk */}
          <rect x={W.x} y={W.y + 98} width={W.w} height={5} fill={p.woodLine} />
          {/* chair back */}
          <path d={`M${W.x + 104} ${W.y + 118} L${W.x + 108} ${W.y + 86} Q${W.x + 122} ${W.y + 80} ${W.x + 136} ${W.y + 86} L${W.x + 140} ${W.y + 118} Z`} fill={p.wood} opacity="0.85" />
        </g>
        {/* window frame */}
        <rect x={W.x} y={W.y} width={W.w} height={W.h} fill="none" stroke={p.roof} strokeWidth="8" />
        <line x1={W.x + W.w / 2} x2={W.x + W.w / 2} y1={W.y} y2={W.y + W.h} stroke={p.roof} strokeWidth="5" />
        <line x1={W.x} x2={W.x + W.w} y1={W.y + W.h * 0.42} y2={W.y + W.h * 0.42} stroke={p.roof} strokeWidth="5" />

        {/* door */}
        <rect x={C.x + C.w - 80} y={C.y + 70} width={52} height={C.h - 70} fill={p.roof} />
        <circle cx={C.x + C.w - 38} cy={C.y + 140} r={3} fill={p.window} />
      </Layer>

      <Layer depth={0.88}>
        {g.frontPines.map((d, i) => (
          <path key={i} d={d} fill={p.pines} />
        ))}
      </Layer>
    </>
  );
}
