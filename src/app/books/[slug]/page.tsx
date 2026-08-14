import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { Metadata } from 'next';
import { books } from '../../../data/books';
import { BookDetailClient } from '../../store/[id]/BookDetailClient';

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

  return {
    title: `${book.title.tr} | PENNA BOOKS`,
    description: `${book.synopsis.tr.slice(0, 150)}...`,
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

  return <BookDetailClient book={book} relatedBooks={relatedBooks} />;
}
