'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { TESTIMONIALS, UI, t } from '@/lib/content';

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 15l-5.3 2.6 1-5.8L1.5 7.7l5.9-.9z"/></svg>
      ))}
    </div>
  );
}

export function Social() {
  const { lang } = useLang();
  return (
    <section id="social" className="section section-pad bg-soft">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">{t(UI.socialTitle, lang)}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.4rem)] text-balance">{t(UI.socialLead, lang)}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((rev, i) => (
            <Reveal key={rev.id} delay={i * 80}>
              <figure className="card flex h-full flex-col p-7">
                <Stars />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">“{lang === 'ar' ? rev.ar : rev.en}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-bold text-brand-deep">{rev.name[0]}</span>
                  <span>
                    <span className="block font-semibold text-ink">{rev.name}</span>
                    <span className="block text-sm text-ink-3">{t(rev.city, lang)}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* subtle brand marquee */}
      <div className="no-bar mt-16 overflow-hidden border-y border-line py-5">
        <div className="marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="px-6 text-xl font-extrabold tracking-tight text-brand/30">
              Shop More · Pay Less · Doha Center · دوحة سنتر ·&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
