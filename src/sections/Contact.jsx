// Contact — a short pitch, social links and a message form.
// The form posts to /api/contact (a Vercel serverless function), which sends
// the email through Gmail. No credentials ever reach the browser.
import { useState } from 'react';
import { ArrowUpRight, Check, LoaderCircle, Mail, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import BrandIcon from '../components/BrandIcon.jsx';
import { profile } from '../data/profile.js';

const field =
  'w-full rounded-2xl border border-line bg-chip px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition focus:border-accent focus:outline-none';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err.message === 'Failed to fetch' ? 'Could not reach the server.' : err.message);
    }
  }

  return (
    <section id="contact" className="relative pt-32 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          kicker="Contact"
          title="Let's build something together"
          intro="Have a role, a project or just a question? The lamp is on. Leave a message and I'll get back to you."
        />

        <div className="grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal className="flex flex-col gap-4">
            <a href={`mailto:${profile.email}`} className="glass group flex items-center gap-3 rounded-3xl p-5 transition hover:border-accent">
              <Mail size={18} className="text-accent" />
              <span className="min-w-0">
                <span className="block text-xs text-ink-faint">Email me directly</span>
                <span className="block text-sm break-all text-ink">{profile.email}</span>
              </span>
            </a>
            <div className="glass rounded-3xl p-5">
              <p className="text-xs text-ink-faint">Find me on</p>
              <ul className="mt-3 grid gap-1">
                {profile.socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-ink-soft transition hover:bg-chip hover:text-ink">
                      <BrandIcon name={s.icon} size={16} />
                      {s.name}
                      <ArrowUpRight size={14} className="ml-auto text-ink-faint" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="form" onSubmit={onSubmit} className="glass flex flex-col gap-4 rounded-[2rem] p-6 md:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs text-ink-faint">Name</span>
                <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs text-ink-faint">Email</span>
                <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className={field} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs text-ink-faint">Message</span>
              <textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="What's on your mind?" className={`${field} resize-none`} />
            </label>
            {/* honeypot: hidden from people, bots fill it in */}
            <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-70">
                {status === 'sending' ? (
                  <>
                    <LoaderCircle size={15} className="animate-spin" /> Sending…
                  </>
                ) : status === 'sent' ? (
                  <>
                    <Check size={15} /> Sent
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send message
                  </>
                )}
              </button>
              <p className="text-sm" role="status" aria-live="polite">
                {status === 'sent' && <span className="text-ink-soft">Thanks! I'll reply soon.</span>}
                {status === 'error' && <span className="text-accent">{error} You can also email me directly.</span>}
              </p>
            </div>
          </Reveal>
        </div>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-ink-faint">
          <p className="hero-text light-plate">© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
          <p className="hero-text light-plate">Scenery drawn in code · SVG, GSAP & React</p>
        </footer>
      </div>
    </section>
  );
}
