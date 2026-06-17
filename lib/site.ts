/* ============================================================================
   SITE / SEO CONFIG — edit domain + business details here.
   Used by metadata, robots, sitemap, JSON-LD, branch pages, footer.
   ⚠️ TODO before launch: replace SITE.url, telephone numbers, exact street
   addresses, and verify geo-coordinates with the real values.
   ============================================================================ */

export const SITE = {
  // ⚠️ Replace with the real production domain before launch.
  url: 'https://dohacenter.qa',
  name: 'Doha Center',
  legalName: 'Doha Center',
  tagline: 'Shop More. Pay Less.',
  description:
    "Qatar's home for everyday value. Thousands of quality products for your home, family and everyday life — starting from just 1 QAR. Two stores in Doha and Al Khor.",
  locale: 'en_QA',
  email: 'info@dohacenter.qa',
  telephone: '+974 4000 0000', // ⚠️ TODO: real main line
  sameAs: [
    'https://www.instagram.com/dohacenter',
    'https://www.tiktok.com/@dohacenter',
    'https://www.snapchat.com/add/dohacenter',
    'https://www.facebook.com/dohacenter',
  ],
};

export interface StoreSEO {
  id: string;
  slug: string;
  name: string; // includes the location keyword
  shortName: string;
  streetAddress: string;
  landmark: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  telephone: string;
  geo: { lat: number; lng: number };
  opens: string;
  closes: string;
  mapsUrl: string;
  image: string;
}

/** Per-store data. Coordinates/phones/addresses are placeholders — verify. */
export const STORES_SEO: StoreSEO[] = [
  {
    id: 'doha',
    slug: 'doha',
    name: 'Doha Center Doha',
    shortName: 'Doha',
    streetAddress: 'Old Airport Road (Matar Qadeem)',
    landmark: 'Old Airport Road · Matar Qadeem',
    addressLocality: 'Doha',
    addressRegion: 'Ad Dawhah',
    postalCode: '',
    addressCountry: 'QA',
    telephone: '+974 4000 0001', // ⚠️ TODO
    geo: { lat: 25.2625, lng: 51.5333 }, // ⚠️ approx — verify
    opens: '09:00',
    closes: '01:00',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Doha+Center+Old+Airport+Road+Doha+Qatar',
    image: '/logo-full.png',
  },
  {
    id: 'al-khor',
    slug: 'al-khor',
    name: 'Doha Center Al Khor',
    shortName: 'Al Khor',
    streetAddress: 'Al Khor City',
    landmark: 'Al Khor City · near Al Bayt Stadium',
    addressLocality: 'Al Khor',
    addressRegion: 'Al Khor',
    postalCode: '',
    addressCountry: 'QA',
    telephone: '+974 4000 0002', // ⚠️ TODO
    geo: { lat: 25.684, lng: 51.498 }, // ⚠️ approx — verify
    opens: '08:00',
    closes: '00:00',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Doha+Center+Al+Khor+Qatar',
    image: '/logo-full.png',
  },
];

export function storeBySlug(slug: string) {
  return STORES_SEO.find((s) => s.slug === slug);
}

/** Human-readable opening hours line, e.g. "Open daily · 9 AM – 1 AM". */
export function hoursLine(s: StoreSEO) {
  const fmt = (t: string) => {
    const [h] = t.split(':').map(Number);
    if (h === 0) return '12 AM';
    if (h === 12) return '12 PM';
    return h < 12 ? `${h} AM` : `${h - 12} PM`;
  };
  return `Open daily · ${fmt(s.opens)} – ${fmt(s.closes)}`;
}

export function fullAddress(s: StoreSEO) {
  return `${s.streetAddress}, ${s.addressLocality}, Qatar`;
}
