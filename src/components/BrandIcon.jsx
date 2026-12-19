// BrandIcon — renders a Simple Icons logo by export name (e.g. "siReact"),
// plus a few logos Simple Icons doesn't ship (LinkedIn).
import { icons } from './icons.js';

const EXTRA = {
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
};

// short names used in data files → Simple Icons export names
const ALIAS = {
  github: 'siGithub',
  x: 'siX',
  leetcode: 'siLeetcode',
  instagram: 'siInstagram',
  geeksforgeeks: 'siGeeksforgeeks',
  codechef: 'siCodechef',
  gmail: 'siGmail',
};

// Relative luminance of a hex colour (0 = black, 1 = white)
function luminance(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function BrandIcon({ name, size = 16, className = '', coloured = false }) {
  if (!name) return null;
  const path = EXTRA[name] ?? icons[ALIAS[name] ?? name]?.path;
  if (!path) return null;
  const hex = icons[ALIAS[name] ?? name]?.hex;
  // Logos that are nearly black (Express, Next.js, CodeChef…) or nearly white
  // would vanish on one of the themes, so those use the text colour instead.
  const readable = hex && luminance(hex) > 0.08 && luminance(hex) < 0.8;
  const fill = coloured && readable ? `#${hex}` : 'currentColor';
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d={path} fill={fill} />
    </svg>
  );
}
