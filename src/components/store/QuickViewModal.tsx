'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Book, BookFormat } from '../../data/books';
import { useCart, useCurrency, useLanguage, getFormatPrice } from '../../context';
import {
  X,
  Star,
  ShoppingBag,
  Check,
  Feather,
  Sparkles,
  BookOpen,
  Calendar,
  Layers,
  Globe2,
  FileText,
  ArrowRight,
  Maximize2,
} from 'lucide-react';

export interface QuickViewModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ book, isOpen, onClose }: QuickViewModalProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, formatAmount } = useCurrency();
  const { addItem, openCart } = useCart();

  const [selectedFormat, setSelectedFormat] = useState<BookFormat>('hardcover');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'synopsis' | 'excerpt' | 'details'>('synopsis');

  const activeLang = isLangHydrated ? lang : 'tr';

  // Synchronize initial format when book changes
  useEffect(() => {
    if (book) {
      setSelectedFormat((book.formats && book.formats[0]) || 'hardcover');
      setQuantity(1);
      setIsAdded(false);
      setActiveTab('synopsis');
    }
  }, [book]);

  // Lock body scroll when modal is open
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

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !book) return null;

  const title = book.title[activeLang] || book.title.tr || book.title.en;
  const subtitle = book.subtitle?.[activeLang] || book.subtitle?.tr || book.subtitle?.en;
  const synopsis = book.synopsis?.[activeLang] || book.synopsis?.tr || book.synopsis?.en;
  const excerpt = book.excerpt?.[activeLang] || book.excerpt?.tr || book.excerpt?.en;

  const { priceGBP, priceTRY } = getFormatPrice(book, selectedFormat);
  const formattedPrice = formatPrice(priceGBP, priceTRY);

  const formatLabels: Record<BookFormat, string> = {
    hardcover: t.storeSection.formatHardcover || 'Ciltli (Hardcover)',
    paperback: t.storeSection.formatPaperback || 'Karton Kapak (Paperback)',
    ebook: t.storeSection.formatEbook || 'e-Kitap & Kindle',
  };

  const handleAddToCart = () => {
    addItem(book, selectedFormat, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    addItem(book, selectedFormat, quantity);
    onClose();
    openCart();
  };

  return (
    <div
      className="quick-view-overlay"
      aria-modal="true"
      role="dialog"
      aria-labelledby={`quickview-title-${book.id}`}
    >
      {/* Backdrop */}
      <div
        className="quick-view-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="quick-view-dialog">
        {/* Close Button */}
        <button
          type="button"
          className="quick-view-close-btn"
          onClick={onClose}
          aria-label={t.quickViewModal.close}
        >
          <X size={20} />
        </button>

        {/* 2-Column Responsive Layout */}
        <div className="quick-view-grid">
          {/* Left Column: Book Presentation & 3D Cover */}
          <div className="quick-view-left-col">
            <div className="quick-view-cover-frame">
              <div className="quick-view-book-3d">
                <div className="quick-view-spine" />
                <img
                  src={book.coverImage}
                  alt={title}
                  className="quick-view-cover-img"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/images/books/the-bosphorus-chronicles.svg';
                  }}
                />
                <div className="quick-view-sheen" />
              </div>

              {/* Badges */}
              <div className="quick-view-badges">
                {book.isBestseller && (
                  <span className="badge-gold-foil">
                    <Sparkles size={11} className="badge-icon-sparkle" />
                    {t.storeSection.bestseller}
                  </span>
                )}
                {book.isNewArrival && !book.isBestseller && (
                  <span className="badge-new-release">
                    {t.storeSection.newRelease}
                  </span>
                )}
              </div>
            </div>

            {/* View Full Page Link */}
            <div className="quick-view-full-link-box">
              <Link
                href={`/books/${book.slug}`}
                onClick={onClose}
                className="quick-view-full-link"
              >
                <span>{t.storeSection.viewDetails}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Column: Book Information & Actions */}
          <div className="quick-view-right-col">
            {/* Header / Meta */}
            <div className="quick-view-header">
              <div className="quick-view-genre-tag">
                {book.genre.toUpperCase()}
              </div>

              <div
                className="quick-view-stars"
                title={`${book.rating} / 5 (${book.reviewCount} ${activeLang === 'tr' ? 'değerlendirme' : 'reviews'})`}
              >
                <div className="stars-group">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(book.rating)
                          ? 'star-icon-filled'
                          : 'star-icon-empty'
                      }
                    />
                  ))}
                </div>
                <span className="quick-view-rating-num">
                  {book.rating.toFixed(1)}
                </span>
                <span className="quick-view-rating-count">
                  ({book.reviewCount} {activeLang === 'tr' ? 'yorum' : 'reviews'})
                </span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <h2 id={`quickview-title-${book.id}`} className="quick-view-title">
              {title}
            </h2>

            {subtitle && (
              <p className="quick-view-subtitle">{subtitle}</p>
            )}

            {/* Author & Publisher */}
            <div className="quick-view-author-row">
              <div className="author-item">
                <Feather size={14} className="text-gold" />
                <span>{book.author}</span>
              </div>
              <span className="meta-separator">•</span>
              <span className="publisher-item">{book.publisher}</span>
            </div>

            {/* Price Row */}
            <div className="quick-view-price-row">
              <div className="quick-view-price-value">{formattedPrice}</div>
              <span className="quick-view-stock-badge">
                <Check size={13} className="text-gold" />
                {t.storeSection.inStock} ({book.stock}{' '}
                {activeLang === 'tr' ? 'adet kaldı' : 'left'})
              </span>
            </div>

            {/* Format Selection Chips */}
            {book.formats && book.formats.length > 0 && (
              <div className="quick-view-format-section">
                <label className="quick-view-section-label">
                  {t.quickViewModal.selectFormat}
                </label>
                <div className="format-chips-grid">
                  {book.formats.map((fmt) => {
                    const fmtPrice = getFormatPrice(book, fmt);
                    const isFmtActive = selectedFormat === fmt;
                    return (
                      <button
                        key={fmt}
                        type="button"
                        className={`format-chip-btn ${isFmtActive ? 'is-active' : ''}`}
                        onClick={() => setSelectedFormat(fmt)}
                      >
                        <span className="format-chip-name">
                          {formatLabels[fmt]}
                        </span>
                        <span className="format-chip-price">
                          {formatPrice(fmtPrice.priceGBP, fmtPrice.priceTRY)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tabs: Synopsis vs Excerpt vs Details */}
            <div className="quick-view-tabs-container">
              <div className="quick-view-tabs-nav" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'synopsis'}
                  className={`quick-tab-btn ${activeTab === 'synopsis' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('synopsis')}
                >
                  <FileText size={14} />
                  <span>{t.quickViewModal.synopsisTab}</span>
                </button>

                {excerpt && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'excerpt'}
                    className={`quick-tab-btn ${activeTab === 'excerpt' ? 'is-active' : ''}`}
                    onClick={() => setActiveTab('excerpt')}
                  >
                    <BookOpen size={14} />
                    <span>{t.quickViewModal.readExcerpt}</span>
                  </button>
                )}

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'details'}
                  className={`quick-tab-btn ${activeTab === 'details' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('details')}
                >
                  <Layers size={14} />
                  <span>{t.quickViewModal.detailsTab}</span>
                </button>
              </div>

              <div className="quick-tab-content-pane">
                {activeTab === 'synopsis' && (
                  <p className="quick-tab-synopsis-text">{synopsis}</p>
                )}

                {activeTab === 'excerpt' && excerpt && (
                  <blockquote className="quick-tab-excerpt-quote">
                    "{excerpt}"
                  </blockquote>
                )}

                {activeTab === 'details' && (
                  <div className="quick-tab-specs-grid">
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.isbn}</span>
                      <span className="spec-val font-mono">{book.isbn}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.pages}</span>
                      <span className="spec-val">{book.pages} {t.storeSection.pagesLabel}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.publisher}</span>
                      <span className="spec-val">{book.publisher}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.publishDate}</span>
                      <span className="spec-val">{book.publishDate}</span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.language}</span>
                      <span className="spec-val">
                        {book.language === 'bilingual'
                          ? activeLang === 'tr'
                            ? 'Türkçe / İngilizce (Bilingual)'
                            : 'English / Turkish (Bilingual)'
                          : book.language === 'tr'
                          ? 'Türkçe'
                          : 'English'}
                      </span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-label">{t.quickViewModal.dimensions}</span>
                      <span className="spec-val">{book.dimensions}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity Stepper & Actions */}
            <div className="quick-view-actions-bar">
              <div className="quick-view-qty-group">
                <span className="quick-qty-label">{t.quickViewModal.quantity}</span>
                <div className="quick-qty-stepper">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="qty-val">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity(Math.min(book.stock || 99, quantity + 1))}
                    disabled={quantity >= (book.stock || 99)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="quick-view-cta-buttons">
                <button
                  type="button"
                  className={`btn ${isAdded ? 'btn-white' : 'btn-gold'} quick-add-btn`}
                  onClick={handleAddToCart}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} />
                      <span>{t.storeSection.addedToCart}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} />
                      <span>{t.storeSection.addToCart}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-gold quick-buy-btn"
                  onClick={handleBuyNow}
                >
                  <span>{activeLang === 'tr' ? 'Hemen Satın Al' : 'Instant Checkout'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
