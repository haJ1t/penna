'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '../../context';
import { publishingServices } from '../../data/services';
import { genresList, BookGenre } from '../../data/books';
import {
  FileText,
  User,
  BookOpen,
  Layers,
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Clock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Award,
  AlertCircle,
  HelpCircle,
  FileCheck,
  X,
  Send,
} from 'lucide-react';

interface FormData {
  // Step 1: Author Details
  fullName: string;
  email: string;
  phone: string;
  cityCountry: string;
  authorBio: string;
  websiteSocial: string;

  // Step 2: Book Details
  bookTitle: string;
  subtitle: string;
  genre: string;
  estimatedWordCount: string;
  targetAudience: string;
  synopsis: string;

  // Step 3: Services & Goals
  selectedServices: string[];
  targetPublishDate: string;
  formatPreferences: string[];

  // Step 4: File Upload & Notes
  fileName: string;
  fileSize: string;
  specialNotes: string;
  agreeToNDA: boolean;
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  cityCountry: '',
  authorBio: '',
  websiteSocial: '',

  bookTitle: '',
  subtitle: '',
  genre: 'fiction',
  estimatedWordCount: '65,000',
  targetAudience: '',
  synopsis: '',

  selectedServices: ['book-publishing', 'amazon-kdp'],
  targetPublishDate: '1-3-months',
  formatPreferences: ['hardcover', 'paperback', 'ebook'],

  fileName: '',
  fileSize: '',
  specialNotes: '',
  agreeToNDA: false,
};

