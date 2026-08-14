# PENNA BOOKS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a luxury, ultra-high performance bilingual (TR/EN) and multi-currency (£/₺) hybrid web application for PENNA BOOKS, integrating full publishing house author services (London Book Publisher model) and an online bookstore catalog (Bookstore London model) styled in prestige Black + Gold + White.

**Architecture:** Next.js 15 App Router with React 19, TypeScript, and a pure CSS design system utilizing CSS Custom Properties for obsidian dark surfaces, gold gradients/glows, and crisp white typography. State management for language, currency, and shopping cart handled via lightweight React Contexts.

**Tech Stack:** Next.js 15, React 19, TypeScript, Lucide Icons, Custom Luxury CSS System, `next/font/google` (Cinzel & Plus Jakarta Sans).

## Global Constraints

- **Theme Palette:** Deep obsidian `#0A0D14` & `#121722`, Penna Gold `#D4AF37` & `#F3E5AB`, Crisp White `#FFFFFF`, Platinum Silver `#CBD5E1`.
- **Dual Pillar:** Must include both Publishing Services (Manuscript submission, 7-step process, calculator, consultation) and Bookstore (Catalog, book details, cart drawer, multi-currency).
- **Internationalization:** Instant client switching between Turkish (`tr`) and English (`en`), and Currency between British Pound (`£ GBP`) and Turkish Lira (`₺ TRY`).
- **Performance:** 60fps animations, mobile-first responsiveness, zero CLS, valid JSON-LD schema metadata.

---

### Task 1: Project Scaffolding & Core Configuration

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `.gitignore`

**Interfaces:**
- Produces: Working Next.js 15 project structure with all required dependencies.

- [ ] **Step 1: Create package.json with Next.js 15, React 19, TypeScript and Lucide Icons**

```json
{
  "name": "penna-books",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "lucide-react": "^1.16.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "typescript": "^5.7.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json and next.config.ts**

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

- [ ] **Step 3: Run npm install**

Run: `npm install` in `/Users/ozger/Desktop/penna`

- [ ] **Step 4: Commit**

```bash
git add package.json tsconfig.json next.config.ts .gitignore
git commit -m "chore: scaffold Next.js 15 project with TypeScript"
```

---

### Task 2: Brand Assets, Typography & Custom Luxury Design System

**Files:**
- Create: `public/logo/penna-crest-gold.svg`
- Create: `public/logo/penna-logo-full.svg`
- Create: `src/styles/globals.css`
- Create: `src/styles/components.css`

**Interfaces:**
- Produces: Global CSS variables (`--bg-main`, `--gold-primary`, etc.), utility classes, button styles, card glow effects, and Pegasus crest vector logo.

- [ ] **Step 1: Create high-resolution SVG Pegasus Crest and Logo matching WhatsApp Concept 1**

Create `public/logo/penna-crest-gold.svg` with gold gradient horse & open book vector silhouette.

- [ ] **Step 2: Create `src/styles/globals.css` with Black + Gold + White tokens and reset**

```css
:root {
  --bg-main: #0a0d14;
  --bg-surface: #121722;
  --bg-card: #151b27;
  --bg-elevated: #1a2232;
  --bg-card-hover: #1e273a;
  
  --gold-primary: #d4af37;
  --gold-light: #f3e5ab;
  --gold-dark: #997a15;
  --gold-accent: #e5c158;
  --gold-gradient: linear-gradient(135deg, #f3e5ab 0%, #d4af37 50%, #997a15 100%);
  --gold-glow: rgba(212, 175, 55, 0.2);
  --gold-glow-strong: rgba(212, 175, 55, 0.45);
  
  --text-white: #ffffff;
  --text-silver: #cbd5e1;
  --text-muted: #8492a6;
  
  --border-subtle: rgba(212, 175, 55, 0.18);
  --border-glow: rgba(212, 175, 55, 0.4);
  
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 14px;
  --radius-full: 9999px;
  
  --transition-fast: 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  --transition-smooth: 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--bg-main);
  color: var(--text-silver);
  font-family: var(--font-sans), sans-serif;
  overflow-x: hidden;
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-serif), Georgia, serif;
  color: var(--text-white);
  letter-spacing: 0.02em;
}
```

- [ ] **Step 3: Create `src/styles/components.css` with luxury buttons, badge styles, and animations**

- [ ] **Step 4: Commit**

```bash
git add public/logo/ src/styles/
git commit -m "style: add luxury black and gold design tokens and logo assets"
```

---

### Task 3: Data Store, Localized Content & Mock Catalog

**Files:**
- Create: `src/data/translations.ts`
- Create: `src/data/books.ts`
- Create: `src/data/services.ts`
- Create: `src/data/authors.ts`
- Create: `src/data/reviews.ts`

**Interfaces:**
- Produces: Strongly typed data sets for `Book`, `PublishingService`, `Author`, `Review`, and bilingual dictionary `Dictionary`.

- [ ] **Step 1: Create `src/data/translations.ts` with comprehensive TR & EN keys**

Includes headers, buttons, hero slogans, service descriptions, filter labels, cart strings, and checkout messages.

- [ ] **Step 2: Create `src/data/books.ts` with rich book objects**

Includes title, author, priceGBP, priceTRY, coverImage, genre, rating, pages, isbn, synopsis, formats (Hardcover, Paperback, eBook), isBestseller, isNewArrival.

- [ ] **Step 3: Create `src/data/services.ts` with 6 detailed publishing services**

1. Book Publishing & Global Distribution
2. Amazon KDP & Kindle Launch
3. Professional Editing & Proofreading
4. Cover Design & Formatting
5. Children's Book Production
6. Ghostwriting & Memoir Services

- [ ] **Step 4: Create `src/data/authors.ts` and `src/data/reviews.ts`**

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add bilingual dictionary, catalog data, and publishing services"
```

