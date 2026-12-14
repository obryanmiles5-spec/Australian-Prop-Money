import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { FAQS } from '@/lib/products';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'FAQ & Legal Compliance Guidelines',
  description: 'Answers to common questions about Prop Money Australia, Euro & UK legality under RBA, ECB, and Bank of England guidelines, shipping, and studio use.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'prop money australia faq',
    'is prop money legal in australia',
    'prop money euro legality',
    'prop money uk bank of england rules'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/faq`,
  },
  openGraph: {
    title: 'FAQ & Legal Compliance Guidelines | Australian Prop Money',
    description: 'Answers on RBA, ECB, and Bank of England prop money rules, discreet Australia-wide shipping, and 4K studio usage.',
    url: `${cleanBaseUrl}/faq`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Australian Prop Money FAQ & Compliance Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ & Legal Compliance Guidelines | Australian Prop Money',
    description: 'Answers on RBA, ECB, and Bank of England prop money compliance, shipping, and film usage.',
    images: [defaultOgImage],
  },
};

export default function Page() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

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
        'name': 'FAQ',
        'item': `${cleanBaseUrl}/faq`
      }
    ]
  };

  return (
    <>
      <JsonLd schema={faqSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <ClientPage />
    </>
  );
}
