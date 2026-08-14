export interface Author {
  id: string;
  slug: string;
  name: string;
  role: {
    tr: string;
    en: string;
  };
  avatar: string;
  bio: {
    tr: string;
    en: string;
  };
  booksCount: number;
  featuredBookId?: string;
  publishedWithPennaSince: number;
  location: {
    tr: string;
    en: string;
  };
  quote: {
    tr: string;
    en: string;
  };
  genres: string[];
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}

export const authors: Author[] = [
  {
    id: 'leyla-karahan',
    slug: 'leyla-karahan',
    name: 'Leyla Karahan',
    role: {
      tr: 'Tarihi Roman & Edebiyat Yazarı',
      en: 'Historical Novelist & Essayist',
    },
    avatar: '/images/authors/leyla-karahan.svg',
    bio: {
      tr: 'Boğaziçi ve Oxford edebiyat mezunu olan Leyla Karahan, 19. yüzyıl Osmanlı-İngiliz diplomatik ilişkileri ve kadın edebiyatı üzerine yoğunlaşmaktadır. Eserleri PENNA BOOKS etiketiyle İngilizce ve Türkçe olarak yayınlanmaktadır.',
      en: 'A graduate of Bosphorus and Oxford in Comparative Literature, Leyla Karahan investigates 19th-century diplomatic salons and cross-continental family sagas. Her acclaimed fiction is published worldwide with PENNA BOOKS.',
    },
    booksCount: 3,
    featuredBookId: 'penna-bk-001',
    publishedWithPennaSince: 2021,
    location: {
      tr: 'İstanbul & Londra',
      en: 'Istanbul & London',
    },
    quote: {
      tr: 'PENNA BOOKS ile çalışmak; taslağınızın Mayfair standartlarında bir edebi cevhere dönüştüğünü görmek demektir.',
      en: 'Publishing with PENNA BOOKS was transformative—they treated my prose with the reverence of Mayfair mastercraft.',
    },
    genres: ['Fiction', 'Historical Fiction', 'Essays'],
  },
  {
    id: 'dr-selim-candan',
    slug: 'dr-selim-candan',
    name: 'Dr. Selim Candan',
    role: {
      tr: 'Felsefeci & Kültür Kuramcısı',
      en: 'Philosopher & Cultural Theorist',
    },
    avatar: '/images/authors/dr-selim-candan.svg',
    bio: {
      tr: 'Akdeniz düşünce geleneği ve çağdaş bilinç felsefesi üzerine araştırmalar yürüten Dr. Candan, PENNA BOOKS bünyesinde felsefe serisinin editörlüğünü de yürütmektedir.',
      en: 'Specializing in Mediterranean contemplative traditions and contemporary phenomenology, Dr. Candan leads the prestigious PENNA Philosophy monograph series.',
    },
    booksCount: 4,
    featuredBookId: 'penna-bk-002',
    publishedWithPennaSince: 2020,
    location: {
      tr: 'İzmir & Atina',
      en: 'Izmir & Athens',
    },
    quote: {
      tr: 'Kitabımın tipografisi ve kâğıt kalitesi, savunduğum düşüncelerin asaletiyle kusursuzca örtüştü.',
      en: 'The typography, tactile paper, and editorial precision reflect the deepest dignity of philosophical thought.',
    },
    genres: ['Philosophy', 'Metaphysics', 'Cultural Studies'],
  },
  {
    id: 'prof-alistair-vance',
    slug: 'prof-alistair-vance',
    name: 'Prof. Alistair Vance',
    role: {
      tr: 'Oxford Tarihçisi & Yazar',
      en: 'Oxford Historian & Author',
    },
    avatar: '/images/authors/prof-alistair-vance.svg',
    bio: {
      tr: 'Oxford Üniversitesi Şarkiyat Enstitüsü eski öğretim üyesi. Doğu Akdeniz ticaret tarihi ve Levant mirası üzerine çok sayıda makale ve müşterek tarihi roman kaleme almıştır.',
      en: 'Emeritus fellow at Oxford University specializing in Eastern Mediterranean trade expeditions and Anglo-Ottoman diplomatic letters.',
    },
    booksCount: 5,
    featuredBookId: 'penna-bk-001',
    publishedWithPennaSince: 2019,
    location: {
      tr: 'Oxford & Londra',
      en: 'Oxford & London',
    },
    quote: {
      tr: 'PENNA, iki başkentin edebi ruhunu tek bir yayıncılık vizyonunda kusursuzca harmanlayan nadir bir yayınevidir.',
      en: 'PENNA seamlessly bridges London’s editorial rigor with Istanbul’s boundless cultural depth.',
    },
    genres: ['History', 'Fiction', 'Academic'],
  },
  {
    id: 'aylin-soydan',
    slug: 'aylin-soydan',
    name: 'Aylin Soydan',
    role: {
      tr: 'Ödüllü Çocuk Edebiyatı Yazarı',
      en: "Award-Winning Children's Author",
    },
    avatar: '/images/authors/aylin-soydan.svg',
    bio: {
      tr: 'Çocukların hayal gücünü gökbilim, doğa ve dostluk temalarıyla buluşturan Aylin Soydan, eserlerinde çok dilli öğrenimi ve sanatsal estetiği ön planda tutmaktadır.',
      en: 'Passionate about nurturing curiosity in young minds, Aylin writes astronomy and nature tales celebrated for their pedagogical warmth and international appeal.',
    },
    booksCount: 6,
    featuredBookId: 'penna-bk-004',
    publishedWithPennaSince: 2022,
    location: {
      tr: 'İstanbul',
      en: 'Istanbul',
    },
    quote: {
      tr: 'Kitaplarımın suluboya çizimlerinden cilt baskısına kadar her detayı çocuklar için birer sanat nesnesine dönüştü.',
      en: 'From the watercolor proofing to the foil cover, PENNA turned our storybook into a childhood keepsake.',
    },
    genres: ['Children', 'Astronomy', 'Picture Books'],
  },
  {
    id: 'eleni-rossides',
    slug: 'eleni-rossides',
    name: 'Eleni Rossides',
    role: {
      tr: 'Şair & Edebi Çevirmen',
      en: 'Poet & Literary Translator',
    },
    avatar: '/images/authors/eleni-rossides.svg',
    bio: {
      tr: 'Londra ve Lefkoşa ekseninde yaşayan Eleni Rossides; Doğu Akdeniz kıyılarının lirik sesini iki dilli şiir antolojileriyle dünya edebiyatına kazandırmaktadır.',
      en: 'Dividing her time between London and Nicosia, Eleni creates dual-language poetic volumes reflecting Mediterranean light, diaspora memory, and ancient sea lore.',
    },
    booksCount: 2,
    featuredBookId: 'penna-bk-003',
    publishedWithPennaSince: 2023,
    location: {
      tr: 'Londra & Lefkoşa',
      en: 'London & Nicosia',
    },
    quote: {
      tr: 'Şiirin ritmini sayfada yaşatabilen bir mizanpaj ve asitsiz kâğıt zarafeti… PENNA bir şairin sığınağıdır.',
      en: 'A publishing salon that honors the exact breathing cadence of verse with exquisite typography.',
    },
    genres: ['Poetry', 'Translation', 'Mediterranean'],
  },
  {
    id: 'edward-sterling',
    slug: 'edward-sterling',
    name: 'Edward Sterling, FRHistS',
    role: {
      tr: 'Kraliyet Tarih Kurumu Üyesi',
      en: 'Fellow of the Royal Historical Society',
    },
    avatar: '/images/authors/edward-sterling.svg',
    bio: {
      tr: 'İngiliz Kraliyet Tarih Kurumu üyesi olan Edward Sterling; Bizans ve Osmanlı mimarisinin karşılaştırmalı analizi üzerine dünya çapında referans kabul edilen monograflar kaleme almıştır.',
      en: 'Elected Fellow of the Royal Historical Society, Sterling writes definitive works on imperial architecture, sacred masonry, and the maritime diplomacy of the Levant.',
    },
    booksCount: 3,
    featuredBookId: 'penna-bk-005',
    publishedWithPennaSince: 2020,
    location: {
      tr: 'Londra',
      en: 'London',
    },
    quote: {
      tr: 'Akademik titizlik ile prestij ciltçiliği bir araya getiren PENNA, eserlerime kalıcı bir değer kazandırdı.',
      en: 'PENNA combines scholarly rigor with collector-grade binding, giving historical research permanent stature.',
    },
    genres: ['History', 'Architecture', 'Scholarly'],
  },
];

export const featuredAuthors = authors.slice(0, 4);

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id);
}