---

### Task 4: Global State Management (Language, Currency & Cart Contexts)

**Files:**
- Create: `src/context/LanguageContext.tsx`
- Create: `src/context/CurrencyContext.tsx`
- Create: `src/context/CartContext.tsx`
- Create: `src/app/providers.tsx`

**Interfaces:**
- Produces:
  - `useLanguage()` -> `{ lang: 'tr' | 'en', setLang: (l) => void, t: Dictionary }`
  - `useCurrency()` -> `{ currency: 'GBP' | 'TRY', setCurrency: (c) => void, formatPrice: (priceGBP, priceTRY) => string }`
  - `useCart()` -> `{ items, addItem, removeItem, updateQty, totalCount, subtotalGBP, isCartOpen, setIsCartOpen }`

- [ ] **Step 1: Implement `src/context/LanguageContext.tsx`**

- [ ] **Step 2: Implement `src/context/CurrencyContext.tsx`**

- [ ] **Step 3: Implement `src/context/CartContext.tsx` with localStorage persistence and free shipping calculator**

- [ ] **Step 4: Create `src/app/providers.tsx` wrapping all contexts**

- [ ] **Step 5: Commit**

```bash
git add src/context/ src/app/providers.tsx
git commit -m "feat: add language, currency, and cart state management"
```

---

### Task 5: Navigation Components (TopBar, Header, MegaMenu & Mobile Drawer)

**Files:**
- Create: `src/components/layout/TopBar.tsx`
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/MobileDrawer.tsx`
- Create: `src/components/layout/Footer.tsx`

**Interfaces:**
- Consumes: `useLanguage()`, `useCurrency()`, `useCart()`
- Produces: Fully responsive header with sticky scroll behavior, mega dropdown for services, instant currency/language switches, and slide-out mobile drawer.

- [ ] **Step 1: Implement `src/components/layout/TopBar.tsx`**

Contains contacts, free shipping notice, language buttons (`TR` | `EN`), and currency buttons (`£ GBP` | `₺ TRY`).

- [ ] **Step 2: Implement `src/components/layout/Header.tsx`**

Includes Pegasus Gold Logo, Navigation links with Mega Menu for Services, Consultation CTA button, and Cart icon button with item badge.

- [ ] **Step 3: Implement `src/components/layout/MobileDrawer.tsx`**

Touch-friendly accordion submenus, quick action buttons, and contact links.

- [ ] **Step 4: Implement `src/components/layout/Footer.tsx`**

London and Istanbul office addresses, UK company registration notice, newsletter subscription, social media, and copyright.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/
git commit -m "feat: implement header, topbar, footer, and mobile navigation drawer"
```

---

### Task 6: E-Commerce & Store Components

**Files:**
- Create: `src/components/store/BookCard.tsx`
- Create: `src/components/store/CartDrawer.tsx`
- Create: `src/components/store/QuickViewModal.tsx`
- Create: `src/components/store/FilterBar.tsx`

**Interfaces:**
- Consumes: `Book`, `useCart()`, `useCurrency()`, `useLanguage()`
- Produces: Interactive book cards with 3D hover effects, slide-out cart drawer with progress bar, and instant filter/search controls.

- [ ] **Step 1: Implement `src/components/store/BookCard.tsx`**

Displays cover image, gold badge for bestsellers/new, title, author, rating stars, price in current currency, "Quick View" button, and "Add to Cart" button.

- [ ] **Step 2: Implement `src/components/store/CartDrawer.tsx`**

Slide-out drawer with backdrop, empty state, line items with quantity stepper, free shipping threshold progress bar (£50 / ₺1,500 target), and checkout simulation button.

- [ ] **Step 3: Implement `src/components/store/QuickViewModal.tsx`**

Modal dialog showing full synopsis, ISBN, page count, format selector (Hardcover/Paperback/eBook), and direct purchase action.

- [ ] **Step 4: Implement `src/components/store/FilterBar.tsx`**

Genre tabs (All, Fiction, Non-Fiction, Philosophy, History, Children, Poetry), search box, and price sorting dropdown.

- [ ] **Step 5: Commit**

```bash
git add src/components/store/
git commit -m "feat: implement book cards, cart drawer, quick view modal, and filter bar"
```

---

### Task 7: Publishing House Interactive Modules

**Files:**
- Create: `src/components/publishing/ServiceCard.tsx`
- Create: `src/components/publishing/PublishingSteps.tsx`
- Create: `src/components/publishing/CostCalculator.tsx`

