'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage, useCurrency } from '../../context';
import { books, Book, BookGenre, BookFormat, genresList } from '../../data/books';
import { BookCard } from '../../components/store/BookCard';
import { FilterBar, SortOption } from '../../components/store/FilterBar';
import { QuickViewModal } from '../../components/store/QuickViewModal';
import {
  ShoppingBag,
  Sparkles,
  BookOpen,
  Award,
  Truck,
  ShieldCheck,
  RotateCcw,
  SlidersHorizontal,
  Bookmark,
  ChevronRight,
} from 'lucide-react';

function StoreContent() {
  const searchParams = useSearchParams();
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice } = useCurrency();
  const activeLang = isLangHydrated ? lang : 'tr';

  // URL query param initial states
  const initialGenre = (searchParams.get('genre') as BookGenre | 'all') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedGenre, setSelectedGenre] = useState<BookGenre | 'all'>(initialGenre);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedFormat, setSelectedFormat] = useState<BookFormat | 'all'>('all');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  // Quick View Modal
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState<boolean>(false);

  // Synchronize when URL search parameters change
  useEffect(() => {
    const genreParam = searchParams.get('genre') as BookGenre | 'all' | null;
    if (genreParam && (genresList.some((g) => g.key === genreParam) || genreParam === 'all')) {
      setSelectedGenre(genreParam);
    }
  }, [searchParams]);


  const handleOpenQuickView = (book: Book) => {
    setQuickViewBook(book);
    setIsQuickViewOpen(true);
  };

  const handleCloseQuickView = () => {
    setIsQuickViewOpen(false);
    setQuickViewBook(null);
  };

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        // Genre filter
        if (selectedGenre !== 'all' && book.genre !== selectedGenre) {
          return false;
        }

        // Format filter
        if (selectedFormat !== 'all' && (!book.formats || !book.formats.includes(selectedFormat))) {
          return false;
        }

        // In-stock filter
        if (onlyInStock && book.stock <= 0) {
          return false;
        }

        // Search query filter (title, subtitle, author, synopsis, tags)
        if (searchQuery.trim().length > 0) {
          const query = searchQuery.toLowerCase().trim();
          const titleTr = book.title.tr.toLowerCase();
          const titleEn = book.title.en.toLowerCase();
          const author = book.author.toLowerCase();
          const synopsisTr = book.synopsis.tr.toLowerCase();
          const synopsisEn = book.synopsis.en.toLowerCase();
          const isbn = book.isbn.toLowerCase();
          const tags = book.tags.map((t) => t.toLowerCase()).join(' ');

          const matches =
            titleTr.includes(query) ||
            titleEn.includes(query) ||
            author.includes(query) ||
            synopsisTr.includes(query) ||
            synopsisEn.includes(query) ||
            isbn.includes(query) ||
            tags.includes(query);

          if (!matches) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
        }
        if (sortBy === 'price-asc') {
          return a.priceGBP - b.priceGBP;
        }
        if (sortBy === 'price-desc') {
          return b.priceGBP - a.priceGBP;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        // 'featured' default: featured first, then rating
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return b.rating - a.rating;
      });
  }, [selectedGenre, selectedFormat, onlyInStock, searchQuery, sortBy]);

  const handleClearAllFilters = () => {
    setSelectedGenre('all');
    setSelectedFormat('all');
    setSearchQuery('');
    setSortBy('featured');
    setOnlyInStock(false);
  };

  const hasActiveFilters =
    selectedGenre !== 'all' ||
    selectedFormat !== 'all' ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'featured' ||
    onlyInStock;

  return (
    <div className="store-page-root" id="store-catalog-page">
      {/* =========================================================================
          1. STORE HERO SECTION
          ========================================================================= */}
      <section className="store-hero-section" aria-label="Bookstore Overview">
        <div className="container-custom">
          {/* Breadcrumbs */}
          <nav className="store-breadcrumbs" aria-label="Breadcrumb Navigation">
            <Link href="/" className="crumb-link">
              {t.nav.home}
            </Link>
            <ChevronRight size={13} className="crumb-sep" />
            <span className="crumb-current">{t.nav.bookstore}</span>
          </nav>

          <div className="store-hero-content">
            <div className="hero-badge-wrap" style={{ margin: '0 0 1.25rem 0' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr'
                  ? 'LONDRA & İSTANBUL PRESTİJ KİTAPLIK | MAYFAIR EDITIONS'
                  : 'LONDON & ISTANBUL PRESTIGE BOOKSTORE | MAYFAIR EDITIONS'}
              </span>
            </div>

            <h1 className="store-hero-title serif-title">
              {activeLang === 'tr' ? (
                <>
                  Özenle Kürate Edilmiş{' '}
                  <span className="gold-gradient-text">Prestij Eserler Koleksiyonu</span>
                </>
              ) : (
                <>
                  Curated Prestige Editions &{' '}
                  <span className="gold-gradient-text">Collector’s Masterpieces</span>
                </>
              )}
            </h1>

            <p className="store-hero-subtitle">
              {activeLang === 'tr'
                ? 'Mayfair ciltçilik zanaati, 120 gsm asitsiz kâğıt ve numaralandırılmış koleksiyon edisyonları. Londra ve İstanbul depolarımızdan dünya geneline ekspres teslimat.'
                : 'Archival bookcraft, 120 gsm acid-free paper, gold foil stamping, and numbered first editions. Shipped worldwide with white-glove packaging from London and Istanbul.'}
            </p>

            {/* Bookstore Value Highlights */}
            <div className="store-hero-perks-row">
              <div className="store-perk-item">
                <Truck size={17} className="text-gold" />
                <span>{activeLang === 'tr' ? '140+ Ülkeye Güvenli Sigortalı Kargo' : 'Insured Global Express to 140+ Nations'}</span>
              </div>
              <div className="store-perk-item">
                <Award size={17} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Koleksiyon Dereceli Ciltçilik & Şömiz' : 'Collector-Grade Cloth & Foil Binding'}</span>
              </div>
              <div className="store-perk-item">
                <ShieldCheck size={17} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Orijinal Yazar İmzalı Edisyonlar' : 'Author Signed First Editions Available'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. FILTER & SEARCH TOOLBAR
          ========================================================================= */}
      <section className="store-controls-section" id="store-filters-anchor">
        <div className="container-custom">
          <FilterBar
            selectedGenre={selectedGenre}
            onSelectGenre={setSelectedGenre}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalResults={filteredBooks.length}
            selectedFormat={selectedFormat}
            onSelectFormat={setSelectedFormat}
            onClearFilters={handleClearAllFilters}
          />

          {/* Active Filter Tags Row */}
          {hasActiveFilters && (
            <div className="active-filters-bar">
              <span className="active-filter-label">
                <SlidersHorizontal size={13} />
                <span>{activeLang === 'tr' ? 'Aktif Filtreler:' : 'Active Filters:'}</span>
              </span>

              {selectedGenre !== 'all' && (
                <span className="filter-tag-pill">
                  <span>
                    {activeLang === 'tr' ? 'Tür:' : 'Genre:'}{' '}
                    {(t.storeSection as Record<string, string>)[selectedGenre] || selectedGenre}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedGenre('all')}
                    aria-label="Remove genre filter"
                  >
                    ✕
                  </button>
                </span>
              )}

              {selectedFormat !== 'all' && (
                <span className="filter-tag-pill">
                  <span>
                    {activeLang === 'tr' ? 'Format:' : 'Format:'}{' '}
                    {selectedFormat.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedFormat('all')}
                    aria-label="Remove format filter"
                  >
                    ✕
                  </button>
                </span>
              )}

              {searchQuery.trim().length > 0 && (
                <span className="filter-tag-pill">
                  <span>
                    {activeLang === 'tr' ? 'Arama:' : 'Search:'} &ldquo;{searchQuery}&rdquo;
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                </span>
              )}

              {sortBy !== 'featured' && (
                <span className="filter-tag-pill">
                  <span>
                    {activeLang === 'tr' ? 'Sıralama:' : 'Sort:'} {sortBy}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSortBy('featured')}
                    aria-label="Reset sort"
                  >
                    ✕
                  </button>
                </span>
              )}

              <button
                type="button"
                className="clear-all-link-btn"
                onClick={handleClearAllFilters}
              >
                <RotateCcw size={12} />
                <span>{activeLang === 'tr' ? 'Tümünü Temizle' : 'Clear All'}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          3. BOOKS GRID & CATALOG
          ========================================================================= */}
      <section className="store-catalog-grid-section" aria-label="Bookstore Catalog">
        <div className="container-custom">
          {filteredBooks.length > 0 ? (
            <>
              <div className="store-books-grid" id="books-catalog-grid">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onQuickView={handleOpenQuickView}
                    featured={book.isFeatured}
                  />
                ))}
              </div>

              {/* Bottom Catalog Count */}
              <div className="catalog-bottom-meta text-center">
                <p className="catalog-count-text">
                  {activeLang === 'tr'
                    ? `Toplam ${filteredBooks.length} prestij eser listelenmektedir.`
                    : `Displaying ${filteredBooks.length} prestige editions.`}
                </p>
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="catalog-empty-card text-center" id="catalog-empty-state">
              <BookOpen size={48} className="text-gold" style={{ margin: '0 auto 1rem auto', opacity: 0.7 }} />
              <h3 className="serif-title text-gold-light" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                {activeLang === 'tr' ? 'Eşleşen Eser Bulunamadı' : 'No Matching Titles Found'}
              </h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 1.5rem auto' }}>
                {activeLang === 'tr'
                  ? 'Arama kriterlerinize uygun kitap bulunamadı. Lütfen filtrelerinizi sıfırlayın veya farklı bir anahtar kelime deneyin.'
                  : 'We could not find any titles matching your selected filters. Please adjust your criteria or reset filters.'}
              </p>
              <button
                type="button"
                className="btn btn-gold"
                onClick={handleClearAllFilters}
              >
                <RotateCcw size={16} />
                <span>{activeLang === 'tr' ? 'Filtreleri Sıfırla' : 'Reset All Filters'}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          4. COLLECTOR SPOTLIGHT BANNER
          ========================================================================= */}
      <section className="store-spotlight-section">
        <div className="container-custom">
          <div className="store-spotlight-card">
            <div className="spotlight-content-col">
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'ÖZEL KOLEKSİYON BASKISI' : 'SPECIAL COLLECTOR’S EDITION'}
              </span>
              <h2 className="serif-title text-gold-light" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {activeLang === 'tr'
                  ? 'Kişiye Özel İmzalı & Ciltli Prestij Eserler'
                  : 'Bespoke Bound & Author-Signed First Editions'}
              </h2>
              <p style={{ color: 'var(--text-silver)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                {activeLang === 'tr'
                  ? 'PENNA BOOKS koleksiyonundaki tüm eserler, özel numaratörlü damgası ve yazarın ıslak imzalı sertifikasıyla sipariş edilebilir. Mayfair atölyemizde el işçiliğiyle hazırlanan ipek şömizler ve altın varaklı kenar boyamaları ile kütüphanenize kalıcı değer katın.'
                  : 'Every volume in the PENNA collection can be ordered with hand-numbered certificate of authenticity and author signature. Handcrafted in our Mayfair bindery with gold-gilded edges and archival presentation slipcases.'}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact?subject=special-order" className="btn btn-gold">
                  <Bookmark size={16} />
                  <span>{activeLang === 'tr' ? 'Özel Koleksiyon Siparişi Ver' : 'Request Collector’s Edition'}</span>
                </Link>
                <Link href="/authors" className="btn btn-outline-gold">
                  <span>{activeLang === 'tr' ? 'Yazarlarımızı Keşfedin' : 'Meet Our Authors'}</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>

            <div className="spotlight-visual-col">
              <div className="spotlight-seal-container">
                <div className="spotlight-seal-ring">
                  <Sparkles size={32} className="text-gold" />
                  <span className="spotlight-seal-text">PENNA MAYFAIR SEAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        book={quickViewBook}
        isOpen={isQuickViewOpen}
        onClose={handleCloseQuickView}
      />
    </div>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<div className="container-custom" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--gold-primary)' }}>Loading Catalog...</div>}>
      <StoreContent />
    </Suspense>
  );
}
