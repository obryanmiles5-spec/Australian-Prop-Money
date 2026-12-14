'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ShieldAlert, CheckCircle2, Send } from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { cleanWhatsAppNumber } from '@/lib/utils';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      const subscriberEmail = email.trim();
      setSubscribed(true);
      setEmail('');

      try {
        await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Footer Newsletter Subscriber',
            email: subscriberEmail,
            type: 'newsletter',
            subject: 'New Footer Newsletter Subscriber',
            message: `Visitor subscribed via the footer newsletter box.`
          })
        });
      } catch {
        // Non-blocking
      }
    }
  };

  return (
    <footer className="bg-[#111111] text-gray-400 pt-4 pb-3 border-t border-gold/10 relative overflow-hidden" id="footer-section">
      {/* Decorative Gold Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
          
          {/* Column 1: About & Info */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 select-none mb-0.5">
              <div className="w-7 h-7 bg-black text-gold rounded-lg flex items-center justify-center border border-gold/20 shadow-sm shrink-0">
                <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" className="w-4.5 h-4.5 fill-none stroke-current" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="4"/>
                  <circle cx="50" cy="50" r="36" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 2"/>
                  <path d="M50 25 L53.5 35 L64 35 L55.5 41 L59 51 L50 45 L41 51 L44.5 41 L36 35 L46.5 35 Z" fill="#D4AF37" stroke="none"/>
                  <path d="M32 60 H68 M35 65 H65" stroke="#D4AF37" strokeWidth="2.5"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xs font-black tracking-tighter font-serif text-white">
                  AUSTRALIAN
                </span>
                <span className="text-[7px] tracking-[0.3em] font-light text-gold mt-0.5">
                  PROP MONEY
                </span>
              </div>
            </div>
            <p className="text-[9px] font-mono uppercase tracking-wider text-gold font-semibold">
              Prop Money Australia &bull; Prop Money Euro &bull; Prop Money UK
            </p>
            <p className="text-[10px] text-gray-400 leading-snug">
              Premium Prop Money Australia, Prop Money Euro, and Prop Money UK replica currency for film, television, theatre, commercial photography, financial training, and creative media productions. Formulated with color-calibrated matte finishes for realistic 4K camera representation.
            </p>
            <div className="text-[9.5px] text-gray-400 uppercase tracking-wider space-y-1 mt-1.5">
              <p>Email: <a href="mailto:info@australianpropmoney.org" className="hover:text-gold transition-colors text-white">info@australianpropmoney.org</a></p>
              <p>
                <a 
                  href="https://abr.business.gov.au/ABN/View?id=50181247291" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-mono font-bold"
                  aria-label="View ABN Verification 50 181 247 291 on Australian Business Register"
                  id="footer-abn-link"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  ABN: 50 181 247 291 (Verified) ↗
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:pl-6">
            <h2 className="text-[11px] uppercase tracking-widest text-white font-bold mb-1.5">
              Navigation
            </h2>
            <ul className="space-y-0.5 text-[10.5px] leading-snug">
              {[
                { label: 'Shop All Props', href: '/shop' },
                { label: 'Prop Money Australia', href: '/shop/prop-money-australia' },
                { label: 'Prop Money Euro', href: '/shop/prop-money-euro' },
                { label: 'Prop Money UK', href: '/shop/prop-money-uk' },
                { label: 'Prop Videos Showcase', href: '/videos' },
                { label: 'Wholesale & Bulk Quotes', href: '/wholesale' },
                { label: 'About Our Mission', href: '/about' },
                { label: 'Production Blog & Tutorials', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                   <Link href={link.href} prefetch={false} id={`footer-nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="hover:text-gold transition-all duration-300 inline-block text-gray-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Policies */}
          <div>
            <h2 className="text-[11px] uppercase tracking-widest text-white font-bold mb-1.5">
              Information
            </h2>
            <ul className="space-y-0.5 text-[10.5px] leading-snug mb-2">
              {[
                { label: 'Shipping Policy', href: '/shipping-policy' },
                { label: 'Refund Policy', href: '/refund-policy' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} id={`footer-legal-link-${link.label.toLowerCase().replace(/ /g, '-')}`} className="hover:text-gold transition-all duration-300 inline-block text-gray-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {true && (
              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 space-y-1">
                <span className="text-[9px] uppercase font-bold text-gold tracking-widest block">Studio Support Line</span>
                <div className="space-y-0.5">
                  <a 
                    href="tel:+61480802872"
                    className="flex items-center gap-1.5 text-[11px] text-white hover:text-gold font-bold transition-colors py-0.5"
                    id="footer-call-link"
                    aria-label="Direct studio call at +61 480 802 872"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    +61 480 802 872 (Direct Call)
                  </a>
                  <a 
                    href={`https://wa.me/${cleanWhatsAppNumber('61480802872')}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 text-[11px] text-white hover:text-gold font-bold transition-colors py-0.5"
                    id="footer-whatsapp-link"
                    aria-label="Contact live chat support via WhatsApp at +61 480 802 872"
                  >
                    <SiWhatsapp title="" aria-hidden="true" color="currentColor" size={14} className="text-[#25D366] shrink-0" />
                    +61 480 802 872 (WhatsApp)
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Column 4: Newsletter Sign-up */}
          <div className="bg-[#1A1A1A] p-3 rounded-xl border border-white/10 space-y-1.5 shadow-xs self-start">
            <h2 className="text-[11px] uppercase tracking-widest text-white font-bold">
              Join The Inner Circle
            </h2>
            <p className="text-[10.5px] text-gray-300 leading-snug">
              Receive production updates, compliance guidelines, and exclusive wholesale cryptocurrency coupon drops.
            </p>
            
            {subscribed ? (
              <div className="bg-white/[0.04] p-2 rounded-lg border border-gold/20 flex items-center gap-1.5 text-[10.5px] text-gold animate-scale-in">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Thank you! Coupon sent.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-1">
                <div className="flex border border-white/20 rounded overflow-hidden">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="EMAIL ADDRESS"
                    className="w-full min-h-[48px] bg-black/60 text-white text-base sm:text-xs px-3 py-2 focus:outline-none focus:bg-black/90 transition-all placeholder:text-gray-400"
                    id="input-footer-newsletter"
                    aria-label="Email address for newsletter"
                  />
                  <button
                    type="submit"
                    className="bg-gold hover:bg-gold-light text-black min-h-[48px] min-w-[64px] px-4 text-[10px] font-extrabold uppercase tracking-widest transition-colors focus:outline-none shrink-0"
                    id="btn-footer-newsletter-submit"
                    aria-label="Subscribe to newsletter"
                  >
                    Join
                  </button>
                </div>
                <span className="text-[9px] text-gray-400 font-mono tracking-wide block">
                  Zero spam. Unsubscribe anytime.
                </span>
              </form>
            )}

          </div>

        </div>

        {/* Legal Disclaimer Box */}
        <div className="bg-[#1A1A1A] px-2.5 py-1.5 rounded-lg border border-white/5 text-[10px] text-gray-400 leading-snug text-center font-serif italic mb-2">
          &quot;All products sold on this website are replica prop items intended exclusively for film production, television, theatre, photography, training, educational and novelty purposes. They are not legal tender and must not be used for any unlawful or fraudulent activity.&quot;
        </div>

        {/* SEO Text Box */}
        <div className="text-[10px] text-gray-400 leading-snug text-center mb-2 max-w-4xl mx-auto px-4">
          Looking for the best australian prop money? Whether you need prop money australia, prop bundles of money australia, prop money euro, or prop money uk—or are just wondering where to buy australian prop money—we are your #1 source across Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, and Gold Coast. We supply high quality prop money, fake australian money prop, fake money props, aus prop money, realistic Euro banknotes, and UK Sterling studio notes to top film and television sets. All our movie prop money australia, prop money euro, and prop money uk is legally compliant and designed strictly for cameras. Order today for fast AU delivery.
        </div>

        {/* Copy & Fineprint */}
        <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[11px] text-gray-400">
          <p>© 2026 Australian Prop Money. Sydney, NSW Australia. All rights reserved.</p>
          <div className="flex gap-3 uppercase tracking-wider text-[10px]">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors py-1">Privacy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors py-1">Terms of Use</Link>
            <a href="https://tiktok.com/@australianpropmoney" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors py-1">TikTok</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