function ManuscriptSubmissionContent() {
  const searchParams = useSearchParams();
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceCode, setReferenceCode] = useState<string>('');
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Read URL query parameters for pre-selecting service
  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData((prev) => ({
        ...prev,
        selectedServices: Array.from(new Set([...prev.selectedServices, serviceParam])),
      }));
    }
  }, [searchParams]);

  const updateField = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setValidationError(null);
  };

  const toggleService = (slug: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(slug);
      const updated = exists
        ? prev.selectedServices.filter((s) => s !== slug)
        : [...prev.selectedServices, slug];
      return { ...prev, selectedServices: updated };
    });
  };

  const toggleFormat = (fmt: string) => {
    setFormData((prev) => {
      const exists = prev.formatPreferences.includes(fmt);
      const updated = exists
        ? prev.formatPreferences.filter((f) => f !== fmt)
        : [...prev.formatPreferences, fmt];
      return { ...prev, formatPreferences: updated };
    });
  };

  const handleSimulatedFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      updateField('fileName', file.name);
      updateField('fileSize', `${sizeMB} MB`);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      updateField('fileName', file.name);
      updateField('fileSize', `${sizeMB} MB`);
    }
  };

  // Validate step before proceeding
  const validateStep = (step: number): boolean => {
    if (step === 1) {
      if (!formData.fullName.trim()) {
        setValidationError(activeLang === 'tr' ? 'Lütfen yazar adınızı ve soyadınızı giriniz.' : 'Please enter your full name.');
        return false;
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setValidationError(activeLang === 'tr' ? 'Lütfen geçerli bir e-posta adresi giriniz.' : 'Please enter a valid email address.');
        return false;
      }
      if (!formData.phone.trim()) {
        setValidationError(activeLang === 'tr' ? 'Lütfen irtibat telefon numaranızı giriniz.' : 'Please enter your contact phone number.');
        return false;
      }
    }

    if (step === 2) {
      if (!formData.bookTitle.trim()) {
        setValidationError(activeLang === 'tr' ? 'Lütfen taslak eserinizin adını giriniz.' : 'Please enter your manuscript title.');
        return false;
      }
      if (!formData.synopsis.trim() || formData.synopsis.length < 20) {
        setValidationError(activeLang === 'tr' ? 'Lütfen eserinizi özetleyen en az 20 karakterlik bir açıklama giriniz.' : 'Please enter a brief synopsis (min 20 characters).');
        return false;
      }
    }

    if (step === 3) {
      if (formData.selectedServices.length === 0) {
        setValidationError(activeLang === 'tr' ? 'Lütfen en az bir yayıncılık hizmeti seçiniz.' : 'Please select at least one publishing service.');
        return false;
      }
    }

    if (step === 4) {
      if (!formData.agreeToNDA) {
        setValidationError(
          activeLang === 'tr'
            ? 'Lütfen gizlilik ve telif hakları beyanını onaylayınız.'
            : 'Please agree to the non-disclosure & copyright retention declaration.'
        );
        return false;
      }
    }

    setValidationError(null);
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(4, prev + 1));
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setValidationError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    // Simulate high-end editorial submission processing
    setTimeout(() => {
      const code = `PNA-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      setReferenceCode(code);
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }, 1200);
  };

  const stepTitles = [
    { num: 1, label: t.manuscriptPage.step1 || (activeLang === 'tr' ? 'Yazar Bilgileri' : 'Author Profile') },
    { num: 2, label: t.manuscriptPage.step2 || (activeLang === 'tr' ? 'Eser Bilgileri' : 'Book Details') },
    { num: 3, label: t.manuscriptPage.step3 || (activeLang === 'tr' ? 'Hizmet & Hedefler' : 'Services & Scope') },
    { num: 4, label: t.manuscriptPage.step4 || (activeLang === 'tr' ? 'Dosya & Onay' : 'Upload & Confirm') },
  ];

  return (
    <div className="manuscript-page-root" id="manuscript-submission-page">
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
                  ? 'MAYFAIR & NİŞANTAŞI EDİTORYAL KURUL DEĞERLENDİRMESİ'
                  : 'MAYFAIR & NİŞANTAŞI EDITORIAL COMMITTEE APPRAISAL'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {t.manuscriptPage.title || (activeLang === 'tr' ? 'Taslak Başvurusu' : 'Submit Your Manuscript')}
            </h1>

            <p className="page-hero-subtitle">
              {t.manuscriptPage.subtitle ||
                (activeLang === 'tr'
                  ? 'Dosyanızı PENNA BOOKS Yayın Kuruluna iletin. 3 iş günü içerisinde gizlilik güvencesiyle kapsamlı bir editoryal ve pazar fizibilite raporu hazırlıyoruz.'
                  : 'Submit your manuscript for appraisal by the PENNA BOOKS Editorial Board. Receive a confidential assessment report within 3 business days.')}
            </p>

            <div className="services-trust-strip" style={{ marginTop: '1.75rem' }}>
              <div className="trust-pill-item">
                <ShieldCheck size={16} className="text-gold" />
                <span>{activeLang === 'tr' ? 'Gizlilik & NDA Güvencesi' : 'Strict NDA & Confidentiality'}</span>
              </div>
              <div className="trust-pill-item">
                <Clock size={16} className="text-gold" />
                <span>{activeLang === 'tr' ? '3 İş Gününde Yanıt Garantisi' : '3-Day Guaranteed Editorial Review'}</span>
              </div>
              <div className="trust-pill-item">
                <Award size={16} className="text-gold" />
                <span>{activeLang === 'tr' ? '%100 Yazar Telif Hakkı' : '100% Retained Author Royalties'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WIZARD MAIN FORM CONTAINER
          ========================================================================= */}
      <section className="wizard-main-section">
        <div className="container-custom" style={{ maxWidth: '960px' }}>
          {!isSubmitted ? (
            <div className="wizard-card-wrapper">
              {/* Step Progress Line */}
              <div className="wizard-progress-bar-container" aria-label="Submission Progress">
                <div className="wizard-steps-track">
                  {stepTitles.map((st) => {
                    const isCompleted = currentStep > st.num;
                    const isActive = currentStep === st.num;

                    return (
                      <div
                        key={st.num}
                        className={`wizard-step-node ${isActive ? 'is-active' : ''} ${isCompleted ? 'is-completed' : ''}`}
                      >
                        <div className="step-circle-indicator">
                          {isCompleted ? <CheckCircle2 size={16} /> : <span>0{st.num}</span>}
                        </div>
                        <span className="step-node-label">{st.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Validation Error Alert */}
              {validationError && (
                <div className="wizard-error-banner" role="alert">
                  <AlertCircle size={18} />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Form Steps */}
              <form onSubmit={handleSubmit} className="wizard-form-body">
                {/* STEP 1: AUTHOR PROFILE */}
                {currentStep === 1 && (
                  <div className="step-content-pane" id="step-1-author">
                    <div className="step-pane-header">
                      <div className="step-header-icon"><User size={20} /></div>
                      <div>
                        <h2 className="step-pane-title serif-title">
                          {activeLang === 'tr' ? 'Adım 1: Yazar Kimliği ve İletişim' : 'Step 1: Author Profile & Contact'}
                        </h2>
                        <p className="step-pane-subtitle">
                          {activeLang === 'tr'
                            ? 'Değerlendirme raporunuzun iletileceği resmi irtibat bilgilerinizi belirtiniz.'
                            : 'Provide your details for direct correspondence with our Senior Editorial Board.'}
                        </p>
                      </div>
                    </div>

                    <div className="form-grid-2col">
                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.fullName || (activeLang === 'tr' ? 'Ad Soyad / Mahlas' : 'Full Legal Name / Pen Name')} *
                        </label>
                        <input
                          type="text"
                          className="form-input-field"
                          placeholder="Örn. Prof. Dr. Leyla Karahan"
                          value={formData.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.email || 'E-Posta Adresi'} *
                        </label>
                        <input
                          type="email"
                          className="form-input-field"
                          placeholder="yazar@ornek.com"
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.phone || 'Telefon Numarası'} *
                        </label>
                        <input
                          type="tel"
                          className="form-input-field"
                          placeholder="+90 532 000 0000 / +44 7946 000000"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.cityCountry || (activeLang === 'tr' ? 'Şehir & Ülke' : 'City & Country')}
                        </label>
                        <input
                          type="text"
                          className="form-input-field"
                          placeholder="İstanbul, Türkiye / London, United Kingdom"
                          value={formData.cityCountry}
                          onChange={(e) => updateField('cityCountry', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group-item" style={{ marginTop: '1.25rem' }}>
                      <label className="form-input-label">
                        {t.manuscriptPage.bio || (activeLang === 'tr' ? 'Kısa Yazar Özgeçmişi & Önceki Eserler' : 'Author Bio & Literary Background')}
                      </label>
                      <textarea
                        className="form-textarea-field"
                        rows={3}
                        placeholder={
                          activeLang === 'tr'
                            ? 'Mesleki geçmişiniz, edebiyat / akademi deneyiminiz veya varsa önceki yayınlarınız...'
                            : 'Brief summary of your professional or academic background and previous publications...'
                        }
                        value={formData.authorBio}
                        onChange={(e) => updateField('authorBio', e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 2: BOOK DETAILS */}
                {currentStep === 2 && (
                  <div className="step-content-pane" id="step-2-book">
                    <div className="step-pane-header">
                      <div className="step-header-icon"><BookOpen size={20} /></div>
                      <div>
                        <h2 className="step-pane-title serif-title">
                          {activeLang === 'tr' ? 'Adım 2: Eserin Edebi ve Teknik Özellikleri' : 'Step 2: Manuscript Synopsis & Genre'}
                        </h2>
                        <p className="step-pane-subtitle">
                          {activeLang === 'tr'
                            ? 'Taslağınızın türü, yaklaşık kelime hacmi ve genel edebi vizyonu.'
                            : 'Details regarding your book genre, target readership, and synopsis.'}
                        </p>
                      </div>
                    </div>

                    <div className="form-grid-2col">
                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.bookTitle || (activeLang === 'tr' ? 'Kitap / Taslak Başlığı' : 'Book Title / Working Title')} *
                        </label>
                        <input
                          type="text"
                          className="form-input-field"
                          placeholder="Örn. Boğaziçi Günlükleri"
                          value={formData.bookTitle}
                          onChange={(e) => updateField('bookTitle', e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {activeLang === 'tr' ? 'Alt Başlık (Varsa)' : 'Subtitle (Optional)'}
                        </label>
                        <input
                          type="text"
                          className="form-input-field"
                          placeholder="Örn. İki Kıta Arasında Bir Hanedan Destanı"
                          value={formData.subtitle}
                          onChange={(e) => updateField('subtitle', e.target.value)}
                        />
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.genre || 'Edebi Tür'} *
                        </label>
                        <select
                          className="form-select-field"
                          value={formData.genre}
                          onChange={(e) => updateField('genre', e.target.value)}
                        >
                          {genresList.map((g) => (
                            <option key={g.key} value={g.key}>
                              {(t.storeSection as Record<string, string>)[g.labelKey] || g.key}
                            </option>
                          ))}
                          <option value="memoir">{activeLang === 'tr' ? 'Biyografi & Anı' : 'Memoir & Biography'}</option>
                          <option value="academic">{activeLang === 'tr' ? 'Akademik & Monografi' : 'Academic & Monograph'}</option>
                          <option value="business">{activeLang === 'tr' ? 'İş & Strateji' : 'Business & Strategy'}</option>
                        </select>
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.wordCount || (activeLang === 'tr' ? 'Yaklaşık Kelime / Sayfa Sayısı' : 'Estimated Word / Page Count')}
                        </label>
                        <input
                          type="text"
                          className="form-input-field"
                          placeholder="Örn. 65.000 Kelime (yaklaşık 240 Sayfa)"
                          value={formData.estimatedWordCount}
                          onChange={(e) => updateField('estimatedWordCount', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group-item" style={{ marginTop: '1.25rem' }}>
                      <label className="form-input-label">
                        {t.manuscriptPage.synopsis || (activeLang === 'tr' ? 'Eser Özeti / Sinopsis' : 'Manuscript Synopsis')} *
                      </label>
                      <textarea
                        className="form-textarea-field"
                        rows={4}
                        placeholder={
                          activeLang === 'tr'
                            ? 'Kitabınızın ana fikri, kurgusu, ana karakterleri ve işlediği temalar hakkında detaylı özet...'
                            : 'Core plot, key arguments, themes, and narrative arc of your manuscript...'
                        }
                        value={formData.synopsis}
                        onChange={(e) => updateField('synopsis', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3: SERVICES & GOALS */}
                {currentStep === 3 && (
                  <div className="step-content-pane" id="step-3-services">
                    <div className="step-pane-header">
                      <div className="step-header-icon"><Layers size={20} /></div>
                      <div>
                        <h2 className="step-pane-title serif-title">
                          {activeLang === 'tr' ? 'Adım 3: İhtiyaç Duyulan Yayıncılık Hizmetleri' : 'Step 3: Required Publishing Services'}
                        </h2>
                        <p className="step-pane-subtitle">
                          {activeLang === 'tr'
                            ? 'Eseriniz için arzu ettiğiniz editoryal, tasarım ve dağıtım modüllerini seçin.'
                            : 'Select the bespoke services needed for your publication roadmap.'}
                        </p>
                      </div>
                    </div>

                    {/* Multi-select Services Grid */}
                    <div className="services-selection-cards-grid">
                      {publishingServices.map((srv) => {
                        const isSelected = formData.selectedServices.includes(srv.slug);

                        return (
                          <div
                            key={srv.id}
                            className={`service-select-pill-card ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => toggleService(srv.slug)}
                          >
                            <div className="pill-checkbox">
                              {isSelected ? <CheckCircle2 size={18} className="text-gold" /> : <div className="empty-circle" />}
                            </div>
                            <div className="pill-info">
                              <strong className="pill-title">{srv.title[activeLang]}</strong>
                              <p className="pill-desc">{srv.shortDescription[activeLang]}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="form-grid-2col" style={{ marginTop: '1.5rem' }}>
                      <div className="form-group-item">
                        <label className="form-input-label">
                          {t.manuscriptPage.targetPublishDate || (activeLang === 'tr' ? 'Hedeflenen Yayın Takvimi' : 'Target Publication Timeline')}
                        </label>
                        <select
                          className="form-select-field"
                          value={formData.targetPublishDate}
                          onChange={(e) => updateField('targetPublishDate', e.target.value)}
                        >
                          <option value="immediate">{activeLang === 'tr' ? 'Mümkün Olan En Kısa Sürede (1-4 Hafta)' : 'Immediate (1-4 Weeks Express)'}</option>
                          <option value="1-3-months">{activeLang === 'tr' ? '1 - 3 Ay İçerisinde' : '1 - 3 Months'}</option>
                          <option value="3-6-months">{activeLang === 'tr' ? '3 - 6 Ay İçerisinde' : '3 - 6 Months'}</option>
                          <option value="planning">{activeLang === 'tr' ? 'Henüz Planlama Aşamasında' : 'Still in Planning Phase'}</option>
                        </select>
                      </div>

                      <div className="form-group-item">
                        <label className="form-input-label">
                          {activeLang === 'tr' ? 'Hedef Format Tercihleri' : 'Preferred Book Formats'}
                        </label>
                        <div className="format-checkboxes-row">
                          {['hardcover', 'paperback', 'ebook'].map((fmt) => {
                            const isSelected = formData.formatPreferences.includes(fmt);
                            return (
                              <button
                                key={fmt}
                                type="button"
                                className={`format-toggle-btn ${isSelected ? 'is-active' : ''}`}
                                onClick={() => toggleFormat(fmt)}
                              >
                                {fmt === 'hardcover' ? (activeLang === 'tr' ? 'Lüks Ciltli' : 'Hardcover') : null}
                                {fmt === 'paperback' ? (activeLang === 'tr' ? 'Karton Kapak' : 'Paperback') : null}
                                {fmt === 'ebook' ? (activeLang === 'tr' ? 'e-Kitap' : 'eBook') : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: FILE UPLOAD & NDA */}
                {currentStep === 4 && (
                  <div className="step-content-pane" id="step-4-upload">
                    <div className="step-pane-header">
                      <div className="step-header-icon"><UploadCloud size={20} /></div>
                      <div>
                        <h2 className="step-pane-title serif-title">
                          {activeLang === 'tr' ? 'Adım 4: Dosya Yükleme & Gizlilik Onayı' : 'Step 4: Manuscript Upload & NDA Agreement'}
                        </h2>
                        <p className="step-pane-subtitle">
                          {t.manuscriptPage.fileUploadHint ||
                            (activeLang === 'tr'
                              ? 'Taslağınız PENNA BOOKS Gizlilik Anlaşması (NDA) kapsamında %100 güvence altındadır.'
                              : 'Your manuscript is protected under our strict Non-Disclosure Agreement (NDA).')}
                        </p>
                      </div>
                    </div>

                    {/* Drag & Drop Upload Zone */}
                    <div
                      className={`file-drop-zone ${dragOver ? 'is-dragover' : ''} ${formData.fileName ? 'has-file' : ''}`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                      }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={handleDrop}
                    >
                      <input
                        type="file"
                        id="manuscript-file-input"
                        className="file-hidden-input"
                        accept=".docx,.doc,.pdf,.rtf,.epub,.pages"
                        onChange={handleSimulatedFileUpload}
                      />

                      {!formData.fileName ? (
                        <label htmlFor="manuscript-file-input" className="file-drop-label">
                          <UploadCloud size={40} className="text-gold" style={{ margin: '0 auto 0.75rem auto' }} />
                          <strong className="drop-title serif-title">
                            {activeLang === 'tr' ? 'Taslak Dosyanızı Sürükleyin veya Seçin' : 'Drag & Drop Your Manuscript File'}
                          </strong>
                          <span className="drop-formats">
                            .DOCX, .PDF, .RTF, .PAGES, .EPUB (Maks. 50 MB)
                          </span>
                          <span className="btn btn-outline-gold btn-sm" style={{ marginTop: '0.75rem' }}>
                            {activeLang === 'tr' ? 'Dosya Gözat' : 'Browse Files'}
                          </span>
                        </label>
                      ) : (
                        <div className="uploaded-file-card">
                          <FileCheck size={28} className="text-gold" />
                          <div className="uploaded-file-meta">
                            <strong className="file-name">{formData.fileName}</strong>
                            <span className="file-size">{formData.fileSize} • Hazır</span>
                          </div>
                          <button
                            type="button"
                            className="file-remove-btn"
                            onClick={() => {
                              updateField('fileName', '');
                              updateField('fileSize', '');
                            }}
                            title="Dosyayı Kaldır"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Special Notes */}
                    <div className="form-group-item" style={{ marginTop: '1.5rem' }}>
                      <label className="form-input-label">
                        {t.manuscriptPage.notes || (activeLang === 'tr' ? 'Editöryal Kurul İçin Özel Notlar & Tercihler' : 'Special Notes for the Editorial Board')}
                      </label>
                      <textarea
                        className="form-textarea-field"
                        rows={3}
                        placeholder={
                          activeLang === 'tr'
                            ? 'Taslağınızla ilgili belirtmek istediğiniz özel detaylar, varsa illüstrasyon durumu veya görsel talepleriniz...'
                            : 'Any special instructions, illustration requirements, or bespoke considerations...'
                        }
                        value={formData.specialNotes}
                        onChange={(e) => updateField('specialNotes', e.target.value)}
                      />
                    </div>

                    {/* Legal & NDA Consent Checkbox */}
                    <div className="nda-agreement-card">
                      <label className="nda-checkbox-label">
                        <input
                          type="checkbox"
                          checked={formData.agreeToNDA}
                          onChange={(e) => updateField('agreeToNDA', e.target.checked)}
                          required
                        />
                        <span className="nda-text">
                          {t.manuscriptPage.termsAgreement ||
                            (activeLang === 'tr'
                              ? 'Taslağımın PENNA BOOKS Gizlilik ve Fikri Mülkiyet Anlaşması (NDA) kapsamında korunduğunu onaylıyorum. Eserin %100 tüm telif ve yayın haklarının şahsıma ait olduğunu kabul ve beyan ederim.'
                              : 'I acknowledge that my manuscript is fully protected under PENNA BOOKS Non-Disclosure Agreement (NDA) and that 100% of copyright remains my sole intellectual property.')}
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Form Navigation Action Buttons */}
                <div className="wizard-nav-footer">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handlePrev}
                    >
                      <ArrowLeft size={16} />
                      <span>{t.manuscriptPage.prevBtn || 'Geri'}</span>
                    </button>
                  )}

                  <div style={{ marginLeft: 'auto' }}>
                    {currentStep < 4 ? (
                      <button
                        type="button"
                        className="btn btn-gold"
                        onClick={handleNext}
                        id="wizard-next-step-btn"
                      >
                        <span>{t.manuscriptPage.nextBtn || 'Devam Et'}</span>
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="btn btn-gold btn-lg"
                        disabled={isSubmitting}
                        id="wizard-final-submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-dot" />
                            <span>{activeLang === 'tr' ? 'Gönderiliyor...' : 'Submitting...'}</span>
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            <span>{t.manuscriptPage.submitBtn || (activeLang === 'tr' ? 'Taslak Başvurusunu Tamamla' : 'Submit Manuscript')}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
          ) : (
            /* =========================================================================
               3. INSTANT SUBMISSION SUCCESS SCREEN
               ========================================================================= */
            <div className="submission-success-card text-center" id="manuscript-success-panel">
              <div className="success-crest-icon">
                <Sparkles size={40} className="text-gold" />
              </div>

              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'BAŞVURU BAŞARIYLA ALINDI' : 'APPLICATION SUCCESSFULLY RECEIVED'}
              </span>

              <h2 className="serif-title text-gold-light" style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
                {t.manuscriptPage.successTitle || (activeLang === 'tr' ? 'Eseriniz Yayın Kuruluna İletildi' : 'Manuscript Successfully Submitted')}
              </h2>

              <div className="reference-code-box">
                <span className="ref-label">{activeLang === 'tr' ? 'Takip & Referans Numarası:' : 'Reference Code:'}</span>
                <strong className="ref-number serif-title">{referenceCode}</strong>
              </div>

              <p className="success-desc-text">
                {t.manuscriptPage.successDesc ||
                  (activeLang === 'tr'
                    ? `Sayın ${formData.fullName || 'Yazarımız'}, "${formData.bookTitle || 'Eseriniz'}" başlıklı dosyanız Mayfair & Nişantaşı Editoryal Kurulumuza atanmıştır. 3 iş günü içinde ${formData.email} adresinize resmi editoryal değerlendirme raporu iletilecektir.`
                    : `Dear ${formData.fullName || 'Author'}, your manuscript "${formData.bookTitle || 'Title'}" has been assigned to our London Editorial Board. A comprehensive appraisal report will be sent to ${formData.email} within 3 business days.`)}
              </p>

              {/* Next Steps Timeline */}
              <div className="success-next-steps-grid">
                <div className="next-step-box">
                  <span className="step-badge">24 Saat</span>
                  <strong>{activeLang === 'tr' ? 'Kıdemli Editör Ataması' : 'Senior Editor Assigned'}</strong>
                  <p>{activeLang === 'tr' ? 'Türünüze uygun uzman editör dosyanızı incelemeye başlar.' : 'Genre specialist begins thorough structural review.'}</p>
                </div>
                <div className="next-step-box">
                  <span className="step-badge">72 Saat</span>
                  <strong>{activeLang === 'tr' ? 'Fizibilite & Yol Haritası' : 'Appraisal Report'}</strong>
                  <p>{activeLang === 'tr' ? 'Baskı, editoryal ve küresel dağıtım teklifiniz iletilir.' : 'Comprehensive publication proposal delivered.'}</p>
                </div>
                <div className="next-step-box">
                  <span className="step-badge">Opsiyonel</span>
                  <strong>{activeLang === 'tr' ? 'Birebir Görüşme' : 'Editorial Session'}</strong>
                  <p>{activeLang === 'tr' ? 'Mayfair salonumuzda veya Zoom üzerinden strateji toplantısı.' : 'Confidential Zoom/in-person strategy session.'}</p>
                </div>
              </div>

              {/* Success Action Buttons */}
              <div className="success-actions-wrap">
                <Link href="/book-consultation" className="btn btn-gold">
                  <Calendar size={16} />
                  <span>{activeLang === 'tr' ? 'Editörle Ön Görüşme Ayarla' : 'Schedule Editorial Meeting'}</span>
                </Link>

                <Link href="/store" className="btn btn-outline-gold">
                  <BookOpen size={16} />
                  <span>{activeLang === 'tr' ? 'Kitaplığı Ziyaret Et' : 'Explore Bookstore'}</span>
                </Link>

                <Link href="/" className="btn btn-secondary">
                  <span>{t.manuscriptPage.returnHome || (activeLang === 'tr' ? 'Ana Sayfaya Dön' : 'Return Home')}</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function SubmitManuscriptPage() {
  return (
    <Suspense fallback={<div className="container-custom" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--gold-primary)' }}>Loading Submission Form...</div>}>
      <ManuscriptSubmissionContent />
    </Suspense>
  );
}
