'use client';

import { ElementType, ReactNode } from 'react';
import { useInView } from '@/lib/useInView';

/**
 * Tasteful scroll-triggered fade-up. Wraps children and adds `.reveal.in`
 * when it enters the viewport. Honors prefers-reduced-motion via globals.css.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.18, rootMargin: '0px 0px -8% 0px' }, true);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
