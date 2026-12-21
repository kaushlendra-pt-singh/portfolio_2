// SectionHeading — "02 · About" kicker + a serif title + optional intro line.
import Reveal from './Reveal.jsx';

export default function SectionHeading({ index, kicker, title, intro, align = 'left' }) {
  const centre = align === 'center';
  return (
    <Reveal className={`relative mb-10 ${centre ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      {/* soft halo so the title and intro stay readable over busy scenery */}
      <div aria-hidden="true" className="heading-halo pointer-events-none absolute -inset-x-4 -inset-y-8 md:-inset-x-16 md:-inset-y-10 -z-10" />
      {/* the kicker sits in a small frosted pill so it reads over any scenery */}
      <p className="kicker glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 !text-ink !shadow-none">
        <span className="text-accent">{index}</span>
        <span className="h-1 w-1 rounded-full bg-accent" />
        {kicker}
      </p>
      <h2 className="hero-text heading-ink mt-4 font-display text-4xl leading-tight font-medium tracking-tight text-ink md:text-5xl">{title}</h2>
      {intro && <p className="hero-text heading-ink mt-4 text-base leading-relaxed font-medium text-ink-soft md:text-lg">{intro}</p>}
    </Reveal>
  );
}
