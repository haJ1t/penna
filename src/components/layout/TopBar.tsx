'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, useCurrency, useCart } from '../../context';
import { Phone, Mail, FileText } from 'lucide-react';

export function TopBar() {
  const { lang, setLang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, setCurrency, isHydrated: isCurrHydrated } = useCurrency();
  const { freeShippingThresholdGBP, freeShippingThresholdTRY } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';
  const activeCurr = isCurrHydrated ? currency : 'GBP';

  const shippingText =
    activeCurr === 'GBP'
      ? activeLang === 'tr'
        ? `£${freeShippingThresholdGBP} üzeri siparişlerde kargo bedava`
        : `Free UK shipping on orders over £${freeShippingThresholdGBP}`
      : activeLang === 'tr'
      ? `₺${freeShippingThresholdTRY} üzeri siparişlerde kargo bedava`
      : `Free shipping on orders over ₺${freeShippingThresholdTRY}`;

  return (
    <div className="topbar-wrapper" role="region" aria-label="Top Bar">
      <div className="container-custom">
        <div className="topbar-container">
          {/* Left: Contact */}
          <div className="topbar-left">
            <a href="tel:+442046156000" className="topbar-contact-link hide-on-tablet">
              <Phone size={11} style={{ color: 'var(--gold-primary)' }} />
              <span>+44 20 4615 6000</span>
            </a>
            <a href="mailto:info@pennabooks.com" className="topbar-contact-link hide-on-mobile">
              <Mail size={11} style={{ color: 'var(--gold-primary)' }} />
              <span>info@pennabooks.com</span>
            </a>
          </div>

          {/* Center: Notice */}
          <div className="topbar-center hide-on-mobile">
            <span>{shippingText}</span>
          </div>

          {/* Right: Switchers */}
          <div className="topbar-right">
            <Link href="/manuscript" className="topbar-contact-link hide-on-tablet" style={{ color: 'var(--gold-light)' }}>
              <FileText size={11} />
              <span>{activeLang === 'tr' ? 'Yayın Başvurusu' : 'Manuscript Submission'}</span>
            </Link>

            <div className="topbar-switchers">
              {/* Currency */}
              <button
                type="button"
                onClick={() => setCurrency('GBP')}
                className={`topbar-toggle-btn ${activeCurr === 'GBP' ? 'active' : ''}`}
              >
                £ GBP
              </button>
              <button
                type="button"
                onClick={() => setCurrency('TRY')}
                className={`topbar-toggle-btn ${activeCurr === 'TRY' ? 'active' : ''}`}
              >
                ₺ TRY
              </button>

              <span style={{ color: 'rgba(255,255,255,0.1)', margin: '0 0.2rem' }}>|</span>

              {/* Language */}
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`topbar-toggle-btn ${activeLang === 'tr' ? 'active' : ''}`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`topbar-toggle-btn ${activeLang === 'en' ? 'active' : ''}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
