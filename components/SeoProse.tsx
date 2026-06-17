/**
 * Minimal, muted — but fully visible and crawlable — context paragraph at the
 * very bottom of the homepage. Natural prose (not a keyword list) covering the
 * location + expat + product clusters in English and a short Arabic line.
 * Server component, so it's always present in static HTML regardless of the
 * client language toggle.
 */
export function SeoProse() {
  return (
    <aside aria-label="About Doha Center" className="border-t border-line bg-bg-soft">
      <div className="container py-8">
        <p className="max-w-4xl text-xs leading-relaxed text-ink-3">
          Doha Center is one of Qatar&apos;s most-loved discount stores, with branches in{' '}
          <a href="/al-khor" className="underline-offset-2 hover:underline">Al Khor City</a> and on{' '}
          <a href="/doha" className="underline-offset-2 hover:underline">Old Airport Road (Matar Qadeem) in Doha</a>.
          Families, expats and residents across Qatar shop here for affordable household items, kitchenware,
          cleaning supplies, toys, electronics, home decor, stationery and fashion accessories — with most
          products priced between just 1 and 20 QAR. Whether you&apos;re setting up a new home in Qatar,
          hunting for budget back-to-school, Ramadan or Eid supplies, or simply want cheap everyday essentials
          at a variety store near you, Doha Center helps you shop more and pay less.
        </p>
        <p dir="rtl" lang="ar" className="mt-3 max-w-4xl text-xs leading-relaxed text-ink-3">
          دوحة سنتر من أشهر محلات التسوّق الرخيص في قطر، بفروع في الخور والدوحة (مطار قديم). تجد فيه العائلات
          والمقيمون كل ما يحتاجونه من مستلزمات المنزل والمطبخ والألعاب والإلكترونيات والأزياء بأسعار تبدأ من ١ ريال —
          تسوّق أكثر وادفع أقل.
        </p>
      </div>
    </aside>
  );
}
