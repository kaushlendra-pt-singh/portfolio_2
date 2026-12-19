// ─────────────────────────────────────────────────────────────────────────────
// parts.jsx — tiny SVG building blocks shared by every place.
// ─────────────────────────────────────────────────────────────────────────────
import { VIEW } from './shapes.js';

/**
 * A parallax layer. `depth` 0 = sky (never moves) … 1 = closest foreground.
 * The outer <g> is moved by scroll, the inner one by the mouse (see Scene.jsx).
 */
export function Layer({ depth, children }) {
  return (
    <g className="layer" data-depth={depth}>
      <g className="mlayer" data-depth={depth}>
        {children}
      </g>
    </g>
  );
}

/** Vertical sky gradient from colours[0] (top) to colours[last] (horizon). */
export function Sky({ id, colours }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {colours.map((c, i) => (
            <stop key={i} offset={i / (colours.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect x={VIEW.left} y={-400} width={VIEW.right - VIEW.left} height={1300} fill={`url(#${id})`} />
      {/* below the horizon keep the last colour so deep scroll never shows a gap */}
      <rect x={VIEW.left} y={890} width={VIEW.right - VIEW.left} height={400} fill={colours[colours.length - 1]} />
    </>
  );
}

/** Soft radial glow (sun halo, fire light, lamp light…). */
export function Glow({ id, cx, cy, r, colour, opacity = 1, rx, ry }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={colour} stopOpacity={opacity} />
          <stop offset="0.45" stopColor={colour} stopOpacity={opacity * 0.35} />
          <stop offset="1" stopColor={colour} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx ?? r} ry={ry ?? r} fill={`url(#${id})`} />
    </>
  );
}

/** A horizontal band of mist that fades out at the top and bottom. */
export function Mist({ id, y, height, colour, opacity = 0.6 }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colour} stopOpacity="0" />
          <stop offset="0.5" stopColor={colour} stopOpacity={opacity} />
          <stop offset="1" stopColor={colour} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={VIEW.left} y={y} width={VIEW.right - VIEW.left} height={height} fill={`url(#${id})`} />
    </>
  );
}

/** Render a list of round trees (from shapes.roundTree) in a palette. */
export function RoundTrees({ trees, colours, trunk }) {
  return trees.map((t, i) => (
    <g key={i}>
      <path d={t.trunk} fill={trunk} />
      {t.blobs.map((b, j) => (
        <circle key={j} cx={b.cx} cy={b.cy} r={b.r} fill={colours[b.c % colours.length]} />
      ))}
    </g>
  ));
}
