// Projects — the three featured projects, lit by the pyre on the right.
//
// Two card styles live in this file; pick one in the list at the bottom:
//   ProjectCard         → full card, everything visible (original)
//   ProjectCardCompact  → shorter card, the bullet points fold behind
//                         a "Show details" button
import { useId, useState } from 'react';
import { ArrowUpRight, ChevronDown, Clock, Pause } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
    <Reveal as="article" className="glass rounded-4xl p-7 md:p-9 hidden sm:block">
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

// Same content as ProjectCard, but the highlights are folded away until the
// visitor asks for them. Metrics, stack and links stay visible at all times.
function ProjectCardCompact({ p, index }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <Reveal as="article" className="glass rounded-4xl p-6 md:p-8 block sm:hidden">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="kicker">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> · {p.category}
        </p>
        <p className="font-mono text-xs text-ink-faint">{p.year}</p>
      </div>

      <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">{p.title}</h3>
      <p className="mt-2.5 text-base leading-relaxed text-ink-soft">{p.summary}</p>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-line py-4">
        {p.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-xs text-ink-faint">{m.label}</dt>
            <dd className="font-display text-2xl text-ink">{m.value}</dd>
          </div>
        ))}
      </dl>

      {/* <div className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div> */}

      <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center gap-3">
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <BrandIcon name="github" size={15} /> Source code
        </a>
        <LiveButton live={p.live} />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="sm:ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
        >
          {open ? 'Hide details' : 'Show details'}
          <ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Fold: animating grid rows 0fr → 1fr gives a smooth height change
          without measuring anything. Once it settles, ScrollTrigger re-measures
          the page so the scenery transitions stay in sync. */}
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        onTransitionEnd={(e) => e.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>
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

          {projects.map((p, i) => (
            <ProjectCardCompact key={p.id} p={p} index={i} />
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
