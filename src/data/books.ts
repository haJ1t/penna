export type BookGenre =
  | 'fiction'
  | 'non-fiction'
  | 'philosophy'
  | 'history'
  | 'poetry'
  | 'children'
  | 'art';

export type BookFormat = 'hardcover' | 'paperback' | 'ebook';

export interface Book {
  id: string;
  slug: string;
  title: {
    tr: string;
    en: string;
  };
  subtitle?: {
    tr: string;
    en: string;
  };
  author: string;
  authorId?: string;
  coverImage: string;
  genre: BookGenre;
  priceGBP: number;
  priceTRY: number;
  originalPriceGBP?: number;
  originalPriceTRY?: number;
  rating: number;
  reviewCount: number;
  pages: number;
  isbn: string;
  publishDate: string;
  publisher: string;
  language: 'tr' | 'en' | 'bilingual';
  dimensions: string;
  weight?: string;
  synopsis: {
    tr: string;
    en: string;
  };
  excerpt?: {
    tr: string;
    en: string;
  };
  formats: BookFormat[];
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  stock: number;
  tags: string[];
}

export const genresList: { key: BookGenre; labelKey: string }[] = [
  { key: 'fiction', labelKey: 'fiction' },
  { key: 'non-fiction', labelKey: 'nonFiction' },
  { key: 'philosophy', labelKey: 'philosophy' },
  { key: 'history', labelKey: 'history' },
  { key: 'poetry', labelKey: 'poetry' },
  { key: 'children', labelKey: 'children' },
  { key: 'art', labelKey: 'art' },
];

