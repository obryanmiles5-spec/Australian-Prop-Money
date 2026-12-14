'use client';

import dynamic from 'next/dynamic';

const SideCart = dynamic(() => import('@/components/SideCart'), { ssr: false });
const NewsletterPopup = dynamic(() => import('@/components/NewsletterPopup'), { ssr: false });
const WhatsAppChat = dynamic(() => import('@/components/WhatsAppChat'), { ssr: false });
const SaleNotification = dynamic(() => import('@/components/SaleNotification'), { ssr: false });

/**
 * Lazy-loads non-critical interactive overlays (cart drawer, newsletter modal,
 * chat widget, and sale notifications) client-side only so they never block
 * initial HTML hydration, First Contentful Paint, or Largest Contentful Paint.
 */
export default function DeferredClientOverlays() {
  return (
    <>
      <SideCart />
      <NewsletterPopup />
      <WhatsAppChat />
      <SaleNotification />
    </>
  );
}
