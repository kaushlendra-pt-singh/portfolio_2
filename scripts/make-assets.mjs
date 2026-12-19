// ─────────────────────────────────────────────────────────────────────────────
// scripts/make-assets.mjs — generates the static images in public/:
//
//   og-image.png           1200×630 link preview (LinkedIn, WhatsApp, X, Slack…)
//                          drawn from the real Valley scene + your name
//   favicon.ico            32×32 for old browsers / default /favicon.ico requests
//   favicon-32.png         32×32
//   apple-touch-icon.png   180×180 (iPhone/iPad home screen)
//   icon-192.png, icon-512.png   for the web app manifest
//
// Run again after changing your name/role in src/data/profile.js, the Valley
// scene, or public/favicon.svg:      npm run assets
// ─────────────────────────────────────────────────────────────────────────────
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createServer } from 'vite';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Resvg } from '@resvg/resvg-js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = (f) => resolve(root, 'public', f);
const SITE = 'kpsinghportfolio.vercel.app';

const png = (svg, width) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true } }).render().asPng();

// Load the scene components through Vite so JSX and imports just work.
const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: Valley } = await vite.ssrLoadModule('/src/scene/layers/Valley.jsx');
  const { palettes } = await vite.ssrLoadModule('/src/scene/palettes.js');
  const { profile } = await vite.ssrLoadModule('/src/data/profile.js');

  // ── 1. Link-preview image ──────────────────────────────────────────────────
  const scene = renderToStaticMarkup(
    h('svg', { x: 0, y: 0, width: 1200, height: 630, viewBox: '0 0 1600 900', preserveAspectRatio: 'xMidYMid slice' },
      h(Valley, { p: palettes.light.valley, dark: false })),
  );
  const ink = '#2b2119';
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${scene}
  <defs>
    <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fdf0dc" stop-opacity="0.94"/>
      <stop offset="0.45" stop-color="#fdf0dc" stop-opacity="0.78"/>
      <stop offset="0.75" stop-color="#fdf0dc" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <rect x="72" y="92" width="44" height="44" rx="22" fill="#b3402a"/>
  <text x="94" y="120" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="15" font-weight="700" fill="#fff8ef">${profile.initials}</text>
  <text x="132" y="121" font-family="Consolas, 'Courier New', monospace" font-size="17" letter-spacing="4" fill="#5c4a3b">PORTFOLIO</text>
  <text x="68" y="262" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="${ink}">${profile.firstName}</text>
  <text x="68" y="352" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="#5c4a3b">${profile.lastName}</text>
  <text x="72" y="428" font-family="Georgia, 'Times New Roman', serif" font-size="36" font-style="italic" fill="#b3402a">Full-Stack &amp; AI/ML Engineer</text>
  <text x="72" y="540" font-family="'Segoe UI', Arial, sans-serif" font-size="22" fill="#5c4a3b">${SITE}</text>
</svg>`;
  writeFileSync(out('og-image.png'), png(og, 1200));

  // ── 2. Favicons ─────────────────────────────────────────────────────────────
  const icon = readFileSync(out('favicon.svg'), 'utf8');
  // full-bleed square (no rounded corners) for platforms that apply their own mask
  const square = icon.replace(/rx="\d+"/, 'rx="0"');

  const ico32 = png(icon, 32);
  writeFileSync(out('favicon-32.png'), ico32);
  writeFileSync(out('apple-touch-icon.png'), png(square, 180));
  writeFileSync(out('icon-192.png'), png(square, 192));
  writeFileSync(out('icon-512.png'), png(square, 512));

  // favicon.ico = a 6-byte header + one 16-byte directory entry + the PNG itself
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(32, 6); // width
  header.writeUInt8(32, 7); // height
  header.writeUInt8(0, 8); // palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(ico32.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset
  writeFileSync(out('favicon.ico'), Buffer.concat([header, ico32]));

  console.log('✓ og-image.png, favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png');
} finally {
  await vite.close();
}
