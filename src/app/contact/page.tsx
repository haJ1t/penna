'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '../../context';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building2,
  CheckCircle2,
  MessageSquare,
  FileText,
  Calendar,
  Sparkles,
  ShieldCheck,
  Globe,
  Compass,
} from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  subject: string;
  message: string;
}

const initialContactForm: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  department: 'editorial',
  subject: '',
  message: '',
};

function ContactContent() {
  const searchParams = useSearchParams();
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [formData, setFormData] = useState<ContactFormData>(initialContactForm);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);

  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    if (subjectParam) {
      if (subjectParam === 'special-order') {
        setFormData((prev) => ({
          ...prev,
          department: 'store',
          subject: activeLang === 'tr' ? 'Özel Koleksiyon Kitap Siparişi' : 'Special Collector’s Edition Order',
        }));
      } else {
        setFormData((prev) => ({ ...prev, subject: subjectParam }));
      }
    }
  }, [searchParams, activeLang]);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData(initialContactForm);
    }, 1000);
  };

  return (
    <div className="contact-page-root" id="contact-page-main">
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
                  ? 'İLETİŞİM & YAYINEVİ SALONLARI | LONDON & ISTANBUL'
                  : 'CONTACT & EDITORIAL SALONS | LONDON & ISTANBUL'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {t.contactPage.title || (activeLang === 'tr' ? 'Bizimle İletişime Geçin' : 'Get in Touch with Our Salons')}
            </h1>

            <p className="page-hero-subtitle">
              {t.contactPage.subtitle ||
                (activeLang === 'tr'
                  ? 'Taslak başvuruları, kitap siparişleri, telif hakları veya editoryal randevu talepleriniz için Londra ve İstanbul ekiplerimiz hizmetinizdedir.'
                  : 'For manuscript submissions, bookstore inquiries, rights acquisition, or editorial consultations, our London and Istanbul teams are at your disposal.')}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. DUAL HEADQUARTERS DIRECTORY CARDS
          ========================================================================= */}
      <section className="contact-salons-section">
        <div className="container-custom">
          <div className="headquarters-grid">
            {/* London Salon */}
            <div className="hq-card-luxury">
              <div className="hq-header">
                <div className="hq-icon-wrap">
                  <Building2 size={24} className="text-gold" />
                </div>
                <div>
                  <span className="hq-badge">UNITED KINGDOM</span>
                  <h3 className="hq-name serif-title">London Mayfair Salon</h3>
                </div>
              </div>

              <div className="hq-details-list">
                <div className="hq-detail-item">
                  <MapPin size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Adres:' : 'Address:'}</strong>
                    <p>45 Berkeley Square, Mayfair, London W1J 5AS, UK</p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Phone size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Telefon:' : 'Telephone:'}</strong>
                    <p>
                      <a href="tel:+442079460912" className="hq-link">+44 20 7946 0912</a>
                    </p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Mail size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'E-Posta:' : 'Email:'}</strong>
                    <p>
                      <a href="mailto:london@pennabooks.com" className="hq-link">london@pennabooks.com</a>
                    </p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Clock size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Çalışma Saatleri:' : 'Office Hours:'}</strong>
                    <p>{activeLang === 'tr' ? 'Pazartesi – Cuma: 09:00 – 18:00 GMT' : 'Monday – Friday: 09:00 – 18:00 GMT'}</p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Compass size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Ulaşım & Metro:' : 'Nearest Tube:'}</strong>
                    <p>Green Park (Piccadilly & Victoria) / Bond Street (Elizabeth Line)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Istanbul Salon */}
            <div className="hq-card-luxury">
              <div className="hq-header">
                <div className="hq-icon-wrap">
                  <Building2 size={24} className="text-gold" />
                </div>
                <div>
                  <span className="hq-badge">TÜRKİYE</span>
                  <h3 className="hq-name serif-title">İstanbul Nişantaşı Salon</h3>
                </div>
              </div>

              <div className="hq-details-list">
                <div className="hq-detail-item">
                  <MapPin size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Adres:' : 'Address:'}</strong>
                    <p>Abdi İpekçi Caddesi No: 42, Nişantaşı, Şişli, 34367 İstanbul</p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Phone size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Telefon:' : 'Telefon:'}</strong>
                    <p>
                      <a href="tel:+902123456789" className="hq-link">+90 212 345 6789</a>
                    </p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Mail size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'E-Posta:' : 'E-Posta:'}</strong>
                    <p>
                      <a href="mailto:istanbul@pennabooks.com" className="hq-link">istanbul@pennabooks.com</a>
                    </p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Clock size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Çalışma Saatleri:' : 'Çalışma Saatleri:'}</strong>
                    <p>{activeLang === 'tr' ? 'Pazartesi – Cumartesi: 09:00 – 19:00 TRT' : 'Monday – Saturday: 09:00 – 19:00 TRT'}</p>
                  </div>
                </div>

                <div className="hq-detail-item">
                  <Compass size={17} className="text-gold flex-shrink-0" />
                  <div>
                    <strong>{activeLang === 'tr' ? 'Ulaşım & Metro:' : 'Ulaşım:'}</strong>
                    <p>Osmanbey Metro İstasyonu (M2 Rumeli Çıkışı) / Maçka Teleferik</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. INTERACTIVE CONTACT & INQUIRY FORM
          ========================================================================= */}
      <section className="contact-form-section">
        <div className="container-custom" style={{ maxWidth: '880px' }}>
          <div className="contact-form-card">
            <div className="contact-form-header text-center">
              <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
                {activeLang === 'tr' ? 'DİREKT MESAJ İLETİMİ' : 'DIRECT MESSAGE TRANSMISSION'}
              </span>
              <h2 className="serif-title text-gold-light" style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>
                {t.contactPage.sendMessage || (activeLang === 'tr' ? 'Editoryal Masaya Mesaj Bırakın' : 'Send a Message to Our Editorial Desk')}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
                {activeLang === 'tr'
                  ? 'Tüm mesajlar ilgili departman direktörüne iletilir ve en geç 24 saat içinde yanıtlanır.'
                  : 'All communications are reviewed by the respective department director within 24 hours.'}
              </p>
            </div>

            {isSent && (
              <div className="contact-success-banner" role="alert">
                <CheckCircle2 size={22} className="text-gold flex-shrink-0" />
                <div>
                  <strong style={{ color: 'var(--gold-light)', display: 'block', marginBottom: '0.2rem' }}>
                    {t.contactPage.sendSuccess || (activeLang === 'tr' ? 'Mesajınız Başarıyla İletildi' : 'Message Successfully Transmitted')}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-silver)' }}>
                    {activeLang === 'tr'
                      ? 'Talebiniz kaydedilmiştir. Editoryal ekibimiz en kısa sürede sizinle iletişime geçecektir.'
                      : 'Thank you. Our editorial team will review your inquiry and follow up promptly.'}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-main-form">
              <div className="form-grid-3col">
                <div className="form-group-item">
                  <label className="form-input-label">{t.contactPage.name || 'Ad Soyad'} *</label>
                  <input
                    type="text"
                    className="form-input-field"
                    placeholder="Örn. Leyla Karahan"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-input-label">{t.contactPage.email || 'E-Posta'} *</label>
                  <input
                    type="email"
                    className="form-input-field"
                    placeholder="ornek@alanadi.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-item">
                  <label className="form-input-label">{activeLang === 'tr' ? 'Telefon' : 'Phone'}</label>
                  <input
                    type="tel"
                    className="form-input-field"
                    placeholder="+90 532 000 0000"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-2col" style={{ marginTop: '1.25rem' }}>
                <div className="form-group-item">
                  <label className="form-input-label">{activeLang === 'tr' ? 'İlgili Departman' : 'Department'} *</label>
                  <select
                    className="form-select-field"
                    value={formData.department}
                    onChange={(e) => updateField('department', e.target.value)}
                  >
                    <option value="editorial">{activeLang === 'tr' ? 'Yayıncılık & Taslak Değerlendirme' : 'Editorial & Manuscript Appraisal'}</option>
                    <option value="store">{activeLang === 'tr' ? 'Kitap Siparişleri & Toptan Satış' : 'Bookstore & Wholesale Orders'}</option>
                    <option value="rights">{activeLang === 'tr' ? 'Dış Telifler & Çeviri Hakları' : 'Foreign Rights & Licensing'}</option>
                    <option value="press">{activeLang === 'tr' ? 'Basın & Etkinlik İşbirlikleri' : 'Press & Cultural Partnerships'}</option>
                  </select>
                </div>

                <div className="form-group-item">
                  <label className="form-input-label">{t.contactPage.subject || 'Konu'} *</label>
                  <input
                    type="text"
                    className="form-input-field"
                    placeholder={activeLang === 'tr' ? 'Örn. Tarihi Roman Taslağı Hakkında' : 'E.g., Historical Fiction Monograph'}
                    value={formData.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group-item" style={{ marginTop: '1.25rem' }}>
                <label className="form-input-label">{t.contactPage.message || 'Mesajınız'} *</label>
                <textarea
                  className="form-textarea-field"
                  rows={5}
                  placeholder={
                    activeLang === 'tr'
                      ? 'Sorularınızı, projenizin detaylarını veya randevu talebinizi buraya yazabilirsiniz...'
                      : 'Please detail your inquiry, book requirements, or specific requests...'
                  }
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  required
                />
              </div>

              <div className="contact-form-submit-row text-center" style={{ marginTop: '1.75rem' }}>
                <button
                  type="submit"
                  className="btn btn-gold btn-lg"
                  disabled={isSubmitting}
                  id="contact-form-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-dot" />
                      <span>{activeLang === 'tr' ? 'İletiliyor...' : 'Transmitting...'}</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>{t.contactPage.sendBtn || (activeLang === 'tr' ? 'Mesajı Gönder' : 'Send Message')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. FAST RESPONSE GUARANTEE & EDITORIAL HOTLINE
          ========================================================================= */}
      <section className="contact-hotline-section">
        <div className="container-custom">
          <div className="contact-hotline-card">
            <div className="hotline-icon-col">
              <ShieldCheck size={40} className="text-gold" />
            </div>
            <div className="hotline-text-col">
              <h3 className="serif-title text-gold-light" style={{ margin: '0 0 0.5rem 0', fontSize: '1.4rem' }}>
                {activeLang === 'tr'
                  ? '48 Saatlik Garantili Editoryal Yanıt Sözü'
                  : '48-Hour Guaranteed Editorial Response'}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                {activeLang === 'tr'
                  ? 'PENNA BOOKS bünyesinde iletilen hiçbir soru veya taslak sahipsiz kalmaz. Tüm başvurular kıdemli yayın direktörlerimiz tarafından incelenir.'
                  : 'Every submission and author inquiry receives direct attention from our Senior Editorial Directorate.'}
              </p>
            </div>
            <div className="hotline-cta-col">
              <Link href="/book-consultation" className="btn btn-outline-gold">
                <Calendar size={16} />
                <span>{activeLang === 'tr' ? 'Randevu Planla' : 'Book Meeting'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="container-custom" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--gold-primary)' }}>Loading Contact Details...</div>}>
      <ContactContent />
    </Suspense>
  );
}
