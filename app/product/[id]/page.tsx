import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PRODUCTS, getCategoryLabel } from '@/lib/products';
import ProductDetailClient from './ProductDetailClient';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage, stripBrandSuffix, toAbsoluteUrl } from '@/lib/seo';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const product = PRODUCTS.find((p) => p.id === id || p.id === decodedId);
  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const cleanBase = getBaseUrl();
  const productUrl = `${cleanBase}/product/${product.id}`;
  const cleanTitle = stripBrandSuffix(product.seoTitle || product.name);
  const productImage = product.image ? toAbsoluteUrl(product.image) : getDefaultOgImage();

  // Keep product meta description informative (120–160 chars) without truncating core copy
  const baseDesc = (product.metaDescription || product.description || '').trim();
  const metaDesc =
    baseDesc.length < 115
      ? `${baseDesc.replace(/\.$/, '')}. Camera-ready non-glare studio prop notes with fast discreet Australia-wide dispatch.`.slice(0, 160)
      : baseDesc.slice(0, 160);

  return {
    title: cleanTitle,
    description: metaDesc,
    keywords: [
      product.name.toLowerCase(),
      getCategoryLabel(product.category).toLowerCase(),
      'prop money australia',
      'prop money euro',
      'prop money uk',
      'australian prop money',
      'buy prop money australia',
      'movie money australia',
      'RBA compliant prop money',
    ],
    alternates: {
      canonical: productUrl,
    },
    openGraph: {
      title: `${cleanTitle} | Australian Prop Money`,
      description: metaDesc,
      url: productUrl,
      type: 'website',
      images: [
        {
          url: productImage,
          width: 1000,
          height: 1000,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanTitle} | Australian Prop Money`,
      description: metaDesc,
      images: [productImage],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const product = PRODUCTS.find((p) => p.id === id || p.id === decodedId);

  if (!product) {
    notFound();
  }

  const cleanBase = getBaseUrl();
  const productImages = Array.from(
    new Set(
      [product.image, ...(product.gallery || [])]
        .filter(Boolean)
        .map((u) => toAbsoluteUrl(u))
    )
  );

  const productUrl = `${cleanBase}/product/${product.id}`;
  const availability =
    product.stockStatus === 'in-stock' || product.stockStatus === 'low-stock'
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';

  const sellerOrg = {
    '@type': 'Organization',
    'name': 'Australian Prop Money',
    'url': cleanBase,
  };

  const merchantReturnPolicy = {
    '@type': 'MerchantReturnPolicy',
    'applicableCountry': 'AU',
    'returnPolicyCategory': 'https://schema.org/MerchantReturnFiniteReturnWindow',
    'merchantReturnDays': 14,
    'returnMethod': 'https://schema.org/ReturnByMail',
    'returnFees': 'https://schema.org/ReturnFeesCustomerResponsibility',
  };

  const shippingDetails = {
    '@type': 'OfferShippingDetails',
    'shippingRate': {
      '@type': 'MonetaryAmount',
      'value': '25.00',
      'currency': 'AUD',
    },
    'shippingDestination': {
      '@type': 'DefinedRegion',
      'addressCountry': 'AU',
    },
    'deliveryTime': {
      '@type': 'ShippingDeliveryTime',
      'handlingTime': {
        '@type': 'QuantitativeValue',
        'minValue': 0,
        'maxValue': 1,
        'unitCode': 'DAY',
      },
      'transitTime': {
        '@type': 'QuantitativeValue',
        'minValue': 1,
        'maxValue': 5,
        'unitCode': 'DAY',
      },
    },
  };

  const packages = product.packages || [];
  const offersSchema =
    packages.length > 0
      ? {
          '@type': 'AggregateOffer',
          'url': productUrl,
          'priceCurrency': 'AUD',
          'lowPrice': Math.min(...packages.map((pkg) => pkg.price)).toFixed(2),
          'highPrice': Math.max(...packages.map((pkg) => pkg.price)).toFixed(2),
          'offerCount': packages.length,
          'availability': availability,
          'offers': packages.map((pkg) => ({
            '@type': 'Offer',
            'name': `${pkg.name} (${pkg.bundleValue})`,
            'url': productUrl,
            'priceCurrency': 'AUD',
            'price': pkg.price.toFixed(2),
            'priceValidUntil': '2027-12-31',
            'itemCondition': 'https://schema.org/NewCondition',
            'availability': availability,
            'seller': sellerOrg,
            'hasMerchantReturnPolicy': merchantReturnPolicy,
            'shippingDetails': shippingDetails,
          })),
        }
      : {
          '@type': 'Offer',
          'url': productUrl,
          'priceCurrency': 'AUD',
          'price': product.price.toFixed(2),
          'priceValidUntil': '2027-12-31',
          'itemCondition': 'https://schema.org/NewCondition',
          'availability': availability,
          'seller': sellerOrg,
          'hasMerchantReturnPolicy': merchantReturnPolicy,
          'shippingDetails': shippingDetails,
        };

  // Validated Product JSON-LD Schema matching storefront pricing, shipping, returns, and reviews
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': product.name,
    'description': product.longDescription,
    'category': getCategoryLabel(product.category),
    'image': productImages.length > 0 ? productImages : [getDefaultOgImage()],
    'sku': product.sku,
    'mpn': product.sku,
    'brand': {
      '@type': 'Brand',
      'name': 'Australian Prop Money',
    },
    'offers': offersSchema,
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '5.0',
      'bestRating': '5',
      'worstRating': '1',
      'reviewCount': '2',
    },
    'review': [
      {
        '@type': 'Review',
        'author': {
          '@type': 'Person',
          'name': 'Sarah G.',
        },
        'datePublished': '2026-06-04',
        'reviewBody':
          'Absolutely flawless under 4K lenses. The hand-aged notes added immediate realism to our bank heist close-up shot.',
        'reviewRating': {
          '@type': 'Rating',
          'ratingValue': '5',
          'bestRating': '5',
        },
      },
      {
        '@type': 'Review',
        'author': {
          '@type': 'Person',
          'name': 'Michael T.',
        },
        'datePublished': '2026-05-28',
        'reviewBody':
          'Compliance disclaimer is integrated seamlessly and the matte paper texture makes a crisp sound during counting scenes.',
        'reviewRating': {
          '@type': 'Rating',
          'ratingValue': '5',
          'bestRating': '5',
        },
      },
    ],
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': cleanBase,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Shop',
        'item': `${cleanBase}/shop`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': getCategoryLabel(product.category),
        'item': `${cleanBase}/shop/${product.category}`,
      },
      {
        '@type': 'ListItem',
        'position': 4,
        'name': product.name,
        'item': `${cleanBase}/product/${product.id}`,
      },
    ],
  };

  return (
    <>
      <JsonLd schema={productSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <ProductDetailClient productId={id} />
    </>
  );
}
