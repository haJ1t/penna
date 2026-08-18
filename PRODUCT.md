# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: authors seeking publication.** Writers in Turkish and English with a manuscript (finished or in progress) who want professional publication — including access to global/English-language markets and Amazon KDP. Their situation: they need a house that handles editing, design, formatting, and distribution end to end, and they evaluate the site in their own language and currency. The site's main job is winning and onboarding these authors; success means consultation bookings and manuscript submissions.

**Secondary: book buyers and readers.** TR/EN readers browsing a curated prestige catalog (bestsellers, new releases, gifts). The store supports the primary job by demonstrating the house's craft and output.

## Product Purpose

PENNA BOOKS is the web presence of a hybrid publishing house and bookstore ("London & Istanbul"). It exists to convert visiting authors into publishing clients — via the cost simulator, free consultation booking, and the multi-step manuscript submission wizard — and to sell the house's catalog through a bilingual, dual-currency storefront.

## Positioning

The London–Istanbul bridge (confirmed): a bilingual editorial house that carries Turkish-speaking authors into global/English publishing (including Amazon KDP) and brings curated titles to TR and EN readers, under a prestige London imprint. A neighboring single-language or single-city publisher could not truthfully copy this.

## Operating Context

- Fully bilingual TR/EN with instant in-place switching; dual currency £ GBP / ₺ TRY with live conversion (reference rate £1 = ₺45.00 in code).
- Author journeys: publishing cost & package simulator → free 15-minute consultation booking → 4-step manuscript submission wizard (author profile, book metadata, service goals, sample attachment).
- Reader journeys: filterable/searchable catalog, book detail pages, slide-out cart with free-shipping threshold progress (£50 / ₺1,500), localStorage-persisted cart.
- Two-city identity: London and Istanbul offices; site copy lists phone +44 20 4615 6000 / +90 212 900 5000 and info@pennabooks.com / editorial@pennabooks.com (real-world accuracy unconfirmed — see Evidence on Hand).
- Production domain configured as `https://pennabooks.com` (metadataBase).

## Capabilities and Constraints

- Confirmed functionality: service catalog with tiered packages priced in GBP and TRY (Standard / Silver / Royal Gold Edition tiers); manuscript submission wizard; consultation booking; cost simulator; cart, currency, and language contexts; SEO via `generateMetadata`, OpenGraph/Twitter cards, and JSON-LD schemas (Organization, Book, Offer, BreadcrumbList).
- Technical frame: Next.js 15 App Router, React 19, TypeScript; custom CSS-token styling (no CSS framework); `next/font` with Cinzel and Plus Jakarta Sans; lucide-react icons. Routes: `/`, `/services` (+`/services/[slug]`), `/store` (+`/store/[id]`), `/books/[slug]`, `/submit-manuscript`, `/book-consultation`, `/consultation`, `/manuscript`, `/process`, `/authors`, `/about`, `/contact`.
- Performance targets set by the approved spec: mobile Lighthouse 95+, desktop 98+, FCP < 1.0s, CLS 0.000.
- Explicitly undecided / open: real catalog, author roster, and testimonials (current set is placeholder); real company metrics; confirmed contact details; launch date.

## Brand Commitments

- Name: PENNA BOOKS. Approved visual identity: black + gold + white luxury system ("Siyah + Altın + Beyaz") per the approved 2026-08-14 design spec (`docs/superpowers/specs/2026-08-14-penna-books-design.md`) — recorded as binding, not expanded here.
- Logo: gold Pegasus/horse-head crest over an open book — assets at `public/logo/penna-crest-gold.svg` and `public/logo/penna-logo-full.svg`.
- Slogans: TR "İyi Kitaplar Zihni Açar, Hayatı Değiştirir." / "İyi Kitaplar. Güçlü Fikirler. Aydınlık Yarınlar."; EN "Good Books Open Minds, Transform Lives." / "Great Books. Powerful Ideas. Bright Tomorrows."

## Evidence on Hand

- Real project artifacts: the approved design spec and implementation plan under `docs/superpowers/`; logo SVGs; hero and cover artwork under `public/images/`; bilingual UI copy in `src/data/translations.ts`.
- **Placeholder, not fact** (confirmed by the product owner): the 12-title catalog, author profiles, reviews/testimonials, and quantitative business claims ("140+ countries distribution", "100% author royalties", company stats). These are launch demo content awaiting real replacements. Future work must not cite them as truth, must not fabricate new testimonials, customers, or metrics, and should flag placeholder surfaces that still await real assets.

## Product Principles

1. **Author acquisition first.** Every surface ultimately routes an author toward the consultation booking or manuscript submission; the bookstore exists to make the house's craft tangible and credible.
2. **Bilingual parity, bilingual pride.** TR and EN are first-class equals — no feature, page, or proof point ships in one language only.
3. **The bridge is the message.** London prestige plus Istanbul accessibility; design and copy keep both cities present rather than collapsing into a generic London house.
4. **No fabricated proof.** Testimonials, catalog entries, and metrics stay clearly replaceable placeholders until real ones arrive; nothing invents evidence.
5. **Prestige is a product decision.** Packages, pricing presentation, and copy stay consistent with a premium house — discount-bin patterns undermine the positioning even when they would convert.
