import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { PRODUCTS } from '@/lib/products';
import { getBaseUrl, getDefaultOgImage, toAbsoluteUrl } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'Shop Prop Money Australia, Euro & UK',
  description: 'Shop camera-ready Prop Money Australia ($10–$100 AUD), Prop Money Euro, and Prop Money UK studio banknotes engineered with non-glare matte prints.',
    keywords: [
    'shop australian prop money',
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'buy prop money australia',
    'australian prop money for sale',
    'fake australian money prop',
    'realistic fake money australia online',
    'australian counterfeit money for sale',
    'prop money shop sydney',
    'prop money melbourne',
    'au prop money store',
    'aus prop money shop',
    'buy fake $100 notes australia',
    'buy fake $50 notes australia',
    'wholesale prop cash australia'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/shop`,
  },
  openGraph: {
    title: 'Shop Prop Money Australia, Euro & UK | Australian Prop Money',
    description: 'Browse RBA, ECB, and Bank of England compliant Prop Money Australia, Prop Money Euro, and Prop Money UK studio stacks.',
    url: `${cleanBaseUrl}/shop`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Shop Prop Money Australia, Prop Money Euro & Prop Money UK Catalog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shop Prop Money Australia, Euro & UK | Australian Prop Money',
    description: 'Browse camera-ready Prop Money Australia, Prop Money Euro, and Prop Money UK studio banknotes.',
    images: [defaultOgImage],
  },
};

interface ShopPageProps {
  searchParams?: Promise<{
    category?: string;
    denom?: string;
    search?: string;
    q?: string;
  }>;
}

export default async function Page({ searchParams }: ShopPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const rawCategory = (resolvedParams.category || 'all').trim();
  const initialCategory = rawCategory === 'australian-notes' ? 'prop-money-australia' : rawCategory;
  const initialDenom = (resolvedParams.denom || 'all').trim();
  const initialSearch = (resolvedParams.search || resolvedParams.q || '').trim();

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
        'name': 'Shop',
        'item': `${cleanBaseUrl}/shop`
      }
    ]
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'Prop Money Australia, Prop Money Euro & Prop Money UK Catalog',
    'description': 'Complete inventory of RBA, ECB, and Bank of England compliant Prop Money Australia, Prop Money Euro, and Prop Money UK notes for film and television.',
    'url': `${cleanBaseUrl}/shop`,
    'mainEntity': {
      '@type': 'ItemList',
      'numberOfItems': PRODUCTS.length,
      'itemListElement': PRODUCTS.map((p, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'url': `${cleanBaseUrl}/product/${p.id}`,
        'name': p.name,
        'image': toAbsoluteUrl(p.image)
      }))
    }
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={collectionSchema} />
      <ClientPage
        key={`${initialCategory}:${initialDenom}:${initialSearch}`}
        initialCategory={initialCategory}
        initialDenom={initialDenom}
        initialSearch={initialSearch}
      />
    </>
  );
}
