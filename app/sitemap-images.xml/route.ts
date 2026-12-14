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
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/18Lkpjp0VSgrZ2CHuB0Yo_gK-1pHbP-hU=w1920')}</image:loc>
      <image:title>${escapeXml('Australian Prop Money — Flagship Prop Money Australia Hero')}</image:title>
      <image:caption>${escapeXml('Camera-ready Prop Money Australia $10–$100 AUD studio collection')}</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1Ul3p4gB5lgf9blLh-oum3bm3VjFj1EL0=w1920')}</image:loc>
      <image:title>${escapeXml('Prop Money Euro — €20 Cinema Studio Banknotes')}</image:title>
      <image:caption>${escapeXml('ECB-compliant €10–€200 Prop Money Euro printed on double-calendered matte paper')}</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1-mNh6Bl56-pq6-GNFnZ9kUaqweH8IBUH=w1920')}</image:loc>
      <image:title>${escapeXml('Prop Money UK — British Pound Sterling Studio Series')}</image:title>
      <image:caption>${escapeXml('Bank of England compliant £10–£50 Prop Money UK stacks for film and stage')}</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1M7oRix6yupBUKnWiiL7f91JJBSHV0p2Z')}</image:loc>
      <image:title>${escapeXml('Real AU Bank Notes and Prop Notes Comparison')}</image:title>
      <image:caption>${escapeXml('Side-by-side 1:1 visual comparison of RBA-compliant matte prop notes vs genuine currency')}</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml('https://lh3.googleusercontent.com/d/1bb0IoCmrqAesCg3xCOnoT42Ake-o7cnQ')}</image:loc>
      <image:title>${escapeXml('A Grade Standards for Cinematic Production')}</image:title>
      <image:caption>${escapeXml('High-definition 4K camera-tested replica prop notes under studio lighting')}</image:caption>
    </image:image>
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
