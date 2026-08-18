---
target: src/app/page.tsx
total_score: 31
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
timestamp: 2026-08-18T13-54-14Z
slug: src-app-page-tsx
---
# Critique: src/app/page.tsx

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Cart and dynamic threshold updates work well; single-button language toggle lacks destination indicator |
| 2 | Match System / Real World | 4 | Publishing vocabulary (ISBN, redaksiyon, mizanpaj, British Library deposit) authentic and accurate |
| 3 | User Control and Freedom | 3 | Modals/drawers close cleanly with Escape/backdrop; bookstore filter pills switch instantly |
| 4 | Consistency and Standards | 2 | Broken CSS class .btn-outline-gold in 12 files; 17 hardcoded dark background hex shades; route duality |
| 5 | Error Prevention | 3 | Quantity selectors and formats constrained; skip link in place |
| 6 | Recognition Rather Than Recall | 3 | Mega-menu reveals tier prices & descriptions; cart drawer displays live shipping threshold |
| 7 | Flexibility and Efficiency | 3 | Quick View modal allows instant preview; 1-click cart trigger |
| 8 | Aesthetic and Minimalist Design | 4 | Obsidian & Champagne Gold system is refined and atmospheric with sharp 2px geometry |
| 9 | Error Recovery | 3 | Empty cart state provides clear feedback and shopping recovery CTA |
| 10 | Help and Documentation | 3 | 7-step publication roadmap clearly breaks down the editorial path from consultation to royalty |
| **Total** | | **31/40** | **Good (Foundation Strong, Polish & Standards Needed)** |

## Design Specificity Verdict

**Verdict: Distinct High-Prestige British/Turkish Literary Identity with Minor AI Slop Patterns & CSS Token Drift**

PENNA BOOKS achieves a convincing, high-prestige editorial aesthetic that feels rooted in Mayfair and Istanbul. The pairing of Cinzel with Plus Jakarta Sans against deep obsidian and champagne gold succeeds in establishing luxury. However, deterministic analysis identified 56 design system findings across the codebase: 17 fragmented background hex values bypassing CSS tokens, phantom utility classes (.btn-outline-gold vs .btn-gold-outline) breaking button styles across 12 files, and classic AI design tells (eyebrow chip badge and italic display serif) in the hero.

## Overall Impression

A visually stunning literary storefront with an authentic London–Istanbul brand voice. The visual atmosphere is already 85% of the way to Mayfair luxury, but architectural token fragmentation, broken button classes on secondary views, and a missing author testimonials section on the homepage hold it back from true editorial mastery.

## What is Working

1. **Prestige Typographic & Color Palette Discipline:** Cinzel and Plus Jakarta Sans paired with #07080a obsidian and #c5a880 champagne gold project immediate literary authority.
2. **Tangible Bookstore Proof-of-Craft:** Showcasing physical collector-edition hardcovers with ratings and dual-currency pricing proves the house produces real, high-quality physical volumes.
3. **Bilingual Parity & Dual-Currency Architecture:** Seamless client-side switching between Turkish and English with dynamic GBP/TRY conversion and cart shipping progress.

## Priority Issues

- **[P1] Missing Author Testimonials & Social Proof on Homepage**: Section 5 (Author Testimonials) is imported but omitted from src/app/page.tsx, leaving debut authors without peer proof before the final CTA banner.
- **[P1] Phantom CSS Classes & Button Breakage**: .btn-outline-gold is used across 12 components (including the mobile drawer secondary CTA) but only .btn-gold-outline exists in CSS, causing unstyled button borders.
- **[P1] Dark-Mode Elevation Token Fragmentation**: 17 distinct hardcoded dark hex codes (#040507, #080a0e, #10141e, etc.) bypass the CSS variable system, creating muddy section transitions.
- **[P2] Mobile Touch Inaccessibility on Bookstore Cards**: Book card quick actions rely on :hover opacity: 0, making "Quick View" and "Add to Bag" difficult to discover on mobile touchscreens.
- **[P2] Footer Accessibility Contrast Violation**: .footer-bottom-bar text (#5a6474 on #040507) has a 3.38:1 contrast ratio, failing WCAG 2.1 AA requirement (minimum 4.5:1).

## Persona Red Flags

- **Alex (Established Author / Power User)**: No interactive publishing cost simulator or package comparison directly on the homepage.
- **Jordan (Debut Author / First-Timer)**: Complete absence of author reviews or social proof on the landing page triggers skepticism regarding hybrid publishing.
- **Casey (Distracted Mobile User)**: Unstyled "Submit Manuscript" button in mobile drawer; book hover actions invisible on touch devices.
- **TR Author Persona**: Phone number discrepancy between footer (+44 20 4615 6000) and drawer (+44 (0)20 7946 0912) creates subtle doubt about London office authenticity.

## Minor Observations

1. Unused Lucide icon imports (Sparkles, Phone, Mail, ShieldCheck, Award, Globe, Layers, Feather) in page.tsx.
2. 12 inline style={{ ... }} overrides in page.tsx bypassing the stylesheet.
3. Bookstore category filter pills use --radius-full which clashes with the site 2px/4px architectural geometry.
4. Header search button is a static link icon rather than an interactive search modal.

## Questions to Consider

1. Should the hero section offer an instant intent toggle ("I am an Author" vs "I am a Reader") to personalize downstream content?
2. Should the Cost Simulator be embedded directly on the homepage as a high-conversion interactive widget?
3. How can we elevate the London–Istanbul bridge with dual-city colophon seals or synchronized GMT/TRT editorial clocks?
