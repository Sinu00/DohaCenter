'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { STORY, UI, t } from '@/lib/content';

export function Story() {
  const { lang } = useLang();
  return (
    <section id="story" className="section section-pad bg-soft">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">{t(UI.storyTitle, lang)}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.4rem)] text-balance">{t(UI.storyLead, lang)}</h2>
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-0">
          {/* rail */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-1/2 sm:-translate-x-1/2" aria-hidden />

          <ol className="space-y-12 sm:space-y-0">
            {STORY.map((m, i) => {
              const c = lang === 'ar' ? m.ar : m.en;
              const right = i % 2 === 1;
              return (
                <li key={m.year} className="relative sm:grid sm:grid-cols-2 sm:gap-12 sm:py-8">
                  {/* dot */}
                  <span className="absolute -left-[29px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand shadow-[0_0_0_4px_var(--brand-soft)] sm:left-1/2 sm:top-9 sm:-translate-x-1/2" aria-hidden />
                  <Reveal
                    delay={60}
                    className={`${right ? 'sm:col-start-2' : 'sm:col-start-1 sm:text-right'}`}
                  >
                    <div className={`card card-hover p-7 ${right ? '' : 'sm:ml-auto'}`} style={{ maxWidth: 460 }}>
                      <span className="pill pill-gold mb-3">{m.year}</span>
                      <h3 className="text-2xl">{c.t}</h3>
                      <p className="mt-2 text-ink-2">{c.d}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
