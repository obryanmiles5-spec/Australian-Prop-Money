'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Heart, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/lib/products';


export default function SideCart() {
  const router = useRouter();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    total,
    wishlist,
    toggleWishlist,
    addToCart,
    activeCartTab,
    setActiveCartTab
  } = useCart();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  // Filter products for the wishlist display
  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="side-cart-root">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 transition-opacity duration-300"
      />

      {/* Drawer Container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-slide-in">
          
          {/* Header & Tabs */}
          <div className="px-6 py-5 border-b border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif font-light text-lg tracking-tight text-black">
                Bag & Wishlist
              </h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="min-w-[48px] min-h-[48px] flex items-center justify-center -mr-2 text-gray-600 hover:text-black rounded-full hover:bg-gray-50 transition-colors"
                id="btn-cart-close"
                aria-label="Close Shopping Bag drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Selectors */}
            <div className="flex border border-gray-100 rounded-lg p-1 bg-gray-50">
              <button
                type="button"
                onClick={() => setActiveCartTab('cart')}
                className={`flex-1 flex items-center justify-center gap-1.5 min-h-[48px] py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                  activeCartTab === 'cart'
                    ? 'bg-white text-black shadow-xs'
                    : 'text-gray-400 hover:text-black'
                }`}
                id="tab-cart-btn"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
              </button>
              <button
                type="button"
                onClick={() => setActiveCartTab('wishlist')}
                className={`flex-1 flex items-center justify-center gap-1.5 min-h-[48px] py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                  activeCartTab === 'wishlist'
                    ? 'bg-white text-black shadow-xs'
                    : 'text-gray-400 hover:text-black'
                }`}
                id="tab-wishlist-btn"
              >
                <Heart className="w-3.5 h-3.5" />
                Wishlist ({wishlist.length})
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {activeCartTab === 'cart' ? (
              /* TAB 1: SHOPPING CART */
              <div className="space-y-6" id="cart-items-panel">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <p className="text-gray-400 text-xs font-sans">Your shopping bag is currently empty.</p>
                    <Link
                      href="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-block bg-[#111111] hover:bg-gold text-white hover:text-black px-6 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-all duration-300"
                      id="btn-cart-empty-shop"
                    >
                      Shop Replica Props
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4 divide-y divide-gray-100">
                    {cart.map((item, index) => (
                      <div key={`${item.id || item.product?.id || 'cart-item'}-${index}`} className="flex gap-4 pt-4 first:pt-0" id={`cart-item-${item.id || index}`}>
                        {/* Uniform WooCommerce Square Product Thumbnail */}
                        <div className="relative w-16 h-16 aspect-square bg-white rounded border border-gray-200 overflow-hidden shrink-0">
                          {item.product.image ? (
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              sizes="64px"
                              referrerPolicy="no-referrer"
                              className="object-cover object-center w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-mono text-[9px] text-zinc-500">
                              PROP
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-sm text-black leading-tight line-clamp-1">
                              {item.product.name}
                            </h3>
                            
                            {/* Selected Options / Variations */}
                            {item.options?.packageName && (
                              <div className="text-[10px] text-gray-400 mt-1 space-y-0.5 leading-tight font-sans">
                                <p>• Package: <span className="text-gray-700 font-semibold">{item.options.packageName}{item.options.packageValue ? ` (${item.options.packageValue})` : ''}</span></p>
                              </div>
                            )}

                            <p className="text-[10px] text-gray-500 font-mono mt-1">
                              ${(item.priceAtTimeOfAdding ?? item.product?.price ?? 0).toFixed(2)} each
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center justify-between mt-2 gap-2">
                            {/* Quantity Control */}
                            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="text-gray-600 hover:bg-gray-50 hover:text-black transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center font-bold"
                                id={`btn-cart-qty-minus-${item.id}`}
                                aria-label={`Decrease quantity of ${item.product.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-3 min-h-[48px] flex items-center justify-center text-xs font-semibold text-black bg-gray-50 border-x border-gray-200 min-w-[36px] text-center font-mono">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="text-gray-600 hover:bg-gray-50 hover:text-black transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center font-bold"
                                id={`btn-cart-qty-plus-${item.id}`}
                                aria-label={`Increase quantity of ${item.product.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Remove */}
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-500 hover:text-red-500 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full hover:bg-red-50 transition-all"
                              aria-label={`Remove ${item.product.name} from bag`}
                              id={`btn-cart-remove-${item.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* TAB 2: WISHLIST */
              <div className="space-y-6" id="wishlist-items-panel">
                {wishlistedProducts.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <Heart className="w-8 h-8 text-gray-200 mx-auto" />
                    <p className="text-gray-400 text-xs font-sans">Your wishlist is currently empty.</p>
                    <Link
                      href="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-block border border-black hover:bg-black hover:text-white px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all duration-300"
                      id="btn-wishlist-empty-shop"
                    >
                      Browse Props
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4 divide-y divide-gray-100">
                    {wishlistedProducts.map((product, index) => (
                      <div key={`${product.id || 'wishlist-item'}-${index}`} className="flex gap-4 pt-4 first:pt-0" id={`wishlist-item-${product.id || index}`}>
                        {/* Uniform WooCommerce Square Product Thumbnail */}
                        <div className="relative w-16 h-16 aspect-square bg-white rounded border border-gray-200 overflow-hidden shrink-0">
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="64px"
                              referrerPolicy="no-referrer"
                              className="object-cover object-center w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-mono text-[9px] text-zinc-500">
                              PROP
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-xs text-black leading-tight line-clamp-1">
                              {product.name}
                            </h3>
                            <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                              ${product.price.toFixed(2)} AUD
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-1 gap-2">
                            {/* Add directly to bag */}
                            <button
                              type="button"
                              onClick={() => {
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
                                setActiveCartTab('cart');
                              }}
                              className="min-h-[48px] px-2 text-[10px] uppercase font-bold tracking-wider text-gold-dark hover:text-black flex items-center gap-1.5 transition-colors"
                              id={`btn-wishlist-add-${product.id}`}
                            >
                              <ShoppingCart className="w-3.5 h-3.5" />
                              Move to Cart
                            </button>

                            {/* Remove from wishlist */}
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              className="min-h-[48px] px-2 text-[10px] uppercase tracking-wider text-gray-500 hover:text-red-500 transition-colors"
                              id={`btn-wishlist-remove-${product.id}`}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
          </div>

          {/* Persistent Footer/Summary Panel */}
          {activeCartTab === 'cart' && cart.length > 0 && (
            <div className="border-t border-gray-100 p-6 bg-gray-50/50 space-y-4">
              
              {/* Shipping Method Selector */}
              <div className="space-y-2">
                <label className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Shipping Method</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    className={`p-3 min-h-[48px] rounded-xs border text-left transition-all cursor-pointer ${
                      shippingMethod === 'standard'
                        ? 'border-black bg-white ring-1 ring-black shadow-2xs'
                        : 'border-gray-200 bg-white/60 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-bold text-[11px] text-black block">Standard</span>
                    <span className="font-mono text-[10px] text-gray-600 block mt-0.5">$25.00 AUD</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`p-3 min-h-[48px] rounded-xs border text-left transition-all cursor-pointer ${
                      shippingMethod === 'express'
                        ? 'border-black bg-white ring-1 ring-black shadow-2xs'
                        : 'border-gray-200 bg-white/60 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-bold text-[11px] text-black block">Express</span>
                    <span className="font-mono text-[10px] text-gray-600 block mt-0.5">$60.00 AUD</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-xs border-t border-gray-100 pt-3">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-black font-semibold font-mono">${subtotal.toFixed(2)} AUD</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>{shippingMethod === 'express' ? 'Express Dispatch' : 'Standard Shipping'}</span>
                  <span className="text-black font-semibold font-mono">${shippingCost.toFixed(2)} AUD</span>
                </div>
                <div className="flex justify-between text-sm text-black border-t pt-2 mt-2 font-bold">
                  <span>Total Payable (AUD)</span>
                  <span className="text-gold-dark font-mono text-base">${total.toFixed(2)} AUD</span>
                </div>
              </div>

              {/* Minimum Order Warning */}
              {subtotal < 150.00 && (
                <div className="p-3 bg-red-50 border border-red-100 text-red-800 text-[10px] rounded-sm space-y-1">
                  <p className="font-bold uppercase tracking-wider">⚠️ Minimum Order Alert</p>
                  <p className="text-gray-600 leading-normal font-sans">
                    Minimum order is <strong>$150.00 AUD</strong> for standard checkout, or <strong>$50.00 AUD</strong> for cryptocurrency checkout. 
                    {subtotal < 50.00 ? (
                      <span> Add at least <strong>${(50.00 - subtotal).toFixed(2)} AUD</strong> more to checkout.</span>
                    ) : (
                      <span> Add <strong>${(150.00 - subtotal).toFixed(2)} AUD</strong> more for standard, or proceed now using Crypto.</span>
                    )}
                  </p>
                </div>
              )}

              {/* Legal Disclaimer Box */}
              <div className="p-3 bg-white rounded-xs border border-gray-100 text-[9px] text-gray-400 italic leading-relaxed">
                ⚖️ <strong>Compliance Disclaimer:</strong> All replica bills have RBA required markings. Not legal tender.
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={handleProceedToCheckout}
                disabled={subtotal < 50.00}
                className={`w-full py-3.5 min-h-[48px] font-bold text-[10px] uppercase tracking-widest transition-all duration-300 shadow-xs flex items-center justify-center gap-2 ${
                  subtotal < 50.00
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-black hover:bg-gold text-white hover:text-black'
                }`}
                id="btn-cart-checkout-proceed"
              >
                Secure Checkout
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
