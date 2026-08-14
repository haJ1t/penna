'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '../../context';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Video,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  User,
  Mail,
  Phone,
  FileText,
  HelpCircle,
  Download,
} from 'lucide-react';

interface BookingFormData {
  location: 'london' | 'istanbul' | 'virtual';
  topic: string;
  selectedDate: string;
  selectedTime: string;
  fullName: string;
  email: string;
  phone: string;
  manuscriptStatus: 'concept' | 'draft' | 'finished' | 'published';
  notes: string;
}

const initialBookingData: BookingFormData = {
  location: 'virtual',
  topic: 'general',
  selectedDate: '',
  selectedTime: '14:00',
  fullName: '',
  email: '',
  phone: '',
  manuscriptStatus: 'draft',
  notes: '',
};

// Generate upcoming 7 business days
function getAvailableDates() {
  const dates: { dateStr: string; dayName: string; dayNumber: number; monthName: string }[] = [];
  const now = new Date();
  let added = 0;
  let offset = 1;

  const monthNamesTr = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayNamesTr = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const dayNamesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  while (added < 7) {
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    const dayOfWeek = d.getDay();

    // Skip weekends
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;

      dates.push({
        dateStr,
        dayName: dayNamesTr[dayOfWeek],
        dayNumber: d.getDate(),
        monthName: monthNamesTr[d.getMonth()],
      });
      added++;
    }
    offset++;
  }
  return dates;
}

const availableTimeSlots = [
  '10:00',
  '11:30',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
];

