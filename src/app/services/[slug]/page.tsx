import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { publishingServices, PublishingService } from '../../../data/services';
import { ServiceDetailClient } from './ServiceDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return publishingServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = publishingServices.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return {
      title: 'Hizmet Bulunamadı | PENNA BOOKS',
      description: 'Aradığınız prestij yayıncılık hizmeti bulunamadı.',
    };
  }

  return {
    title: `${service.title.tr} | PENNA BOOKS`,
    description: `${service.shortDescription.tr} - Mayfair & Nişantaşı Prestij Yayıncılık.`,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = publishingServices.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = publishingServices.filter((s) => s.id !== service.id).slice(0, 3);

  return <ServiceDetailClient service={service} otherServices={otherServices} />;
}
