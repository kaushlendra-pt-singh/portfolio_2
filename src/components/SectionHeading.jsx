// SectionHeading — "02 · About" kicker + a serif title + optional intro line.
import Reveal from './Reveal.jsx';

export default function SectionHeading({ index, kicker, title, intro, align = 'left' }) {
  const centre = align === 'center';
  return (
    <Reveal className={`mb-10 ${centre ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <p className="kicker hero-text">
        <span className="text-accent">{index}</span> · {kicker}
      </p>
      <h2 className="hero-text mt-3 font-display text-4xl leading-tight font-medium tracking-tight text-ink md:text-5xl">{title}</h2>
      {intro && <p className="hero-text mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{intro}</p>}
    </Reveal>
  );
}
