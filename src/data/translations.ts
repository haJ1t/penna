export type Language = 'tr' | 'en';

export interface Dictionary {
  nav: {
    home: string;
    services: string;
    allServices: string;
    bookstore: string;
    authors: string;
    submitManuscript: string;
    bookConsultation: string;
    costCalculator: string;
    about: string;
    contact: string;
    publishingProcess: string;
    catalog: string;
  };
  topbar: {
    londonOffice: string;
    istanbulOffice: string;
    phone: string;
    email: string;
    freeShippingNotice: string;
    currency: string;
    language: string;
    trackOrder: string;
    support: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPublish: string;
    ctaStore: string;
    ctaConsultation: string;
    viewPackages: string;
    stats: {
      booksPublished: string;
      booksPublishedLabel: string;
      authorRoyalty: string;
      authorRoyaltyLabel: string;
      globalReach: string;
      globalReachLabel: string;
      satisfaction: string;
      satisfactionLabel: string;
    };
    trustBadge1: string;
    trustBadge2: string;
    trustBadge3: string;
  };
  servicesSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    viewAllServices: string;
    getQuote: string;
    learnMore: string;
    packagesFrom: string;
    guaranteeTitle: string;
    guaranteeSubtitle: string;
    serviceItem1: string;
    serviceItem2: string;
    serviceItem3: string;
    serviceItem4: string;
    serviceItem5: string;
    serviceItem6: string;
  };
  processSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    step: string;
    stepDuration: string;
    exploreStepDetails: string;
    ctaConsultation: string;
    ctaConsultationSubtitle: string;
  };
  storeSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    allGenres: string;
    fiction: string;
    nonFiction: string;
    philosophy: string;
    history: string;
    poetry: string;
    children: string;
    art: string;
    searchPlaceholder: string;
    sortBy: string;
    sortFeatured: string;
    sortNewest: string;
    sortPriceLow: string;
    sortPriceHigh: string;
    sortRating: string;
    noBooksFound: string;
    clearFilters: string;
    viewDetails: string;
    quickView: string;
    addToCart: string;
    addedToCart: string;
    bestseller: string;
    newRelease: string;
    outOfStock: string;
    inStock: string;
    formatHardcover: string;
    formatPaperback: string;
    formatEbook: string;
    pagesLabel: string;
    ratingLabel: string;
    viewFullCatalog: string;
  };
  calculatorSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    pageCountLabel: string;
    wordCountEquivalent: string;
    pages: string;
    words: string;
    genreLabel: string;
    formatLabel: string;
    formatPaperback: string;
    formatHardcover: string;
    formatEbook: string;
    addOnsLabel: string;
    addonCoverArt: string;
    addonCoverArtDesc: string;
    addonEditing: string;
    addonEditingDesc: string;
    addonAmazonSEO: string;
    addonAmazonSEODesc: string;
    addonAudiobook: string;
    addonAudiobookDesc: string;
    estimatedTotal: string;
    estimatedNotice: string;
    requestCustomQuote: string;
    summaryPackage: string;
    summaryBreakdown: string;
    baseProduction: string;
    selectedAddons: string;
  };
  testimonialsSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    verifiedAuthor: string;
    verifiedReader: string;
    ratingStar: string;
  };
  ctaSection: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    bookConsultationBtn: string;
    submitManuscriptBtn: string;
    callUsDirectly: string;
    responseGuarantee: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    continueShopping: string;
    freeShippingEarned: string;
    freeShippingRemaining: string;
    subtotal: string;
    shipping: string;
    shippingFree: string;
    total: string;
    checkout: string;
    securePayment: string;
    quantity: string;
    remove: string;
    clearCart: string;
    orderNotes: string;
    itemsCount: string;
    singleItem: string;
    multipleItems: string;
  };
  quickViewModal: {
    synopsisTab: string;
    detailsTab: string;
    isbn: string;
    pages: string;
    publisher: string;
    pennaPublisherName: string;
    publishDate: string;
    language: string;
    format: string;
    dimensions: string;
    readExcerpt: string;
    close: string;
    quantity: string;
    selectFormat: string;
    author: string;
  };
  manuscriptPage: {
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    fullName: string;
    email: string;
    phone: string;
    cityCountry: string;
    bio: string;
    bookTitle: string;
    genre: string;
    wordCount: string;
    targetAudience: string;
    synopsis: string;
    servicesNeeded: string;
    targetPublishDate: string;
    fileUploadLabel: string;
    fileUploadHint: string;
    notes: string;
    termsAgreement: string;
    submitBtn: string;
    nextBtn: string;
    prevBtn: string;
    successTitle: string;
    successDesc: string;
    returnHome: string;
    publishingRightsNote: string;
  };
  consultationPage: {
    title: string;
    subtitle: string;
    selectOffice: string;
    londonHQ: string;
    istanbulHQ: string;
    virtualMeeting: string;
    selectDate: string;
    selectTime: string;
    topic: string;
    topicGeneral: string;
    topicAmazon: string;
    topicEditing: string;
    topicDesign: string;
    topicGhostwriting: string;
    fullName: string;
    email: string;
    phone: string;
    manuscriptStatus: string;
    statusConcept: string;
    statusDraft: string;
    statusFinished: string;
    statusPublishedBefore: string;
    bookNow: string;
    confirmationTitle: string;
    confirmationDesc: string;
    whatToExpectTitle: string;
    whatToExpect1: string;
    whatToExpect2: string;
    whatToExpect3: string;
  };
  aboutPage: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    heritageTitle: string;
    heritageDesc1: string;
    heritageDesc2: string;
    missionTitle: string;
    missionDesc: string;
    valuesTitle: string;
    value1Title: string;
    value1Desc: string;
    value2Title: string;
    value2Desc: string;
    value3Title: string;
    value3Desc: string;
    value4Title: string;
    value4Desc: string;
    statsYears: string;
    statsYearsLabel: string;
    statsBooks: string;
    statsBooksLabel: string;
    statsCountries: string;
    statsCountriesLabel: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    sendMessage: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    sendBtn: string;
    sendSuccess: string;
    londonAddress: string;
    londonPhone: string;
    istanbulAddress: string;
    istanbulPhone: string;
    editorialEmail: string;
    officeHours: string;
    socialConnect: string;
  };
  footer: {
    description: string;
    londonOfficeTitle: string;
    londonOfficeAddress: string;
    istanbulOfficeTitle: string;
    istanbulOfficeAddress: string;
    quickLinks: string;
    publishingLinks: string;
    legalLinks: string;
    privacyPolicy: string;
    termsOfService: string;
    royaltyPolicy: string;
    copyright: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    newsletterSuccess: string;
    accreditations: string;
  };
}

