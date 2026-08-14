export interface ServiceFeature {
  title: {
    tr: string;
    en: string;
  };
  description: {
    tr: string;
    en: string;
  };
}

export interface ServicePackage {
  id: string;
  name: {
    tr: string;
    en: string;
  };
  priceGBP: number;
  priceTRY: number;
  popular?: boolean;
  features: {
    tr: string[];
    en: string[];
  };
}

export interface PublishingService {
  id: string;
  slug: string;
  icon: string; // Lucide icon name: 'BookOpen', 'Globe', 'Feather', 'Sparkles', 'Palette', 'FileText', 'Crown'
  title: {
    tr: string;
    en: string;
  };
  shortDescription: {
    tr: string;
    en: string;
  };
  fullDescription: {
    tr: string;
    en: string;
  };
  startingPriceGBP: number;
  startingPriceTRY: number;
  highlights: {
    tr: string[];
    en: string[];
  };
  features: ServiceFeature[];
  packages: ServicePackage[];
  deliverables: {
    tr: string[];
    en: string[];
  };
  timeline: {
    tr: string;
    en: string;
  };
}

export interface PublishingStep {
  stepNumber: number;
  slug: string;
  icon: string;
  title: {
    tr: string;
    en: string;
  };
  subtitle: {
    tr: string;
    en: string;
  };
  description: {
    tr: string;
    en: string;
  };
  deliverables: {
    tr: string[];
    en: string[];
  };
  duration: {
    tr: string;
    en: string;
  };
}

export interface CalculatorConfig {
  basePriceGBP: number;
  basePriceTRY: number;
  pageMultiplierGBP: number;
  pageMultiplierTRY: number;
  genreMultipliers: Record<string, number>;
  formatPricing: {
    paperback: { gbp: number; try: number };
    hardcover: { gbp: number; try: number };
    ebook: { gbp: number; try: number };
  };
  addonPricing: {
    coverArt: { gbp: number; try: number };
    editing: { gbp: number; try: number };
    amazonSEO: { gbp: number; try: number };
    audiobook: { gbp: number; try: number };
  };
}

