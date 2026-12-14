'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  tagline: string;
  description: React.ReactNode;
  image: string;
  imageAlt: string;
  primaryCta: {
    label: string;
    href: string;
    id: string;
  };
  secondaryCta: {
    label: string;
    href: string;
    id: string;
  };
  kenBurnsFrom: { scale: number; x: string; y: string };
  kenBurnsTo: { scale: number; x: string; y: string };
}

const SLIDE_DURATION_MS = 6500;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'prop-money-australia',
    eyebrow: 'Flagship AUD Series • RBA Compliant',
    titlePrefix: 'Premium',
    titleAccent: 'Prop Money Australia',
    tagline: 'Prop Money Australia • Prop Money Euro • Prop Money UK',
    description: (
      <>
        Your premier studio destination for{' '}
        <strong className="text-white font-semibold">Prop Money Australia</strong>—including realistic
        fake australian money prop replica notes, au prop money, money heist props, and prop bundles
        of money australia—alongside camera-ready{' '}
        <strong className="text-white font-semibold">Prop Money Euro</strong> (€10–€200) and{' '}
        <strong className="text-white font-semibold">Prop Money UK</strong> (£10–£50 British Pound
        Sterling). Engineered on non-glare matte paper for film, television, photography, theatre,
        and creative productions, conforming strictly to RBA, ECB, and Bank of England legal
        standards.
      </>
    ),
    image: 'https://drive.google.com/thumbnail?id=18Lkpjp0VSgrZ2CHuB0Yo_gK-1pHbP-hU&sz=w1920',
    imageAlt: 'Australian Prop Money Cinematic Hero Banner — Prop Money Australia',
    primaryCta: {
      label: 'Shop Collection',
      href: '/shop',
      id: 'hero-shop-btn',
    },
    secondaryCta: {
      label: 'Wholesale Quote',
      href: '/wholesale',
      id: 'hero-wholesale-btn',
    },
    kenBurnsFrom: { scale: 1.0, x: '0%', y: '0%' },
    kenBurnsTo: { scale: 1.09, x: '-1.5%', y: '-1%' },
  },
  {
    id: 'prop-money-euro',
    eyebrow: 'International €20 Series • ECB Aligned',
    titlePrefix: 'Cinema-Grade',
    titleAccent: 'Prop Money Euro',
    tagline: 'Prop Money Australia • Prop Money Euro • Prop Money UK',
    description: (
      <>
        Equip European-set features, music videos, and international co-productions with studio-grade{' '}
        <strong className="text-white font-semibold">Prop Money Euro</strong>—showcasing crisp €20
        and €10–€200 replica banknotes printed on double-calendered matte paper. Produced in Sydney
        alongside our flagship{' '}
        <strong className="text-white font-semibold">Prop Money Australia</strong> and{' '}
        <strong className="text-white font-semibold">Prop Money UK</strong> ranges to eliminate 4K
        lighting glare while honoring European Central Bank reproduction rules.
      </>
    ),
    image: 'https://drive.google.com/thumbnail?id=1Ul3p4gB5lgf9blLh-oum3bm3VjFj1EL0&sz=w1920',
    imageAlt: '€20 Prop Money Euro Studio Banknote Hero Cover',
    primaryCta: {
      label: 'Browse Prop Money Euro',
      href: '/shop/prop-money-euro',
      id: 'hero-euro-shop-btn',
    },
    secondaryCta: {
      label: 'Request Studio Quote',
      href: '/wholesale',
      id: 'hero-euro-wholesale-btn',
    },
    kenBurnsFrom: { scale: 1.08, x: '-1.5%', y: '0%' },
    kenBurnsTo: { scale: 1.0, x: '1.5%', y: '-1%' },
  },
  {
    id: 'prop-money-uk',
    eyebrow: 'Sterling Studio Series • Bank of England Rules',
    titlePrefix: 'Production-Ready',
    titleAccent: 'Prop Money UK',
    tagline: 'Prop Money Australia • Prop Money Euro • Prop Money UK',
    description: (
      <>
        Source authentic-on-camera{' '}
        <strong className="text-white font-semibold">Prop Money UK</strong> (£10–£50 British Pound
        Sterling replica stacks) engineered for close-up dramas, heist sequences, and stage
        productions. Complementing our ready-to-ship{' '}
        <strong className="text-white font-semibold">Prop Money Australia</strong> and{' '}
        <strong className="text-white font-semibold">Prop Money Euro</strong> collections, every
        note features anti-glare matte printing, realistic paper sound, and strict Bank of England
        compliance markings.
      </>
    ),
    image: 'https://drive.google.com/thumbnail?id=1-mNh6Bl56-pq6-GNFnZ9kUaqweH8IBUH&sz=w1920',
    imageAlt: 'Prop Money UK Studio Banknote Hero Cover',
    primaryCta: {
      label: 'Browse Prop Money UK',
      href: '/shop/prop-money-uk',
      id: 'hero-uk-shop-btn',
    },
    secondaryCta: {
      label: 'Shop All Props',
      href: '/shop',
      id: 'hero-uk-all-btn',
    },
    kenBurnsFrom: { scale: 1.0, x: '1.5%', y: '1%' },
    kenBurnsTo: { scale: 1.09, x: '-1%', y: '-1%' },
  },
];

