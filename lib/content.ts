/* ============================================================================
   DOHA CENTER — SINGLE SOURCE OF CONTENT
   Edit everything here: copy, branches, founder, stats. EN + AR provided.
   Values are realistic placeholders until you replace them with real data.
   ============================================================================ */

export type Lang = 'en' | 'ar';

export interface Branch {
  id: string;
  name: { en: string; ar: string };
  area: { en: string; ar: string };
  size: { en: string; ar: string };
  hours: { en: string; ar: string };
  map: { x: number; y: number }; // normalized 0..1 on the SVG Qatar map
  mapsUrl: string;
}

export const BRAND = {
  blue: '#1E9CD7',
  gold: '#F5C518',
  taglineEn: 'Shop More. Pay Less.',
  taglineAr: 'تسوّق أكثر. ادفع أقل.',
};

export const BRANCHES: Branch[] = [
  {
    id: 'al-khor',
    name: { en: 'Doha Center — Al Khor', ar: 'دوحة سنتر — الخور' },
    area: { en: 'Al Khor City', ar: 'مدينة الخور' },
    size: { en: '4,200 m² retail floor', ar: '٤٬٢٠٠ م² مساحة بيع' },
    hours: { en: 'Open daily · 8 AM – 12 AM', ar: 'يومياً · ٨ ص – ١٢ م' },
    map: { x: 0.62, y: 0.28 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Khor+Qatar',
  },
  {
    id: 'doha',
    name: { en: 'Doha Center — Doha', ar: 'دوحة سنتر — الدوحة' },
    area: { en: 'Doha · Main Store', ar: 'الدوحة · الفرع الرئيسي' },
    size: { en: '6,800 m² flagship', ar: '٦٬٨٠٠ م² المتجر الرئيسي' },
    hours: { en: 'Open daily · 9 AM – 1 AM', ar: 'يومياً · ٩ ص – ١ ص' },
    map: { x: 0.55, y: 0.6 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Doha+Qatar',
  },
];

export const STATS = [
  { id: 'products', value: 10000, suffix: '+', label: { en: 'Products in store', ar: 'منتج في المتجر' } },
  { id: 'branches', value: 2, suffix: '', label: { en: 'Stores across Qatar', ar: 'فرعان في قطر' } },
  { id: 'customers', value: 250000, suffix: '+', label: { en: 'Happy customers', ar: 'عميل سعيد' } },
  { id: 'from', value: 1, prefix: '', suffix: ' QAR', label: { en: 'Prices starting from', ar: 'أسعار تبدأ من' } },
];

export const FOUNDER = {
  name: { en: 'The Founding Family', ar: 'العائلة المؤسِّسة' },
  title: { en: 'Founders · Doha Center', ar: 'مؤسِّسو دوحة سنتر' },
  year: 'Established 2016',
  quote: {
    en: 'We opened one small store with one belief — that every family in Qatar deserves to shop more and pay less.',
    ar: 'افتتحنا متجراً صغيراً واحداً بإيمانٍ واحد — أن كل عائلة في قطر تستحق أن تتسوّق أكثر وتدفع أقل.',
  },
};

/** id doubles as the icon key (see components/CategoryIcon.tsx). desc weaves
 *  product-category keywords in naturally. */
export const CATEGORIES = [
  { id: 'home', name: { en: 'Home Essentials', ar: 'مستلزمات المنزل' }, from: '1 QAR', desc: { en: 'Cheap household items, home decor & cleaning supplies', ar: 'مستلزمات منزلية رخيصة وديكورات ومواد تنظيف' } },
  { id: 'electronics', name: { en: 'Electronics', ar: 'إلكترونيات' }, from: '5 QAR', desc: { en: 'Affordable electronics & everyday gadgets', ar: 'إلكترونيات وأجهزة يومية بأسعار مناسبة' } },
  { id: 'kitchen', name: { en: 'Kitchen & Dining', ar: 'المطبخ' }, from: '2 QAR', desc: { en: 'Affordable kitchenware & cheap kitchen utensils', ar: 'أدوات مطبخ وأواني بأسعار مناسبة' } },
  { id: 'toys', name: { en: 'Toys & Kids', ar: 'ألعاب وأطفال' }, from: '3 QAR', desc: { en: 'Cheap toys & kids items the whole family loves', ar: 'ألعاب ومستلزمات أطفال رخيصة' } },
  { id: 'fashion', name: { en: 'Fashion', ar: 'أزياء' }, from: '10 QAR', desc: { en: 'Affordable fashion & accessories', ar: 'أزياء وإكسسوارات بأسعار مناسبة' } },
  { id: 'seasonal', name: { en: 'Seasonal Deals', ar: 'عروض الموسم' }, from: '1 QAR', desc: { en: 'Ramadan, Eid & back-to-school supplies, party items', ar: 'مستلزمات رمضان والعيد والعودة للمدارس والحفلات' } },
];

export const PRICES = ['1 QAR', '2 QAR', '3 QAR', '5 QAR', '10 QAR', '20 QAR'];

export const NAV_LINKS = [
  { id: 'story', en: 'Story', ar: 'القصة' },
  { id: 'branches', en: 'Stores', ar: 'الفروع' },
  { id: 'categories', en: 'Shop', ar: 'تسوّق' },
  { id: 'social', en: 'Reviews', ar: 'آراء' },
];

/** Milestones for the Story timeline (Section 3) */
export const STORY = [
  { year: '2016', en: { t: 'It started with one store', d: 'A single shop in Qatar, built on a simple promise: everyday products at honest, unbeatable prices.' }, ar: { t: 'بدأ كل شيء بمتجر واحد', d: 'متجر واحد في قطر، بُني على وعد بسيط: منتجات يومية بأسعار صادقة لا تُضاهى.' } },
  { year: '2018', en: { t: 'Thousands of families', d: 'Word spread fast. Families across the country made Doha Center their weekly destination for value.' }, ar: { t: 'آلاف العائلات', d: 'انتشر الخبر بسرعة. جعلت العائلات في كل أنحاء البلاد دوحة سنتر وجهتها الأسبوعية.' } },
  { year: '2020', en: { t: 'Growing across Qatar', d: 'We opened our Al Khor store, bringing more savings closer to more communities.' }, ar: { t: 'ننمو في كل أنحاء قطر', d: 'افتتحنا فرع الخور، لنقرّب المزيد من التوفير إلى المزيد من المجتمعات.' } },
  { year: 'Today', en: { t: "Qatar's home for value", d: 'Two stores, thousands of products, and one mission that never changed — shop more, pay less.' }, ar: { t: 'وجهة قطر للقيمة', d: 'متجران، آلاف المنتجات، ورسالة واحدة لم تتغيّر — تسوّق أكثر، وادفع أقل.' } },
];

export const UI = {
  heroEyebrow: { en: "Qatar's home for everyday value", ar: 'وجهة قطر للقيمة اليومية' },
  heroLead: { en: 'Thousands of quality products for your home, family and everyday life — starting from just 1 QAR.', ar: 'آلاف المنتجات عالية الجودة لمنزلك وعائلتك وحياتك اليومية — تبدأ من ١ ريال فقط.' },
  findStore: { en: 'Find your store', ar: 'جد أقرب فرع' },
  exploreDeals: { en: 'Explore the range', ar: 'استكشف المنتجات' },
  getDirections: { en: 'Get directions', ar: 'احصل على الاتجاهات' },
  scroll: { en: 'Scroll to explore', ar: 'مرّر للاستكشاف' },

  storyTitle: { en: 'Our story', ar: 'قصتنا' },
  storyLead: { en: 'From a single shop to a Qatar favourite.', ar: 'من متجر واحد إلى المفضّل في قطر.' },

  foundersTitle: { en: 'Built by a family, for families', ar: 'بُني بعائلة، من أجل العائلات' },

  branchesTitle: { en: 'Visit us across Qatar', ar: 'زورونا في كل أنحاء قطر' },
  branchesLead: { en: 'Two stores, open late, every day of the week.', ar: 'متجران، يفتحان حتى وقت متأخر، كل أيام الأسبوع.' },

  categoriesTitle: { en: 'Everything you need, from 1 QAR', ar: 'كل ما تحتاجه، من ١ ريال' },
  categoriesLead: { en: 'Six departments packed with everyday value.', ar: 'ستة أقسام مليئة بالقيمة اليومية.' },

  statsTitle: { en: 'The value, in numbers', ar: 'القيمة، بالأرقام' },

  socialTitle: { en: 'Why Qatar loves Doha Center', ar: 'لماذا تحب قطر دوحة سنتر' },
  socialLead: { en: 'Real shoppers. Real savings. Every single day.', ar: 'متسوّقون حقيقيون. توفير حقيقي. كل يوم.' },

  ctaTitle: { en: 'Your next great find is waiting inside', ar: 'اكتشافك القادم المميّز بانتظارك في الداخل' },
  ctaLead: { en: 'Come see how much more your money can do at Doha Center.', ar: 'تعال وشاهد كم يمكن لأموالك أن تفعل المزيد في دوحة سنتر.' },
  visitCta: { en: 'Visit Doha Center today', ar: 'زر دوحة سنتر اليوم' },

  footerLinks: {
    branches: { en: 'Stores', ar: 'الفروع' },
    hours: { en: 'Opening hours', ar: 'ساعات العمل' },
    contact: { en: 'Contact', ar: 'اتصل بنا' },
  },
  rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
  easterTooltip: { en: 'Psst — try pressing D', ar: 'جرّب الضغط على D' },
};

export const TESTIMONIALS = [
  { id: 1, en: 'I do my whole weekly shop here and still have money left over. The prices are unreal.', ar: 'أتسوّق احتياجاتي الأسبوعية بالكامل هنا ويبقى معي مال. الأسعار لا تُصدّق.', name: 'Aisha M.', city: { en: 'Doha', ar: 'الدوحة' } },
  { id: 2, en: 'From kitchenware to kids’ toys — everything in one place, all at honest prices.', ar: 'من أدوات المطبخ إلى ألعاب الأطفال — كل شيء في مكان واحد وبأسعار صادقة.', name: 'Rashid K.', city: { en: 'Al Khor', ar: 'الخور' } },
  { id: 3, en: 'The Al Khor store is huge and so easy to shop. My family’s favourite weekend trip.', ar: 'فرع الخور كبير وسهل التسوّق. رحلة نهاية الأسبوع المفضّلة لعائلتي.', name: 'Mariam A.', city: { en: 'Al Khor', ar: 'الخور' } },
];

export function t<T extends { en: string; ar: string }>(obj: T, lang: Lang): string {
  return obj[lang];
}
