import type { Metadata } from 'next';
import { BranchLanding } from '@/components/BranchLanding';
import { storeBySlug } from '@/lib/site';

const store = storeBySlug('doha')!;

export const metadata: Metadata = {
  title: { absolute: 'Doha Center Doha | Old Airport Road (Matar Qadeem) Discount Store' },
  description:
    'Doha Center on Old Airport Road (Matar Qadeem), Doha — a discount variety store with cheap household items, kitchenware, toys, electronics & fashion from 1 QAR.',
  keywords: [
    'Doha Center Doha',
    'Old Airport Road shops Doha',
    'Matar Qadeem shopping Qatar',
    'cheap shopping Qatar',
    'discount store Qatar',
    'variety store Qatar',
    'budget shopping Doha',
    'cheapest stores in Doha',
    'دوحة سنتر قطر',
    'تسوق رخيص الدوحة',
  ],
  alternates: { canonical: '/doha' },
  openGraph: {
    type: 'website',
    siteName: 'Doha Center',
    locale: 'en_QA',
    url: '/doha',
    title: 'Doha Center Doha | Old Airport Road (Matar Qadeem)',
    description:
      'Discount variety store on Old Airport Road, Doha — household, kitchen, toys, electronics & fashion from 1 QAR.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doha Center Doha | Old Airport Road (Matar Qadeem)',
    description: 'Discount variety store on Old Airport Road, Doha — everyday products from 1 QAR.',
  },
};

export default function DohaPage() {
  return (
    <BranchLanding
      store={store}
      intro="Our flagship Doha store on Old Airport Road (Matar Qadeem) is a destination for budget shopping in the heart of the city — thousands of household, kitchen, toy, electronics and fashion products, most priced between just 1 and 20 QAR. One of the cheapest variety stores in Doha for families, expats and residents."
    />
  );
}
