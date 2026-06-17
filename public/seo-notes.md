# Doha Center — SEO Reference & Off-Codebase Checklist

> Working reference for the Doha Center SEO program. The website code already covers
> on-page SEO (metadata, JSON-LD, sitemap, robots, branch landing pages, semantic HTML).
> This file covers the things that must be done **outside the codebase**.
>
> ⚠️ This file lives in `/public`, so it is publicly reachable at `https://dohacenter.qa/seo-notes.md`.
> It is not linked anywhere or in the sitemap, so it won't be indexed — but move it out of `/public`
> if you'd rather it not be web-accessible at all.

---

## 1. Google Business Profile (GBP / "Google Maps") — fields per branch

Create and verify **one profile per branch**. Keep Name, Address, Phone (NAP) **identical**
to the website footer and JSON-LD.

### Doha Center — Doha (Main Store)
- **Business name:** Doha Center — Doha
- **Primary category:** Variety Store
- **Additional categories:** Discount Store, Bargain Store, Department Store, Home Goods Store, Toy Store
- **Address:** Old Airport Road (Matar Qadeem), Doha, Qatar  ⚠️ *confirm exact street/building*
- **Service area:** Doha and surrounding areas
- **Phone:** ⚠️ *add real local number*
- **Website:** https://dohacenter.qa/doha
- **Hours:** Mon–Sun, 9:00 AM – 1:00 AM  ⚠️ *confirm*
- **Attributes:** In-store shopping, Wheelchair-accessible entrance, Cash/Card accepted, Family-friendly
- **Services / products:** Household items, Kitchenware, Cleaning supplies, Toys, Electronics, Home decor, Stationery, Fashion accessories, Seasonal & party supplies
- **Opening date:** 2016

### Doha Center — Al Khor
- **Business name:** Doha Center — Al Khor
- **Primary category:** Variety Store
- **Additional categories:** Discount Store, Bargain Store, Department Store, Toy Store, Home Goods Store
- **Address:** Al Khor City, Qatar (near Al Bayt Stadium)  ⚠️ *confirm exact street/building*
- **Service area:** Al Khor and north Qatar
- **Phone:** ⚠️ *add real local number*
- **Website:** https://dohacenter.qa/al-khor
- **Hours:** Mon–Sun, 8:00 AM – 12:00 AM  ⚠️ *confirm*
- **Attributes:** In-store shopping, Wheelchair-accessible entrance, Cash/Card accepted, Family-friendly
- **Services / products:** same as above

**For both profiles:** add a logo, exterior/interior photos, product photos, and post weekly
"Offers"/"What's new" updates. Enable messaging. Respond to every review.

---

## 2. Business description (under 750 characters)

Paste into the GBP "From the business" description and any directory listings:

> Doha Center is one of Qatar's favourite discount stores — your home for cheap, everyday shopping
> under the motto Shop More. Pay Less. With branches in Al Khor City and on Old Airport Road
> (Matar Qadeem) in Doha, we stock thousands of affordable household items, kitchenware, cleaning
> supplies, toys, electronics, home decor, stationery and fashion accessories, with most products
> priced between just 1 and 20 QAR. Families, expats and residents across Qatar shop with us for
> budget-friendly essentials, back-to-school, Ramadan and Eid supplies, and great-value gifts.
> Open daily until late — visit Doha Center and see how much more your money can do.

*(~700 characters. Targets: cheap shopping Qatar, discount store, variety store, 1–20 QAR, Al Khor,
Old Airport Road / Matar Qadeem, families/expats/residents, Ramadan/Eid/back-to-school.)*

---

## 3. Off-codebase checklist

### Search engines
- [ ] **Google Search Console** — add & verify the domain property (DNS TXT record).
- [ ] **Submit sitemap** in GSC: `https://dohacenter.qa/sitemap.xml`.
- [ ] Request indexing for `/`, `/doha`, `/al-khor`.
- [ ] **Bing Webmaster Tools** — add site + submit sitemap (import from GSC).
- [ ] Validate structured data: https://search.google.com/test/rich-results (test `/`, `/doha`, `/al-khor`).
- [ ] PageSpeed Insights check (mobile + desktop) for all three URLs; confirm Core Web Vitals pass.

### Google Business Profile
- [ ] Create both branch profiles (see §1).
- [ ] **Verify** each (video/postcard/phone — Google's available method).
- [ ] Ensure NAP matches the website footer + JSON-LD **exactly**.
- [ ] Add photos, hours, attributes, products, and the §2 description.
- [ ] Seed and respond to customer reviews (ask happy in-store customers).

### Local citations / directories (NAP must match everywhere)
- [ ] **Qatar Living** — business listing + classifieds (https://www.qatarliving.com)
- [ ] **ILoveQatar.net** — business directory listing (https://www.iloveqatar.net)
- [ ] **Marhaba Qatar** directory (https://www.marhaba.qa)
- [ ] **Qatar Yellow Pages** (https://www.qataryellowpages.com)
- [ ] Apple Maps (Apple Business Connect) + Bing Places
- [ ] Facebook & Instagram business pages (link to site, consistent NAP)

### Backlinks / PR (target Qatar-relevant, high-authority sites)
- [ ] Qatar Living article/forum mentions ("cheapest shops in Qatar", "Daiso alternatives")
- [ ] ILoveQatar.net feature or "budget shopping in Qatar" roundup
- [ ] Local expat/community Facebook groups & WhatsApp community shares
- [ ] Qatar mom/expat blogs (setting-up-home, budget-living guides)
- [ ] Local news (e.g. The Peninsula, Gulf Times) for store openings / National Day / Ramadan offers

### Content opportunities (future on-site pages worth building)
- [ ] Category landing pages (cheap household items, kitchenware, toys, electronics, fashion, seasonal).
- [ ] "Daiso alternative in Qatar" / competitor-comparison article (Daiso, Dollarq, HEMA, On Mart, Day to Day).
- [ ] Expat guide: "Setting up your home in Qatar on a budget".
- [ ] Arabic version of the site at `/ar` (then enable `hreflang` — see TODO in `app/layout.tsx`).

---

*Code-side SEO already implemented: titles/descriptions/keywords/OG/Twitter, canonical URLs,
Organization + WebSite + per-branch LocalBusiness JSON-LD, sitemap.xml, robots.txt, /doha and
/al-khor landing pages, semantic H1/H2/H3, footer NAP, and the muted on-page context paragraph.*
