'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, useCurrency, useCart } from '../../context';
import { MapPin, Phone, Mail, Sparkles, FileText } from 'lucide-react';

export function TopBar() {
  const { lang, setLang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, setCurrency, isHydrated: isCurrHydrated } = useCurrency();
  const { freeShippingThresholdGBP, freeShippingThresholdTRY } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';
  const activeCurr = isCurrHydrated ? currency : 'GBP';

  const shippingText =
    activeCurr === 'GBP'
      ? activeLang === 'tr'
        ? `£${freeShippingThresholdGBP} ve üzeri siparişlerde ÜCRETSİZ küresel kargo!`
        : `Free global shipping on orders over £${freeShippingThresholdGBP}!`
      : activeLang === 'tr'
      ? `₺${freeShippingThresholdTRY.toLocaleString('tr-TR')} ve üzeri siparişlerde ÜCRETSİZ küresel kargo!`
      : `Free global shipping on orders over ₺${freeShippingThresholdTRY.toLocaleString('en-US')}!`;

  return (
    <div className="topbar-root" role="region" aria-label="Top Notification and Preferences Bar">
      <div className="container-custom">
        <div className="topbar-container">
          {/* Left: Office Locations & Contacts */}
          <div className="topbar-left" style={{ display: 'flex', alignItems: 'center' }}>
            <span
              className="topbar-link"
              title="London Mayfair & Istanbul Nişantaşı Dual Headquarters"
              style={{ cursor: 'default' }}
            >
              <MapPin size={13} style={{ color: 'var(--gold-primary)' }} />
              <span className="hide-on-mobile">{t.topbar.londonOffice}</span>
            </span>

            <a
              href="tel:+442079460912"
              className="topbar-link hide-on-tablet"
              title="Call London Headquarters"
            >
              <Phone size={12} style={{ color: 'var(--gold-primary)' }} />
              <span>+44 (0)20 7946 0912</span>
            </a>

            <a
              href="mailto:editorial@pennabooks.com"
              className="topbar-link hide-on-mobile"
              title="Direct Editorial Inquiries"
            >
              <Mail size={12} style={{ color: 'var(--gold-primary)' }} />
              <span>editorial@pennabooks.com</span>
            </a>
          </div>

          {/* Center: Free Global Shipping Announcement */}
          <div className="topbar-center">
            <Link
              href="/store"
              className="topbar-promo-badge"
              title={activeLang === 'tr' ? 'Kitaplığı keşfedin' : 'Explore the bookstore'}
            >
              <Sparkles size={12} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
              <span>{shippingText}</span>
            </Link>
          </div>

          {/* Right: Manuscript Submission link + Currency & Language Switchers */}
          <div className="topbar-right">
            <Link
              href="/manuscript"
              className="topbar-link hide-on-tablet"
              style={{ fontWeight: 600, color: 'var(--gold-light)' }}
            >
              <FileText size={12} />
              <span>{t.nav.submitManuscript}</span>
            </Link>

            {/* Currency Switcher */}
            <div className="topbar-switcher-group" aria-label="Currency Selector">
              <button
                type="button"
                onClick={() => setCurrency('GBP')}
                className={`topbar-switcher-btn ${activeCurr === 'GBP' ? 'active' : ''}`}
                aria-pressed={activeCurr === 'GBP'}
                title="British Pound (£)"
              >
                £ GBP
              </button>
              <button
                type="button"
                onClick={() => setCurrency('TRY')}
                className={`topbar-switcher-btn ${activeCurr === 'TRY' ? 'active' : ''}`}
                aria-pressed={activeCurr === 'TRY'}
                title="Turkish Lira (₺)"
              >
                ₺ TRY
              </button>
            </div>

            {/* Language Switcher */}
            <div className="topbar-switcher-group" aria-label="Language Selector">
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`topbar-switcher-btn ${activeLang === 'tr' ? 'active' : ''}`}
                aria-pressed={activeLang === 'tr'}
                title="Türkçe"
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`topbar-switcher-btn ${activeLang === 'en' ? 'active' : ''}`}
                aria-pressed={activeLang === 'en'}
                title="English"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .hide-on-tablet {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .hide-on-mobile {
            display: none !important;
          }
          .topbar-center {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
