# Design Specification: PENNA BOOKS Web Application

**Date:** 2026-08-14  
**Project:** PENNA BOOKS (London & Istanbul)  
**Status:** Approved  
**Aesthetic Style:** Black + Gold + White (Siyah + Altın + Beyaz / Lüks & Prestijli Yayınevi)

---

## 1. Project Overview & Vision

PENNA BOOKS is a premium hybrid web application bringing together two complementary pillars:
1. **London Book Publisher model (Publishing Services)**: Professional publishing house services for authors, manuscript submissions, editing, Amazon KDP & Kindle setup, book formatting, cover design, ghostwriting, and author consultation.
2. **Bookstore London model (Bookstore & E-Commerce Catalog)**: Online bookstore showcasing published titles, bestsellers, new arrivals, gifts, shopping cart, and author profiles.

The platform provides a seamless bilingual (English & Turkish) and multi-currency (£ GBP & ₺ TRY) experience with 100/100 Lighthouse performance, mobile-first responsiveness, zero layout shift, and rich SEO metadata.

---

## 2. Visual Design System: "Siyah + Altın + Beyaz"

### 2.1. Color Palette
- **Deep Noir & Obsidian Backgrounds:**
  - `bg-main`: `#0A0D14` (Deep Night Black)
  - `bg-surface`: `#121722` (Card surface)
  - `bg-elevated`: `#1A202C` (Dropdowns, modals, floating bars)
  - `bg-card-hover`: `#1E2638`
- **Prestige Gold System:**
  - `gold-primary`: `#D4AF37` (Penna Gold)
  - `gold-light`: `#F3E5AB` / `#E5C158` (Hover / Highlights)
  - `gold-dark`: `#997A15` / `#7B620C` (Borders / Deep Accents)
  - `gold-gradient`: `linear-gradient(135deg, #DFBA53 0%, #D4AF37 50%, #997A15 100%)`
  - `gold-glow`: `rgba(212, 175, 55, 0.15)`
- **Typography & Neutral Colors:**
  - `text-white`: `#FFFFFF` (Headlines, primary copy)
  - `text-silver`: `#CBD5E1` (Body text, high legibility)
  - `text-muted`: `#8492A6` (Secondary hints, metadata)
  - `border-gold-subtle`: `rgba(212, 175, 55, 0.2)`
  - `border-gold-glow`: `rgba(212, 175, 55, 0.45)`

### 2.2. Typography
- **Headings & Brand Title:** `Cinzel` / `Spectral` (Serif, elegant tracking, luxury editorial character)
- **Body & Controls:** `Plus Jakarta Sans` / `Inter` (Sans-serif, maximum crispness on mobile & retina screens)

### 2.3. Brand Identity
- **Logo Amblem:** Gold Pegasus/Horse head emerging from an open book crest (from brand identity guidelines).
- **Brand Slogan:**
  - TR: *"İyi Kitaplar Zihni Açar, Hayatı Değiştirir."* / *"İyi Kitaplar. Güçlü Fikirler. Aydınlık Yarınlar."*
  - EN: *"Good Books Open Minds, Transform Lives."* / *"Great Books. Powerful Ideas. Bright Tomorrows."*

---

## 3. Information Architecture & Navigation

### 3.1. Header & Top Bar
- **Announcement & Utility Top Bar:**
  - Phone: `+44 20 4615 6000` & `+90 212 900 5000`
  - Email: `info@pennabooks.com`
  - Free Shipping threshold info ("Free shipping on orders over £50 / ₺1,500")
  - Language Switcher (`TR` | `EN`)
  - Currency Switcher (`£ GBP` | `₺ TRY`)
