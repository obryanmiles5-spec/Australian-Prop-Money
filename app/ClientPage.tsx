'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { 
  ArrowRight, Sparkles, ChevronRight, MessageSquare, 
  Plus, Minus, Film, Star, ShieldAlert, CheckCircle2, Globe, Landmark 
} from 'lucide-react';
import { FAQS, REVIEWS, PRODUCTS, Product } from '@/lib/products';
import TrustSection from '@/components/TrustSection';
import { cleanWhatsAppNumber } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import CategoryDescription from '@/components/CategoryDescription';
import HeroRevolutionSlider from '@/components/HeroRevolutionSlider';

const ProductDetailsModal = dynamic(() => import('@/components/ProductDetailsModal'), {
  ssr: false,
});

const EntertainmentLogosCarousel = dynamic(
  () => import('@/components/EntertainmentLogosCarousel'),
  {
    loading: () => (
      <section className="bg-zinc-950 py-20 sm:py-24 border-y border-zinc-800 min-h-[340px]" aria-hidden="true" />
    ),
  }
);

const TrustpilotReviewsSlider = dynamic(
  () => import('@/components/TrustpilotReviewsSlider'),
  {
    loading: () => (
      <section className="bg-white py-20 sm:py-24 min-h-[360px]" aria-hidden="true" />
    ),
  }
);

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const featuredIds = [
    '100-aud-new-prop-money',
    '50-euro-prop-money',
    '50-gbp-prop-money',
    '50-aud-new-prop-money',
    '100-euro-prop-money',
    '20-gbp-prop-money',
    '20-aud-new-prop-money',
    '20-euro-prop-money',
  ];
  const featuredProducts = featuredIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="animate-fade-in space-y-16 sm:space-y-24 pb-16">
      
      {/* SECTION 1: CINEMATIC REVOLUTION HERO SLIDER */}
      <HeroRevolutionSlider />

      {/* FEATURED PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="featured-products">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold-accessible text-xs font-bold uppercase tracking-[0.4em] block mb-4">Set Favorites</span>
          <h2 className="text-3xl font-light text-black tracking-tight animate-fade-in" style={{ fontFamily: 'Georgia, serif' }}>Featured Prop Collections</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-6 mb-4"></div>
          <p className="text-xs text-gray-500 leading-relaxed font-sans max-w-md mx-auto">
            Our most requested camera-ready notes across Prop Money Australia, Prop Money Euro, and Prop Money UK.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="featured-products-grid">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onViewDetails={handleViewProduct} 
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/shop" 
            className="inline-flex items-center justify-center gap-1 bg-black hover:bg-gold text-white hover:text-black px-8 py-3.5 min-h-[48px] text-[11px] font-bold uppercase tracking-widest transition-all rounded"
            id="view-all-products-btn"
          >
            Explore Full Shop
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* PROP CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="prop-categories">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-accessible text-xs font-bold uppercase tracking-[0.4em] block mb-4">Browse Collection</span>
          <h2 className="text-3xl font-light text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>Prop Categories</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-6 mb-4"></div>
          <p className="text-xs text-gray-500 leading-relaxed font-sans max-w-md mx-auto">
            Explore our three core studio collections: Prop Money Australia, Prop Money Euro, and Prop Money UK for domestic and international film productions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              id: 'prop-money-australia',
              title: 'Prop Money Australia',
              cta: 'Shop Prop Money Australia',
              icon: Sparkles,
              image: 'https://lh3.googleusercontent.com/d/18Lkpjp0VSgrZ2CHuB0Yo_gK-1pHbP-hU=w1000',
              label: 'AUD Series'
            },
            {
              id: 'prop-money-euro',
              title: 'Prop Money Euro',
              cta: 'Browse Prop Money Euro',
              icon: Globe,
              image: 'https://lh3.googleusercontent.com/d/1Ul3p4gB5lgf9blLh-oum3bm3VjFj1EL0=w1000',
              label: '€20 Euro Series'
            },
            {
              id: 'prop-money-uk',
              title: 'Prop Money UK',
              cta: 'Browse Prop Money UK',
              icon: Landmark,
              image: '/images/prop-money-uk.jpg',
              label: 'Sterling Series'
            }
          ].map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                id={`category-card-${cat.id}`}
                className="h-full group flex flex-col rounded-lg overflow-hidden border border-gray-200/80 bg-white shadow-2xs hover:shadow-md hover:border-gold transition-all duration-300"
                style={{ contentVisibility: 'auto' }}
              >
                {/* WooCommerce Standard 1:1 Square Category Image */}
                <Link
                  href={`/shop/${cat.id}`}
                  className="relative w-full aspect-square shrink-0 overflow-hidden block bg-[#f7f7f7] border-b border-gray-200/80"
                  id={`category-banner-${cat.id}`}
                >
                  {cat.image && (
                    <Image
                      src={cat.image}
                      alt={`${cat.title} Category Preview`}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    />
                  )}
                </Link>
                
                {/* Write-ups Under Image Banner */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-white">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase font-bold tracking-widest text-gold-accessible font-mono">
                        {cat.label}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-500 group-hover:text-gold group-hover:border-gold/30 transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-serif font-normal text-2xl text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                      <Link href={`/shop/${cat.id}`} className="hover:text-gold transition-colors">
                        {cat.title}
                      </Link>
                    </h3>

                    <CategoryDescription
                      categoryId={cat.id}
                      className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed"
                    />
                  </div>
                  
                  <div className="pt-6 mt-4 border-t border-zinc-100">
                    <Link 
                      href={`/shop/${cat.id}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-black group-hover:text-gold transition-colors"
                      id={`category-link-${cat.id}`}
                    >
                      <span>{cat.cta}</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CINEMATIC PROPS VISUAL SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="cinematic-showcase">
        <div className="bg-zinc-950 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Visual Showcase (Image visible & full content show) */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] lg:min-h-[480px] bg-zinc-900 flex items-center justify-center overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/d/1bb0IoCmrqAesCg3xCOnoT42Ake-o7cnQ"
              alt="A Grade Standards for Cinematic Production"
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center hover:scale-[1.02] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Write-up & Actions */}
          <div className="lg:col-span-5 p-8 sm:p-10 md:p-12 flex flex-col justify-between text-white bg-zinc-950 border-t lg:border-t-0 lg:border-l border-zinc-800 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-gold font-mono uppercase tracking-widest text-[10px] sm:text-xs font-bold bg-gold/10 border border-gold/20 px-2.5 py-1 rounded">
                  Industry Standard Props
                </span>
                <span className="text-zinc-400 font-mono text-[10px] uppercase">
                  4K Studio Ready
                </span>
              </div>

              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                A Grade Standards for Cinematic Production
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 font-sans font-light leading-relaxed">
                Engineered specifically for high-definition digital lenses and 4K cameras. Our fake australian money prop replicas maintain pristine, non-glare visual clarity under intense studio lighting setups—setting the benchmark for <strong className="text-white font-semibold">Prop Money Australia</strong>, <strong className="text-white font-semibold">Prop Money Euro</strong>, and <strong className="text-white font-semibold">Prop Money UK</strong>.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Ultra-matte anti-glare finish for studio lighting</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Camera-accurate Prop Money Australia, Euro &amp; UK series</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>100% compliant with RBA, ECB &amp; Bank of England rules</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link 
                href="/shop" 
                className="inline-flex items-center gap-2 bg-white text-black hover:bg-gold hover:text-black px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-xl shadow-md"
                id="showcase-cta-btn"
              >
                <span>Explore Pro Series</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST CARDS SECTION */}
      <TrustSection />

      {/* SECTION 2.8: ENTERTAINMENT LOGO CAROUSEL */}
      <EntertainmentLogosCarousel />

      {/* SECTION 5: HOW IT WORKS (From Press to Production) */}
      <section className="relative bg-white py-20 sm:py-28 border-y border-gray-200 text-black overflow-hidden" id="how-it-works">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-gold-accessible text-xs font-bold uppercase tracking-[0.4em] block">The Process</span>
            <h2 className="text-3xl sm:text-4xl font-light text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              From Press to Production
            </h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4 mb-3"></div>
            <p className="text-gray-600 text-sm max-w-lg mx-auto font-sans leading-relaxed">
              Precision engineering and strict Reserve Bank compliance at every stage of the manufacturing process.
            </p>
          </div>

          {/* Featured Comparison & Showcase (Full Uncropped Contents with Header) */}
          <div className="mb-14 relative rounded-3xl overflow-hidden border border-gray-200 shadow-xl bg-zinc-950 group">
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-zinc-950 text-white border-b border-zinc-800">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gold block">
                  Visual Comparison & Quality Inspection
                </span>
                <h3 className="font-serif text-lg sm:text-2xl text-white font-normal tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  Real AU Bank Notes and Prop Notes
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-gold text-xs font-mono font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  Full 1:1 Note Inspection
                </span>
              </div>
            </div>

            {/* Full Image Display (Uncropped, Full Contents Visible) */}
            <div className="relative w-full bg-[#0d0d0d] p-3 sm:p-6 flex items-center justify-center">
              <Image
                src="https://lh3.googleusercontent.com/d/1M7oRix6yupBUKnWiiL7f91JJBSHV0p2Z"
                alt="Real AU Bank Notes and Prop Notes - Full Visual Comparison"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1280px) 100vw, 1200px"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[720px] object-contain rounded-xl block mx-auto transition-transform duration-500 hover:scale-[1.005]"
              />
            </div>
            
            {/* Bottom Caption Bar */}
            <div className="bg-[#121212] border-t border-zinc-800/80 px-6 py-3.5 text-xs text-zinc-400 font-light flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Side-by-side comparison demonstrating authentic color gamut, legal disclaimer typography, and non-reflective film coating.</span>
              </span>
              <span className="text-zinc-500 font-mono text-[11px] shrink-0">RBA Compliant Replica</span>
            </div>
          </div>
          
          {/* 4 Process Steps in Clean White Theme */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { step: '01', title: 'Select Currency', desc: 'Choose from Prop Money Australia (new & old AUD series), Prop Money Euro, or Prop Money UK studio notes.' },
              { step: '02', title: 'Specify Volume', desc: 'Order individual stacks for photography or custom wholesale volumes for feature film heist scenes.' },
              { step: '03', title: 'Secure Dispatch', desc: 'All orders are packed securely in plain, unmarked boxes and dispatched within 24 hours Australia-wide.' },
              { step: '04', title: 'Action', desc: 'Receive cinematic-grade non-glare notes ready immediately for high-definition 4K camera lenses.' },
            ].map((item, idx) => (
              <div key={idx} className="relative group p-7 bg-white border border-gray-200 hover:border-gold hover:shadow-xl transition-all duration-300 rounded-2xl flex flex-col justify-between">
                <span className="text-4xl font-light text-gray-200 group-hover:text-gold/40 absolute top-4 right-6 transition-colors duration-300" style={{ fontFamily: 'Georgia, serif' }}>
                  {item.step}
                </span>
                <div className="space-y-3 pt-6">
                  <h3 className="font-bold text-sm text-black uppercase tracking-wider">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">{item.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-[11px] font-semibold text-gray-400 group-hover:text-gold transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                  <span>Quality Assured</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: COMPLIANCE BANNER */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16" id="compliance-banner">
        <div className="bg-white border border-gray-100 p-8 sm:p-12 flex flex-col md:flex-row items-center gap-8 rounded-3xl relative overflow-hidden shadow-sm">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center shrink-0 border border-gold/20">
            <ShieldAlert className="w-8 h-8 text-gold" />
          </div>
          <div className="space-y-3 relative z-10 flex-1">
            <h2 className="text-xl font-bold text-black font-sans">Strictly Compliant with Federal Law</h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
              Australian Prop Money strictly follows the Reserve Bank of Australia (RBA) guidelines and the Crimes (Currency) Act 1981 for all Prop Money Australia stacks, as well as European Central Bank (ECB) and Bank of England reproduction rules for Prop Money Euro and Prop Money UK. Our products are clearly marked &quot;PROP ONLY — NOT LEGAL TENDER&quot;, printed on high-grade matte paper instead of polymer, and feature modified scale dimensions. Attempting to use prop money as real currency is a federal offense.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: PRODUCTION REVIEWS (Trusted by Prop Masters with 15 Trustpilot Reviews Slider) */}
      <section className="bg-white py-20 sm:py-28 text-black border-y border-gray-200" id="production-reviews">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-gold-accessible text-xs font-bold uppercase tracking-[0.4em] block">Verified Set Reports</span>
            <h2 className="text-3xl sm:text-4xl font-light text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Trusted by Prop Masters
            </h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4 mb-3"></div>
            <p className="text-gray-600 text-sm max-w-lg mx-auto font-sans leading-relaxed">
              Read real-time verified client reviews from cinematographers, art directors, and studio producers across Australia.
            </p>
          </div>
          
          {/* Trustpilot Review Slider with 15 Client Reviews */}
          <TrustpilotReviewsSlider reviews={REVIEWS} />
        </div>
      </section>

      {/* SECTION 8: HOMEPAGE FAQS */}
      <section className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16" id="homepage-faqs">
        <div className="text-center space-y-4 mb-12">
          <span className="text-gold-accessible text-xs font-bold uppercase tracking-[0.4em] block">Legal & Buying Guide</span>
          <h2 className="text-3xl font-light text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4 mb-8"></div>
        </div>
        
        <div className="space-y-4">
          {FAQS.slice(0, 6).map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden bg-white hover:border-gold/30 transition-colors shadow-sm">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                  id={`btn-toggle-faq-${idx}`}
                >
                  <span className="font-bold text-black text-sm">{faq.question}</span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-gold shrink-0 ml-4" />
                  ) : (
                    <Plus className="w-4 h-4 text-gray-400 shrink-0 ml-4" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-gray-600 text-xs leading-relaxed border-t border-gray-50 pt-4 bg-gray-50/50 space-y-2">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="text-center mt-8">
          <Link 
            href="/faq" 
            className="inline-flex items-center gap-1 bg-black hover:bg-gold text-white hover:text-black px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all"
            id="btn-all-faqs"
          >
            Read All Legal FAQs & Compliance Guides
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 8.5: COMPREHENSIVE SEO KNOWLEDGE HUB (Targeting Search Engines & AI Assistants) */}
      <section className="bg-zinc-50/70 py-16 sm:py-24 border-t border-gray-200" id="seo-knowledge-hub">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-gold-accessible text-xs font-mono font-bold uppercase tracking-[0.3em] block">
              Official Australian Currency Replica Authority
            </span>
            <h2 className="text-2xl sm:text-4xl font-light text-black tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              The Definitive Guide to Prop Money Australia, Prop Money Euro &amp; Prop Money UK
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
              Everything you need to know regarding RBA prop money reproduction rules, where to buy prop money in Australia, counterfeit vs prop money distinctions, and sourcing <strong>Prop Money Australia</strong>, <strong>Prop Money Euro</strong>, and <strong>Prop Money UK</strong> for cinema, TV, music videos, and training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Box 1: Legality & RBA Guidelines */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Is Prop Money Legal in Australia?
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Yes. Under the <strong>Reserve Bank of Australia prop money guidelines</strong> and the <strong>Crimes (Currency) Act 1981</strong>, owning and using replica bank notes for artistic, educational, and media productions is 100% legal. Compliant notes must feature non-reflective matte paper (never real polymer) and clear markings such as <em>&quot;PROP ONLY — NOT LEGAL TENDER&quot;</em>.
              </p>
              <div className="pt-2">
                <Link href="/faq" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Read RBA Reproduction Rules <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Box 2: Counterfeit vs Prop Money Australia */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Counterfeit vs Prop Money Australia
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                <strong>Counterfeit money</strong> (or <strong>cash counterfeit</strong> / <strong>fake money counterfeit</strong>) refers to illicit currency created to deceive the public and circulate illegally. In contrast, <strong>prop money aud</strong> and <strong>australian dollar prop notes</strong> are legitimate non-negotiable tools strictly for cameras and stage sets that immediately fail counterfeit tester pens and detector machines.
              </p>
              <div className="pt-2">
                <Link href="/blog/is-prop-money-legal-in-australia-rba-reproduction-rules" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Counterfeit Law Guide <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Box 3: Where to Buy Prop Money in Australia */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Where to Buy Prop Money in Australia
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Australian Prop Money is the premier local provider when you want to <strong>buy prop money australia</strong>. We offer <strong>prop money australia next day delivery</strong> across Sydney, Melbourne, Brisbane, Perth, and Adelaide with express tracking and flexible <strong>prop money australia Afterpay</strong> checkout.
              </p>
              <div className="pt-2">
                <Link href="/shop" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Explore Prop Stacks <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Box 4: Film, TV, Theatre & Music Videos */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Film, TV, Theatre & Music Videos
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Trusted for <strong>film production prop money Sydney</strong>, <strong>theatre prop money Melbourne</strong>, <strong>TV production money props Brisbane</strong>, and <strong>prop cash for music videos Australia</strong>. Our notes are treated with anti-reflective finishes to prevent studio glare under 4K and 8K cinema camera lights.
              </p>
              <div className="pt-2">
                <Link href="/shop/prop-money-australia" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Prop Money Australia <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Box 5: Stacks & Denominations */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Prop Money Australia, Euro &amp; UK Series
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                We lead with <strong>Prop Money Australia</strong>—including <strong>prop 100 dollar note australia</strong>, <strong>new series 100 aud prop money</strong>, <strong>prop 50 dollar note australia</strong>, and <strong>prop 20 dollar note aud</strong> in <strong>prop money 10000 stack aud</strong>, <strong>full print prop money aud</strong>, and <strong>double sided prop money australia</strong>—alongside studio-grade <strong>Prop Money Euro</strong> (€10–€200) and <strong>Prop Money UK</strong> (£10–£50 GBP) production setups.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link href="/shop/prop-money-australia" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Prop Money Australia <ChevronRight className="w-3 h-3" />
                </Link>
                <Link href="/shop/prop-money-euro" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Prop Money Euro <ChevronRight className="w-3 h-3" />
                </Link>
                <Link href="/shop/prop-money-uk" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Prop Money UK <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Box 6: Training & Photography Cash */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-3 shadow-xs">
              <h3 className="text-base font-bold text-black font-sans flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                Training, Photography & Commercials
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Whether you need <strong>cashier training prop money australia</strong> for banking staff, <strong>photography prop money aud</strong> for luxury photoshoots, or <strong>prank prop money australia</strong> for online video skits, our products deliver exceptional tactile quality and 100% compliance.
              </p>
              <div className="pt-2">
                <Link href="/wholesale" className="text-[11px] font-bold text-black hover:text-gold uppercase tracking-wider inline-flex items-center gap-1">
                  Wholesale & Commercial Orders <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="cta-banner">
        <div className="bg-[#0D0D0D] text-white rounded-3xl py-14 px-8 sm:py-20 sm:px-14 text-center border-t-2 border-gold relative overflow-hidden shadow-2xl">
          {/* High-Resolution Background Image */}
          <Image
            src="/images/studio-props-cta-bg.webp"
            alt="High-resolution €50 Euro prop money studio stacks"
            fill
            quality={95}
            sizes="(max-width: 1280px) 100vw, 1280px"
            referrerPolicy="no-referrer"
            className="object-cover object-[center_38%] select-none pointer-events-none"
          />
          {/* Balanced Overlay: Keeps background crisp & visible while ensuring high-contrast text */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.18)_75%,rgba(0,0,0,0.45)_100%)] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold z-10" />

          <div className="relative z-10 space-y-6">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-gold-light font-mono uppercase tracking-widest text-[10px] sm:text-xs font-bold block drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                Prop Money Australia &bull; Prop Money Euro &bull; Prop Money UK
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                100% Compliant Studio Props. Express Fast Shipping.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed max-w-lg mx-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                Ready-to-dispatch Prop Money Australia alongside studio-grade Prop Money Euro and Prop Money UK. Color-matched, non-glare, and shipped discreetly nationwide.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
              <Link 
                href="/shop" 
                className="bg-gold hover:bg-gold-dark text-black py-3.5 px-6 min-h-[48px] flex items-center justify-center rounded-lg text-xs uppercase tracking-widest font-bold transition-colors shadow-lg"
                id="cta-shop-btn"
              >
                Shop Prop Cash
              </Link>
              <Link 
                href="/wholesale" 
                className="bg-black/55 hover:bg-black/75 backdrop-blur-xs text-white border border-white/30 py-3.5 px-6 min-h-[48px] flex items-center justify-center rounded-lg text-xs uppercase tracking-widest font-bold transition-colors shadow-lg"
                id="cta-wholesale-btn"
              >
                Wholesale Proposal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS QUICK VIEW MODAL (Lazy-loaded on demand) */}
      {isModalOpen && selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}

    </div>
  );
}
