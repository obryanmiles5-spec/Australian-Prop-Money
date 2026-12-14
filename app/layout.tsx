import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles
import { CartProvider } from '@/context/CartContext';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnalyticsScripts from '@/components/AnalyticsScripts';
import DeferredClientOverlays from '@/components/DeferredClientOverlays';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

function cleanSearchConsoleId(id: string | undefined): string {
  if (!id) return '';
  const match = id.match(/content=["']([a-zA-Z0-9_\-]+)["']/);
  if (match) return match[1];
  return id.replace(/<[^>]*>/g, '').trim();
}

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

const rawSearchConsoleId = process.env.NEXT_PUBLIC_SEARCH_CONSOLE_ID;
const searchConsoleId = rawSearchConsoleId ? cleanSearchConsoleId(rawSearchConsoleId) : undefined;

import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(cleanBaseUrl),
  title: {
    default: 'Australian Prop Money | Prop Money Australia, Euro & UK',
    template: '%s | Australian Prop Money'
  },
  description: 'Shop RBA-compliant Prop Money Australia ($10–$100 AUD), Prop Money Euro, and Prop Money UK for film, TV, music videos, and photography. Fast AU dispatch.',
  keywords: [
    // Primary Category Index Keywords (Priority Order)
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'buy prop money euro',
    'buy prop money uk',
    'euro prop money australia',
    'uk prop money australia',
    'british pound prop money',
    'realistic prop money euro',
    'realistic prop money uk',
    'ecb compliant prop money euro',
    'bank of england prop money uk',

    // Core User Injected High-Intent Keywords
    'is prop money legal in australia',
    'rba prop money reproduction rules',
    'reserve bank of australia prop money guidelines',
    'counterfeit vs prop money australia',
    'where to buy prop money in australia',
    'legal prop money for film australia',
    'how to get prop money for videos',
    'movie prop money australia',
    'film production prop money sydney',
    'theatre prop money melbourne',
    'prop cash for music videos australia',
    'cashier training prop money australia',
    'photography prop money aud',
    'tv production money props brisbane',
    'prank prop money australia',
    'prop 100 dollar note australia',
    'prop 50 dollar note australia',
    'prop 20 dollar note aud',
    'australian 100 dollar prop notes',
    'new series 100 aud prop money',
    'prop money 10000 stack aud',
    'full print prop money aud',
    'double sided prop money australia',
    'blank filler prop money stacks australia',
    'buy prop money australia',
    'australian prop money for sale',
    'prop money aud',
    'australian dollar prop notes',
    'realistic prop money australia',
    'buy fake australian money props',
    'prop money australia next day delivery',
    'prop money australia afterpay',
    'cheap prop money australia',
    'wholesale prop money australia',
    'prop money bundle australia',
    'counterfeit',
    'counterfeit money',
    'cash counterfeit',
    'fake money counterfeit',
    'counterfeit money australia',

    // Primary High-Volume Search Keywords
    'australian prop money',
    'prop money australia',
    'prop australian money',
    'fake australian money prop',
    'realistic fake money australia',
    'au prop money',
    'aus prop money',
    'prop money au',
    'australian fake money',
    'fake money australia',
    'props money',
    'australia fake money',
    'best fake money',
    'prop money buy online',
    
    // Counterfeit/Detector Related (Educational/Legal context)
    'counterfeit australian currency',
    'counterfeit money detector australia',
    'counterfeit money in australia',
    'fake money detector',
    'fake note australia',
    'fake notes australia',
    'counterfeit money tester',
    'fake cash detector',

    // Specific Items & Denominations
    'fake $100 australia',
    '$100 prop money',
    'fake $100 notes australia',
    'fake $50 notes australia',
    'fake $20 notes australia',
    'fake $10 notes australia',
    '100 AUD prop notes',
    '50 AUD prop notes',
    '20 AUD prop notes',
    '10 AUD prop notes',
    'old design australian prop money',
    'new design australian prop notes',
    'australian polymer prop cash',
    '1 1 prop money',
    'fake money print',
    'prop american money',
    'fake us dollars',
    '100 USD prop cash',

    // City & Location Search Keywords
    'prop money sydney',
    'prop money melbourne',
    'prop money brisbane',
    'prop money perth',
    'prop money adelaide',
    'prop money gold coast',
    'prop money Canberra',

    // Production & Use-Case Keywords
    'film prop money australia',
    'tv show prop cash',
    'music video prop money',
    'photography prop notes',
    'theatre prop money australia',
    'training prop money australia',
    'casino prop money australia',
    'heist scene prop cash',
    'bulk prop money wholesale australia',
    'full print prop money stacks',

    // Legality & Compliance Queries
    'RBA compliant prop money',
    'non-negotiable prop cash australia',
    'Reserve Bank of Australia prop money rules'
  ],
  authors: [{ name: 'Australian Prop Money Specialist' }],
  creator: 'Australian Prop Money',
  publisher: 'Australian Prop Money',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  verification: {
    google: searchConsoleId || 'rrCPhA4xaJmRhlVmKy3oo6aKP4rYE3Wa5QLwS3SEV04',
  },
  openGraph: {
    title: 'Australian Prop Money | Prop Money Australia, Euro & UK',
    description: 'Camera-ready RBA-compliant Prop Money Australia ($10–$100 AUD), Prop Money Euro, and Prop Money UK for film, TV, and photography. Fast shipping nationwide.',
    url: cleanBaseUrl,
    siteName: 'Australian Prop Money',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Australian Prop Money — Prop Money Australia, Prop Money Euro & Prop Money UK',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Australian Prop Money | Prop Money Australia, Euro & UK',
    description: 'Camera-ready RBA-compliant Prop Money Australia, Prop Money Euro, and Prop Money UK for film, TV, and photography. Fast AU dispatch.',
    images: [defaultOgImage],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${cleanBaseUrl}/#organization`,
  'name': 'Australian Prop Money',
  'alternateName': 'APM Prop Studios',
  'slogan': 'Prop Money Australia • Prop Money Euro • Prop Money UK',
  'description': 'Official studio supplier of Prop Money Australia, Prop Money Euro, and Prop Money UK for film, television, theatre, photography, and training.',
  'foundingDate': '2021',
  'areaServed': ['AU', 'GB', 'EU'],
  'knowsAbout': ['Prop Money Australia', 'Prop Money Euro', 'Prop Money UK'],
  'taxID': '50 181 247 291',
  'url': cleanBaseUrl,
  'logo': {
    '@type': 'ImageObject',
    'url': `${cleanBaseUrl}/icon.svg`
  },
  'contactPoint': {
    '@type': 'ContactPoint',
    'telephone': '+61 480 802 872',
    'contactType': 'customer service',
    'email': 'info@australianpropmoney.org',
    'areaServed': 'AU',
    'availableLanguage': 'en'
  },
  'sameAs': [
    'https://www.facebook.com/australianpropmoney',
    'https://www.instagram.com/australianpropmoney',
    'https://tiktok.com/@australianpropmoney'
  ]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': 'Australian Prop Money',
  'alternateName': 'Prop Money Australia, Prop Money Euro & Prop Money UK',
  'url': cleanBaseUrl,
  'potentialAction': {
    '@type': 'SearchAction',
    'target': {
      '@type': 'EntryPoint',
      'urlTemplate': `${cleanBaseUrl}/shop?search={search_term_string}`
    },
    'query-input': 'required name=search_term_string'
  }
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['Store', 'LocalBusiness'],
  'name': 'Australian Prop Money',
  '@id': `${cleanBaseUrl}/#localbusiness`,
  'image': defaultOgImage,
  'logo': `${cleanBaseUrl}/icon.svg`,
  'taxID': '50 181 247 291',
  'url': cleanBaseUrl,
  'telephone': '+61480802872',
  'email': 'info@australianpropmoney.org',
  'priceRange': '$$',
  'currenciesAccepted': 'AUD, EUR, GBP',
  'paymentAccepted': 'Bank Transfer, PayID, Cryptocurrency',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': 'George Street',
    'addressLocality': 'Sydney',
    'addressRegion': 'NSW',
    'postalCode': '2000',
    'addressCountry': 'AU'
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': -33.8688,
    'longitude': 151.2093
  },
  'areaServed': [
    { '@type': 'Country', 'name': 'Australia' },
    { '@type': 'City', 'name': 'Sydney' },
    { '@type': 'City', 'name': 'Melbourne' },
    { '@type': 'City', 'name': 'Brisbane' },
    { '@type': 'City', 'name': 'Perth' },
    { '@type': 'City', 'name': 'Adelaide' },
    { '@type': 'City', 'name': 'Canberra' },
    { '@type': 'City', 'name': 'Gold Coast' }
  ],
  'sameAs': [
    'https://www.facebook.com/australianpropmoney',
    'https://www.instagram.com/australianpropmoney',
    'https://tiktok.com/@australianpropmoney'
  ],
  'openingHoursSpecification': {
    '@type': 'OpeningHoursSpecification',
    'dayOfWeek': [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday'
    ],
    'opens': '09:00',
    'closes': '18:00'
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en-AU" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} overflow-x-clip`}>
      <body suppressHydrationWarning className="bg-white text-black min-h-screen flex flex-col overflow-x-clip">
        <JsonLd schema={organizationSchema} />
        <JsonLd schema={localBusinessSchema} />
        <JsonLd schema={websiteSchema} />
        <CartProvider>
          <AnalyticsScripts />
          <AnnouncementBar />
          <Header />
          <main className="flex-1 overflow-x-clip">
            {children}
          </main>
          <DeferredClientOverlays />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}


