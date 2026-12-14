import { Metadata } from 'next';
import ClientPage from './ClientPage';
import { getBaseUrl, getDefaultOgImage } from '@/lib/seo';

const cleanBaseUrl = getBaseUrl();
const defaultOgImage = getDefaultOgImage();

export const metadata: Metadata = {
  title: 'Secure Checkout',
  description: 'Complete your discreet requisition order for RBA, ECB, and Bank of England compliant Prop Money Australia, Euro, and UK studio stacks.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: `${cleanBaseUrl}/checkout`,
  },
  openGraph: {
    title: 'Secure Checkout | Australian Prop Money',
    description: 'Complete your discreet requisition order for Prop Money Australia, Prop Money Euro, and Prop Money UK studio stacks.',
    url: `${cleanBaseUrl}/checkout`,
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'Australian Prop Money Checkout',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Secure Checkout | Australian Prop Money',
    description: 'Complete your discreet studio requisition order with Australian Prop Money.',
    images: [defaultOgImage],
  },
};

export default function Page() {
  return <ClientPage />;
}
