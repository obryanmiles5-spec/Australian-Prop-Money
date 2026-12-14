'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ShoppingCart, Check, Star, ShieldCheck, HelpCircle } from 'lucide-react';
import { Product, getCategoryLabel } from '@/lib/products';
import { useCart } from '@/context/CartContext';


interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductDetailsModal({ product, isOpen, onClose }: ProductDetailsModalProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedPackageId, setSelectedPackageId] = useState('');

  // Reset quantity & active image when modal opens/changes
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setQuantity(1);
        setAdded(false);
        setActiveImageIndex(0);
        setSelectedPackageId(product?.packages?.[0]?.id || '');
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const packages = product.packages || [];
  const selectedPackage =
    packages.length > 0
      ? packages.find((pkg) => pkg.id === selectedPackageId) || packages[0]
      : undefined;

  const galleryImages = [product.image, ...(product.gallery || [])].filter(Boolean) as string[];
  const activeImage = galleryImages[activeImageIndex] || galleryImages[0];

  const handleAddToCart = () => {
    addToCart(
      product,
      quantity,
      selectedPackage
        ? {
            packageName: selectedPackage.name,
            packageValue: selectedPackage.bundleValue,
            packagePrice: selectedPackage.price,
          }
        : undefined
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6" id="product-detail-modal">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/75 transition-opacity backdrop-blur-xs"
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-gray-100 flex flex-col md:flex-row animate-scale-in">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full transition-colors focus:outline-none"
          aria-label="Close Product Details Modal"
          id="btn-modal-close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: WooCommerce Standard 1:1 Square Product Image Showcase */}
        <div className="w-full md:w-1/2 bg-[#f7f7f7] p-5 sm:p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-gray-200">
          <div className="space-y-3">
            <div className="relative w-full aspect-square shrink-0 bg-white border border-gray-200 rounded-lg overflow-hidden">
              {activeImage ? (
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, 400px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-500 font-mono text-xs">
                  No Image Available
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5" aria-label="Product gallery thumbnails">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${product.id}-modal-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative w-full aspect-square bg-white rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-gold shadow-xs'
                        : 'border-gray-200 opacity-75 hover:opacity-100 hover:border-gray-400'
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="96px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clean Compliance Bar Below Product Image */}
          <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span className="text-[10px] font-mono text-zinc-800 font-bold uppercase">
                {product.category === 'prop-money-uk'
                  ? 'Bank of England Compliant'
                  : product.category === 'prop-money-euro'
                    ? 'ECB Compliant Replica'
                    : 'RBA Compliant Replica'}
              </span>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">{product.sku}</span>
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-[600px]">
          <div className="space-y-5">
            
            {/* Category & Stars */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest font-bold text-gold font-mono bg-gold/10 px-2.5 py-1 rounded-md">
                {getCategoryLabel(product.category)}
              </span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
            </div>

            {/* Title & Pricing */}
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-black leading-tight">
                {product.name}
              </h3>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-serif font-bold text-black">
                  {selectedPackage ? selectedPackage.priceDisplay : `$${product.price.toFixed(2)}`}
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  {selectedPackage
                    ? `${selectedPackage.name} • ${selectedPackage.bundleValue}`
                    : 'AUD (GST Exempt)'}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-600 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Package Selector */}
            {packages.length > 0 && (
              <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80 space-y-2.5" id="modal-package-selector">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[10px] uppercase font-bold text-black tracking-wider">
                    Select Package &amp; Bundle Value
                  </h4>
                  <span className="text-[10px] font-mono text-gray-500">
                    {packages.length} Options Available
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {packages.map((pkg) => {
                    const isSelected = selectedPackage?.id === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        aria-pressed={isSelected}
                        className={`p-2.5 min-h-[48px] rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-0.5 ${
                          isSelected
                            ? 'border-black bg-white ring-1 ring-black shadow-2xs'
                            : 'border-gray-200 bg-white/75 hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[11px] font-bold text-black">{pkg.name}</span>
                          <span className="text-xs font-mono font-bold text-black shrink-0">{pkg.priceDisplay}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-700">{pkg.bundleValue}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Features */}
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Production Highlights</h4>
              <ul className="space-y-1.5">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications Grid */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2.5">
              <h4 className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Technical Specifications</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex flex-col border-b border-gray-100/50 pb-1">
                    <span className="text-gray-400 font-medium">{key}</span>
                    <span className="text-black font-semibold mt-0.5">{val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Add To Cart Controls */}
          <div className="pt-6 border-t mt-6 flex items-center gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shrink-0">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-gray-600 hover:bg-gray-50 hover:text-black transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center font-bold"
                aria-label="Decrease quantity"
                id="btn-modal-qty-minus"
              >
                -
              </button>
              <span className="px-4 min-h-[48px] flex items-center justify-center text-xs font-bold text-black bg-gray-50 border-x border-gray-200 min-w-[36px] text-center font-mono">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="text-gray-600 hover:bg-gray-50 hover:text-black transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center font-bold"
                aria-label="Increase quantity"
                id="btn-modal-qty-plus"
              >
                +
              </button>
            </div>

            {/* Action button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex-1 py-3 px-4 min-h-[48px] rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                added 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-black text-white hover:bg-gold hover:text-black'
              }`}
              id="btn-modal-add-to-cart"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Successfully Added
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  Add {quantity > 1 ? `(${quantity})` : ''} to Bag
                </>
              )}
            </button>
          </div>

        
          {/* Trust Elements */}
          <div className="pt-4 mt-2">
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[10px] text-gray-500 font-medium">
              <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Fast Australia-wide Dispatch</div>
              <div className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-gold" /> Secure Checkout</div>
              <div className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-gold" /> Trusted by Film & TV</div>
              <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Premium Production Quality</div>
              <div className="col-span-2 flex items-center gap-1.5 mt-1 border-t pt-2"><HelpCircle className="w-3.5 h-3.5 text-blue-500" /> Wholesale Orders & Bulk Discounts Available</div>
            </div>
          </div>
</div>

      </div>
    </div>
  );
}
