# Portfolio 2 · Kaushlendra Pratap Singh

A personal portfolio set in a hand-drawn, scroll-driven landscape: an autumn
valley → a white tree with red leaves → a birch ridge → a burning pyre → the
night sky → a cabin with a lit study window. Light theme is an October
afternoon turning to evening; dark theme is the same walk under the moon.
The theme follows the system setting by default.

Built with **React + Vite**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Lenis**
and plain **SVG** (no images: every hill, tree and flame is generated in code).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

The contact form calls `/api/contact`, which only exists on Vercel. To test it
locally, use the Vercel CLI: `npx vercel dev` (with a `.env`, see below).

## Where to edit things

| I want to change…                        | Edit                                   |
| ---------------------------------------- | -------------------------------------- |
| name, roles, tagline, socials, resume    | `src/data/profile.js`                  |
| About chapters                           | `src/data/about.js`                    |
| Tech stack                               | `src/data/skills.js`                   |
| Projects (links, metrics, live status)   | `src/data/projects.js`                 |
| DSA stats, certificates, achievements    | `src/data/problemSolving.js`           |
| UI colours (text, panels, accent)        | `src/styles/globals.css` (top)         |
| Scene colours per theme                  | `src/scene/palettes.js`                |
| Resume / certificate PDFs                | `public/docs/`                         |

A brand logo for a new skill must also be added in `src/components/icons.js`.

## Link preview, favicon & SEO

- `index.html` holds the page title, description, Open Graph / X card tags and
  structured data (schema.org `Person`). The site URL appears there and in
  `public/robots.txt` and `public/sitemap.xml`: update all three if the domain changes.
- `public/og-image.png` (the image shown when the link is shared) and the
  favicon PNG/ICO files are **generated**. After changing your name/role, the
  Valley scene or `public/favicon.svg`, regenerate them with:

  ```bash
  npm run assets
  ```

- After deploying, preview how the link looks with LinkedIn's
  [Post Inspector](https://www.linkedin.com/post-inspector/) (it also clears
  LinkedIn's cached preview).

## Folder structure

```
api/contact.js          serverless function: sends form mail via Gmail
public/docs/            resume + certificate PDFs
src/
  data/                 ALL text content lives here
  scene/
    Scene.jsx           fixed background: crossfades + parallax + mouse drift
    Particles.jsx       leaves / embers / ash / fireflies canvas
    palettes.js         scene colours (light + dark)
    shapes.js           generators: hills, pines, trees, birches, stars
    parts.jsx           shared SVG pieces: Layer, Sky, Glow, Mist
    layers/             the six places (Valley, WhiteTree, Ridge, Pyre, NightSky, Cabin)
  sections/             Hero, About, Skills, Projects, ProblemSolving, Contact
  components/           Navbar, ThemeToggle, Reveal, Chip, BrandIcon, …
  hooks/                useTheme, useSmoothScroll, useActiveSection, useReducedMotion
  styles/globals.css    Tailwind + theme tokens + scene animations
```

The section order in `src/App.jsx` must match the place order in `src/scene/Scene.jsx`.

## Contact form setup (Vercel)

The form never exposes credentials: the browser posts to `/api/contact`, and only
that server function reads the secrets.

1. Turn on 2-Step Verification for your Google account, then create an
   **App password** (Google Account → Security → App passwords).
2. In Vercel → Project → Settings → **Environment Variables**, add:
   - `GMAIL_USER`: your Gmail address
   - `GMAIL_APP_PASSWORD`: the 16-character app password
   - `CONTACT_TO` (optional): a different inbox to deliver to
3. Redeploy.

Never prefix these with `VITE_`: anything named `VITE_*` is bundled into the
public JavaScript. `.env` files are git-ignored; `.env.example` lists the names.

## Accessibility & performance

- Respects `prefers-reduced-motion` (no smooth scroll, parallax or particles).
- Particles pause when the tab is hidden; scenes that are fully covered stop painting.
- Mouse parallax only runs on devices with a fine pointer.
