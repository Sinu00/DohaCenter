'use client';

import { useLang } from '@/components/providers/LangProvider';
import { Reveal } from '@/components/Reveal';
import { BRANCHES, PRICES, UI, t } from '@/lib/content';

export function Signature() {
  const { lang } = useLang();
  return (
    <section id="visit" className="section relative overflow-hidden bg-brand">
      {/* soft texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1.4px, transparent 1.4px)', backgroundSize: '28px 28px' }} />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gold/20 blur-2xl" />

      <div className="container relative section-pad text-center">
        {/* price tags */}
        <Reveal className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
          {PRICES.map((p, i) => (
            <span key={p} className={`rounded-full px-4 py-1.5 text-sm font-bold ${i % 3 === 0 ? 'bg-gold text-[#1a1500]' : 'bg-white/15 text-white ring-1 ring-white/40'}`}>{p}</span>
          ))}
        </Reveal>

        <Reveal delay={60}>
          <h2 className="display text-[clamp(2.5rem,8vw,6rem)] text-white">{t(UI.ctaTitle, lang)}</h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-white/85">{t(UI.ctaLead, lang)}</p>
          <a href={BRANCHES[1].mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-9 !px-8 !py-4 text-base">
            {t(UI.visitCta, lang)} →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