function ConsultationContent() {
  const searchParams = useSearchParams();
  const { lang, t, isHydrated } = useLanguage();
  const activeLang = isHydrated ? lang : 'tr';

  const [formData, setFormData] = useState<BookingFormData>(initialBookingData);
  const [availableDates, setAvailableDates] = useState<ReturnType<typeof getAvailableDates>>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('');
  const [calendarDownloaded, setCalendarDownloaded] = useState<boolean>(false);

  useEffect(() => {
    const dates = getAvailableDates();
    setAvailableDates(dates);
    if (dates.length > 0) {
      setFormData((prev) => ({ ...prev, selectedDate: dates[0].dateStr }));
    }

    const topicParam = searchParams.get('topic');
    if (topicParam) {
      setFormData((prev) => ({ ...prev, topic: topicParam }));
    }
  }, [searchParams]);

  const updateField = (field: keyof BookingFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const ref = `PN-MEET-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingRef(ref);
      setIsSubmitting(false);
      setIsBooked(true);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }, 1000);
  };

  const handleDownloadICS = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//PENNA BOOKS//Editorial Consultation//EN
BEGIN:VEVENT
UID:${bookingRef}@pennabooks.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${formData.selectedDate.replace(/-/g, '')}T${formData.selectedTime.replace(':', '')}00Z
SUMMARY:PENNA BOOKS Strategic Publishing Consultation
DESCRIPTION:Editorial meeting with PENNA BOOKS Directors. Ref: ${bookingRef}
LOCATION:${formData.location === 'london' ? '45 Berkeley Square, Mayfair, London' : formData.location === 'istanbul' ? 'Abdi İpekçi Cad. No: 42, Nişantaşı, İstanbul' : 'Private HD Video Conference (Zoom/Meet)'}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `penna-consultation-${bookingRef}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setCalendarDownloaded(true);
  };

  return (
    <div className="consultation-page-root" id="consultation-page-main">
      {/* =========================================================================
          1. HERO HEADER
          ========================================================================= */}
      <section className="page-hero-section">
        <div className="container-custom">
          <div className="page-hero-content text-center">
            <div className="hero-badge-wrap" style={{ margin: '0 auto 1.25rem auto' }}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">
                {activeLang === 'tr'
                  ? 'BİREBİR EDİTORYAL STRATEJİ RANDEVUSU'
                  : 'ONE-ON-ONE STRATEGIC EDITORIAL APPOINTMENT'}
              </span>
            </div>

            <h1 className="page-hero-title serif-title">
              {t.consultationPage.title ||
                (activeLang === 'tr'
                  ? 'Stratejik Yayıncılık Danışmanlığı Randevusu'
                  : 'Book an Editorial Strategy Consultation')}
            </h1>

            <p className="page-hero-subtitle">
              {t.consultationPage.subtitle ||
                (activeLang === 'tr'
                  ? 'Mayfair veya Nişantaşı editoryal direktörlerimizle 15-30 dakikalık gizli birebir görüşme. Eserinizin küresel pazar potansiyelini, editoryal ihtiyaçlarını ve baskı bütçesini değerlendirin.'
                  : 'Schedule a confidential 15-30 minute consultation with our London and Istanbul editorial directors. Discuss your manuscript’s market feasibility, publishing pathway, and bespoke cost analysis.')}
            </p>

            {/* Value Proposition 3 Cards */}
            <div className="consultation-perks-grid">
              <div className="consult-perk-card">
                <ShieldCheck size={20} className="text-gold" />
                <div>
                  <strong>{t.consultationPage.whatToExpect1 || (activeLang === 'tr' ? 'Tam Gizlilik & NDA Güvencesi' : '100% Confidentiality & NDA')}</strong>
                  <p>{activeLang === 'tr' ? 'Fikriniz ve taslağınız yasal koruma altındadır.' : 'Your concepts and intellectual property remain protected.'}</p>
                </div>
              </div>

              <div className="consult-perk-card">
                <Award size={20} className="text-gold" />
                <div>
                  <strong>{t.consultationPage.whatToExpect2 || (activeLang === 'tr' ? 'Kıdemli Direktör Görüşmesi' : 'Senior Director Meeting')}</strong>
                  <p>{activeLang === 'tr' ? 'Satış temsilcisiyle değil, yayın yönetmeniyle görüşürsünüz.' : 'Direct dialogue with master editorial strategists.'}</p>
                </div>
              </div>

              <div className="consult-perk-card">
                <Sparkles size={20} className="text-gold" />
                <div>
                  <strong>{t.consultationPage.whatToExpect3 || (activeLang === 'tr' ? 'Özel Yol Haritası & Analiz' : 'Actionable Publishing Roadmap')}</strong>
                  <p>{activeLang === 'tr' ? 'Eserinize özel net bütçe ve zaman çizelgesi çıkarılır.' : 'Personalized timeline, distribution scope, and quote.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SCHEDULER INTERFACE
          ========================================================================= */}
      <section className="consultation-form-section">
        <div className="container-custom" style={{ maxWidth: '1000px' }}>
          {!isBooked ? (
            <div className="scheduler-card-container">
              <form onSubmit={handleBookingSubmit} className="scheduler-form">
                {/* 1. LOCATION SELECTION */}
                <div className="scheduler-step-block">
                  <label className="section-label-gold">
                    <MapPin size={16} />
                    <span>{t.consultationPage.selectOffice || (activeLang === 'tr' ? '1. Görüşme Formatı ve Salonu Seçiniz:' : '1. Select Location & Meeting Format:')}</span>
                  </label>
                  <div className="location-options-grid">
                    <button
                      type="button"
                      className={`location-card-btn ${formData.location === 'virtual' ? 'is-active' : ''}`}
                      onClick={() => updateField('location', 'virtual')}
                    >
                      <Video size={24} className="location-icon text-gold" />
                      <strong className="location-title">
                        {t.consultationPage.virtualMeeting || (activeLang === 'tr' ? 'Özel Video Konferans (HD)' : 'Private HD Video Call')}
                      </strong>
                      <span className="location-sub">Zoom / Google Meet • Küresel</span>
                    </button>

                    <button
                      type="button"
                      className={`location-card-btn ${formData.location === 'london' ? 'is-active' : ''}`}
                      onClick={() => updateField('location', 'london')}
                    >
                      <Building2 size={24} className="location-icon text-gold" />
                      <strong className="location-title">
                        {t.consultationPage.londonHQ || 'London Mayfair Salon'}
                      </strong>
                      <span className="location-sub">45 Berkeley Square, London W1J</span>
                    </button>

                    <button
                      type="button"
                      className={`location-card-btn ${formData.location === 'istanbul' ? 'is-active' : ''}`}
                      onClick={() => updateField('location', 'istanbul')}
                    >
                      <Building2 size={24} className="location-icon text-gold" />
                      <strong className="location-title">
                        {t.consultationPage.istanbulHQ || 'İstanbul Nişantaşı Salon'}
                      </strong>
                      <span className="location-sub">Abdi İpekçi Cad. No: 42, Nişantaşı</span>
                    </button>
                  </div>
                </div>

                {/* 2. TOPIC SELECTION */}
                <div className="scheduler-step-block">
                  <label className="section-label-gold">
                    <FileText size={16} />
                    <span>{t.consultationPage.topic || (activeLang === 'tr' ? '2. Görüşme Konusu & Odak Alanı:' : '2. Consultation Topic & Focus:')}</span>
                  </label>
                  <div className="topic-pills-grid">
                    {[
                      { key: 'general', label: t.consultationPage.topicGeneral || 'Genel Yayıncılık Stratejisi & ISBN' },
                      { key: 'amazon', label: t.consultationPage.topicAmazon || 'Amazon KDP & Küresel Dağıtım' },
                      { key: 'editing', label: t.consultationPage.topicEditing || 'Kapsamlı Editöryal Düzelti & Çeviri' },
                      { key: 'design', label: t.consultationPage.topicDesign || 'Lüks Kapak Tasarımı & Ciltçilik' },
                      { key: 'ghostwriting', label: t.consultationPage.topicGhostwriting || 'Hayalet Yazarlık & Mentorluk' },
                    ].map((top) => (
                      <button
                        key={top.key}
                        type="button"
                        className={`topic-pill-btn ${formData.topic === top.key ? 'is-active' : ''}`}
                        onClick={() => updateField('topic', top.key)}
                      >
                        {top.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. DATE & TIME SELECTION */}
                <div className="scheduler-step-block">
                  <label className="section-label-gold">
                    <CalendarIcon size={16} />
                    <span>{t.consultationPage.selectDate || (activeLang === 'tr' ? '3. Tarih ve Saat Dilimi Seçiniz:' : '3. Select Date & Preferred Time:')}</span>
                  </label>

                  {/* Date Cards Strip */}
                  <div className="date-strip-row">
                    {availableDates.map((item) => (
                      <button
                        key={item.dateStr}
                        type="button"
                        className={`date-chip-btn ${formData.selectedDate === item.dateStr ? 'is-active' : ''}`}
                        onClick={() => updateField('selectedDate', item.dateStr)}
                      >
                        <span className="date-day-name">{item.dayName}</span>
                        <strong className="date-day-num serif-title">{item.dayNumber}</strong>
                        <span className="date-month-name">{item.monthName}</span>
                      </button>
                    ))}
                  </div>

                  {/* Time Slots */}
                  <div className="time-slots-container">
                    <span className="time-slots-hint">
                      <Clock size={14} />
                      <span>{activeLang === 'tr' ? 'Müsait Saat Dilimleri (GMT / TRT):' : 'Available Time Slots (GMT / TRT):'}</span>
                    </span>
                    <div className="time-chips-grid">
                      {availableTimeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          className={`time-chip-btn ${formData.selectedTime === time ? 'is-active' : ''}`}
                          onClick={() => updateField('selectedTime', time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. AUTHOR INFO & MANUSCRIPT STATUS */}
                <div className="scheduler-step-block">
                  <label className="section-label-gold">
                    <User size={16} />
                    <span>{activeLang === 'tr' ? '4. İletişim Bilgileriniz & Dosya Durumu:' : '4. Contact Details & Manuscript Status:'}</span>
                  </label>

                  <div className="form-grid-3col">
                    <div className="form-group-item">
                      <label className="form-input-label">{t.consultationPage.fullName || 'Ad Soyad'} *</label>
                      <input
                        type="text"
                        className="form-input-field"
                        placeholder="Örn. Dr. Selim Candan"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group-item">
                      <label className="form-input-label">{t.consultationPage.email || 'E-Posta'} *</label>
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
                      <label className="form-input-label">{t.consultationPage.phone || 'Telefon'} *</label>
                      <input
                        type="tel"
                        className="form-input-field"
                        placeholder="+90 532 000 0000"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-grid-2col" style={{ marginTop: '1.25rem' }}>
                    <div className="form-group-item">
                      <label className="form-input-label">
                        {t.consultationPage.manuscriptStatus || (activeLang === 'tr' ? 'Taslağınızın Güncel Durumu' : 'Current Manuscript Status')}
                      </label>
                      <select
                        className="form-select-field"
                        value={formData.manuscriptStatus}
                        onChange={(e) => updateField('manuscriptStatus', e.target.value)}
                      >
                        <option value="concept">{t.consultationPage.statusConcept || 'Fikir / Konsept Aşamasında'}</option>
                        <option value="draft">{t.consultationPage.statusDraft || 'İlk Taslak Hazırlanıyor'}</option>
                        <option value="finished">{t.consultationPage.statusFinished || 'Tamamlanmış Dosya Hazır'}</option>
                        <option value="published">{t.consultationPage.statusPublishedBefore || 'Daha Önce Yayınlanmış Eser'}</option>
                      </select>
                    </div>

                    <div className="form-group-item">
                      <label className="form-input-label">
                        {activeLang === 'tr' ? 'Görüşmede Değinmek İstediğiniz Özel Notlar' : 'Special Notes for the Meeting'}
                      </label>
                      <input
                        type="text"
                        className="form-input-field"
                        placeholder="Örn. Amazon İngiltere ve ABD lansman planı..."
                        value={formData.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Action Bar */}
                <div className="scheduler-submit-bar text-center">
                  <button
                    type="submit"
                    className="btn btn-gold btn-lg"
                    disabled={isSubmitting}
                    id="consultation-confirm-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-dot" />
                        <span>{activeLang === 'tr' ? 'Randevu Kaydediliyor...' : 'Securing Time Slot...'}</span>
                      </>
                    ) : (
                      <>
                        <CalendarIcon size={18} />
                        <span>{t.consultationPage.bookNow || (activeLang === 'tr' ? 'Randevuyu Onayla & Takvime Ekle' : 'Confirm Strategy Appointment')}</span>
                      </>
                    )}
                  </button>
                  <p className="scheduler-privacy-notice">
                    {activeLang === 'tr'
                      ? 'Randevunuz ücretsizdir ve herhangi bir taahhüt içermez. Tüm bilgileriniz NDA kapsamında gizli tutulur.'
                      : 'Consultations are complimentary and non-binding. All manuscript discussions are protected by our NDA.'}
                  </p>
                </div>
              </form>
            </div>
          ) : (
            /* =========================================================================
               3. BOOKING CONFIRMATION SCREEN
               ========================================================================= */
            <div className="consultation-confirmed-card text-center" id="consultation-success-panel">
              <div className="success-crest-icon">
                <CheckCircle2 size={44} className="text-gold" />
              </div>

              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                {activeLang === 'tr' ? 'RANDEVUNUZ ONAYLANDI' : 'APPOINTMENT CONFIRMED'}
              </span>

              <h2 className="serif-title text-gold-light" style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
                {t.consultationPage.confirmationTitle || (activeLang === 'tr' ? 'Danışmanlık Randevunuz Başarıyla Oluşturuldu' : 'Consultation Successfully Scheduled')}
              </h2>

              <div className="reference-code-box">
                <span className="ref-label">{activeLang === 'tr' ? 'Randevu Kodu:' : 'Appointment Ref:'}</span>
                <strong className="ref-number serif-title">{bookingRef}</strong>
              </div>

              {/* Appointment Voucher Details */}
              <div className="appointment-voucher-box">
                <div className="voucher-item">
                  <CalendarIcon size={16} className="text-gold" />
                  <span>
                    <strong>{activeLang === 'tr' ? 'Tarih:' : 'Date:'}</strong> {formData.selectedDate}
                  </span>
                </div>
                <div className="voucher-item">
                  <Clock size={16} className="text-gold" />
                  <span>
                    <strong>{activeLang === 'tr' ? 'Saat:' : 'Time:'}</strong> {formData.selectedTime} (30 Dakika)
                  </span>
                </div>
                <div className="voucher-item">
                  {formData.location === 'virtual' ? <Video size={16} className="text-gold" /> : <MapPin size={16} className="text-gold" />}
                  <span>
                    <strong>{activeLang === 'tr' ? 'Salon / Format:' : 'Venue / Format:'}</strong>{' '}
                    {formData.location === 'london'
                      ? 'London Mayfair Salon (45 Berkeley Sq)'
                      : formData.location === 'istanbul'
                      ? 'İstanbul Nişantaşı Salon (Abdi İpekçi Cad)'
                      : 'HD Private Video Conference (Zoom/Meet)'}
                  </span>
                </div>
              </div>

              <p className="success-desc-text">
                {t.consultationPage.confirmationDesc ||
                  (activeLang === 'tr'
                    ? `Sayın ${formData.fullName || 'Yazarımız'}, toplantı bağlantısı ve hazırlık rehberi ${formData.email} adresinize iletilmiştir. Görüşme öncesinde dosyanızla ilgili dilediğiniz belgeleri toplantı yöneticisine aktarabilirsiniz.`
                    : `Dear ${formData.fullName || 'Author'}, meeting access instructions have been dispatched to ${formData.email}. We look forward to exploring your publication strategy.`)}
              </p>

              {/* Action Buttons */}
              <div className="success-actions-wrap">
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={handleDownloadICS}
                >
                  <Download size={16} />
                  <span>{calendarDownloaded ? (activeLang === 'tr' ? 'Takvim İndirildi ✓' : 'Calendar Saved ✓') : (activeLang === 'tr' ? 'Takvime Ekle (.ICS)' : 'Add to Calendar (.ICS)')}</span>
                </button>

                <Link href="/submit-manuscript" className="btn btn-outline-gold">
                  <FileText size={16} />
                  <span>{activeLang === 'tr' ? 'Taslağınızı Önceden Yükleyin' : 'Submit Manuscript in Advance'}</span>
                </Link>

                <Link href="/" className="btn btn-secondary">
                  <span>{activeLang === 'tr' ? 'Ana Sayfaya Dön' : 'Return Home'}</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function BookConsultationPage() {
  return (
    <Suspense fallback={<div className="container-custom" style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--gold-primary)' }}>Loading Consultation Scheduler...</div>}>
      <ConsultationContent />
    </Suspense>
  );
}
