// ProblemSolving — DSA stats across platforms, top topics, certificates and
// achievements. All numbers come from src/data/problemSolving.js.
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import BrandIcon from '../components/BrandIcon.jsx';
import { achievements, certificates, platforms, topics, totals } from '../data/problemSolving.js';

// colours for the difficulty bar segments
const DIFFICULTY_COLOURS = { Basic: '#9a9fb0', Easy: '#6fae63', Medium: '#d9a441', Hard: '#c2412d' };

function SplitBar({ split }) {
  const total = split.reduce((s, x) => s + x.value, 0);
  const colour = (label) => DIFFICULTY_COLOURS[label] ?? '#999';
  return (
    <>
      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-chip" role="img" aria-label={split.map((s) => `${s.label} ${s.value}`).join(', ')}>
        {split.map((s) => (
          <span key={s.label} style={{ width: `${(s.value / total) * 100}%`, background: colour(s.label) }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-faint">
        {split.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: colour(s.label) }} />
            {s.label} <span className="text-ink-soft">{s.value}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function ProblemSolving() {
  const maxTopic = Math.max(...topics.map((t) => t.count));
  const headline = [
    { value: totals.solved, label: 'problems solved' },
    { value: totals.activeDays, label: 'active days' },
    { value: totals.contests, label: 'contests' },
    { value: totals.maxStreak, label: 'day best streak' },
  ];

  return (
    <section id="dsa" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          kicker="Problem solving"
          title="Under the night sky, practising"
          intro="Data structures and algorithms keep my fundamentals sharp. A snapshot across platforms:"
        />

        {/* headline numbers */}
        <Reveal className="glass grid grid-cols-2 gap-6 rounded-[2rem] p-7 md:grid-cols-4">
          {headline.map((h) => (
            <div key={h.label} className="flex flex-col-reverse">
              <p className="mt-1 text-sm text-ink-faint">{h.label}</p>
              <p className="font-display text-4xl text-ink md:text-5xl">{h.value}</p>
            </div>
          ))}
          <a href={totals.source.href} target="_blank" rel="noopener noreferrer" className="col-span-full -mt-2 inline-flex items-center gap-1 text-xs text-ink-faint hover:text-accent">
            Combined via {totals.source.name} <ArrowUpRight size={12} />
          </a>
        </Reveal>

        {/* platforms */}
        <Reveal stagger={0.1} className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {platforms.map((pl) => (
            <a key={pl.name} href={pl.href} target="_blank" rel="noopener noreferrer" className="glass group block rounded-3xl p-6 transition-colors hover:border-accent">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ink">
                  <BrandIcon name={pl.icon} size={18} coloured />
                  <span className="font-medium">{pl.name}</span>
                </span>
                <ArrowUpRight size={16} className="text-ink-faint transition group-hover:text-accent" />
              </div>
              <p className="mt-4 font-display text-3xl text-ink">
                {pl.solved} <span className="font-sans text-sm text-ink-faint">solved</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">{pl.detail}</p>
              {pl.split && <SplitBar split={pl.split} />}
            </a>
          ))}
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* topics */}
          <Reveal as="article" className="glass rounded-3xl p-6">
            <h3 className="kicker !text-ink-soft">Most practised topics</h3>
            <ul className="mt-5 space-y-3">
              {topics.map((t) => (
                <li key={t.name} className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_auto] items-center gap-3 text-sm">
                  <span className="text-ink-soft">{t.name}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-chip">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${(t.count / maxTopic) * 100}%` }} />
                  </span>
                  <span className="text-right font-mono text-xs text-ink-faint">{t.count}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* certificates + achievements */}
          <Reveal as="article" className="glass rounded-3xl p-6">
            <h3 className="kicker !text-ink-soft">Certificates</h3>
            <ul className="mt-4 space-y-3">
              {certificates.map((c) => {
                const inner = (
                  <>
                    <Award size={18} className="mt-0.5 shrink-0 text-accent-2" />
                    <span className="flex-1">
                      <span className="block text-ink">{c.title}</span>
                      <span className="block text-xs text-ink-faint">
                        {c.issuer}
                        {c.date && ` · ${c.date}`}
                      </span>
                    </span>
                    {c.href && <ArrowUpRight size={15} className="text-ink-faint" />}
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="-mx-2 flex items-start gap-3 rounded-xl px-2 py-1.5 text-sm transition hover:bg-chip">
                        {inner}
                      </a>
                    ) : (
                      <div className="-mx-2 flex items-start gap-3 px-2 py-1.5 text-sm">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <h3 className="kicker mt-7 !text-ink-soft">Achievements</h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((a) => (
                <li key={a.title} className="flex items-start gap-3 text-sm">
                  <Trophy size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="block text-ink">
                      {a.title} <span className="font-mono text-xs text-ink-faint">· {a.year}</span>
                    </span>
                    <span className="block text-xs text-ink-faint">{a.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
