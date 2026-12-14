import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'Wholesale & Bulk Studio Prop Money',
  description: 'Order bulk Prop Money Australia, Prop Money Euro, and Prop Money UK stacks for heist, vault, and film studio productions with express AU dispatch.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'wholesale prop money australia',
    'wholesale prop money euro',
    'wholesale prop money uk',
    'bulk prop money australia',
    'bulk production prop cash',
    'bulk prop money stack australia',
    'prop money supplier wholesale sydney'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/wholesale`,
  },
  openGraph: {
    title: 'Wholesale & Bulk Studio Prop Money | Australian Prop Money',
    description: 'Order bulk Prop Money Australia, Prop Money Euro, and Prop Money UK stacks for film and television productions.',
    url: `${cleanBaseUrl}/wholesale`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Wholesale Prop Money Australia, Prop Money Euro & Prop Money UK Bundles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wholesale & Bulk Studio Prop Money | Australian Prop Money',
    description: 'Order bulk Prop Money Australia, Prop Money Euro, and Prop Money UK stacks for large-scale film and TV productions.',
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
        'name': 'Wholesale & Bulk Production',
        'item': `${cleanBaseUrl}/wholesale`
      }
    ]
  };

  const wholesaleSchema = {
    '@context': 'https://schema.org',
    '@type': 'WholesaleStore',
    'name': 'Australian Prop Money Wholesale',
    'image': defaultOgImage,
    'description': 'Bulk procurement and master stack dispatch for Prop Money Australia, Prop Money Euro, and Prop Money UK across film studios, TV productions, and theatrical releases.',
    'url': `${cleanBaseUrl}/wholesale`,
    'telephone': '+61 480 802 872',
    'email': 'info@australianpropmoney.org',
    'priceRange': '$$$'
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={wholesaleSchema} />
      <ClientPage />
    </>
  );
}
