'use client';

import Image from 'next/image';

/**
 * Real Doha Center logo artwork (public/logo-full.png).
 * Use <LogoImage /> on light backgrounds. Use <Wordmark mono /> for text-only
 * lockups on colored/dark backgrounds (e.g. footer).
 */
export function LogoImage({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo-full.png"
      alt="Doha Center — Shop More. Pay Less."
      width={564}
      height={536}
      priority={priority}
      className={className}
    />
  );
}

export function Wordmark({ mono = false, className = '' }: { mono?: boolean; className?: string }) {
  const color = mono ? '#ffffff' : 'var(--brand-deep)';
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="font-display text-xl font-extrabold tracking-tight" style={{ color }}>
        DOHA CENTER
      </span>
      <span className="font-arabic text-sm" style={{ color, opacity: 0.85 }}>
        دوحة سنتر
      </span>
    </span>
  );
}