- **Main Navigation Bar:**
  - Brand Logo (Vector Gold Pegasus & PENNA BOOKS text)
  - Navigation Links:
    - **Home (Ana Sayfa)**
    - **Publishing Services (Yayıncılık)** (Mega Menu: Book Publishing, Amazon KDP & Kindle, Proofreading & Editing, Cover Design, Children's Books, Ghostwriting)
    - **Bookstore (Kitap Mağazası)** (All Books, Bestsellers, New Releases, Discounted, Gifts)
    - **Authors & Portfolio (Yazarlar & Eserler)**
    - **Manuscript Submission (Dosya Gönder)**
    - **About & Contact (Hakkımızda & İletişim)**
  - Action Controls:
    - CTA Button: *"Free Publishing Consultation / Ücretsiz Danışmanlık"*
    - Mini Cart Trigger (with active item badge)
    - Mobile Offcanvas Hamburger Button

### 3.2. Page Hierarchy & Routes
1. `/` - Home Page (Hero, Publishing Pillars, Process, Featured Books, Cost Simulator, Reviews, Stats)
2. `/services` - Publishing Services Overview & Detail Tabs
3. `/store` - Complete Book Catalog with real-time filtering (category, author, price, format) and instant search
4. `/store/[id]` - Book Detail Page with rich synopsis, excerpts, reviews, specs, formats, and buy buttons
5. `/submit-manuscript` - Multi-step interactive manuscript submission form
6. `/book-consultation` - Interactive 15-minute consultation booking with editorial team
7. `/authors` - Author profiles and their published works
8. `/about` - About Penna Books London & Istanbul, team, editorial ethics, mission
9. `/contact` - Contact form, London & Istanbul physical addresses, interactive map info

---

## 4. Interactive Modules & Technical Features

### 4.1. Global State Management (React Context)
- **`LanguageContext`**: Manages current locale (`tr` | `en`) with instant string translations across all components.
- **`CurrencyContext`**: Manages active currency (`GBP` | `TRY`) with exchange rate conversions (£1 = ₺45.00 reference).
- **`CartContext`**: Manages cart items, quantities, subtotal, shipping calculation, slide-out drawer state, and persistent localStorage sync.

### 4.2. Publishing Cost & Package Simulator
- Interactive component allowing authors to input:
  - Page/word count
  - Target genre (Fiction, Non-fiction, Academic, Poetry, Children's)
  - Desired formats (Paperback, Hardcover, Amazon Kindle eBook, Audiobook)
  - Additional services (Copyediting, Cover Illustration, Amazon SEO & Launch Campaign)
- Calculates recommended tier (Standard, Silver, Royal Gold Edition) with estimated delivery time and direct submission prefill.

### 4.3. Slide-out Mini Cart Drawer
- Smooth right-side drawer overlay.
- Real-time free shipping threshold progress bar.
- Direct checkout simulation with multi-currency support.

### 4.4. Manuscript Submission Wizard
- Step 1: Author profile (Name, Email, Phone, Country, Bio).
- Step 2: Book metadata (Title, Genre, Estimated Pages, Target Audience).
- Step 3: Service requirements & goals.
- Step 4: Sample manuscript file attachment & notes.
- Instant submission confirmation modal.

---

## 5. Technical Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19 and TypeScript.
- **Styling:** Custom Luxury Gold/Black CSS tokens with hardware-accelerated transitions, CSS variables, and zero runtime overhead.
- **Icons:** Custom high-res SVG & Lucide/FontAwesome standard vectors.
- **Fonts:** `next/font/google` with `Cinzel` and `Plus Jakarta Sans`.
- **SEO & Structured Data:**
  - `generateMetadata` on all dynamic routes.
  - JSON-LD schemas: `Organization`, `Book`, `PublishingHouse`, `Offer`, `BreadcrumbList`.
  - OpenGraph & Twitter Cards.
- **Performance Targets:**
  - Mobile Lighthouse Score: 95+
  - Desktop Lighthouse Score: 98+
  - First Contentful Paint (FCP) < 1.0s
  - Cumulative Layout Shift (CLS) = 0.000

---

## 6. Verification and Acceptance Criteria

1. **Aesthetic Fidelity:** Dark obsidian backgrounds with glowing gold accents, crisp white serif/sans typography, matching the WhatsApp image concept 1 (Siyah + Altın + Beyaz).
2. **Dual-Pillar Functionality:** Both publishing services (London Book Publisher style) and bookstore catalog (Bookstore London style) are fully functional.
3. **Language & Currency Toggles:** Toggling TR/EN or £/₺ updates all UI strings and prices instantly without page reload.
4. **Mobile Responsiveness:** Drawer menus, swipeable carousels, responsive grid cards, and touch-friendly buttons tested across 360px - 1440px+ widths.
5. **Interactive Flow:** Cart drawer, manuscript submission, and consultation forms operate smoothly with validation and success feedback.
