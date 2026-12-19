// Skills — the tech stack, grouped into frosted cards.
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Chip from '../components/Chip.jsx';
import { skillGroups } from '../data/skills.js';

export default function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          kicker="Stack"
          title="Tools I build with"
          intro="The languages, frameworks and platforms behind my projects, from model training to production deploys."
          align="center"
        />

        <Reveal stagger={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <article key={g.title} className="glass rounded-3xl p-6">
              <h3 className="kicker !text-ink-soft">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <Chip key={s.name} icon={s.icon}>
                    {s.name}
                  </Chip>
                ))}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
