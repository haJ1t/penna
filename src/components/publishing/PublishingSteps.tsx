'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublishingStep, publishingSteps as defaultSteps } from '../../data/services';
import { useLanguage } from '../../context';
import {
  FileText,
  Feather,
  Palette,
  Crown,
  Sparkles,
  Globe,
  BookOpen,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Layers,
  ChevronRight,
  Check,
  Award,
} from 'lucide-react';

export interface PublishingStepsProps {
  steps?: PublishingStep[];
  initialStep?: number;
  className?: string;
  showCTA?: boolean;
  onStepClick?: (step: PublishingStep) => void;
}

export function PublishingSteps({
  steps = defaultSteps,
  initialStep = 1,
  className = '',
  showCTA = true,
  onStepClick,
}: PublishingStepsProps) {
  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const [activeStepIndex, setActiveStepIndex] = useState(
    Math.max(0, Math.min(steps.length - 1, initialStep - 1))
  );
  const [viewMode, setViewMode] = useState<'spotlight' | 'grid'>('spotlight');

  const activeLang = isLangHydrated ? lang : 'tr';
  const activeStep = steps[activeStepIndex] || steps[0];

  const handleStepSelect = (index: number) => {
    setActiveStepIndex(index);
    if (onStepClick && steps[index]) {
      onStepClick(steps[index]);
    }
  };

  const handleNext = () => {
    if (activeStepIndex < steps.length - 1) {
      handleStepSelect(activeStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeStepIndex > 0) {
      handleStepSelect(activeStepIndex - 1);
    }
  };

  // Dynamic Step Icon Renderer
  const renderStepIcon = (iconName: string, size = 20) => {
    const props = { size, strokeWidth: 1.8 };
    switch (iconName) {
      case 'FileText':
        return <FileText {...props} />;
      case 'Feather':
        return <Feather {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'Crown':
        return <Crown {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      case 'BookOpen':
        return <BookOpen {...props} />;
      default:
        return <BookOpen {...props} />;
    }
  };

  const progressPercentage = ((activeStepIndex) / (steps.length - 1)) * 100;

  return (
    <section id="publishing-process-roadmap" className={`publishing-steps-section ${className}`}>
      {/* Section Header */}
      <div className="publishing-steps-header">
        <div className="publishing-steps-badge">
          <Sparkles size={14} className="text-gold" />
          <span>{t.processSection?.badge || (activeLang === 'tr' ? 'LONDRA STANDARTLARINDA 7 ADIM' : '7-STEP BESPOKE ROADMAP')}</span>
        </div>

        <h2 className="publishing-steps-title serif-title">
          {t.processSection?.title || (activeLang === 'tr' ? 'Taslaktan Dünya Raflarına' : 'From Manuscript to')}
          {' '}
          <span className="gold-gradient-text">
            {t.processSection?.titleHighlight || (activeLang === 'tr' ? 'Adım Adım Yolculuk' : 'Global Bookstores')}
          </span>
        </h2>

        <p className="publishing-steps-subtitle">
          {t.processSection?.subtitle ||
            (activeLang === 'tr'
              ? 'Taslağınızın ilk değerlendirmesinden küresel telif gelirlerinize kadar şeffaf, titiz ve Mayfair edebi kalitesinde 7 aşamalı yayın süreci.'
              : 'A transparent, meticulous, and prestige 7-phase publishing lifecycle from manuscript appraisal to worldwide royalty distribution.')}
        </p>

        {/* View Mode Toggle */}
        <div className="publishing-steps-view-toggle">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'spotlight' ? 'active' : ''}`}
            onClick={() => setViewMode('spotlight')}
            aria-pressed={viewMode === 'spotlight'}
          >
            <Layers size={15} />
            <span>{activeLang === 'tr' ? 'İnteraktif Yol Haritası' : 'Interactive Spotlight'}</span>
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
          >
            <BookOpen size={15} />
            <span>{activeLang === 'tr' ? 'Tüm 7 Aşamayı İncele' : 'All 7 Phases Grid'}</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: SPOTLIGHT / INTERACTIVE ROADMAP */}
      {viewMode === 'spotlight' && (
        <div className="publishing-steps-spotlight-wrapper">
          {/* Step Timeline Rail Navigation */}
          <div className="steps-rail-container">
            {/* Background Connecting Line */}
            <div className="steps-rail-track" aria-hidden="true">
              <div
                className="steps-rail-progress-bar"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Step Selector Buttons */}
            <div className="steps-rail-nodes" role="tablist" aria-label="Publishing Steps">
              {steps.map((step, idx) => {
                const isCurrent = idx === activeStepIndex;
                const isPassed = idx < activeStepIndex;
                const stepTitle = step.title[activeLang] || step.title.tr;

                return (
                  <button
                    key={step.slug}
                    type="button"
                    role="tab"
                    id={`step-tab-${step.stepNumber}`}
                    aria-selected={isCurrent}
                    aria-controls={`step-panel-${step.stepNumber}`}
                    className={`step-rail-node ${isCurrent ? 'node-active' : ''} ${
                      isPassed ? 'node-completed' : ''
                    }`}
                    onClick={() => handleStepSelect(idx)}
                  >
                    <div className="step-node-bubble">
                      {isPassed ? (
                        <Check size={16} className="step-node-check" />
                      ) : (
                        renderStepIcon(step.icon, 18)
                      )}
                      <span className="step-node-number">0{step.stepNumber}</span>
                    </div>

                    <div className="step-node-info">
                      <span className="step-node-label">
                        {activeLang === 'tr' ? `Adım 0${step.stepNumber}` : `Step 0${step.stepNumber}`}
                      </span>
                      <span className="step-node-title">{stepTitle}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Detailed Card */}
          {activeStep && (
            <div
              id={`step-panel-${activeStep.stepNumber}`}
              role="tabpanel"
              aria-labelledby={`step-tab-${activeStep.stepNumber}`}
              className="step-detail-card"
            >
              <div className="step-detail-accent-glow" aria-hidden="true" />

              <div className="step-detail-grid">
                {/* Left Column: Step Info & Deliverables */}
                <div className="step-detail-main">
                  <div className="step-detail-header-meta">
                    <div className="step-detail-phase-pill">
                      <span className="step-detail-pill-num">
                        {activeLang === 'tr'
                          ? `AŞAMA 0${activeStep.stepNumber} / 07`
                          : `PHASE 0${activeStep.stepNumber} / 07`}
                      </span>
                    </div>

                    <div className="step-detail-duration-pill">
                      <Clock size={14} />
                      <span>
                        {activeLang === 'tr' ? 'Tahmini Süre:' : 'Estimated Duration:'}{' '}
                        <strong>{activeStep.duration[activeLang] || activeStep.duration.tr}</strong>
                      </span>
                    </div>
                  </div>

                  <h3 className="step-detail-title serif-title">
                    {activeStep.title[activeLang] || activeStep.title.tr}
                  </h3>

                  <h4 className="step-detail-subtitle">
                    {activeStep.subtitle[activeLang] || activeStep.subtitle.tr}
                  </h4>

                  <p className="step-detail-desc">
                    {activeStep.description[activeLang] || activeStep.description.tr}
                  </p>

                  {/* Deliverables List */}
                  <div className="step-detail-deliverables-block">
                    <h5 className="step-deliverables-heading">
                      <Award size={16} className="text-gold" />
                      <span>{activeLang === 'tr' ? 'Bu Aşamada Teslim Edilecekler' : 'Key Deliverables in This Phase'}</span>
                    </h5>

                    <ul className="step-deliverables-list">
                      {(activeStep.deliverables[activeLang] || activeStep.deliverables.tr || []).map(
                        (item, i) => (
                          <li key={i} className="step-deliverable-item">
                            <CheckCircle2 size={16} className="deliverable-check-icon" />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Interactive Card & Step Actions */}
                <div className="step-detail-sidebar">
                  <div className="step-sidebar-card">
                    <div className="step-sidebar-icon-wrap">
                      {renderStepIcon(activeStep.icon, 36)}
                    </div>

                    <div className="step-sidebar-status">
                      <span className="step-sidebar-status-dot" />
                      <span className="step-sidebar-status-text">
                        {activeLang === 'tr'
                          ? `PENNA Londra & İstanbul Yayın Kurulu`
                          : `PENNA London & Istanbul Editorial Board`}
                      </span>
                    </div>

                    <div className="step-sidebar-quote-box">
                      <p className="step-sidebar-quote-text">
                        {activeStep.stepNumber === 1 &&
                          (activeLang === 'tr'
                            ? '“Her büyük eser, doğru bir edebi strateji ve uzman bir gözle başlar.”'
                            : '“Every masterpiece begins with the right literary strategy and experienced appraisal.”')}
                        {activeStep.stepNumber === 2 &&
                          (activeLang === 'tr'
                            ? '“Yazarın sesine sadık kalarak anlatıyı edebi mükemmelliğe ulaştırıyoruz.”'
                            : '“We polish the narrative to literary excellence while honoring the author’s authentic voice.”')}
                        {activeStep.stepNumber === 3 &&
                          (activeLang === 'tr'
                            ? '“Altın oran mizanpaj ve Mayfair standartlarında varaklı kapak tasarımı.”'
                            : '“Golden-ratio typography and bespoke foil-accented Mayfair cover design.”')}
                        {activeStep.stepNumber === 4 &&
                          (activeLang === 'tr'
                            ? '“Nielsen ve British Library tesciliyle eseriniz küresel olarak korunur.”'
                            : '“Nielsen and British Library registration ensures global legal protection.”')}
                        {activeStep.stepNumber === 5 &&
                          (activeLang === 'tr'
                            ? '“Asitsiz lüks kâğıt, bez cilt ve kusursuz dijital e-kitap entegrasyonu.”'
                            : '“Acid-free luxury paper, cloth casing, and validated digital eBook outputs.”')}
                        {activeStep.stepNumber === 6 &&
                          (activeLang === 'tr'
                            ? '“Amazon, Waterstones ve Barnes & Noble ile 140+ ülkede okurlara ulaşın.”'
                            : '“Reaching readers in 140+ countries via Amazon, Waterstones, and Barnes & Noble.”')}
                        {activeStep.stepNumber === 7 &&
                          (activeLang === 'tr'
                            ? '“Şeffaf üç aylık raporlama ile telif gelirlerinizin %100’ü sizin.”'
                            : '“100% author royalties with transparent quarterly reporting and marketing support.”')}
                      </p>
                    </div>

                    <div className="step-sidebar-cta">
                      <Link
                        href="/consultation"
                        className="btn btn-gold btn-full step-sidebar-action-btn"
                      >
                        <Calendar size={16} />
                        <span>
                          {activeLang === 'tr'
                            ? 'Danışmanlık Randevusu Alın'
                            : 'Book Consultation'}
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Step Stepper Navigation Controls */}
                  <div className="step-stepper-controls">
                    <button
                      type="button"
                      className="btn btn-outline step-prev-btn"
                      onClick={handlePrev}
                      disabled={activeStepIndex === 0}
                      aria-label={activeLang === 'tr' ? 'Önceki Adım' : 'Previous Step'}
                    >
                      <ArrowLeft size={16} />
                      <span>{activeLang === 'tr' ? 'Önceki Adım' : 'Previous'}</span>
                    </button>

                    <span className="step-counter-indicator">
                      {activeStepIndex + 1} / {steps.length}
                    </span>

                    <button
                      type="button"
                      className="btn btn-gold-outline step-next-btn"
                      onClick={handleNext}
                      disabled={activeStepIndex === steps.length - 1}
                      aria-label={activeLang === 'tr' ? 'Sonraki Adım' : 'Next Step'}
                    >
                      <span>{activeLang === 'tr' ? 'Sonraki Adım' : 'Next'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: ALL 7 STEPS GRID ROADMAP */}
      {viewMode === 'grid' && (
        <div className="publishing-steps-grid-view">
          <div className="steps-grid-container">
            {steps.map((step, index) => {
              const stepTitle = step.title[activeLang] || step.title.tr;
              const stepSubtitle = step.subtitle[activeLang] || step.subtitle.tr;
              const stepDesc = step.description[activeLang] || step.description.tr;
              const stepDuration = step.duration[activeLang] || step.duration.tr;
              const isSelected = index === activeStepIndex;

              return (
                <div
                  key={step.slug}
                  className={`step-grid-card ${isSelected ? 'step-grid-card-active' : ''}`}
                  onClick={() => {
                    handleStepSelect(index);
                    setViewMode('spotlight');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleStepSelect(index);
                      setViewMode('spotlight');
                    }
                  }}
                >
                  <div className="step-grid-card-top">
                    <span className="step-grid-num">0{step.stepNumber}</span>
                    <div className="step-grid-icon-bubble">
                      {renderStepIcon(step.icon, 20)}
                    </div>
                    <span className="step-grid-duration">
                      <Clock size={12} />
                      <span>{stepDuration}</span>
                    </span>
                  </div>

                  <h3 className="step-grid-title serif-title">{stepTitle}</h3>
                  <h4 className="step-grid-subtitle">{stepSubtitle}</h4>
                  <p className="step-grid-desc">{stepDesc}</p>

                  <div className="step-grid-deliverables">
                    <span className="step-grid-deliverables-title">
                      {activeLang === 'tr' ? 'Teslimler:' : 'Deliverables:'}
                    </span>
                    <ul className="step-grid-deliverables-list">
                      {(step.deliverables[activeLang] || step.deliverables.tr || []).map((d, di) => (
                        <li key={di}>
                          <Check size={12} className="text-gold" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="step-grid-card-footer">
                    <span className="step-grid-explore-btn">
                      <span>{activeLang === 'tr' ? 'Detayı Gör' : 'Explore Phase'}</span>
                      <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom CTA Callout */}
      {showCTA && (
        <div className="publishing-steps-cta-banner">
          <div className="steps-cta-glow-underlay" aria-hidden="true" />

          <div className="steps-cta-content">
            <div className="steps-cta-text">
              <h3 className="steps-cta-title serif-title">
                {t.processSection?.ctaConsultation || (activeLang === 'tr' ? 'Dosyanızı Birlikte Değerlendirelim' : 'Let Us Evaluate Your Manuscript')}
              </h3>
              <p className="steps-cta-desc">
                {t.processSection?.ctaConsultationSubtitle || (activeLang === 'tr'
                  ? 'Yayın danışmanlarımız taslağınız için en doğru yayın stratejisini ve şeffaf maliyet tablosunu ücretsiz belirlesin.'
                  : 'Our senior editorial directors will formulate the ideal publishing strategy and transparent roadmap for your work.')}
              </p>
            </div>

            <div className="steps-cta-buttons">
              <Link
                href="/consultation"
                className="btn btn-gold steps-cta-btn-primary"
                id="steps-book-consultation-cta"
              >
                <Calendar size={16} />
                <span>{t.nav?.bookConsultation || (activeLang === 'tr' ? 'Ücretsiz Danışmanlık' : 'Book Free Consultation')}</span>
              </Link>

              <Link
                href="/submit-manuscript"
                className="btn btn-outline steps-cta-btn-secondary"
                id="steps-submit-manuscript-cta"
              >
                <FileText size={16} />
                <span>{t.nav?.submitManuscript || (activeLang === 'tr' ? 'Taslak Dosyası Gönderin' : 'Submit Manuscript')}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
