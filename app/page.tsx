import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { EasterEgg } from '@/components/EasterEgg';
import { SeoProse } from '@/components/SeoProse';
import { Hero } from '@/components/sections/Hero';
import { Story } from '@/components/sections/Story';
import { Founders } from '@/components/sections/Founders';
import { Categories } from '@/components/sections/Categories';
import { Branches } from '@/components/sections/Branches';
import { Stats } from '@/components/sections/Stats';
import { Social } from '@/components/sections/Social';
import { Signature } from '@/components/sections/Signature';
import { Footer } from '@/components/sections/Footer';

// Homepage targets BRAND + DEAL-SEEKING clusters.
export const metadata: Metadata = {
  title: { absolute: 'Doha Center Qatar | Cheap Shopping 1–20 QAR | Shop More. Pay Less.' },
  description:
    "Doha Center is Qatar's home for cheap, everyday shopping — thousands of household items, kitchenware, toys & more from 1 QAR. Two stores: Doha & Al Khor.",
  keywords: [
    'Doha Center',
    'Doha Center Qatar',
    'Doha Center Al Khor',
    'دوحة سنتر',
    'cheap shopping Qatar',
    'discount store Qatar',
    'variety store Qatar',
    '1 riyal shop Qatar',
    '1 to 20 riyal shop Qatar',
    'budget shopping Doha',
    'bargain shop Qatar',
    'shop more pay less Qatar',
    'low price shopping Qatar',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Doha Center',
    locale: 'en_QA',
    alternateLocale: 'ar_QA',
    url: '/',
    title: 'Doha Center Qatar | Cheap Shopping 1–20 QAR | Shop More. Pay Less.',
    description:
      "Qatar's home for everyday value — household, kitchen, toys, electronics & fashion from 1 QAR. Stores in Doha & Al Khor.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doha Center Qatar | Cheap Shopping 1–20 QAR',
    description: "Qatar's home for everyday value — thousands of products from 1 QAR. Stores in Doha & Al Khor.",
  },
};

export default function Home() {
  return (
    <>
      <span id="top" />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Founders />
        <Categories />
        <Branches />
        <Stats />
        <Social />
        <Signature />
      </main>
      <Footer />
      <SeoProse />
      <EasterEgg />
    </>
  );
}
