'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { authors, Author } from '../../data/authors';
import { books } from '../../data/books';
import {
  Feather,
  BookOpen,
  MapPin,
  Calendar,
  Sparkles,
  Award,
  ArrowRight,
  ShieldCheck,
  Search,
  Bookmark,
  CheckCircle2,
  FileText,
  UserCheck,
} from 'lucide-react';

export default function AuthorsPage() {
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  // Filter authors based on search and genre
  const filteredAuthors = useMemo(() => {
    return authors.filter((author) => {
      const nameMatch = author.name.toLowerCase().includes(searchQuery.toLowerCase());
      const bioMatch =
        author.bio.tr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author.bio.en.toLowerCase().includes(searchQuery.toLowerCase());
      const roleMatch =
        author.role.tr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author.role.en.toLowerCase().includes(searchQuery.toLowerCase());

      const queryMatches = searchQuery.trim().length === 0 || nameMatch || bioMatch || roleMatch;

      const genreMatches =
        selectedGenre === 'all' ||
        author.genres.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase()));

      return queryMatches && genreMatches;
    });
  }, [searchQuery, selectedGenre]);

  const authorGenres = [
    { key: 'all', label: activeLang === 'tr' ? 'Tüm Yazarlar' : 'All Authors' },
    { key: 'fiction', label: activeLang === 'tr' ? 'Edebiyat & Kurgu' : 'Fiction' },
    { key: 'history', label: activeLang === 'tr' ? 'Tarih & Kültür' : 'History' },
    { key: 'philosophy', label: activeLang === 'tr' ? 'Felsefe & Düşünce' : 'Philosophy' },
    { key: 'poetry', label: activeLang === 'tr' ? 'Şiir & Antoloji' : 'Poetry' },
    { key: 'children', label: activeLang === 'tr' ? 'Çocuk Edebiyatı' : "Children's" },
    { key: 'academic', label: activeLang === 'tr' ? 'Akademi & Araştırma' : 'Scholarly' },
  ];

  return (
    <div className="authors-page-root" id="authors-directory-page">
      {/* =========================================================================
          1. HERO HEADER
          ========================================================================= */}
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr'
                  ? 'PENNA YAZARLAR TOPLULUĞU | LITERARY VOICES'
                  : 'PENNA AUTHORS GUILD | LITERARY VOICES'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {activeLang === 'tr' ? (
                <>
                  Edebiyatın ve Düşüncenin{' '}
                  <span className="gold-gradient-text">Seçkin İsimleri</span>
                </>
              ) : (
                <>
                  Distinguished Voices in{' '}
                  <span className="gold-gradient-text">Contemporary Literature</span>
                </>
              )}
            </h1>

            <p className="page-hero-subtitle">
              {activeLang === 'tr'
                ? 'Mayfair editoryal rehberliğiyle eserleri 140+ ülkede okurlarla buluşan akademisyenlerimiz, romancılarımız, şairlerimiz ve araştırmacılarımız.'
                : 'Acclaimed novelists, Oxford scholars, poets, and researchers whose volumes grace bookshelves in over 140 nations under the PENNA BOOKS imprint.'}
            </p>

            <div className="hero-cta-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/submit-manuscript" className="btn btn-gold">
                <FileText size={18} />
                <span>{activeLang === 'tr' ? 'PENNA Yazarı Olun' : 'Become a PENNA Author'}</span>
              </Link>
              <Link href="/book-consultation" className="btn btn-outline-gold">
                <Calendar size={18} />
                <span>{activeLang === 'tr' ? 'Editörle Tanışma Randevusu' : 'Book Editorial Session'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. FILTER & SEARCH TOOLBAR
          ========================================================================= */}
      <section className="authors-filter-section">
        <div className="container-custom">
          <div className="authors-toolbar-card">
            {/* Search Input */}
            <div className="author-search-box">
              <Search size={18} className="search-icon text-gold" />
              <input
                type="text"
                className="author-search-input"
                placeholder={
                  activeLang === 'tr'
                    ? 'Yazar adı, uzmanlık alanı veya edebi tür ara...'
                    : 'Search by author name, discipline, or genre...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Genre Filter Pills */}
            <div className="author-genre-pills">
              {authorGenres.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  className={`genre-pill-btn ${selectedGenre === g.key ? 'is-active' : ''}`}
                  onClick={() => setSelectedGenre(g.key)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. AUTHORS DIRECTORY GRID
          ========================================================================= */}
      <section className="authors-grid-section" aria-label="Author Profiles">
        <div className="container-custom">
          {filteredAuthors.length > 0 ? (
            <div className="authors-cards-grid">
              {filteredAuthors.map((author) => {
                const featuredBook = books.find((b) => b.id === author.featuredBookId);
                const featuredBookTitle = featuredBook
                  ? featuredBook.title[activeLang] || featuredBook.title.tr || featuredBook.title.en
                  : null;

                return (
                  <article
                    key={author.id}
                    id={author.id}
                    className="author-profile-card"
                  >
                    {/* Author Top Profile Row */}
                    <div className="author-card-header">
                      <div className="author-avatar-frame">
                        <img
                          src={author.avatar}
                          alt={author.name}
                          className="author-avatar-img"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/images/authors/leyla-karahan.svg';
                          }}
                        />
                        <div className="author-avatar-gold-ring" />
                      </div>

                      <div className="author-heading-meta">
                        <h2 className="author-name serif-title">{author.name}</h2>
                        <span className="author-role-badge">{author.role[activeLang]}</span>

                        <div className="author-meta-chips-row">
                          <span className="author-meta-chip">
                            <MapPin size={12} className="text-gold" />
                            <span>{author.location[activeLang]}</span>
                          </span>
                          <span className="author-meta-chip">
                            <Calendar size={12} className="text-gold" />
                            <span>
                              {activeLang === 'tr'
                                ? `${author.publishedWithPennaSince}'den beri`
                                : `Since ${author.publishedWithPennaSince}`}
                            </span>
                          </span>
                          <span className="author-meta-chip">
                            <BookOpen size={12} className="text-gold" />
                            <span>
                              {author.booksCount}{' '}
                              {activeLang === 'tr' ? 'Eser' : 'Titles'}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Pull Quote */}
                    <div className="author-quote-box">
                      <span className="quote-mark serif-title">&ldquo;</span>
                      <p className="quote-text serif-title">{author.quote[activeLang]}</p>
                    </div>

                    {/* Bio Snippet */}
                    <p className="author-bio-paragraph">{author.bio[activeLang]}</p>

                    {/* Genres Tag Cloud */}
                    <div className="author-genres-row">
                      {author.genres.map((genre, gIdx) => (
                        <span key={gIdx} className="author-genre-tag">
                          #{genre}
                        </span>
                      ))}
                    </div>

                    {/* Featured Book Link Card */}
                    {featuredBook && (
                      <div className="author-featured-book-bar">
                        <span className="featured-book-label">
                          <Bookmark size={13} className="text-gold" />
                          <span>{activeLang === 'tr' ? 'Öne Çıkan Eseri:' : 'Featured Volume:'}</span>
                        </span>
                        <Link
                          href={`/store/${featuredBook.id}`}
                          className="featured-book-link"
                          title={featuredBookTitle || ''}
                        >
                          <strong className="book-link-title serif-title">
                            {featuredBookTitle}
                          </strong>
                          <ArrowRight size={13} className="text-gold" />
                        </Link>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="catalog-empty-card text-center">
              <Feather size={44} className="text-gold" style={{ margin: '0 auto 1rem auto', opacity: 0.7 }} />
              <h3 className="serif-title text-gold-light" style={{ fontSize: '1.4rem' }}>
                {activeLang === 'tr' ? 'Eşleşen Yazar Bulunamadı' : 'No Authors Found'}
              </h3>
              <p style={{ color: 'var(--text-muted)' }}>
                {activeLang === 'tr'
                  ? 'Arama kriterlerinizi temizleyerek tüm yazar kadromuzu görüntüleyebilirsiniz.'
                  : 'Please clear your search query to view all author profiles.'}
              </p>
              <button
                type="button"
                className="btn btn-outline-gold"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGenre('all');
                }}
              >
                {activeLang === 'tr' ? 'Filtreleri Temizle' : 'Reset Search'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          4. "BECOME A PENNA AUTHOR" CALLOUT BANNER
          ========================================================================= */}
      <section className="author-join-banner-section">
        <div className="container-custom">
          <div className="author-join-card">
            <div className="join-header-col">
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'YAZAR BAŞVURUSU & YAYIN PROTOKOLÜ' : 'AUTHOR SUBMISSIONS & PUBLISHING PROTOCOL'}
              </span>
              <h2 className="serif-title text-gold-light" style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>
                {activeLang === 'tr'
                  ? 'Siz de Eserinizi PENNA BOOKS Ailesiyle Dünyaya Duyurun'
                  : 'Bring Your Voice to Global Readers with PENNA BOOKS'}
              </h2>
              <p style={{ color: 'var(--text-silver)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                {activeLang === 'tr'
                  ? 'Fikri mülkiyetinizin %100 sizde kaldığı, şeffaf telif raporlaması ve Mayfair zanaatkar ciltçiliği ile donatılmış yayıncılık modelimize katılın. Dosyanızı hemen değerlendirmeye gönderin.'
                  : 'Join an independent publishing house built on complete author sovereignty, 100% royalty retention, and Mayfair editorial mastery. Submit your draft today.'}
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/submit-manuscript" className="btn btn-gold">
                  <FileText size={16} />
                  <span>{activeLang === 'tr' ? 'Taslak Başvurusu Yap' : 'Submit Manuscript'}</span>
                </Link>
                <Link href="/book-consultation" className="btn btn-outline-gold">
                  <Calendar size={16} />
                  <span>{activeLang === 'tr' ? 'Yayın Direktörüyle Görüş' : 'Book Editorial Session'}</span>
                </Link>
              </div>
            </div>

            <div className="join-perks-col">
              <div className="join-perk-item">
                <ShieldCheck size={20} className="text-gold" />
                <div>
                  <strong>{activeLang === 'tr' ? '%100 Telif & Fikri Haklar' : '100% Copyright Ownership'}</strong>
                  <p>{activeLang === 'tr' ? 'Yayın gelirlerinizin ve haklarınızın tamamı sizin kalır.' : 'All royalties and rights remain strictly yours.'}</p>
                </div>
              </div>

              <div className="join-perk-item">
                <Award size={20} className="text-gold" />
                <div>
                  <strong>{activeLang === 'tr' ? 'Nielsen & British Library Tescili' : 'Nielsen & British Library Registry'}</strong>
                  <p>{activeLang === 'tr' ? 'Resmi 13 haneli uluslararası ISBN ve depozito.' : 'Official legal deposit and 13-digit global ISBN.'}</p>
                </div>
              </div>

              <div className="join-perk-item">
                <UserCheck size={20} className="text-gold" />
                <div>
                  <strong>{activeLang === 'tr' ? '140+ Ülke Dağıtımı' : 'Global Distribution'}</strong>
                  <p>{activeLang === 'tr' ? 'Amazon, Waterstones, Barnes & Noble rafları.' : 'Amazon, Waterstones, and IngramSpark bookstores.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
