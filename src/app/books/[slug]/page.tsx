import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { books } from '../../../data/books';
import { BookDetailClient } from '../../store/[id]/BookDetailClient';
import { BookJsonLd, BreadcrumbJsonLd } from '../../../components/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug || b.id === slug);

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

export default async function BookSlugPage({ params }: Props) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug || b.id === slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = books
    .filter((b) => b.id !== book.id && (b.genre === book.genre || b.isFeatured))
    .slice(0, 4);

  const breadcrumbs = [
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Mağaza', url: '/store' },
    { name: book.title.tr, url: `/books/${book.slug}` },
  ];

  return (
    <>
      <BookJsonLd book={book} url={`https://pennabooks.com/books/${book.slug}`} />
      <BreadcrumbJsonLd items={breadcrumbs} />
      <BookDetailClient book={book} relatedBooks={relatedBooks} />
    </>
  );
}

