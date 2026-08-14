export interface Review {
  id: string;
  authorName: string;
  authorTitle: {
    tr: string;
    en: string;
  };
  avatar?: string;
  rating: number; // 1 to 5
  date: string;
  serviceUsed: {
    tr: string;
    en: string;
  };
  bookTitle?: string;
  content: {
    tr: string;
    en: string;
  };
  verified: boolean;
  type: 'author' | 'reader';
}

export const reviews: Review[] = [
  {
    id: 'rev-001',
    authorName: 'Prof. Dr. İlhan Taner',
    authorTitle: {
      tr: "Yazar, 'Zamanın Kırılma Noktaları'",
      en: "Author of 'Points of Temporal Fracture'",
    },
    avatar: '/images/authors/author-review-1.svg',
    rating: 5,
    date: '2026-01-18',
    serviceUsed: {
      tr: 'Kitap Yayıncılığı & Küresel Dağıtım',
      en: 'Book Publishing & Global Distribution',
    },
    bookTitle: 'Zamanın Kırılma Noktaları',
    content: {
      tr: 'PENNA BOOKS ile çalışmak yayıncılık algımı tamamen değiştirdi. Dosyamın değerlendirilmesinden Amazon ABD ve İngiltere raflarına girmesine kadar geçen süreçte gösterilen özen olağanüstüydü. Teliflerimin ve haklarımın %100 bende kalması ise paha biçilemez.',
      en: 'Publishing with PENNA BOOKS redefined my expectations of literary partnerships. From meticulous editorial feedback to placement on Amazon US & UK, every step was seamless. Retaining 100% of my royalties and copyright gave me true peace of mind.',
    },
    verified: true,
    type: 'author',
  },
  {
    id: 'rev-002',
    authorName: 'Lady Catherine Howard',
    authorTitle: {
      tr: "Koleksiyoner & Edebiyat Eleştirmeni, Londra",
      en: 'Collector & Literary Critic, London',
    },
    avatar: '/images/authors/author-review-2.svg',
    rating: 5,
    date: '2026-02-04',
    serviceUsed: {
      tr: 'Kitaplık Koleksiyonu',
      en: 'Bookstore Collection',
    },
    bookTitle: 'The Bosphorus Chronicles',
    content: {
      tr: "'Boğaziçi Günlükleri' ciltli özel baskısını sipariş ettim. Kumaş cildin dokusu, altın varak detaylar ve 120 gsm asitsiz kâğıt kalitesi hayranlık uyandırıcı. Londra’da sahaf kalitesinde çağdaş bir eser bulmak çok nadir bir keyif.",
      en: "The hardcover edition of 'The Bosphorus Chronicles' is a masterpiece of bookcraft. The tactile cloth casing, foil accents, and archival paper rival private press folios. A triumph of modern luxury publishing.",
    },
    verified: true,
    type: 'reader',
  },
  {
    id: 'rev-003',
    authorName: 'Mert Aksoy',
    authorTitle: {
      tr: "Girişimci & Yazar, 'Yapay Zekâ ve Strateji'",
      en: "Author of 'AI & Modern Corporate Strategy'",
    },
    avatar: '/images/authors/author-review-3.svg',
    rating: 5,
    date: '2025-12-10',
    serviceUsed: {
      tr: 'Amazon KDP & Bestseller Lansmanı',
      en: 'Amazon KDP & Bestseller Launch',
    },
    bookTitle: 'Yapay Zekâ ve Strateji',
    content: {
      tr: 'Amazon KDP lansman paketleri sayesinde kitabım ilk haftasında kendi kategorisinde Amazon UK ve TR’de 1 numaraya yükseldi. A+ görsel modülleri ve anahtar kelime SEO çalışması gerçekten sonuç verdi.',
      en: 'Thanks to PENNA’s Amazon KDP launch strategy, my title hit #1 Bestseller in its category across Amazon UK within the first 6 days. The A+ visual storytelling modules directly converted readers.',
    },
    verified: true,
    type: 'author',
  },
  {
    id: 'rev-004',
    authorName: 'Seda Gürkan',
    authorTitle: {
      tr: "Çocuk Gelişimi Uzmanı & Yazar",
      en: "Child Development Specialist & Author",
    },
    avatar: '/images/authors/author-review-4.svg',
    rating: 5,
    date: '2026-01-28',
    serviceUsed: {
      tr: 'Çocuk Kitabı Prodüksiyonu & İllüstrasyon',
      en: "Children's Book Production & Illustration",
    },
    bookTitle: 'Ay Dede’ye Mektuplar',
    content: {
      tr: 'Çizimlerin her bir fırça darbesi metnimin ruhunu yansıttı. Suluboya renklerin baskıda canlı çıkması ve dikişli ciltleme kalitesi ebeveynlerden tam not aldı. PENNA KIDS ekibine sonsuz teşekkürler.',
      en: 'The watercolor spreads captured every subtle nuance of my story. The print color reproduction and sturdy hardback casing received unanimous praise from young readers and parents alike.',
    },
    verified: true,
    type: 'author',
  },
  {
    id: 'rev-005',
    authorName: 'Jonathan Davies, QC',
    authorTitle: {
      tr: "Emekli Hukukçu & Hatırat Yazarı",
      en: 'Barrister & Memoirist, London',
    },
    avatar: '/images/authors/author-review-5.svg',
    rating: 5,
    date: '2025-11-22',
    serviceUsed: {
      tr: 'Gölge Yazarlık & Anı Prodüksiyonu',
      en: 'Ghostwriting & Executive Memoir',
    },
    bookTitle: 'In Chambers & Courtrooms: Fifty Years at the Bar',
    content: {
      tr: 'Elli yıllık kariyerimi bir anı kitabına dönüştürmek istiyordum ama nereden başlayacağımı bilmiyordum. PENNA’nın gölge yazarı sesimi ve üslubumu mükemmel yakaladı. Aileme bırakabileceğim en asil miras oldu.',
      en: 'Capturing a 50-year legal career into a coherent volume seemed daunting. PENNA’s senior ghostwriter calibrated to my exact speaking cadence and historical memory. It is a treasured family legacy.',
    },
    verified: true,
    type: 'author',
  },
  {
    id: 'rev-006',
    authorName: 'Dr. Berna Yılmaz',
    authorTitle: {
      tr: 'Öğretim Üyesi & Kitapsever, İstanbul',
      en: 'Academic & Bibliophile, Istanbul',
    },
    avatar: '/images/authors/author-review-6.svg',
    rating: 5,
    date: '2026-02-10',
    serviceUsed: {
      tr: 'Kitaplık Koleksiyonu',
      en: 'Bookstore Collection',
    },
    bookTitle: 'Sessizliğin Mimarisi',
    content: {
      tr: "PENNA'dan aldığım üçüncü kitap. Paketlemedeki siyah-altın mühürlü kutudan kargo hızına kadar her şey birinci sınıf. Kitapların mizanpajındaki tipografik ferahlık okuma deneyimini bambaşka bir boyuta taşıyor.",
      en: "My third purchase from PENNA BOOKS. The gold-crested packaging, rapid dispatch, and golden-ratio typography elevate the entire reading ritual to pure luxury.",
    },
    verified: true,
    type: 'reader',
  },
  {
    id: 'rev-007',
    authorName: 'Cemil Karadağ',
    authorTitle: {
      tr: "Roman Yazarı, 'Karanlık Liman'",
      en: "Novelist, 'The Dark Harbor'",
    },
    avatar: '/images/authors/author-review-7.svg',
    rating: 5,
    date: '2025-10-05',
    serviceUsed: {
      tr: 'Profesyonel Editörlük & Redaksiyon',
      en: 'Professional Editing & Proofreading',
    },
    bookTitle: 'Karanlık Liman',
    content: {
      tr: 'Editörümün hazırladığı 12 sayfalık gelişimsel rapor, romanımın kurgusal boşluklarını görmemi sağladı. Dilimi hiç değiştirmeden metnin gücünü ikiye katladılar. Gerçek bir edebi usta işçiliği.',
      en: 'The 12-page editorial memorandum pinpointed pacing inconsistencies without compromising my voice. The prose became significantly sharper and more gripping.',
    },
    verified: true,
    type: 'author',
  },
  {
    id: 'rev-008',
    authorName: 'Elena Vanechka',
    authorTitle: {
      tr: 'Sanat Tarihçisi, Viyana',
      en: 'Art Historian, Vienna',
    },
    avatar: '/images/authors/author-review-8.svg',
    rating: 5,
    date: '2026-01-12',
    serviceUsed: {
      tr: 'Kitaplık Koleksiyonu',
      en: 'Bookstore Collection',
    },
    bookTitle: 'Anatomy of Modern Aesthetics',
    content: {
      tr: "'Modern Estetiğin Anatomisi' monografisini kütüphaneme ekledim. Kumaş sırt, tipografik grid ve renk ayrımı Avrupa’nın en seçkin sanat müzayede katalogları ayarında.",
      en: "The monograph 'Anatomy of Modern Aesthetics' is sublime. The cloth spine, typographic grid, and image reproduction match the standards of Europe’s finest art auction catalogs.",
    },
    verified: true,
    type: 'reader',
  },
];

export const authorTestimonials = reviews.filter((r) => r.type === 'author');
export const readerReviews = reviews.filter((r) => r.type === 'reader');

export function getReviewsByService(serviceNameKeyword: string): Review[] {
  return reviews.filter(
    (r) =>
      r.serviceUsed.en.toLowerCase().includes(serviceNameKeyword.toLowerCase()) ||
      r.serviceUsed.tr.toLowerCase().includes(serviceNameKeyword.toLowerCase())
  );
}
