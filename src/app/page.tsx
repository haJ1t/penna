'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage, useCurrency } from '../context';
import { publishingServices } from '../data/services';
import { books, Book, BookGenre, genresList } from '../data/books';
import { authorTestimonials, readerReviews } from '../data/reviews';
import { ServiceCard } from '../components/publishing/ServiceCard';
import { PublishingSteps } from '../components/publishing/PublishingSteps';
import { CostCalculator } from '../components/publishing/CostCalculator';
import { BookCard } from '../components/store/BookCard';
import { QuickViewModal } from '../components/store/QuickViewModal';
import { PegasusLogo } from '../components/layout/PegasusLogo';
import {
  Sparkles,
  BookOpen,
  ShieldCheck,
  Award,
  Globe,
  ArrowRight,
  FileText,
  Calendar,
  Star,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Feather,
  Crown,
  Layers,
  Eye,
  Check,
  Truck,
  Heart,
  TrendingUp,
} from 'lucide-react';

export default function HomePage() {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, isHydrated: isCurrHydrated } = useCurrency();

  const activeLang = isLangHydrated ? lang : 'tr';

  // Bookstore Tab Filter State
  const [storeFilter, setStoreFilter] = useState<'all' | 'featured' | 'bestseller' | BookGenre>('all');

  // Testimonials Tab Filter State
  const [testimonialTab, setTestimonialTab] = useState<'author' | 'reader'>('author');

  // Quick View Modal State
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState<boolean>(false);

  const handleOpenQuickView = (book: Book) => {
    setQuickViewBook(book);
    setIsQuickViewOpen(true);
  };

  const handleCloseQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewBook(null);
  };

  // Filtered books for Store Showcase section
  const displayedBooks = useMemo(() => {
    if (storeFilter === 'all') return books.slice(0, 8);
    if (storeFilter === 'featured') return books.filter((b) => b.isFeatured).slice(0, 8);
    if (storeFilter === 'bestseller') return books.filter((b) => b.isBestseller).slice(0, 8);
    return books.filter((b) => b.genre === storeFilter).slice(0, 8);
  }, [storeFilter]);

  // Featured flagship book for Hero 3D presentation
  const heroBook = books.find((b) => b.id === 'penna-bk-001') || books[0];
  const heroBookTitle = heroBook.title[activeLang] || heroBook.title.tr || heroBook.title.en;

  // Selected testimonials based on tab
  const activeTestimonials = testimonialTab === 'author' ? authorTestimonials.slice(0, 3) : readerReviews.slice(0, 3);

  return (
    <div className="home-page-root">
      {/* =========================================================================
          SECTION 1: HERO BANNER (DUAL PILLARS & TRUST METRICS)
          ========================================================================= */}
      <section className="home-hero-section" aria-label="Penna Books Flagship Introduction">
        <div className="container-custom">
          <div className="hero-grid">
            {/* Left Column: Hero Content & CTAs */}
            <div className="hero-content-col">
              {/* Gold Prestige Badge */}
              <div className="hero-badge-wrap">
                <span className="hero-badge-dot" />
                <span className="hero-badge-text">
                  {t.hero.badge || (activeLang === 'tr' ? 'LONDRA & İSTANBUL PRESTİJ YAYINCILIK | MAYFAIR & NİŞANTAŞI' : 'LONDON & ISTANBUL PRESTIGE PUBLISHING | MAYFAIR & NİŞANTAŞI')}
                </span>
              </div>

              {/* Main Luxury Headline */}
              <h1 className="hero-title-main serif-title">
                {t.hero.title || (activeLang === 'tr' ? 'Edebi Eserinizi' : 'Bring Your Literary Masterpiece')}
                {' '}
                <span className="gold-gradient-text">
                  {t.hero.titleHighlight || (activeLang === 'tr' ? 'Dünya Sahnesine Taşıyın' : 'to the World Stage')}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="hero-subtitle-text">
                {t.hero.subtitle ||
                  (activeLang === 'tr'
                    ? 'Mayfair editoryal titizliği, altın varaklı lüks ciltçilik ve 140+ ülkede küresel kitapçı dağıtımını birleştiren bağımsız yayınevi ve kitaplık. Telif gelirlerinizin %100’ü sizde kalır.'
                    : 'Prestige independent publishing house and bookstore uniting London editorial mastery with timeless bookcraft. Retain 100% of your royalties with worldwide distribution.')}
              </p>

              {/* Dual Primary CTAs */}
              <div className="hero-cta-wrap">
                <Link
                  href="/manuscript"
                  className="btn btn-gold hero-btn-primary"
                  id="hero-submit-manuscript-btn"
                >
                  <FileText size={18} />
                  <span>{t.hero.ctaPublish || (activeLang === 'tr' ? 'Taslak Gönderin' : 'Submit Manuscript')}</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/store"
                  className="btn btn-outline-gold hero-btn-secondary"
                  id="hero-explore-store-btn"
                >
                  <BookOpen size={18} />
                  <span>{t.hero.ctaStore || (activeLang === 'tr' ? 'Kitaplığı Keşfet' : 'Explore Bookstore')}</span>
                </Link>

                <Link
                  href="/consultation"
                  className="hero-consult-link"
                  id="hero-consultation-link"
                >
                  <Calendar size={15} style={{ color: 'var(--gold-primary)' }} />
                  <span>{t.hero.ctaConsultation || (activeLang === 'tr' ? '30 Dk Ücretsiz Danışmanlık' : '30-Min Free Consultation')}</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Live Trust Metrics Strip */}
              <div className="hero-metrics-strip" role="region" aria-label="Key Publishing Metrics">
                <div className="hero-metric-item">
                  <span className="hero-metric-num gold-gradient-text">
                    {t.hero.stats?.booksPublished || '500+'}
                  </span>
                  <span className="hero-metric-label">
                    {t.hero.stats?.booksPublishedLabel || (activeLang === 'tr' ? 'Yayınlanan Prestij Eser' : 'Books Published')}
                  </span>
                </div>

                <div className="hero-metric-item">
                  <span className="hero-metric-num gold-gradient-text">
                    {t.hero.stats?.authorRoyalty || '%100'}
                  </span>
                  <span className="hero-metric-label">
                    {t.hero.stats?.authorRoyaltyLabel || (activeLang === 'tr' ? 'Yazar Telif Koruma' : 'Author Royalty Retained')}
                  </span>
                </div>

                <div className="hero-metric-item">
                  <span className="hero-metric-num gold-gradient-text">
                    {t.hero.stats?.globalReach || '140+'}
                  </span>
                  <span className="hero-metric-label">
                    {t.hero.stats?.globalReachLabel || (activeLang === 'tr' ? 'Küresel Ülkede Dağıtım' : 'Countries Global Reach')}
                  </span>
                </div>

                <div className="hero-metric-item">
                  <span className="hero-metric-num gold-gradient-text">
                    {t.hero.stats?.satisfaction || '4.9/5'}
                  </span>
                  <span className="hero-metric-label">
                    {t.hero.stats?.satisfactionLabel || (activeLang === 'tr' ? 'Yazar & Okur Memnuniyeti' : 'Author & Reader Rating')}
                  </span>
                </div>
              </div>

              {/* Trust Accreditations Row */}
              <div className="hero-trust-row">
                <div className="hero-trust-badge">
                  <Award size={15} />
                  <span>{t.hero.trustBadge1 || 'Nielsen UK & British Library Legal Deposit'}</span>
                </div>
                <div className="hero-trust-badge">
                  <Globe size={15} />
                  <span>{t.hero.trustBadge2 || 'Amazon KDP & IngramSpark Global Network'}</span>
                </div>
                <div className="hero-trust-badge">
                  <ShieldCheck size={15} />
                  <span>{t.hero.trustBadge3 || 'London Mayfair Registered: No. 14892011'}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Stage (3D Flagship Presentation) */}
            <div className="hero-stage-col">
              <div className="hero-stage-card">
                <div className="hero-stage-glow" aria-hidden="true" />

                <div className="hero-stage-book-wrap">
                  <div className="hero-stage-award-badge">
                    <Sparkles size={12} />
                    <span>{activeLang === 'tr' ? '2025 Yılın Edebi Kurgu Ödülü' : '2025 International Fiction Award'}</span>
                  </div>

                  <div className="hero-stage-book-3d">
                    <div className="hero-stage-book-spine" />
                    <img
                      src={heroBook.coverImage}
                      alt={heroBookTitle}
                      className="hero-stage-book-img"
                    />
                  </div>
                </div>

                <div className="hero-stage-info">
                  <h3 className="hero-stage-book-title serif-title">{heroBookTitle}</h3>
                  <p className="hero-stage-book-author">{heroBook.author}</p>

                  <div className="hero-stage-actions">
                    <button
                      type="button"
                      className="btn btn-gold btn-sm"
                      onClick={() => handleOpenQuickView(heroBook)}
                      aria-label={`Quick view ${heroBookTitle}`}
                    >
                      <Eye size={14} />
                      <span>{t.storeSection.quickView || (activeLang === 'tr' ? 'Hızlı İncele' : 'Quick View')}</span>
                    </button>

                    <Link
                      href={`/books/${heroBook.slug}`}
                      className="btn btn-outline-gold btn-sm"
                    >
                      <span>{t.storeSection.viewDetails || (activeLang === 'tr' ? 'Detaylar' : 'Details')}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: PUBLISHING SERVICES SHOWCASE (LONDON BOOK PUBLISHER PILLAR)
          ========================================================================= */}
      <section className="home-services-section section-padding" aria-label="Publishing Services Showcase">
        <div className="container-custom">
          {/* Section Header */}
          <div className="home-section-header">
            <div className="home-section-badge">
              <Crown size={14} className="text-gold" />
              <span>{t.servicesSection.badge || (activeLang === 'tr' ? 'PRESTİJ YAYINCILIK HİZMETLERİ' : 'PRESTIGE PUBLISHING SUITE')}</span>
            </div>

            <h2 className="home-section-title serif-title">
              {t.servicesSection.title || (activeLang === 'tr' ? 'Londra Standartlarında' : 'Bespoke Publishing at')}
              {' '}
              <span className="gold-gradient-text">
                {t.servicesSection.titleHighlight || (activeLang === 'tr' ? 'Bağımsız Yayıncılık' : 'London Excellence')}
              </span>
            </h2>

            <p className="home-section-subtitle">
              {t.servicesSection.subtitle ||
                (activeLang === 'tr'
                  ? 'Gelişimsel editörlükten altın varak kapak tasarımına, Amazon KDP lansmanından 140+ ülkede fiziki kitapçı dağıtımına kadar yazarlık yolculuğunuzun tüm aşamaları tek çatı altında.'
                  : 'Comprehensive publishing solutions from developmental editing and custom cloth binding to global Amazon KDP mastery and international distribution.')}
            </p>
          </div>

          {/* 6 Core Publishing Services Grid */}
          <div className="home-services-grid">
            {publishingServices.slice(0, 6).map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                featured={index === 0 || index === 1}
              />
            ))}
          </div>

          {/* Guarantees Bar & View All Services Action */}
          <div className="home-services-bottom-bar">
            <div className="home-guarantees-bar">
              <div className="home-guarantee-item">
                <ShieldCheck size={16} />
                <span>{activeLang === 'tr' ? '%100 Telif & Fikri Mülkiyet Sizde' : '100% Author Royalties Retained'}</span>
              </div>
              <div className="home-guarantee-sep" aria-hidden="true" />
              <div className="home-guarantee-item">
                <Award size={16} />
                <span>{activeLang === 'tr' ? 'Nielsen UK & TR Resmi ISBN / Legal Deposit' : 'Official Nielsen UK & TR ISBN'}</span>
              </div>
              <div className="home-guarantee-sep" aria-hidden="true" />
              <div className="home-guarantee-item">
                <Globe size={16} />
                <span>{activeLang === 'tr' ? 'Amazon, Waterstones & 140+ Ülke Dağıtımı' : 'Amazon & 140+ Countries Network'}</span>
              </div>
            </div>

            <Link
              href="/services"
              className="btn btn-outline-gold"
              id="home-view-all-services-btn"
            >
              <span>{t.servicesSection.viewAllServices || (activeLang === 'tr' ? 'Tüm Yayıncılık Hizmetlerini ve Paketleri Gör' : 'Explore All Publishing Services & Packages')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: 7-STEP PUBLISHING PATHWAY (INTERACTIVE ROADMAP)
          ========================================================================= */}
      <section className="home-process-section section-padding-sm" aria-label="7-Step Publishing Pathway">
        <div className="container-custom">
          <PublishingSteps showCTA={false} />
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FEATURED BOOKSTORE CATALOG GRID (BOOKSTORE LONDON PILLAR)
          ========================================================================= */}
      <section className="home-store-section section-padding" aria-label="Featured Bookstore Catalog">
        <div className="container-custom">
          {/* Section Header */}
          <div className="home-section-header">
            <div className="home-section-badge">
              <BookOpen size={14} className="text-gold" />
              <span>{t.storeSection.badge || (activeLang === 'tr' ? 'PENNA KİTAPLIK KOLEKSİYONU' : 'THE BOOKSTORE COLLECTION')}</span>
            </div>

            <h2 className="home-section-title serif-title">
              {t.storeSection.title || (activeLang === 'tr' ? 'Koleksiyonluk ve Çağdaş' : 'Collector Editions &')}
              {' '}
              <span className="gold-gradient-text">
                {t.storeSection.titleHighlight || (activeLang === 'tr' ? 'Seçkin Eserler' : 'Contemporary Masterpieces')}
              </span>
            </h2>

            <p className="home-section-subtitle">
              {t.storeSection.subtitle ||
                (activeLang === 'tr'
                  ? 'Londra ve İstanbul edebi kurulunun titizlikle seçtiği tarihi romanlar, felsefe monografileri, iki dilli şiir derlemeleri ve sanat kitapları.'
                  : 'Curated historical fiction, philosophical inquiries, bilingual poetry folios, and art monographs crafted with archival permanence.')}
            </p>
          </div>

          {/* Interactive Genre & Status Filter Tabs */}
          <div className="home-store-filter-tabs" role="tablist" aria-label="Bookstore category filter">
            <button
              type="button"
              role="tab"
              aria-selected={storeFilter === 'all'}
              className={`home-store-tab-btn ${storeFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setStoreFilter('all')}
            >
              {t.storeSection.allGenres || (activeLang === 'tr' ? 'Tümü' : 'All Titles')}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={storeFilter === 'featured'}
              className={`home-store-tab-btn ${storeFilter === 'featured' ? 'is-active' : ''}`}
              onClick={() => setStoreFilter('featured')}
            >
              <Sparkles size={13} style={{ display: 'inline', marginRight: '4px' }} />
              {activeLang === 'tr' ? 'Öne Çıkanlar' : 'Featured'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={storeFilter === 'bestseller'}
              className={`home-store-tab-btn ${storeFilter === 'bestseller' ? 'is-active' : ''}`}
              onClick={() => setStoreFilter('bestseller')}
            >
              <Crown size={13} style={{ display: 'inline', marginRight: '4px' }} />
              {t.storeSection.bestseller || (activeLang === 'tr' ? 'Çok Satanlar' : 'Bestsellers')}
            </button>

            {genresList.map((g) => {
              const label = (t.storeSection as Record<string, string>)[g.labelKey] || g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={storeFilter === g.key}
                  className={`home-store-tab-btn ${storeFilter === g.key ? 'is-active' : ''}`}
                  onClick={() => setStoreFilter(g.key)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Books Responsive Grid */}
          <div className="home-books-grid">
            {displayedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onQuickView={handleOpenQuickView}
                featured={book.isFeatured}
              />
            ))}
          </div>

          {/* Bottom Action: Link to Full Store Catalog */}
          <div className="home-store-cta-box">
            <Link
              href="/store"
              className="btn btn-gold"
              id="home-explore-full-store-btn"
            >
              <BookOpen size={16} />
              <span>{t.storeSection.viewFullCatalog || (activeLang === 'tr' ? 'Tüm Kitap Kataloğunu Keşfedin' : 'Explore Full Bookstore Catalog')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: INTERACTIVE PUBLISHING COST CALCULATOR
          ========================================================================= */}
      <section className="home-calculator-section section-padding-sm" aria-label="Publishing Cost Estimator">
        <div className="container-custom">
          <CostCalculator />
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: AUTHOR TESTIMONIALS & PUBLISHER GUARANTEES
          ========================================================================= */}
      <section className="home-testimonials-section section-padding" aria-label="Author Testimonials and Guarantees">
        <div className="container-custom">
          {/* Section Header */}
          <div className="home-section-header">
            <div className="home-section-badge">
              <Star size={14} className="text-gold" />
              <span>{t.testimonialsSection.badge || (activeLang === 'tr' ? 'YAZAR & OKUR DENEYİMLERİ' : 'AUTHOR & COLLECTOR VOICES')}</span>
            </div>

            <h2 className="home-section-title serif-title">
              {t.testimonialsSection.title || (activeLang === 'tr' ? 'Edebi Başarı' : 'Real Literary Stories &')}
              {' '}
              <span className="gold-gradient-text">
                {t.testimonialsSection.titleHighlight || (activeLang === 'tr' ? 'Hikâyeleri ve Yorumlar' : 'Collector Acclaim')}
              </span>
            </h2>

            <p className="home-section-subtitle">
              {t.testimonialsSection.subtitle ||
                (activeLang === 'tr'
                  ? 'PENNA etiketiyle eserini dünyaya duyuran yazarlarımızın ve kitaplığımızdan koleksiyon oluşturan kitapseverlerin gerçek deneyimleri.'
                  : 'Unfiltered experiences from authors who achieved global bestseller status and collectors treasuring our bespoke editions.')}
            </p>
          </div>

          {/* Toggle Switcher: Author Testimonials vs Reader Reviews */}
          <div className="testimonials-toggle-bar" role="tablist" aria-label="Testimonial type filter">
            <button
              type="button"
              role="tab"
              aria-selected={testimonialTab === 'author'}
              className={`testimonials-toggle-btn ${testimonialTab === 'author' ? 'is-active' : ''}`}
              onClick={() => setTestimonialTab('author')}
            >
              <Feather size={15} style={{ color: 'var(--gold-primary)' }} />
              <span>{activeLang === 'tr' ? 'Yazar Deneyimleri (%100 Doğrulanmış)' : 'Author Experiences (Verified)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={testimonialTab === 'reader'}
              className={`testimonials-toggle-btn ${testimonialTab === 'reader' ? 'is-active' : ''}`}
              onClick={() => setTestimonialTab('reader')}
            >
              <BookOpen size={15} style={{ color: 'var(--gold-primary)' }} />
              <span>{activeLang === 'tr' ? 'Okur & Koleksiyoner Yorumları' : 'Reader & Collector Reviews'}</span>
            </button>
          </div>

          {/* 3 Featured Testimonial Cards Grid */}
          <div className="testimonials-grid">
            {activeTestimonials.map((item) => {
              const authorTitle = item.authorTitle[activeLang] || item.authorTitle.tr;
              const serviceUsed = item.serviceUsed[activeLang] || item.serviceUsed.tr;
              const reviewText = item.content[activeLang] || item.content.tr;

              return (
                <article key={item.id} className="testimonial-card-item">
                  <div className="testimonial-card-top">
                    {/* 5-Star Rating */}
                    <div className="testimonial-rating-stars">
                      {[...Array(item.rating)].map((_, s) => (
                        <Star key={s} size={15} fill="var(--gold-primary)" stroke="var(--gold-primary)" />
                      ))}
                    </div>

                    {/* Service Used Badge */}
                    <div className="testimonial-service-tag">{serviceUsed}</div>

                    {/* Quote Body */}
                    <blockquote className="testimonial-quote-body">
                      "{reviewText}"
                    </blockquote>
                  </div>

                  {/* Author Block */}
                  <div className="testimonial-author-block">
                    <img
                      src={item.avatar || '/images/authors/author-review-1.svg'}
                      alt={item.authorName}
                      className="testimonial-author-avatar-img"
                    />
                    <div className="testimonial-author-details">
                      <div className="testimonial-author-name-row">
                        <span className="testimonial-author-name">{item.authorName}</span>
                        {item.verified && (
                          <span title="Verified Author / Reader" style={{ display: 'inline-flex', alignItems: 'center' }}>
                            <CheckCircle2 size={14} className="testimonial-verified-badge-icon" />
                          </span>
                        )}
                      </div>
                      <span className="testimonial-author-role">{authorTitle}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4 Core Publisher Guarantees Cards Grid */}
          <div className="guarantees-cards-grid">
            <div className="guarantee-box-card">
              <div className="guarantee-box-icon-wrap">
                <ShieldCheck size={22} />
              </div>
              <h4 className="guarantee-box-title">
                {activeLang === 'tr' ? '%100 Yazar Telifi & Hak Koruma' : '100% Author Royalties & Rights'}
              </h4>
              <p className="guarantee-box-desc">
                {activeLang === 'tr'
                  ? 'Eserinizin tüm telif gelirleri, fikri mülkiyeti ve film/çeviri hakları daima size aittir.'
                  : 'You retain complete ownership of your copyright, digital rights, and 100% of earned royalties.'}
              </p>
            </div>

            <div className="guarantee-box-card">
              <div className="guarantee-box-icon-wrap">
                <Award size={22} />
              </div>
              <h4 className="guarantee-box-title">
                {activeLang === 'tr' ? 'Nielsen UK & TR Resmi ISBN' : 'Official Nielsen ISBN & Legal Deposit'}
              </h4>
              <p className="guarantee-box-desc">
                {activeLang === 'tr'
                  ? 'British Library yasal depozito tescili ve Nielsen UK uluslararası kitap veri tabanı kaydı.'
                  : 'British Library legal deposit and official Nielsen UK international cataloging.'}
              </p>
            </div>

            <div className="guarantee-box-card">
              <div className="guarantee-box-icon-wrap">
                <Globe size={22} />
              </div>
              <h4 className="guarantee-box-title">
                {activeLang === 'tr' ? '140+ Ülkede Küresel Dağıtım' : 'Global Distribution in 140+ Countries'}
              </h4>
              <p className="guarantee-box-desc">
                {activeLang === 'tr'
                  ? 'Amazon UK/US, IngramSpark, Waterstones ve Barnes & Noble raflarında anında satış.'
                  : 'Live availability across Amazon UK/US, Waterstones, Barnes & Noble, and IngramSpark.'}
              </p>
            </div>

            <div className="guarantee-box-card">
              <div className="guarantee-box-icon-wrap">
                <Crown size={22} />
              </div>
              <h4 className="guarantee-box-title">
                {activeLang === 'tr' ? 'Mayfair & Nişantaşı Edebi Kurul' : 'Mayfair & Nişantaşı Editorial Mentorship'}
              </h4>
              <p className="guarantee-box-desc">
                {activeLang === 'tr'
                  ? 'Kıdemli edebiyat editörlerimizle dosyanızın her satırında birebir edebi usta işçiliği.'
                  : 'Dedicated senior editors and bespoke cover artisans guiding every milestone of your release.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FREE STRATEGY CONSULTATION & MANUSCRIPT CTA BANNER
          ========================================================================= */}
      <section className="home-cta-banner-section section-padding" aria-label="Consultation Booking Call to Action">
        <div className="container-custom">
          <div className="home-cta-banner-card">
            <div className="cta-banner-glow-orb" aria-hidden="true" />

            <div className="cta-banner-content">
              {/* Pegasus Seal */}
              <div className="cta-banner-pegasus-seal">
                <Crown size={28} />
              </div>

              {/* Title */}
              <h2 className="cta-banner-title serif-title">
                {t.ctaSection.title || (activeLang === 'tr' ? 'Eserinizi Dünya Raflarında' : 'Ready to See Your Work in')}
                {' '}
                <span className="gold-gradient-text">
                  {t.ctaSection.titleHighlight || (activeLang === 'tr' ? 'Görmeye Hazır Mısınız?' : 'Global Bookstores?')}
                </span>
              </h2>

              {/* Subtitle */}
              <p className="cta-banner-subtitle">
                {t.ctaSection.subtitle ||
                  (activeLang === 'tr'
                    ? 'Londra Mayfair ve İstanbul Nişantaşı yayın danışmanlarımızla 30 dakikalık ücretsiz birebir strateji görüşmesi planlayın veya dosyanızı doğrudan editoryal kurula iletin.'
                    : 'Schedule a confidential 30-minute strategic consultation with our London and Istanbul editorial directors, or submit your manuscript for priority appraisal.')}
              </p>

              {/* Dual Action Buttons */}
              <div className="cta-banner-actions-group">
                <Link
                  href="/consultation"
                  className="btn btn-gold"
                  id="banner-book-consultation-btn"
                  style={{ padding: '0.95rem 2rem', fontSize: '0.96rem' }}
                >
                  <Calendar size={18} />
                  <span>{t.ctaSection.bookConsultationBtn || (activeLang === 'tr' ? 'Ücretsiz Danışmanlık Randevusu Alın' : 'Book Free Strategy Consultation')}</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/manuscript"
                  className="btn btn-outline-gold"
                  id="banner-submit-manuscript-btn"
                  style={{ padding: '0.95rem 2rem', fontSize: '0.96rem' }}
                >
                  <FileText size={18} />
                  <span>{t.ctaSection.submitManuscriptBtn || (activeLang === 'tr' ? 'Taslağınızı / Dosyanızı Gönderin' : 'Submit Your Manuscript')}</span>
                </Link>
              </div>

              {/* Footer Trust Info */}
              <div className="cta-banner-footer-info">
                <div className="cta-footer-info-item">
                  <Phone size={14} style={{ color: 'var(--gold-primary)' }} />
                  <span>
                    {activeLang === 'tr' ? 'Londra Doğrudan Danışma Hattı:' : 'London Editorial Line:'}{' '}
                    <a href="tel:+442079460912">+44 (0)20 7946 0912</a>
                  </span>
                </div>

                <div className="cta-footer-info-item">
                  <Mail size={14} style={{ color: 'var(--gold-primary)' }} />
                  <span>
                    {activeLang === 'tr' ? 'Yayın Kurulu E-posta:' : 'Editorial Board:'}{' '}
                    <a href="mailto:editorial@pennabooks.com">editorial@pennabooks.com</a>
                  </span>
                </div>

                <div className="cta-footer-info-item">
                  <CheckCircle2 size={14} style={{ color: 'var(--gold-primary)' }} />
                  <span>{t.ctaSection.responseGuarantee || (activeLang === 'tr' ? '48 Saat İçinde Resmi Editoryal Yanıt Garantisi' : 'Guaranteed 48-Hour Editorial Response')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: DUAL HEADQUARTERS & GLOBAL DISTRIBUTION FOOTPRINT
          ========================================================================= */}
      <section className="home-headquarters-section" aria-label="Headquarters and Distribution Footprint">
        <div className="container-custom">
          {/* Dual HQ Cards */}
          <div className="headquarters-grid">
            {/* London Mayfair Headquarters */}
            <div className="hq-office-card hq-card-item">
              <div>
                <div className="hq-card-header">
                  <span className="hq-card-badge">{t.footer.londonOfficeTitle}</span>
                  <MapPin size={18} style={{ color: 'var(--gold-primary)' }} />
                </div>
                <h3 className="hq-card-title serif-title">Mayfair, London HQ</h3>
                <p className="hq-card-address">{t.footer.londonOfficeAddress}</p>
              </div>

              <div className="hq-card-contact-row">
                <a href="tel:+442079460912" className="hq-contact-link">
                  <Phone size={13} />
                  <span>+44 (0)20 7946 0912</span>
                </a>
                <a href="mailto:london@pennabooks.com" className="hq-contact-link">
                  <Mail size={13} />
                  <span>london@pennabooks.com</span>
                </a>
              </div>
            </div>

            {/* Istanbul Nişantaşı Headquarters */}
            <div className="hq-office-card hq-card-item">
              <div>
                <div className="hq-card-header">
                  <span className="hq-card-badge">{t.footer.istanbulOfficeTitle}</span>
                  <MapPin size={18} style={{ color: 'var(--gold-primary)' }} />
                </div>
                <h3 className="hq-card-title serif-title">Nişantaşı, Istanbul HQ</h3>
                <p className="hq-card-address">{t.footer.istanbulOfficeAddress}</p>
              </div>

              <div className="hq-card-contact-row">
                <a href="tel:+902123456789" className="hq-contact-link">
                  <Phone size={13} />
                  <span>+90 212 345 67 89</span>
                </a>
                <a href="mailto:istanbul@pennabooks.com" className="hq-contact-link">
                  <Mail size={13} />
                  <span>istanbul@pennabooks.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Global Distribution Partners Bar */}
          <div className="distributors-showcase-bar">
            <h4 className="distributors-title">
              {activeLang === 'tr'
                ? 'KÜRESEL DAĞITIM VE KİTAPEVİ İŞ BİRLİKLERİ'
                : 'GLOBAL DISTRIBUTION & BOOKSELLER PARTNERS'}
            </h4>

            <div className="distributors-pills-row">
              <span className="distributor-pill">Amazon KDP &amp; Kindle</span>
              <span className="distributor-pill">IngramSpark Worldwide</span>
              <span className="distributor-pill">Waterstones UK</span>
              <span className="distributor-pill">Barnes &amp; Noble US</span>
              <span className="distributor-pill">British Library Legal Deposit</span>
              <span className="distributor-pill">Nielsen BookData</span>
              <span className="distributor-pill">Apple Books</span>
              <span className="distributor-pill">Kobo Rakuten</span>
              <span className="distributor-pill">Storytel Audio</span>
              <span className="distributor-pill">D&amp;R Kitap Kulübü</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          GLOBAL QUICK VIEW MODAL (FOR BOOKSTORE CARDS)
          ========================================================================= */}
      <QuickViewModal
        book={quickViewBook}
        isOpen={isQuickViewOpen}
        onClose={handleCloseQuickView}
      />
    </div>
  );
}
