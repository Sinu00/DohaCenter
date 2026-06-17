'use client';

/**
 * Custom duotone line icons per category. Soft brand-tinted fill + crisp stroke.
 * Keyed by category id from lib/content.ts.
 */
const COMMON = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function CategoryIcon({ id, className = '' }: { id: string; className?: string }) {
  const tint = 'rgba(30,156,215,0.12)';
  switch (id) {
    case 'home':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <path d="M5 14 16 5l11 9" {...COMMON} />
          <path d="M8 13v13h16V13" fill={tint} stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
          <path d="M13 26v-7h6v7" {...COMMON} />
        </svg>
      );
    case 'electronics':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <rect x="5" y="7" width="22" height="14" rx="2" fill={tint} stroke="currentColor" strokeWidth={1.6} />
          <path d="M11 25h10M16 21v4" {...COMMON} />
          <circle cx="16" cy="14" r="3.2" {...COMMON} />
        </svg>
      );
    case 'kitchen':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <path d="M9 4v8a3 3 0 0 0 6 0V4M12 12v16" {...COMMON} />
          <path d="M22 4c-2.5 0-4 2.5-4 6s1.5 5 4 5v13" fill={tint} stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      );
    case 'toys':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <circle cx="16" cy="11" r="6" fill={tint} stroke="currentColor" strokeWidth={1.6} />
          <path d="M16 17v4M16 27a3 3 0 0 0 0-6 3 3 0 0 0 0 6Z" {...COMMON} />
          <path d="M12.5 9.5h.01M19.5 9.5h.01M14 13a3 3 0 0 0 4 0" {...COMMON} />
        </svg>
      );
    case 'fashion':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <path d="M12 5l4 3 4-3 6 4-3 4-3-1.5V27H12V11.5L9 13 6 9z" fill={tint} stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      );
    case 'seasonal':
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <path d="M16 4l2.6 5.3 5.9.9-4.2 4.1 1 5.8L16 23.2l-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z" fill={tint} stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className}>
          <circle cx="16" cy="16" r="11" {...COMMON} />
        </svg>
      );
  }
}
