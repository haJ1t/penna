'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, useCurrency, useCart } from '../../context';
import { publishingServices } from '../../data/services';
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
  Search,
} from 'lucide-react';

const serviceIconsMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={18} />,
  Globe: <Globe size={18} />,
  Feather: <Feather size={18} />,
  Palette: <Palette size={18} />,
  Sparkles: <Sparkles size={18} />,
  Crown: <Crown size={18} />,
};

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, setCurrency, formatPrice, isHydrated: isCurrHydrated } = useCurrency();
  const { totalCount, toggleCart, isHydrated: isCartHydrated } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll detection for header backdrop transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsMobileDrawerOpen(false);
  }, [pathname]);

  const handleMegaMenuMouseEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMegaMenuMouseLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 200);
  };

  return (
    <>
      {/* ==================== 1. EDITORIAL TOPBAR ==================== */}
      <div className="topbar-wrapper hide-on-mobile">
        <div className="container-custom">
          <div className="topbar-container">
            <div className="topbar-left">
              <a href="tel:+442046156000" className="topbar-contact-link">
                <span className="text-gold">London:</span> +44 20 4615 6000
              </a>
              <span style={{ opacity: 0.25, color: 'var(--text-muted)' }}>|</span>
              <a href="tel:+902129005000" className="topbar-contact-link">
                <span className="text-gold">İstanbul:</span> +90 212 900 5000
              </a>
            </div>

            <div className="topbar-center hide-on-tablet">
              <span>
                {activeLang === 'tr'
                  ? '₺1.500 ve üzeri siparişlerde ÜCRETSİZ küresel kargo'
                  : 'FREE worldwide shipping on orders over £50 / ₺1,500'}
              </span>
            </div>

            <div className="topbar-right">
              <div className="topbar-switchers">
                <button
                  type="button"
                  onClick={() => setCurrency(currency === 'GBP' ? 'TRY' : 'GBP')}
                  className="topbar-toggle-btn"
                  title={activeLang === 'tr' ? 'Para birimini değiştir' : 'Change currency'}
                >
                  {isCurrHydrated ? (currency === 'GBP' ? '£ GBP' : '₺ TRY') : '£ GBP'}
                </button>
                <button
                  type="button"
                  onClick={() => setLang(activeLang === 'tr' ? 'en' : 'tr')}
                  className="topbar-toggle-btn active"
                  title={activeLang === 'tr' ? 'Switch to English' : 'Türkçeye geç'}
                >
                  {activeLang === 'tr' ? 'TR' : 'EN'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 2. MAIN STICKY HEADER ==================== */}
      <header className={`header-wrapper ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="container-custom">
          <div className="header-container">
            {/* Brand Logo */}
            <div className="header-logo-col">
              <PegasusLogo size="md" />
            </div>

            {/* Desktop Navigation */}
            <nav className="header-nav-col hide-on-tablet" aria-label="Main Navigation">
              <ul className="nav-menu">
                <li className="nav-link-item">
                  <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>
                    {activeLang === 'tr' ? 'ANA SAYFA' : 'HOME'}
                  </Link>
                </li>

                <li className="nav-link-item">
                  <Link href="/store" className={`nav-link ${pathname.startsWith('/store') ? 'active' : ''}`}>
                    {activeLang === 'tr' ? 'KİTAPLAR' : 'BOOKSTORE'}
                  </Link>
                </li>

                {/* Mega Menu Trigger for Publishing Services */}
                <li
                  className="nav-link-item has-megamenu"
                  onMouseEnter={handleMegaMenuMouseEnter}
                  onMouseLeave={handleMegaMenuMouseLeave}
                >
                  <Link
                    href="/services"
                    className={`nav-link ${pathname.startsWith('/services') ? 'active' : ''}`}
                  >
                    <span>{activeLang === 'tr' ? 'YAYINCILIK HİZMETLERİ' : 'PUBLISHING SERVICES'}</span>
                    <ChevronDown size={14} style={{ opacity: 0.7 }} />
                  </Link>
                </li>

                <li className="nav-link-item">
                  <Link href="/authors" className={`nav-link ${pathname === '/authors' ? 'active' : ''}`}>
                    {activeLang === 'tr' ? 'YAZARLAR' : 'AUTHORS'}
                  </Link>
                </li>

                <li className="nav-link-item">
                  <Link href="/about" className={`nav-link ${pathname === '/about' ? 'active' : ''}`}>
                    {activeLang === 'tr' ? 'HAKKIMIZDA' : 'ABOUT'}
                  </Link>
                </li>

                <li className="nav-link-item">
                  <Link href="/contact" className={`nav-link ${pathname === '/contact' ? 'active' : ''}`}>
                    {activeLang === 'tr' ? 'İLETİŞİM' : 'CONTACT'}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Header Right Actions */}
            <div className="header-actions">
              <Link href="/store" className="header-icon-btn hide-on-mobile" title={activeLang === 'tr' ? 'Arama' : 'Search'}>
                <Search size={17} />
              </Link>

              <button
                type="button"
                className="header-icon-btn"
                onClick={toggleCart}
                aria-label="Shopping Bag"
              >
                <ShoppingBag size={18} />
                {isCartHydrated && totalCount > 0 && (
                  <span className="cart-count-badge">{totalCount}</span>
                )}
              </button>

              <Link href="/consultation" className="btn btn-gold-outline btn-sm hide-on-tablet">
                {activeLang === 'tr' ? 'ÜCRETSİZ DANIŞMANLIK' : 'FREE CONSULTATION'}
              </Link>

              <button
                type="button"
                className="header-icon-btn mobile-menu-btn"
                onClick={() => setIsMobileDrawerOpen(true)}
                aria-label="Open Menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Mega Menu Overlay (Positioned to header-wrapper) */}
        {isMegaMenuOpen && (
          <div
            className="mega-menu-overlay"
            role="region"
            aria-label="Publishing Services Menu"
            onMouseEnter={handleMegaMenuMouseEnter}
            onMouseLeave={handleMegaMenuMouseLeave}
          >
            <div className="container-custom">
              <div className="mega-menu-grid">
                {publishingServices.map((srv) => (
                  <Link
                    key={srv.id}
                    href={`/services/${srv.slug}`}
                    className="mega-service-item"
                  >
                    <div className="mega-service-icon">
                      {serviceIconsMap[srv.icon] || <BookOpen size={20} />}
                    </div>
                    <div>
                      <h4 className="mega-service-title">{srv.title[activeLang] || srv.title.tr}</h4>
                      <p className="mega-service-desc">{srv.shortDescription[activeLang] || srv.shortDescription.tr}</p>
                      <span className="mega-service-price">
                        {activeLang === 'tr' ? 'Başlangıç: ' : 'From: '}
                        {isCurrHydrated ? formatPrice(srv.startingPriceGBP, srv.startingPriceTRY) : `£${srv.startingPriceGBP}`}
                      </span>
                    </div>
                  </Link>
                ))}

                {/* Promo Action Box */}
                <div className="mega-promo-box">
                  <div>
                    <h4 className="mega-promo-title">
                      {activeLang === 'tr' ? 'El Yazmanızı Değerlendirelim' : 'Manuscript Appraisal'}
                    </h4>
                    <p className="mega-promo-desc">
                      {activeLang === 'tr'
                        ? 'Eserinizi Londra editörlerimiz incelesin, 48 saat içinde yayın teklifinizi hazırlayalım.'
                        : 'Our London editorial team will review your manuscript and prepare a tailored publishing proposal within 48 hours.'}
                    </p>
                  </div>
                  <Link href="/manuscript" className="btn btn-gold btn-sm">
                    {activeLang === 'tr' ? 'DOSYA GÖNDER' : 'SUBMIT MANUSCRIPT'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
      />
    </>
  );
}