export const publishingServices: PublishingService[] = [
  {
    id: 'srv-001',
    slug: 'book-publishing',
    icon: 'BookOpen',
    title: {
      tr: 'Kitap Yayıncılığı ve Küresel Dağıtım',
      en: 'Book Publishing & Global Distribution',
    },
    shortDescription: {
      tr: 'Taslaktan matbaaya, uluslararası ISBN tescilinden 140+ ülkede dağıtıma kadar eksiksiz A-Z prestij yayıncılık.',
      en: 'Comprehensive A-to-Z prestige publishing: editorial refinement, ISBN registry, luxury printing, and distribution across 140+ countries.',
    },
    fullDescription: {
      tr: 'PENNA BOOKS, eserinizi Mayfair edebi standartlarında şekillendirir. Londra ve Türkiye resmi ISBN kayıtları, profesyonel mizanpaj, lüks cilt seçenekleri ve Amazon, Barnes & Noble, Waterstones ile küresel kitapçı ağlarında doğrudan dağıtım sağlar.',
      en: 'PENNA BOOKS elevates your manuscript to Mayfair literary standards. We manage dual UK/TR legal registrations, bespoke typesetting, luxury binding, and global retail distribution via Amazon, Barnes & Noble, Waterstones, and IngramSpark.',
    },
    startingPriceGBP: 1250,
    startingPriceTRY: 42000,
    highlights: {
      tr: [
        'Resmi İngiltere (Nielsen) & Türkiye ISBN ve Barkod Tescili',
        'İngiliz Kütüphanesi (British Library) & Milli Kütüphane Yasal Depozito',
        '140+ Ülkede Amazon, Waterstones ve Barnes & Noble Satışı',
        '%100 Yazar Telif Mülkiyeti & Satış Gelirleri',
      ],
      en: [
        'Official UK (Nielsen) & TR ISBN and Global Barcode Registry',
        'Legal Deposit at The British Library & National Archives',
        'Distribution via Amazon, Waterstones, Barnes & Noble & 40k+ stores',
        '100% Author Royalty & Intellectual Property Ownership',
      ],
    },
    features: [
      {
        title: {
          tr: 'Uluslararası Tescil & Hukuki Koruma',
          en: 'International Registration & Legal Deposit',
        },
        description: {
          tr: 'Kitabınız uluslararası telif ve ISBN kataloglarına tescil edilerek tüm dünyada resmi statü kazanır.',
          en: 'Your title is officially cataloged with international ISBN databases and deposited in national archives.',
        },
      },
      {
        title: {
          tr: 'Çok Kanallı Küresel Dağıtım',
          en: 'Omnichannel Worldwide Distribution',
        },
        description: {
          tr: 'Amazon Print-on-Demand ve IngramSpark entegrasyonuyla dünya çapında sipariş anında baskı ve teslimat.',
          en: 'Print-on-Demand integration with Amazon and IngramSpark ensures continuous global retail fulfillment.',
        },
      },
      {
        title: {
          tr: 'Özel Yazar Paneli & Telif Raporlaması',
          en: 'Dedicated Author Portal & Royalty Tracking',
        },
        description: {
          tr: 'Satış adetlerinizi ve telif hak edişlerinizi şeffaf bir biçimde takip edebileceğiniz yazar paneli.',
          en: 'Real-time sales visibility, quarterly royalty disbursements, and inventory tracking.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-pub-classic',
        name: {
          tr: 'Klasik Yazar Paketi',
          en: 'Classic Author Package',
        },
        priceGBP: 1250,
        priceTRY: 42000,
        popular: false,
        features: {
          tr: [
            'ISBN, Barkod ve Küresel Kayıtlar',
            'Standart Kapak ve İç Mizanpaj',
            'Amazon & Dijital Dağıtım',
            '25 Adet Yazar Baskısı (Karton Kapak)',
            '%100 Telif Geliri',
          ],
          en: [
            'Official ISBN & Global Cataloging',
            'Standard Cover & Interior Typesetting',
            'Amazon & Digital Global Distribution',
            '25 Author Copies (Paperback)',
            '100% Royalty Ownership',
          ],
        },
      },
      {
        id: 'pkg-pub-prestige',
        name: {
          tr: 'Prestij Küresel Paket',
          en: 'Prestige Global Edition',
        },
        priceGBP: 2400,
        priceTRY: 80000,
        popular: true,
        features: {
          tr: [
            'Kapsamlı Editöryal Düzelti (2 Tur)',
            'Özel Altın Varaklı Kapak & Ciltli Baskı',
            'Amazon, Barnes & Noble, Waterstones Listeleme',
            'Amazon A+ Bestseller Pazarlama Kurulumu',
            '50 Adet Lüks Ciltli Yazar Baskısı',
            'Basın Bülteni & Edebi Lansman Kiti',
          ],
          en: [
            'Two-Pass Comprehensive Editorial Proofreading',
            'Bespoke Gold Foil Cover & Hardcover Casing',
            'Amazon, Barnes & Noble & Waterstones Listing',
            'Amazon A+ Content & Launch Campaign',
            '50 Luxury Hardcover Author Copies',
            'Press Release & Literary Launch Kit',
          ],
        },
      },
      {
        id: 'pkg-pub-royal',
        name: {
          tr: 'Kraliyet Koleksiyoneri Paketi',
          en: "Royal Collector's Edition",
        },
        priceGBP: 4200,
        priceTRY: 140000,
        popular: false,
        features: {
          tr: [
            'Master Gelişimsel Editörlük & Çift Dil Çeviri',
            'Özel Kumaş Cilt, Şömiz & Altın Kenar Boyama',
            '140+ Ülkede Premium Küresel Dağıtım',
            'Özel Londra / İstanbul Lansman Kokteyli',
            '100 Adet Numaralandırılmış Koleksiyon Baskısı',
            'Audible Sesli Kitap Prodüksiyonu',
          ],
          en: [
            'Master Developmental Editing & Dual-Language Prep',
            'Cloth-bound Hardback with Gilded Page Edges',
            'Premium Global Distribution across 140+ Nations',
            'Exclusive London/Istanbul Book Launch Reception',
            '100 Numbered Collector Copies',
            'Audible Audiobook Production Included',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Resmi Nielsen/Kültür Bakanlığı ISBN Belgeleri',
        'Baskıya Hazır Yüksek Çözünürlüklü CMYK PDF',
        'Amazon KDP & ePUB Dijital Formatlar',
        'Lüks Ciltli & Karton Kapak Yazar Nüshaları',
        'Yazar Pazarlama ve PR Kılavuzu',
      ],
      en: [
        'Official ISBN Registration Certificates',
        'Print-Ready 300 DPI CMYK PDFs with Foil Layers',
        'Amazon KDP & Validated ePUB E-Book Files',
        'Author Hardcover & Paperback Volume Delivery',
        'Author PR & Launch Strategy Dossier',
      ],
    },
    timeline: {
      tr: '4 - 8 Hafta',
      en: '4 - 8 Weeks',
    },
  },
  {
    id: 'srv-002',
    slug: 'amazon-kdp',
    icon: 'Globe',
    title: {
      tr: 'Amazon KDP ve Kindle Küresel Lansman',
      en: 'Amazon KDP & Kindle Global Launch',
    },
    shortDescription: {
      tr: 'Amazon algoritmasında çok satanlar listesine girmek için profesyonel KDP hesap yönetimi, SEO, A+ içerik ve reklam stratejisi.',
      en: 'Dominate Amazon rankings with end-to-end KDP account setup, keyword SEO, high-converting A+ Content, and targeted PPC ad campaigns.',
    },
    fullDescription: {
      tr: 'Amazon, dünyanın en büyük kitap pazarıdır. PENNA BOOKS; kitabınızın Amazon ABD, İngiltere, Almanya, Japonya ve Türkiye mağazalarında doğru kategorilerde, optimize edilmiş anahtar kelimelerle ve göz alıcı A+ banner tasarımlarıyla zirveye yerleşmesini sağlar.',
      en: 'Amazon represents over 70% of global book discovery. We configure your titles across Amazon US, UK, DE, JP, and TR marketplaces with optimized metadata, high-converting A+ imagery, and strategic Amazon Ads campaigns.',
    },
    startingPriceGBP: 650,
    startingPriceTRY: 22000,
    highlights: {
      tr: [
        'Amazon KDP & Author Central Hesap Kurulumu',
        'Hedefli Çok Satan Kategori ve Anahtar Kelime SEO',
        'Görsel A+ İçerik Banner Tasarımları',
        'Kindle Unlimited (KDP Select) Gelir Optimizasyonu',
      ],
      en: [
        'Full Amazon KDP & Author Central Store Setup',
        'Targeted Bestseller Category & Keyword Optimization',
        'Luxury A+ Content & Visual Brand Story Modules',
        'Kindle Unlimited (KDP Select) Monetization Strategy',
      ],
    },
    features: [
      {
        title: {
          tr: 'A+ İçerik ve Vitrin Tasarımı',
          en: 'Bespoke A+ Visual Modules',
        },
        description: {
          tr: 'Kitap sayfanızda dönüşüm oranını %35 artıran lüks görsel modüller ve alıntı kartları.',
          en: 'Custom visual graphics and testimonial banners that dramatically lift reader conversion on product pages.',
        },
      },
      {
        title: {
          tr: 'Amazon Reklam (PPC) Kampanyası',
          en: 'Targeted Amazon Sponsored Ads',
        },
        description: {
          tr: 'Rakip kitapların sayfalarında ve arama sonuçlarında doğrudan görünürlük sağlayan reklam yönetimi.',
          en: 'Data-driven sponsored product campaigns targeting comparable bestsellers and relevant search queries.',
        },
      },
      {
        title: {
          tr: 'Uluslararası Fiyatlandırma ve Vergi Ayarları',
          en: 'International Pricing & Tax Setup',
        },
        description: {
          tr: 'Tüm Amazon ülke mağazalarında doğru yerel para birimi fiyatlandırması ve W-8BEN vergi muafiyeti.',
          en: 'Proper currency conversion across 13 marketplaces with US W-8BEN tax treaty compliance.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-kdp-starter',
        name: {
          tr: 'KDP Başlangıç Paketi',
          en: 'KDP Starter Launch',
        },
        priceGBP: 650,
        priceTRY: 22000,
        features: {
          tr: [
            'Amazon KDP ve Author Central Kurulumu',
            'Kindle ePUB ve Print-on-Demand Baskı Entegrasyonu',
            '7 Adet Yüksek Hacimli Anahtar Kelime Optimizasyonu',
            'Temel A+ İçerik Modülü',
          ],
          en: [
            'Amazon KDP & Author Central Configuration',
            'Kindle ePUB & POD Print Integration',
            '7 High-Volume Keyword Placements',
            'Standard A+ Content Visual Module',
          ],
        },
      },
      {
        id: 'pkg-kdp-bestseller',
        name: {
          tr: 'Amazon Bestseller Pro',
          en: 'Amazon Bestseller Pro',
        },
        priceGBP: 1450,
        priceTRY: 49000,
        popular: true,
        features: {
          tr: [
            'Tüm Amazon Mağazalarında Küresel Lansman',
            'Gelişmiş A+ Brand Story ve Alıntı Modülleri',
            '10 Kategori İçi Niş Eşleştirme',
            '30 Günlük Yönetilen Amazon PPC Reklam Kampanyası',
            'Yazar İnceleme ve Tanıtım Rehberliği',
          ],
          en: [
            'Global Marketplace Launch (US, UK, EU, JP)',
            'Advanced A+ Brand Story & Quote Displays',
            '10 Niche Category Bestseller Mappings',
            '30-Day Managed Amazon PPC Ad Campaign',
            'Review Generation & Promotion Strategy',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Amazon KDP Yönetim Paneli Teslimi',
        'A+ İçerik Tasarım Dosyaları',
        'Anahtar Kelime ve Kategori Raporu',
        'PPC Reklam Performans Analizi',
      ],
      en: [
        'Verified Amazon KDP Credentials',
        'High-Resolution A+ Asset Package',
        'Keyword & Category Optimization Dossier',
        'Amazon PPC Campaign Performance Report',
      ],
    },
    timeline: {
      tr: '1 - 2 Hafta',
      en: '1 - 2 Weeks',
    },
  },
  {
    id: 'srv-003',
    slug: 'editing-proofreading',
    icon: 'Feather',
    title: {
      tr: 'Profesyonel Editörlük ve Düzelti',
      en: 'Professional Editing & Proofreading',
    },
    shortDescription: {
      tr: 'Oxford ve İstanbul edebi geleneklerinden beslenen usta editörlerimizle gelişimsel inceleme, satır satır redaksiyon ve kusursuz son okuma.',
      en: 'Elevate your manuscript with master developmental critique, line-by-line editorial polishing, and rigorous proofreading.',
    },
    fullDescription: {
      tr: 'Edebi bir eserin gücü, editörünün titizliğinde gizlidir. PENNA BOOKS editör kadrosu; metninizin anlatı ritmini, karakter arklarını, mantıksal tutarlılığını ve dil bilgisi kusursuzluğunu güvence altına alır.',
      en: 'Great books are forged through rigorous editorial collaboration. Our senior literary editors assess structural pacing, voice authenticity, narrative tension, and grammatical precision to prepare your prose for discerning international readers.',
    },
    startingPriceGBP: 450,
    startingPriceTRY: 15000,
    highlights: {
      tr: [
        'Gelişimsel Editörlük (Kurgu, Ritim ve Karakter Analizi)',
        'Satır Editörlüğü & Üslup İyileştirmesi',
        'Türk Dil Kurumu & Oxford Style Rehberi Uyumu',
        'Kapsamlı Editörlük Değerlendirme Raporu',
      ],
      en: [
        'Developmental Structural Appraisal & Narrative Pacing',
        'Line & Copyediting for Tone and Cadence',
        'Chicago / Oxford Style Manual Compliance',
        'Comprehensive Multi-Page Editorial Memorandum',
      ],
    },
    features: [
      {
        title: {
          tr: 'Çift Turlu Titiz İnceleme',
          en: 'Two-Pass Rigorous Editorial Cycle',
        },
        description: {
          tr: 'İlk turda yapısal ve edebi öneriler sunulur; yazar revizyonundan sonra nihai dil ve imla düzeltisi tamamlanır.',
          en: 'Round one focuses on structural dynamics and clarity; round two polishes grammar, syntax, and typographical precision.',
        },
      },
      {
        title: {
          tr: 'Yazarın Özgün Sesini Koruma İlkesi',
          en: 'Voice Preservation Principle',
        },
        description: {
          tr: 'Müdahaleci olmayan, yazarın üslubunu ve ruhunu parlatmayı hedefleyen saygılı editöryal yaklaşım.',
          en: 'Our editors respect and amplify the author’s unique cadence rather than imposing an artificial tone.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-edit-proof',
        name: {
          tr: 'Redaksiyon & Son Okuma',
          en: 'Proofreading & Copyediting',
        },
        priceGBP: 450,
        priceTRY: 15000,
        features: {
          tr: [
            'Dil Bilgisi, Yazım ve Noktalama Kontrolü',
            'Tipografik Tutarlılık ve Kelime Düzeltisi',
            'Hızlı 7 Günlük Teslimat',
            'İşaretli ve Temiz Metin Çıktısı',
          ],
          en: [
            'Grammar, Punctuation & Syntax Correction',
            'Typographical Consistency Verification',
            'Rapid 7-Day Turnaround',
            'Tracked Changes & Clean Formats',
          ],
        },
      },
      {
        id: 'pkg-edit-master',
        name: {
          tr: 'Master Gelişimsel Editörlük',
          en: 'Master Developmental Editing',
        },
        priceGBP: 1100,
        priceTRY: 37000,
        popular: true,
        features: {
          tr: [
            'Kurgusal Doku ve Anlatı Arkı İncelemesi',
            'Satır Satır Üslup ve Akıcılık Düzeltisi',
            '10+ Sayfalık Kapsamlı Editör Raporu',
            'Kıdemli Editör ile 60 Dakika Birebir Görüşme',
            'İkinci Tur Son Okuma Dahil',
          ],
          en: [
            'Narrative Pacing & Structural Critique',
            'Line-by-Line Tone and Cadence Refinement',
            'Comprehensive 10+ Page Editorial Memo',
            '60-Minute Direct Video Consultation with Editor',
            'Final Pass Proofreading Included',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Word Değişiklikleri İzle (Track Changes) Dosyası',
        'Kullanıma Hazır Temiz Word / PDF Metni',
        'Resmi Editöryal Değerlendirme Raporu',
      ],
      en: [
        'Tracked Changes Working Manuscript (DOCX)',
        'Clean, Polished Final Manuscript',
        'Official Senior Editorial Memorandum',
      ],
    },
    timeline: {
      tr: '2 - 4 Hafta',
      en: '2 - 4 Weeks',
    },
  },
  {
    id: 'srv-004',
    slug: 'cover-design-formatting',
    icon: 'Palette',
    title: {
      tr: 'Kapak Tasarımı ve İç Mizanpaj',
      en: 'Cover Design & Interior Typesetting',
    },
    shortDescription: {
      tr: 'Altın oran tipografi, özel altın varak detayları, asitsiz kâğıt mizanpajı ve uluslararası matbaa standartlarında kapak tasarımı.',
      en: 'Golden-ratio book design: bespoke illustrated/typographic jackets, foil stamping preparation, and InDesign interior typography.',
    },
    fullDescription: {
      tr: 'Kitap, kapağıyla açılır ve mizanpajıyla okunur. Londra sanat atölyemiz; eserinize özel hazırlanan illüstrasyonlar, varaklı kapak giydirmeleri ve uluslararası matbaalar için hatasız CMYK baskı kalıpları üretir.',
      en: 'A book is judged by its tactile beauty. Our London design salon crafts bespoke typography, foil stamping layers, and Adobe InDesign interior layouts compliant with ISO publishing standards.',
    },
    startingPriceGBP: 550,
    startingPriceTRY: 18500,
    highlights: {
      tr: [
        'Özel İllüstrasyon veya Prestij Tipografik Kapak',
        'Altın Varak (Gold Foil) ve Kabartma Lak Katmanları',
        'Adobe InDesign ile Altın Oran İç Mizanpaj',
        'Baskıya Hazır 300 DPI CMYK PDF + ePUB Formatı',
      ],
      en: [
        'Bespoke Illustrated or Luxury Typographic Cover',
        'Spot UV & Gold Foil Stamping Print Layers',
        'Adobe InDesign Golden-Ratio Grid Layout',
        'Print-Ready 300 DPI PDF & Reflowable ePUB',
      ],
    },
    features: [
      {
        title: {
          tr: 'Özel Kapak Konsept Çizimleri',
          en: 'Bespoke Concept Directions',
        },
        description: {
          tr: 'Yazarımıza 3 farklı sanatsal yön sunulur ve seçilen konsept sınırsız revizyonla mükemmelleştirilir.',
          en: 'We present 3 distinct artistic cover concepts and refine your chosen direction to absolute perfection.',
        },
      },
      {
        title: {
          tr: 'Kusursuz Tipografi ve Sayfa Düzeni',
          en: 'Meticulous Interior Typography',
        },
        description: {
          tr: 'Yetim/dul satır temizliği, zarif bölüm başlıkları, dipnot düzeni ve asitsiz kâğıt kalibrasyonu.',
          en: 'Orphan/widow elimination, elegant chapter flourishes, running headers, and margin calibration.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-dsg-essential',
        name: {
          tr: 'Temel Mizanpaj & Kapak',
          en: 'Essential Formatting & Cover',
        },
        priceGBP: 550,
        priceTRY: 18500,
        features: {
          tr: [
            'Standart Karton Kapak Tasarımı (Ön, Sırt, Arka)',
            'Adobe InDesign İç Mizanpaj (250 Sayfaya Kadar)',
            'Baskıya Hazır PDF ve ePUB Formatı',
            '2 Revizyon Hakkı',
          ],
          en: [
            'Standard Paperback Cover (Front, Spine, Back)',
            'InDesign Interior Typesetting (Up to 250 pages)',
            'Print-Ready PDF & Validated ePUB',
            '2 Rounds of Revisions',
          ],
        },
      },
      {
        id: 'pkg-dsg-luxury',
        name: {
          tr: 'Lüks Varaklı & Ciltli Koleksiyon',
          en: 'Luxury Foil & Hardcover Suite',
        },
        priceGBP: 1200,
        priceTRY: 40000,
        popular: true,
        features: {
          tr: [
            'Özel İllüstrasyonlu Lüks Şömiz & Sert Kapak Cilt',
            'Altın Varak ve Kabartma Lak Baskı Katmanları',
            'Kişiselleştirilmiş Bölüm İçi Vinyetler & Başlıklar',
            'Sınırsız Revizyon Güvencesi',
            '3D Gerçekçi Tanıtım Mockup Seti',
          ],
          en: [
            'Bespoke Illustrated Dust Jacket & Hardcover Casing',
            'Gold Foil Stamping & Spot UV Vector Layers',
            'Custom Chapter Header Vignettes & Drop Caps',
            'Unlimited Revisions Until Approval',
            'Full 3D Photorealistic Promo Mockup Suite',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Yüksek Çözünürlüklü CMYK Kapak Baskı Dosyası (Sırt Payı Hesaplanmış)',
        'Matbaa Onaylı İç Mizanpaj PDF',
        'Dijital ePUB / Kindle Formatı',
        'Yüksek Çözünürlüklü 3D Kitap Sunum Görselleri',
      ],
      en: [
        'High-Res CMYK Cover Wrap with Exact Spine Calculation',
        'Press-Ready Interior Typography PDF',
        'Reflowable ePUB & Amazon KDP E-Book File',
        'High-Resolution 3D Marketing Mockup Assets',
      ],
    },
    timeline: {
      tr: '1 - 3 Hafta',
      en: '1 - 3 Weeks',
    },
  },
  {
    id: 'srv-005',
    slug: 'childrens-books',
    icon: 'Sparkles',
    title: {
      tr: 'Çocuk Kitabı Prodüksiyonu ve İllüstrasyon',
      en: "Children's Book Production & Illustration",
    },
    shortDescription: {
      tr: 'Usta çizerlerimizin elinden çıkan suluboya ve dijital illüstrasyonlar, pedagojik sayfa düzeni ve lüks sert kapak çocuk kitapları.',
      en: "Bring young imaginations alive with hand-painted watercolor illustrations, child-friendly typography, and durable hardcover picture books.",
    },
    fullDescription: {
      tr: 'Çocuk edebiyatı, görsellik ile masumiyetin en zarif buluşmasıdır. PENNA KIDS bünyesinde; ödüllü çocuk kitabı çizerlerimiz eserinizi renkli tablolara dönüştürür, yaş grubuna uygun font seçimleri ve dayanıklı ciltleme teknikleriyle dünya çocuklarına sunar.',
      en: 'Children’s literature requires delicate visual poetry. PENNA KIDS pairs your story with award-winning European illustrators to create vibrant, heartwarming watercolor or digital spreads tailored to specific reading age groups.',
    },
    startingPriceGBP: 1400,
    startingPriceTRY: 48000,
    highlights: {
      tr: [
        'Özel Karakter Tasarımı ve Renk Paleti Belirleme',
        'Tam Sayfa (Full-Bleed) Suluboya / Dijital Çizimler',
        'Yaş Grubuna Uygun Pedagojik Font & Metin Düzeni',
        'Lüks Dayanıklı Sert Kapak Çocuk Baskısı',
      ],
      en: [
        'Bespoke Character Conception & Palette Styling',
        'Full-Bleed Handcrafted Watercolor or Digital Spreads',
        'Age-Graded Pedagogical Typography & Layout',
        'Heavyweight Archival Hardcover Binding',
      ],
    },
    features: [
      {
        title: {
          tr: 'Storyboard ve Karakter Eskizleri',
          en: 'Storyboard & Character Conception',
        },
        description: {
          tr: 'Çizimlere başlamadan önce ana karakterin farklı duyguları ve tüm sayfaların taslak storyboard akışı yazarın onayına sunulur.',
          en: 'Before final rendering, we share comprehensive character model sheets and a complete storyboard for your feedback.',
        },
      },
      {
        title: {
          tr: 'Çift Dilli (Bilingual) Çocuk Baskısı',
          en: 'Bilingual Dual-Language Editions',
        },
        description: {
          tr: 'Türkçe ve İngilizce karşılıklı metin dizilimiyle erken yaş dil gelişimini destekleyen özel baskı seçeneği.',
          en: 'Side-by-side Turkish and English text placement fostering bilingual language acquisition in early readers.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-child-standard',
        name: {
          tr: 'Resimli Hikâye Paketi (24-32 Sayfa)',
          en: 'Picture Storybook (24-32 Pages)',
        },
        priceGBP: 1400,
        priceTRY: 48000,
        features: {
          tr: [
            '12 Çift Sayfa (Spread) Özel İllüstrasyon',
            'Karakter Tasarımı ve Renkli Kapak',
            'Pedagojik Tipografi ve Mizanpaj',
            'Amazon KDP & Sert Kapak Baskı Hazırlığı',
          ],
          en: [
            '12 Full-Spread Bespoke Illustrations',
            'Custom Character Sheet & Gilded Cover',
            'Pedagogical Typography & Layout',
            'Amazon KDP & Hardcover Press Setup',
          ],
        },
      },
      {
        id: 'pkg-child-deluxe',
        name: {
          tr: 'Deluxe Koleksiyon Çocuk Paketi',
          en: 'Deluxe Illustrated Masterpiece',
        },
        priceGBP: 2800,
        priceTRY: 95000,
        popular: true,
        features: {
          tr: [
            '20+ Çift Sayfa Detaylı Suluboya İllüstrasyon',
            'Türkçe-İngilizce İki Dilli Metin Dizilimi',
            'Altın Varaklı Sert Kapak & İpek Kurdele Ayracı',
            '50 Adet Lüks Kalın Karton Çocuk Baskısı',
            'Animasyonlu E-Kitap (Fixed Layout ePUB)',
          ],
          en: [
            '20+ Full-Spread Detailed Watercolor Artworks',
            'Bilingual TR/EN Parallel Typesetting',
            'Foil-Stamped Casebound Hardback with Ribbon',
            '50 Deluxe Archival Children’s Volumes',
            'Interactive Animated Fixed-Layout E-Book',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Orijinal Yüksek Çözünürlüklü İllüstrasyon Katmanları',
        'Baskıya Hazır 300 DPI Çocuk Kitabı PDF',
        'Fixed-Layout Renkli Dijital Kitap',
        'Karakter Sanat Portfolyosu',
      ],
      en: [
        'Layered 300 DPI Master Illustration PSD/TIFFs',
        'Press-Ready Heavyweight Book Block PDF',
        'Fixed-Layout Color E-Book for iPad/Kindle',
        'Character Conception Art Portfolio',
      ],
    },
    timeline: {
      tr: '4 - 8 Hafta',
      en: '4 - 8 Weeks',
    },
  },
  {
    id: 'srv-006',
    slug: 'ghostwriting-memoir',
    icon: 'Crown',
    title: {
      tr: 'Gölge Yazarlık ve Anı / Biyografi Hizmetleri',
      en: 'Ghostwriting & Executive Memoir Services',
    },
    shortDescription: {
      tr: 'Deneyimlerinizi, hayat hikâyenizi veya iş vizyonunuzu prestijli bir edebi başyapıta dönüştüren gizlilik sözleşmeli özel yazarlık.',
      en: 'Transform your legacy, life story, or corporate vision into a distinguished literary volume with strict confidentiality (NDA).',
    },
    fullDescription: {
      tr: 'Her insanın anlatılmaya değer bir hikâyesi vardır; ancak herkesin bunu kaleme alacak zamanı olmayabilir. Deneyimli biyografi yazarlarımız; ses kayıtları ve yüz yüze mülakatlarla hikâyenizi dinler, sizin sesiniz ve üslubunuzla dünya standartlarında bir esere dönüştürür.',
      en: 'Your lifetime of triumphs, hardships, and wisdom deserves to be chronicled for generations. Our senior ghostwriters conduct discreet, structured interview salons to capture your voice and author a commanding, page-turning narrative under full NDA protection.',
    },
    startingPriceGBP: 3500,
    startingPriceTRY: 120000,
    highlights: {
      tr: [
        '%100 Gizlilik Sözleşmesi (NDA) ve Tam Hak Devri',
        'Kapsamlı Sesli ve Yüz Yüze Röportaj Seansları',
        'Yazarın Ses Tonu ve Üslubuna Birebir Uyum',
        'Bölüm Bölüm Onaylı Şeffaf Yazım Süreci',
      ],
      en: [
        '100% Non-Disclosure Agreement (NDA) & Full Rights Assignment',
        'Comprehensive In-Person or Video Interview Salons',
        'Meticulous Calibration to Your Authentic Voice',
        'Chapter-by-Chapter Collaborative Approval Pathway',
      ],
    },
    features: [
      {
        title: {
          tr: 'Yapılandırılmış Röportaj Seansları',
          en: 'Structured Interview Salons',
        },
        description: {
          tr: 'Yazarımız sizinle 10-15 saatlik özel görüşmeler yaparak anılarınızı, tarihsel detayları ve duygusal dönüm noktalarını kaydeder.',
          en: 'Our ghostwriter conducts 10-15 hours of recorded sessions to extract nuanced anecdotes, chronology, and emotional resonance.',
        },
      },
      {
        title: {
          tr: 'Kişiye Özel Anlatı Mimarisi',
          en: 'Bespoke Narrative Architecture',
        },
        description: {
          tr: 'Kronolojik biyografi veya tematik liderlik kitabı formatında profesyonel kurgu iskeleti oluşturulur.',
          en: 'We structure the narrative arc either as a sweeping chronological biography or a sharp thematic executive memoir.',
        },
      },
    ],
    packages: [
      {
        id: 'pkg-ghost-memoir',
        name: {
          tr: 'Aile & Yaşam Hatıratı (Memoir)',
          en: 'Family Legacy & Memoir',
        },
        priceGBP: 3500,
        priceTRY: 120000,
        features: {
          tr: [
            '8 Saatlik Birebir Sesli Röportaj',
            '150-200 Sayfalık Tam Metin Yazımı',
            'Aile Arşivi Fotoğraflarının Restorasyonu ve Yerleşimi',
            'Sert Ciltli Özel Aile Baskısı (25 Adet)',
            'Tam Gizlilik Sözleşmesi',
          ],
          en: [
            '8 Hours of Guided Video/Audio Interviews',
            '150-200 Page Finished Manuscript',
            'Family Photo Archive Restoration & Insertion',
            '25 Custom Hardcover Family Keepsake Editions',
            'Strict Non-Disclosure Agreement (NDA)',
          ],
        },
      },
      {
        id: 'pkg-ghost-executive',
        name: {
          tr: 'Liderlik & Kurumsal Biyografi',
          en: 'Executive & Thought Leadership Book',
        },
        priceGBP: 6500,
        priceTRY: 220000,
        popular: true,
        features: {
          tr: [
            '16 Saatlik Derinlemesine Liderlik Mülakatları',
            '250+ Sayfalık Kapsamlı Başyapıt Yazımı',
            'Pazar Araştırması ve Vaka Analizi Eklemeleri',
            'Kapak, Mizanpaj, ISBN ve Amazon Bestseller Lansmanı',
            '50 Adet Lüks Ciltli Prestij Baskı',
          ],
          en: [
            '16 Hours of Executive Strategy & Memoir Interviews',
            '250+ Page Comprehensive Hardcover Manuscript',
            'Industry Research, Data & Case Study Integration',
            'Complete Typesetting, Cover, ISBN & Amazon Launch',
            '50 Luxury Cloth-Bound Volume Delivery',
          ],
        },
      },
    ],
    deliverables: {
      tr: [
        'Tamamlanmış ve Redakte Edilmiş Kitap Metni (DOCX & PDF)',
        'Röportaj Ses Kayıtları ve Deşifre Arşivi',
        'Telif ve Fikri Mülkiyet Devir Sözleşmesi',
        'Basılı ve Dijital Yayın Paketi',
      ],
      en: [
        'Polished Final Manuscript (DOCX & Print PDF)',
        'Full Audio Archive & Transcription Logs',
        'Signed Intellectual Property Transfer Agreement',
        'Complete Print & Digital Publishing Package',
      ],
    },
    timeline: {
      tr: '8 - 16 Hafta',
      en: '8 - 16 Weeks',
    },
  },
];

export const publishingSteps: PublishingStep[] = [
  {
    stepNumber: 1,
    slug: 'manuscript-evaluation',
    icon: 'FileText',
    title: {
      tr: 'Dosya Değerlendirme & Danışmanlık',
      en: 'Manuscript Evaluation & Consultation',
    },
    subtitle: {
      tr: 'İlk İnceleme & Yayın Stratejisi',
      en: 'Initial Appraisal & Strategy Formulation',
    },
    description: {
      tr: 'Yayın kurulumuz taslağınızı edebi derinlik, hedef kitle ve pazar potansiyeli açısından inceler. 30 dakikalık ücretsiz birebir görüşmeyle en uygun yayın yol haritası belirlenir.',
      en: 'Our senior editorial board reviews your raw draft for literary caliber and global market viability, followed by a strategic 30-minute consultation to map your publishing goals.',
    },
    deliverables: {
      tr: [
        '3 İş Gününde Ön Değerlendirme Raporu',
        'Kişiselleştirilmiş Yayın Strateji Planı',
        'Şeffaf Maliyet ve Takvim Teklifi',
      ],
      en: [
        'Preliminary Editorial Appraisal within 3 Days',
        'Tailored Publishing Strategy Roadmap',
        'Transparent Cost & Timeline Proposal',
      ],
    },
    duration: {
      tr: '3 - 5 Gün',
      en: '3 - 5 Days',
    },
  },
  {
    stepNumber: 2,
    slug: 'editorial-assessment',
    icon: 'Feather',
    title: {
      tr: 'Editöryal İnceleme & Redaksiyon',
      en: 'Editorial Refinement & Proofreading',
    },
    subtitle: {
      tr: 'Metnin Edebi Olarak Parlatılması',
      en: 'Polishing Voice, Tone & Syntax',
    },
    description: {
      tr: 'Alanında uzman edebiyat editörlerimiz metninizin anlatı ritmini, kurgusal mantığını ve dil bilgisi kusursuzluğunu çift turlu incelemeyle en üst seviyeye taşır.',
      en: 'Our literary editors perform comprehensive developmental and copy editing to ensure pacing, voice authenticity, and grammatical precision.',
    },
    deliverables: {
      tr: [
        'Değişiklikleri İzle (Track Changes) Dosyası',
        'Kapsamlı Editör Değerlendirme Mektubu',
        'Yazar Onaylı Temiz Metin',
      ],
      en: [
        'Tracked Changes Working Manuscript',
        'Multi-Page Senior Editorial Memorandum',
        'Author-Approved Clean Copy',
      ],
    },
    duration: {
      tr: '2 - 3 Hafta',
      en: '2 - 3 Weeks',
    },
  },
  {
    stepNumber: 3,
    slug: 'book-design',
    icon: 'Palette',
    title: {
      tr: 'Kapak Tasarımı & İç Mizanpaj',
      en: 'Bespoke Cover Art & Interior Typesetting',
    },
    subtitle: {
      tr: 'Görsel Estetik & Altın Oran Tipografi',
      en: 'Golden-Ratio Bookcraft & Aesthetics',
    },
    description: {
      tr: 'Londra tasarım atölyemiz kitabınıza özel varaklı kapak giydirmeleri, sanatsal illüstrasyonlar ve asitsiz kâğıt standartlarında kusursuz iç sayfa düzeni hazırlar.',
      en: 'Our Mayfair designers craft bespoke foil-accented covers and InDesign typography with harmonious margins and custom chapter vignettes.',
    },
    deliverables: {
      tr: [
        '3 Farklı Sanatsal Kapak Konsepti',
        'Baskıya Hazır 300 DPI CMYK PDF',
        '3D Fotogerçekçi Kitap Mockup Seti',
      ],
      en: [
        '3 Distinct Creative Cover Concepts',
        'Print-Ready 300 DPI CMYK Layout',
        'Photorealistic 3D Visual Assets',
      ],
    },
    duration: {
      tr: '1 - 2 Hafta',
      en: '1 - 2 Weeks',
    },
  },
  {
    stepNumber: 4,
    slug: 'isbn-legal-registration',
    icon: 'Crown',
    title: {
      tr: 'ISBN, Barkod & Yasal Kayıtlar',
      en: 'ISBN, Barcode & Legal Registry',
    },
    subtitle: {
      tr: 'Uluslararası Resmi Tescil',
      en: 'Official Global Cataloging',
    },
    description: {
      tr: 'Kitabınız için resmi İngiltere (Nielsen) ve Türkiye ISBN numaraları alınır; British Library ve Milli Kütüphane yasal kayıtları tamamlanarak eseriniz güvence altına alınır.',
      en: 'We acquire official Nielsen/UK & TR ISBNs and barcodes, and execute mandatory legal deposits at The British Library and National Archives.',
    },
    deliverables: {
      tr: [
        'Resmi ISBN ve Barkod Tescil Belgeleri',
        'Milli Kütüphane / British Library Kayıt Nüshaları',
        '%100 Telif Mülkiyet Sertifikası',
      ],
      en: [
        'Official ISBN Registration Dossier',
        'British Library Deposit Receipts',
        '100% Intellectual Property Certificate',
      ],
    },
    duration: {
      tr: '3 - 7 Gün',
      en: '3 - 7 Days',
    },
  },
  {
    stepNumber: 5,
    slug: 'printing-digital-production',
    icon: 'Sparkles',
    title: {
      tr: 'Baskı ve Dijital Üretim',
      en: 'Master Printing & Digital Production',
    },
    subtitle: {
      tr: 'Lüks Cilt & e-Kitap Formatları',
      en: 'Tactile Volume Casing & ePUB Files',
    },
    description: {
      tr: 'Seçkin matbaalarımızda sert kapak (hardcover), karton kapak ve Amazon Kindle / Apple Books uyumlu interaktif dijital formatlar eş zamanlı üretilir.',
      en: 'We oversee luxury hardcover casing, gold foil stamping, and produce validated ePUB/MOBI files for Kindle and Apple Books.',
    },
    deliverables: {
      tr: [
        'Yazar Baskı Nüshaları (Karton & Lüks Sert Cilt)',
        'Apple Books & Kindle Uyumlu ePUB Dosyaları',
        'Matbaa Kalite Kontrol Onay Raporu',
      ],
      en: [
        'Author Copies Delivered to Your Address',
        'Validated Reflowable ePUB Files',
        'Quality Assurance Certification',
      ],
    },
    duration: {
      tr: '1 - 2 Hafta',
      en: '1 - 2 Weeks',
    },
  },
  {
    stepNumber: 6,
    slug: 'global-distribution',
    icon: 'Globe',
    title: {
      tr: 'Amazon & Küresel Dağıtım',
      en: 'Amazon & Worldwide Distribution',
    },
    subtitle: {
      tr: '140+ Ülkede Raflarda Yer Alma',
      en: 'Live in 140+ International Markets',
    },
    description: {
      tr: 'Eseriniz Amazon US, UK, DE, TR, Barnes & Noble, Waterstones ve IngramSpark üzerinden 40.000’den fazla kitapçı ve kütüphanenin sipariş sistemine dahil edilir.',
      en: 'Your title goes live across Amazon global stores, Barnes & Noble, Waterstones, and the Ingram network reaching 40,000+ bookstores worldwide.',
    },
    deliverables: {
      tr: [
        'Amazon KDP & Author Central Doğrulaması',
        'A+ Görsel İçerik Sayfası Yayını',
        'Küresel Satış Takip Bağlantıları',
      ],
      en: [
        'Live Amazon KDP & Author Central Pages',
        'High-Converting A+ Visual Modules Live',
        'Global Retail Links & Purchase Hub',
      ],
    },
    duration: {
      tr: '3 - 5 Gün',
      en: '3 - 5 Days',
    },
  },
  {
    stepNumber: 7,
    slug: 'marketing-royalties',
    icon: 'BookOpen',
    title: {
      tr: 'Pazarlama, PR & Telif Yönetimi',
      en: 'Marketing, PR & Royalty Management',
    },
    subtitle: {
      tr: 'Sürekli Büyüme & %100 Telif',
      en: 'Author Platform Growth & Earnings',
    },
    description: {
      tr: 'Lansman basın bülteni, edebi gazete duyuruları, Amazon reklam yönetimi ve şeffaf üç aylık yazar telif ödemeleri ile kitabınızın kalıcı başarısı desteklenir.',
      en: 'We support your ongoing readership with press releases, literary gazette features, Amazon PPC advertising, and transparent quarterly royalty payouts.',
    },
    deliverables: {
      tr: [
        'Edebi Basın Bülteni & Medya Kiti',
        'Amazon PPC Reklam Kampanyası Kurulumu',
        'Şeffaf 3 Aylık Telif Hak Ediş Raporları',
      ],
      en: [
        'Literary Press Release & Media Dossier',
        'Targeted Amazon PPC Ad Management',
        'Transparent Quarterly Royalty Statements',
      ],
    },
    duration: {
      tr: 'Sürekli Destek',
      en: 'Ongoing Support',
    },
  },
];

export const calculatorConfig: CalculatorConfig = {
  basePriceGBP: 750,
  basePriceTRY: 25000,
  pageMultiplierGBP: 2.5,
  pageMultiplierTRY: 85,
  genreMultipliers: {
    fiction: 1.0,
    'non-fiction': 1.05,
    philosophy: 1.1,
    history: 1.15,
    poetry: 0.95,
    children: 1.25,
    art: 1.35,
  },
  formatPricing: {
    paperback: { gbp: 0, try: 0 },
    hardcover: { gbp: 380, try: 13000 },
    ebook: { gbp: 150, try: 5000 },
  },
  addonPricing: {
    coverArt: { gbp: 350, try: 12000 },
    editing: { gbp: 550, try: 18500 },
    amazonSEO: { gbp: 400, try: 13500 },
    audiobook: { gbp: 850, try: 29000 },
  },
};

export function getServiceBySlug(slug: string): PublishingService | undefined {
  return publishingServices.find((s) => s.slug === slug);
}

export function getServiceById(id: string): PublishingService | undefined {
  return publishingServices.find((s) => s.id === id);
}
