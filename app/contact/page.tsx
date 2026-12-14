import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'Contact Our Prop Studio',
  description: 'Contact Australian Prop Money in Sydney for order support, custom Prop Money Australia, Euro & UK studio quotes, and express courier dispatch.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'contact australian prop money',
    'custom prop money orders australia'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/contact`,
  },
  openGraph: {
    title: 'Contact Our Prop Studio | Australian Prop Money',
    description: 'Get in touch with our Sydney studio desk for Prop Money Australia, Prop Money Euro, and Prop Money UK orders or production quotes.',
    url: `${cleanBaseUrl}/contact`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Contact Australian Prop Money Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Our Prop Studio | Australian Prop Money',
    description: 'Direct Sydney studio support for Prop Money Australia, Prop Money Euro, and Prop Money UK orders and quotes.',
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
        'name': 'Contact Us',
        'item': `${cleanBaseUrl}/contact`
      }
    ]
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Contact Australian Prop Money',
    'description': 'Direct studio phone line, contact email, and WhatsApp rapid response desk for Australian prop currency orders.',
    'url': `${cleanBaseUrl}/contact`,
    'mainEntity': {
      '@type': 'Organization',
      'name': 'Australian Prop Money',
      'telephone': '+61 480 802 872',
      'email': 'info@australianpropmoney.org',
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': '+61 480 802 872',
        'contactType': 'customer support',
        'availableLanguage': 'English'
      }
    }
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={contactSchema} />
      <ClientPage />
    </>
  );
}
