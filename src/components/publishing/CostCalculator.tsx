'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  calculatorConfig as defaultConfig,
  publishingServices,
  CalculatorConfig,
  ServicePackage,
} from '../../data/services';
import { useLanguage, useCurrency } from '../../context';
import {
  Calculator,
  Sliders,
  Sparkles,
  BookOpen,
  Feather,
  Layers,
  Crown,
  Check,
  CheckCircle2,
  HelpCircle,
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  Send,
  Info,
  DollarSign,
  FileCheck,
  Palette,
  Volume2,
  TrendingUp,
  X,
} from 'lucide-react';

export interface CostCalculatorProps {
  config?: CalculatorConfig;
  className?: string;
  onQuoteRequest?: (quoteData: QuoteFormData) => void;
}

export type BookGenre =
  | 'fiction'
  | 'non-fiction'
  | 'philosophy'
  | 'history'
  | 'poetry'
  | 'children'
  | 'art';

export type BookFormatOption = 'paperback' | 'hardcover' | 'ebook';

export interface QuoteFormData {
  pageCount: number;
  wordCount: number;
  genre: BookGenre;
  format: BookFormatOption;
  selectedAddons: Record<string, boolean>;
  totalGBP: number;
  totalTRY: number;
  recommendedPackageName: string;
  authorName?: string;
  authorEmail?: string;
  authorPhone?: string;
  bookTitle?: string;
  notes?: string;
}

