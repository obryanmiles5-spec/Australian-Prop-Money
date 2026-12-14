import type { MetadataRoute } from 'next';
import { PRODUCTS, BLOG_POSTS, CATEGORIES } from '@/lib/products';
import { getBaseUrl, toAbsoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const cleanBase = getBaseUrl();
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  }> = [
    { path: '', priority: 1.0, changeFrequency: 'daily' },
    { path: '/shop', priority: 0.95, changeFrequency: 'daily' },
    { path: '/wholesale', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'daily' },
    { path: '/videos', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/faq', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/shipping-policy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/refund-policy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.5, changeFrequency: 'monthly' },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${cleanBase}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${cleanBase}/shop/${category.id}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.9,
    ...(category.image ? { images: [toAbsoluteUrl(category.image)] } : {}),
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => {
    const productImages = Array.from(
      new Set(
        [product.image, ...(product.gallery || [])]
          .filter(Boolean)
          .map((img) => toAbsoluteUrl(img))
      )
    );
    return {
      url: `${cleanBase}/product/${product.id}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
      ...(productImages.length > 0 ? { images: productImages } : {}),
    };
  });

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsedDate = post.date ? new Date(post.date) : now;
    const lastModified = Number.isNaN(parsedDate.getTime()) ? now : parsedDate;
    return {
      url: `${cleanBase}/blog/${post.id}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      ...(post.image ? { images: [toAbsoluteUrl(post.image)] } : {}),
    };
  });

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
