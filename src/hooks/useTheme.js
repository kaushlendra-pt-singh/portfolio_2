// useTheme — 'system' (default) | 'light' | 'dark'.
// The choice is saved in localStorage; 'system' follows the OS setting live.
import { useCallback, useEffect, useState } from 'react';

const KEY = 'theme-preference';
const query = () => window.matchMedia('(prefers-color-scheme: dark)');

export function useTheme() {
  const [preference, setPreference] = useState(() => localStorage.getItem(KEY) || 'system');
  const [systemDark, setSystemDark] = useState(() => query().matches);

  useEffect(() => {
    const mq = query();
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1024' : '#f2c897');
  }, [theme]);

  // Cycle: system → light → dark → system
  const cycle = useCallback(() => {
    setPreference((prev) => {
      const next = prev === 'system' ? 'light' : prev === 'light' ? 'dark' : 'system';
      localStorage.setItem(KEY, next);
      return next;
    });
  }, []);

  return { theme, preference, cycle };
}
