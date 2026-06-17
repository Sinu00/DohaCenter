import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cairo } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/components/providers/LangProvider';
import { SmoothScroll } from '@/components/providers/SmoothScroll';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const arabic = Cairo({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Doha Center — Shop More. Pay Less.',
  description:
    "Qatar's home for everyday value. Thousands of products from 1 QAR across Doha and Al Khor. Shop More. Pay Less.",
  keywords: ['Doha Center', 'Qatar', 'discount store', 'Shop More Pay Less', 'Al Khor', 'Doha'],
  openGraph: {
    title: 'Doha Center — Shop More. Pay Less.',
    description: "Qatar's home for everyday value.",
    type: 'website',
  },
  metadataBase: new URL('https://dohacenter.example'),
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${jakarta.variable} ${arabic.variable}`}>
      <body>
        <LangProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LangProvider>
      </body>
    </html>
  );
}
