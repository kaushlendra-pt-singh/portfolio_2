// Projects — the three featured projects, lit by the pyre on the right.
import { ArrowUpRight, Clock, Pause } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Chip from '../components/Chip.jsx';
import BrandIcon from '../components/BrandIcon.jsx';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';

function LiveButton({ live }) {
  if (live.status === 'live') {
    return (
      <a href={live.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
        Live demo <ArrowUpRight size={15} />
      </a>
    );
  }
  if (live.status === 'paused') {
    return (
      <span className="btn-disabled" title={live.note}>
        <Pause size={14} /> Demo paused
      </span>
    );
  }
  return (
    <span className="btn-disabled">
      <Clock size={14} /> Live demo · coming soon
    </span>
  );
}

function ProjectCard({ p, index }) {
  return (
    <Reveal as="article" className="glass rounded-[2rem] p-7 md:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="kicker">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> · {p.category}
        </p>
        <p className="font-mono text-xs text-ink-faint">{p.year}</p>
      </div>

      <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">{p.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-ink-soft">{p.summary}</p>

      <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-5">
        {p.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-xs text-ink-faint">{m.label}</dt>
            <dd className="font-display text-2xl text-ink md:text-3xl">{m.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-5 space-y-2.5">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <BrandIcon name="github" size={15} /> Source code
        </a>
        <LiveButton live={p.live} />
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          kicker="Selected work"
          title="Things I've built"
          intro="Three projects I'm proudest of: one in machine learning, one in distributed backends, one full-stack product."
        />
        <div className="grid max-w-3xl grid-cols-1 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
        <Reveal className="mt-10">
          <a href={profile.socials[0].href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            More on GitHub <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
