# Doha Center — Shop More. Pay Less.

A bright, premium single-page site for **Doha Center**, Qatar's home for everyday value.
Clean, light, and trustworthy — built to feel like a real flagship retail brand.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (layout) + custom CSS design system
- **Lenis** smooth scroll, light **GSAP/ScrollTrigger** (smooth-scroll sync + the easter egg)
- **Plus Jakarta Sans** (display + body) · **Cairo** (Arabic)
- No 3D/particle libraries — motion is tasteful: scroll fade-ups, count-ups, gentle floats

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (~131 kB first-load JS)
```

## Sections (in order)

1. **Hero** — “Shop More. Pay Less.”, lead, CTAs, trust stats, soft floating price chips
2. **Story** — milestone timeline (2016 → today)
3. **Founders** — “Built by a family, for families” + portrait
4. **Categories** — 6 departments, custom duotone SVG icons, “from X QAR”
5. **Stores** — light Qatar map with pins + store cards (size, hours, directions)
6. **Stats** — animated count-ups (products, stores, customers, from 1 QAR)
7. **Reviews** — customer testimonials + subtle brand marquee
8. **Visit** (signature) — one bold brand-blue CTA band with price tags
9. **Footer** — logo, store links, hours, contact, social
- **Easter egg** — press **D** (or **د**) → shopping bags rain
- **Nav** — frosted-on-scroll, gold active-underline, EN | عربي toggle (flips `dir`), mobile menu

## Brand & design system

Colors are drawn from the real logo (`public/logo-full.png`):

- Sky blue `#1E9CD7` (primary), deep blue `#0E73AC` (text/hover)
- Golden yellow `#F5C518` (accent / highlights)
- Ink `#14233A`, body `#475569`, on white / soft `#F5F9FC`

Tokens live in [`app/globals.css`](app/globals.css) and [`tailwind.config.ts`](tailwind.config.ts).
Reusable UI classes: `.btn`, `.card`, `.pill`, `.eyebrow`, `.container`, `.reveal`.

## Where to edit

- **All content** (branches, founder, stats, copy, EN/AR, testimonials): [`lib/content.ts`](lib/content.ts) — single source of truth.
- **Logo**: [`components/Logo.tsx`](components/Logo.tsx) (uses `public/logo-full.png`; `public/logo-source.pdf` is the vector original).
- **Category icons**: [`components/CategoryIcon.tsx`](components/CategoryIcon.tsx).
- **Map outline**: [`components/art/QatarMap.tsx`](components/art/QatarMap.tsx).

### Adding real photography
Swap the placeholder portrait in `Founders.tsx`, and you can add product/store photos in the
Categories cards or a media strip in `Reviews`. Drop files into `public/` and use `next/image`.

## Accessibility & performance

- Full `prefers-reduced-motion` support (fade-ups, floats, marquees disabled).
- Semantic HTML (`main/section/nav/footer/h1–h3`), RTL-ready via the language toggle.
- `next/image` for the logo; first-load JS ≈ 131 kB.
