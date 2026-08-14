'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import {
  BookOpen,
  Award,
  Globe,
  ShieldCheck,
  Sparkles,
  Feather,
  Layers,
  MapPin,
  Calendar,
  CheckCircle2,
  Building2,
  ArrowRight,
  FileText,
} from 'lucide-react';

export default function AboutPage() {
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  return (
    <div className="about-page-root" id="about-heritage-page">
      {/* =========================================================================
          1. HERO BANNER
          ========================================================================= */}
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr'
                  ? 'YAYINEVİ MİRASI & VİZYONU | EST. LONDON & ISTANBUL'
                  : 'PUBLISHING HERITAGE & VISION | EST. LONDON & ISTANBUL'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {t.aboutPage.title || (activeLang === 'tr' ? 'Geleneksel Ciltçilik Sanatından' : 'From Timeless Bookcraft to')}
              {' '}
              <span className="gold-gradient-text">
                {t.aboutPage.titleHighlight || (activeLang === 'tr' ? 'Küresel Yayıncılığa' : 'Global Distribution')}
              </span>
            </h1>

            <p className="page-hero-subtitle">
              {t.aboutPage.subtitle ||
                (activeLang === 'tr'
                  ? 'Mayfair editoryal zarafeti ile Doğu Akdeniz’in kadim edebiyat köprülerini birleştiren bağımsız prestij yayınevi ve kitaplık.'
                  : 'An independent prestige publishing house uniting London editorial refinement with Mediterranean literary heritage.')}
            </p>

            {/* Quick CTAs */}
            <div className="hero-cta-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/services" className="btn btn-gold">
                <BookOpen size={18} />
                <span>{activeLang === 'tr' ? 'Yayıncılık Hizmetlerimiz' : 'Our Publishing Suite'}</span>
              </Link>
              <Link href="/contact" className="btn btn-outline-gold">
                <MapPin size={18} />
                <span>{activeLang === 'tr' ? 'Salonlarımızı Ziyaret Edin' : 'Visit Our Salons'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. DUAL-CAPITAL HERITAGE STORY
          ========================================================================= */}
      <section className="about-story-section">
        <div className="container-custom">
          <div className="about-story-grid">
            <div className="story-text-col">
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'İKİ BAŞKENT, TEK VİZYON' : 'TWO CAPITALS, ONE VISION'}
              </span>
              <h2 className="story-title serif-title">
                {t.aboutPage.heritageTitle || (activeLang === 'tr' ? 'Mayfair & Nişantaşı Köprüsü' : 'The Mayfair & Nişantaşı Bridge')}
              </h2>
              <p className="story-p">
                {t.aboutPage.heritageDesc1 ||
                  (activeLang === 'tr'
                    ? 'PENNA BOOKS, 2010’lu yılların başında Londra Mayfair’de küçük bir editoryal danışmanlık salonu ve butik cilt atölyesi olarak kuruldu. Amacımız; yazarların yaratıcı haklarını ve gelirlerini korurken, basılan her eseri sahaf kıymetinde birer sanat nesnesine dönüştürmekti.'
                    : 'PENNA BOOKS was founded in Mayfair, London, as an editorial advisory salon and bespoke bindery. Our founding ethos was simple yet unyielding: to protect author sovereignty while crafting volumes of lasting archival beauty.')}
              </p>
              <p className="story-p">
                {t.aboutPage.heritageDesc2 ||
                  (activeLang === 'tr'
                    ? 'İstanbul Nişantaşı editoryal ofisimizin katılımıyla birlikte Doğu Akdeniz edebiyatının zengin anlatı geleneğini, İngiltere’nin küresel dağıtım altyapısı (Nielsen BookData, British Library, Amazon UK ve IngramSpark) ile birleştirdik. Bugün eserlerimiz 140’tan fazla ülkede bağımsız kitapçılarda ve dünya çapında dijital platformlarda yer almaktadır.'
                    : 'With the addition of our Istanbul studio in Nişantaşı, we bridged Eastern Mediterranean narrative traditions with London’s formidable global book trade infrastructure. Today, our catalogue reaches discerning readers across 140+ countries.')}
              </p>

              <div className="story-quote-card">
                <p className="serif-title text-gold-light" style={{ fontStyle: 'italic', margin: 0, fontSize: '1.05rem' }}>
                  {activeLang === 'tr'
                    ? '“Bir kitap yalnızca okunacak bir metin değil; kâğıdın dokusu, mürekkebin kokusu ve cilt dikişinin asaletiyle nesiller boyu saklanacak bir mirastır.”'
                    : '“A book is not merely printed text; it is an enduring heirloom carried through the tactile weight of archival paper and master bookcraft.”'}
                </p>
                <span className="story-quote-author">
                  — PENNA BOOKS Senior Editorial Directorate
                </span>
              </div>
            </div>

            <div className="story-visual-col">
              <div className="story-dual-card">
                {/* London Salon */}
                <div className="salon-feature-box">
                  <div className="salon-header">
                    <Building2 size={20} className="text-gold" />
                    <div>
                      <h4 className="serif-title" style={{ margin: 0, fontSize: '1.1rem' }}>London Mayfair Salon</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>45 Berkeley Square, London W1J 5AS</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-silver)', margin: '0.75rem 0 0 0', lineHeight: 1.5 }}>
                    {activeLang === 'tr'
                      ? 'Nielsen ISBN tescilleri, İngiliz Kütüphanesi yasal depozitosu, Amazon UK / ABD operasyonları ve uluslararası dağıtım merkezi.'
                      : 'Nielsen BookData registrations, British Library statutory legal deposit, and Amazon Global fulfillment operations.'}
                  </p>
                </div>

                {/* Istanbul Salon */}
                <div className="salon-feature-box">
                  <div className="salon-header">
                    <Building2 size={20} className="text-gold" />
                    <div>
                      <h4 className="serif-title" style={{ margin: 0, fontSize: '1.1rem' }}>İstanbul Nişantaşı Salon</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Abdi İpekçi Cad. No: 42, Nişantaşı, Şişli</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-silver)', margin: '0.75rem 0 0 0', lineHeight: 1.5 }}>
                    {activeLang === 'tr'
                      ? 'Gelişimsel editoryal çalışmalar, edebi çeviri atölyeleri, yazar kabul salonu ve el işçiliği lüks ciltleme stüdyosu.'
                      : 'Developmental editing chambers, literary translation workshops, and bespoke artisan bindery.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CORE VALUES & MANIFESTO (4 PILLARS)
          ========================================================================= */}
      <section className="about-values-section">
        <div className="container-custom">
          <div className="section-header-luxury text-center">
            <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
              {activeLang === 'tr' ? 'YAYINCILIK MANİFESTOMUZ' : 'OUR PUBLISHING MANIFESTO'}
            </span>
            <h2 className="section-title-large serif-title">
              {t.aboutPage.valuesTitle || (activeLang === 'tr' ? 'Vazgeçilmez Dört Temel İlkemiz' : 'Four Uncompromising Pillars')}
            </h2>
            <p className="section-subtitle-text">
              {activeLang === 'tr'
                ? 'PENNA BOOKS’u geleneksel yayınevlerinden ayıran ve yazarlarımıza güven veren temel değerler.'
                : 'The foundational standards that define our partnership with distinguished authors worldwide.'}
            </p>
          </div>

          <div className="about-values-grid">
            {/* Value 1 */}
            <div className="value-card">
              <div className="value-icon"><Feather size={24} /></div>
              <h3 className="value-title serif-title">
                {t.aboutPage.value1Title || (activeLang === 'tr' ? '1. Edebi Kusursuzluk & Titizlik' : '1. Literary Excellence')}
              </h3>
              <p className="value-desc">
                {t.aboutPage.value1Desc ||
                  (activeLang === 'tr'
                    ? 'Her metin, satır satır editoryal düzeltiden, gelişimsel kurgu analizinden ve dilbilgisi redaksiyonundan geçirilir.'
                    : 'Every manuscript undergoes multi-pass developmental review, precise line editing, and rigorous typographic proofing.')}
              </p>
            </div>

            {/* Value 2 */}
            <div className="value-card">
              <div className="value-icon"><ShieldCheck size={24} /></div>
              <h3 className="value-title serif-title">
                {t.aboutPage.value2Title || (activeLang === 'tr' ? '2. %100 Yazar Egemenliği & Telif' : '2. 100% Author Sovereignty')}
              </h3>
              <p className="value-desc">
                {t.aboutPage.value2Desc ||
                  (activeLang === 'tr'
                    ? 'Yazarlarımızın telif haklarına asla ortak olmayız. Tüm satış gelirleri ve fikri mülkiyet hakları daima yazarın kalır.'
                    : 'We make zero copyright claims. 100% of royalties, movie/audio adaptations, and intellectual property remain with the author.')}
              </p>
            </div>

            {/* Value 3 */}
            <div className="value-card">
              <div className="value-icon"><Globe size={24} /></div>
              <h3 className="value-title serif-title">
                {t.aboutPage.value3Title || (activeLang === 'tr' ? '3. 140+ Ülke Küresel Dağıtım' : '3. Global Omnichannel Reach')}
              </h3>
              <p className="value-desc">
                {t.aboutPage.value3Desc ||
                  (activeLang === 'tr'
                    ? 'Amazon, Waterstones, Barnes & Noble ve IngramSpark entegrasyonuyla kitabınız tüm kıtalarda anında satışta.'
                    : 'Direct retail listings across Amazon Global, Barnes & Noble, Waterstones, and 40,000+ independent bookshops.')}
              </p>
            </div>

            {/* Value 4 */}
            <div className="value-card">
              <div className="value-icon"><Layers size={24} /></div>
              <h3 className="value-title serif-title">
                {t.aboutPage.value4Title || (activeLang === 'tr' ? '4. Asitsiz Kâğıt & Zanaatkar Cilt' : '4. Archival Master Bookcraft')}
              </h3>
              <p className="value-desc">
                {t.aboutPage.value4Desc ||
                  (activeLang === 'tr'
                    ? '120 gsm asitsiz Munken kâğıt, altın varak baskı ve kumaş kapaklarla yüzyıllarca formunu koruyan kitaplar.'
                    : '120 gsm acid-free archival paper, hot foil stamping, and sewn cloth bindings engineered to last for generations.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. KEY STATS & METRICS
          ========================================================================= */}
      <section className="about-stats-section">
        <div className="container-custom">
          <div className="about-stats-grid">
            <div className="stat-box-large">
              <span className="stat-number serif-title gold-gradient-text">{t.aboutPage.statsYears || '15+'}</span>
              <span className="stat-label">{t.aboutPage.statsYearsLabel || (activeLang === 'tr' ? 'Yıllık Editoryal Miras' : 'Years Editorial Heritage')}</span>
            </div>

            <div className="stat-box-large">
              <span className="stat-number serif-title gold-gradient-text">{t.aboutPage.statsBooks || '500+'}</span>
              <span className="stat-label">{t.aboutPage.statsBooksLabel || (activeLang === 'tr' ? 'Basılan Prestij Eser' : 'Published Prestige Titles')}</span>
            </div>

            <div className="stat-box-large">
              <span className="stat-number serif-title gold-gradient-text">{t.aboutPage.statsCountries || '140+'}</span>
              <span className="stat-label">{t.aboutPage.statsCountriesLabel || (activeLang === 'tr' ? 'Küresel Dağıtım Ülkesi' : 'Global Distribution Nations')}</span>
            </div>

            <div className="stat-box-large">
              <span className="stat-number serif-title gold-gradient-text">%100</span>
              <span className="stat-label">{activeLang === 'tr' ? 'Yazar Telif Mülkiyeti' : 'Author Royalty Ownership'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. ACCREDITATIONS & INSTITUTIONAL PARTNERS
          ========================================================================= */}
      <section className="about-accreditations-section">
        <div className="container-custom">
          <div className="section-header-luxury text-center">
            <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
              {activeLang === 'tr' ? 'RESMİ AKREDİTASYONLAR' : 'OFFICIAL ACCREDITATIONS'}
            </span>
            <h2 className="section-title-large serif-title">
              {activeLang === 'tr' ? 'Uluslararası Standartlar ve Yasal Tesciller' : 'Institutional Standards & Legal Deposits'}
            </h2>
          </div>

          <div className="accreditations-grid">
            <div className="accreditation-card">
              <Award size={24} className="text-gold" />
              <strong className="accred-title">Nielsen BookData UK</strong>
              <p className="accred-desc">
                {activeLang === 'tr'
                  ? 'İngiltere resmi ISBN ajansı onaylı 13 haneli uluslararası tescil.'
                  : 'Official UK ISBN agency 13-digit international bibliographic registry.'}
              </p>
            </div>

            <div className="accreditation-card">
              <Building2 size={24} className="text-gold" />
              <strong className="accred-title">The British Library</strong>
              <p className="accred-desc">
                {activeLang === 'tr'
                  ? 'İngiliz Kütüphanesi ve Birleşik Krallık yasal depozito arşivi kaydı.'
                  : 'Statutory UK Legal Deposit archived in national perpetuity.'}
              </p>
            </div>

            <div className="accreditation-card">
              <Globe size={24} className="text-gold" />
              <strong className="accred-title">Amazon KDP & IngramSpark</strong>
              <p className="accred-desc">
                {activeLang === 'tr'
                  ? 'Dünya genelinde 40.000+ kitapçı ve perakende satış ağı.'
                  : 'Worldwide retail network of 40,000+ brick-and-mortar and digital stores.'}
              </p>
            </div>

            <div className="accreditation-card">
              <ShieldCheck size={24} className="text-gold" />
              <strong className="accred-title">T.C. Kültür Bakanlığı</strong>
              <p className="accred-desc">
                {activeLang === 'tr'
                  ? 'Türkiye Cumhuriyeti ISBN, bandrol ve telif tescil standartları.'
                  : 'Turkish Ministry of Culture official ISBN & barcode certification.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. VISIT OUR SALONS / FINAL CTA
          ========================================================================= */}
      <section className="about-cta-section">
        <div className="container-custom">
          <div className="services-cta-box text-center">
            <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
              {activeLang === 'tr' ? 'BİRLİKTE ÜRETELİM' : 'COLLABORATE WITH US'}
            </span>
            <h2 className="serif-title text-gold-light" style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>
              {activeLang === 'tr'
                ? 'Eserinizi Dünya Edebiyatına Kazandırmaya Hazır mısınız?'
                : 'Ready to Bring Your Masterpiece to the World Stage?'}
            </h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', color: 'var(--text-silver)', fontSize: '1.02rem', lineHeight: 1.6 }}>
              {activeLang === 'tr'
                ? 'Taslağınızı editoryal kurulumuza gönderin veya Londra/İstanbul salonlarımızda kahvemizi içerek projenizi tartışalım.'
                : 'Submit your manuscript for appraisal or reserve an editorial consultation in our London or Istanbul salons.'}
            </p>

            <div className="hero-cta-wrap" style={{ justifyContent: 'center' }}>
              <Link href="/submit-manuscript" className="btn btn-gold">
                <FileText size={16} />
                <span>{activeLang === 'tr' ? 'Taslak Gönder' : 'Submit Manuscript'}</span>
              </Link>
              <Link href="/book-consultation" className="btn btn-outline-gold">
                <Calendar size={16} />
                <span>{activeLang === 'tr' ? 'Randevu Al' : 'Book Consultation'}</span>
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                <MapPin size={16} />
                <span>{activeLang === 'tr' ? 'İletişim & Adres' : 'Contact & Locations'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
