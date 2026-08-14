'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublishingService } from '../../data/services';
import { useLanguage, useCurrency } from '../../context';
import {
  BookOpen,
  Globe,
  Feather,
  Sparkles,
  Palette,
  FileText,
  Crown,
  ArrowRight,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Award,
} from 'lucide-react';

export interface ServiceCardProps {
  service: PublishingService;
  featured?: boolean;
  variant?: 'standard' | 'compact' | 'detailed';
  className?: string;
  onGetQuote?: (service: PublishingService) => void;
}

export function ServiceCard({
  service,
  featured = false,
  variant = 'standard',
  className = '',
  onGetQuote,
}: ServiceCardProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { formatPrice } = useCurrency();
  const [showPackages, setShowPackages] = useState(false);

  const activeLang = isLangHydrated ? lang : 'tr';

  const title = service.title[activeLang] || service.title.tr || service.title.en;
  const shortDesc =
    service.shortDescription[activeLang] ||
    service.shortDescription.tr ||
    service.shortDescription.en;
  const highlights = service.highlights[activeLang] || service.highlights.tr || [];
  const timeline = service.timeline[activeLang] || service.timeline.tr || '';

  // Starting price formatted
  const formattedStartingPrice = formatPrice(
    service.startingPriceGBP,
    service.startingPriceTRY
  );

  // Dynamic Lucide Icon Mapper
  const renderIcon = (iconName: string) => {
    const iconProps = { className: 'service-card-icon', size: 24, strokeWidth: 1.8 };
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen {...iconProps} />;
      case 'Globe':
        return <Globe {...iconProps} />;
      case 'Feather':
        return <Feather {...iconProps} />;
      case 'Palette':
        return <Palette {...iconProps} />;
      case 'Sparkles':
        return <Sparkles {...iconProps} />;
      case 'FileText':
        return <FileText {...iconProps} />;
      case 'Crown':
        return <Crown {...iconProps} />;
      default:
        return <BookOpen {...iconProps} />;
    }
  };

  const isPopular = featured || service.id === 'srv-001' || service.id === 'srv-002';

  const handleQuoteClick = (e: React.MouseEvent) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote(service);
    }
  };

  return (
    <article
      id={`service-card-${service.id}`}
      className={`service-card ${isPopular ? 'service-card-featured' : ''} service-card-${variant} ${className}`}
    >
      {/* Luxury Golden Glow Ambient Underlay */}
      <div className="service-card-glow-bg" aria-hidden="true" />

      {/* Top Accent Line */}
      <div className="service-card-accent-bar" aria-hidden="true" />

      {/* Card Header: Icon, Badges, Timeline */}
      <div className="service-card-header">
        <div className="service-card-icon-wrapper">
          {renderIcon(service.icon)}
          <div className="service-card-icon-glow" />
        </div>

        <div className="service-card-badges">
          {isPopular && (
            <span className="service-badge-featured">
              <Sparkles size={12} className="text-gold" />
              <span>{activeLang === 'tr' ? 'Öne Çıkan' : 'Featured'}</span>
            </span>
          )}
          {timeline && (
            <span className="service-badge-timeline" title={timeline}>
              <Clock size={12} />
              <span>{timeline}</span>
            </span>
          )}
        </div>
      </div>

      {/* Service Title */}
      <h3 className="service-card-title serif-title">
        <Link href={`/services/${service.slug}`} className="service-card-title-link">
          {title}
        </Link>
      </h3>

      {/* Service Short Description */}
      <p className="service-card-description">{shortDesc}</p>

      {/* Key Highlights Bullet Points */}
      {highlights.length > 0 && (
        <div className="service-card-highlights">
          <h4 className="service-highlights-heading">
            {activeLang === 'tr' ? 'Hizmet Kapsamı' : 'Core Inclusions'}
          </h4>
          <ul className="service-highlights-list">
            {highlights.slice(0, 4).map((highlight, index) => (
              <li key={index} className="service-highlight-item">
                <CheckCircle2 size={16} className="service-highlight-icon" />
                <span className="service-highlight-text">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pricing Bar */}
      <div className="service-card-pricing-bar">
        <div className="service-pricing-meta">
          <span className="service-pricing-label">
            {t.servicesSection?.packagesFrom || (activeLang === 'tr' ? 'Başlangıç Fiyatı' : 'Starting From')}
          </span>
          <div className="service-pricing-value-wrap">
            <span className="service-pricing-amount gold-gradient-text">
              {formattedStartingPrice}
            </span>
          </div>
        </div>

        <div className="service-royalty-tag">
          <ShieldCheck size={14} className="text-gold" />
          <span>{activeLang === 'tr' ? '%100 Yazar Telifi' : '100% Royalty'}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="service-card-actions">
        <Link
          href={`/contact?service=${service.slug}`}
          onClick={handleQuoteClick}
          className="btn btn-gold service-btn-quote"
          id={`service-quote-btn-${service.id}`}
        >
          <Award size={16} />
          <span>{t.servicesSection?.getQuote || (activeLang === 'tr' ? 'Ücretsiz Teklif Al' : 'Get Free Quote')}</span>
        </Link>

        <Link
          href={`/services/${service.slug}`}
          className="btn btn-outline service-btn-details"
          id={`service-detail-btn-${service.id}`}
        >
          <span>{t.servicesSection?.learnMore || (activeLang === 'tr' ? 'Detaylı İncele' : 'Learn More')}</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Optional Expandable Packages Peek */}
      {service.packages && service.packages.length > 0 && (
        <div className="service-packages-peek">
          <button
            type="button"
            className="service-packages-toggle-btn"
            onClick={() => setShowPackages(!showPackages)}
            aria-expanded={showPackages}
            id={`service-toggle-packages-${service.id}`}
          >
            <span>
              {showPackages
                ? activeLang === 'tr'
                  ? 'Paketleri Gizle'
                  : 'Hide Packages'
                : activeLang === 'tr'
                ? `Yayın Paketlerini Gör (${service.packages.length})`
                : `View Publishing Packages (${service.packages.length})`}
            </span>
            {showPackages ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {showPackages && (
            <div className="service-packages-dropdown">
              {service.packages.map((pkg) => {
                const pkgName = pkg.name[activeLang] || pkg.name.tr;
                const pkgPriceFormatted = formatPrice(pkg.priceGBP, pkg.priceTRY);
                const pkgFeatures = pkg.features[activeLang] || pkg.features.tr || [];

                return (
                  <div
                    key={pkg.id}
                    className={`service-pkg-item ${pkg.popular ? 'service-pkg-popular' : ''}`}
                  >
                    <div className="service-pkg-header">
                      <div>
                        <h5 className="service-pkg-title">{pkgName}</h5>
                        {pkg.popular && (
                          <span className="service-pkg-tag">
                            {activeLang === 'tr' ? 'En Çok Tercih Edilen' : 'Most Popular'}
                          </span>
                        )}
                      </div>
                      <span className="service-pkg-price gold-gradient-text">
                        {pkgPriceFormatted}
                      </span>
                    </div>

                    {pkgFeatures.length > 0 && (
                      <ul className="service-pkg-features">
                        {pkgFeatures.slice(0, 3).map((f, i) => (
                          <li key={i} className="service-pkg-feature-item">
                            <span className="service-pkg-bullet" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
