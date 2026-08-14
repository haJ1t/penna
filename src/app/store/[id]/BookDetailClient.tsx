'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Book, BookFormat } from '../../../data/books';
import { reviews as allReviews } from '../../../data/reviews';
import { useLanguage, useCurrency, useCart, getFormatPrice } from '../../../context';
import { BookCard } from '../../../components/store/BookCard';
import {
  ShoppingBag,
  Star,
  Check,
  Feather,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  BookOpen,
  Share2,
  Heart,
  Bookmark,
  Layers,
  FileText,
  Award,
  Globe,
  Plus,
  Minus,
  MessageSquare,
  Clock,
  CheckCircle2,
} from 'lucide-react';

interface BookDetailClientProps {
  book: Book;
  relatedBooks: Book[];
}

export function BookDetailClient({ book, relatedBooks }: BookDetailClientProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice } = useCurrency();
  const { addItem, toggleCart } = useCart();

  const activeLang = isLangHydrated ? lang : 'tr';
  const title = book.title[activeLang] || book.title.tr || book.title.en;
  const subtitle = book.subtitle ? book.subtitle[activeLang] || book.subtitle.tr || book.subtitle.en : null;
  const synopsis = book.synopsis[activeLang] || book.synopsis.tr || book.synopsis.en;
  const excerpt = book.excerpt ? book.excerpt[activeLang] || book.excerpt.tr || book.excerpt.en : null;

  // Selected format and quantity
  const [selectedFormat, setSelectedFormat] = useState<BookFormat>(
    (book.formats && book.formats[0]) || 'hardcover'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'synopsis' | 'excerpt' | 'specs' | 'reviews'>('synopsis');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Dynamic price based on format
  const { priceGBP, priceTRY } = getFormatPrice(book, selectedFormat);
  const formattedPrice = formatPrice(priceGBP * quantity, priceTRY * quantity);
  const unitPriceFormatted = formatPrice(priceGBP, priceTRY);

  // Filter book reviews or show fallback
  const bookReviews = allReviews.filter(
    (r) =>
      r.bookTitle &&
      (r.bookTitle.toLowerCase() === book.title.en.toLowerCase() ||
        r.bookTitle.toLowerCase() === book.title.tr.toLowerCase() ||
        r.bookTitle.toLowerCase() === title.toLowerCase())
  );

  const displayedReviews = bookReviews.length > 0 ? bookReviews : allReviews.slice(0, 3);

  const handleAddToCart = () => {
    addItem(book, selectedFormat, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2500);
  };

  const handleBuyNow = () => {
    addItem(book, selectedFormat, quantity);
    toggleCart();
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const formatLabels: Record<BookFormat, { title: string; desc: string }> = {
    hardcover: {
      title: activeLang === 'tr' ? 'Lüks Ciltli (Hardcover)' : 'Luxury Hardcover',
      desc: activeLang === 'tr' ? '120 gsm asitsiz kâğıt, kumaş cilt & altın varak' : '120 gsm archival paper, cloth-bound & foil stamp',
    },
    paperback: {
      title: activeLang === 'tr' ? 'Karton Kapak (Paperback)' : 'Paperback Edition',
      desc: activeLang === 'tr' ? 'Premium mat selefon, 90 gsm Holmen kâğıt' : 'Premium matte lamination, 90 gsm luxury cream',
    },
    ebook: {
      title: activeLang === 'tr' ? 'e-Kitap (ePub & Kindle)' : 'eBook (Kindle & ePub)',
      desc: activeLang === 'tr' ? 'Anında dijital teslimat, tüm cihazlarla uyumlu' : 'Instant digital download, universally formatted',
    },
  };

  return (
    <div className="book-detail-page-root" id="book-detail-main">
      {/* =========================================================================
          1. BREADCRUMBS NAVIGATION
          ========================================================================= */}
      <div className="container-custom">
        <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/" className="crumb-link">
            {t.nav.home}
          </Link>
          <ChevronRight size={13} className="crumb-sep" />
          <Link href="/store" className="crumb-link">
            {t.nav.bookstore}
          </Link>
          <ChevronRight size={13} className="crumb-sep" />
          <Link
            href={`/store?genre=${book.genre}`}
            className="crumb-link text-gold"
          >
            {(t.storeSection as Record<string, string>)[book.genre] || book.genre}
          </Link>
          <ChevronRight size={13} className="crumb-sep" />
          <span className="crumb-current">{title}</span>
        </nav>
      </div>

      {/* =========================================================================
          2. BOOK SHOWCASE & PRODUCT HERO
          ========================================================================= */}
      <section className="book-product-section">
        <div className="container-custom">
          <div className="book-product-grid">
            {/* Left Column: 3D Luxury Stage Cover View */}
            <div className="book-stage-col">
              <div className="book-stage-card">
                {/* Floating Badges */}
                <div className="stage-badges-wrap">
                  {book.isBestseller && (
                    <span className="badge-gold-foil">
                      <Sparkles size={11} />
                      <span>{t.storeSection.bestseller || 'Bestseller'}</span>
                    </span>
                  )}
                  {book.isNewArrival && !book.isBestseller && (
                    <span className="badge-new-release">
                      <span>{t.storeSection.newRelease || 'Yeni'}</span>
                    </span>
                  )}
                  <span className="badge-genre-pill">
                    {(t.storeSection as Record<string, string>)[book.genre] || book.genre}
                  </span>
                </div>

                {/* 3D Book Graphic */}
                <div className="book-3d-presentation-box">
                  <div className="book-3d-model">
                    <div className="book-spine-depth" />
                    <img
                      src={book.coverImage}
                      alt={title}
                      className="book-main-cover-img"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/images/books/the-bosphorus-chronicles.svg';
                      }}
                    />
                    <div className="book-surface-sheen" />
                  </div>
                </div>

                {/* Edition & Authenticity Tag */}
                <div className="book-stage-footer-info">
                  <div className="authenticity-badge">
                    <Award size={14} className="text-gold" />
                    <span>
                      {activeLang === 'tr'
                        ? 'PENNA MAYFAIR MÜHÜRLÜ İLK BASKI'
                        : 'PENNA MAYFAIR SEALED FIRST EDITION'}
                    </span>
                  </div>
                  <div className="stage-share-actions">
                    <button
                      type="button"
                      className="stage-icon-btn"
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      title="Favorilere Ekle"
                    >
                      <Heart
                        size={16}
                        fill={isWishlisted ? 'var(--gold-primary)' : 'none'}
                        color={isWishlisted ? 'var(--gold-primary)' : 'currentColor'}
                      />
                    </button>
                    <button
                      type="button"
                      className="stage-icon-btn"
                      onClick={handleShare}
                      title="Kitap Bağlantısını Kopyala"
                    >
                      <Share2 size={16} />
                    </button>
                    {copiedLink && (
                      <span className="copied-toast">
                        {activeLang === 'tr' ? 'Kopyalandı!' : 'Copied!'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Book Metadata & Purchasing Terminal */}
            <div className="book-info-col">
              {/* Publisher & Category Meta */}
              <div className="book-meta-top-row">
                <span className="publisher-tag">{book.publisher}</span>
                <span className="meta-sep">•</span>
                <span className="isbn-tag">ISBN {book.isbn}</span>
              </div>

              {/* Title & Subtitle */}
              <h1 className="book-main-title serif-title">{title}</h1>
              {subtitle && <p className="book-main-subtitle serif-subtitle">{subtitle}</p>}

              {/* Author & Rating Row */}
              <div className="book-author-rating-row">
                <Link
                  href={book.authorId ? `/authors#${book.authorId}` : '/authors'}
                  className="book-author-link"
                >
                  <Feather size={15} className="text-gold" />
                  <span className="author-name-text">{book.author}</span>
                  <span className="author-explore-hint">
                    ({activeLang === 'tr' ? 'Yazar Profili' : 'Author Profile'})
                  </span>
                </Link>

                <div className="book-stars-summary">
                  <div className="stars-icons">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        fill={s <= Math.round(book.rating) ? 'var(--gold-primary)' : 'none'}
                        color="var(--gold-primary)"
                      />
                    ))}
                  </div>
                  <strong className="rating-num">{book.rating.toFixed(1)}</strong>
                  <span className="reviews-count">
                    ({book.reviewCount}{' '}
                    {activeLang === 'tr' ? 'Değerlendirme' : 'Reviews'})
                  </span>
                </div>
              </div>

              {/* Synopsis Teaser */}
              <p className="book-synopsis-teaser">
                {synopsis.length > 220 ? `${synopsis.slice(0, 220)}...` : synopsis}
              </p>

              {/* Format Selection Card Options */}
              <div className="format-selection-block">
                <label className="section-label-gold">
                  {activeLang === 'tr' ? 'Baskı Formatını Seçin:' : 'Select Format:'}
                </label>
                <div className="format-cards-grid">
                  {book.formats.map((fmt) => {
                    const info = formatLabels[fmt];
                    const formatPricing = getFormatPrice(book, fmt);
                    const formatFormattedPrice = formatPrice(
                      formatPricing.priceGBP,
                      formatPricing.priceTRY
                    );
                    const isSelected = selectedFormat === fmt;

                    return (
                      <button
                        key={fmt}
                        type="button"
                        className={`format-select-card ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => setSelectedFormat(fmt)}
                      >
                        <div className="format-card-header">
                          <strong className="format-card-title">{info.title}</strong>
                          <span className="format-card-price">{formatFormattedPrice}</span>
                        </div>
                        <p className="format-card-desc">{info.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pricing & Quantity Terminal */}
              <div className="purchase-terminal-box">
                <div className="terminal-price-row">
                  <div>
                    <span className="terminal-price-label">
                      {activeLang === 'tr' ? 'Toplam Tutar' : 'Total Investment'}
                    </span>
                    <div className="terminal-price-val serif-title">{formattedPrice}</div>
                    {quantity > 1 && (
                      <span className="terminal-unit-hint">
                        ({unitPriceFormatted} / {activeLang === 'tr' ? 'adet' : 'unit'})
                      </span>
                    )}
                  </div>

                  {/* Quantity Counter */}
                  <div className="quantity-counter-wrap">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-val">{quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Main Action Buttons */}
                <div className="terminal-actions-row">
                  <button
                    type="button"
                    className={`btn btn-gold btn-lg ${isAdded ? 'is-added-state' : ''}`}
                    onClick={handleAddToCart}
                    id="book-detail-add-cart-btn"
                  >
                    {isAdded ? (
                      <>
                        <Check size={18} />
                        <span>{t.storeSection.addedToCart || 'Sepete Eklendi!'}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={18} />
                        <span>{t.storeSection.addToCart || 'Sepete Ekle'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-gold btn-lg"
                    onClick={handleBuyNow}
                    id="book-detail-buy-now-btn"
                  >
                    <span>{activeLang === 'tr' ? 'Hemen Satın Al' : 'Buy Now'}</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                {/* Stock Status & Guarantees */}
                <div className="terminal-guarantees-row">
                  <div className="terminal-guarantee-item">
                    <CheckCircle2 size={15} className="text-gold" />
                    <span>
                      {book.stock > 0
                        ? activeLang === 'tr'
                          ? `Stokta Var (${book.stock} adet) • Aynı Gün Kargo`
                          : `In Stock (${book.stock} available) • Same Day Dispatch`
                        : activeLang === 'tr'
                        ? 'Sipariş Üzerine Basım (PoD)'
                        : 'Print-on-Demand Available'}
                    </span>
                  </div>
                  <div className="terminal-guarantee-item">
                    <Truck size={15} className="text-gold" />
                    <span>
                      {activeLang === 'tr'
                        ? 'Londra & İstanbul Merkezlerinden Küresel Gönderim'
                        : 'Dispatched from London & Istanbul Hubs'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. TABBED DEEP DIVE SECTION (Synopsis, Excerpt, Specs, Reviews)
          ========================================================================= */}
      <section className="book-deep-tabs-section">
        <div className="container-custom">
          {/* Tab Navigation Header */}
          <div className="deep-tabs-header-bar" role="tablist" aria-label="Book Information Tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'synopsis'}
              className={`deep-tab-nav-btn ${activeTab === 'synopsis' ? 'active' : ''}`}
              onClick={() => setActiveTab('synopsis')}
            >
              <BookOpen size={16} />
              <span>{activeLang === 'tr' ? 'Eser Özeti & Analiz' : 'Synopsis & Overview'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'excerpt'}
              className={`deep-tab-nav-btn ${activeTab === 'excerpt' ? 'active' : ''}`}
              onClick={() => setActiveTab('excerpt')}
            >
              <Feather size={16} />
              <span>{activeLang === 'tr' ? 'Tadıma Bak & İlk Bölüm' : 'First Chapter Excerpt'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'specs'}
              className={`deep-tab-nav-btn ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              <Layers size={16} />
              <span>{activeLang === 'tr' ? 'Teknik Özellikler' : 'Specifications'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reviews'}
              className={`deep-tab-nav-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              <MessageSquare size={16} />
              <span>
                {activeLang === 'tr' ? 'Okur Değerlendirmeleri' : 'Reader Reviews'}{' '}
                ({displayedReviews.length})
              </span>
            </button>
          </div>

          {/* Tab Content Panes */}
          <div className="deep-tab-content-panel">
            {/* TAB 1: SYNOPSIS */}
            {activeTab === 'synopsis' && (
              <div className="tab-pane-synopsis">
                <h3 className="tab-pane-heading serif-title">
                  {activeLang === 'tr' ? 'Eser Hakkında & Edebi Perspektif' : 'Literary Summary & Critique'}
                </h3>
                <p className="tab-synopsis-p">{synopsis}</p>

                {/* Thematic Tags */}
                {book.tags && book.tags.length > 0 && (
                  <div className="tab-tags-box">
                    <strong style={{ color: 'var(--gold-light)', fontSize: '0.85rem' }}>
                      {activeLang === 'tr' ? 'Temalar & Anahtar Kavramlar:' : 'Thematic Tags:'}
                    </strong>
                    <div className="tags-pill-row">
                      {book.tags.map((tag, idx) => (
                        <span key={idx} className="theme-tag-pill">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: EXCERPT READER */}
            {activeTab === 'excerpt' && (
              <div className="tab-pane-excerpt">
                <div className="excerpt-reader-box">
                  <div className="excerpt-header-decor">
                    <span className="decor-line" />
                    <span className="decor-crest serif-title">PENNA FOLIO EXCERPT</span>
                    <span className="decor-line" />
                  </div>

                  <div className="excerpt-body-text serif-title">
                    {excerpt ? (
                      <p className="excerpt-paragraph">
                        <span className="dropcap-letter">{excerpt.charAt(0)}</span>
                        {excerpt.slice(1)}
                      </p>
                    ) : (
                      <p className="excerpt-paragraph">
                        <span className="dropcap-letter">{synopsis.charAt(0)}</span>
                        {synopsis.slice(1)}
                      </p>
                    )}
                  </div>

                  <div className="excerpt-footer-notice">
                    <p>
                      {activeLang === 'tr'
                        ? '© Bu bölüm PENNA BOOKS Ltd. telif hakları ile korunmaktadır. İzinsiz çoğaltılamaz.'
                        : '© This excerpt is protected under copyright by PENNA BOOKS Ltd. All rights reserved.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SPECIFICATIONS */}
            {activeTab === 'specs' && (
              <div className="tab-pane-specs">
                <h3 className="tab-pane-heading serif-title">
                  {activeLang === 'tr' ? 'Baskı & Teknik Bilgiler' : 'Technical & Publishing Details'}
                </h3>

                <div className="specs-table-wrapper">
                  <table className="specs-table">
                    <tbody>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Eser Adı' : 'Title'}</th>
                        <td>{title}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Yazar(lar)' : 'Author(s)'}</th>
                        <td>{book.author}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Yayınevi' : 'Publisher'}</th>
                        <td>{book.publisher}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Uluslararası ISBN' : 'ISBN'}</th>
                        <td>{book.isbn}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Yayın Tarihi' : 'Publish Date'}</th>
                        <td>{book.publishDate}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Sayfa Sayısı' : 'Page Count'}</th>
                        <td>{book.pages} {activeLang === 'tr' ? 'Sayfa' : 'Pages'}</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Eser Dili' : 'Language'}</th>
                        <td>
                          {book.language === 'bilingual'
                            ? activeLang === 'tr'
                              ? 'Çift Dilli (Türkçe & İngilizce)'
                              : 'Bilingual (Turkish & English)'
                            : book.language.toUpperCase()}
                        </td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Ebatlar' : 'Dimensions'}</th>
                        <td>{book.dimensions}</td>
                      </tr>
                      {book.weight && (
                        <tr>
                          <th>{activeLang === 'tr' ? 'Ağırlık' : 'Weight'}</th>
                          <td>{book.weight}</td>
                        </tr>
                      )}
                      <tr>
                        <th>{activeLang === 'tr' ? 'Kâğıt Kalitesi' : 'Paper Stock'}</th>
                        <td>120 gsm Munken Pure Archival Acid-Free</td>
                      </tr>
                      <tr>
                        <th>{activeLang === 'tr' ? 'Ciltleme' : 'Binding'}</th>
                        <td>İplik Dikişli Kumaş Sıvama Cilt & 22K Altın Varak</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="tab-pane-reviews">
                {/* Rating Overview */}
                <div className="reviews-summary-bar">
                  <div className="rating-score-box">
                    <span className="big-rating-num serif-title">{book.rating.toFixed(1)}</span>
                    <div className="stars-row">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={16}
                          fill={s <= Math.round(book.rating) ? 'var(--gold-primary)' : 'none'}
                          color="var(--gold-primary)"
                        />
                      ))}
                    </div>
                    <span className="rating-based-on">
                      {activeLang === 'tr'
                        ? `${book.reviewCount} doğrulanmış okur değerlendirmesi`
                        : `Based on ${book.reviewCount} verified reader reviews`}
                    </span>
                  </div>

                  <div className="rating-bars-box">
                    <div className="rating-bar-line">
                      <span>5 Yıldız</span>
                      <div className="bar-track"><div className="bar-fill" style={{ width: '92%' }} /></div>
                      <span>92%</span>
                    </div>
                    <div className="rating-bar-line">
                      <span>4 Yıldız</span>
                      <div className="bar-track"><div className="bar-fill" style={{ width: '6%' }} /></div>
                      <span>6%</span>
                    </div>
                    <div className="rating-bar-line">
                      <span>3 Yıldız</span>
                      <div className="bar-track"><div className="bar-fill" style={{ width: '2%' }} /></div>
                      <span>2%</span>
                    </div>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="reviews-cards-list">
                  {displayedReviews.map((rev) => (
                    <article key={rev.id} className="single-review-card">
                      <div className="review-card-top">
                        <div className="reviewer-info">
                          <strong className="reviewer-name">{rev.authorName}</strong>
                          <span className="reviewer-title">{rev.authorTitle[activeLang]}</span>
                        </div>
                        <div className="review-rating-stars">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={13}
                              fill={s <= rev.rating ? 'var(--gold-primary)' : 'none'}
                              color="var(--gold-primary)"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="review-comment-text">&ldquo;{rev.content[activeLang]}&rdquo;</p>

                      <div className="review-card-meta">
                        <span className="verified-badge">
                          <CheckCircle2 size={12} className="text-gold" />
                          <span>{activeLang === 'tr' ? 'Doğrulanmış Satın Alma' : 'Verified Reader'}</span>
                        </span>
                        <span className="review-date">{rev.date}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. RELATED BOOKS CAROUSEL / GRID
          ========================================================================= */}
      {relatedBooks && relatedBooks.length > 0 && (
        <section className="related-books-section">
          <div className="container-custom">
            <div className="section-header-luxury text-center">
              <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
                {activeLang === 'tr' ? 'KÜRATÖR ÖNERİLERİ' : 'CURATED RECOMMENDATIONS'}
              </span>
              <h2 className="section-title-large serif-title">
                {activeLang === 'tr' ? (
                  <>
                    Bu Eseri Beğenenler İçin{' '}
                    <span className="gold-gradient-text">Benzer Prestij Başyapıtlar</span>
                  </>
                ) : (
                  <>
                    Readers of This Title Also{' '}
                    <span className="gold-gradient-text">Admired These Editions</span>
                  </>
                )}
              </h2>
            </div>

            <div className="store-books-grid">
              {relatedBooks.map((relBook) => (
                <BookCard key={relBook.id} book={relBook} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
