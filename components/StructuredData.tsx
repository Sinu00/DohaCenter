import { SITE, STORES_SEO, fullAddress } from '@/lib/site';

/**
 * Server-rendered JSON-LD (in static HTML, so crawlers + Rich Results Test see it).
 * Organization + WebSite (+SearchAction) + a Store node (LocalBusiness) per branch.
 *
 * `branchId` — when set (on a branch landing page), only that store's node is
 * emitted (more focused). When omitted (homepage), all nodes are emitted.
 */
export function StructuredData({ branchId }: { branchId?: string } = {}) {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    slogan: SITE.tagline,
    description: SITE.description,
    logo: `${SITE.url}/logo-full.png`,
    image: `${SITE.url}/logo-full.png`,
    email: SITE.email,
    telephone: SITE.telephone,
    sameAs: SITE.sameAs,
    areaServed: { '@type': 'Country', name: 'Qatar' },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.telephone,
      contactType: 'customer service',
      areaServed: 'QA',
      availableLanguage: ['en', 'ar'],
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: ['en', 'ar'],
    publisher: { '@id': `${SITE.url}/#organization` },
    // NOTE: Google retired the sitelinks search box (2024) and there is no
    // on-site search backend yet. Kept per spec; wire to a real /search route
    // if one is added. TODO.
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };

  const storeNode = (s: (typeof STORES_SEO)[number]) => ({
    '@type': 'Store',
    '@id': `${SITE.url}/${s.slug}#store`,
    name: s.name,
    image: `${SITE.url}${s.image}`,
    url: `${SITE.url}/${s.slug}`,
    telephone: s.telephone,
    email: SITE.email,
    parentOrganization: { '@id': `${SITE.url}/#organization` },
    priceRange: 'QAR 1–20',
    currenciesAccepted: 'QAR',
    paymentAccepted: 'Cash, Credit Card, Debit Card',
    description: `${s.name} — affordable household items, kitchenware, toys, electronics and fashion from just 1 QAR. ${fullAddress(s)}.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.streetAddress,
      addressLocality: s.addressLocality,
      addressRegion: s.addressRegion,
      addressCountry: s.addressCountry,
    },
    geo: { '@type': 'GeoCoordinates', latitude: s.geo.lat, longitude: s.geo.lng },
    hasMap: s.mapsUrl,
    areaServed: { '@type': 'AdministrativeArea', name: `${s.addressLocality}, Qatar` },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: s.opens,
      closes: s.closes,
    },
  });

  const stores = (branchId ? STORES_SEO.filter((s) => s.id === branchId) : STORES_SEO).map(storeNode);

  const graph = branchId
    ? { '@context': 'https://schema.org', '@graph': stores }
    : { '@context': 'https://schema.org', '@graph': [org, website, ...stores] };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
