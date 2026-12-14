import { NextResponse } from 'next/server';
import { BLOG_POSTS } from '@/lib/products';
import { escapeXml, getBaseUrl, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const cleanBase = getBaseUrl();
  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${BLOG_POSTS.map((post) => {
  const parsed = post.date ? new Date(post.date) : null;
  const lastmod = parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : now;
  return `  <url>
    <loc>${escapeXml(`${cleanBase}/blog/${post.id}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    ${post.image ? `<image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(post.image))}</image:loc>
      <image:title>${escapeXml(post.title)}</image:title>
    </image:image>` : ''}
  </url>`;
}).join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
    },
  });
}
