'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ShoppingCart, Eye, Star, Check, Heart } from 'lucide-react';
import { Product, getCategoryLabel } from '@/lib/products';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultPkg = product.packages?.[0];
    addToCart(
      product,
      1,
      defaultPkg
        ? {
            packageName: defaultPkg.name,
            packageValue: defaultPkg.bundleValue,
            packagePrice: defaultPkg.price,
          }
        : undefined
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const isFavorited = isInWishlist(product.id);

  return (
    <div
      className="h-full bg-white border border-gray-200/80 rounded-lg overflow-hidden hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
      id={`product-card-${product.id}`}
    >
      <Link href={`/product/${product.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">View {product.name}</span>
      </Link>

      {/* WooCommerce Standard 1:1 Square Product Image Frame */}
      <div className="relative w-full aspect-square shrink-0 bg-white overflow-hidden border-b border-gray-200/80">
        {product.image ? (
          <div className="absolute inset-0 z-0 select-none">
            <Image
              src={product.image}
              alt={product.name}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              referrerPolicy="no-referrer"
              className={`object-cover object-center w-full h-full transition-all duration-500 ease-out ${
                product.gallery && product.gallery.length > 0
                  ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                  : 'group-hover:scale-[1.04]'
              }`}
            />
            {product.gallery && product.gallery[0] && (
              <Image
                src={product.gallery[0]}
                alt={`${product.name} — Gallery View`}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center w-full h-full opacity-0 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-500 ease-out"
              />
            )}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500 font-mono text-xs">
            No Image Available
          </div>
        )}

        {/* WooCommerce Clean Floating Corner Actions (Unobstructed Product Image) */}
        <div className="absolute top-2.5 right-2.5 z-20 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleWishlistToggle}
            className="bg-white/95 hover:bg-black text-zinc-700 hover:text-white border border-gray-200/90 min-w-[48px] min-h-[48px] w-12 h-12 sm:min-w-[40px] sm:min-h-[40px] sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all duration-200 shadow-xs focus:outline-none cursor-pointer"
            aria-label={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
            id={`btn-wishlist-toggle-${product.id}`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onViewDetails) {
                onViewDetails(product);
              } else {
                router.push(`/product/${product.id}`);
              }
            }}
            className="bg-white/95 hover:bg-black text-zinc-700 hover:text-white border border-gray-200/90 min-w-[48px] min-h-[48px] w-12 h-12 sm:min-w-[40px] sm:min-h-[40px] sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all duration-200 shadow-xs sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 focus:outline-none cursor-pointer"
            aria-label={`Quick view specifications for ${product.name}`}
            id={`btn-product-quickview-${product.id}`}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 relative z-20 pointer-events-none">
        <div className="space-y-2">
          {/* Category Label & SKU */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#8A6508] font-mono truncate">
              {getCategoryLabel(product.category)}
            </span>
            <span className="text-[9px] font-mono text-zinc-500 font-medium shrink-0">
              {product.sku}
            </span>
          </div>

          {/* Stars & Rating */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-gold text-gold" />
            ))}
            <span className="text-[9px] text-gray-500 font-mono ml-1 uppercase tracking-wider">5.0 (Set Tested)</span>
          </div>
          
          <h3 className="text-[15px] text-black group-hover:text-[#8A6508] transition-colors leading-snug font-normal" style={{ fontFamily: 'Georgia, serif' }}>
            {product.name}
          </h3>
          
          <p className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing and Main CTA */}
        <div className="pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2 pointer-events-auto">
          <div className="min-w-0">
            <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block leading-none mb-1">Price (AUD)</span>
            <span className="text-base text-black font-semibold whitespace-nowrap" style={{ fontFamily: 'Georgia, serif' }}>${product.price.toFixed(2)}</span>
          </div>
          
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to shopping bag`}
            className={`px-3.5 py-2.5 min-h-[48px] text-[10px] uppercase font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 rounded-lg whitespace-nowrap shrink-0 ${
              added 
                ? 'bg-emerald-600 text-white' 
                : 'bg-[#111111] text-white hover:bg-gold hover:text-black'
            }`}
            id={`btn-product-add-${product.id}`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
