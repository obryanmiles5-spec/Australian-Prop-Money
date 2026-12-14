import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Sparkles, ShieldAlert, ArrowRight, Film, Star, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, CATEGORIES, Product } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import JsonLd from '@/components/JsonLd';
import CategoryDescription from '@/components/CategoryDescription';
import { getBaseUrl, getDefaultOgImage, toAbsoluteUrl } from '@/lib/seo';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return [
    { category: 'prop-money-australia' },
    { category: 'prop-money-euro' },
    { category: 'prop-money-uk' }
  ];
}

const CATEGORY_META: Record<string, {
  title: string;
  description: string;
  h1: string;
  lead: string;
  keywords: string[];
}> = {
  'prop-money-australia': {
    title: 'Prop Money Australia (AUD Notes)',
    description: 'Shop camera-ready Prop Money Australia ($10–$100 AUD old and new series) printed on non-glare matte paper under RBA guidelines. Fast AU dispatch.',
    h1: 'Prop Money Australia',
    lead: 'Shop camera-ready Prop Money Australia ($10–$100 AUD old and new series) crafted on non-glare matte paper under Reserve Bank of Australia guidelines for film and Screen Australia-calibre shoots.',
    keywords: [
      'prop money australia',
      'australian prop money',
      'prop 100 dollar note australia',
      'prop 50 dollar note australia',
      'prop 20 dollar note aud',
      'prop 10 dollar note australia',
      'new series 100 aud prop money',
      'old series australian prop money',
      'buy fake australian money props'
    ]
  },
  'prop-money-euro': {
    title: 'Prop Money Euro (€5–€500 Notes)',
    description: 'Order realistic Prop Money Euro (€5–€500 studio banknotes) printed on non-reflective matte paper aligned with ECB standards for film and TV shoots.',
    h1: 'Prop Money Euro',
    lead: 'Order realistic Prop Money Euro (€5–€500 studio banknotes) printed on non-reflective matte paper aligned with European Central Bank standards for international cinema and IMDb-featured dramas.',
    keywords: [
      'prop money euro',
      'euro prop money australia',
      'fake euro notes for film',
      'movie prop euro cash',
      'stage euro banknotes'
    ]
  },
  'prop-money-uk': {
    title: 'Prop Money UK (£5–£50 GBP Notes)',
    description: 'Source studio-grade Prop Money UK (£5–£50 British Pound Sterling replica stacks) following Bank of England rules for television and stage shoots.',
    h1: 'Prop Money UK',
    lead: 'Source studio-grade Prop Money UK (£5–£50 British Pound Sterling replica stacks) following Bank of England banknote rules for television and BFI stage productions.',
    keywords: [
      'prop money uk',
      'uk prop money australia',
      'british pound prop money',
      'fake gbp banknotes for film',
      'movie prop sterling notes'
    ]
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category];
  
  if (!meta) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    };
  }

  const cleanBase = getBaseUrl();
  const categoryUrl = `${cleanBase}/shop/${category}`;
  const catObj = CATEGORIES.find((c) => c.id === category);
  const ogImg = catObj?.image ? toAbsoluteUrl(catObj.image) : getDefaultOgImage();

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: categoryUrl,
    },
    openGraph: {
      title: `${meta.title} | Australian Prop Money`,
      description: meta.description,
      url: categoryUrl,
      type: 'website',
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: meta.h1,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} | Australian Prop Money`,
      description: meta.description,
      images: [ogImg],
    }
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const meta = CATEGORY_META[category];

  if (!meta) {
    notFound();
  }

  const cleanBase = getBaseUrl();
  const categoryUrl = `${cleanBase}/shop/${category}`;

  const categoryProducts = PRODUCTS.filter((p) => p.category === category);

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': cleanBase
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Shop',
        'item': `${cleanBase}/shop`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': meta.h1,
        'item': categoryUrl
      }
    ]
  };

  // Collection & ItemList Schema
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': meta.h1,
    'description': meta.description,
    'url': categoryUrl,
    'mainEntity': {
      '@type': 'ItemList',
      'numberOfItems': categoryProducts.length,
      'itemListElement': categoryProducts.map((p, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'url': `${cleanBase}/product/${p.id}`,
        'name': p.name,
        'image': toAbsoluteUrl(p.image)
      }))
    }
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={collectionSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in" id="category-page-container">
        
        {/* Breadcrumb Navigation Bar */}
        <nav aria-label="Breadcrumb" className="text-xs font-mono uppercase tracking-wider text-gray-400">
          <ol className="flex items-center gap-2 flex-wrap">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/shop" className="hover:text-black transition-colors">Shop</Link>
            </li>
            <li>/</li>
            <li className="text-black font-bold" aria-current="page">
              {meta.h1}
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-gold/10 text-gold-dark px-3.5 py-1.5 rounded-full text-[10px] uppercase font-mono tracking-widest font-bold border border-gold/20">
            <Sparkles className="w-3.5 h-3.5" />
            Verified RBA Compliance Standards
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-black tracking-tight">
            {meta.h1}
          </h1>
          <CategoryDescription
            categoryId={category}
            className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed"
          />
        </div>

        {/* Legal Disclaimer Box */}
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs text-yellow-800 leading-relaxed max-w-7xl mx-auto">
          <ShieldAlert className="w-5 h-5 text-gold shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Legality Disclaimer:</strong> All currency replicas displayed are strictly for artistic, cinematic, training, and promotional media. They incorporate prominent, un-erasable legal disclaimers stating &quot;NOT LEGAL TENDER&quot;, cannot be mistaken for genuine currency, and are printed on fine matte paper (not genuine polymer).
          </p>
        </div>

        {/* Category Navigation Bar (Clean URLs) */}
        <div className="max-w-7xl mx-auto bg-gray-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 w-full" id="clean-category-links">
            <Link
              href="/shop"
              className="px-4 py-3 min-h-[48px] inline-flex items-center justify-center rounded-xl text-xs uppercase tracking-widest font-bold transition-all bg-white hover:bg-gray-100 text-gray-600 border border-gray-200/60"
            >
              All Props
            </Link>
            {[
              { id: 'prop-money-australia', label: 'Prop Money Australia' },
              { id: 'prop-money-euro', label: 'Prop Money Euro' },
              { id: 'prop-money-uk', label: 'Prop Money UK' }
            ].map((cat) => (
              <Link
                key={cat.id}
                href={`/shop/${cat.id}`}
                className={`px-4 py-3 min-h-[48px] inline-flex items-center justify-center rounded-xl text-xs uppercase tracking-widest font-bold transition-all ${
                  category === cat.id
                    ? 'bg-black text-white'
                    : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200/60'
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>

          <span className="text-[11px] font-mono text-gray-400">
            {categoryProducts.length} {categoryProducts.length === 1 ? 'Product' : 'Products'} Available
          </span>
        </div>

        {/* Product Grid or Studio Order Callout */}
        <div className="space-y-4 max-w-7xl mx-auto">
          <h2 className="sr-only">{meta.h1} Inventory</h2>
          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="category-product-grid">
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="bg-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 text-center space-y-5 shadow-xl">
              <span className="inline-block text-[10px] font-mono uppercase tracking-[0.25em] text-gold font-bold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full">
                Custom Studio &amp; Production Runs
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light">
                {meta.h1} — Made to Production Spec
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
                International currency series ({meta.h1}) are printed to order for film, television, theatre, and commercial art departments. Submit your denomination and stack quantities for fast studio dispatch.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/wholesale"
                  className="bg-gold hover:bg-gold-light text-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors"
                >
                  Request Studio Quote
                </Link>
                <Link
                  href="/shop/prop-money-australia"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/15 px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors"
                >
                  Browse Prop Money Australia
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Cross Category Linking Hub */}
        <div className="pt-12 border-t border-gray-100 max-w-7xl mx-auto">
          <h2 className="text-xl font-serif font-light text-black mb-6 text-center">
            Explore Other Production Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6">
            {CATEGORIES.filter((c) => c.id !== category).map((otherCat) => (
              <div
                key={otherCat.id}
                className="group p-6 rounded-2xl border border-gray-200 bg-white hover:border-gold hover:shadow-md transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-lg text-black group-hover:text-gold transition-colors">
                    <Link href={`/shop/${otherCat.id}`} className="hover:text-gold transition-colors">
                      {otherCat.name}
                    </Link>
                  </h3>
                  <CategoryDescription
                    categoryId={otherCat.id}
                    className="text-xs text-gray-500 leading-relaxed"
                  />
                </div>
                <Link
                  href={`/shop/${otherCat.id}`}
                  aria-label={`Explore ${otherCat.name}`}
                  className="w-10 h-10 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-500 group-hover:text-gold group-hover:border-gold/30 transition-colors shrink-0 mt-1"
                >
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
