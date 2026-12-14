import { NextResponse } from 'next/server';
import { CATEGORIES } from '@/lib/products';
import { escapeXml, getBaseUrl, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const cleanBase = getBaseUrl();
  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${CATEGORIES.map((category) => `  <url>
    <loc>${escapeXml(`${cleanBase}/shop/${category.id}`)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
    ${category.image ? `<image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(category.image))}</image:loc>
      <image:title>${escapeXml(category.name)}</image:title>
    </image:image>` : ''}
  </url>`).join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
    },
  });
}
