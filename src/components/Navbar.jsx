// Navbar — fixed top bar: monogram, section links, resume, theme toggle.
// Turns into frosted glass once you scroll; collapses to a menu on mobile.
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { scrollToId } from '../hooks/useSmoothScroll.js';
import { profile } from '../data/profile.js';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Work' },
  { id: 'dsa', label: 'Problem Solving' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ active, preference, onCycleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 ${
          scrolled || open ? 'glass' : 'border border-transparent'
        }`}
      >
        <a href="#home" onClick={go('home')} className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink" aria-label="Back to top">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[0.7rem] font-mono font-medium text-accent-ink">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.firstName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  active === l.id ? 'bg-chip text-ink' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            Resume
          </a>
          <ThemeToggle preference={preference} onCycle={onCycleTheme} />
          <button
            type="button"
            className="glass grid h-9 w-9 place-items-center rounded-full text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className={`block rounded-2xl px-4 py-3 text-base ${active === l.id ? 'bg-chip text-ink' : 'text-ink-soft'}`}>
              {l.label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="block rounded-2xl px-4 py-3 text-base text-accent">
            Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