**Interfaces:**
- Consumes: `PublishingService`, `useLanguage()`, `useCurrency()`
- Produces: 7-step roadmap interactive timeline, service cards with gold accents, and live publishing cost estimator.

- [ ] **Step 1: Implement `src/components/publishing/ServiceCard.tsx`**

Features glowing gold borders on hover, service icon, description, feature bullets, and "Learn More" / "Get Quote" actions.

- [ ] **Step 2: Implement `src/components/publishing/PublishingSteps.tsx`**

7-step visual workflow (Consultation -> Review -> Editing -> Formatting -> QA -> Global Launch & ISBN -> Royalties & Marketing).

- [ ] **Step 3: Implement `src/components/publishing/CostCalculator.tsx`**

Interactive sliders/inputs for Word/Page Count, Genre selection, Format selection, and add-ons (Amazon SEO, Hardcover, Cover Art). Calculates recommended package and estimated budget.

- [ ] **Step 4: Commit**

```bash
git add src/components/publishing/
git commit -m "feat: implement publishing services, 7-step roadmap, and cost calculator"
```

---

### Task 8: Home Page Assembly (`src/app/page.tsx`) & Root Layout

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`

**Interfaces:**
- Combines all components into a cohesive, high-impact landing page.

- [ ] **Step 1: Implement `src/app/layout.tsx` with Google Fonts (Cinzel & Plus Jakarta Sans), SEO metadata and Providers**

- [ ] **Step 2: Implement `src/app/page.tsx`**
  - Section 1: Hero Banner with gold badge, dual CTAs (`[Submit Manuscript]`, `[Explore Books]`), live trust metrics.
  - Section 2: Publishing Services Showcase (London Book Publisher pillar).
  - Section 3: 7-Step Publishing Pathway with interactive step details.
  - Section 4: Featured Book Store Grid with tabbed filters (Bookstore London pillar).
  - Section 5: Interactive Publishing Cost Simulator.
  - Section 6: Author Testimonials & Publisher Guarantees (100% Rights, Amazon Global, ISBN).
  - Section 7: Free Consultation Booking Banner.

- [ ] **Step 3: Verify local rendering**

Run `npm run build` or dev check.

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx src/app/page.tsx
git commit -m "feat: assemble luxury home page and root layout"
```

---

### Task 9: Dedicated Subpages & Flows

**Files:**
- Create: `src/app/services/page.tsx`
- Create: `src/app/store/page.tsx`
- Create: `src/app/store/[id]/page.tsx`
- Create: `src/app/submit-manuscript/page.tsx`
- Create: `src/app/book-consultation/page.tsx`
- Create: `src/app/authors/page.tsx`
- Create: `src/app/about/page.tsx`
- Create: `src/app/contact/page.tsx`

**Interfaces:**
- Produces: Complete multi-page application with full routing, search, filtering, manuscript submission, and consultation scheduler.

- [ ] **Step 1: Implement `/services` page**

Detailed breakdown of all 6 publishing categories with package comparisons and FAQs.

- [ ] **Step 2: Implement `/store` & `/store/[id]` pages**

Full catalog view with interactive filters, search query parsing, and single book page with excerpt reader.

- [ ] **Step 3: Implement `/submit-manuscript` 4-step wizard page**

Step 1: Author Bio -> Step 2: Book Info -> Step 3: Services -> Step 4: File Upload & Notes, with instant submission success modal.

- [ ] **Step 4: Implement `/book-consultation` page**

Interactive appointment booking form with date/time slots, topic selector, and calendar confirmation.

- [ ] **Step 5: Implement `/authors`, `/about`, and `/contact` pages**

- [ ] **Step 6: Commit**

```bash
git add src/app/services/ src/app/store/ src/app/submit-manuscript/ src/app/book-consultation/ src/app/authors/ src/app/about/ src/app/contact/
git commit -m "feat: implement services, catalog, manuscript submission, and consultation pages"
```

---

### Task 10: Performance Optimization, Schema.org SEO & Final Verification

**Files:**
- Create: `src/components/seo/JsonLd.tsx`
- Modify: `src/app/layout.tsx`
- Verify: Full responsive design and production build

**Interfaces:**
- Produces: 100% build pass, JSON-LD structured schema for Google Rich Results, and verified mobile drawer/cart interactions.

- [ ] **Step 1: Add JSON-LD Structured Data in `src/components/seo/JsonLd.tsx`**

Includes `PublishingHouse`, `Book`, `LocalBusiness` for London & Istanbul.

- [ ] **Step 2: Run `npm run build` to verify zero TypeScript or Next.js build errors**

Run: `npm run build`
Expected: Successful static and server generation without errors.

- [ ] **Step 3: Verify all user criteria**
  - Black + Gold + White visual hierarchy.
  - London Book Publisher publishing features & Bookstore London store features.
  - TR/EN and £/₺ instant switching.
  - Mobile responsiveness and high performance.

- [ ] **Step 4: Commit**

```bash
git add src/components/seo/
git commit -m "feat: complete SEO structured data and build verification"
```
