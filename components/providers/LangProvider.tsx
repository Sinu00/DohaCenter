'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import type { Lang } from '@/lib/content';

interface LangCtx {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  toggle: () => void;
  set: (l: Lang) => void;
}

const Ctx = createContext<LangCtx>({ lang: 'en', dir: 'ltr', toggle: () => {}, set: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  const set = useCallback((l: Lang) => setLang(l), []);
  const toggle = useCallback(() => setLang((p) => (p === 'en' ? 'ar' : 'en')), []);

  return <Ctx.Provider value={{ lang, dir, toggle, set }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
