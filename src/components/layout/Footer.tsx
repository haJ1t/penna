'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { PegasusLogo } from './PegasusLogo';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Award,
} from 'lucide-react';

export function Footer() {
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setNewsletterSubmitted(true);
  };

  return (
    <footer className="footer-wrapper" role="contentinfo">
      <div className="container-custom">
        <div className="footer-top-grid">
          {/* Col 1: Brand & Bio */}
          <div>
            <PegasusLogo size="md" />
            <p style={{ marginTop: '1.25rem', fontSize: '0.88rem', color: 'var(--text-silver)', lineHeight: 1.7, maxWidth: '340px' }}>
              {activeLang === 'tr'
                ? 'Mayfair editoryal titizliği ve İstanbul edebi kökleriyle dünya standartlarında basım, dağıtım ve yazar danışmanlığı.'
                : 'Uniting London Mayfair editorial mastery with global publishing and bespoke bookcraft.'}
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Publishing Services */}
          <div>
            <h4 className="footer-col-title">{activeLang === 'tr' ? 'Yayın Hizmetleri' : 'Publishing Services'}</h4>
            <ul className="footer-links-list">
              <li><Link href="/services/book-publishing">{activeLang === 'tr' ? 'Kitap Basımı & Dağıtım' : 'Book Publishing & Distribution'}</Link></li>
              <li><Link href="/services/amazon-kdp">{activeLang === 'tr' ? 'Amazon KDP & Kindle' : 'Amazon KDP & Kindle'}</Link></li>
              <li><Link href="/services/editing-proofreading">{activeLang === 'tr' ? 'Editörlük & Redaksiyon' : 'Proofreading & Editing'}</Link></li>
              <li><Link href="/services/cover-design-formatting">{activeLang === 'tr' ? 'Kapak & Mizanpaj' : 'Cover Design & Typesetting'}</Link></li>
              <li><Link href="/services/childrens-books">{activeLang === 'tr' ? 'Çocuk Kitapları' : "Children's Books"}</Link></li>
              <li><Link href="/services/ghostwriting">{activeLang === 'tr' ? 'Hayalet Yazarlık' : 'Ghostwriting'}</Link></li>
            </ul>
          </div>

          {/* Col 3: Bookstore & Corporate */}
          <div>
            <h4 className="footer-col-title">{activeLang === 'tr' ? 'Kitaplık & Kurumsal' : 'Bookstore & Corporate'}</h4>
            <ul className="footer-links-list">
              <li><Link href="/store">{activeLang === 'tr' ? 'Tüm Kitaplar' : 'All Books'}</Link></li>
              <li><Link href="/authors">{activeLang === 'tr' ? 'Yazarlarımız' : 'Our Authors'}</Link></li>
              <li><Link href="/process">{activeLang === 'tr' ? 'Yayın Süreci' : 'Publishing Journey'}</Link></li>
              <li><Link href="/calculator">{activeLang === 'tr' ? 'Maliyet Hesapla' : 'Cost Simulator'}</Link></li>
              <li><Link href="/about">{activeLang === 'tr' ? 'Hakkımızda' : 'About Us'}</Link></li>
              <li><Link href="/contact">{activeLang === 'tr' ? 'İletişim' : 'Contact'}</Link></li>
            </ul>
          </div>

          {/* Col 4: Locations & Offices */}
          <div>
            <h4 className="footer-col-title">{activeLang === 'tr' ? 'Ofislerimiz' : 'Headquarters'}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.84rem' }}>
              <div>
                <strong style={{ color: 'var(--text-white)', display: 'block', marginBottom: '0.2rem' }}>London Mayfair (UK):</strong>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem' }}>16 Northolt Rd, South Harrow, London HA2 0ER</p>
                <p style={{ margin: 0, color: 'var(--gold-light)', fontSize: '0.8rem' }}>Tel: +44 20 4615 6000</p>
              </div>
              <div>
                <strong style={{ color: 'var(--text-white)', display: 'block', marginBottom: '0.2rem' }}>İstanbul Nişantaşı (TR):</strong>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem' }}>Abdi İpekçi Cad. No: 42, Nişantaşı, İstanbul</p>
                <p style={{ margin: 0, color: 'var(--gold-light)', fontSize: '0.8rem' }}>Tel: +90 212 900 5000</p>
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem' }}>E-posta: info@pennabooks.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Brand Motto */}
        <div className="footer-bottom-bar">
          <div>
            <span>© {new Date().getFullYear()} PENNA BOOKS Ltd. {activeLang === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}</span>
          </div>

          <div className="footer-motto">
            {activeLang === 'tr'
              ? 'İYİ KİTAPLAR. GÜÇLÜ FİKİRLER. AYDINLIK YARINLAR.'
              : 'GREAT BOOKS. POWERFUL IDEAS. BRIGHT TOMORROWS.'}
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', color: 'var(--text-dim)' }}>
            <Link href="/privacy">{activeLang === 'tr' ? 'Gizlilik' : 'Privacy'}</Link>
            <Link href="/terms">{activeLang === 'tr' ? 'Kullanım Şartları' : 'Terms'}</Link>
            <Link href="/imprint">{activeLang === 'tr' ? 'Künye' : 'Imprint'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
