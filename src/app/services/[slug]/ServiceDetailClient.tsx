'use client';

import React from 'react';
import Link from 'next/link';
import { PublishingService } from '../../../data/services';
import { useLanguage, useCurrency } from '../../../context';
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
  ChevronRight,
  Layers,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={28} />,
  Globe: <Globe size={28} />,
  Feather: <Feather size={28} />,
  Palette: <Palette size={28} />,
  Sparkles: <Sparkles size={28} />,
  Crown: <Crown size={28} />,
};

interface Props {
  service: PublishingService;
  otherServices: PublishingService[];
}

export function ServiceDetailClient({ service, otherServices }: Props) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice, isHydrated: isCurrHydrated } = useCurrency();
  const activeLang = isLangHydrated ? lang : 'tr';

  const icon = iconMap[service.icon] || <BookOpen size={28} />;
  const startingPrice = isCurrHydrated
    ? formatPrice(service.startingPriceGBP, service.startingPriceTRY)
    : `£${service.startingPriceGBP}`;

  return (
    <div className="service-detail-page-root" id="single-service-page">
      {/* Breadcrumbs */}
      <div className="container-custom">
        <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/" className="crumb-link">
            {t.nav.home}
          </Link>
          <ChevronRight size={13} className="crumb-sep" />
          <Link href="/services" className="crumb-link">
            {t.nav.services}
          </Link>
          <ChevronRight size={13} className="crumb-sep" />
          <span className="crumb-current">{service.title[activeLang]}</span>
        </nav>
      </div>

      {/* Service Hero */}
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr' ? 'PRESTİJ YAYINCILIK HİZMETİ' : 'PRESTIGE PUBLISHING MODULE'}
              </span>
            </div>

            <div className="service-hero-icon-center" style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: 'var(--radius-lg)', color: 'var(--gold-primary)', marginBottom: '1.25rem' }}>
              {icon}
            </div>

            <h1 className="page-hero-title serif-title">{service.title[activeLang]}</h1>
            <p className="page-hero-subtitle">{service.shortDescription[activeLang]}</p>

            <div className="service-hero-price-tag serif-title">
              {activeLang === 'tr' ? 'Başlangıç Fiyatı:' : 'Starting From:'} <span className="gold-gradient-text">{startingPrice}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-silver)', display: 'block', marginTop: '0.35rem', fontWeight: 400 }}>
                {activeLang === 'tr' ? '%100 Yazar Telif Mülkiyeti & Resmi ISBN' : '100% Retained Royalties & Legal Deposit'}
              </span>
            </div>

            <div className="hero-cta-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
              <Link href={`/submit-manuscript?service=${service.slug}`} className="btn btn-gold">
                <FileText size={18} />
                <span>{activeLang === 'tr' ? 'Bu Hizmet İçin Başvur' : 'Apply for This Service'}</span>
              </Link>
              <Link href={`/book-consultation?topic=${service.slug}`} className="btn btn-outline-gold">
                <Calendar size={18} />
                <span>{activeLang === 'tr' ? 'Editörle Danışmanlık Planla' : 'Book Consultation'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="service-details-main-section">
        <div className="container-custom">
          <div className="service-deep-body-grid">
            <div className="service-desc-col">
              <h3 className="serif-title text-gold-light" style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'Hizmet Genel Bakışı & Standartlarımız' : 'Overview & Publishing Standards'}
              </h3>
              <p className="service-full-description">{service.fullDescription[activeLang]}</p>

              {/* Sub-features list */}
              <div className="service-features-list" style={{ marginTop: '2rem' }}>
                <h4 className="service-subheading">{activeLang === 'tr' ? 'Kapsam & Özellikler' : 'Scope & Deliverables'}</h4>
                <div className="feature-items-grid">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="feature-item-box">
                      <CheckCircle2 size={16} className="text-gold" />
                      <div>
                        <strong className="feature-item-title">{feat.title[activeLang]}</strong>
                        <p className="feature-item-desc">{feat.description[activeLang]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables and Timeline */}
              <div className="service-meta-strip" style={{ marginTop: '2rem' }}>
                <div className="meta-strip-item">
                  <Clock size={16} className="text-gold" />
                  <span>
                    <strong>{activeLang === 'tr' ? 'Süreç:' : 'Timeline:'}</strong> {service.timeline[activeLang]}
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
                  <Link href={`/submit-manuscript?service=${service.slug}`} className="btn btn-gold btn-sm w-full">
                    <span>{activeLang === 'tr' ? 'Başvuru Formuna Git' : 'Proceed to Submission'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Packages Tier Section */}
          {service.packages && service.packages.length > 0 && (
            <div className="service-packages-section" style={{ marginTop: '4rem' }}>
              <div className="packages-header">
                <h3 className="packages-section-title serif-title" style={{ fontSize: '1.8rem' }}>
                  {activeLang === 'tr' ? 'Paket Seçenekleri' : 'Available Packages'}
                </h3>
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
                          <span>{activeLang === 'tr' ? 'EN ÇOK TERCİH EDİLEN' : 'MOST POPULAR'}</span>
                        </div>
                      )}

                      <div className="package-top-info">
                        <h5 className="package-name serif-title">{pkg.name[activeLang]}</h5>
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
                          <span>{activeLang === 'tr' ? 'Bu Paketi Seç' : 'Select Package'}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Other Services Navigation */}
      {otherServices && otherServices.length > 0 && (
        <section className="other-services-section" style={{ padding: '4rem 0', background: 'rgba(10, 13, 20, 0.6)', borderTop: '1px solid var(--border-dark)' }}>
          <div className="container-custom">
            <div className="section-header-luxury text-center">
              <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
                {activeLang === 'tr' ? 'DİĞER HİZMETLERİMİZ' : 'EXPLORE MORE SERVICES'}
              </span>
              <h3 className="serif-title text-gold-light" style={{ fontSize: '1.6rem' }}>
                {activeLang === 'tr' ? 'Tamamlayıcı Prestij Yayıncılık Modülleri' : 'Complementary Publishing Modules'}
              </h3>
            </div>

            <div className="home-services-grid" style={{ marginTop: '2rem' }}>
              {otherServices.map((os) => {
                const osIcon = iconMap[os.icon] || <BookOpen size={24} />;
                const osPrice = isCurrHydrated
                  ? formatPrice(os.startingPriceGBP, os.startingPriceTRY)
                  : `£${os.startingPriceGBP}`;

                return (
                  <Link
                    key={os.id}
                    href={`/services/${os.slug}`}
                    className="service-card-item"
                  >
                    <div className="service-card-icon-wrap">{osIcon}</div>
                    <h4 className="service-card-title serif-title">{os.title[activeLang]}</h4>
                    <p className="service-card-desc">{os.shortDescription[activeLang]}</p>
                    <div className="service-card-footer">
                      <span className="service-price-from">
                        {activeLang === 'tr' ? 'Başlangıç:' : 'From:'} <strong>{osPrice}</strong>
                      </span>
                      <span className="service-arrow-btn">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
