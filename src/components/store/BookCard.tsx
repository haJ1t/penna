'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Book, BookFormat } from '../../data/books';
import { useCart, useCurrency, useLanguage, getFormatPrice } from '../../context';
import {
  ShoppingBag,
  Eye,
  Star,
  Check,
  Feather,
  Sparkles,
} from 'lucide-react';

export interface BookCardProps {
  book: Book;
  onQuickView?: (book: Book) => void;
  featured?: boolean;
  className?: string;
  defaultFormat?: BookFormat;
}

export function BookCard({
  book,
  onQuickView,
  featured = false,
  className = '',
  defaultFormat = 'hardcover',
}: BookCardProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  const [selectedFormat, setSelectedFormat] = useState<BookFormat>(
    (book.formats && book.formats[0]) || defaultFormat
  );
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeLang = isLangHydrated ? lang : 'tr';
  const title = book.title[activeLang] || book.title.tr || book.title.en;

  // Calculate pricing for the current selected format
  const { priceGBP, priceTRY } = getFormatPrice(book, selectedFormat);
  const formattedPrice = formatPrice(priceGBP, priceTRY);

  // Original price for discount calculation if applicable
  const hasDiscount =
    book.originalPriceGBP &&
    book.originalPriceTRY &&
    selectedFormat === 'hardcover' &&
    book.originalPriceGBP > book.priceGBP;

  const originalFormattedPrice = hasDiscount
    ? formatPrice(book.originalPriceGBP!, book.originalPriceTRY!)
    : null;

  const discountPercent =
    hasDiscount && book.originalPriceGBP
      ? Math.round(((book.originalPriceGBP - book.priceGBP) / book.originalPriceGBP) * 100)
      : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(book, selectedFormat, 1);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2200);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(book);
    }
  };

  const formatLabels: Record<BookFormat, string> = {
    hardcover: t.storeSection.formatHardcover || 'Ciltli',
    paperback: t.storeSection.formatPaperback || 'Karton Kapak',
    ebook: t.storeSection.formatEbook || 'e-Kitap',
  };

  const shortFormatLabels: Record<BookFormat, string> = {
    hardcover: activeLang === 'tr' ? 'Ciltli' : 'Hardcover',
    paperback: activeLang === 'tr' ? 'Karton' : 'Paperback',
    ebook: activeLang === 'tr' ? 'e-Kitap' : 'eBook',
  };

  return (
    <article
      className={`book-card-item ${featured ? 'book-card-featured' : ''} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-book-id={book.id}
      id={`book-card-${book.id}`}
    >
      <div className="book-card-inner">
        {/* Cover Presentation Frame */}
        <div className="book-cover-container">
          <Link
            href={`/books/${book.slug}`}
            className="book-cover-link"
            aria-label={`${title} by ${book.author}`}
          >
            <div className="book-3d-wrapper">
              {/* Spine edge illusion */}
              <div className="book-spine-edge" />
              
              {/* Cover Image */}
              <img
                src={book.coverImage}
                alt={title}
                className="book-cover-image"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/images/books/the-bosphorus-chronicles.svg';
                }}
              />

              {/* Gloss / Sheen overlay */}
              <div className="book-cover-sheen" />
            </div>
          </Link>

          {/* Badges Floating Layer */}
          <div className="book-badges-overlay">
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
            {discountPercent && (
              <span className="badge-discount">
                -%{discountPercent}
              </span>
            )}
          </div>

          {/* Quick Action Overlay (Reveals on Hover / Focus) */}
          <div className={`book-hover-actions ${isHovered ? 'is-visible' : ''}`}>
            {onQuickView && (
              <button
                type="button"
                className="btn-quick-action btn-quick-view"
                onClick={handleQuickView}
                title={t.storeSection.quickView}
                aria-label={`${t.storeSection.quickView} - ${title}`}
              >
                <Eye size={15} />
                <span>{t.storeSection.quickView}</span>
              </button>
            )}
            
            <button
              type="button"
              className={`btn-quick-action btn-quick-cart ${isAdded ? 'btn-added' : ''}`}
              onClick={handleAddToCart}
              title={isAdded ? t.storeSection.addedToCart : t.storeSection.addToCart}
              aria-label={`${t.storeSection.addToCart} - ${title}`}
            >
              {isAdded ? (
                <>
                  <Check size={15} />
                  <span>{t.storeSection.addedToCart}</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={15} />
                  <span>{t.storeSection.addToCart}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Book Details Info */}
        <div className="book-card-info">
          {/* Genre & Rating Row */}
          <div className="book-card-meta-row">
            <span className="book-genre-tag">
              {book.genre.toUpperCase()}
            </span>

            <div className="book-stars-badge" title={`${book.rating} / 5 (${book.reviewCount} ${activeLang === 'tr' ? 'değerlendirme' : 'reviews'})`}>
              <Star size={13} className="star-icon-filled" />
              <span className="star-score">{book.rating.toFixed(1)}</span>
              <span className="star-reviews">({book.reviewCount})</span>
            </div>
          </div>

          {/* Book Title */}
          <h3 className="book-card-title">
            <Link href={`/books/${book.slug}`} title={title}>
              {title}
            </Link>
          </h3>

          {/* Author */}
          <div className="book-card-author">
            <Feather size={12} className="author-feather-icon" />
            <span>{book.author}</span>
          </div>

          {/* Format Selector Pills (If multiple formats available) */}
          {book.formats && book.formats.length > 1 && (
            <div className="book-formats-selector" role="group" aria-label="Book formats">
              {book.formats.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  className={`format-pill-btn ${selectedFormat === fmt ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedFormat(fmt);
                  }}
                  title={formatLabels[fmt]}
                >
                  {shortFormatLabels[fmt]}
                </button>
              ))}
            </div>
          )}

          {/* Pricing & Cart Action Row */}
          <div className="book-card-bottom-row">
            <div className="book-price-box">
              <div className="book-current-price">
                {formattedPrice}
              </div>
              {originalFormattedPrice && (
                <div className="book-original-price">
                  {originalFormattedPrice}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`btn-card-add-cart ${isAdded ? 'is-added-state' : ''}`}
              onClick={handleAddToCart}
              aria-label={`${t.storeSection.addToCart} - ${title}`}
            >
              {isAdded ? (
                <>
                  <Check size={16} />
                  <span className="btn-text-added">{t.storeSection.addedToCart}</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  <span className="btn-text-default">{t.storeSection.addToCart}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
