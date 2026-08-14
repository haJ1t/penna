'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, useCurrency, useCart } from '../../context';
import { publishingServices } from '../../data/services';
import { genresList } from '../../data/books';
import { PegasusLogo } from './PegasusLogo';
import { MobileDrawer } from './MobileDrawer';
import {
  ShoppingBag,
  Menu,
  ChevronDown,
  BookOpen,
  Globe,
  Feather,
  Palette,
  Sparkles,
  Crown,
  Calculator,
  Calendar,
  Layers,
  ArrowRight,
  FileText,
  Bookmark,
} from 'lucide-react';

const serviceIconsMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={20} />,
  Globe: <Globe size={20} />,
  Feather: <Feather size={20} />,
  Palette: <Palette size={20} />,
  Sparkles: <Sparkles size={20} />,
  Crown: <Crown size={20} />,
};

export function Header() {
  const pathname = usePathname();
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, isHydrated: isCurrHydrated } = useCurrency();
  const { totalCount, toggleCart, isHydrated: isCartHydrated } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isStoreDropdownOpen, setIsStoreDropdownOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const storeMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll detection for sticky header backdrop transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsStoreDropdownOpen(false);
    setIsMobileDrawerOpen(false);
  }, [pathname]);

  // Mega menu hover handlers with slight delay to prevent abrupt flashing
  const handleMegaMenuMouseEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsStoreDropdownOpen(false);
    setIsMegaMenuOpen(true);
  };

  const handleMegaMenuMouseLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 180);
  };

  const handleStoreMenuMouseEnter = () => {
    if (storeMenuTimeoutRef.current) clearTimeout(storeMenuTimeoutRef.current);
    setIsMegaMenuOpen(false);
    setIsStoreDropdownOpen(true);
  };

  const handleStoreMenuMouseLeave = () => {
    storeMenuTimeoutRef.current = setTimeout(() => {
      setIsStoreDropdownOpen(false);
    }, 180);
  };

  // Close all open dropdowns on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setIsStoreDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isServicesActive =
    pathname.startsWith('/services') || pathname === '/process' || pathname === '/calculator';
  const isStoreActive = pathname.startsWith('/store');

  return (
    <>
      <header
        className={`header-root ${isScrolled ? 'header-scrolled' : 'header-unscrolled'}`}
        role="banner"
      >
        <div className="container-custom">
          <div className="header-container">
            {/* 1. Pegasus Brand Logo */}
            <div className="header-brand">
              <PegasusLogo size={isScrolled ? 'sm' : 'md'} />
            </div>

            {/* 2. Desktop Navigation Menu */}
            <nav className="nav-menu-desktop" aria-label="Main Navigation">
              {/* Home */}
              <div className="nav-item">
                <Link
                  href="/"
                  className={`nav-link-btn ${pathname === '/' ? 'active' : ''}`}
                >
                  {t.nav.home}
                </Link>
              </div>

              {/* Publishing Services with Mega Menu */}
              <div
                className={`nav-item ${isMegaMenuOpen ? 'open' : ''}`}
                onMouseEnter={handleMegaMenuMouseEnter}
                onMouseLeave={handleMegaMenuMouseLeave}
              >
                <Link
                  href="/services"
                  className={`nav-link-btn ${isServicesActive ? 'active' : ''}`}
                  onClick={(e) => {
                    // Allow navigating to /services on click
                  }}
                  aria-expanded={isMegaMenuOpen}
                  aria-haspopup="true"
                >
                  <span>{t.nav.services}</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: isMegaMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform var(--transition-fast)',
                    }}
                  />
                </Link>

                {/* MEGA MENU PANEL */}
                {isMegaMenuOpen && (
                  <div
                    className="megamenu-overlay-panel"
                    role="menu"
                    aria-label="Publishing Services Dropdown"
                  >
                    {/* Header bar inside mega menu */}
                    <div className="megamenu-header">
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: '0.25rem',
                          }}
                        >
                          <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>
                            MAYFAIR &amp; NİŞANTAŞI
                          </span>
                          <span
                            className="serif-title text-gold-light"
                            style={{ fontSize: '1.05rem', fontWeight: 700 }}
                          >
                            {activeLang === 'tr'
                              ? 'Prestij Yayıncılık Hizmetleri'
                              : 'Prestige Publishing Suite'}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                            margin: 0,
                          }}
                        >
                          {activeLang === 'tr'
                            ? 'Uluslararası standartlarda editoryal, tasarım, baskı ve 140+ ülkede küresel dağıtım.'
                            : 'International editorial refinement, bespoke design, luxury print, and global distribution in 140+ countries.'}
                        </p>
                      </div>

                      <Link
                        href="/services"
                        className="btn btn-outline-gold btn-sm"
                        style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
                      >
                        <span>{t.nav.allServices}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    {/* 6 Core Publishing Services Grid */}
                    <div className="megamenu-grid">
                      {publishingServices.slice(0, 6).map((service) => {
                        const icon =
                          serviceIconsMap[service.icon] || <BookOpen size={20} />;
                        const formattedPrice = isCurrHydrated
                          ? formatPrice(service.startingPriceGBP, service.startingPriceTRY)
                          : `£${service.startingPriceGBP}`;

                        return (
                          <Link
                            key={service.id}
                            href={`/services/${service.slug}`}
                            className="megamenu-item-card"
                            role="menuitem"
                          >
                            <div className="megamenu-item-icon">{icon}</div>
                            <h4 className="megamenu-item-title">
                              {service.title[activeLang]}
                            </h4>
                            <p className="megamenu-item-desc">
                              {service.shortDescription[activeLang]}
                            </p>
                            <div className="megamenu-item-price">
                              <span>
                                {activeLang === 'tr' ? 'Başlangıç' : 'From'}:{' '}
                                <strong style={{ color: 'var(--gold-light)' }}>
                                  {formattedPrice}
                                </strong>
                              </span>
                              <ArrowRight size={13} style={{ opacity: 0.7 }} />
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Bottom Action / Quick Links Bar */}
                    <div className="megamenu-footer-bar">
                      <div className="megamenu-footer-links">
                        <Link href="/process" className="megamenu-footer-link">
                          <Layers size={14} style={{ color: 'var(--gold-primary)' }} />
                          <span>{t.nav.publishingProcess}</span>
                        </Link>
                        <Link href="/calculator" className="megamenu-footer-link">
                          <Calculator size={14} style={{ color: 'var(--gold-primary)' }} />
                          <span>{t.nav.costCalculator}</span>
                        </Link>
                        <Link href="/manuscript" className="megamenu-footer-link">
                          <FileText size={14} style={{ color: 'var(--gold-primary)' }} />
                          <span>{t.nav.submitManuscript}</span>
                        </Link>
                      </div>

                      <Link
                        href="/consultation"
                        className="btn btn-gold btn-sm"
                        style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}
                      >
                        <Calendar size={13} />
                        <span>{t.nav.bookConsultation}</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Bookstore & Catalog with Dropdown */}
              <div
                className={`nav-item ${isStoreDropdownOpen ? 'open' : ''}`}
                onMouseEnter={handleStoreMenuMouseEnter}
                onMouseLeave={handleStoreMenuMouseLeave}
              >
                <Link
                  href="/store"
                  className={`nav-link-btn ${isStoreActive ? 'active' : ''}`}
                  aria-expanded={isStoreDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>{t.nav.bookstore}</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: isStoreDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform var(--transition-fast)',
                    }}
                  />
                </Link>

                {/* Bookstore Genre Dropdown */}
                {isStoreDropdownOpen && (
                  <div
                    className="dropdown-menu-card"
                    role="menu"
                    aria-label="Bookstore Genres"
                  >
                    <Link
                      href="/store"
                      className="dropdown-item-link highlight"
                      role="menuitem"
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Bookmark size={14} style={{ color: 'var(--gold-primary)' }} />
                        <span>{t.storeSection.viewFullCatalog}</span>
                      </span>
                      <ArrowRight size={13} />
                    </Link>

                    <div
                      style={{
                        height: '1px',
                        background: 'rgba(212, 175, 55, 0.12)',
                        margin: '0.4rem 0',
                      }}
                    />

                    {genresList.map((g) => {
                      const genreLabel =
                        (t.storeSection as Record<string, string>)[g.labelKey] || g.key;
                      return (
                        <Link
                          key={g.key}
                          href={`/store?genre=${g.key}`}
                          className="dropdown-item-link"
                          role="menuitem"
                        >
                          <span>{genreLabel}</span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                            →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 7-Step Publishing Journey */}
              <div className="nav-item">
                <Link
                  href="/process"
                  className={`nav-link-btn ${pathname === '/process' ? 'active' : ''}`}
                >
                  {t.nav.publishingProcess}
                </Link>
              </div>

              {/* Authors */}
              <div className="nav-item">
                <Link
                  href="/authors"
                  className={`nav-link-btn ${pathname === '/authors' ? 'active' : ''}`}
                >
                  {t.nav.authors}
                </Link>
              </div>

              {/* Cost Calculator */}
              <div className="nav-item">
                <Link
                  href="/calculator"
                  className={`nav-link-btn ${pathname === '/calculator' ? 'active' : ''}`}
                >
                  <Calculator size={13} style={{ color: 'var(--gold-primary)' }} />
                  <span>{t.nav.costCalculator}</span>
                </Link>
              </div>

              {/* About Us */}
              <div className="nav-item">
                <Link
                  href="/about"
                  className={`nav-link-btn ${pathname === '/about' ? 'active' : ''}`}
                >
                  {t.nav.about}
                </Link>
              </div>

              {/* Contact */}
              <div className="nav-item">
                <Link
                  href="/contact"
                  className={`nav-link-btn ${pathname === '/contact' ? 'active' : ''}`}
                >
                  {t.nav.contact}
                </Link>
              </div>
            </nav>

            {/* 3. Header Right Actions (Consultation CTA + Cart Trigger + Hamburger) */}
            <div className="header-actions-group">
              {/* Free Consultation CTA */}
              <Link
                href="/consultation"
                className="btn btn-gold btn-sm hide-on-mobile-action"
                title={t.nav.bookConsultation}
              >
                <Calendar size={14} />
                <span>{t.nav.bookConsultation}</span>
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={toggleCart}
                className="cart-icon-btn"
                aria-label={`Shopping Cart with ${isCartHydrated ? totalCount : 0} items`}
                title={t.cart.title}
              >
                <ShoppingBag size={20} />
                {isCartHydrated && totalCount > 0 && (
                  <span className="cart-count-badge" aria-hidden="true">
                    {totalCount > 99 ? '99+' : totalCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(true)}
                className="hamburger-btn"
                aria-label="Open Mobile Navigation Menu"
                aria-expanded={isMobileDrawerOpen}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 4. Mobile Drawer Component */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
      />

      <style jsx>{`
        @media (max-width: 1200px) {
          .hide-on-mobile-action {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
