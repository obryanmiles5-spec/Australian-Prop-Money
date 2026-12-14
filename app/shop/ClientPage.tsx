'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { Search, ShieldAlert, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import CategoryDescription from '@/components/CategoryDescription';

const ProductDetailsModal = dynamic(() => import('@/components/ProductDetailsModal'), {
  ssr: false,
});

interface ShopPageProps {
  initialCategory?: string;
  initialDenom?: string;
  initialSearch?: string;
}

export default function ShopPage({
  initialCategory = 'all',
  initialDenom = 'all',
  initialSearch = '',
}: ShopPageProps) {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Advanced filters state
  const [selectedDenom, setSelectedDenom] = useState<string>(initialDenom);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('default');

  // Compute filtered & sorted products dynamically during render phase to keep component pure
  const processedProducts = PRODUCTS.filter((p) => {
    // Category Filter
    if (activeCategory !== 'all' && p.category !== activeCategory) {
      return false;
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const searchTokens = q.split(/\s+/).filter(Boolean);
      const searchableText = [
        p.name,
        p.description,
        p.longDescription,
        p.seoTitle,
        p.metaDescription,
        p.category,
        p.sku,
        ...p.features,
        ...Object.values(p.specifications || {})
      ].join(' ').toLowerCase();

      // Check if full query matches, or if all individual tokens match
      const fullMatch = searchableText.includes(q);
      const tokensMatch = searchTokens.every((token) => searchableText.includes(token));
      
      // Also match common synonym queries like "10000 stack", "new series", "double sided", etc.
      if (!fullMatch && !tokensMatch) {
        return false;
      }
    }

    // Denomination Filter (supports AUD $, GBP £, and EUR € notes)
    if (selectedDenom !== 'all') {
      const denomRegex = new RegExp(`[\\$£€]${selectedDenom}\\b`);
      const matchDenom = denomRegex.test(p.name) || denomRegex.test(p.description);
      if (!matchDenom) {
        return false;
      }
    }

    // Price Range Filter
    if (selectedPriceRange !== 'all') {
      if (selectedPriceRange === 'under-60' && p.price >= 60) return false;
      if (selectedPriceRange === '60-100' && (p.price < 60 || p.price > 100)) return false;
      if (selectedPriceRange === 'over-100' && p.price <= 100) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
    return 0; // default (natural order / featured)
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setSelectedDenom('all');
    setSelectedPriceRange('all');
    setSortBy('default');
    router.push('/shop', { scroll: false });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const hasActiveFilters = searchQuery !== '' || activeCategory !== 'all' || selectedDenom !== 'all' || selectedPriceRange !== 'all' || sortBy !== 'default';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in" id="shop-page-container">
      
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-gold/10 text-gold-dark px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-widest font-bold border border-gold/20">
          <Sparkles className="w-3.5 h-3.5" />
          Prop Money Australia &bull; Prop Money Euro &bull; Prop Money UK
        </div>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-black tracking-tight">
          Shop Prop Money Australia, Euro &amp; UK
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Select from our camera-ready <strong className="text-black font-semibold">Prop Money Australia</strong> ($10–$100 AUD old and new series), plus studio-grade <strong className="text-black font-semibold">Prop Money Euro</strong> (€10–€200) and <strong className="text-black font-semibold">Prop Money UK</strong> (£10–£50 GBP). Every bill is printed with color-matched matte organic ink preventing studio flare and conforming strictly to RBA, ECB, and Bank of England guidelines.
        </p>
      </div>

      {/* RBA Legal Banner Warning */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs text-yellow-800 leading-relaxed max-w-7xl mx-auto">
        <ShieldAlert className="w-5 h-5 text-gold shrink-0 mt-0.5 sm:mt-0" />
        <p>
          <strong>Legality Disclaimer:</strong> All prop currency displayed is strictly for artistic, cinematic, training, and promotional media. They incorporate prominent, un-erasable legal disclaimers stating &quot;NOT LEGAL TENDER&quot;, cannot be mistaken for genuine currency, and are printed on fine matte paper (not genuine polymer).
        </p>
      </div>

      {/* Filters and Search Bar Container */}
      <div className="max-w-7xl mx-auto space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-100" id="shop-filters-container">
        {/* Tier 1: Centered Categories Menu & Search */}
        <div className="flex flex-col gap-4 items-center justify-center">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full" id="shop-category-filters">
            {[
              { id: 'all', label: 'All Props', href: '/shop' },
              { id: 'prop-money-australia', label: 'Prop Money Australia', href: '/shop/prop-money-australia' },
              { id: 'prop-money-euro', label: 'Prop Money Euro', href: '/shop/prop-money-euro' },
              { id: 'prop-money-uk', label: 'Prop Money UK', href: '/shop/prop-money-uk' }
            ].map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className={`px-4 py-3 min-h-[48px] inline-flex items-center justify-center rounded-xl text-xs uppercase tracking-widest font-bold transition-all shrink-0 text-center ${
                  activeCategory === cat.id
                    ? 'bg-black text-white'
                    : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200/60'
                }`}
                id={`filter-tab-${cat.id}`}
              >
                {cat.label}
              </Link>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-md mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prop notes..."
              className="w-full bg-white text-base sm:text-xs pl-10 pr-4 py-3 min-h-[48px] border border-gray-200 rounded-xl focus:outline-gold focus:ring-0 text-black placeholder-gray-400"
              id="shop-search-input"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

        </div>

        {/* Tier 2: Advanced filters (Denomination, Price Range, Sorting) */}
        <div className="pt-4 border-t border-gray-200/60 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 items-center">
          {/* Denomination Filter */}
          <div className="space-y-1">
            <label htmlFor="denom-select" className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block font-mono">Denomination</label>
            <select
              id="denom-select"
              value={selectedDenom}
              onChange={(e) => setSelectedDenom(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-3 min-h-[48px] text-base sm:text-xs text-black focus:outline-gold"
            >
              <option value="all">All Denominations</option>
              <option value="500">€500 Notes</option>
              <option value="200">€200 Notes</option>
              <option value="100">$100 / €100 Notes</option>
              <option value="50">$50 / €50 / £50 Notes</option>
              <option value="20">$20 / €20 / £20 Notes</option>
              <option value="10">$10 / €10 / £10 Notes</option>
              <option value="5">€5 / £5 Notes</option>
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-1">
            <label htmlFor="price-range-select" className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block font-mono">Price Range</label>
            <select
              id="price-range-select"
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-3 min-h-[48px] text-base sm:text-xs text-black focus:outline-gold"
            >
              <option value="all">All Prices</option>
              <option value="under-60">Under AUD $60</option>
              <option value="60-100">AUD $60 - $100</option>
              <option value="over-100">Over AUD $100</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="space-y-1">
            <label htmlFor="sort-by-select" className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block font-mono">Sort Catalog By</label>
            <select
              id="sort-by-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl py-3 px-3 min-h-[48px] text-base sm:text-xs text-black focus:outline-gold"
            >
              <option value="default">Featured & Suggested</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>

          {/* Clear Filters Action */}
          <div className="sm:col-span-3 lg:col-span-1 pt-4 lg:pt-3.5 flex justify-end">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[48px] px-3 text-[10px] uppercase font-bold tracking-wider text-gold-dark hover:text-black hover:underline inline-flex items-center gap-1.5 transition-all"
                id="btn-shop-reset-filters"
              >
                Reset All Filters ({processedProducts.length} items)
              </button>
            )}
          </div>
        </div>
        {/* Category SEO Description with Inbound & High-DA Outbound Links */}
        {activeCategory !== 'all' ? (
          <div className="pt-4 border-t border-gray-200/60" id="shop-active-category-description">
            <CategoryDescription
              categoryId={activeCategory}
              className="text-xs sm:text-sm text-gray-600 leading-relaxed"
            />
          </div>
        ) : (
          <div className="pt-4 border-t border-gray-200/60 grid grid-cols-1 md:grid-cols-3 gap-4" id="shop-all-category-descriptions">
            {[
              { id: 'prop-money-australia', title: 'Prop Money Australia' },
              { id: 'prop-money-euro', title: 'Prop Money Euro' },
              { id: 'prop-money-uk', title: 'Prop Money UK' }
            ].map((cat) => (
              <div key={cat.id} className="bg-white rounded-xl border border-gray-200/70 p-4 space-y-1.5">
                <Link href={`/shop/${cat.id}`} className="text-xs font-serif font-bold text-black hover:text-gold transition-colors block">
                  {cat.title}
                </Link>
                <CategoryDescription
                  categoryId={cat.id}
                  className="text-[11px] text-gray-600 leading-relaxed"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto">
        <h2 className="sr-only">Available Replica Prop Products</h2>
        {processedProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200 px-6 space-y-4">
            <SlidersHorizontal className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-gray-500 text-xs max-w-md mx-auto">
              No replica props match your current filter parameters or search query.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button 
                type="button"
                onClick={handleResetFilters}
                className="bg-black text-white px-6 py-3 min-h-[48px] rounded-lg text-[10px] uppercase font-bold tracking-widest hover:bg-gold hover:text-black transition-colors"
                id="btn-shop-clear-filters"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="shop-product-grid">
            {processedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewProduct}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Specification Modal (lazy-loaded on demand) */}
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
