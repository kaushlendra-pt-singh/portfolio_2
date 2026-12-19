// ─────────────────────────────────────────────────────────────────────────────
// Particles.jsx — one lightweight canvas for everything that floats:
//   goldLeaves → redLeaves → (leaves + embers) → embers → ash → fireflies
// The current mode follows the section in view; old particles finish their
// life naturally, so one mode melts into the next.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef } from 'react';
import { particleColours } from './palettes.js';

// Which particles each section uses
export const SECTION_PARTICLES = {
  home: ['goldLeaves'],
  about: ['redLeaves'],
  skills: ['goldLeaves', 'embers'],
  projects: ['embers'],
  dsa: ['ash'],
  contact: ['fireflies'],
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function spawn(type, w, h, colours) {
  const c = pick(colours[type]);
  switch (type) {
    case 'goldLeaves':
    case 'redLeaves':
      return {
        type, c,
        x: Math.random() * w * 1.2 - w * 0.1,
        y: -30,
        vx: 0.25 + Math.random() * 0.6,
        vy: 0.45 + Math.random() * 0.7,
        size: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.04,
        flip: Math.random() * Math.PI * 2,
        vflip: 0.02 + Math.random() * 0.04,
        sway: Math.random() * Math.PI * 2,
        life: Infinity,
      };
    case 'embers':
      return {
        type, c,
        x: w * (0.45 + Math.random() * 0.5),
        y: h + 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.6 + Math.random() * 1.3),
        size: 1 + Math.random() * 2.2,
        sway: Math.random() * Math.PI * 2,
        life: 260 + Math.random() * 300,
        age: 0,
      };
    case 'ash':
      return {
        type, c,
        x: Math.random() * w,
        y: h + 10,
        vx: 0.1 + Math.random() * 0.3,
        vy: -(0.25 + Math.random() * 0.4),
        size: 0.8 + Math.random() * 1.6,
        sway: Math.random() * Math.PI * 2,
        life: 700 + Math.random() * 500,
        age: 0,
      };
    case 'fireflies':
    default:
      return {
        type: 'fireflies', c,
        x: Math.random() * w,
        y: h * (0.35 + Math.random() * 0.6),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3,
        size: 1.6 + Math.random() * 1.8,
        sway: Math.random() * Math.PI * 2,
        life: 400 + Math.random() * 400,
        age: 0,
      };
  }
}

function drawLeaf(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(Math.cos(p.flip), 1);
  const L = p.size;
  ctx.fillStyle = p.c;
  ctx.beginPath();
  ctx.moveTo(0, -L);
  ctx.quadraticCurveTo(L * 0.75, -L * 0.2, 0, L);
  ctx.quadraticCurveTo(-L * 0.75, -L * 0.2, 0, -L);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -L * 0.9);
  ctx.lineTo(0, L * 1.2);
  ctx.stroke();
  ctx.restore();
}

function drawGlow(ctx, p, alpha) {
  ctx.globalAlpha = alpha * 0.25;
  ctx.fillStyle = p.c;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

export default function Particles({ section, theme, disabled }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ section, theme });
  stateRef.current = { section, theme };

  useEffect(() => {
    if (disabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let parts = [];
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = () => {
      t += 1;
      const { section: s, theme: th } = stateRef.current;
      const colours = particleColours[th];
      const types = SECTION_PARTICLES[s] || ['goldLeaves'];
      const target = Math.round(Math.min(70, (w * h) / 22000));

      if (parts.length < target && t % 4 === 0) parts.push(spawn(pick(types), w, h, colours));

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = th === 'dark' ? 'lighter' : 'source-over';

      const current = new Set(types);
      parts = parts.filter((p) => {
        p.sway += 0.02;
        // particles that don't belong to the current section fade away quickly
        p.fade = current.has(p.type) ? Math.min(1, (p.fade ?? 1) + 0.02) : (p.fade ?? 1) - 0.02;
        if (p.fade <= 0) return false;
        ctx.globalAlpha = p.fade;
        if (p.type === 'goldLeaves' || p.type === 'redLeaves') {
          p.x += p.vx + Math.sin(p.sway) * 0.6;
          p.y += p.vy;
          p.rot += p.vr;
          p.flip += p.vflip;
          // leaves are drawn normally even in dark mode
          ctx.globalCompositeOperation = 'source-over';
          drawLeaf(ctx, p);
          ctx.globalCompositeOperation = th === 'dark' ? 'lighter' : 'source-over';
          return p.y < h + 40 && p.x < w + 60;
        }
        p.age += 1;
        p.x += p.vx + Math.sin(p.sway) * (p.type === 'fireflies' ? 0.5 : 0.3);
        p.y += p.vy + (p.type === 'fireflies' ? Math.cos(p.sway * 0.7) * 0.3 : 0);
        const lifeT = p.age / p.life;
        let a = Math.sin(Math.min(1, lifeT) * Math.PI); // fade in & out
        if (p.type === 'fireflies') a *= 0.5 + 0.5 * Math.sin(p.age * 0.05 + p.sway);
        if (p.type === 'embers') a *= 0.7 + 0.3 * Math.sin(p.age * 0.3);
        drawGlow(ctx, p, Math.max(0, a) * p.fade * (th === 'dark' ? 1 : 0.85));
        return p.age < p.life && p.y > -20;
      });

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // pause when the tab is hidden
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [disabled]);

  if (disabled) return null;
  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}