export const translations: Record<Language, Dictionary> = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      services: "Yayıncılık Hizmetleri",
      allServices: "Tüm Hizmetler",
      bookstore: "Kitaplık & Katalog",
      authors: "Yazarlarımız",
      submitManuscript: "Dosya Gönderimi",
      bookConsultation: "Ücretsiz Danışmanlık",
      costCalculator: "Maliyet Hesaplayıcı",
      about: "Hakkımızda",
      contact: "İletişim",
      publishingProcess: "7 Adımda Yayıncılık",
      catalog: "Katalog",
    },
    topbar: {
      londonOffice: "Londra (Mayfair) & İstanbul (Nişantaşı)",
      istanbulOffice: "Nişantaşı, İstanbul",
      phone: "+44 (0)20 7946 0912 / +90 212 345 67 89",
      email: "editorial@pennabooks.com",
      freeShippingNotice: "₺1.500 ve üzeri tüm siparişlerde ÜCRETSİZ küresel kargo!",
      currency: "Para Birimi",
      language: "Dil",
      trackOrder: "Sipariş Takibi",
      support: "Yazar Masası",
    },
    hero: {
      badge: "LONDRA & İSTANBUL PRESTİJ YAYINEVİ",
      title: "Taslaktan Küresel",
      titleHighlight: "Edebi Başyapıta",
      subtitle: "PENNA BOOKS; dünya standartlarında editörlük, Mayfair yayıncılık zanaatı, küresel Amazon dağıtımı ve seçkin kitap koleksiyonuyla vizyoner yazarlar ile seçici okurları buluşturur.",
      ctaPublish: "Kitabınızı Yayınlayın",
      ctaStore: "Kitaplığı Keşfedin",
      ctaConsultation: "Ücretsiz Yayın Danışmanlığı",
      viewPackages: "Yayın Paketleri",
      stats: {
        booksPublished: "500+",
        booksPublishedLabel: "Yayınlanan Prestijli Eser",
        authorRoyalty: "%100",
        authorRoyaltyLabel: "Yazar Hakları & Telif Mülkiyeti",
        globalReach: "140+",
        globalReachLabel: "Ülkede Küresel Dağıtım Ağı",
        satisfaction: "4.9 / 5",
        satisfactionLabel: "Yazar & Okur Memnuniyeti",
      },
      trustBadge1: "Uluslararası ISBN & Barkod",
      trustBadge2: "Amazon, Barnes & Noble & Waterstones",
      trustBadge3: "İngiliz Kütüphanesi & Milli Kütüphane Tescilli",
    },
    servicesSection: {
      badge: "YAZAR HİZMETLERİ",
      title: "Uluslararası Standartlarda",
      titleHighlight: "Yayıncılık Çözümleri",
      subtitle: "Taslağınızın ilk okumasından küresel okurlara ulaşmasına kadar, Londra ve İstanbul yayın masalarımız eksiksiz bir mükemmeliyet sunar.",
      viewAllServices: "Tüm Yayın Hizmetlerini İnceleyin",
      getQuote: "Özel Teklif Alın",
      learnMore: "Detayları Gör",
      packagesFrom: "Başlangıç:",
      guaranteeTitle: "100% Yazar Mülkiyeti ve Telif Güvencesi",
      guaranteeSubtitle: "Tüm fikri mülkiyet, film uyarlama ve küresel yayın hakları tamamen yazara aittir.",
      serviceItem1: "Kapsamlı Kitap Yayıncılığı & Küresel Dağıtım",
      serviceItem2: "Amazon KDP & Kindle Küresel Lansman",
      serviceItem3: "Profesyonel Editörlük & Redaksiyon",
      serviceItem4: "Kapak Tasarımı & İç Mizanpaj",
      serviceItem5: "Çocuk Kitabı Prodüksiyonu & İllüstrasyon",
      serviceItem6: "Gölge Yazarlık & Biyografi/Anı Prodüksiyonu",
    },
    processSection: {
      badge: "7 ADIMDA YAYINCILIK SÜRECİ",
      title: "Fikirden Kitapçılara",
      titleHighlight: "Kusursuz Yayın Yolculuğu",
      subtitle: "Şeffaf, titiz ve uluslararası yayın standartlarında 7 aşamalı metodolojimizle eserinizi dünya sahnesine taşıyoruz.",
      step: "Adım",
      stepDuration: "Tahmini Süre:",
      exploreStepDetails: "Adım Ayrıntılarını İnceleyin",
      ctaConsultation: "Dosyanızı Değerlendirelim",
      ctaConsultationSubtitle: "Yayın danışmanlarımız taslağınız için en doğru yayın stratejisini ücretsiz belirlesin.",
    },
    storeSection: {
      badge: "PENNA KİTAP KÜTÜPHANESİ",
      title: "Seçkin Edebiyat ve",
      titleHighlight: "Sanat Koleksiyonu",
      subtitle: "PENNA BOOKS imzasını taşıyan ödüllü romanlar, felsefi incelemeler, zamansız şiirler ve büyüleyici çocuk klasikleri.",
      allGenres: "Tüm Eserler",
      fiction: "Edebiyat & Roman",
      nonFiction: "Kurgu Dışı & İnceleme",
      philosophy: "Felsefe & Düşünce",
      history: "Tarih & Kültür",
      poetry: "Şiir & Antoloji",
      children: "Çocuk Edebiyatı",
      art: "Sanat & Mimarlık",
      searchPlaceholder: "Kitap adı, yazar veya ISBN numarası ile arayın...",
      sortBy: "Sıralama:",
      sortFeatured: "Öne Çıkanlar",
      sortNewest: "En Yeniler",
      sortPriceLow: "Fiyat: Düşükten Yükseğe",
      sortPriceHigh: "Fiyat: Yüksekten Düşüğe",
      sortRating: "En Çok Beğenilenler",
      noBooksFound: "Arama kriterlerinize uygun kitap bulunamadı.",
      clearFilters: "Filtreleri Sıfırla",
      viewDetails: "Kitabı İncele",
      quickView: "Hızlı Bakış",
      addToCart: "Sepete Ekle",
      addedToCart: "Sepete Eklendi",
      bestseller: "Çok Satan",
      newRelease: "Yeni Çıkan",
      outOfStock: "Tükendi",
      inStock: "Stokta Mevcut",
      formatHardcover: "Ciltli (Hardcover)",
      formatPaperback: "Karton Kapak (Paperback)",
      formatEbook: "e-Kitap & Kindle",
      pagesLabel: "Sayfa",
      ratingLabel: "Puan",
      viewFullCatalog: "Tüm Kataloğu Görüntüle",
    },
    calculatorSection: {
      badge: "YAYIN MALİYETİ SİMÜLATÖRÜ",
      title: "Yayın Yatırımınızı",
      titleHighlight: "Anında Hesaplayın",
      subtitle: "Kitabınızın sayfa sayısı, cilt türü ve özel edebi gereksinimlerine göre şeffaf tahmini maliyet tablosu.",
      pageCountLabel: "Tahmini Sayfa Sayısı",
      wordCountEquivalent: "Yaklaşık Kelime:",
      pages: "sayfa",
      words: "kelime",
      genreLabel: "Kitap Kategorisi",
      formatLabel: "Baskı ve Cilt Seçimi",
      formatPaperback: "Karton Kapak (Softcover)",
      formatHardcover: "Lüks Sert Ciltli (Hardcover Cloth/Jacket)",
      formatEbook: "e-Kitap & Kindle Sürümü (ePUB)",
      addOnsLabel: "Opsiyonel Prestij Hizmetleri",
      addonCoverArt: "Özel Varaklı / İllüstratif Kapak Tasarımı",
      addonCoverArtDesc: "Kişiye özel sanatsal illüstrasyon ve altın varak baskı hazırlığı",
      addonEditing: "Kapsamlı Editöryal İnceleme & Redaksiyon",
      addonEditingDesc: "Deneyimli edebiyat editörleriyle iki turlu kapsamlı düzelti",
      addonAmazonSEO: "Amazon Çok Satan SEO & Küresel Lansman Reklamları",
      addonAmazonSEODesc: "Amazon A+ içerik, anahtar kelime optimizasyonu ve lansman kampanyası",
      addonAudiobook: "Sesli Kitap Prodüksiyonu (Audible & Storytel)",
      addonAudiobookDesc: "Profesyonel tiyatro sanatçısı seslendirmesi ve mastering",
      estimatedTotal: "Tahmini Yayın Yatırımı:",
      estimatedNotice: "*Nihai maliyet, taslak incelemesi ve özel matbaa gereksinimlerine göre resmi sözleşmede kesinleşir.",
      requestCustomQuote: "Bu Paket İçin Resmi Teklif İsteyin",
      summaryPackage: "Seçilen Yayın Yapılandırması",
      summaryBreakdown: "Maliyet Detayları",
      baseProduction: "Temel Prodüksiyon & ISBN/Kayıtlar",
      selectedAddons: "Ek Hizmetler",
    },
    testimonialsSection: {
      badge: "YAZAR VE OKUR DENEYİMLERİ",
      title: "Yazarlarımızın Dilinden",
      titleHighlight: "PENNA Deneyimi",
      subtitle: "Eserlerini PENNA BOOKS güvencesiyle dünya raflarına ulaştıran yazarlarımızın ve koleksiyoner okurlarımızın yorumları.",
      verifiedAuthor: "Doğrulanmış PENNA Yazarı",
      verifiedReader: "Doğrulanmış Okur",
      ratingStar: "Yıldız",
    },
    ctaSection: {
      title: "Eserinizi Dünya Edebiyat Sahnesine",
      titleHighlight: "Taşımaya Hazır mısınız?",
      subtitle: "Londra ve İstanbul yayın direktörlerimizle 30 dakikalık ücretsiz birebir strateji görüşmesi planlayın.",
      bookConsultationBtn: "Ücretsiz Danışmanlık Randevusu Alın",
      submitManuscriptBtn: "Taslağınızı Doğrudan Gönderin",
      callUsDirectly: "Doğrudan Arayın:",
      responseGuarantee: "Tüm dosya başvuruları 3 iş günü içinde titizlikle değerlendirilir.",
    },
    cart: {
      title: "Edebi Sepetiniz",
      emptyTitle: "Sepetiniz henüz boş",
      emptySubtitle: "PENNA seçkin kataloğundan başyapıtları keşfederek sepetinize ekleyebilirsiniz.",
      continueShopping: "Alışverişe Devam Et",
      freeShippingEarned: "Tebrikler! ÜCRETSİZ küresel kargo hakkı kazandınız.",
      freeShippingRemaining: "Ücretsiz kargo için {amount} daha ekleyin!",
      subtotal: "Ara Toplam",
      shipping: "Kargo",
      shippingFree: "ÜCRETSİZ",
      total: "Genel Toplam",
      checkout: "Güvenli Ödemeye İlerle",
      securePayment: "256-Bit SSL Şifreleme ile Güvenli Ödeme",
      quantity: "Adet",
      remove: "Kaldır",
      clearCart: "Sepeti Temizle",
      orderNotes: "Sipariş / Hediye Notu Ekle",
      itemsCount: "ürün",
      singleItem: "ürün",
      multipleItems: "ürün",
    },
    quickViewModal: {
      synopsisTab: "Eser Özeti",
      detailsTab: "Teknik Bilgiler",
      isbn: "ISBN:",
      pages: "Sayfa Sayısı:",
      publisher: "Yayınevi:",
      pennaPublisherName: "PENNA BOOKS (Londra - İstanbul)",
      publishDate: "Basım Tarihi:",
      language: "Eser Dili:",
      format: "Baskı Türü:",
      dimensions: "Boyutlar:",
      readExcerpt: "Örnek Bölüm Oku",
      close: "Kapat",
      quantity: "Adet:",
      selectFormat: "Format Seçimi:",
      author: "Yazar:",
    },
    manuscriptPage: {
      title: "Taslak Dosyası Gönderimi",
      subtitle: "PENNA BOOKS Yayın Kurulu'na eserinizi ulaştırın; uzman editörlerimiz dosyanızı titizlikle incelesin.",
      step1: "1. Yazar Bilgileri",
      step2: "2. Kitap Bilgileri",
      step3: "3. Yayın Hizmetleri",
      step4: "4. Dosya Yükleme & Onay",
      fullName: "Adınız ve Soyadınız",
      email: "E-posta Adresiniz",
      phone: "Telefon Numaranız",
      cityCountry: "İkamet Ettiğiniz Şehir ve Ülke",
      bio: "Kısa Yazar Özgeçmişiniz (Daha önce yayınlanan eserler, edebi geçmiş)",
      bookTitle: "Kitabın Başlığı / Çalışma Adı",
      genre: "Kitabın Edebi Türü",
      wordCount: "Yaklaşık Kelime Sayısı",
      targetAudience: "Hedef Okur Kitlesi",
      synopsis: "Kitabın Özeti (Sinopsis & Ana Tema)",
      servicesNeeded: "İhtiyaç Duyduğunuz Hizmetler",
      targetPublishDate: "Hedeflenen Yayın Tarihi",
      fileUploadLabel: "Taslak Dosyanızı Yükleyin (.docx, .pdf veya .doc - Maks. 25MB)",
      fileUploadHint: "Dosyanız gizlilik sözleşmesi (NDA) kapsamında güvendedir.",
      notes: "Yayın Kuruluna İletmek İstediğiniz Ek Notlar",
      termsAgreement: "Gizlilik politikasını okudum ve eserin tamamen özgün olduğunu onaylıyorum.",
      submitBtn: "Taslağı Yayın Kuruluna Gönder",
      nextBtn: "Sonraki Adıma Geç",
      prevBtn: "Önceki Adım",
      successTitle: "Taslağınız Başarıyla Alındı!",
      successDesc: "Yayın kurulumuz dosyanızı incelemeye almıştır. 3 iş günü içinde kapsamlı değerlendirme raporuyla e-posta üzerinden sizinle iletişime geçilecektir.",
      returnHome: "Ana Sayfaya Dön",
      publishingRightsNote: "Not: Başvurunuz hiçbir şekilde telif hakkı devri teşkil etmez; eserinizin tüm hakları size aittir.",
    },
    consultationPage: {
      title: "Ücretsiz Yayın Danışmanlığı",
      subtitle: "Londra veya İstanbul yayın direktörlerimizle birebir görüşerek kitabınızın yayın stratejisini planlayın.",
      selectOffice: "Görüşme Tercihi",
      londonHQ: "Londra Mayfair Ofisi (Yüz Yüze)",
      istanbulHQ: "İstanbul Nişantaşı Ofisi (Yüz Yüze)",
      virtualMeeting: "Çevrim içi Video Toplantı (Zoom / Google Meet)",
      selectDate: "Tarih Seçiniz",
      selectTime: "Saat Aralığı Seçiniz",
      topic: "Öncelikli Danışmanlık Konusu",
      topicGeneral: "Genel Yayın Süreci & Paketler",
      topicAmazon: "Amazon KDP & Uluslararası Satış",
      topicEditing: "Editörlük & Redaksiyon Değerlendirmesi",
      topicDesign: "Kapak, Mizanpaj & Cilt Seçenekleri",
      topicGhostwriting: "Gölge Yazarlık & Anı Kitabı Projesi",
      fullName: "Adınız Soyadınız",
      email: "E-posta Adresiniz",
      phone: "Telefon Numaranız",
      manuscriptStatus: "Taslağınızın Güncel Durumu",
      statusConcept: "Fikir / Taslak Aşamasında",
      statusDraft: "Tamamlanmış İlk Taslak",
      statusFinished: "Yayına Hazır Düzenlenmiş Metin",
      statusPublishedBefore: "Daha Önce Başka Yerde Yayınlandı / İkinci Baskı",
      bookNow: "Randevuyu Onayla",
      confirmationTitle: "Randevunuz Başarıyla Oluşturuldu!",
      confirmationDesc: "Toplantı bağlantısı ve takvim davetiyesi e-posta adresinize iletilmiştir. Görüşmek üzere!",
      whatToExpectTitle: "30 Dakikalık Danışmanlıkta Neler Konuşulur?",
      whatToExpect1: "Taslağınızın edebi ve ticari potansiyel analizi",
      whatToExpect2: "Amazon ve küresel dağıtım stratejileri",
      whatToExpect3: "Bütçenize ve hedeflerinize en uygun yayın takvimi",
    },
    aboutPage: {
      title: "Mayfair'den Nişantaşı'na",
      titleHighlight: "Prestij Yayıncılık Mirası",
      subtitle: "PENNA BOOKS, köklü İngiliz yayıncılık disiplini ile Doğu Akdeniz'in zengin kültürel derinliğini buluşturan uluslararası bir yayınevidir.",
      heritageTitle: "Yayıncılık Felsefemiz",
      heritageDesc1: "2018 yılında Londra'nın tarihi Mayfair semtinde kurulan PENNA BOOKS, her kitabın bir sanat nesnesi ve kültürel miras olduğuna inanan tutkulu bir edebi kadronun ürünüdür.",
      heritageDesc2: "İstanbul Nişantaşı ofisimizle birlikte Türk ve dünya edebiyatının seçkin kalemlerini uluslararası standartlarda basılı ve dijital formatlarda dünyaya sunuyoruz.",
      missionTitle: "Misyonumuz",
      missionDesc: "Yazarlara hak ettikleri yüzde yüz mülkiyeti, tavizsiz editöryal mükemmelliği ve Amazon, Barnes & Noble, Waterstones gibi küresel platformlarda güçlü bir varlığı sağlamak.",
      valuesTitle: "Temel İlkelerimiz",
      value1Title: "%100 Yazar Telif Mülkiyeti",
      value1Desc: "Yazarlarımızın eserleri üzerindeki tüm telif, çeviri ve sinema hakları ömür boyu kendilerine aittir.",
      value2Title: "Usta Kitapçılık & Tipografi",
      value2Desc: "Özel asitsiz kâğıt, altın varak baskı, kusursuz mizanpaj ve usta cilt işçiliği.",
      value3Title: "Küresel 140+ Ülke Dağıtımı",
      value3Desc: "Amazon KDP, IngramSpark ve uluslararası toptancılar aracılığıyla tüm dünyada kesintisiz satış.",
      value4Title: "Kişiselleştirilmiş Yayın Rehberliği",
      value4Desc: "Her yazarımıza özel atanan kıdemli editör ve yayın koordinatörü ile birebir çalışma.",
      statsYears: "8+",
      statsYearsLabel: "Yıllık Uluslararası Deneyim",
      statsBooks: "500+",
      statsBooksLabel: "Yayınlanan Kitap",
      statsCountries: "140+",
      statsCountriesLabel: "Küresel Dağıtım Ülkesi",
    },
    contactPage: {
      title: "İletişim & Ofislerimiz",
      subtitle: "Londra ve İstanbul yayın masalarımız, edebiyat ve yayıncılık projeleriniz için sizleri ağırlamaktan mutluluk duyar.",
      sendMessage: "Bize Mesaj Gönderin",
      name: "Adınız Soyadınız",
      email: "E-posta Adresiniz",
      subject: "Konu",
      message: "Mesajınız",
      sendBtn: "Mesajı Gönder",
      sendSuccess: "Mesajınız başarıyla iletildi. Yayın ekibimiz 24 saat içinde dönüş yapacaktır.",
      londonAddress: "28 Berkeley Square, Mayfair, London W1J 6EN, Birleşik Krallık",
      londonPhone: "+44 (0)20 7946 0912",
      istanbulAddress: "Abdi İpekçi Caddesi No:42, Nişantaşı, Şişli, İstanbul, Türkiye",
      istanbulPhone: "+90 (212) 345 67 89",
      editorialEmail: "editorial@pennabooks.com",
      officeHours: "Pazartesi - Cuma: 09:00 - 18:00 (GMT / TRT)",
      socialConnect: "Sosyal Medyada PENNA",
    },
    footer: {
      description: "PENNA BOOKS; Londra Mayfair ve İstanbul Nişantaşı merkezli uluslararası prestij yayınevi ve bağımsız seçkin kitap kulübüdür. Zamansız edebiyata adanmıştır.",
      londonOfficeTitle: "Londra Genel Merkez",
      londonOfficeAddress: "28 Berkeley Square, Mayfair, London W1J 6EN, UK",
      istanbulOfficeTitle: "İstanbul Ofisi",
      istanbulOfficeAddress: "Abdi İpekçi Cad. No:42, Nişantaşı, İstanbul, TR",
      quickLinks: "Hızlı Bağlantılar",
      publishingLinks: "Yayın Hizmetleri",
      legalLinks: "Yasal & Etik",
      privacyPolicy: "Gizlilik Politikası",
      termsOfService: "Kullanım Şartları",
      royaltyPolicy: "Telif ve Haklar Beyanı",
      copyright: "© 2026 PENNA BOOKS Ltd. Tüm hakları saklıdır. Londra & İstanbul tescilli markasıdır.",
      newsletterTitle: "Penna Edebiyat Gazetesi",
      newsletterDesc: "Yeni çıkan başyapıtlar, yazar söyleşileri ve edebi etkinlik davetiyeleri için bültenimize kaydolun.",
      newsletterPlaceholder: "E-posta adresinizi giriniz...",
      newsletterBtn: "Kayıt Ol",
      newsletterSuccess: "Penna Gazetesi'ne hoş geldiniz! İlk sayınız e-posta kutunuzda.",
      accreditations: "İngiltere Yayıncılar Birliği (PA) & Türkiye Yayıncılar Birliği Akredite",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Publishing Services",
      allServices: "All Services",
      bookstore: "Bookstore & Catalog",
      authors: "Our Authors",
      submitManuscript: "Submit Manuscript",
      bookConsultation: "Free Consultation",
      costCalculator: "Cost Calculator",
      about: "About Us",
      contact: "Contact",
      publishingProcess: "7-Step Pathway",
      catalog: "Catalog",
    },
    topbar: {
      londonOffice: "London (Mayfair) & Istanbul (Nişantaşı)",
      istanbulOffice: "Nişantaşı, Istanbul",
      phone: "+44 (0)20 7946 0912 / +90 212 345 67 89",
      email: "editorial@pennabooks.com",
      freeShippingNotice: "FREE worldwide shipping on all orders over £50 / ₺1,500!",
      currency: "Currency",
      language: "Language",
      trackOrder: "Track Order",
      support: "Author Desk",
    },
    hero: {
      badge: "LONDON & ISTANBUL PRESTIGE PUBLISHER",
      title: "From Manuscript to",
      titleHighlight: "Global Masterpiece",
      subtitle: "PENNA BOOKS unites world-class editorial distinction, Mayfair bookcraft, global Amazon distribution, and an exquisite literary collection for visionary authors and discerning readers.",
      ctaPublish: "Publish Your Book",
      ctaStore: "Explore Bookstore",
      ctaConsultation: "Free Publishing Consultation",
      viewPackages: "Publishing Packages",
      stats: {
        booksPublished: "500+",
        booksPublishedLabel: "Prestige Titles Published",
        authorRoyalty: "100%",
        authorRoyaltyLabel: "Author Royalties & Rights Retained",
        globalReach: "140+",
        globalReachLabel: "Countries Distributed Globally",
        satisfaction: "4.9 / 5",
        satisfactionLabel: "Author & Reader Satisfaction",
      },
      trustBadge1: "Official ISBN & Global Barcode",
      trustBadge2: "Amazon, Barnes & Noble & Waterstones",
      trustBadge3: "Registered at British Library & National Archives",
    },
    servicesSection: {
      badge: "AUTHOR SERVICES",
      title: "International Standard",
      titleHighlight: "Publishing Solutions",
      subtitle: "From your initial raw draft to global bookstore shelves, our Mayfair and Istanbul editorial desks deliver uncompromising excellence.",
      viewAllServices: "View All Publishing Services",
      getQuote: "Request Custom Proposal",
      learnMore: "Learn More",
      packagesFrom: "Packages from:",
      guaranteeTitle: "100% Author Ownership & Rights Guarantee",
      guaranteeSubtitle: "All intellectual property, translation, and adaptation rights remain exclusively yours forever.",
      serviceItem1: "Comprehensive Book Publishing & Global Distribution",
      serviceItem2: "Amazon KDP & Kindle Global Launch",
      serviceItem3: "Professional Developmental Editing & Proofreading",
      serviceItem4: "Bespoke Cover Design & Interior Typesetting",
      serviceItem5: "Children's Book Production & Master Illustration",
      serviceItem6: "Ghostwriting & Executive Memoir Services",
    },
    processSection: {
      badge: "7-STEP PUBLISHING METHODOLOGY",
      title: "From Concept to Bookshelf",
      titleHighlight: "A Seamless Literary Journey",
      subtitle: "A transparent, structured, and collaborative publishing experience ensuring your manuscript attains world-class stature.",
      step: "Step",
      stepDuration: "Est. Duration:",
      exploreStepDetails: "Explore Step Details",
      ctaConsultation: "Evaluate Your Manuscript",
      ctaConsultationSubtitle: "Our editorial directors will formulate the ideal publishing strategy for your work free of charge.",
    },
    storeSection: {
      badge: "CURATED BOOKSTORE",
      title: "Penna Literary &",
      titleHighlight: "Art Collection",
      subtitle: "Discover award-winning novels, profound philosophical treatises, timeless verse, and enchanting children's collector editions.",
      allGenres: "All Titles",
      fiction: "Fiction & Novels",
      nonFiction: "Non-Fiction & Essays",
      philosophy: "Philosophy & Thought",
      history: "History & Heritage",
      poetry: "Poetry & Anthology",
      children: "Children's Literature",
      art: "Art & Architecture",
      searchPlaceholder: "Search by title, author, or ISBN...",
      sortBy: "Sort By:",
      sortFeatured: "Featured",
      sortNewest: "Newest Arrivals",
      sortPriceLow: "Price: Low to High",
      sortPriceHigh: "Price: High to Low",
      sortRating: "Highest Rated",
      noBooksFound: "No books found matching your criteria.",
      clearFilters: "Reset Filters",
      viewDetails: "View Details",
      quickView: "Quick View",
      addToCart: "Add to Cart",
      addedToCart: "Added to Bag",
      bestseller: "Bestseller",
      newRelease: "New Release",
      outOfStock: "Out of Stock",
      inStock: "In Stock",
      formatHardcover: "Hardcover (Cloth/Jacket)",
      formatPaperback: "Paperback (Softcover)",
      formatEbook: "eBook & Kindle Edition",
      pagesLabel: "Pages",
      ratingLabel: "Rating",
      viewFullCatalog: "View Full Catalog",
    },
    calculatorSection: {
      badge: "INSTANT INVESTMENT ESTIMATOR",
      title: "Calculate Your",
      titleHighlight: "Publishing Investment",
      subtitle: "Interactive transparent estimator tailored to your page count, binding choice, and bespoke editorial requirements.",
      pageCountLabel: "Estimated Page Count",
      wordCountEquivalent: "Approx. Words:",
      pages: "pages",
      words: "words",
      genreLabel: "Book Genre / Category",
      formatLabel: "Binding & Format Selection",
      formatPaperback: "Paperback (Softcover)",
      formatHardcover: "Luxury Hardcover (Cloth/Foil Casebound)",
      formatEbook: "eBook & Kindle Edition (ePUB)",
      addOnsLabel: "Optional Prestige Add-ons",
      addonCoverArt: "Bespoke Illustrated & Gold Foil Cover Art",
      addonCoverArtDesc: "Custom hand-drawn art, luxury typography, and gold foil stamping prep",
      addonEditing: "Comprehensive Developmental & Line Editing",
      addonEditingDesc: "Two rigorous rounds of editorial refinement by Oxford/London editors",
      addonAmazonSEO: "Amazon Bestseller SEO & Global Ad Campaign",
      addonAmazonSEODesc: "A+ Content design, backend keyword optimization, and targeted launch ads",
      addonAudiobook: "Audiobook Production (Audible & Spotify)",
      addonAudiobookDesc: "Professional voice actor narration, studio mastering, and global distribution",
      estimatedTotal: "Estimated Publishing Investment:",
      estimatedNotice: "*Final official quotation will be confirmed following manuscript review and technical specifications.",
      requestCustomQuote: "Request Formal Proposal for This Setup",
      summaryPackage: "Selected Configuration",
      summaryBreakdown: "Cost Breakdown",
      baseProduction: "Core Production & Global ISBN/Registry",
      selectedAddons: "Selected Premium Add-ons",
    },
    testimonialsSection: {
      badge: "AUTHOR & READER EXPERIENCES",
      title: "In the Words of Our",
      titleHighlight: "Authors & Readers",
      subtitle: "Direct testimonials from distinguished writers and bibliophiles who entrusted their literary ambitions to PENNA BOOKS.",
      verifiedAuthor: "Verified PENNA Author",
      verifiedReader: "Verified Reader",
      ratingStar: "Star",
    },
    ctaSection: {
      title: "Ready to Introduce Your Work to the",
      titleHighlight: "World Literary Stage?",
      subtitle: "Schedule a complimentary 30-minute strategic consultation with our London and Istanbul publishing directors today.",
      bookConsultationBtn: "Book Free Consultation",
      submitManuscriptBtn: "Submit Manuscript Directly",
      callUsDirectly: "Direct Inquiries:",
      responseGuarantee: "All submitted manuscripts receive a dedicated evaluation response within 3 business days.",
    },
    cart: {
      title: "Your Literary Bag",
      emptyTitle: "Your bag is currently empty",
      emptySubtitle: "Explore our curated catalog to discover timeless volumes for your library.",
      continueShopping: "Continue Browsing",
      freeShippingEarned: "Congratulations! You have unlocked FREE worldwide shipping.",
      freeShippingRemaining: "Add {amount} more for FREE shipping!",
      subtotal: "Subtotal",
      shipping: "Shipping",
      shippingFree: "FREE",
      total: "Total",
      checkout: "Proceed to Secure Checkout",
      securePayment: "Guaranteed Safe & 256-Bit SSL Encrypted",
      quantity: "Qty",
      remove: "Remove",
      clearCart: "Clear Bag",
      orderNotes: "Add Gift or Delivery Note",
      itemsCount: "items",
      singleItem: "item",
      multipleItems: "items",
    },
    quickViewModal: {
      synopsisTab: "Synopsis",
      detailsTab: "Specifications",
      isbn: "ISBN:",
      pages: "Page Count:",
      publisher: "Publisher:",
      pennaPublisherName: "PENNA BOOKS (London - Istanbul)",
      publishDate: "Publication Date:",
      language: "Language:",
      format: "Binding:",
      dimensions: "Dimensions:",
      readExcerpt: "Read Sample Excerpt",
      close: "Close",
      quantity: "Quantity:",
      selectFormat: "Select Format:",
      author: "Author:",
    },
    manuscriptPage: {
      title: "Manuscript Submission",
      subtitle: "Submit your manuscript to the PENNA BOOKS Editorial Committee for comprehensive evaluation.",
      step1: "1. Author Details",
      step2: "2. Book Information",
      step3: "3. Service Scope",
      step4: "4. Upload & Review",
      fullName: "Full Legal Name",
      email: "Email Address",
      phone: "Phone Number",
      cityCountry: "City & Country of Residence",
      bio: "Author Biography (Previous publications, literary background)",
      bookTitle: "Working Book Title",
      genre: "Literary Genre / Category",
      wordCount: "Approximate Word Count",
      targetAudience: "Target Readership",
      synopsis: "Book Synopsis (Theme, Plot & Key Concepts)",
      servicesNeeded: "Requested Services",
      targetPublishDate: "Target Publication Date",
      fileUploadLabel: "Upload Manuscript (.docx, .pdf or .doc - Max 25MB)",
      fileUploadHint: "Your manuscript is protected under our strict non-disclosure agreement (NDA).",
      notes: "Additional Editorial Notes or Specific Requests",
      termsAgreement: "I agree to the privacy policy and confirm that this work is original.",
      submitBtn: "Submit Manuscript for Editorial Review",
      nextBtn: "Proceed to Next Step",
      prevBtn: "Previous Step",
      successTitle: "Manuscript Successfully Received!",
      successDesc: "Our editorial board has received your manuscript. You will receive a detailed evaluation report within 3 business days.",
      returnHome: "Return to Homepage",
      publishingRightsNote: "Note: Submission does not transfer copyright; you retain 100% ownership of your work.",
    },
    consultationPage: {
      title: "Complimentary Publishing Consultation",
      subtitle: "Engage directly with our London and Istanbul publishing directors to discuss your book roadmap.",
      selectOffice: "Meeting Preference",
      londonHQ: "London Mayfair Office (In-Person)",
      istanbulHQ: "Istanbul Nişantaşı Office (In-Person)",
      virtualMeeting: "Online Video Meeting (Zoom / Google Meet)",
      selectDate: "Select Date",
      selectTime: "Select Time Slot",
      topic: "Primary Discussion Topic",
      topicGeneral: "Comprehensive Publishing & Package Overview",
      topicAmazon: "Amazon KDP & Worldwide Distribution",
      topicEditing: "Developmental Editing & Appraisal",
      topicDesign: "Cover Art, Layout & Foil Binding Options",
      topicGhostwriting: "Ghostwriting & Executive Memoir Project",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      manuscriptStatus: "Current Manuscript Status",
      statusConcept: "Concept / Outline Phase",
      statusDraft: "Completed First Draft",
      statusFinished: "Polished Manuscript Ready for Production",
      statusPublishedBefore: "Previously Published / Second Edition",
      bookNow: "Confirm Appointment",
      confirmationTitle: "Consultation Booked Successfully!",
      confirmationDesc: "A calendar invitation and conference link have been sent to your email address. We look forward to speaking with you!",
      whatToExpectTitle: "What We Cover in Your 30-Minute Session",
      whatToExpect1: "Literary and commercial market appraisal of your concept",
      whatToExpect2: "Tailored Amazon, retail, and international distribution strategy",
      whatToExpect3: "Clear production timeline and transparent cost structure",
    },
    aboutPage: {
      title: "From Mayfair to Nişantaşı",
      titleHighlight: "A Prestige Publishing Heritage",
      subtitle: "PENNA BOOKS marries the storied rigor of British publishing with the cultural richness of the Mediterranean.",
      heritageTitle: "Our Publishing Philosophy",
      heritageDesc1: "Founded in 2018 in Mayfair, London, PENNA BOOKS was born from a conviction that books are timeless cultural artifacts deserving mastercraft and global reach.",
      heritageDesc2: "With our dual headquarters in London and Istanbul, we bridge East and West, delivering peerless English and Turkish editions to international bookstores and libraries.",
      missionTitle: "Our Mission",
      missionDesc: "To empower authors with 100% intellectual property ownership, uncompromising editorial care, and commanding presence across Amazon, Barnes & Noble, Waterstones, and beyond.",
      valuesTitle: "Our Guiding Principles",
      value1Title: "100% Author Rights & Royalties",
      value1Desc: "Authors retain full worldwide copyright, adaptation rights, and maximum royalty earnings.",
      value2Title: "London Bookcraft & Typography",
      value2Desc: "Acid-free archival paper, bespoke foil bindings, and golden-ratio typography.",
      value3Title: "140+ Country Global Reach",
      value3Desc: "Global availability across Amazon KDP, IngramSpark, and thousands of international booksellers.",
      value4Title: "Dedicated Publishing Guidance",
      value4Desc: "Direct one-on-one collaboration with senior editors and project directors throughout.",
      statsYears: "8+",
      statsYearsLabel: "Years of International Craft",
      statsBooks: "500+",
      statsBooksLabel: "Titles in Global Circulation",
      statsCountries: "140+",
      statsCountriesLabel: "Distribution Territories",
    },
    contactPage: {
      title: "Contact & Office Locations",
      subtitle: "Our editorial desks in London and Istanbul welcome your literary inquiries and publishing aspirations.",
      sendMessage: "Send Us an Inquiry",
      name: "Your Name",
      email: "Email Address",
      subject: "Subject",
      message: "Your Message",
      sendBtn: "Send Message",
      sendSuccess: "Thank you. Your message has been received. Our editorial team will reply within 24 hours.",
      londonAddress: "28 Berkeley Square, Mayfair, London W1J 6EN, United Kingdom",
      londonPhone: "+44 (0)20 7946 0912",
      istanbulAddress: "Abdi İpekçi Caddesi No:42, Nişantaşı, Şişli, Istanbul, Turkey",
      istanbulPhone: "+90 (212) 345 67 89",
      editorialEmail: "editorial@pennabooks.com",
      officeHours: "Monday - Friday: 09:00 - 18:00 (GMT / TRT)",
      socialConnect: "Connect on Social Media",
    },
    footer: {
      description: "PENNA BOOKS is an international prestige publishing house and curated book salon based in Mayfair, London and Nişantaşı, Istanbul. Dedicated to timeless literary excellence.",
      londonOfficeTitle: "London Headquarters",
      londonOfficeAddress: "28 Berkeley Square, Mayfair, London W1J 6EN, UK",
      istanbulOfficeTitle: "Istanbul Office",
      istanbulOfficeAddress: "Abdi İpekçi Cad. No:42, Nişantaşı, Istanbul, TR",
      quickLinks: "Quick Navigation",
      publishingLinks: "Publishing Services",
      legalLinks: "Legal & Ethics",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      royaltyPolicy: "Royalty & Rights Statement",
      copyright: "© 2026 PENNA BOOKS Ltd. All rights reserved. Registered trademark in the UK & Turkey.",
      newsletterTitle: "The Penna Literary Gazette",
      newsletterDesc: "Subscribe to receive invitations to private book debuts, author essays, and literary salon updates.",
      newsletterPlaceholder: "Enter your email address...",
      newsletterBtn: "Subscribe",
      newsletterSuccess: "Welcome to the Penna Gazette! Please check your inbox for confirmation.",
      accreditations: "Publishers Association UK & Turkish Publishers Association Accredited",
    },
  },
};
