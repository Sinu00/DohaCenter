'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/components/providers/LangProvider';
import { useInView } from '@/lib/useInView';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { STATS, UI, t } from '@/lib/content';

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 }, true);
  const [n, setN] = useState(reduced ? value : 0);
  useEffect(() => {
    if (!inView || reduced) {
      setN(value);
      return;
    }
    let raf = 0;
    const dur = 1600;
    let startTs = 0;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const p = Math.min(1, (ts - startTs) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);
  return <span ref={ref}>{prefix}{n.toLocaleString('en-US')}{suffix}</span>;
}

export function Stats() {
  const { lang } = useLang();
  return (
    <section id="stats" className="section section-pad bg-white">
      <div className="container">
        <p className="eyebrow mb-10">{t(UI.statsTitle, lang)}</p>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.id} className="bg-white p-8 text-center sm:text-left">
              <div className="display text-[clamp(2.5rem,5vw,3.75rem)] text-brand">
                <Counter value={s.value} prefix={'prefix' in s ? (s.prefix as string) : ''} suffix={s.suffix} />
              </div>
              <p className="mt-1 text-sm font-medium text-ink-2">{t(s.label, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
