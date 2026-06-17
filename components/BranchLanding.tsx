import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/sections/Footer';
import { Reveal } from '@/components/Reveal';
import { CategoryIcon } from '@/components/CategoryIcon';
import { CATEGORIES } from '@/lib/content';
import { STORES_SEO, StoreSEO, fullAddress, hoursLine } from '@/lib/site';

/** Reusable, SEO-focused location landing page for a single branch. */
export function BranchLanding({ store, intro }: { store: StoreSEO; intro: string }) {
  const other = STORES_SEO.find((s) => s.id !== store.id);
  const tel = store.telephone.replace(/\s/g, '');

  return (
    <>
      <Nav />
      <main>
        {/* hero */}
        <section className="section bg-white pt-[calc(var(--nav-h)+24px)]">
          <div className="container grid items-start gap-10 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Reveal>
              <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-3">
                <Link href="/" className="hover:text-brand-deep">Doha Center</Link>
                <span className="mx-2">/</span>
                <span className="text-ink-2">{store.shortName}</span>
              </nav>
              <p className="eyebrow mb-4">{store.landmark}</p>
              <h1 className="display text-[clamp(2.4rem,6vw,4.5rem)]">{store.name}</h1>
              <p className="mt-5 max-w-xl text-lg text-ink-2">{intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Get directions →</a>
                <a href={`tel:${tel}`} className="btn btn-ghost">Call store</a>
              </div>
            </Reveal>

            {/* info card (NAP) */}
            <Reveal delay={80}>
              <div className="card p-7">
                <h2 className="text-xl">Store information</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-ink">Address</dt>
                    <dd className="mt-0.5">
                      <address className="not-italic text-ink-2">{fullAddress(store)}</address>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Opening hours</dt>
                    <dd className="mt-0.5 text-ink-2">{hoursLine(store)}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Phone</dt>
                    <dd className="mt-0.5"><a href={`tel:${tel}`} className="text-brand-deep hover:underline">{store.telephone}</a></dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Prices</dt>
                    <dd className="mt-0.5"><span className="pill pill-gold">Most items 1–20 QAR</span></dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* what you'll find */}
        <section className="section section-pad bg-soft">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow mb-4">What you&apos;ll find in {store.shortName}</p>
              <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">
                Everything for your home &amp; family, from 1 QAR
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((c, i) => (
                <Reveal key={c.id} delay={(i % 3) * 60}>
                  <div className="card flex h-full items-start gap-4 p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep">
                      <CategoryIcon id={c.id} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-lg">{c.name.en}</h3>
                      <p className="mt-1 text-sm text-ink-2">{c.desc.en}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* other store */}
        {other && (
          <section className="section section-pad bg-white">
            <div className="container">
              <Reveal>
                <Link href={`/${other.slug}`} className="card card-hover flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
                  <div>
                    <p className="eyebrow mb-2">Our other store</p>
                    <h2 className="text-2xl">{other.name}</h2>
                    <p className="mt-1 text-ink-2">{fullAddress(other)} · {hoursLine(other)}</p>
                  </div>
                  <span className="btn btn-ghost">Visit {other.shortName} →</span>
                </Link>
              </Reveal>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
