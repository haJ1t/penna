'use client';

import React from 'react';
import { BookGenre, BookFormat, genresList } from '../../data/books';
import { useLanguage } from '../../context';
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  BookOpen,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating';

export interface FilterBarProps {
  selectedGenre: BookGenre | 'all';
  onSelectGenre: (genre: BookGenre | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalResults?: number;
  selectedFormat?: BookFormat | 'all';
  onSelectFormat?: (format: BookFormat | 'all') => void;
  onClearFilters?: () => void;
  className?: string;
}

export function FilterBar({
  selectedGenre,
  onSelectGenre,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalResults,
  selectedFormat = 'all',
  onSelectFormat,
  onClearFilters,
  className = '',
}: FilterBarProps) {
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const genreLabels: Record<string, string> = {
    all: t.storeSection.allGenres || 'Tüm Eserler',
    fiction: t.storeSection.fiction || 'Edebiyat & Roman',
    'non-fiction': t.storeSection.nonFiction || 'Kurgu Dışı',
    philosophy: t.storeSection.philosophy || 'Felsefe & Düşünce',
    history: t.storeSection.history || 'Tarih & Kültür',
    poetry: t.storeSection.poetry || 'Şiir & Antoloji',
    children: t.storeSection.children || 'Çocuk Edebiyatı',
    art: t.storeSection.art || 'Sanat & Mimarlık',
  };

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'featured', label: t.storeSection.sortFeatured || 'Öne Çıkanlar' },
    { value: 'newest', label: t.storeSection.sortNewest || 'En Yeniler' },
    { value: 'price-asc', label: t.storeSection.sortPriceLow || 'Fiyat: Düşükten Yükseğe' },
    { value: 'price-desc', label: t.storeSection.sortPriceHigh || 'Fiyat: Yüksekten Düşüğe' },
    { value: 'rating', label: t.storeSection.sortRating || 'En Çok Beğenilenler' },
  ];

  const hasActiveFilters =
    selectedGenre !== 'all' ||
    searchQuery.trim().length > 0 ||
    (selectedFormat && selectedFormat !== 'all') ||
    sortBy !== 'featured';

  const handleClearAll = () => {
    onSelectGenre('all');
    onSearchChange('');
    onSortChange('featured');
    if (onSelectFormat) {
      onSelectFormat('all');
    }
    if (onClearFilters) {
      onClearFilters();
    }
  };

  return (
    <div className={`filter-bar-wrapper ${className}`} id="catalog-filter-bar">
      {/* Top Row: Search Box + Sort Dropdown + Results Counter */}
      <div className="filter-bar-controls-row">
        {/* Instant Search Box */}
        <div className="filter-search-box">
          <Search size={17} className="filter-search-icon" />
          <input
            type="text"
            className="filter-search-input"
            placeholder={t.storeSection.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label={t.storeSection.searchPlaceholder}
            id="book-catalog-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="filter-search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              title="Aramayı temizle"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Right Side: Results Counter + Sort Dropdown */}
        <div className="filter-sort-group">
          {totalResults !== undefined && (
            <div className="filter-results-counter">
              <span className="results-num text-gold font-bold">{totalResults}</span>{' '}
              <span className="results-label">
                {activeLang === 'tr' ? 'eser listeleniyor' : 'titles found'}
              </span>
            </div>
          )}

          {/* Sort Dropdown */}
          <div className="filter-sort-select-box">
            <ArrowUpDown size={15} className="filter-sort-icon" />
            <select
              className="filter-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label={t.storeSection.sortBy}
              id="book-catalog-sort-select"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Genre Pills Row */}
      <div className="filter-genres-container">
        <div className="filter-genres-scroll" role="tablist" aria-label="Book Genres">
          {/* 'All' Tab */}
          <button
            type="button"
            role="tab"
            aria-selected={selectedGenre === 'all'}
            className={`filter-genre-pill ${selectedGenre === 'all' ? 'is-active' : ''}`}
            onClick={() => onSelectGenre('all')}
          >
            <BookOpen size={14} className="pill-icon" />
            <span>{genreLabels.all}</span>
          </button>

          {/* Individual Genres */}
          {genresList.map((g) => {
            const isCurrent = selectedGenre === g.key;
            return (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                className={`filter-genre-pill ${isCurrent ? 'is-active' : ''}`}
                onClick={() => onSelectGenre(g.key)}
              >
                <span>{genreLabels[g.key] || g.key}</span>
              </button>
            );
          })}
        </div>

        {/* Format Sub-Filters (Hardcover / Paperback / eBook) */}
        {onSelectFormat && (
          <div className="filter-format-pills" role="group" aria-label="Filter by format">
            <button
              type="button"
              className={`format-toggle-pill ${selectedFormat === 'all' ? 'is-active' : ''}`}
              onClick={() => onSelectFormat('all')}
            >
              {activeLang === 'tr' ? 'Tüm Formatlar' : 'All Formats'}
            </button>
            <button
              type="button"
              className={`format-toggle-pill ${selectedFormat === 'hardcover' ? 'is-active' : ''}`}
              onClick={() => onSelectFormat('hardcover')}
            >
              {activeLang === 'tr' ? 'Ciltli' : 'Hardcover'}
            </button>
            <button
              type="button"
              className={`format-toggle-pill ${selectedFormat === 'paperback' ? 'is-active' : ''}`}
              onClick={() => onSelectFormat('paperback')}
            >
              {activeLang === 'tr' ? 'Karton' : 'Paperback'}
            </button>
            <button
              type="button"
              className={`format-toggle-pill ${selectedFormat === 'ebook' ? 'is-active' : ''}`}
              onClick={() => onSelectFormat('ebook')}
            >
              {activeLang === 'tr' ? 'e-Kitap' : 'eBook'}
            </button>
          </div>
        )}
      </div>

      {/* Active Filter Badges Bar (Shows if any filter is active) */}
      {hasActiveFilters && (
        <div className="filter-active-bar">
          <div className="filter-active-tags">
            <span className="filter-active-label">
              {activeLang === 'tr' ? 'Aktif Filtreler:' : 'Active Filters:'}
            </span>

            {selectedGenre !== 'all' && (
              <span className="filter-tag-chip">
                {genreLabels[selectedGenre]}
                <button
                  type="button"
                  onClick={() => onSelectGenre('all')}
                  aria-label="Remove genre filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="filter-tag-chip">
                "{searchQuery}"
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Remove search query"
                >
                  <X size={12} />
                </button>
              </span>
            )}

            {selectedFormat && selectedFormat !== 'all' && (
              <span className="filter-tag-chip">
                {selectedFormat.toUpperCase()}
                <button
                  type="button"
                  onClick={() => onSelectFormat && onSelectFormat('all')}
                  aria-label="Remove format filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
          </div>

          <button
            type="button"
            className="filter-reset-all-btn"
            onClick={handleClearAll}
          >
            <RotateCcw size={13} />
            <span>{t.storeSection.clearFilters}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterBar;
