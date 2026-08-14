'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { PegasusLogo } from './PegasusLogo';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Award,
  Globe,
} from 'lucide-react';

export function Footer() {
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterError(
        activeLang === 'tr'
          ? 'Lütfen geçerli bir e-posta adresi girin.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  return (
    <footer className="footer-root" role="contentinfo">
      {/* Top Gold Gradient Accent Line */}
      <div className="footer-top-accent" />

      <div className="container-custom">
        {/* 1. Newsletter Subscription Card */}
        <div className="footer-newsletter-card">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '0.5rem',
              }}
            >
              <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>
                PENNA LITERARY CIRCLE
              </span>
            </div>
            <h3
              className="serif-title"
              style={{ fontSize: '1.45rem', color: 'var(--text-white)', marginBottom: '0.4rem' }}
            >
              {t.footer.newsletterTitle}
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0, maxWidth: '520px' }}>
              {t.footer.newsletterDesc}
            </p>
          </div>

          <div>
            {newsletterSubmitted ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.9rem 1.25rem',
                  background: 'rgba(212, 175, 55, 0.12)',
                  border: '1px solid var(--gold-primary)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--gold-light)',
                }}
              >
                <CheckCircle2 size={20} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {t.footer.newsletterSuccess}
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="footer-newsletter-form">
                <div style={{ flex: 1, position: 'relative' }}>
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder={t.footer.newsletterPlaceholder}
                    className="input-luxury"
                    style={{
                      height: '46px',
                      fontSize: '0.88rem',
                      paddingLeft: '1rem',
                      paddingRight: '1rem',
                      borderColor: newsletterError ? '#ef4444' : undefined,
                    }}
                    required
                  />
                  {newsletterError && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-1.25rem',
                        left: '0.5rem',
                        fontSize: '0.72rem',
                        color: '#f87171',
                      }}
                    >
                      {newsletterError}
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn btn-gold"
                  style={{ height: '46px', padding: '0 1.5rem', flexShrink: 0 }}
                >
                  <span>{t.footer.newsletterBtn}</span>
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 2. Main Footer Multi-Columns Grid */}
        <div className="footer-columns-grid">
          {/* Column 1: Brand & Heritage */}
          <div>
            <PegasusLogo size="md" />

            <p
              style={{
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                marginTop: '1.1rem',
                marginBottom: '1.25rem',
              }}
            >
              {t.footer.description}
            </p>

            {/* Accreditations & Badges */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.76rem',
                  color: 'var(--gold-light)',
                }}
              >
                <Award size={14} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
                <span>Nielsen UK ISBN &amp; British Library Legal Deposit</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-dim)',
                }}
              >
                <ShieldCheck size={14} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
                <span>Companies House UK Reg: No. 14892011</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-dim)',
                }}
              >
                <Globe size={14} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
                <span>Amazon KDP, IngramSpark &amp; Waterstones Network</span>
              </div>
            </div>
          </div>

          {/* Column 2: Publishing Services */}
          <div>
            <h4 className="footer-col-title">{t.footer.publishingLinks}</h4>
            <ul className="footer-link-list">
              <li>
                <Link href="/services/book-publishing" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Kitap Yayıncılığı' : 'Book Publishing'}</span>
                </Link>
              </li>
              <li>
                <Link href="/services/amazon-kdp" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Amazon KDP Yayıncılığı' : 'Amazon KDP Mastery'}</span>
                </Link>
              </li>
              <li>
                <Link href="/services/editing-proofreading" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Editörlük ve Redaksiyon' : 'Editing & Proofreading'}</span>
                </Link>
              </li>
              <li>
                <Link href="/services/cover-design-formatting" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Kapak & Mizanpaj Tasarımı' : 'Cover Design & Typesetting'}</span>
                </Link>
              </li>
              <li>
                <Link href="/services/childrens-books" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Çocuk Kitabı Yayıncılığı' : 'Children’s Books'}</span>
                </Link>
              </li>
              <li>
                <Link href="/services/ghostwriting-memoir" className="footer-nav-link">
                  <span>{activeLang === 'tr' ? 'Hayalet Yazarlık & Biyografi' : 'Ghostwriting & Memoir'}</span>
                </Link>
              </li>
              <li>
                <Link href="/process" className="footer-nav-link" style={{ color: 'var(--gold-light)' }}>
                  <span>{t.nav.publishingProcess}</span>
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="footer-nav-link" style={{ color: 'var(--gold-light)' }}>
                  <span>{t.nav.costCalculator}</span>
                </Link>
              </li>
              <li>
                <Link href="/manuscript" className="footer-nav-link" style={{ color: 'var(--gold-light)' }}>
                  <span>{t.nav.submitManuscript}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links & Bookstore */}
          <div>
            <h4 className="footer-col-title">{t.footer.quickLinks}</h4>
            <ul className="footer-link-list">
              <li>
                <Link href="/store" className="footer-nav-link">
                  <span>{t.nav.bookstore}</span>
                </Link>
              </li>
              <li>
                <Link href="/store?genre=fiction" className="footer-nav-link">
                  <span>{t.storeSection.fiction}</span>
                </Link>
              </li>
              <li>
                <Link href="/store?genre=non-fiction" className="footer-nav-link">
                  <span>{t.storeSection.nonFiction}</span>
                </Link>
              </li>
              <li>
                <Link href="/store?genre=philosophy" className="footer-nav-link">
                  <span>{t.storeSection.philosophy}</span>
                </Link>
              </li>
              <li>
                <Link href="/authors" className="footer-nav-link">
                  <span>{t.nav.authors}</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-nav-link">
                  <span>{t.nav.about}</span>
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="footer-nav-link" style={{ color: 'var(--gold-light)' }}>
                  <span>{t.nav.bookConsultation}</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-nav-link">
                  <span>{t.nav.contact}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Dual Headquarters & Direct Contact */}
          <div>
            <h4 className="footer-col-title">
              {activeLang === 'tr' ? 'Merkez Ofislerimiz' : 'Headquarters'}
            </h4>

            {/* London HQ */}
            <div className="footer-office-card">
              <div className="footer-office-header">
                <MapPin size={14} />
                <span>{t.footer.londonOfficeTitle}</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>
                {t.footer.londonOfficeAddress}
              </p>
              <div style={{ marginTop: '0.35rem' }}>
                <a
                  href="tel:+442079460912"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--gold-light)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  <Phone size={11} />
                  <span>+44 (0)20 7946 0912</span>
                </a>
              </div>
            </div>

            {/* Istanbul HQ */}
            <div className="footer-office-card">
              <div className="footer-office-header">
                <MapPin size={14} />
                <span>{t.footer.istanbulOfficeTitle}</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>
                {t.footer.istanbulOfficeAddress}
              </p>
              <div style={{ marginTop: '0.35rem' }}>
                <a
                  href="tel:+902123456789"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--gold-light)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  <Phone size={11} />
                  <span>+90 212 345 67 89</span>
                </a>
              </div>
            </div>

            {/* Editorial Email */}
            <div style={{ marginTop: '0.75rem' }}>
              <a
                href="mailto:editorial@pennabooks.com"
                className="footer-nav-link"
                style={{ color: 'var(--gold-light)', fontSize: '0.82rem' }}
              >
                <Mail size={13} />
                <span>editorial@pennabooks.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3. Bottom Legal & Social Bar */}
        <div className="footer-bottom-bar">
          <div>
            <p style={{ margin: 0, fontSize: '0.78rem' }}>{t.footer.copyright}</p>
          </div>

          <div className="footer-legal-links">
            <Link href="/privacy" className="footer-legal-link">
              {t.footer.privacyPolicy}
            </Link>
            <span>•</span>
            <Link href="/terms" className="footer-legal-link">
              {t.footer.termsOfService}
            </Link>
            <span>•</span>
            <Link href="/royalty-policy" className="footer-legal-link">
              {t.footer.royaltyPolicy}
            </Link>
          </div>

          {/* Social Media Links with Inline SVG Icons */}
          <div className="footer-social-group" aria-label="Social Media Links">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Instagram"
              title="Penna Books on Instagram"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
              title="Penna Books on LinkedIn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            {/* Twitter / X */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Twitter / X"
              title="Penna Books on X"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Goodreads / Literature */}
            <a
              href="https://goodreads.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Goodreads"
              title="Penna Books on Goodreads"
            >
              <BookOpen size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
