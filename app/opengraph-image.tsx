import { ImageResponse } from 'next/og';
import fs from 'node:fs';
import path from 'node:path';

export const runtime = 'nodejs';
export const alt = 'Doha Center — Shop More. Pay Less.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Branded 1200×630 share card (Open Graph + Twitter).
export default async function Image() {
  const logo = fs.readFileSync(path.join(process.cwd(), 'public/logo-full.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#ffffff',
          backgroundImage:
            'radial-gradient(circle at 78% 30%, rgba(30,156,215,0.14), transparent 45%), radial-gradient(circle at 12% 85%, rgba(245,197,24,0.14), transparent 40%)',
        }}
      >
        {/* left blue rail */}
        <div style={{ display: 'flex', width: 14, background: '#1E9CD7' }} />

        {/* text column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, padding: '0 70px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
            <div style={{ display: 'flex', width: 36, height: 4, borderRadius: 4, background: '#F5C518' }} />
            <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#0E73AC' }}>
              QATAR&apos;S HOME FOR EVERYDAY VALUE
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 800, color: '#14233A', lineHeight: 1 }}>Shop More.</div>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 800, color: '#1E9CD7', lineHeight: 1 }}>Pay Less.</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 40 }}>
            {['1 QAR', '5 QAR', '10 QAR'].map((p, i) => (
              <div
                key={p}
                style={{
                  display: 'flex',
                  padding: '10px 22px',
                  borderRadius: 999,
                  fontSize: 26,
                  fontWeight: 700,
                  background: i === 0 ? '#F5C518' : '#EAF6FC',
                  color: i === 0 ? '#1a1500' : '#0E73AC',
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* logo column */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 420 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={320} height={304} alt="Doha Center" />
        </div>
      </div>
    ),
    { ...size }
  );
}
