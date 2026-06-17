'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { CategoryIcon } from '@/components/CategoryIcon';
import { CATEGORIES, UI, t } from '@/lib/content';

export function Categories() {
  const { lang } = useLang();
  return (
    <section id="categories" className="section section-pad bg-white">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">{t(UI.categoriesTitle, lang)}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.4rem)] text-balance">{t(UI.categoriesLead, lang)}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 70}>
              <a href="#visit" data-scroll-to="visit" className="card card-hover group flex h-full flex-col p-7">
                <span className="mb-6 inline-grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-colors group-hover:bg-brand group-hover:text-white">
                  <CategoryIcon id={c.id} className="h-7 w-7" />
                </span>
                <h3 className="text-2xl">{t(c.name, lang)}</h3>
                <p className="mt-2 text-sm text-ink-2">{t(c.desc, lang)}</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="pill pill-gold">from {c.from}</span>
                  <span className="text-brand-deep transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
