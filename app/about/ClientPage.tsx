'use client';

import React from 'react';
import Image from 'next/image';

import Link from 'next/link';
import { ShieldCheck, HelpCircle, Eye, Scale, Users, Award, Landmark, ArrowRight, Check } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 sm:space-y-24 animate-fade-in" id="about-page-container">
      
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <span className="text-gold font-mono uppercase tracking-widest text-xs font-semibold block">
          Prop Money Australia &bull; Prop Money Euro &bull; Prop Money UK
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-black tracking-tight">
          About Australian Prop Money
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Crafting the highest quality, color-calibrated australian prop money for television, film, theatre, and training across Oceania while prioritizing federal compliance. We are your trusted source for <Link href="/shop/prop-money-australia" className="text-black font-semibold underline decoration-gold/70 underline-offset-2 hover:text-gold">Prop Money Australia</Link>, alongside studio-grade <Link href="/shop/prop-money-euro" className="text-black font-semibold underline decoration-gold/70 underline-offset-2 hover:text-gold">Prop Money Euro</Link> and <Link href="/shop/prop-money-uk" className="text-black font-semibold underline decoration-gold/70 underline-offset-2 hover:text-gold">Prop Money UK</Link>.
        </p>
      </div>

      {/* Cinematic banner */}
      <div className="relative aspect-[16/10] md:aspect-[21/9] min-h-[300px] md:min-h-[400px] bg-zinc-950 rounded-3xl overflow-hidden shadow-xl border border-zinc-800 max-w-5xl mx-auto flex items-end p-6 sm:p-10">
        <Image
          src="https://drive.google.com/thumbnail?id=1bb0IoCmrqAesCg3xCOnoT42Ake-o7cnQ&sz=w1200"
          alt="Engineered for high-definition digital lenses and 4K cameras"
          fill
          loading="lazy"
          decoding="async"
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover object-center opacity-70"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <span className="text-gold font-mono uppercase tracking-widest text-[10px] sm:text-xs font-bold">Industry Standard Props</span>
          <h2 className="font-serif font-bold text-xl sm:text-2xl md:text-3xl text-white max-w-xl mt-1">
            Engineered for high-definition digital lenses and 4K cameras. The best prop money australia has to offer.
          </h2>
        </div>
      </div>

      {/* Two Column Section: Story and Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
        <div className="space-y-4">
          <span className="text-gold font-mono uppercase tracking-widest text-xs font-semibold block">Our Story</span>
          <h2 className="font-serif font-bold text-2xl text-black">A Passion for Screen Realism</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            Founded in Sydney in 2021 by a team of veteran cinematic prop masters, Australian Prop Money was born out of frustration with poor-quality imports. Standard replica notes often look reflective under direct studio lighting or lack color accuracy, resulting in artificial-looking frames in 4K resolution.
          </p>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            We spent two years testing and calibrating paper weights, non-glossy binders, and organic matte inks to replicate the precise organic feel and camera-response of genuine bills without violating currency guidelines. Today, our flagship <strong className="text-black font-semibold">Prop Money Australia</strong> collection—complemented by <strong className="text-black font-semibold">Prop Money Euro</strong> and <strong className="text-black font-semibold">Prop Money UK</strong> for international co-productions—is the first choice for independent creators and major production studios alike.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { count: '100+', label: 'Film Productions Equipped', icon: Award },
            { count: '150k+', label: 'Replica Notes Printed', icon: Eye },
            { count: '100%', label: 'RBA Compliance Rating', icon: ShieldCheck },
            { count: '24h', label: 'Urgent Dispatch Setup', icon: Users },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center space-y-1">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center mx-auto mb-2 border border-gold/15">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <span className="font-serif font-bold text-xl sm:text-2xl text-black block">{stat.count}</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block leading-snug">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* International Production Spotlight: €20 Prop Money Euro */}
      <section className="max-w-5xl mx-auto" id="about-euro-showcase">
        <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 p-5 sm:p-6 bg-[#f7f7f7] border-b md:border-b-0 md:border-r border-gray-200/80">
            <div className="relative w-full aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden group">
              <Image
                src="https://drive.google.com/thumbnail?id=1Ul3p4gB5lgf9blLh-oum3bm3VjFj1EL0&sz=w1000"
                alt="€20 Euro Prop Money Studio Banknote — ECB-Compliant Cinema Replica"
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, 420px"
                referrerPolicy="no-referrer"
                className="object-cover object-center w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-out"
              />
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4">
            <span className="text-gold font-mono uppercase tracking-widest text-[11px] font-bold block">
              International Cinema Craftsmanship &bull; €20 Euro Series
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black leading-tight">
              Studio-Grade €20 Prop Money Euro for Global Productions
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Beyond our flagship <strong className="text-black font-semibold">Prop Money Australia</strong> range, our Sydney print press produces color-calibrated <strong className="text-black font-semibold">Prop Money Euro</strong> banknotes—including the iconic €20 studio note—engineered for European-set features, television dramas, and international music videos filming across Oceania.
            </p>
            <ul className="space-y-2 text-xs text-gray-600 pt-1">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-gold shrink-0" />
                <span>Double-sided, non-reflective matte paper calibrated for 4K &amp; 8K lenses</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-gold shrink-0" />
                <span>Produced strictly under European Central Bank (ECB) reproduction standards</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-gold shrink-0" />
                <span>Available for custom art-department runs alongside Prop Money Australia &amp; Prop Money UK</span>
              </li>
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/shop/prop-money-euro"
                className="inline-flex items-center gap-2 bg-black hover:bg-gold text-white hover:text-black px-5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors"
                id="about-euro-cta"
              >
                <span>Explore Prop Money Euro</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 border border-gray-300 hover:border-black text-black px-5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors"
              >
                Request Studio Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Regulatory & Legal compliance section */}
      <section className="bg-gray-50 py-16 border-y border-gray-100" id="compliance-deep-dive">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Landmark className="w-10 h-10 text-gold mx-auto" />
            <span className="text-gold font-mono uppercase tracking-widest text-xs font-semibold block">Regulatory Compliance</span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-black">
              RBA, ECB &amp; Bank of England Compliance Guidelines
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              We operate strictly within the legal frameworks dictated by the <strong>Crimes (Currency) Act 1981</strong> and Reserve Bank of Australia (RBA) guidelines for <strong>Prop Money Australia</strong>, alongside European Central Bank (ECB) and Bank of England reproduction rules for <strong>Prop Money Euro</strong> and <strong>Prop Money UK</strong>. To protect your production from legal disruptions, every note we produce is designed according to strict compliance standards:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-black font-serif font-bold text-sm uppercase">
                <Scale className="w-5 h-5 text-gold shrink-0" />
                <span>RBA Design Specifications</span>
              </div>
              <ul className="space-y-3 text-xs text-gray-500 leading-relaxed">
                <li>
                  <strong>• Scale Alteration:</strong> Our replica notes conform strictly to size scale mandates, ensuring that they can never be fed into coin-operated machines or ATM deposit systems.
                </li>
                <li>
                  <strong>• Material Discrepancy:</strong> True Australian notes are printed on plastic polymer film. Our props are strictly printed on <strong>fine heavyweight matte bond paper</strong>. The texture and thickness are immediately noticeable to the human touch.
                </li>
                <li>
                  <strong>• Clear Compliance Markings:</strong> Every single double-sided note features prominent, non-erasable, bold lettering on both faces saying <strong>&quot;PROP ONLY — NOT LEGAL TENDER&quot;</strong> as required by law.
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-black font-serif font-bold text-sm uppercase">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <span>On-Set Safety Best Practices</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                We advise production supervisors and prop masters to adopt the following security best practices during high-volume shoots:
              </p>
              <ul className="space-y-2 text-xs text-gray-500 leading-relaxed">
                <li>
                  <strong>1. Appoint a Prop Supervisor:</strong> Nominate a crew member responsible for securing and counting all prop money before and after every scene.
                </li>
                <li>
                  <strong>2. Avoid Public Display:</strong> Never leave prop notes visible on set in public or unsecured outdoor areas where passersby could mistake them for legal tender.
                </li>
                <li>
                  <strong>3. Controlled Storage:</strong> Store all prop stacks, bundles, and loose bills in secure cardboard boxes or cases off-camera.
                </li>
              </ul>
            </div>

          </div>

          <div className="bg-yellow-50 p-5 rounded-2xl border border-yellow-200 text-xs text-yellow-800 leading-relaxed max-w-3xl mx-auto italic text-center font-serif">
            &quot;We believe that cinematic art should never compromise on safety. By maintaining total transparency with regulatory bodies, Australian Prop Money helps local creators build award-winning visuals with absolute security.&quot;
          </div>

        </div>
      </section>

    </div>
  );
}
