import type { Metadata } from 'next';
import { BranchLanding } from '@/components/BranchLanding';
import { storeBySlug } from '@/lib/site';

const store = storeBySlug('al-khor')!;

export const metadata: Metadata = {
  title: { absolute: 'Doha Center Al Khor | Discount & Cheap Shopping in Al Khor, Qatar' },
  description:
    'Doha Center Al Khor — a discount variety store in Al Khor City, Qatar. Cheap household items, kitchenware, toys, electronics & fashion from 1 QAR. Open daily.',
  keywords: [
    'Doha Center Al Khor',
    'shops in Al Khor Qatar',
    'shopping Al Khor',
    'stores near Al Khor Qatar',
    'discount store Al Khor',
    'cheap shopping Al Khor Qatar',
    'variety store Al Khor',
    'shopping near Al Bayt stadium',
    'دوحة سنتر الخور',
    'محلات الخور قطر',
  ],
  alternates: { canonical: '/al-khor' },
  openGraph: {
    type: 'website',
    siteName: 'Doha Center',
    locale: 'en_QA',
    url: '/al-khor',
    title: 'Doha Center Al Khor | Cheap Shopping in Al Khor, Qatar',
    description:
      'Discount variety store in Al Khor City — household, kitchen, toys, electronics & fashion from 1 QAR. Open daily.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doha Center Al Khor | Cheap Shopping in Al Khor',
    description: 'Discount variety store in Al Khor City — everyday products from 1 QAR.',
  },
};

export default function AlKhorPage() {
  return (
    <BranchLanding
      store={store}
      intro="Our Al Khor City store brings the Doha Center promise closer to north Qatar — thousands of affordable household, kitchen, toy, electronics and fashion products, most priced between just 1 and 20 QAR. A favourite discount and variety store for families and residents near Al Bayt Stadium."
    />
  );
}
