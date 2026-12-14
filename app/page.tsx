import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { FAQS, PRODUCTS } from '@/lib/products';
import { getBaseUrl, getDefaultOgImage, toAbsoluteUrl } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: {
    absolute: 'Australian Prop Money | Prop Money Australia, Euro & UK',
  },
  description: 'Buy RBA-compliant Prop Money Australia ($10–$100 AUD), Prop Money Euro, and Prop Money UK for film, TV, music videos, and training. Fast AU delivery.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'buy prop money euro',
    'buy prop money uk',
    'euro prop money',
    'uk prop money',
    'british pound prop money',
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
    'australian prop money',
    'prop money australia',
    'prop australian money',
    'fake australian money prop',
    'au prop money',
    'prop money au'
  ],
  alternates: {
    canonical: cleanBaseUrl,
  },
  openGraph: {
    title: 'Australian Prop Money | Prop Money Australia, Euro & UK',
    description: 'Buy camera-ready RBA-compliant Prop Money Australia, Prop Money Euro, and Prop Money UK for film, TV, music videos, and photography.',
    url: cleanBaseUrl,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Prop Money Australia, Prop Money Euro & Prop Money UK Stacks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Australian Prop Money | Prop Money Australia, Euro & UK',
    description: 'Buy camera-ready RBA-compliant Prop Money Australia, Prop Money Euro, and Prop Money UK for film, TV, music videos, and photography.',
    images: [defaultOgImage],
  },
};

export default function Page() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.slice(0, 6).map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  const featuredIds = [
    '100-aud-new-prop-money',
    '50-euro-prop-money',
    '50-gbp-prop-money',
    '50-aud-new-prop-money',
    '100-euro-prop-money',
    '20-gbp-prop-money',
    '20-aud-new-prop-money',
    '20-euro-prop-money',
  ];
  const featuredProducts = featuredIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  const featuredItemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Featured Prop Collections — Australia, Euro & UK',
    'numberOfItems': featuredProducts.length,
    'itemListElement': featuredProducts.map((p, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'url': `${cleanBaseUrl}/product/${p.id}`,
      'name': p.name,
      'image': toAbsoluteUrl(p.image)
    }))
  };

  const categoryListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Prop Money Australia, Prop Money Euro & Prop Money UK Categories',
    'numberOfItems': 3,
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'url': `${cleanBaseUrl}/shop/prop-money-australia`,
        'name': 'Prop Money Australia'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'url': `${cleanBaseUrl}/shop/prop-money-euro`,
        'name': 'Prop Money Euro'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'url': `${cleanBaseUrl}/shop/prop-money-uk`,
        'name': 'Prop Money UK'
      }
    ]
  };

  return (
    <>
      <JsonLd schema={faqSchema} />
      <JsonLd schema={featuredItemListSchema} />
      <JsonLd schema={categoryListSchema} />
      <ClientPage />
    </>
  );
}
