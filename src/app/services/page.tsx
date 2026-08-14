'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage, useCurrency } from '../../context';
import { publishingServices, PublishingService } from '../../data/services';
import { PublishingSteps } from '../../components/publishing/PublishingSteps';
import { CostCalculator } from '../../components/publishing/CostCalculator';
import {
  BookOpen,
  Globe,
  Feather,
  Palette,
  Sparkles,
  Crown,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Calendar,
  FileText,
  Clock,
  Package,
  Layers,
  ChevronDown,
  ChevronUp,
  Calculator,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={24} />,
  Globe: <Globe size={24} />,
  Feather: <Feather size={24} />,
  Palette: <Palette size={24} />,
  Sparkles: <Sparkles size={24} />,
  Crown: <Crown size={24} />,
};

interface FAQItem {
  question: { tr: string; en: string };
  answer: { tr: string; en: string };
}

const servicesFAQs: FAQItem[] = [
  {
    question: {
      tr: 'Yayınlanan kitabımın telif ve mülkiyet hakları kime aittir?',
      en: 'Who retains copyright and publishing rights to my book?',
    },
    answer: {
      tr: 'PENNA BOOKS modelinde telif haklarının ve yayın gelirlerinin %100’ü yazara aittir. Geleneksel yayınevlerinin aksine hiçbir fikri mülkiyet devri talep etmeyiz. Tüm tescil belgeleri sizin adınıza düzenlenir.',
      en: 'Under the PENNA BOOKS publishing charter, 100% of copyright and royalties belong strictly to the author. We make no intellectual property claims; all official legal registrations are registered under your name.',
    },
  },
  {
    question: {
      tr: 'Kitabım hangi ülkelerde ve mağazalarda satışa sunulacak?',
      en: 'In which countries and retail channels will my book be available?',
    },
    answer: {
      tr: 'Eseriniz İngiltere, ABD, Avrupa, Japonya ve Avustralya başta olmak üzere 140+ ülkede Amazon (Kindle & Paperback & Hardcover), Barnes & Noble, Waterstones, IngramSpark küresel ağı ve Türkiye’de D&R, Kitapyurdu, Idefix gibi tüm ana platformlarda listelenir.',
      en: 'Your title is distributed across 140+ countries via Amazon (Kindle, Paperback & Hardcover), Barnes & Noble, Waterstones, IngramSpark global network of 40,000+ bookstores, and premier Turkish retailers.',
    },
  },
  {
    question: {
      tr: 'Yayın süreci ortalama ne kadar sürer?',
      en: 'How long does the complete publishing process typically take?',
    },
    answer: {
      tr: 'Eserinizin sayfa hacmine ve seçilen editoryal pakete bağlı olarak süreç ortalama 4 ila 8 hafta arasında tamamlanır. Hızlı lansman gerektiren akademik veya kurumsal projeler için hızlandırılmış Mayfair ekspres takvimi uygulanabilir.',
      en: 'Depending on manuscript length and service scope, the typical timeline is 4 to 8 weeks. For urgent corporate or academic monographs, an expedited Mayfair Fast-Track timeline is available.',
    },
  },
  {
    question: {
      tr: 'ISBN ve yasal depozito süreçlerini kim yürütür?',
      en: 'Who manages ISBN registration and official legal deposit?',
    },
    answer: {
      tr: 'PENNA BOOKS, İngiltere resmi tescil kurumu Nielsen BookData UK ve Türkiye Kültür Bakanlığı üzerinden uluslararası geçerli 13 haneli resmi ISBN ve barkodunuzu alır. Ayrıca British Library (İngiliz Kütüphanesi) ve Milli Kütüphane yasal depozito nüshalarını yayınevimiz bizzat teslim eder.',
      en: 'PENNA BOOKS procures official 13-digit ISBNs and barcodes through Nielsen BookData UK and the Turkish Ministry of Culture. We also fulfill statutory legal deposit copies with The British Library and National Archives.',
    },
  },
  {
    question: {
      tr: 'Satış gelirlerimi ve teliflerimi nasıl takip edebilirim?',
      en: 'How do I monitor sales metrics and receive royalty disbursements?',
    },
    answer: {
      tr: 'Her yazarımıza şeffaf satış takip raporlaması sunulur. Amazon KDP ve küresel distribütör verileri şeffaf şekilde derlenir ve telif hak edişleriniz üç aylık periyotlarla doğrudan banka hesabınıza transfer edilir.',
      en: 'Authors receive comprehensive reporting with transparent sales analytics from Amazon KDP and global distributors, with royalty disbursements transferred directly to your nominated bank account quarterly.',
    },
  },
  {
    question: {
      tr: 'Kendi yazar nüshalarımı indirimli olarak nasıl temin edebilirim?',
      en: 'How can I order additional author copies for book signings and events?',
    },
    answer: {
      tr: 'Yazarlarımız diledikleri zaman minimum adet sınırlaması olmaksızın doğrudan matbaa maliyetine ek yazar baskısı siparişi verebilir. İmzalı günleriniz, konferanslarınız veya özel dağıtımlarınız için hızlı teslimat sağlanır.',
      en: 'Authors may order unlimited author copies at direct print-at-cost pricing with no minimum quantities, delivered promptly for speaking engagements, book signings, and private distribution.',
    },
  },
];

