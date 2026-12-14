import { Metadata } from 'next';
import ClientPage from './ClientPage';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS } from '@/lib/products';
import { getBaseUrl, getDefaultOgImage, toAbsoluteUrl } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'Production Journal & Compliance Guides',
  description: 'Read studio lighting tips, film prop guides, and RBA, ECB & Bank of England compliance rules for Prop Money Australia, Euro, and UK banknotes.',
  keywords: [
    'prop money australia',
    'prop money euro',
    'prop money uk',
    'australian prop money journal',
    'prop money legality australia',
    'RBA prop money rules',
    'Crimes Currency Act 1981 prop money',
    'where to buy realistic australian prop money',
    'how to age prop money for film',
    'old vs new australian dollar prop notes',
    'prop money for music videos sydney',
    'ecb prop money euro guidelines',
    'bank of england prop money uk rules'
  ],
  alternates: {
    canonical: `${cleanBaseUrl}/blog`,
  },
  openGraph: {
    title: 'Production Journal & Compliance Guides | Australian Prop Money',
    description: 'Studio lighting tips, film prop guides, and RBA, ECB & Bank of England compliance rules for Prop Money Australia, Euro, and UK.',
    url: `${cleanBaseUrl}/blog`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Australian Prop Money Production Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Production Journal & Compliance Guides | Australian Prop Money',
    description: 'Studio lighting tips and compliance breakdowns for Prop Money Australia, Prop Money Euro, and Prop Money UK.',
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
        'name': 'Journal & Compliance',
        'item': `${cleanBaseUrl}/blog`
      }
    ]
  };

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    'name': 'Australian Prop Money Journal — Prop Money Australia, Euro & UK Guides',
    'description': 'Production guides, film set lighting tips, and RBA, ECB, and Bank of England compliance breakdowns for Prop Money Australia, Prop Money Euro, and Prop Money UK.',
    'url': `${cleanBaseUrl}/blog`,
    'blogPost': BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      'headline': post.title,
      'description': post.excerpt,
      'url': `${cleanBaseUrl}/blog/${post.id}`,
      'datePublished': post.date,
      'image': toAbsoluteUrl(post.image)
    }))
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={blogSchema} />
      <ClientPage />
    </>
  );
}
