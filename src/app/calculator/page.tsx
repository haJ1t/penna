'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { CostCalculator } from '../../components/publishing/CostCalculator';
import {
  Calculator,
  Sparkles,
  ShieldCheck,
  Award,
  FileText,
  Calendar,
  Layers,
} from 'lucide-react';

export default function CalculatorPage() {
  const { lang, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  return (
    <div className="calculator-page-root" id="calculator-page-main">
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr' ? 'ŞEFFAF YAYINCILIK MALİYETİ SİMÜLATÖRÜ' : 'TRANSPARENT PUBLISHING COST SIMULATOR'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {activeLang === 'tr' ? (
                <>
                  Yayıncılık Projenizin{' '}
                  <span className="gold-gradient-text">Tahmini Yatırımını Hesaplayın</span>
                </>
              ) : (
                <>
                  Calculate Your Manuscript’s{' '}
                  <span className="gold-gradient-text">Estimated Publishing Investment</span>
                </>
              )}
            </h1>

            <p className="page-hero-subtitle">
              {activeLang === 'tr'
                ? 'Sayfa sayısı, ciltleme türü ve ek editoryal modülleri seçerek saniyeler içinde anında canlı fiyat teklifi alın.'
                : 'Configure page count, format, and bespoke services for instantaneous real-time pricing and formal proposal request.'}
            </p>

            <div className="services-trust-strip" style={{ marginTop: '1.75rem' }}>
              <div className="trust-pill-item">
                <ShieldCheck size={16} className="text-gold" />
                <span>{activeLang === 'tr' ? '%100 Şeffaf Fiyatlandırma' : '100% Transparent Pricing'}</span>
              </div>
              <div className="trust-pill-item">
                <Award size={16} className="text-gold" />
                <span>{activeLang === 'tr' ? '%100 Telif Gelirleri Yazara' : '100% Royalties to Author'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="calculator-widget-section" style={{ padding: '2rem 0 6rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '1100px' }}>
          <CostCalculator />
        </div>
      </section>
    </div>
  );
}
