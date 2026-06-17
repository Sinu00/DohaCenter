'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';

function Bag({ color }: { color: string }) {
  return (
    <svg width="44" height="48" viewBox="0 0 44 48" fill="none">
      <path d="M8 14h28l-3 30H11L8 14Z" fill={color} />
      <path d="M15 16v-3a7 7 0 0 1 14 0v3" stroke="#0A0A14" strokeWidth="3" fill="none" />
      <text x="22" y="36" textAnchor="middle" fontFamily="var(--font-display),Impact" fontSize="14" fill="#0A0A14">
        QAR
      </text>
    </svg>
  );
}

export function EasterEgg() {
  const reduced = useReducedMotion();
  const layerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const cooldown = useRef(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((k === 'd' || e.key === 'د') && !cooldown.current) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        trigger();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const trigger = () => {
    cooldown.current = true;
    setActive(true);
    setTimeout(() => {
      setActive(false);
      cooldown.current = false;
    }, 3200);

    if (reduced) return;
    requestAnimationFrame(() => {
      const bags = layerRef.current?.querySelectorAll('.bag-drop');
      if (!bags) return;
      gsap.fromTo(
        bags,
        { y: -120, opacity: 1, rotation: () => gsap.utils.random(-40, 40) },
        {
          y: () => window.innerHeight + 160,
          rotation: () => gsap.utils.random(-220, 220),
          duration: () => gsap.utils.random(2, 3),
          ease: 'power1.in',
          stagger: { each: 0.03, from: 'random' },
        }
      );
    });
  };

  const colors = ['#1E9CD7', '#F5C518', '#0E73AC'];

  return (
    <>
      {active && (
        <div ref={layerRef} className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
          {Array.from({ length: 50 }).map((_, i) => (
            <span
              key={i}
              className="bag-drop absolute will-change-transform"
              style={{ left: `${Math.random() * 100}%`, top: 0 }}
            >
              <Bag color={colors[i % colors.length]} />
            </span>
          ))}
        </div>
      )}
    </>
  );
}