export default function HeroRevolutionSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const isRunning = !isHovered;

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      handleNext();
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [isRunning, activeIndex, progressKey, handleNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative h-[calc(100svh-98px)] sm:h-[calc(100svh-114px)] min-h-[460px] max-h-[760px] py-6 sm:py-8 flex items-center bg-zinc-950 overflow-hidden select-none focus:outline-none"
      id="homepage-hero"
      aria-roledescription="carousel"
      aria-label="Featured Prop Money Showcase Slider"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      {/* REVOLUTION LAYER 0: Ken Burns Animated Full-Bleed Backgrounds */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{
            opacity: 0,
            scale: currentSlide.kenBurnsFrom.scale,
            x: currentSlide.kenBurnsFrom.x,
            y: currentSlide.kenBurnsFrom.y,
          }}
          animate={{
            opacity: 1,
            scale: currentSlide.kenBurnsTo.scale,
            x: currentSlide.kenBurnsTo.x,
            y: currentSlide.kenBurnsTo.y,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: SLIDE_DURATION_MS / 1000 + 1.2, ease: 'linear' },
            x: { duration: SLIDE_DURATION_MS / 1000 + 1.2, ease: 'linear' },
            y: { duration: SLIDE_DURATION_MS / 1000 + 1.2, ease: 'linear' },
          }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <Image
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            fill
            priority={activeIndex === 0}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            quality={85}
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center opacity-85"
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Gradient Overlays for Color Pop & Text Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/68 to-black/20 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 z-10 pointer-events-none" />

      {/* REVOLUTION CONTENT CONTAINER */}
      <div className="relative z-20 max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 w-full text-left">
        <div className="max-w-2xl text-white space-y-3 sm:space-y-4">
          {/* Persistent Upper Hero Brand Logo & ABN Verification Badge */}
          <div className="space-y-2.5" id="hero-brand-abn-container">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-black/80 text-gold rounded-xl flex items-center justify-center border border-gold/40 shadow-lg backdrop-blur-xs shrink-0">
                <svg
                  viewBox="0 0 100 100"
                  className="w-5 h-5 sm:w-6 sm:h-6 fill-none stroke-current"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="4" />
                  <circle cx="50" cy="50" r="36" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 2" />
                  <path
                    d="M50 25 L53.5 35 L64 35 L55.5 41 L59 51 L50 45 L41 51 L44.5 41 L36 35 L46.5 35 Z"
                    fill="#D4AF37"
                    stroke="none"
                  />
                  <path d="M32 60 H68 M35 65 H65" stroke="#D4AF37" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs sm:text-sm font-serif font-bold tracking-wider text-white">
                  AUSTRALIAN PROP MONEY
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.18em] text-gold font-semibold uppercase">
                  PROP MONEY AUSTRALIA • PROP MONEY EURO • PROP MONEY UK
                </span>
              </div>
            </div>

            {/* ABN VERIFIED: Link to ABN Website */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://abr.business.gov.au/ABN/View?id=50181247291"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 hover:bg-black/90 border border-emerald-500/60 hover:border-emerald-400 text-white transition-all duration-300 shadow-md backdrop-blur-xs group"
                id="hero-abn-verified-link"
                aria-label="ABN VERIFIED: 50 181 247 291 - View Australian Business Register Record"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider text-emerald-400 uppercase">
                  ABN VERIFIED:
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-white tracking-wide group-hover:text-gold transition-colors underline decoration-gold/60 underline-offset-2">
                  50 181 247 291 ↗
                </span>
              </a>
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[10px] font-mono uppercase tracking-widest text-gold font-semibold">
                {currentSlide.eyebrow}
              </span>
            </div>
          </div>

          {/* REVOLUTION STAGGERED LAYER STACK */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 sm:space-y-4"
            >
              {/* Layer 1: Display Headline (H1 on Slide 1 for primary SEO, H2 on Slides 2-3) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeIndex === 0 ? (
                  <h1 className="font-serif font-light text-3xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08]">
                    {currentSlide.titlePrefix}{' '}
                    <span className="italic text-gold">{currentSlide.titleAccent}</span>
                  </h1>
                ) : (
                  <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08]">
                    {currentSlide.titlePrefix}{' '}
                    <span className="italic text-gold">{currentSlide.titleAccent}</span>
                  </h2>
                )}
              </motion.div>

              {/* Layer 2: Official Site Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-gold font-bold"
                id="hero-site-tagline"
              >
                {currentSlide.tagline}
              </motion.p>

              {/* Layer 3: Editorial Write-up */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs sm:text-sm md:text-[15px] text-gray-200 max-w-xl font-sans font-light leading-relaxed line-clamp-4 sm:line-clamp-none"
              >
                {currentSlide.description}
              </motion.p>

              {/* Layer 4: CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3 sm:gap-4 pt-1"
              >
                <Link
                  href={currentSlide.primaryCta.href}
                  className="bg-gold text-white px-6 sm:px-8 py-3 min-h-[48px] text-[11px] font-bold uppercase tracking-widest hover:bg-gold-dark transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg"
                  id={currentSlide.primaryCta.id}
                >
                  {currentSlide.primaryCta.label}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={currentSlide.secondaryCta.href}
                  className="border border-white/35 bg-black/30 backdrop-blur-xs text-white px-6 sm:px-8 py-3 min-h-[48px] text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
                  id={currentSlide.secondaryCta.id}
                >
                  {currentSlide.secondaryCta.label}
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* REVOLUTION LEFT / RIGHT ARROWS */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous hero slide"
        id="hero-slider-prev"
        className="flex absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-black/50 hover:bg-gold text-white hover:text-black border border-white/20 hover:border-gold items-center justify-center backdrop-blur-xs transition-all duration-300 cursor-pointer shadow-lg"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next hero slide"
        id="hero-slider-next"
        className="flex absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-black/50 hover:bg-gold text-white hover:text-black border border-white/20 hover:border-gold items-center justify-center backdrop-blur-xs transition-all duration-300 cursor-pointer shadow-lg"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* REVOLUTION BOTTOM LINEAR PROGRESS BAR */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15 z-30 overflow-hidden">
        {isRunning ? (
          <motion.div
            key={`${activeIndex}-${progressKey}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gold"
          />
        ) : (
          <div className="h-full w-1/3 bg-gold/60" />
        )}
      </div>
    </section>
  );
}
