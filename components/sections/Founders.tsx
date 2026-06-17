'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { FOUNDER, UI, t } from '@/lib/content';

export function Founders() {
  const { lang } = useLang();
  return (
    <section id="founders" className="section section-pad bg-white">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* portrait */}
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] bg-bg-tint" style={{ boxShadow: 'var(--shadow-md)' }}>
            {/* placeholder portrait — swap for a real founder photo */}
            <div className="absolute inset-0 grid place-items-center">
              <svg viewBox="0 0 120 120" className="h-40 w-40 text-brand/35" fill="currentColor">
                <circle cx="60" cy="44" r="22" />
                <path d="M20 108c0-22 18-34 40-34s40 12 40 34Z" />
              </svg>
            </div>
            <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-brand-deep shadow-sm backdrop-blur">
              {FOUNDER.year}
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <Reveal delay={80}>
          <p className="eyebrow mb-4">{t(UI.foundersTitle, lang)}</p>
          <h2 className="display text-[clamp(2rem,4.5vw,3.2rem)]">{t(FOUNDER.name, lang)}</h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-deep">{t(FOUNDER.title, lang)}</p>
          <blockquote className="mt-7 border-l-4 border-gold pl-5 text-xl leading-relaxed text-ink">
            “{t(FOUNDER.quote, lang)}”
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
