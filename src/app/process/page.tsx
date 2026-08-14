'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { PublishingSteps } from '../../components/publishing/PublishingSteps';
import {
  Layers,
  Sparkles,
  ShieldCheck,
  Calendar,
  FileText,
  Award,
  Globe,
  ArrowRight,
} from 'lucide-react';

export default function ProcessPage() {
  const { lang, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  return (
    <div className="process-page-root" id="process-page-main">
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr' ? '7 AŞAMALI YAYINCILIK YOLCULUĞU' : '7-STEP PUBLISHING ROADMAP'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {activeLang === 'tr' ? (
                <>
                  Taslaktan Küresel Dağıtıma{' '}
                  <span className="gold-gradient-text">Kusursuz Yayıncılık Süreci</span>
                </>
              ) : (
                <>
                  From Manuscript to Global Shelves:{' '}
                  <span className="gold-gradient-text">The Prestige Publishing Journey</span>
                </>
              )}
            </h1>

            <p className="page-hero-subtitle">
              {activeLang === 'tr'
                ? 'Mayfair editoryal titizliği, çift dilli tescil süreçleri, zanaatkar ciltleme ve 140+ ülkede çok kanallı dağıtımın her aşamasında yazar onayı ve şeffaflık.'
                : 'Meticulous editorial oversight, legal deposits with the British Library, artisan luxury binding, and worldwide bookstore distribution.'}
            </p>

            <div className="hero-cta-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/submit-manuscript" className="btn btn-gold">
                <FileText size={18} />
                <span>{activeLang === 'tr' ? 'Taslak Başvurusu Yap' : 'Submit Manuscript'}</span>
              </Link>
              <Link href="/book-consultation" className="btn btn-outline-gold">
                <Calendar size={18} />
                <span>{activeLang === 'tr' ? 'Editörle Danışmanlık' : 'Book Editorial Session'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="process-steps-container-section" style={{ padding: '3rem 0 6rem 0' }}>
        <div className="container-custom">
          <PublishingSteps />
        </div>
      </section>
    </div>
  );
}
