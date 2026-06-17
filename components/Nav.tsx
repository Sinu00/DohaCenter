'use client';

import { useEffect, useState } from 'react';
import { LogoImage } from '@/components/Logo';
import { useLang } from '@/components/providers/LangProvider';
import { NAV_LINKS, UI, t } from '@/lib/content';

export function Nav() {
  const { lang, toggle, dir } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'nav-frost' : 'bg-transparent'}`}>
        <nav className="container flex items-center justify-between" style={{ height: 'var(--nav-h)' }} aria-label="Primary">
          <a href="/" data-scroll-to="top" aria-label="Doha Center home" className="shrink-0">
            <LogoImage className="h-12 w-auto" priority />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  data-scroll-to={l.id}
                  href={`/#${l.id}`}
                  className={`relative py-2 text-[15px] font-semibold transition-colors ${
                    active === l.id ? 'text-brand-deep' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {lang === 'ar' ? l.ar : l.en}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gold transition-all duration-300 ${
                      active === l.id ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="rounded-full border border-line px-3 py-1.5 text-xs font-bold tracking-wide text-ink-2 transition-colors hover:border-brand hover:text-brand-deep"
              aria-label="Toggle language"
            >
              <span className={lang === 'en' ? 'text-brand-deep' : ''}>EN</span>
              <span className="mx-1 opacity-30">|</span>
              <span className={lang === 'ar' ? 'text-brand-deep' : ''}>عربي</span>
            </button>

            <a href="/#visit" data-scroll-to="visit" className="btn btn-primary hidden h-10 !px-5 !py-0 sm:inline-flex">
              {t(UI.findStore, lang)}
            </a>

            <button
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <span className={`h-0.5 w-6 rounded bg-ink transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-6 rounded bg-ink transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-6 rounded bg-ink transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-white/97 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        dir={dir}
      >
        {NAV_LINKS.map((l, i) => (
          <a
            key={l.id}
            data-scroll-to={l.id}
            href={`/#${l.id}`}
            onClick={() => setOpen(false)}
            className="display text-4xl text-ink transition-colors hover:text-brand-deep"
            style={{ transform: open ? 'translateY(0)' : 'translateY(20px)', opacity: open ? 1 : 0, transition: `all .45s var(--ease) ${0.05 * i + 0.05}s` }}
          >
            {lang === 'ar' ? l.ar : l.en}
          </a>
        ))}
        <a href="/#visit" data-scroll-to="visit" onClick={() => setOpen(false)} className="btn btn-primary mt-4">
          {t(UI.findStore, lang)}
        </a>
      </div>
    </>
  );
}
