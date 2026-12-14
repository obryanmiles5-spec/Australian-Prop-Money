import { NextResponse } from 'next/server';
import { PRODUCTS, CATEGORIES, BLOG_POSTS } from '@/lib/products';
import { escapeXml, getBaseUrl, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const cleanBase = getBaseUrl();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(cleanBase)}</loc>
    <image:image>
      <image:loc>${escapeXml(toAbsoluteUrl('/images/studio-props-cta-bg.webp'))}</image:loc>
      <image:title>${escapeXml('Australian Prop Money — Studio Collections')}</image:title>
      <image:caption>${escapeXml('Camera-ready Prop Money Australia, Prop Money Euro, and Prop Money UK studio collections')}</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1i3Rr-xJh9n_gvbAbtlwupWA6-GPB--GG')}</image:loc>
      <image:title>${escapeXml('Reviewing Australian Prop Money Notes in 4K')}</image:title>
      <image:caption>${escapeXml('4K macro review of non-glare Prop Money Australia $20, $50, and $100 stacks')}</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(`${cleanBase}/videos`)}</loc>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1i3Rr-xJh9n_gvbAbtlwupWA6-GPB--GG')}</image:loc>
      <image:title>${escapeXml('4K Prop Money Video Showcase')}</image:title>
      <image:caption>${escapeXml('4K studio camera test reviewing realistic Prop Money Australia banknotes under macro lighting')}</image:caption>
    </image:image>
  </url>
${PRODUCTS.filter((p) => Boolean(p.image)).map((product) => {
  const allImgs = Array.from(
    new Set(
      [product.image, ...(product.gallery || [])]
        .filter(Boolean)
        .map((u) => toAbsoluteUrl(u))
    )
  );
  return `  <url>
    <loc>${escapeXml(`${cleanBase}/product/${product.id}`)}</loc>
${allImgs.map((imgUrl, idx) => `    <image:image>
      <image:loc>${escapeXml(imgUrl)}</image:loc>
      <image:title>${escapeXml(idx > 0 ? `${product.name} — Gallery ${idx + 1}` : product.name)}</image:title>
      <image:caption>${escapeXml(product.description)}</image:caption>
    </image:image>`).join('\n')}
  </url>`;
}).join('\n')}
${CATEGORIES.filter((c) => Boolean(c.image)).map((cat) => `  <url>
    <loc>${escapeXml(`${cleanBase}/shop/${cat.id}`)}</loc>
    <image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(cat.image))}</image:loc>
      <image:title>${escapeXml(cat.name)}</image:title>
      <image:caption>${escapeXml(cat.description)}</image:caption>
    </image:image>
  </url>`).join('\n')}
${BLOG_POSTS.filter((b) => Boolean(b.image)).map((post) => `  <url>
    <loc>${escapeXml(`${cleanBase}/blog/${post.id}`)}</loc>
    <image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(post.image))}</image:loc>
      <image:title>${escapeXml(post.title)}</image:title>
      <image:caption>${escapeXml(post.excerpt)}</image:caption>
    </image:image>
  </url>`).join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
    },
  });
}
