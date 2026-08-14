import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { books } from '../../../data/books';
import { BookDetailClient } from './BookDetailClient';
import { BookJsonLd, BreadcrumbJsonLd } from '../../../components/seo';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  for (const book of books) {
    params.push({ id: book.id });
    if (book.slug && book.slug !== book.id) {
      params.push({ id: book.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const book = books.find((b) => b.id === id || b.slug === id);

  if (!book) {
    return {
      title: 'Eser Bulunamadı | PENNA BOOKS',
      description: 'Aradığınız prestij kitap bulunamadı.',
    };
  }

  const title = `${book.title.tr} (${book.title.en}) | ${book.author}`;
  const description = `${book.synopsis.tr.slice(0, 150)}... PENNA BOOKS London & Istanbul.`;

  return {
    title: `${book.title.tr} | PENNA BOOKS`,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: book.coverImage,
          width: 800,
          height: 1200,
          alt: book.title.tr,
        },
      ],
    },
  };
}

export default async function BookDetailPage({ params }: Props) {
  const { id } = await params;
  const book = books.find((b) => b.id === id || b.slug === id);

  if (!book) {
    notFound();
  }

  // Related books from same genre or top rated
  const relatedBooks = books
    .filter((b) => b.id !== book.id && (b.genre === book.genre || b.isFeatured))
    .slice(0, 4);

  const breadcrumbs = [
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Mağaza', url: '/store' },
    { name: book.title.tr, url: `/store/${book.id}` },
  ];

  return (
    <>
      <BookJsonLd book={book} url={`https://pennabooks.com/store/${book.id}`} />
      <BreadcrumbJsonLd items={breadcrumbs} />
      <BookDetailClient book={book} relatedBooks={relatedBooks} />
    </>
  );
}

