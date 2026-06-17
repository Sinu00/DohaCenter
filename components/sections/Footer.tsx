'use client';

import { useLang } from '@/components/providers/LangProvider';
import { LogoImage } from '@/components/Logo';
import { BRANCHES, NAV_LINKS, UI, BRAND, t } from '@/lib/content';

export function Footer() {
  const { lang, dir } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="section bg-white" dir={dir}>
      <div className="container grid gap-12 border-t border-line py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* brand */}
        <div>
          <LogoImage className="h-16 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-ink-2">{lang === 'ar' ? BRAND.taglineAr : BRAND.taglineEn} {lang === 'ar' ? 'وجهة قطر للقيمة اليومية.' : "Qatar's home for everyday value."}</p>
        </div>

        {/* stores */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-ink">{t(UI.footerLinks.branches, lang)}</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {BRANCHES.map((b) => (
              <li key={b.id}>
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-ink-2 transition-colors hover:text-brand-deep">{t(b.area, lang)}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* explore */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-ink">{lang === 'ar' ? 'استكشف' : 'Explore'}</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} data-scroll-to={l.id} className="text-ink-2 transition-colors hover:text-brand-deep">{lang === 'ar' ? l.ar : l.en}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* contact + social */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-ink">{t(UI.footerLinks.contact, lang)}</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-2">
            <li>{BRANCHES[1].hours[lang]}</li>
            <li>info@dohacenter.qa</li>
          </ul>
          <div className="mt-5 flex gap-2.5">
            {['Instagram', 'TikTok', 'Snapchat'].map((s) => (
              <a key={s} href="#" aria-label={s} className="grid h-9 w-9 place-items-center rounded-full border border-line text-xs font-bold text-ink-2 transition-colors hover:border-brand hover:text-brand-deep">{s[0]}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="container flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-sm text-ink-3 sm:flex-row">
        <p>© {year} Doha Center · دوحة سنتر. {t(UI.rights, lang)}</p>
        <p>{lang === 'ar' ? BRAND.taglineAr : BRAND.taglineEn}</p>
      </div>
    </footer>
  );
}
