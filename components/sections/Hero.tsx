'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/providers/LangProvider';
import { UI, STATS, t } from '@/lib/content';

const CHIPS = [
  { label: '1 QAR', x: '8%', y: '26%', gold: true, delay: '0s' },
  { label: '5 QAR', x: '86%', y: '20%', gold: false, delay: '.6s' },
  { label: '2 QAR', x: '14%', y: '72%', gold: false, delay: '1.1s' },
  { label: '10 QAR', x: '88%', y: '70%', gold: true, delay: '.3s' },
];

export function Hero() {
  const { lang } = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const r = (i: number) => `reveal ${mounted ? 'in' : ''}`;
  const d = (i: number) => ({ transitionDelay: `${i * 90}ms` });

  return (
    <section id="hero" className="section relative overflow-hidden bg-white pt-[var(--nav-h)]">
      {/* soft accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(30,156,215,0.18), transparent)' }} />
        <div className="dot-grid absolute inset-x-0 bottom-0 h-48 opacity-60" style={{ maskImage: 'linear-gradient(to top, black, transparent)' }} />
      </div>

      {/* floating price chips */}
      {CHIPS.map((c, i) => (
        <span
          key={i}
          className={`float-soft pointer-events-none absolute hidden rounded-full px-4 py-2 text-sm font-bold shadow-[var(--shadow-sm)] sm:inline-flex ${
            c.gold ? 'bg-gold text-[#1a1500]' : 'bg-white text-brand-deep'
          }`}
          style={{ left: c.x, top: c.y, animationDelay: c.delay, border: c.gold ? 'none' : '1px solid var(--line)' }}
        >
          {c.label}
        </span>
      ))}

      <div className="container relative flex min-h-[calc(100svh-var(--nav-h))] flex-col items-center justify-center py-16 text-center">
        <p className={`eyebrow mb-6 ${r(0)}`} style={d(0)}>{t(UI.heroEyebrow, lang)}</p>

        <h1 className="display text-[clamp(3rem,9vw,7rem)]">
          <span className="sr-only">Doha Center — Qatar&apos;s discount store for cheap, everyday shopping. </span>
          <span className={`block ${r(1)}`} style={d(1)}>Shop More.</span>
          <span className={`block text-brand ${r(2)}`} style={d(2)}>Pay Less.</span>
        </h1>

        <p className={`mt-7 max-w-xl text-balance text-lg text-ink-2 ${r(3)}`} style={d(3)}>
          {t(UI.heroLead, lang)}
        </p>

        <div className={`mt-9 flex flex-wrap items-center justify-center gap-3 ${r(4)}`} style={d(4)}>
          <a href="#visit" data-scroll-to="visit" className="btn btn-primary">{t(UI.findStore, lang)} →</a>
          <a href="#categories" data-scroll-to="categories" className="btn btn-ghost">{t(UI.exploreDeals, lang)}</a>
        </div>

        {/* trust strip */}
        <div className={`mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 ${r(5)}`} style={d(5)}>
          {STATS.slice(0, 3).map((s) => (
            <div key={s.id} className="flex flex-col items-center">
              <span className="display text-2xl text-ink">
                {s.value.toLocaleString('en-US')}{s.suffix}
              </span>
              <span className="text-xs uppercase tracking-wider text-ink-3">{t(s.label, lang)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <button data-scroll-to="story" className="scroll-cue absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-3 hover:text-brand-deep" aria-label="Scroll">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </section>
  );
}
