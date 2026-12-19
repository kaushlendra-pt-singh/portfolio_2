// Reveal — fades + lifts its children into place the first time they scroll in.
// Pass `stagger` to animate direct children one after another instead.
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Reveal({ as: Tag = 'div', className = '', stagger = 0, y = 28, children, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reduced()) return;
    const el = ref.current;
    const targets = stagger ? el.children : el;
    // fromTo (not from): explicit end values, so a re-run (React StrictMode,
    // hot reload) can never "remember" the hidden state as the final state.
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: stagger || 0,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, y]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
