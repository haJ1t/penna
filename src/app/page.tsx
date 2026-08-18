'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage, useCurrency, useCart } from '../context';
import { publishingServices } from '../data/services';
import { books, Book, BookGenre } from '../data/books';
import { authorTestimonials } from '../data/reviews';
import { QuickViewModal } from '../components/store/QuickViewModal';
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Eye,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';

export default function HomePage() {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, isHydrated: isCurrHydrated } = useCurrency();
  const { addItem, openCart } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';

  // Bookstore Tab Filter State
  const [storeFilter, setStoreFilter] = useState<'all' | 'bestseller' | 'fiction' | 'philosophy' | 'history' | 'children'>('all');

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

  const handleAddToCart = (e: React.MouseEvent, book: Book) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(book, 'hardcover', 1);
    openCart();
  };

  // Filtered books
  const displayedBooks = useMemo(() => {
    if (storeFilter === 'all') return books.slice(0, 8);
    if (storeFilter === 'bestseller') return books.filter((b) => b.isBestseller).slice(0, 8);
    return books.filter((b) => b.genre === storeFilter).slice(0, 8);
  }, [storeFilter]);

  return (
    <div className="home-page-root">
      {/* =========================================================================
          SECTION 1: EDITORIAL HERO BANNER (MATCHING WHATSAPP CONCEPT 1)
          ========================================================================= */}
      <section className="hero-editorial-section" aria-label="Penna Books Main Introduction">
        {/* Background Ethereal Smoke Image Layer */}
        <div className="hero-bg-image" />

        <div className="container-custom">
          <div className="hero-grid-layout">
            {/* Left Content Column */}
            <div className="hero-editorial-content">
              <div className="hero-pretitle-badge">
                <span className="hero-pretitle-line" />
                <span>
                  {activeLang === 'tr'
                    ? 'LONDRA & İSTANBUL PRESTİJ YAYINCILIK'
                    : 'PRESTIGE LONDON & ISTANBUL PUBLISHING HOUSE'}
                </span>
              </div>

              <h1 className="hero-editorial-title">
                {activeLang === 'tr' ? (
                  <>
                    İYİ KİTAPLAR<br />
                    ZİHNİ AÇAR,<br />
                    <span className="gold-highlight">HAYATI DEĞİŞTİRİR.</span>
                  </>
                ) : (
                  <>
                    GOOD BOOKS<br />
                    OPEN MINDS,<br />
                    <span className="gold-highlight">TRANSFORM LIVES.</span>
                  </>
                )}
              </h1>

              <p className="hero-editorial-desc">
                {activeLang === 'tr'
                  ? 'Penna Books; edebi titizliği, altın varaklı koleksiyon ciltçiliğini ve küresel Amazon/İngiltere dağıtımını bir araya getiren bağımsız bir yayınevi ve edebi mabettir.'
                  : 'Penna Books is an independent London and Istanbul publishing house uniting editorial distinction, bespoke bookcraft, and global distribution.'}
              </p>

              <div className="hero-editorial-buttons">
                <Link href="#store" className="btn btn-gold btn-lg">
                  {activeLang === 'tr' ? 'KEŞFET' : 'EXPLORE'}
                  <ArrowRight size={16} />
                </Link>
                <Link href="/manuscript" className="btn btn-white-outline btn-lg">
                  {activeLang === 'tr' ? 'DOSYA GÖNDER' : 'SUBMIT MANUSCRIPT'}
                </Link>
              </div>

              {/* Trust Metrics */}
              <div className="hero-trust-row">
                <div className="hero-trust-item">
                  <span className="hero-trust-number">500+</span>
                  <span className="hero-trust-label">
                    {activeLang === 'tr' ? 'Yayınlanan Eser' : 'Published Titles'}
                  </span>
                </div>
                <div className="hero-trust-item">
                  <span className="hero-trust-number">%100</span>
                  <span className="hero-trust-label">
                    {activeLang === 'tr' ? 'Yazar Telifi' : 'Author Royalties'}
                  </span>
                </div>
                <div className="hero-trust-item">
                  <span className="hero-trust-number">140+</span>
                  <span className="hero-trust-label">
                    {activeLang === 'tr' ? 'Ülke Dağıtımı' : 'Global Distribution'}
                  </span>
                </div>
                <div className="hero-trust-item">
                  <span className="hero-trust-number">4.9 / 5</span>
                  <span className="hero-trust-label">
                    {activeLang === 'tr' ? 'Yazar Memnuniyeti' : 'Author Satisfaction'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Physical Luxury Hardcover Showcase */}
            <div className="hero-book-showcase-wrap">
              <div className="hero-book-card-frame">
                <img
                  src="/images/luxury-hardcover-edition.jpg"
                  alt="PENNA BOOKS Luxury Collector Edition Hardcover"
                />
                <div className="hero-book-caption">
                  <div>
                    <span className="badge-gold" style={{ fontSize: '0.65rem' }}>
                      COLLECTOR'S EDITION
                    </span>
                    <h4 className="serif-title text-white" style={{ fontSize: '1rem', marginTop: '0.35rem' }}>
                      {activeLang === 'tr' ? 'Özel Deri Cilt & Altın Varak Baskı' : 'Bespoke Cloth & Gold Gilded Edition'}
                    </h4>
                  </div>
                  <Link href="/manuscript" className="btn btn-gold btn-sm">
                    {activeLang === 'tr' ? 'YAYINLATIN' : 'PUBLISH'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CURATED BOOKSTORE CATALOGUE (BOOKSTORE LONDON MODEL)
          ========================================================================= */}
      <section id="store" className="section-padding store-showcase-section" aria-label="Curated Book Catalog">
        <div className="container-custom">
          <div className="section-header-editorial">
            <div className="section-title-wrap">
              <h2>{activeLang === 'tr' ? 'Öne Çıkan Kitaplar' : 'Featured Bookstore'}</h2>
              <p>{activeLang === 'tr' ? 'Seçkin edebiyat, tarih, felsefe ve sanat başyapıtları.' : 'Curated masterworks of literature, history, philosophy, and art.'}</p>
            </div>
            <Link href="/store" className="btn btn-gold-outline btn-sm">
              {activeLang === 'tr' ? 'TÜM KİTAPLARI GÖR' : 'VIEW ALL BOOKS'}
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="store-filter-pills">
            <button
              className={`filter-pill-btn ${storeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStoreFilter('all')}
            >
              {activeLang === 'tr' ? 'Tümü' : 'All Titles'}
            </button>
            <button
              className={`filter-pill-btn ${storeFilter === 'bestseller' ? 'active' : ''}`}
              onClick={() => setStoreFilter('bestseller')}
            >
              {activeLang === 'tr' ? 'Çok Satanlar' : 'Bestsellers'}
            </button>
            <button
              className={`filter-pill-btn ${storeFilter === 'fiction' ? 'active' : ''}`}
              onClick={() => setStoreFilter('fiction')}
            >
              {activeLang === 'tr' ? 'Edebiyat & Kurgu' : 'Fiction'}
            </button>
            <button
              className={`filter-pill-btn ${storeFilter === 'philosophy' ? 'active' : ''}`}
              onClick={() => setStoreFilter('philosophy')}
            >
              {activeLang === 'tr' ? 'Felsefe' : 'Philosophy'}
            </button>
            <button
              className={`filter-pill-btn ${storeFilter === 'history' ? 'active' : ''}`}
              onClick={() => setStoreFilter('history')}
            >
              {activeLang === 'tr' ? 'Tarih' : 'History'}
            </button>
            <button
              className={`filter-pill-btn ${storeFilter === 'children' ? 'active' : ''}`}
              onClick={() => setStoreFilter('children')}
            >
              {activeLang === 'tr' ? 'Çocuk Kitapları' : "Children's"}
            </button>
          </div>

          {/* Books Grid */}
          <div className="books-editorial-grid">
            {displayedBooks.map((book) => {
              const title = book.title[activeLang] || book.title.tr || book.title.en;
              const formattedPrice = isCurrHydrated
                ? formatPrice(book.priceGBP, book.priceTRY)
                : `£${book.priceGBP.toFixed(2)}`;

              return (
                <article key={book.id} className="book-card-item">
                  <div className="book-card-cover-wrap">
                    <img src={book.coverImage} alt={title} loading="lazy" />
                    {book.isBestseller && (
                      <span className="book-card-badge">
                        {activeLang === 'tr' ? 'ÇOK SATAN' : 'BESTSELLER'}
                      </span>
                    )}

                    {/* Hover Actions */}
                    <div className="book-card-hover-actions">
                      <button
                        className="btn btn-gold btn-sm w-full"
                        onClick={(e) => handleAddToCart(e, book)}
                      >
                        <ShoppingBag size={14} />
                        {activeLang === 'tr' ? 'SEPETE EKLE' : 'ADD TO BAG'}
                      </button>
                      <button
                        className="btn btn-white-outline btn-sm w-full"
                        onClick={() => handleOpenQuickView(book)}
                      >
                        <Eye size={14} />
                        {activeLang === 'tr' ? 'HIZLI BAKIŞ' : 'QUICK VIEW'}
                      </button>
                    </div>
                  </div>

                  <div className="book-card-info">
                    <span className="book-card-genre">{book.genre}</span>
                    <Link href={`/store/${book.id}`}>
                      <h3 className="book-card-title">{title}</h3>
                    </Link>
                    <span className="book-card-author">{book.author}</span>
                    <div className="book-card-price-row">
                      <span className="book-card-price">{formattedPrice}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'var(--gold-primary)', fontSize: '0.75rem' }}>
                        <Star size={12} fill="currentColor" />
                        <span>{book.rating}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PUBLISHING SERVICES (LONDON BOOK PUBLISHER MODEL)
          ========================================================================= */}
      <section className="section-padding services-editorial-section" aria-label="Publishing Services">
        <div className="container-custom">
          <div className="section-header-editorial">
            <div className="section-title-wrap">
              <span className="hero-pretitle-badge" style={{ marginBottom: '0.8rem' }}>
                <span className="hero-pretitle-line" />
                <span>{activeLang === 'tr' ? 'YAYIN HİZMETLERİ' : 'PUBLISHING SERVICES'}</span>
              </span>
              <h2>{activeLang === 'tr' ? 'Yazarlar İçin Prestijli Yayın Çözümleri' : 'Bespoke Publishing for Distinguished Authors'}</h2>
              <p>{activeLang === 'tr' ? 'El yazmanızdan dünya çapında dağıtılan basılı ve dijital esere kadar profesyonel editoryal rehberlik.' : 'From raw manuscript to globally distributed hardcover and Kindle masterpiece.'}</p>
            </div>
            <Link href="/services" className="btn btn-gold-outline btn-sm">
              {activeLang === 'tr' ? 'TÜM HİZMETLERİ İNCELE' : 'VIEW ALL SERVICES'}
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="services-editorial-grid">
            {publishingServices.map((service, idx) => {
              const title = service.title[activeLang] || service.title.tr;
              const desc = service.shortDescription[activeLang] || service.shortDescription.tr;
              const romanNums = ['I', 'II', 'III', 'IV', 'V', 'VI'];

              return (
                <div key={service.id} className="service-editorial-card">
                  <div>
                    <div className="service-card-num">{romanNums[idx] || (idx + 1)}</div>
                    <h3 className="service-card-title">{title}</h3>
                    <p className="service-card-desc">{desc}</p>
                    <ul className="service-card-features">
                      {service.features.slice(0, 4).map((feat, fIdx) => (
                        <li key={fIdx}>
                          <CheckCircle2 size={14} />
                          <span>{feat.title[activeLang] || feat.title.tr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gold-light)' }}>
                      {activeLang === 'tr' ? 'Başlangıç: ' : 'From: '}
                      {isCurrHydrated ? formatPrice(service.startingPriceGBP, service.startingPriceTRY) : `£${service.startingPriceGBP}`}
                    </span>
                    <Link href={`/services/${service.slug}`} className="btn btn-gold-outline btn-sm">
                      {activeLang === 'tr' ? 'İNCELE' : 'DETAILS'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: 7-STEP PUBLISHING ROADMAP
          ========================================================================= */}
      <section className="section-padding-sm process-editorial-section" aria-label="7-Step Publication Roadmap">
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem' }}>
            <span className="hero-pretitle-badge" style={{ justifyContent: 'center' }}>
              <span>{activeLang === 'tr' ? '7 AŞAMALI YAYINLAMA SÜRECİ' : 'THE 7-STEP PUBLISHING JOURNEY'}</span>
            </span>
            <h2>{activeLang === 'tr' ? 'Fikirden Küresel Başyapıta' : 'From Manuscript to Global Icon'}</h2>
          </div>

          <div className="process-timeline-bar">
            {[
              { num: '01', titleTr: 'Danışmanlık', titleEn: 'Consultation' },
              { num: '02', titleTr: 'Dosya İnceleme', titleEn: 'Appraisal' },
              { num: '03', titleTr: 'Editörlük', titleEn: 'Editing' },
              { num: '04', titleTr: 'Mizanpaj & Kapak', titleEn: 'Design' },
              { num: '05', titleTr: 'Kalite Kontrol', titleEn: 'QA Review' },
              { num: '06', titleTr: 'ISBN & Dağıtım', titleEn: 'Global Launch' },
              { num: '07', titleTr: 'Telif & Pazarlama', titleEn: 'Royalties' },
            ].map((step, sIdx) => (
              <div key={sIdx} className="process-step-node">
                <div className="process-step-number">{step.num}</div>
                <div className="process-step-name">{activeLang === 'tr' ? step.titleTr : step.titleEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 5: AUTHOR TESTIMONIALS & EDITORIAL ACCLAIM
          ========================================================================= */}
      <section className="section-padding testimonials-editorial-section" aria-label="Author Testimonials">
        <div className="container-custom">
          <div className="section-header-editorial">
            <div className="section-title-wrap">
              <span className="hero-pretitle-badge" style={{ marginBottom: '0.8rem' }}>
                <span className="hero-pretitle-line" />
                <span>{activeLang === 'tr' ? 'YAZAR DENEYİMLERİ' : 'AUTHOR ACCLAIM'}</span>
              </span>
              <h2>{activeLang === 'tr' ? 'Yazarlarımızın Dilinden PENNA Deneyimi' : 'Voices of Our Distinguished Authors'}</h2>
              <p>{activeLang === 'tr' ? 'Eserlerini dünya standartlarında yayınlayan yazarlarımızın edebi yolculukları.' : 'Real publishing journeys from raw manuscripts to Amazon #1 rankings and global release.'}</p>
            </div>
            <Link href="/authors" className="btn btn-gold-outline btn-sm">
              {activeLang === 'tr' ? 'TÜM YORUMLARI GÖR' : 'ALL REVIEWS'}
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="testimonials-editorial-grid">
            {authorTestimonials.slice(0, 3).map((review) => {
              const initials = review.authorName
                .split(' ')
                .filter((p) => !p.includes('.'))
                .slice(0, 2)
                .map((n) => n[0])
                .join('');

              return (
                <div key={review.id} className="testimonial-editorial-card">
                  <div>
                    <div className="testimonial-quote-mark">&ldquo;</div>
                    <p className="testimonial-quote-text">
                      {review.content[activeLang] || review.content.tr}
                    </p>
                  </div>

                  <div className="testimonial-author-footer">
                    <div className="testimonial-avatar-initials">{initials || 'P'}</div>
                    <div>
                      <div className="testimonial-author-name">{review.authorName}</div>
                      <div className="testimonial-author-title">
                        {review.authorTitle[activeLang] || review.authorTitle.tr}
                      </div>
                      {review.verified && (
                        <div className="testimonial-verified-badge">
                          <ShieldCheck size={12} />
                          <span>{activeLang === 'tr' ? 'Doğrulanmış Yazar' : 'Verified Author'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: EDITORIAL CONSULTATION & MANUSCRIPT CTA BANNER
          ========================================================================= */}
      <section className="section-padding store-showcase-section" aria-label="Book Consultation & Submission Banner">
        <div className="container-custom">
          <div className="cta-editorial-banner">
            <div className="cta-banner-content">
              <span className="hero-pretitle-badge" style={{ justifyContent: 'center' }}>
                <span>{activeLang === 'tr' ? 'BİR SONRAKİ BAŞYAPIT SİZİN ESERİNİZ OLSUN' : 'YOUR MASTERPIECE AWAITS'}</span>
              </span>
              <h2 className="cta-banner-title">
                {activeLang === 'tr'
                  ? 'Eserinizi Londra ve Dünya Standartlarında Yayınlayın'
                  : 'Publish Your Book with Prestige British Standards'}
              </h2>
              <p className="cta-banner-desc">
                {activeLang === 'tr'
                  ? 'Uzman editörlerimizle 15 dakikalık ücretsiz yayın danışmanlığı planlayın veya dosyanızı doğrudan değerlendirme kurulumuza iletin.'
                  : 'Schedule a complimentary 15-minute editorial consultation or submit your manuscript for priority review.'}
              </p>
              <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/manuscript" className="btn btn-gold btn-lg">
                  {activeLang === 'tr' ? 'DOSYA BAŞVURUSU YAP' : 'SUBMIT MANUSCRIPT'}
                  <ArrowRight size={16} />
                </Link>
                <Link href="/consultation" className="btn btn-white-outline btn-lg">
                  {activeLang === 'tr' ? 'ÜCRETSİZ RANDEVU AL' : 'BOOK CONSULTATION'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal Host */}
      <QuickViewModal
        book={quickViewBook}
        isOpen={isQuickViewOpen}
        onClose={handleCloseQuickView}
      />
    </div>
  );
}
