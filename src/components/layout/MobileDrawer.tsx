'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, useCurrency, useCart } from '../../context';
import { publishingServices } from '../../data/services';
import { genresList } from '../../data/books';
import { PegasusLogo } from './PegasusLogo';
import {
  X,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Calendar,
  FileText,
  Calculator,
  Layers,
  MapPin,
  Phone,
  Mail,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const { lang, setLang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, setCurrency, isHydrated: isCurrHydrated } = useCurrency();
  const { totalCount, isHydrated: isCartHydrated } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';
  const activeCurr = isCurrHydrated ? currency : 'GBP';

  const [isServicesAccordionOpen, setIsServicesAccordionOpen] = useState(false);
  const [isStoreAccordionOpen, setIsStoreAccordionOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Close when pathname changes
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [pathname]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="mobile-drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Panel */}
      <div
        className="mobile-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        {/* Header with Pegasus Logo & Close Button */}
        <div className="mobile-drawer-header">
          <PegasusLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="mobile-drawer-close-btn"
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="mobile-drawer-body">
          {/* Currency and Language Selectors */}
          <div className="mobile-drawer-switches">
            {/* Currency */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                {t.topbar.currency}:
              </span>
              <div className="topbar-switcher-group">
                <button
                  type="button"
                  onClick={() => setCurrency('GBP')}
                  className={`topbar-switcher-btn ${activeCurr === 'GBP' ? 'active' : ''}`}
                >
                  £ GBP
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('TRY')}
                  className={`topbar-switcher-btn ${activeCurr === 'TRY' ? 'active' : ''}`}
                >
                  ₺ TRY
                </button>
              </div>
            </div>

            {/* Language */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                {t.topbar.language}:
              </span>
              <div className="topbar-switcher-group">
                <button
                  type="button"
                  onClick={() => setLang('tr')}
                  className={`topbar-switcher-btn ${activeLang === 'tr' ? 'active' : ''}`}
                >
                  TR
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`topbar-switcher-btn ${activeLang === 'en' ? 'active' : ''}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Accordions & Links */}
          <ul className="mobile-nav-list" role="menu">
            {/* Home */}
            <li>
              <Link
                href="/"
                className={`mobile-nav-link ${pathname === '/' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{t.nav.home}</span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>

            {/* Publishing Services Accordion */}
            <li>
              <button
                type="button"
                className="mobile-nav-item-btn"
                onClick={() => setIsServicesAccordionOpen((prev) => !prev)}
                aria-expanded={isServicesAccordionOpen}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookOpen size={16} style={{ color: 'var(--gold-primary)' }} />
                  <span>{t.nav.services}</span>
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: isServicesAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform var(--transition-fast)',
                    color: 'var(--gold-primary)',
                  }}
                />
              </button>

              {isServicesAccordionOpen && (
                <div className="mobile-accordion-content">
                  <Link
                    href="/services"
                    className="mobile-subnav-link"
                    style={{ fontWeight: 700, color: 'var(--gold-light)' }}
                    onClick={onClose}
                  >
                    <span>{t.nav.allServices} →</span>
                  </Link>

                  {publishingServices.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="mobile-subnav-link"
                      onClick={onClose}
                    >
                      <span>{service.title[activeLang]}</span>
                      <ChevronRight size={13} style={{ opacity: 0.4 }} />
                    </Link>
                  ))}

                  <div
                    style={{
                      height: '1px',
                      background: 'rgba(212, 175, 55, 0.12)',
                      margin: '0.35rem 0',
                    }}
                  />

                  <Link
                    href="/process"
                    className="mobile-subnav-link"
                    onClick={onClose}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Layers size={13} style={{ color: 'var(--gold-primary)' }} />
                      <span>{t.nav.publishingProcess}</span>
                    </span>
                  </Link>
                  <Link
                    href="/calculator"
                    className="mobile-subnav-link"
                    onClick={onClose}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calculator size={13} style={{ color: 'var(--gold-primary)' }} />
                      <span>{t.nav.costCalculator}</span>
                    </span>
                  </Link>
                  <Link
                    href="/manuscript"
                    className="mobile-subnav-link"
                    onClick={onClose}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <FileText size={13} style={{ color: 'var(--gold-primary)' }} />
                      <span>{t.nav.submitManuscript}</span>
                    </span>
                  </Link>
                </div>
              )}
            </li>

            {/* Bookstore & Catalog Accordion */}
            <li>
              <button
                type="button"
                className="mobile-nav-item-btn"
                onClick={() => setIsStoreAccordionOpen((prev) => !prev)}
                aria-expanded={isStoreAccordionOpen}
              >
                <span>{t.nav.bookstore}</span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: isStoreAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform var(--transition-fast)',
                    color: 'var(--gold-primary)',
                  }}
                />
              </button>

              {isStoreAccordionOpen && (
                <div className="mobile-accordion-content">
                  <Link
                    href="/store"
                    className="mobile-subnav-link"
                    style={{ fontWeight: 700, color: 'var(--gold-light)' }}
                    onClick={onClose}
                  >
                    <span>{t.storeSection.viewFullCatalog} →</span>
                  </Link>

                  {genresList.map((g) => {
                    const genreLabel =
                      (t.storeSection as Record<string, string>)[g.labelKey] || g.key;
                    return (
                      <Link
                        key={g.key}
                        href={`/store?genre=${g.key}`}
                        className="mobile-subnav-link"
                        onClick={onClose}
                      >
                        <span>{genreLabel}</span>
                        <ChevronRight size={13} style={{ opacity: 0.4 }} />
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>

            {/* 7-Step Process */}
            <li>
              <Link
                href="/process"
                className={`mobile-nav-link ${pathname === '/process' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{t.nav.publishingProcess}</span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>

            {/* Authors */}
            <li>
              <Link
                href="/authors"
                className={`mobile-nav-link ${pathname === '/authors' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{t.nav.authors}</span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>

            {/* Cost Calculator */}
            <li>
              <Link
                href="/calculator"
                className={`mobile-nav-link ${pathname === '/calculator' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calculator size={15} style={{ color: 'var(--gold-primary)' }} />
                  <span>{t.nav.costCalculator}</span>
                </span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>

            {/* About Us */}
            <li>
              <Link
                href="/about"
                className={`mobile-nav-link ${pathname === '/about' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{t.nav.about}</span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>

            {/* Contact */}
            <li>
              <Link
                href="/contact"
                className={`mobile-nav-link ${pathname === '/contact' ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{t.nav.contact}</span>
                <ChevronRight size={15} style={{ opacity: 0.5 }} />
              </Link>
            </li>
          </ul>

          {/* Quick Action CTAs in Drawer */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Link
              href="/consultation"
              className="btn btn-gold"
              onClick={onClose}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Calendar size={16} />
              <span>{t.nav.bookConsultation}</span>
            </Link>

            <Link
              href="/manuscript"
              className="btn btn-outline-gold"
              onClick={onClose}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <FileText size={16} />
              <span>{t.nav.submitManuscript}</span>
            </Link>
          </div>
        </div>

        {/* Drawer Footer: Offices & Registration */}
        <div className="mobile-drawer-footer">
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-light)', fontWeight: 600, marginBottom: '0.2rem' }}>
              <MapPin size={12} />
              <span>London (Mayfair) &amp; Istanbul (Nişantaşı)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
              <Phone size={12} style={{ color: 'var(--gold-primary)' }} />
              <span>+44 (0)20 7946 0912 / +90 212 345 67 89</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
              <Mail size={12} style={{ color: 'var(--gold-primary)' }} />
              <span>editorial@pennabooks.com</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
