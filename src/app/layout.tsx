import type { Metadata, Viewport } from 'next';
import { Cinzel, Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/globals.css';
import { Providers } from './providers';
import { TopBar, Header, Footer } from '../components/layout';
import { CartDrawer } from '../components/store/CartDrawer';
import { GlobalJsonLd } from '../components/seo/JsonLd';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-serif',
  display: 'swap',
});


const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0d14',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://pennabooks.com'),
  title: {
    default: 'PENNA BOOKS | London & Istanbul Prestige Publishing House & Bookstore',
    template: '%s | PENNA BOOKS',
  },
  description:
    'Prestige independent publishing house and bookstore uniting London editorial mastery with timeless bookcraft. 140+ countries global distribution, 100% author royalties, and collector-grade editions.',
  keywords: [
    'London Book Publisher',
    'Bookstore London',
    'Prestige Publishing House',
    'Kitap Yayıncılığı',
    'Amazon KDP UK',
    'Mayfair Publisher',
    'Nişantaşı Kitabevi',
    'Author Royalties',
    'Bespoke Book Binding',
    'PENNA BOOKS',
  ],
  authors: [{ name: 'PENNA BOOKS Editorial Board', url: 'https://pennabooks.com' }],
  creator: 'PENNA BOOKS London & Istanbul',
  publisher: 'PENNA BOOKS',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    alternateLocale: ['tr_TR'],
    url: 'https://pennabooks.com',
    siteName: 'PENNA BOOKS',
    title: 'PENNA BOOKS | London & Istanbul Prestige Publishing House & Bookstore',
    description:
      'Uniting London editorial refinement and Mayfair craftsmanship with global distribution across 140+ countries. Retain 100% of your royalties.',
    images: [
      {
        url: '/logo/penna-logo-full.svg',
        width: 1200,
        height: 630,
        alt: 'PENNA BOOKS - London & Istanbul Prestige Publishing House',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PENNA BOOKS | London & Istanbul Prestige Publishing House',
    description:
      'Prestige independent publishing house and bookstore uniting London editorial mastery with timeless bookcraft.',
    images: ['/logo/penna-logo-full.svg'],
  },
  icons: {
    icon: '/logo/penna-crest-gold.svg',
    shortcut: '/logo/penna-crest-gold.svg',
    apple: '/logo/penna-crest-gold.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${cinzel.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="icon" href="/logo/penna-crest-gold.svg" type="image/svg+xml" />
        <GlobalJsonLd />
      </head>
      <body>
        <Providers>
          {/* Accessibility Skip Link */}
          <a href="#main-content" className="skip-to-content-btn">
            Skip to main content / Ana içeriğe atla
          </a>

          {/* Top Bar for contact, shipping alerts, language & currency switchers */}
          <TopBar />

          {/* Main Sticky Header with Mega Menu & Cart Trigger */}
          <Header />

          {/* Main Content Area */}
          <main id="main-content" tabIndex={-1} style={{ outline: 'none' }}>
            {children}
          </main>

          {/* Global Slide-out Shopping Cart Drawer */}
          <CartDrawer />

          {/* Global Prestige Footer */}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
