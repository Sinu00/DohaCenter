'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { QatarMap } from '@/components/art/QatarMap';
import { BRANCHES, UI, t } from '@/lib/content';

export function Branches() {
  const { lang } = useLang();
  return (
    <section id="branches" className="section section-pad bg-soft">
      <div className="container">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">{t(UI.branchesTitle, lang)}</p>
          <h2 className="display text-[clamp(2rem,5vw,3.4rem)] text-balance">{t(UI.branchesLead, lang)}</h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* map */}
          <Reveal className="relative mx-auto w-full max-w-sm">
            <QatarMap className="h-auto w-full" />
            {BRANCHES.map((b) => (
              <span key={b.id} className="absolute" style={{ left: `${b.map.x * 100}%`, top: `${b.map.y * 100}%`, transform: 'translate(-50%,-50%)' }}>
                <span className="relative grid h-4 w-4 place-items-center">
                  <span className="absolute h-4 w-4 rounded-full" style={{ background: b.id === 'al-khor' ? 'var(--gold)' : 'var(--brand)', animation: 'pin-pulse 2.4s ease-out infinite' }} />
                  <span className="h-3 w-3 rounded-full border-2 border-white" style={{ background: b.id === 'al-khor' ? 'var(--gold)' : 'var(--brand)' }} />
                </span>
              </span>
            ))}
          </Reveal>

          {/* cards */}
          <div className="space-y-5">
            {BRANCHES.map((b, i) => (
              <Reveal key={b.id} delay={i * 90}>
                <article className="card card-hover p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-brand-deep">{t(b.area, lang)}</p>
                      <h3 className="mt-1 text-2xl">{t(b.name, lang)}</h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: b.id === 'al-khor' ? 'var(--gold-soft)' : 'var(--brand-soft)' }}>
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={b.id === 'al-khor' ? '#7a5d00' : 'var(--brand-deep)'} strokeWidth="1.8"><path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>
                    </span>
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                    <div><dt className="text-ink-3">Store size</dt><dd className="mt-0.5 font-semibold text-ink">{t(b.size, lang)}</dd></div>
                    <div><dt className="text-ink-3">Hours</dt><dd className="mt-0.5 font-semibold text-ink">{t(b.hours, lang)}</dd></div>
                  </dl>
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 w-full justify-center">
                    {t(UI.getDirections, lang)} →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
