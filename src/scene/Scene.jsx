// ─────────────────────────────────────────────────────────────────────────────
// Scene.jsx — the fixed, layered background behind the whole page.
//
// • Six "places", one per section, stacked on top of each other.
// • As a section scrolls in, its place fades in over the previous one.
// • Inside a place, each <Layer> drifts up at a speed set by its depth,
//   which is what makes the flat drawing feel three-dimensional.
// • The mouse nudges layers by a few pixels (desktop only, no cursor effects).
// ─────────────────────────────────────────────────────────────────────────────
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { palettes } from './palettes.js';
import Valley from './layers/Valley.jsx';
import WhiteTree from './layers/WhiteTree.jsx';
import Ridge from './layers/Ridge.jsx';
import Pyre from './layers/Pyre.jsx';
import NightSky from './layers/NightSky.jsx';
import Cabin from './layers/Cabin.jsx';

gsap.registerPlugin(ScrollTrigger);

// Order matters: place[i] belongs to sectionIds[i]
const PLACES = [
  { key: 'valley', Component: Valley },
  { key: 'whiteTree', Component: WhiteTree },
  { key: 'ridge', Component: Ridge },
  { key: 'pyre', Component: Pyre },
  { key: 'nightSky', Component: NightSky },
  { key: 'cabin', Component: Cabin },
];

const SCROLL_DRIFT = 110; // px a depth-1 layer travels while its section passes
const MOUSE_DRIFT = 22; // px a depth-1 layer shifts at the screen edge

export default function Scene({ theme, sectionIds, reducedMotion }) {
  const root = useRef(null);
  const dark = theme === 'dark';

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const places = gsap.utils.toArray('.place');

      places.forEach((place, i) => {
        const section = document.getElementById(sectionIds[i]);
        if (!section) return;
        const next = document.getElementById(sectionIds[i + 1]);

        // 1 · fade this place in as its section arrives
        if (i > 0) {
          gsap.fromTo(
            place,
            { autoAlpha: 0 },
            { autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 30%', scrub: true } },
          );
        }
        // 2 · hide it once the next place fully covers it (saves painting)
        if (next) {
          gsap.to(place.querySelector('.place-inner'), {
            autoAlpha: 0,
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top 30%', end: 'top 25%', scrub: true },
          });
        }

        if (reducedMotion) return;

        // 3 · depth parallax + a slow "walking forward" zoom
        const range = {
          trigger: section,
          start: i === 0 ? 'top top' : 'top bottom',
          end: 'bottom top',
          scrub: true,
        };
        place.querySelectorAll('.layer').forEach((layer) => {
          const d = Number(layer.dataset.depth);
          if (!d) return;
          gsap.fromTo(
            layer,
            { y: i === 0 ? 0 : d * SCROLL_DRIFT },
            { y: -d * SCROLL_DRIFT * (i === 0 ? 1.4 : 1), ease: 'none', scrollTrigger: range },
          );
        });
        gsap.fromTo(
          place.querySelector('svg'),
          { scale: 1 },
          { scale: 1.07, ease: 'none', transformOrigin: '50% 60%', scrollTrigger: range },
        );
      });

      // 4 · gentle mouse parallax (fine pointers only)
      if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
        const movers = gsap.utils.toArray('.mlayer').map((el) => ({
          d: Number(el.dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
          y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
        }));
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          for (const m of movers) {
            m.x(-nx * m.d * MOUSE_DRIFT);
            m.y(-ny * m.d * MOUSE_DRIFT * 0.4);
          }
        };
        window.addEventListener('pointermove', onMove);
        return () => window.removeEventListener('pointermove', onMove);
      }
    }, root);

    return () => ctx.revert();
  }, [sectionIds, reducedMotion]);

  return (
    <div ref={root} className="scene" aria-hidden="true">
      {PLACES.map(({ key, Component }, i) => (
        <div key={key} className="place" style={{ zIndex: i }}>
          <div className="place-inner">
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <Component p={palettes[theme][key]} dark={dark} />
            </svg>
          </div>
        </div>
      ))}
      {/* a soft vignette + grain keep the content readable */}
      <div className="scene-vignette" />
    </div>
  );
}
