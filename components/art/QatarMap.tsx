'use client';

import { ReactNode } from 'react';

/**
 * Stylized Qatar peninsula outline (not survey-accurate), light premium style.
 * viewBox 0 0 400 540. Branch coords in content.ts use normalized 0..1.
 */
export const QATAR_PATH =
  'M196 24 C214 22 226 36 230 58 C236 92 252 110 276 128 C300 146 322 168 330 202 ' +
  'C338 236 330 272 312 318 C300 350 296 386 286 420 C276 452 256 486 220 504 ' +
  'C190 519 156 514 134 492 C110 468 104 432 110 396 C116 360 108 326 92 296 ' +
  'C74 262 66 224 80 186 C92 152 120 138 142 116 C162 96 168 64 176 44 C181 31 186 25 196 24 Z';

export function QatarMap({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 400 540" className={className} role="img" aria-label="Map of Qatar">
      <defs>
        <linearGradient id="qfill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eaf4fb" />
          <stop offset="1" stopColor="#dcebf7" />
        </linearGradient>
      </defs>
      <path
        d={QATAR_PATH}
        fill="url(#qfill)"
        stroke="#1e9cd7"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
    </svg>
  );
}