export function CostCalculator({
  config = defaultConfig,
  className = '',
  onQuoteRequest,
}: CostCalculatorProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, formatPrice, formatAmount } = useCurrency();

  const activeLang = isLangHydrated ? lang : 'tr';

  // Calculator Configuration States
  const [pageCount, setPageCount] = useState<number>(200);
  const [genre, setGenre] = useState<BookGenre>('fiction');
  const [format, setFormat] = useState<BookFormatOption>('hardcover');
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    coverArt: true,
    editing: true,
    amazonSEO: true,
    audiobook: false,
  });

  // Quote Request Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    authorName: '',
    authorEmail: '',
    authorPhone: '',
    bookTitle: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Genre definitions with multilingual labels & descriptions
  const genresList: { id: BookGenre; label: { tr: string; en: string }; icon: React.ReactNode }[] = [
    {
      id: 'fiction',
      label: { tr: 'Kurgu & Roman', en: 'Fiction & Novel' },
      icon: <BookOpen size={16} />,
    },
    {
      id: 'non-fiction',
      label: { tr: 'Kurgu Dışı & Biyografi', en: 'Non-Fiction & Memoir' },
      icon: <FileCheck size={16} />,
    },
    {
      id: 'philosophy',
      label: { tr: 'Felsefe & Düşünce', en: 'Philosophy & Essays' },
      icon: <Feather size={16} />,
    },
    {
      id: 'history',
      label: { tr: 'Tarih & Araştırma', en: 'History & Academia' },
      icon: <Crown size={16} />,
    },
    {
      id: 'poetry',
      label: { tr: 'Şiir & Edebi Metin', en: 'Poetry & Verse' },
      icon: <Sparkles size={16} />,
    },
    {
      id: 'children',
      label: { tr: 'Çocuk & Resimli Kitap', en: "Children's & Picture Book" },
      icon: <Palette size={16} />,
    },
    {
      id: 'art',
      label: { tr: 'Sanat & Prestij Monografi', en: 'Art & Monograph' },
      icon: <Layers size={16} />,
    },
  ];

  // Format options with pricing
  const formatsList: {
    id: BookFormatOption;
    title: { tr: string; en: string };
    desc: { tr: string; en: string };
    badge: { tr: string; en: string };
    extraGBP: number;
    extraTRY: number;
  }[] = [
    {
      id: 'paperback',
      title: {
        tr: 'Karton Kapak (Paperback)',
        en: 'Paperback (Trade Softcover)',
      },
      desc: {
        tr: 'Avrupa standartlarında asitsiz kâğıt, mat/parlak laminasyonlu esnek kapak.',
        en: 'European acid-free paper, premium soft touch lamination.',
      },
      badge: { tr: 'Standart', en: 'Standard' },
      extraGBP: config.formatPricing.paperback.gbp,
      extraTRY: config.formatPricing.paperback.try,
    },
    {
      id: 'hardcover',
      title: {
        tr: 'Lüks Sert Cilt (Casebound Cloth/Jacket)',
        en: 'Luxury Hardcover (Casebound Foil)',
      },
      desc: {
        tr: 'Kumaş/şömizli sert kapak, altın varak baskı ve kurdele ayraç.',
        en: 'Cloth casebound with custom foil embossing and satin ribbon bookmark.',
      },
      badge: { tr: 'En Çok Tercih Edilen', en: 'Author Favorite' },
      extraGBP: config.formatPricing.hardcover.gbp,
      extraTRY: config.formatPricing.hardcover.try,
    },
    {
      id: 'ebook',
      title: {
        tr: 'e-Kitap & Kindle (ePUB/MOBI)',
        en: 'eBook & Global Digital (ePUB)',
      },
      desc: {
        tr: 'Amazon Kindle, Apple Books ve Kobo uyumlu akıcı mizanpaj.',
        en: 'Validated reflowable ePUB for Kindle, Apple Books, and Kobo stores.',
      },
      badge: { tr: 'Küresel Dijital', en: 'Global Digital' },
      extraGBP: config.formatPricing.ebook.gbp,
      extraTRY: config.formatPricing.ebook.try,
    },
  ];

  // Add-ons list with pricing
  const addonsList = [
    {
      id: 'coverArt',
      icon: <Palette size={18} className="text-gold" />,
      title: {
        tr: 'Özel Varaklı / İllüstratif Kapak Tasarımı',
        en: 'Bespoke Illustrated & Gold Foil Cover Art',
      },
      desc: {
        tr: 'Londra tasarım stüdyomuzdan 3 özgün konsept ve altın varak baskı hazırlığı.',
        en: '3 custom creative concepts and print-ready gold foil typography.',
      },
      priceGBP: config.addonPricing.coverArt.gbp,
      priceTRY: config.addonPricing.coverArt.try,
    },
    {
      id: 'editing',
      icon: <Feather size={18} className="text-gold" />,
      title: {
        tr: 'Kapsamlı Editöryal İnceleme & Redaksiyon',
        en: 'Comprehensive Developmental & Line Editing',
      },
      desc: {
        tr: 'Kıdemli edebiyat editörlerimizle çift turlu edebi redaksiyon ve mizanpaj.',
        en: 'Two rigorous passes of developmental and copy editing by senior editors.',
      },
      priceGBP: config.addonPricing.editing.gbp,
      priceTRY: config.addonPricing.editing.try,
    },
    {
      id: 'amazonSEO',
      icon: <TrendingUp size={18} className="text-gold" />,
      title: {
        tr: 'Amazon Çok Satan SEO & Küresel Reklam Lansmanı',
        en: 'Amazon Bestseller SEO & Worldwide Ad Campaign',
      },
      desc: {
        tr: 'Amazon A+ görsel içerik, hedef anahtar kelimeler ve PPC lansman yönetimi.',
        en: 'A+ visual modules, high-converting keyword indexing, and launch PPC ads.',
      },
      priceGBP: config.addonPricing.amazonSEO.gbp,
      priceTRY: config.addonPricing.amazonSEO.try,
    },
    {
      id: 'audiobook',
      icon: <Volume2 size={18} className="text-gold" />,
      title: {
        tr: 'Sesli Kitap Prodüksiyonu (Audible & Storytel)',
        en: 'Audiobook Studio Production (Audible & Spotify)',
      },
      desc: {
        tr: 'Profesyonel tiyatro seslendirmesi, stüdyo mastering ve küresel dağıtım.',
        en: 'Professional voice narrator casting, studio mastering, and global release.',
      },
      priceGBP: config.addonPricing.audiobook.gbp,
      priceTRY: config.addonPricing.audiobook.try,
    },
  ];

  // Approximate word count (standard: ~275 words per book page)
  const approxWords = useMemo(() => pageCount * 275, [pageCount]);
  const readingTimeHours = useMemo(() => Math.round((approxWords / 220 / 60) * 10) / 10, [approxWords]);

  // Calculations
  const calculations = useMemo(() => {
    const genreMultiplier = config.genreMultipliers[genre] || 1.0;

    // Base production cost
    const baseProductionGBP = config.basePriceGBP * genreMultiplier;
    const baseProductionTRY = config.basePriceTRY * genreMultiplier;

    // Page count adjustment (beyond 100 base pages)
    const extraPages = Math.max(0, pageCount - 100);
    const pageCostGBP = extraPages * config.pageMultiplierGBP;
    const pageCostTRY = extraPages * config.pageMultiplierTRY;

    // Format cost
    const formatCostGBP = config.formatPricing[format]?.gbp || 0;
    const formatCostTRY = config.formatPricing[format]?.try || 0;

    // Add-on costs
    let addonTotalGBP = 0;
    let addonTotalTRY = 0;

    if (selectedAddons.coverArt) {
      addonTotalGBP += config.addonPricing.coverArt.gbp;
      addonTotalTRY += config.addonPricing.coverArt.try;
    }
    if (selectedAddons.editing) {
      addonTotalGBP += config.addonPricing.editing.gbp;
      addonTotalTRY += config.addonPricing.editing.try;
    }
    if (selectedAddons.amazonSEO) {
      addonTotalGBP += config.addonPricing.amazonSEO.gbp;
      addonTotalTRY += config.addonPricing.amazonSEO.try;
    }
    if (selectedAddons.audiobook) {
      addonTotalGBP += config.addonPricing.audiobook.gbp;
      addonTotalTRY += config.addonPricing.audiobook.try;
    }

    const totalGBP = Math.round(baseProductionGBP + pageCostGBP + formatCostGBP + addonTotalGBP);
    const totalTRY = Math.round(baseProductionTRY + pageCostTRY + formatCostTRY + addonTotalTRY);

    // Recommend Best Matching Package
    let recommendedPackage: {
      name: { tr: string; en: string };
      badge: { tr: string; en: string };
      slug: string;
      desc: { tr: string; en: string };
    };

    if (selectedAddons.audiobook || pageCount > 350 || genre === 'art') {
      recommendedPackage = {
        name: { tr: 'Kraliyet Koleksiyoneri Paketi', en: "Royal Collector's Edition" },
        badge: { tr: 'Tam Kapsamlı & Prestij', en: 'Flagship Collector Edition' },
        slug: 'royal-collector',
        desc: {
          tr: 'Lüks kumaş cilt, özel şömiz, çift dil editörlük ve sesli kitap prodüksiyonu dahil.',
          en: 'Bespoke clothbound casing, dual-language editorial mastery, and audiobook included.',
        },
      };
    } else if (format === 'hardcover' || selectedAddons.amazonSEO || selectedAddons.coverArt || pageCount > 180) {
      recommendedPackage = {
        name: { tr: 'Prestij Küresel Paket', en: 'Prestige Global Edition' },
        badge: { tr: 'En Çok Tercih Edilen', en: 'Best Value Recommendation' },
        slug: 'prestige-global',
        desc: {
          tr: 'Altın varaklı lüks cilt, iki tur editöryal inceleme ve Amazon Bestseller pazarlama paketi.',
          en: 'Gold foil luxury hardcover, two rounds of editing, and Amazon Bestseller launch ads.',
        },
      };
    } else {
      recommendedPackage = {
        name: { tr: 'Klasik Yazar Paketi', en: 'Classic Author Package' },
        badge: { tr: 'Başlangıç Seviyesi', en: 'Standard Starter' },
        slug: 'classic-author',
        desc: {
          tr: 'Resmi ISBN, standart mizanpaj, 140+ ülkede dijital ve karton kapak dağıtımı.',
          en: 'Official ISBN cataloging, clean typesetting, and global distribution.',
        },
      };
    }

    return {
      genreMultiplier,
      baseProductionGBP,
      baseProductionTRY,
      pageCostGBP,
      pageCostTRY,
      formatCostGBP,
      formatCostTRY,
      addonTotalGBP,
      addonTotalTRY,
      totalGBP,
      totalTRY,
      recommendedPackage,
    };
  }, [pageCount, genre, format, selectedAddons, config]);

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => ({
      ...prev,
      [addonId]: !prev[addonId],
    }));
  };

  const handleOpenQuoteModal = () => {
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const quotePayload: QuoteFormData = {
      pageCount,
      wordCount: approxWords,
      genre,
      format,
      selectedAddons,
      totalGBP: calculations.totalGBP,
      totalTRY: calculations.totalTRY,
      recommendedPackageName:
        calculations.recommendedPackage.name[activeLang] ||
        calculations.recommendedPackage.name.tr,
      authorName: formData.authorName,
      authorEmail: formData.authorEmail,
      authorPhone: formData.authorPhone,
      bookTitle: formData.bookTitle,
      notes: formData.notes,
    };

    if (onQuoteRequest) {
      onQuoteRequest(quotePayload);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <section id="publishing-cost-calculator" className={`cost-calculator-section ${className}`}>
      {/* Section Header */}
      <div className="cost-calculator-header">
        <div className="cost-calculator-badge">
          <Calculator size={14} className="text-gold" />
          <span>{t.calculatorSection?.badge || (activeLang === 'tr' ? 'ŞEFFAF YAYIN MALİYETİ SİMÜLATÖRÜ' : 'TRANSPARENT INVESTMENT ESTIMATOR')}</span>
        </div>

        <h2 className="cost-calculator-title serif-title">
          {t.calculatorSection?.title || (activeLang === 'tr' ? 'Yayın Yatırımınızı' : 'Calculate Your')}
          {' '}
          <span className="gold-gradient-text">
            {t.calculatorSection?.titleHighlight || (activeLang === 'tr' ? 'Anında Hesaplayın' : 'Publishing Investment')}
          </span>
        </h2>

        <p className="cost-calculator-subtitle">
          {t.calculatorSection?.subtitle ||
            (activeLang === 'tr'
              ? 'Sayfa sayısı, cilt seçimi ve ek prestij hizmetlerinize göre anlık, şeffaf ve bağlayıcı olmayan tahmini yayın maliyeti simülasyonu.'
              : 'Real-time interactive estimate tailored to your volume, binding choice, and bespoke editorial inclusions.')}
        </p>
      </div>

      {/* Main Interactive Grid: Controls (Left) & Live Quote Summary (Right) */}
      <div className="cost-calculator-grid">
        {/* LEFT COLUMN: SIMULATOR CONTROLS */}
        <div className="cost-calc-controls-pane">
          {/* CONTROL 1: PAGE COUNT & WORD COUNT SLIDER */}
          <div className="calc-control-group">
            <div className="calc-group-header">
              <label htmlFor="calc-page-slider" className="calc-group-label">
                <Sliders size={16} className="text-gold" />
                <span>{t.calculatorSection?.pageCountLabel || (activeLang === 'tr' ? 'Tahmini Sayfa Sayısı' : 'Estimated Page Count')}</span>
              </label>

              <div className="calc-page-number-display">
                <input
                  id="calc-page-input"
                  type="number"
                  min="50"
                  max="800"
                  step="10"
                  value={pageCount}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (!isNaN(val)) {
                      setPageCount(Math.max(50, Math.min(800, val)));
                    }
                  }}
                  className="calc-page-input-box"
                />
                <span className="calc-page-unit">{t.calculatorSection?.pages || (activeLang === 'tr' ? 'sayfa' : 'pages')}</span>
              </div>
            </div>

            {/* Range Slider */}
            <div className="calc-slider-wrapper">
              <input
                id="calc-page-slider"
                type="range"
                min="50"
                max="800"
                step="5"
                value={pageCount}
                onChange={(e) => setPageCount(Number(e.target.value))}
                className="calc-range-slider"
                aria-valuemin={50}
                aria-valuemax={800}
                aria-valuenow={pageCount}
                aria-label={activeLang === 'tr' ? 'Sayfa Sayısı' : 'Page Count'}
              />
              <div className="calc-slider-ticks">
                <span onClick={() => setPageCount(50)}>50p</span>
                <span onClick={() => setPageCount(150)}>150p</span>
                <span onClick={() => setPageCount(250)}>250p</span>
                <span onClick={() => setPageCount(400)}>400p</span>
                <span onClick={() => setPageCount(600)}>600p</span>
                <span onClick={() => setPageCount(800)}>800p</span>
              </div>
            </div>

            {/* Word count & reading time preview chips */}
            <div className="calc-page-meta-chips">
              <div className="calc-meta-chip">
                <FileCheck size={14} className="text-gold" />
                <span>
                  {t.calculatorSection?.wordCountEquivalent || (activeLang === 'tr' ? 'Yaklaşık Kelime:' : 'Approx. Words:')}{' '}
                  <strong>{approxWords.toLocaleString(activeLang === 'tr' ? 'tr-TR' : 'en-GB')} {t.calculatorSection?.words || 'kelime'}</strong>
                </span>
              </div>

              <div className="calc-meta-chip">
                <Clock size={14} className="text-gold" />
                <span>
                  {activeLang === 'tr' ? 'Ortalama Okuma Süresi:' : 'Avg. Reading Time:'}{' '}
                  <strong>{readingTimeHours} {activeLang === 'tr' ? 'saat' : 'hours'}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* CONTROL 2: GENRE / CATEGORY SELECTOR */}
          <div className="calc-control-group">
            <div className="calc-group-header">
              <label className="calc-group-label">
                <BookOpen size={16} className="text-gold" />
                <span>{t.calculatorSection?.genreLabel || (activeLang === 'tr' ? 'Kitap Türü & Edebi Kategori' : 'Book Genre & Literary Category')}</span>
              </label>
            </div>

            <div className="calc-genre-chips-grid">
              {genresList.map((g) => {
                const isSelected = genre === g.id;
                const genreLabel = g.label[activeLang] || g.label.tr;

                return (
                  <button
                    key={g.id}
                    type="button"
                    className={`calc-genre-chip ${isSelected ? 'genre-selected' : ''}`}
                    onClick={() => setGenre(g.id)}
                    id={`genre-btn-${g.id}`}
                  >
                    <span className="genre-chip-icon">{g.icon}</span>
                    <span className="genre-chip-label">{genreLabel}</span>
                    {isSelected && <Check size={14} className="genre-check" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CONTROL 3: BINDING & FORMAT SELECTION */}
          <div className="calc-control-group">
            <div className="calc-group-header">
              <label className="calc-group-label">
                <Layers size={16} className="text-gold" />
                <span>{t.calculatorSection?.formatLabel || (activeLang === 'tr' ? 'Baskı ve Cilt Tercihi' : 'Binding & Format Selection')}</span>
              </label>
            </div>

            <div className="calc-formats-stack">
              {formatsList.map((fmt) => {
                const isSelected = format === fmt.id;
                const fmtTitle = fmt.title[activeLang] || fmt.title.tr;
                const fmtDesc = fmt.desc[activeLang] || fmt.desc.tr;
                const fmtBadge = fmt.badge[activeLang] || fmt.badge.tr;
                const fmtPrice = formatPrice(fmt.extraGBP, fmt.extraTRY);

                return (
                  <div
                    key={fmt.id}
                    className={`calc-format-card ${isSelected ? 'format-selected' : ''}`}
                    onClick={() => setFormat(fmt.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setFormat(fmt.id);
                    }}
                    id={`format-card-${fmt.id}`}
                  >
                    <div className="format-card-radio">
                      <div className={`custom-radio-circle ${isSelected ? 'checked' : ''}`}>
                        {isSelected && <div className="radio-inner-dot" />}
                      </div>
                    </div>

                    <div className="format-card-content">
                      <div className="format-card-title-row">
                        <span className="format-card-title">{fmtTitle}</span>
                        <span className="format-badge-pill">{fmtBadge}</span>
                      </div>
                      <p className="format-card-desc">{fmtDesc}</p>
                    </div>

                    <div className="format-card-price">
                      {fmt.extraGBP === 0 ? (
                        <span className="format-price-included">
                          {activeLang === 'tr' ? 'Dahil' : 'Included'}
                        </span>
                      ) : (
                        <span className="format-price-extra">+{fmtPrice}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CONTROL 4: OPTIONAL PRESTIGE ADD-ONS */}
          <div className="calc-control-group">
            <div className="calc-group-header">
              <label className="calc-group-label">
                <Sparkles size={16} className="text-gold" />
                <span>{t.calculatorSection?.addOnsLabel || (activeLang === 'tr' ? 'Opsiyonel Prestij Hizmetleri' : 'Optional Prestige Add-ons')}</span>
              </label>
            </div>

            <div className="calc-addons-grid">
              {addonsList.map((addon) => {
                const isChecked = !!selectedAddons[addon.id];
                const addonTitle = addon.title[activeLang] || addon.title.tr;
                const addonDesc = addon.desc[activeLang] || addon.desc.tr;
                const addonPrice = formatPrice(addon.priceGBP, addon.priceTRY);

                return (
                  <div
                    key={addon.id}
                    className={`calc-addon-item ${isChecked ? 'addon-active' : ''}`}
                    onClick={() => toggleAddon(addon.id)}
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') toggleAddon(addon.id);
                    }}
                    id={`addon-card-${addon.id}`}
                  >
                    <div className="addon-checkbox-wrap">
                      <div className={`custom-checkbox-box ${isChecked ? 'checked' : ''}`}>
                        {isChecked && <Check size={14} className="checkbox-check" />}
                      </div>
                    </div>

                    <div className="addon-info-wrap">
                      <div className="addon-icon-title">
                        {addon.icon}
                        <h4 className="addon-title">{addonTitle}</h4>
                      </div>
                      <p className="addon-desc">{addonDesc}</p>
                    </div>

                    <div className="addon-price-tag">
                      <span className="addon-price-amount">+{addonPrice}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE ESTIMATE & RECOMMENDATION CARD (STICKY) */}
        <div className="cost-calc-summary-pane">
          <div className="calc-summary-card">
            {/* Ambient Gold Border Effect */}
            <div className="summary-glow-underlay" aria-hidden="true" />

            <div className="summary-card-header">
              <span className="summary-badge-top">
                <Award size={13} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Canlı Yatırım Özeti' : 'Live Investment Summary'}</span>
              </span>

              <h3 className="summary-card-title serif-title">
                {t.calculatorSection?.summaryPackage || (activeLang === 'tr' ? 'Tahmini Yayın Bütçesi' : 'Estimated Investment')}
              </h3>
            </div>

            {/* Total Price Display */}
            <div className="summary-total-container">
              <span className="summary-total-label">
                {t.calculatorSection?.estimatedTotal || (activeLang === 'tr' ? 'Tahmini Toplam Yatırım:' : 'Estimated Total Investment:')}
              </span>
              <div className="summary-total-price-wrap">
                <span className="summary-total-amount gold-gradient-text">
                  {formatPrice(calculations.totalGBP, calculations.totalTRY)}
                </span>
              </div>
              <span className="summary-tax-note">
                {activeLang === 'tr' ? 'Tüm prodüksiyon ve uluslararası tescil işlemleri dahil' : 'Comprehensive production & worldwide registry included'}
              </span>
            </div>

            {/* Recommended Package Callout */}
            <div className="summary-recommended-package-box">
              <div className="recommended-pkg-header">
                <Crown size={16} className="text-gold" />
                <span className="recommended-pkg-tag">
                  {calculations.recommendedPackage.badge[activeLang] ||
                    calculations.recommendedPackage.badge.tr}
                </span>
              </div>
              <h4 className="recommended-pkg-name serif-title">
                {calculations.recommendedPackage.name[activeLang] ||
                  calculations.recommendedPackage.name.tr}
              </h4>
              <p className="recommended-pkg-desc">
                {calculations.recommendedPackage.desc[activeLang] ||
                  calculations.recommendedPackage.desc.tr}
              </p>
            </div>

            {/* Itemized Cost Breakdown */}
            <div className="summary-breakdown-section">
              <h5 className="breakdown-heading">
                {t.calculatorSection?.summaryBreakdown || (activeLang === 'tr' ? 'Maliyet Detayları' : 'Itemized Cost Breakdown')}
              </h5>

              <ul className="breakdown-list">
                <li className="breakdown-item">
                  <span className="breakdown-item-name">
                    {t.calculatorSection?.baseProduction || (activeLang === 'tr' ? 'Temel Prodüksiyon & ISBN/Kayıtlar' : 'Base Production & Registry')}
                  </span>
                  <span className="breakdown-item-price">
                    {formatPrice(calculations.baseProductionGBP, calculations.baseProductionTRY)}
                  </span>
                </li>

                {pageCount > 100 && (
                  <li className="breakdown-item">
                    <span className="breakdown-item-name">
                      {activeLang === 'tr' ? `Ek Sayfa Prodüksiyonu (${pageCount - 100} sayfa)` : `Volume Surcharge (${pageCount - 100} pages)`}
                    </span>
                    <span className="breakdown-item-price">
                      +{formatPrice(calculations.pageCostGBP, calculations.pageCostTRY)}
                    </span>
                  </li>
                )}

                {calculations.formatCostGBP > 0 && (
                  <li className="breakdown-item">
                    <span className="breakdown-item-name">
                      {format === 'hardcover'
                        ? activeLang === 'tr'
                          ? 'Lüks Sert Cilt ve Varak Kapak'
                          : 'Hardcover Clothbound Casing'
                        : activeLang === 'tr'
                        ? 'e-Kitap ePUB Formatı'
                        : 'eBook ePUB Output'}
                    </span>
                    <span className="breakdown-item-price">
                      +{formatPrice(calculations.formatCostGBP, calculations.formatCostTRY)}
                    </span>
                  </li>
                )}

                {calculations.addonTotalGBP > 0 && (
                  <li className="breakdown-item">
                    <span className="breakdown-item-name">
                      {t.calculatorSection?.selectedAddons || (activeLang === 'tr' ? 'Seçilen Ek Prestij Hizmetleri' : 'Selected Add-ons')}
                    </span>
                    <span className="breakdown-item-price">
                      +{formatPrice(calculations.addonTotalGBP, calculations.addonTotalTRY)}
                    </span>
                  </li>
                )}
              </ul>
            </div>

            {/* Inclusions Guarantee List */}
            <div className="summary-guarantees">
              <div className="summary-guarantee-item">
                <ShieldCheck size={15} className="text-gold" />
                <span>{activeLang === 'tr' ? '%100 Yazar Telif Mülkiyeti' : '100% Author Royalty Retained'}</span>
              </div>
              <div className="summary-guarantee-item">
                <Award size={15} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Resmi Nielsen UK & TR ISBN ve Barkod' : 'Official Nielsen UK & TR ISBN Registry'}</span>
              </div>
              <div className="summary-guarantee-item">
                <BookOpen size={15} className="text-gold" />
                <span>{activeLang === 'tr' ? '140+ Ülkede Amazon & Kitapçı Dağıtımı' : 'Live Distribution in 140+ Countries'}</span>
              </div>
            </div>

            {/* Action Button to Open Direct Quote Form */}
            <div className="summary-action-block">
              <button
                type="button"
                className="btn btn-gold btn-full summary-quote-btn"
                onClick={handleOpenQuoteModal}
                id="calc-open-quote-modal-btn"
              >
                <Send size={16} />
                <span>{t.calculatorSection?.requestCustomQuote || (activeLang === 'tr' ? 'Bu Paket İçin Resmi Teklif İsteyin' : 'Request Formal Proposal for This Setup')}</span>
              </button>

              <Link
                href="/consultation"
                className="btn btn-outline btn-full summary-consultation-btn"
                id="calc-book-consultation-link"
              >
                <Clock size={15} />
                <span>{activeLang === 'tr' ? '30 Dk Ücretsiz Danışmanlık Randevusu' : '30-Min Free Strategy Consultation'}</span>
              </Link>
            </div>

            {/* Disclaimer Notice */}
            <p className="summary-disclaimer">
              {t.calculatorSection?.estimatedNotice ||
                (activeLang === 'tr'
                  ? '*Nihai maliyet, taslak incelemesi ve özel kâğıt/cilt gereksinimlerine göre resmi sözleşmede kesinleşir.'
                  : '*Final official quote is confirmed following manuscript appraisal and technical volume specifications.')}
            </p>
          </div>
        </div>
      </div>

      {/* DIRECT QUOTE REQUEST MODAL */}
      {isModalOpen && (
        <div className="calc-modal-backdrop" onClick={handleCloseModal}>
          <div
            className="calc-modal-container"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="calc-modal-title"
          >
            <button
              type="button"
              className="calc-modal-close-btn"
              onClick={handleCloseModal}
              aria-label={activeLang === 'tr' ? 'Kapat' : 'Close'}
            >
              <X size={20} />
            </button>

            {isSubmitted ? (
              <div className="calc-modal-success">
                <div className="calc-modal-success-icon">
                  <CheckCircle2 size={48} className="text-gold" />
                </div>
                <h3 className="calc-modal-success-title serif-title">
                  {activeLang === 'tr' ? 'Teklif Talebiniz Alındı' : 'Proposal Request Received'}
                </h3>
                <p className="calc-modal-success-text">
                  {activeLang === 'tr'
                    ? `Sayın ${formData.authorName || 'Yazarımız'}, ${pageCount} sayfalık ${genresList.find(g => g.id === genre)?.label.tr} eseri için hazırladığımız ${formatPrice(calculations.totalGBP, calculations.totalTRY)} tutarındaki resmi teklif dosyanız 24 saat içinde e-posta adresinize iletilecektir.`
                    : `Dear ${formData.authorName || 'Author'}, your formal proposal for the ${pageCount}-page manuscript with estimated investment of ${formatPrice(calculations.totalGBP, calculations.totalTRY)} will be sent to your email within 24 hours.`}
                </p>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={handleCloseModal}
                >
                  <span>{activeLang === 'tr' ? 'Tamam' : 'Close'}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="calc-modal-form">
                <div className="calc-modal-header">
                  <div className="calc-modal-badge">
                    <Sparkles size={14} className="text-gold" />
                    <span>{activeLang === 'tr' ? 'Resmi Yayın Teklifi' : 'Formal Publishing Proposal'}</span>
                  </div>
                  <h3 id="calc-modal-title" className="calc-modal-title serif-title">
                    {activeLang === 'tr' ? 'Teklif Dosyanızı Talep Edin' : 'Request Your Tailored Proposal'}
                  </h3>
                  <p className="calc-modal-subtitle">
                    {activeLang === 'tr'
                      ? `Seçtiğiniz yapılandırma: ${pageCount} Sayfa • ${genresList.find(g => g.id === genre)?.label.tr} • ${formatPrice(calculations.totalGBP, calculations.totalTRY)}`
                      : `Selected setup: ${pageCount} Pages • ${genresList.find(g => g.id === genre)?.label.en} • ${formatPrice(calculations.totalGBP, calculations.totalTRY)}`}
                  </p>
                </div>

                <div className="calc-modal-fields">
                  <div className="calc-form-field">
                    <label htmlFor="author-name-input">
                      {activeLang === 'tr' ? 'Adınız Soyadınız *' : 'Your Full Name *'}
                    </label>
                    <input
                      id="author-name-input"
                      type="text"
                      required
                      value={formData.authorName}
                      onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                      placeholder={activeLang === 'tr' ? 'Örn. Ahmet Yılmaz' : 'e.g. Eleanor Vance'}
                      className="calc-input"
                    />
                  </div>

                  <div className="calc-form-field">
                    <label htmlFor="author-email-input">
                      {activeLang === 'tr' ? 'E-Posta Adresiniz *' : 'Email Address *'}
                    </label>
                    <input
                      id="author-email-input"
                      type="email"
                      required
                      value={formData.authorEmail}
                      onChange={(e) => setFormData({ ...formData, authorEmail: e.target.value })}
                      placeholder="author@penna.co.uk"
                      className="calc-input"
                    />
                  </div>

                  <div className="calc-form-field">
                    <label htmlFor="author-phone-input">
                      {activeLang === 'tr' ? 'Telefon Numaranız' : 'Phone Number'}
                    </label>
                    <input
                      id="author-phone-input"
                      type="tel"
                      value={formData.authorPhone}
                      onChange={(e) => setFormData({ ...formData, authorPhone: e.target.value })}
                      placeholder="+44 20 7946 0912 / +90 532 ..."
                      className="calc-input"
                    />
                  </div>

                  <div className="calc-form-field">
                    <label htmlFor="book-title-input">
                      {activeLang === 'tr' ? 'Taslak / Kitap Başlığı (Varsa)' : 'Manuscript / Book Title (Optional)'}
                    </label>
                    <input
                      id="book-title-input"
                      type="text"
                      value={formData.bookTitle}
                      onChange={(e) => setFormData({ ...formData, bookTitle: e.target.value })}
                      placeholder={activeLang === 'tr' ? 'Eserinizin adı veya çalışma başlığı' : 'Title of your work'}
                      className="calc-input"
                    />
                  </div>

                  <div className="calc-form-field">
                    <label htmlFor="author-notes-input">
                      {activeLang === 'tr' ? 'Özel Notlar veya Beklentileriniz' : 'Additional Notes or Requirements'}
                    </label>
                    <textarea
                      id="author-notes-input"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder={activeLang === 'tr' ? 'Hedeflenen yayın tarihi, özel matbaa istekleri vb.' : 'Target launch date, special requests, etc.'}
                      className="calc-textarea"
                    />
                  </div>
                </div>

                <div className="calc-modal-actions">
                  <button
                    type="submit"
                    className="btn btn-gold btn-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>{activeLang === 'tr' ? 'Gönderiliyor...' : 'Submitting...'}</span>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>{activeLang === 'tr' ? 'Resmi Teklifi E-Postama Gönder' : 'Send Proposal to My Email'}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
