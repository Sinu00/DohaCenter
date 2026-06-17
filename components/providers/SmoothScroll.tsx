'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';
import { registerGsap, gsap, ScrollTrigger } from '@/lib/gsap';

/**
 * Lenis smooth scroll synced to GSAP ScrollTrigger.
 * Disabled entirely under prefers-reduced-motion (native scroll instead).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    registerGsap();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Allow [data-scroll-to] anchors to drive Lenis
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-scroll-to]') as HTMLElement | null;
      if (!target) return;
      const id = target.getAttribute('data-scroll-to');
      if (!id) return;
      const dest = document.getElementById(id);
      if (dest) {
        e.preventDefault();
        lenis.scrollTo(dest, { offset: -10, duration: 1.4 });
      }
    };
    document.addEventListener('click', onClick);

    // expose for nav
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return <>{children}</>;
}
