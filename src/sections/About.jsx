// About — four short chapters. Content sits on the left so the white tree
// in the background stays visible on the right.
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Chip from '../components/Chip.jsx';
import { aboutChapters, aboutIntro } from '../data/about.js';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" kicker="About" title="A little about me" intro={aboutIntro} />

        <div className="grid max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
          {aboutChapters.map((c) => (
            <Reveal key={c.title} as="article" className="glass rounded-3xl p-6">
              <p className="font-mono text-xs text-accent">{c.kicker}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{c.title}</h3>
              {c.body.map((para, i) => (
                <p key={i} className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {para}
                </p>
              ))}
              <div className="mt-4 flex flex-wrap gap-2">
                {c.highlights.map((h) => (
                  <Chip key={h}>{h}</Chip>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Read my resume <ArrowUpRight size={15} />
          </a>
          <span className="hero-text text-sm text-ink-soft light-plate">{profile.education}</span>
        </Reveal>
      </div>
    </section>
  );
}
