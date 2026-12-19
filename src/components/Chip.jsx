// Chip — a small rounded tag, optionally with a brand icon.
import BrandIcon from './BrandIcon.jsx';

export default function Chip({ icon, children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-chip px-3 py-1 text-[0.8rem] text-ink-soft ${className}`}>
      {icon && <BrandIcon name={icon} size={13} coloured />}
      {children}
    </span>
  );
}
