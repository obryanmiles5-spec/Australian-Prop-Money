export const SITE_NAME = 'Australian Prop Money';
export const DEFAULT_BASE_URL = 'https://www.australianpropmoney.org';

export function getBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.APP_URL?.trim() ||
    DEFAULT_BASE_URL;
  return raw.replace(/\/$/, '');
}

export function toAbsoluteUrl(pathOrUrl: string | undefined | null, fallbackPath = '/images/studio-props-cta-bg.webp'): string {
  const base = getBaseUrl();
  const target = (pathOrUrl || '').trim() || fallbackPath;
  if (/^https?:\/\//i.test(target)) {
    return target;
  }
  return `${base}${target.startsWith('/') ? target : `/${target}`}`;
}

export function getDefaultOgImage(): string {
  return toAbsoluteUrl('/images/studio-props-cta-bg.webp');
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function stripBrandSuffix(title: string): string {
  return title
    .replace(/\s*\|\s*Australian Prop Money(?:\s+Journal)?\s*$/i, '')
    .trim();
}
