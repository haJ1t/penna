import React from 'react';
import type { Book } from '../../data/books';

// Helper function to safely serialize JSON-LD
function serializeJsonLd(data: object): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

/**
 * 1. Global Organization & Publishing House Schema
 */
export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'PublishingHouse'],
    '@id': 'https://pennabooks.com/#organization',
    name: 'PENNA BOOKS',
    alternateName: [
      'PENNA Publishing London',
      'PENNA Books Istanbul',
      'PENNA Prestij Yayıncılık',
    ],
    url: 'https://pennabooks.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://pennabooks.com/logo/penna-crest-gold.svg',
      width: 512,
      height: 512,
      caption: 'PENNA BOOKS Imperial Crest',
    },
    image: 'https://pennabooks.com/logo/penna-logo-full.svg',
    description:
      'Prestige independent publishing house and bookstore uniting London editorial refinement and Mayfair craftsmanship with global distribution across 140+ countries and 100% author royalties.',
    foundingDate: '2020',
    founders: [
      {
        '@type': 'Person',
        name: 'PENNA BOOKS Editorial Guild',
      },
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: '14 Berkeley Square, Mayfair',
        addressLocality: 'London',
        postalCode: 'W1J 6BD',
        addressCountry: 'GB',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Abdi İpekçi Caddesi No: 42, Nişantaşı',
        addressLocality: 'İstanbul',
        postalCode: '34367',
        addressCountry: 'TR',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+44 20 7946 0912',
        contactType: 'editorial & publishing inquiries (London)',
        email: 'editorial@pennabooks.com',
        areaServed: ['GB', 'US', 'EU', 'Worldwide'],
        availableLanguage: ['English', 'Turkish'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+90 212 240 1289',
        contactType: 'yayın danışmanlığı & yazar ilişkileri (İstanbul)',
        email: 'istanbul@pennabooks.com',
        areaServed: ['TR', 'AZ', 'CY'],
        availableLanguage: ['Turkish', 'English'],
      },
    ],
    sameAs: [
      'https://www.instagram.com/pennabooks',
      'https://twitter.com/pennabooks',
      'https://www.linkedin.com/company/pennabooks',
      'https://www.goodreads.com/pennabooks',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 2. Local Business / Flagship Bookstore & Studios (London & Istanbul)
 */
export function LocalBusinessJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['BookStore', 'LocalBusiness'],
        '@id': 'https://pennabooks.com/#london-flagship',
        name: 'PENNA BOOKS London - Mayfair Publishing Studio & Private Salon',
        url: 'https://pennabooks.com',
        image: 'https://pennabooks.com/logo/penna-logo-full.svg',
        telephone: '+44 20 7946 0912',
        email: 'london@pennabooks.com',
        priceRange: '£££',
        currenciesAccepted: 'GBP, USD, EUR',
        paymentAccepted: 'Credit Card, Apple Pay, Bank Transfer',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '14 Berkeley Square, Mayfair',
          addressLocality: 'London',
          addressRegion: 'Greater London',
          postalCode: 'W1J 6BD',
          addressCountry: 'GB',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 51.5097,
          longitude: -0.1448,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        parentOrganization: {
          '@id': 'https://pennabooks.com/#organization',
        },
      },
      {
        '@type': ['BookStore', 'LocalBusiness'],
        '@id': 'https://pennabooks.com/#istanbul-salon',
        name: 'PENNA BOOKS Istanbul - Nişantaşı Edebi Danışmanlık & Kitabevi',
        url: 'https://pennabooks.com',
        image: 'https://pennabooks.com/logo/penna-logo-full.svg',
        telephone: '+90 212 240 1289',
        email: 'istanbul@pennabooks.com',
        priceRange: '₺₺₺',
        currenciesAccepted: 'TRY, USD, EUR, GBP',
        paymentAccepted: 'Kredi Kartı, Havale, EFT, Nakit',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Abdi İpekçi Caddesi No: 42, Nişantaşı, Şişli',
          addressLocality: 'İstanbul',
          addressRegion: 'Marmara',
          postalCode: '34367',
          addressCountry: 'TR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.0505,
          longitude: 28.9934,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:00',
          },
        ],
        parentOrganization: {
          '@id': 'https://pennabooks.com/#organization',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 3. WebSite with SearchAction Schema
 */
export function WebSiteJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://pennabooks.com/#website',
    name: 'PENNA BOOKS',
    alternateName: 'PENNA Publishing & Bookstore',
    url: 'https://pennabooks.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://pennabooks.com/store?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@id': 'https://pennabooks.com/#organization',
    },
    inLanguage: ['tr-TR', 'en-GB'],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 4. Book Rich Snippet Schema for Individual Titles
 */
export interface BookJsonLdProps {
  book: Book;
  url?: string;
}

export function BookJsonLd({ book, url }: BookJsonLdProps) {
  const pageUrl = url || `https://pennabooks.com/store/${book.id}`;
  
  const formatMap: Record<string, string> = {
    hardcover: 'https://schema.org/Hardcover',
    paperback: 'https://schema.org/Paperback',
    ebook: 'https://schema.org/EBook',
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': `${pageUrl}#book`,
    name: book.title.tr,
    alternateName: book.title.en,
    headline: book.subtitle?.tr || book.title.tr,
    author: {
      '@type': 'Person',
      name: book.author,
    },
    publisher: {
      '@type': 'Organization',
      name: book.publisher || 'PENNA BOOKS',
      url: 'https://pennabooks.com',
    },
    datePublished: book.publishDate,
    isbn: book.isbn,
    numberOfPages: book.pages,
    inLanguage: book.language === 'bilingual' ? ['tr', 'en'] : book.language,
    bookFormat: book.formats.map((f) => formatMap[f] || 'https://schema.org/Hardcover'),
    image: book.coverImage.startsWith('http')
      ? book.coverImage
      : `https://pennabooks.com${book.coverImage.startsWith('/') ? '' : '/'}${book.coverImage}`,
    description: book.synopsis.tr || book.synopsis.en,
    genre: book.genre,
    offers: [
      {
        '@type': 'Offer',
        price: book.priceGBP.toFixed(2),
        priceCurrency: 'GBP',
        availability: book.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        url: pageUrl,
        seller: {
          '@type': 'Organization',
          name: 'PENNA BOOKS London',
        },
      },
      {
        '@type': 'Offer',
        price: book.priceTRY.toFixed(2),
        priceCurrency: 'TRY',
        availability: book.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        url: pageUrl,
        seller: {
          '@type': 'Organization',
          name: 'PENNA BOOKS Istanbul',
        },
      },
    ],
    aggregateRating: book.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: book.rating,
          reviewCount: book.reviewCount || 1,
          bestRating: '5',
          worstRating: '1',
        }
      : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 5. Breadcrumb List Schema
 */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `https://pennabooks.com${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 6. FAQ Page Schema
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQJsonLd({ items }: { items: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * 7. Combined Global JSON-LD Component for Root Layout
 */
export function GlobalJsonLd() {
  return (
    <>
      <OrganizationJsonLd />
      <LocalBusinessJsonLd />
      <WebSiteJsonLd />
    </>
  );
}
