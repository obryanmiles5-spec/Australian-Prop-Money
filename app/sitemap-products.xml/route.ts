import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/products';
import { escapeXml, getBaseUrl, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const cleanBase = getBaseUrl();
  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PRODUCTS.map((product) => {
  const imgs = Array.from(
    new Set(
      [product.image, ...(product.gallery || [])]
        .filter(Boolean)
        .map((img) => toAbsoluteUrl(img))
    )
  );
  return `  <url>
    <loc>${escapeXml(`${cleanBase}/product/${product.id}`)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
${imgs.map((imgUrl, idx) => `    <image:image>
      <image:loc>${escapeXml(imgUrl)}</image:loc>
      <image:title>${escapeXml(idx > 0 ? `${product.name} — Gallery ${idx + 1}` : product.name)}</image:title>
    </image:image>`).join('\n')}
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
