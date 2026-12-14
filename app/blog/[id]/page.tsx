import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ShieldCheck } from 'lucide-react';
import { BLOG_POSTS, PRODUCTS } from '@/lib/products';
import JsonLd from '@/components/JsonLd';
import { getBaseUrl, getDefaultOgImage, stripBrandSuffix, toAbsoluteUrl } from '@/lib/seo';

interface Props {
  params: Promise<{ id: string }>;
}

function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = /^https?:\/\//i.test(href);
      if (isExternal) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-dark font-semibold underline hover:text-black transition-colors"
          >
            {label}
          </a>
        );
      }
      return (
        <Link
          key={idx}
          href={href}
          className="text-gold-dark font-semibold underline hover:text-black transition-colors"
        >
          {label}
        </Link>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-black">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

function renderArticleBody(markdown: string): React.ReactNode[] {
  const lines = markdown.split(/\r?\n/);
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      nodes.push(
        <h2 key={`h2-${i}`} className="font-serif text-xl sm:text-2xl font-bold text-black mt-8 mb-4 border-b pb-2">
          {renderInlineMarkdown(trimmed.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      nodes.push(
        <h3 key={`h3-${i}`} className="font-serif text-lg sm:text-xl font-bold text-black mt-6 mb-3">
          {renderInlineMarkdown(trimmed.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('- ')) {
      const items: string[] = [];
      const startIdx = i;
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      nodes.push(
        <ul key={`ul-${startIdx}`} className="list-disc pl-6 space-y-2 text-gray-700">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      const startIdx = i;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      nodes.push(
        <ol key={`ol-${startIdx}`} className="list-decimal pl-6 space-y-2 text-gray-700">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    const startIdx = i;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('## ') &&
      !lines[i].trim().startsWith('### ') &&
      !lines[i].trim().startsWith('- ') &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    nodes.push(
      <p key={`p-${startIdx}`} className="text-gray-700 leading-relaxed">
        {renderInlineMarkdown(paraLines.join(' '))}
      </p>
    );
  }

  return nodes;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const post = BLOG_POSTS.find((p) => p.id === id || p.id === decodedId);
  
  if (!post) {
    return {
      title: 'Article Not Found',
      robots: { index: false, follow: false },
    };
  }

  const cleanBase = getBaseUrl();
  const articleUrl = `${cleanBase}/blog/${post.id}`;
  const cleanTitle = stripBrandSuffix(post.seoTitle || post.title);
  const absoluteImg = post.image ? toAbsoluteUrl(post.image) : getDefaultOgImage();
  const rawDesc = (post.metaDescription || post.excerpt || '').trim();
  const metaDesc = rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;

  return {
    title: cleanTitle,
    description: metaDesc,
    keywords: [
      'prop money australia',
      'prop money euro',
      'prop money uk',
      'australian prop money',
      post.category.toLowerCase(),
      'movie money australia',
      'RBA prop money rules',
      'film production props australia'
    ],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title: `${cleanTitle} | Australian Prop Money`,
      description: metaDesc,
      url: articleUrl,
      type: 'article',
      publishedTime: post.date,
      authors: ['Australian Prop Money Specialist'],
      images: [
        {
          url: absoluteImg,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanTitle} | Australian Prop Money`,
      description: metaDesc,
      images: [absoluteImg],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const post = BLOG_POSTS.find((p) => p.id === id || p.id === decodedId);

  if (!post) {
    notFound();
  }

  const cleanBase = getBaseUrl();
  const articleUrl = `${cleanBase}/blog/${post.id}`;
  const schemaImg = post.image ? toAbsoluteUrl(post.image) : getDefaultOgImage();
  const plainArticleBody = stripMarkdown(post.content);
  const wordCount = plainArticleBody.split(/\s+/).filter(Boolean).length;

  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': ['BlogPosting', 'Article'],
    'headline': post.title,
    'description': post.metaDescription || post.excerpt,
    'articleSection': post.category,
    'image': [schemaImg],
    'datePublished': post.date,
    'dateModified': post.date,
    'wordCount': wordCount,
    'author': {
      '@type': 'Organization',
      'name': 'Australian Prop Money',
      'url': cleanBase
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Australian Prop Money',
      'url': cleanBase,
      'logo': {
        '@type': 'ImageObject',
        'url': `${cleanBase}/icon.svg`
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    'articleBody': plainArticleBody
  };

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
        'name': 'Journal & Compliance',
        'item': `${cleanBase}/blog`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': post.title,
        'item': articleUrl
      }
    ]
  };

  const otherPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <JsonLd schema={blogPostSchema} />
      <JsonLd schema={breadcrumbSchema} />
      
      <div className="bg-white min-h-screen py-10 sm:py-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Top Navigation & Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-mono uppercase tracking-wider text-gray-400">
            <ol className="flex items-center gap-2 flex-wrap">
              <li><Link href="/" className="hover:text-black transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link href="/blog" className="hover:text-black transition-colors">Journal</Link></li>
              <li>/</li>
              <li className="text-black font-bold truncate max-w-[280px]" aria-current="page">{post.title}</li>
            </ol>
          </nav>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono uppercase tracking-widest bg-gold/10 text-gold-dark border border-gold/20 font-bold px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {post.date}
              </span>
              <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-black leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans border-l-2 border-gold pl-4 py-1 italic">
              {post.excerpt}
            </p>
          </header>

          {/* Featured Image */}
          {post.image && (
            <div className="relative h-64 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden mb-10 border border-gray-100 shadow-md">
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover" 
                priority
                fetchPriority="high"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Main Body Content */}
          <div className="prose prose-lg max-w-none text-gray-800 space-y-6 leading-relaxed font-sans text-base sm:text-lg">
            {renderArticleBody(post.content)}
          </div>

          {/* Relevant Studio Products Internal Linking Strip */}
          {(() => {
            const lowerText = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
            const targetCategory = lowerText.includes('euro') || lowerText.includes('ecb')
              ? 'prop-money-euro'
              : lowerText.includes('uk') || lowerText.includes('pound') || lowerText.includes('gbp') || lowerText.includes('sterling')
                ? 'prop-money-uk'
                : 'prop-money-australia';
            const relatedProps = PRODUCTS.filter((p) => p.category === targetCategory).slice(0, 3);
            return relatedProps.length > 0 ? (
              <div className="mt-10 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-bold text-black">
                    Recommended Props Mentioned in This Guide
                  </h2>
                  <Link
                    href={`/shop/${targetCategory}`}
                    className="text-xs font-mono uppercase tracking-wider text-gold-dark hover:text-black underline"
                  >
                    View Full Category →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedProps.map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.id}`}
                      className="p-4 rounded-xl border border-gray-100 bg-gray-50/70 hover:border-gold hover:bg-white transition-all flex flex-col justify-between gap-2"
                    >
                      <span className="font-serif font-bold text-sm text-black leading-snug">
                        {item.name}
                      </span>
                      <span className="text-xs font-mono text-gray-600">
                        ${item.price.toFixed(2)} AUD &bull; View Spec →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null;
          })()}

          {/* Call to action card */}
          <div className="mt-12 p-6 sm:p-8 bg-zinc-950 text-white rounded-2xl border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-gold text-xs font-mono uppercase tracking-widest font-bold">
                <ShieldCheck className="w-4 h-4" /> Prop Money Australia &bull; Prop Money Euro &bull; Prop Money UK
              </div>
              <h2 className="font-serif text-xl font-bold text-white">Need Prop Money for Your Next Production?</h2>
              <p className="text-xs text-gray-400 max-w-md">
                Order non-glare, camera-ready Prop Money Australia, Prop Money Euro, and Prop Money UK banknotes with fast nationwide dispatch.
              </p>
            </div>
            <Link 
              href="/shop" 
              className="bg-gold hover:bg-gold-light text-black font-bold uppercase tracking-widest text-xs px-6 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-xl transition-all duration-300 shrink-0 shadow-lg"
            >
              Shop Prop Cash
            </Link>
          </div>

          {/* Related Articles Section */}
          {otherPosts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-gray-100 space-y-6">
              <h2 className="font-serif text-2xl font-bold text-black">
                Related Articles & Production Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.id}`}
                    className="group border border-gray-100 rounded-2xl overflow-hidden bg-white hover:border-gold hover:shadow-md transition-all flex flex-col justify-between p-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">
                        {relatedPost.category}
                      </span>
                      <h3 className="font-serif font-bold text-sm text-black group-hover:text-gold transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono mt-4 block">
                      {relatedPost.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </>
  );
}
