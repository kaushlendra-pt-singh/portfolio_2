// ThemeToggle — cycles System → Light → Dark.
import { Monitor, Moon, Sun } from 'lucide-react';

const ICON = { system: Monitor, light: Sun, dark: Moon };
const LABEL = { system: 'System theme', light: 'Light theme', dark: 'Dark theme' };

export default function ThemeToggle({ preference, onCycle }) {
  const Icon = ICON[preference];
  return (
    <button
      type="button"
      onClick={onCycle}
      className="glass grid h-9 w-9 place-items-center rounded-full text-ink transition hover:border-accent"
      aria-label={`${LABEL[preference]} (click to change)`}
      title={`${LABEL[preference]} · click to change`}
    >
      <Icon size={16} />
    </button>
  );
}
