// Hero — name, rotating role, short tagline, calls to action, quick facts.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile.js';
import { scrollToId } from '../hooks/useSmoothScroll.js';

function RotatingRole({ roles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);
  return (
    <span className="relative inline-grid align-bottom">
      {roles.map((r, k) => (
        <span
          key={r}
          className={`col-start-1 row-start-1 text-accent transition-all duration-700 ${
            k === i ? 'translate-y-0 opacity-100' : k === (i - 1 + roles.length) % roles.length ? '-translate-y-3 opacity-0' : 'translate-y-3 opacity-0'
          }`}
          aria-hidden={k !== i}
        >
          {r}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);

  // entrance animation
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-intro]',
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2, clearProps: 'transform,opacity,visibility' },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-end pb-[16vh]">
      {/* soft halo behind the text so it stays readable over the landscape */}
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-y-0 left-0 w-[min(980px,100vw)]" />
      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h1 data-intro className="hero-text font-display text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.02] font-medium tracking-tight text-ink">
            {profile.firstName}
            <br />
            <span className="text-ink-soft">{profile.lastName}</span>
          </h1>

          <p data-intro className="hero-text mt-5 font-display text-xl text-ink md:text-2xl">
            <RotatingRole roles={profile.roles} />
          </p>

          <p data-intro className="hero-text mt-4 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            {profile.tagline}
          </p>

          <div data-intro className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToId('projects'); }} className="btn-primary">
              See my work <ArrowDown size={15} />
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Resume <ArrowUpRight size={15} />
            </a>
          </div>

          <dl data-intro className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {profile.quickFacts.map((f) => (
              <div key={f.label} className="hero-text light-plate">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-xl text-ink">
                  {f.value} <span className="font-sans text-sm text-ink-soft">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Scroll cue — disabled for now. Uncomment to bring it back
          (its animation, `scrollcue`, is still defined in globals.css).
      <button
        type="button"
        onClick={() => scrollToId('about')}
        className="kicker hero-text absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 !text-ink-soft"
        aria-label="Scroll to About"
      >
        scroll
        <span className="block h-10 w-px overflow-hidden bg-line">
          <span className="block h-1/2 w-px animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ink-soft" />
        </span>
      </button>
      */}
    </section>
  );
}