export const books: Book[] = [
  {
    id: 'penna-bk-001',
    slug: 'the-bosphorus-chronicles',
    title: {
      tr: 'Boğaziçi Günlükleri',
      en: 'The Bosphorus Chronicles',
    },
    subtitle: {
      tr: 'İki Kıta Arasında Bir Hanedan Destanı',
      en: 'A Dynastic Saga Between Two Continents',
    },
    author: 'Prof. Alistair Vance & Leyla Karahan',
    authorId: 'leyla-karahan',
    coverImage: '/images/books/the-bosphorus-chronicles.jpg',
    genre: 'fiction',
    priceGBP: 24.99,
    priceTRY: 850,
    originalPriceGBP: 29.99,
    originalPriceTRY: 980,
    rating: 4.9,
    reviewCount: 142,
    pages: 448,
    isbn: '978-1-915420-01-2',
    publishDate: '2025-11-15',
    publisher: 'PENNA BOOKS London',
    language: 'bilingual',
    dimensions: '15.2 x 3.2 x 22.9 cm',
    weight: '680g',
    synopsis: {
      tr: '19. yüzyılın son çeyreğinde Londra Diplomatik Masası ile Boğaziçi yalıları arasında kesişen iki ailenin sır dolu serüveni. Arşiv belgeleri, kayıp mektuplar ve görkemli bir tarihi kurgu.',
      en: 'In the late 19th century, an intricately woven saga unfolds between the diplomatic salons of Mayfair and the waterfront mansions of the Bosphorus. A timeless chronicle of loyalty, intrigue, and forbidden alliances.',
    },
    excerpt: {
      tr: 'Sis, Thames Nehri üzerinden ağır ağır çekilirken elindeki mühürlü mektubun üzerindeki balmumu armayı inceledi: Penna yalılarının kadim kartalı...',
      en: 'As the Thames mist parted over Westminster, he turned the wax-sealed parchment in his fingers: the gilded crest of the Bosphorus estate was unmistakably intact.',
    },
    formats: ['hardcover', 'paperback', 'ebook'],
    isBestseller: true,
    isFeatured: true,
    stock: 45,
    tags: ['Historical Fiction', 'Bestseller', 'London-Istanbul', 'Diplomatic Thriller'],
  },
  {
    id: 'penna-bk-002',
    slug: 'the-architecture-of-silence',
    title: {
      tr: 'Sessizliğin Mimarisi',
      en: 'The Architecture of Silence',
    },
    subtitle: {
      tr: 'Modern Kaosta Zihinsel Dinginlik ve Felsefe',
      en: 'Mindfulness & Metaphysics in Contemporary Chaos',
    },
    author: 'Dr. Selim Candan',
    authorId: 'dr-selim-candan',
    coverImage: '/images/books/the-architecture-of-silence.jpg',
    genre: 'philosophy',
    priceGBP: 19.5,
    priceTRY: 680,
    rating: 4.8,
    reviewCount: 98,
    pages: 288,
    isbn: '978-1-915420-02-9',
    publishDate: '2026-01-10',
    publisher: 'PENNA BOOKS London',
    language: 'tr',
    dimensions: '14.0 x 2.1 x 21.0 cm',
    weight: '420g',
    synopsis: {
      tr: 'Antik Stoacılardan Doğu mistisizmine uzanan derin bir zihinsel yolculuk. Gürültülü çağda içsel sükuneti ve düşünsel netliği yeniden inşa etmenin manifestosu.',
      en: 'A profound philosophical inquiry connecting Hellenistic Stoicism with Mediterranean contemplation. A manifesto on reconstructing inner quietude and clarity in an era of sensory bombardment.',
    },
    excerpt: {
      tr: 'Sessizlik, sesin yokluğu değil; bilincin kendi özüyle doğrudan ve aracısız karşılaşmasıdır.',
      en: 'Silence is not merely the absence of acoustic noise; it is consciousness experiencing its own fundamental cadence.',
    },
    formats: ['hardcover', 'paperback', 'ebook'],
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    stock: 62,
    tags: ['Philosophy', 'Stoicism', 'Mindfulness', 'Essays'],
  },
  {
    id: 'penna-bk-003',
    slug: 'whispers-of-the-levant',
    title: {
      tr: 'Doğu Akdeniz Fısıltıları',
      en: 'Whispers of the Levant',
    },
    subtitle: {
      tr: 'Deniz, Zeytin ve Taş Şiirleri',
      en: 'Verses of Sea, Olive & Ancient Stone',
    },
    author: 'Eleni Rossides & Caner Demir',
    authorId: 'eleni-rossides',
    coverImage: '/images/books/whispers-of-the-levant.jpg',
    genre: 'poetry',
    priceGBP: 16.0,
    priceTRY: 540,
    rating: 4.9,
    reviewCount: 76,
    pages: 160,
    isbn: '978-1-915420-03-6',
    publishDate: '2026-02-01',
    publisher: 'PENNA BOOKS London',
    language: 'bilingual',
    dimensions: '13.5 x 1.4 x 20.0 cm',
    weight: '290g',
    synopsis: {
      tr: 'Ege ve Akdeniz kıyılarının kadim rüzgârlarını, zeytin ağaçlarını ve tuzlu sularını iki dilde terennüm eden lirik bir şiir koleksiyonu. Özel el dizgisi ve altın yaldızlı baskı.',
      en: 'A dual-language lyrical masterpiece celebrating the timeless sea breeze, ancient amphorae, and sun-drenched terraced hills of the eastern Mediterranean.',
    },
    excerpt: {
      tr: 'Güneş batarken zeytin yapraklarında parlayan altın,\r\nDalgaların kıyıya fısıldadığı en eski duadır.',
      en: 'The gold that glistens on olive leaves at dusk,\r\nIs the sea’s most ancient whispered psalm to stone.',
    },
    formats: ['hardcover', 'paperback'],
    isBestseller: false,
    isNewArrival: true,
    isFeatured: true,
    stock: 35,
    tags: ['Poetry', 'Bilingual Edition', 'Mediterranean', 'Collector Edition'],
  },
  {
    id: 'penna-bk-004',
    slug: 'the-little-astronomer',
    title: {
      tr: 'Küçük Gökbilimci ve Altın Yıldız',
      en: 'The Little Astronomer & The Golden Star',
    },
    subtitle: {
      tr: 'Evrenin Derinliklerine Resimli Masal',
      en: 'An Illustrated Voyage to the Cosmic Realm',
    },
    author: 'Aylin Soydan (Çizim: Marc Beaumont)',
    authorId: 'aylin-soydan',
    coverImage: '/images/books/the-little-astronomer.jpg',
    genre: 'children',
    priceGBP: 14.99,
    priceTRY: 490,
    rating: 5.0,
    reviewCount: 189,
    pages: 48,
    isbn: '978-1-915420-04-3',
    publishDate: '2025-10-10',
    publisher: 'PENNA KIDS London',
    language: 'bilingual',
    dimensions: '21.0 x 1.0 x 28.0 cm',
    weight: '380g',
    synopsis: {
      tr: 'Küçük Leo’nun tavan arasındaki eski pirinç teleskopla Samanyolu’nun kayıp altın yıldızını arayışını anlatan, ödüllü suluboya illüstrasyonlarla bezenmiş büyüleyici bir çocuk klasiği.',
      en: 'Join young Leo and his vintage brass telescope as he journeys across planetary rings to guide a lost celestial star back home. Richly illustrated with gold-accented watercolors.',
    },
    excerpt: {
      tr: 'Teleskobun merceğini çevirdiğinde gökyüzü sadece parıldamadı; ona kadim bir masal fısıldadı.',
      en: 'As Leo adjusted the brass lens, the constellations seemed not merely to shine, but to softly whisper.',
    },
    formats: ['hardcover', 'ebook'],
    isBestseller: true,
    isFeatured: true,
    stock: 80,
    tags: ['Children', 'Astronomy', 'Illustrated', 'Award Winner'],
  },
  {
    id: 'penna-bk-005',
    slug: 'empires-of-stone-and-light',
    title: {
      tr: 'Taş ve Işık İmparatorlukları',
      en: 'Empires of Stone and Light',
    },
    subtitle: {
      tr: 'Bizans’tan Osmanlı’ya Mimari ve İktidar',
      en: 'Architecture, Sacred Space & Imperial Power from Byzantium to the Ottomans',
    },
    author: 'Edward Sterling, FRHistS',
    authorId: 'edward-sterling',
    coverImage: '/images/books/empires-of-stone-and-light.svg',
    genre: 'history',
    priceGBP: 34.0,
    priceTRY: 1150,
    rating: 4.9,
    reviewCount: 91,
    pages: 560,
    isbn: '978-1-915420-05-0',
    publishDate: '2025-08-20',
    publisher: 'PENNA ACADEMIC London',
    language: 'en',
    dimensions: '17.0 x 4.2 x 24.5 cm',
    weight: '950g',
    synopsis: {
      tr: 'Konstantinopolis’in kubbe mimarisinden Sinan’ın şaheserlerine uzanan görkemli bir mimarlık ve imparatorluk tarihi incelemesi. 120 adet özel arşiv çizimi ve harita eşliğinde.',
      en: 'An authoritative, magnum opus survey charting how imperial power manifested through masonry, light domes, and sacred geometry from Justinian to Mimar Sinan.',
    },
    excerpt: {
      tr: 'Bir kubbenin ağırlığını taşımak, yalnızca fizik kurallarını değil, ilahi düzen tasavvurunu mekâna nakşetmektir.',
      en: 'To support a colossal dome is not merely an exercise in masonry physics, but the tangible manifestation of celestial order.',
    },
    formats: ['hardcover', 'ebook'],
    isBestseller: false,
    isFeatured: true,
    stock: 28,
    tags: ['History', 'Architecture', 'Byzantine', 'Ottoman Empire', 'Academic'],
  },
  {
    id: 'penna-bk-006',
    slug: 'anatomy-of-modern-aesthetics',
    title: {
      tr: 'Modern Estetiğin Anatomisi',
      en: 'Anatomy of Modern Aesthetics',
    },
    subtitle: {
      tr: 'Tipografi, Mekân ve Minimalizm Üzerine',
      en: 'Form, Void & The Philosophy of Contemporary Craft',
    },
    author: 'Helena Moreau & Zeynep Arslan',
    coverImage: '/images/books/anatomy-of-modern-aesthetics.svg',
    genre: 'art',
    priceGBP: 42.0,
    priceTRY: 1450,
    rating: 4.9,
    reviewCount: 52,
    pages: 320,
    isbn: '978-1-915420-06-7',
    publishDate: '2025-12-05',
    publisher: 'PENNA ART EDITIONS London',
    language: 'bilingual',
    dimensions: '22.0 x 3.0 x 30.0 cm',
    weight: '1200g',
    synopsis: {
      tr: 'Bauhaus’tan çağdaş lüks yayıncılığa, tipografinin ve boşluğun estetik gücünü inceleyen lüks kumaş ciltli sanat monografisi. 200 gsm asitsiz kâğıt baskı.',
      en: 'A cloth-bound luxury art monograph exploring the tension between typography, spatial void, and tactile materiality in contemporary European design.',
    },
    excerpt: {
      tr: 'Bir sayfa üzerindeki boşluk, tasarımın eksikliği değil; metnin nefes aldığı asil mabettir.',
      en: 'The negative space on a page is never void; it is the silent chamber in which typography commands presence.',
    },
    formats: ['hardcover'],
    isBestseller: false,
    isFeatured: true,
    stock: 20,
    tags: ['Art & Design', 'Luxury Edition', 'Typography', 'Monograph'],
  },
  {
    id: 'penna-bk-007',
    slug: 'letters-from-the-mayfair-study',
    title: {
      tr: 'Mayfair Çalışma Odasından Mektuplar',
      en: 'Letters from the Mayfair Study',
    },
    subtitle: {
      tr: 'Edebiyat, Sanat ve Londra Hatıratı',
      en: 'Reflections on Books, Solitude & Old London',
    },
    author: 'Julian Montgomery',
    coverImage: '/images/books/letters-from-the-mayfair-study.svg',
    genre: 'non-fiction',
    priceGBP: 18.5,
    priceTRY: 620,
    rating: 4.7,
    reviewCount: 64,
    pages: 240,
    isbn: '978-1-915420-07-4',
    publishDate: '2026-01-25',
    publisher: 'PENNA BOOKS London',
    language: 'en',
    dimensions: '14.0 x 1.8 x 21.0 cm',
    weight: '340g',
    synopsis: {
      tr: 'Mayfair’in yağmurlu sokaklarında, sahaflarda ve antika kütüphanelerde geçen zarif bir edebi deneme kitabı. Kitapseverler için ilham verici bir başucu eseri.',
      en: 'An elegant collection of personal essays penned from an 18th-century Mayfair library, meditating on rare book collecting, Victorian bindings, and the craft of prose.',
    },
    excerpt: {
      tr: 'Eski bir kitabın sayfalarını çevirirken duyulan koku, zamanın kâğıt üzerine düşürdüğü en tatlı gölgedir.',
      en: 'The scent of seasoned rag paper when opening an antique folio is the sweetest shadow time ever casts upon thought.',
    },
    formats: ['paperback', 'ebook'],
    isBestseller: false,
    isNewArrival: true,
    stock: 55,
    tags: ['Non-Fiction', 'Essays', 'London', 'Bibliophile'],
  },
  {
    id: 'penna-bk-008',
    slug: 'the-cartographers-compass',
    title: {
      tr: 'Haritacının Pusulası',
      en: "The Cartographer's Compass",
    },
    subtitle: {
      tr: 'Kayıp Bir Atlasın Peşinde',
      en: 'A Thriller Across Forgotten Sea Charts',
    },
    author: 'Murat Özkan',
    coverImage: '/images/books/the-cartographers-compass.svg',
    genre: 'fiction',
    priceGBP: 21.0,
    priceTRY: 720,
    rating: 4.8,
    reviewCount: 118,
    pages: 384,
    isbn: '978-1-915420-08-1',
    publishDate: '2025-09-14',
    publisher: 'PENNA BOOKS Istanbul',
    language: 'tr',
    dimensions: '14.5 x 2.8 x 22.0 cm',
    weight: '510g',
    synopsis: {
      tr: 'Ceneviz surlarından Venedik lagünlerine uzanan nefes kesici bir tarihi macera. 16. yüzyıldan kalma gizli bir Piri Reis pusulası ve peşindeki gizli tarikatlar.',
      en: 'A relentless historical mystery tracing a secretive 16th-century nautical compass through Galata alleyways to Venetian canal crypts.',
    },
    excerpt: {
      tr: 'Pusulanın ibresi kuzeyi değil; haritada hiç var olmamış bir adanın koordinatlarını gösteriyordu.',
      en: 'The magnetic needle did not orient north; it trembled steadily toward an uncharted shoal erased from imperial atlases.',
    },
    formats: ['hardcover', 'paperback', 'ebook'],
    isBestseller: true,
    isFeatured: false,
    stock: 73,
    tags: ['Fiction', 'Mystery', 'Maritime', 'Istanbul'],
  },
  {
    id: 'penna-bk-009',
    slug: 'dialogues-on-consciousness',
    title: {
      tr: 'Bilinç ve Evren Üzerine Diyaloglar',
      en: 'Dialogues on Mind & Cosmos',
    },
    subtitle: {
      tr: 'Kuantum Fiziği ve Zihin Felsefesi',
      en: 'Where Quantum Mechanics Meets Metaphysics',
    },
    author: 'Prof. David K. Thorne',
    coverImage: '/images/books/dialogues-on-consciousness.svg',
    genre: 'philosophy',
    priceGBP: 22.5,
    priceTRY: 780,
    rating: 4.8,
    reviewCount: 83,
    pages: 312,
    isbn: '978-1-915420-09-8',
    publishDate: '2025-07-30',
    publisher: 'PENNA ACADEMIC London',
    language: 'en',
    dimensions: '15.0 x 2.4 x 23.0 cm',
    weight: '460g',
    synopsis: {
      tr: 'Zihnin doğası, özgür irade ve evrenin dokusu üzerine Oxford amfilerinde şekillenen sarsıcı bir felsefi inceleme.',
      en: 'A lucid, rigorous exploration bridging contemporary neurobiology, theoretical quantum physics, and classical epistemological inquiry.',
    },
    excerpt: {
      tr: 'Evreni gözlemleyen bilincimiz, evrenin kendi kendisini tanıma arzusundan başka bir şey değildir.',
      en: 'The consciousness that observes the cosmic web is simply the cosmos fulfilling its profound desire to perceive itself.',
    },
    formats: ['paperback', 'ebook'],
    isBestseller: false,
    stock: 40,
    tags: ['Philosophy', 'Science', 'Consciousness', 'Quantum'],
  },
  {
    id: 'penna-bk-010',
    slug: 'the-secret-garden-of-pera',
    title: {
      tr: "Pera'nın Gizli Bahçesi",
      en: 'The Secret Garden of Pera',
    },
    subtitle: {
      tr: 'Tarihi Konakların Kedileri ve Çiçekleri',
      en: 'A Whimsical Tale of Feline Friends & Secret Courtyards',
    },
    author: 'Defne Yılmaz (Çizim: Sophie Laurent)',
    authorId: 'aylin-soydan',
    coverImage: '/images/books/the-secret-garden-of-pera.jpg',
    genre: 'children',
    priceGBP: 15.5,
    priceTRY: 520,
    rating: 4.9,
    reviewCount: 104,
    pages: 56,
    isbn: '978-1-915420-10-4',
    publishDate: '2026-01-05',
    publisher: 'PENNA KIDS Istanbul',
    language: 'bilingual',
    dimensions: '20.0 x 1.2 x 26.0 cm',
    weight: '390g',
    synopsis: {
      tr: "Pera'nın eski taş avlularında yaşayan meraklı kedi Şemsi'nin, kayıp manolya tohumunu bulma serüveni. Sevgi dolu ve sıcacık bir dostluk hikâyesi.",
      en: 'Follow Shamsi, the adventurous ginger cat of historic Pera, as he uncovers a hidden terrace brimming with rare blooming wisteria.',
    },
    excerpt: {
      tr: 'Her eski kapının ardında sadece bir bahçe değil; keşfedilmeyi bekleyen yepyeni bir macera gizlidir.',
      en: 'Behind every iron gate in old Pera lies not just a stone garden, but an uncharted kingdom of whispers.',
    },
    formats: ['hardcover'],
    isBestseller: false,
    isNewArrival: true,
    stock: 65,
    tags: ['Children', 'Illustrated', 'Istanbul', 'Animals'],
  },
  {
    id: 'penna-bk-011',
    slug: 'shadows-over-the-thames',
    title: {
      tr: 'Thames Üzerindeki Gölgeler',
      en: 'Shadows Over the Thames',
    },
    subtitle: {
      tr: 'Çağdaş Londra Şiirleri',
      en: 'Contemporary London Verses & Nocturnes',
    },
    author: 'Arthur Pendelton',
    authorId: 'eleni-rossides',
    coverImage: '/images/books/shadows-over-the-thames.jpg',
    genre: 'poetry',
    priceGBP: 17.0,
    priceTRY: 580,
    rating: 4.6,
    reviewCount: 48,
    pages: 176,
    isbn: '978-1-915420-11-1',
    publishDate: '2025-06-18',
    publisher: 'PENNA BOOKS London',
    language: 'en',
    dimensions: '13.5 x 1.5 x 20.0 cm',
    weight: '310g',
    synopsis: {
      tr: 'Londra köprülerinin, gece trenlerinin ve sisli caddelerin melankolik ritmini yakalayan modern İngiliz şiir seçkisi.',
      en: 'Evocative urban nocturnes capturing the melancholy lamplight, river fog, and quiet cadence of metropolitan London.',
    },
    excerpt: {
      tr: 'Köprülerin altından akan su değil; unutulmuş kelimelerin karanlık yankısıdır.',
      en: 'What flows beneath the river arches is not water, but the dark resonance of unspoken names.',
    },
    formats: ['paperback', 'ebook'],
    isBestseller: false,
    stock: 42,
    tags: ['Poetry', 'London', 'Urban', 'Nocturne'],
  },
  {
    id: 'penna-bk-012',
    slug: 'silk-and-spice-trade-routes',
    title: {
      tr: 'İpek ve Baharat: Londra-Levant Deniz Mirası',
      en: 'Silk & Spice: The London-Levant Maritime Heritage',
    },
    subtitle: {
      tr: 'Akdeniz Ticareti ve Kültürel Etkileşim (1580-1820)',
      en: 'Maritime Trade, Diplomacy & Cultural Exchange (1580-1820)',
    },
    author: 'Dr. Kaan Erdem',
    authorId: 'edward-sterling',
    coverImage: '/images/books/silk-and-spice-trade-routes.svg',
    genre: 'history',
    priceGBP: 28.0,
    priceTRY: 950,
    rating: 4.9,
    reviewCount: 77,
    pages: 416,
    isbn: '978-1-915420-12-8',
    publishDate: '2025-10-28',
    publisher: 'PENNA ACADEMIC Istanbul',
    language: 'bilingual',
    dimensions: '16.5 x 3.2 x 24.0 cm',
    weight: '780g',
    synopsis: {
      tr: 'Levant Company tüccarlarının Londra rıhtımlarından İzmir ve İstanbul limanlarına taşıdığı ipekler, baharatlar ve kültürel mirasın kapsamlı belgesel analizi.',
      en: 'A richly documented maritime history of the Levant Company, detailing how galleons fostered an enduring trade and cultural synthesis between Britain and the Ottoman Empire.',
    },
    excerpt: {
      tr: 'Pusula ve rüzgâr, iki ayrı dünyayı aynı deniz haritasında buluşturuyordu.',
      en: 'Wind and lodestone charted a singular destiny across separate continents.',
    },
    formats: ['hardcover', 'ebook'],
    isBestseller: false,
    isFeatured: true,
    stock: 38,
    tags: ['History', 'Maritime', 'Trade Routes', 'Levant'],
  },
];

export const featuredBooks = books.filter((b) => b.isFeatured);
export const bestsellerBooks = books.filter((b) => b.isBestseller);
export const newArrivalsBooks = books.filter((b) => b.isNewArrival);

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getBooksByGenre(genre: BookGenre | 'all'): Book[] {
  if (genre === 'all') return books;
  return books.filter((b) => b.genre === genre);
}
