import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'About Our Prop Money Studio',
  description: 'Learn about Australian Prop Money, Australia’s specialist studio supplying RBA, ECB, and Bank of England compliant prop currency for film and TV.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'about australian prop money',
    'prop money supplier australia',
    'sydney prop money manufacturer',
    'RBA compliant prop money studio',
    'movie money supplier australia'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/about`,
  },
  openGraph: {
    title: 'About Our Prop Money Studio | Australian Prop Money',
    description: 'Australia’s specialist studio supplying RBA, ECB, and Bank of England compliant Prop Money Australia, Euro, and UK for film and TV.',
    url: `${cleanBaseUrl}/about`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'About Australian Prop Money — Prop Money Australia, Euro & UK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Our Prop Money Studio | Australian Prop Money',
    description: 'Australia’s specialist studio supplying compliant Prop Money Australia, Prop Money Euro, and Prop Money UK for film and TV.',
    images: [defaultOgImage],
  },
};

export default function Page() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': cleanBaseUrl
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'About Us',
        'item': `${cleanBaseUrl}/about`
      }
    ]
  };

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    'name': 'About Australian Prop Money',
    'description': 'Leading supplier of camera-ready, compliant Prop Money Australia, Prop Money Euro, and Prop Money UK replica currency for entertainment productions.',
    'url': `${cleanBaseUrl}/about`,
    'mainEntity': {
      '@type': 'Organization',
      'name': 'Australian Prop Money',
      'url': cleanBaseUrl
    }
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={aboutSchema} />
      <ClientPage />
    </>
  );
}