export default function ServicesPage() {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, isHydrated: isCurrHydrated } = useCurrency();
  const activeLang = isLangHydrated ? lang : 'tr';

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);

  const filteredServices =
    activeCategory === 'all'
      ? publishingServices
      : publishingServices.filter((s) => s.slug === activeCategory || s.id === activeCategory);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="services-page-root" id="services-page-main">
      {/* =========================================================================
          1. HERO BANNER
          ========================================================================= */}
      <section className="page-hero-section" aria-label="Services Header">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            {/* Prestige Badge */}
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.5rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr'
                  ? 'MAYFAIR & NİŞANTAŞI PRESTİJ YAYINCILIK SUITE'
                  : 'MAYFAIR & NİŞANTAŞI PRESTIGE PUBLISHING SUITE'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {activeLang === 'tr' ? (
                <>
                  Eserinizi Dünya Standartlarında Bir{' '}
                  <span className="gold-gradient-text">Başyapıta Dönüştürün</span>
                </>
              ) : (
                <>
                  Elevate Your Manuscript into a{' '}
                  <span className="gold-gradient-text">World-Class Masterpiece</span>
                </>
              )}
            </h1>

            <p className="page-hero-subtitle">
              {activeLang === 'tr'
                ? 'Mayfair editoryal titizliği, altın varaklı lüks ciltçilik ve 140+ ülkede çok kanallı küresel dağıtım. Telif gelirlerinizin ve haklarınızın %100’ü sizde kalır.'
                : 'Uniting London editorial mastery with archival bookcraft and worldwide distribution across 140+ countries. You retain 100% of your copyright and royalties.'}
            </p>

            {/* Top Action CTAs */}
            <div className="hero-cta-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
              <Link
                href="/submit-manuscript"
                className="btn btn-gold"
                id="services-hero-submit-btn"
              >
                <FileText size={18} />
                <span>{t.hero.ctaPublish || (activeLang === 'tr' ? 'Taslak Gönder' : 'Submit Manuscript')}</span>
              </Link>

              <Link
                href="/book-consultation"
                className="btn btn-outline-gold"
                id="services-hero-consult-btn"
              >
                <Calendar size={18} />
                <span>{t.hero.ctaConsultation || (activeLang === 'tr' ? 'Stratejik Randevu Al' : 'Book Consultation')}</span>
              </Link>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowCalculator(!showCalculator)}
                id="services-hero-calc-toggle"
              >
                <Calculator size={18} />
                <span>{activeLang === 'tr' ? 'Maliyet Simülatörü' : 'Cost Simulator'}</span>
              </button>
            </div>

            {/* Trust Metrics Pill Strip */}
            <div className="services-trust-strip">
              <div className="trust-pill-item">
                <ShieldCheck size={18} className="text-gold" />
                <span>{activeLang === 'tr' ? '%100 Yazar Telif & Mülkiyet Hakları' : '100% Author Copyright & Royalties'}</span>
              </div>
              <div className="trust-pill-item">
                <Globe size={18} className="text-gold" />
                <span>{activeLang === 'tr' ? '140+ Ülkede Amazon & Waterstones' : '140+ Countries Amazon & Waterstones'}</span>
              </div>
              <div className="trust-pill-item">
                <Award size={18} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Nielsen UK & British Library Tescili' : 'Nielsen UK & British Library Registry'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. OPTIONAL COLLAPSIBLE COST SIMULATOR
          ========================================================================= */}
      {showCalculator && (
        <section className="services-calculator-drawer" id="calculator-section-drawer">
          <div className="container-custom">
            <div className="calculator-wrapper-card">
              <div className="calculator-header-bar">
                <div>
                  <h3 className="serif-title text-gold-light" style={{ margin: 0, fontSize: '1.4rem' }}>
                    {activeLang === 'tr' ? 'Canlı Yayıncılık Maliyeti Simülatörü' : 'Interactive Publishing Cost Simulator'}
                  </h3>
                  <p style={{ margin: '0.3rem 0 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {activeLang === 'tr'
                      ? 'Sayfa sayısı, kapak türü ve ek hizmetlerinizi seçerek anında tahmini bütçenizi hesaplayın.'
                      : 'Configure your page count, format, and bespoke services for instantaneous investment estimation.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCalculator(false)}
                  className="btn btn-outline-gold btn-sm"
                >
                  {activeLang === 'tr' ? 'Gizle ✕' : 'Close ✕'}
                </button>
              </div>
              <CostCalculator />
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          3. CATEGORY FILTER TABS
          ========================================================================= */}
      <section className="services-filter-section">
        <div className="container-custom">
          <div className="services-tab-bar" role="tablist" aria-label="Publishing Services Filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`service-tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <Sparkles size={16} />
              <span>{activeLang === 'tr' ? 'Tüm Hizmetler (6)' : 'All Services (6)'}</span>
            </button>
            {publishingServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === srv.slug}
                className={`service-tab-btn ${activeCategory === srv.slug ? 'active' : ''}`}
                onClick={() => setActiveCategory(srv.slug)}
              >
                <span>{srv.title[activeLang]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. 6 PUBLISHING SERVICES DEEP DIVE
          ========================================================================= */}
      <section className="services-catalog-section" aria-label="Detailed Publishing Services">
        <div className="container-custom">
          <div className="services-catalog-list">
            {filteredServices.map((service, index) => {
              const icon = iconMap[service.icon] || <BookOpen size={24} />;
              const startingPrice = isCurrHydrated
                ? formatPrice(service.startingPriceGBP, service.startingPriceTRY)
                : `£${service.startingPriceGBP}`;

              return (
                <article
                  key={service.id}
                  id={`service-${service.slug}`}
                  className="service-deep-card"
                >
                  {/* Service Header Row */}
                  <div className="service-deep-header">
                    <div className="service-deep-icon-wrap">
                      <div className="service-deep-icon">{icon}</div>
                      <div>
                        <span className="service-number-badge">
                          {activeLang === 'tr' ? `HİZMET 0${index + 1}` : `SERVICE 0${index + 1}`}
                        </span>
                        <h2 className="service-deep-title serif-title">
                          {service.title[activeLang]}
                        </h2>
                      </div>
                    </div>

                    <div className="service-deep-price-box">
                      <span className="price-from-label">
                        {activeLang === 'tr' ? 'Başlangıç Fiyatı' : 'Starting From'}
                      </span>
                      <span className="price-highlight serif-title">{startingPrice}</span>
                      <span className="price-royalty-tag">
                        {activeLang === 'tr' ? '%100 Telif Mülkiyeti' : '100% Royalties to Author'}
                      </span>
                    </div>
                  </div>

                  {/* Description & Key Highlights */}
                  <div className="service-deep-body-grid">
                    <div className="service-desc-col">
                      <p className="service-full-description">
                        {service.fullDescription[activeLang]}
                      </p>

                      {/* Sub-features list */}
                      <div className="service-features-list">
                        <h4 className="service-subheading">
                          {activeLang === 'tr' ? 'Hizmet Kapsamı & Standartlar' : 'Service Scope & Standards'}
                        </h4>
                        <div className="feature-items-grid">
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="feature-item-box">
                              <CheckCircle2 size={16} className="text-gold" />
                              <div>
                                <strong className="feature-item-title">
                                  {feat.title[activeLang]}
                                </strong>
                                <p className="feature-item-desc">
                                  {feat.description[activeLang]}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Deliverables and Timeline */}
                      <div className="service-meta-strip">
                        <div className="meta-strip-item">
                          <Clock size={16} className="text-gold" />
                          <span>
                            <strong>{activeLang === 'tr' ? 'Süreç:' : 'Timeline:'}</strong>{' '}
                            {service.timeline[activeLang]}
                          </span>
                        </div>
                        <div className="meta-strip-item">
                          <Package size={16} className="text-gold" />
                          <span>
                            <strong>{activeLang === 'tr' ? 'Teslimatlar:' : 'Deliverables:'}</strong>{' '}
                            {service.deliverables[activeLang].join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights Box */}
                    <div className="service-highlights-col">
                      <div className="highlights-card">
                        <h4 className="highlights-card-title serif-title">
                          <Sparkles size={16} className="text-gold" />
                          <span>{activeLang === 'tr' ? 'Öne Çıkan Ayrıcalıklar' : 'Key Highlights'}</span>
                        </h4>
                        <ul className="highlights-list">
                          {service.highlights[activeLang].map((hl, hlIdx) => (
                            <li key={hlIdx}>
                              <span className="bullet-gold">✦</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="highlights-card-actions">
                          <Link
                            href={`/submit-manuscript?service=${service.slug}`}
                            className="btn btn-gold btn-sm w-full"
                          >
                            <span>{activeLang === 'tr' ? 'Bu Hizmet İçin Başvur' : 'Request This Service'}</span>
                            <ArrowRight size={14} />
                          </Link>
                          <Link
                            href={`/book-consultation?topic=${service.slug}`}
                            className="btn btn-outline-gold btn-sm w-full"
                          >
                            <span>{activeLang === 'tr' ? 'Editörle Danışmanlık' : 'Book Editorial Session'}</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Package Options Grid */}
                  {service.packages && service.packages.length > 0 && (
                    <div className="service-packages-section">
                      <div className="packages-header">
                        <h4 className="packages-section-title serif-title">
                          {activeLang === 'tr'
                            ? 'Mevcut Yayıncılık Paketleri'
                            : 'Available Publishing Packages'}
                        </h4>
                        <span className="packages-section-hint">
                          {activeLang === 'tr'
                            ? '*Tüm paketler %100 yazar telif mülkiyeti ve resmi ISBN içerir.'
                            : '*All tiers include 100% royalty retention and official legal registration.'}
                        </span>
                      </div>

                      <div className="packages-grid">
                        {service.packages.map((pkg) => {
                          const pkgPrice = isCurrHydrated
                            ? formatPrice(pkg.priceGBP, pkg.priceTRY)
                            : `£${pkg.priceGBP}`;

                          return (
                            <div
                              key={pkg.id}
                              className={`package-card ${pkg.popular ? 'package-card-featured' : ''}`}
                            >
                              {pkg.popular && (
                                <div className="package-popular-badge">
                                  <Sparkles size={12} />
                                  <span>
                                    {activeLang === 'tr' ? 'EN ÇOK TERCİH EDİLEN' : 'MOST POPULAR'}
                                  </span>
                                </div>
                              )}

                              <div className="package-top-info">
                                <h5 className="package-name serif-title">
                                  {pkg.name[activeLang]}
                                </h5>
                                <div className="package-price-row">
                                  <span className="package-price serif-title">{pkgPrice}</span>
                                </div>
                              </div>

                              <ul className="package-features-list">
                                {pkg.features[activeLang].map((pf, pIdx) => (
                                  <li key={pIdx}>
                                    <CheckCircle2 size={15} className="text-gold flex-shrink-0" />
                                    <span>{pf}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="package-card-footer">
                                <Link
                                  href={`/submit-manuscript?service=${service.slug}&package=${pkg.id}`}
                                  className={`btn ${pkg.popular ? 'btn-gold' : 'btn-outline-gold'} btn-sm w-full`}
                                >
                                  <span>{activeLang === 'tr' ? 'Paketi Seç & Başvur' : 'Select & Apply'}</span>
                                  <ArrowRight size={13} />
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. 7-STEP PUBLISHING LIFECYCLE SECTION
          ========================================================================= */}
      <section className="services-steps-section" aria-label="Publishing Lifecycle">
        <div className="container-custom">
          <div className="section-header-luxury text-center">
            <div className="section-badge-pill">
              <Layers size={14} className="text-gold" />
              <span>
                {activeLang === 'tr' ? 'ŞEFFAF YAYINCILIK YOLCULUĞU' : 'TRANSPARENT PUBLISHING JOURNEY'}
              </span>
            </div>
            <h2 className="section-title-large serif-title">
              {activeLang === 'tr' ? (
                <>
                  Taslaktan Küresel Raflara{' '}
                  <span className="gold-gradient-text">7 Aşamalı Prestij Süreci</span>
                </>
              ) : (
                <>
                  From Manuscript to Global Shelves:{' '}
                  <span className="gold-gradient-text">The 7-Step Prestige Process</span>
                </>
              )}
            </h2>
            <p className="section-subtitle-text">
              {activeLang === 'tr'
                ? 'Her aşamada editoryal şeffaflık, onay mekanizmaları ve Mayfair kalite güvencesi.'
                : 'Meticulous editorial oversight, transparent approval milestones, and bespoke Mayfair craftsmanship.'}
            </p>
          </div>

          <PublishingSteps />
        </div>
      </section>

      {/* =========================================================================
          6. FREQUENTLY ASKED QUESTIONS ACCORDION
          ========================================================================= */}
      <section className="services-faq-section" aria-label="Frequently Asked Questions">
        <div className="container-custom">
          <div className="section-header-luxury text-center">
            <div className="section-badge-pill">
              <HelpCircle size={14} className="text-gold" />
              <span>{activeLang === 'tr' ? 'SIKÇA SORULAN SORULAR' : 'FREQUENTLY ASKED QUESTIONS'}</span>
            </div>
            <h2 className="section-title-large serif-title">
              {activeLang === 'tr' ? (
                <>
                  Yayıncılık Süreci Hakkında{' '}
                  <span className="gold-gradient-text">Merak Edilenler</span>
                </>
              ) : (
                <>
                  Everything You Need to Know About{' '}
                  <span className="gold-gradient-text">Our Publishing Model</span>
                </>
              )}
            </h2>
            <p className="section-subtitle-text">
              {activeLang === 'tr'
                ? 'Telif hakları, dağıtım ağları, sözleşme şartları ve editoryal süreçlere dair tüm detaylar.'
                : 'Detailed answers on intellectual property, global retail distribution, royalties, and timelines.'}
            </p>
          </div>

          <div className="faq-accordion-container">
            {servicesFAQs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`faq-item-card ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-q-text serif-title">
                      {faq.question[activeLang]}
                    </span>
                    <span className="faq-toggle-icon">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-answer-content">
                      <p>{faq.answer[activeLang]}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. BOTTOM CTA CONVERSION BANNER
          ========================================================================= */}
      <section className="services-bottom-cta">
        <div className="container-custom">
          <div className="services-cta-box">
            <div className="services-cta-content text-center">
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'LONDRA & İSTANBUL EDİTORYAL KURUL' : 'LONDON & ISTANBUL EDITORIAL BOARD'}
              </span>
              <h2 className="serif-title text-gold-light" style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
                {activeLang === 'tr'
                  ? 'Taslağınızın Potansiyelini Birlikte Keşfedelim'
                  : 'Let Us Discover Your Manuscript’s Global Potential'}
              </h2>
              <p style={{ maxWidth: '640px', margin: '0 auto 2rem auto', color: 'var(--text-silver)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                {activeLang === 'tr'
                  ? 'Eserinizi hemen değerlendirmeye gönderin veya Mayfair direktörlerimizle 15 dakikalık gizli strateji randevusu planlayın.'
                  : 'Submit your manuscript for appraisal or reserve a confidential 15-minute editorial strategy session with our London directors.'}
              </p>

              <div className="hero-cta-wrap" style={{ justifyContent: 'center' }}>
                <Link
                  href="/submit-manuscript"
                  className="btn btn-gold btn-lg"
                  id="services-bottom-submit-cta"
                >
                  <FileText size={20} />
                  <span>{activeLang === 'tr' ? 'Taslak Başvurusu Yap' : 'Submit Manuscript Now'}</span>
                </Link>

                <Link
                  href="/book-consultation"
                  className="btn btn-outline-gold btn-lg"
                  id="services-bottom-consult-cta"
                >
                  <Calendar size={20} />
                  <span>{activeLang === 'tr' ? 'Ücretsiz Randevu Al' : 'Book Free Consultation'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
