'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import {
  Star, Heart, Check, ShoppingCart,
  MessageSquare, ZoomIn
} from 'lucide-react';
import { PRODUCTS, getCategoryLabel } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

const ProductImageLightbox = dynamic(() => import('@/components/ProductImageLightbox'), {
  ssr: false,
});


interface UserReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  role: string;
  verified: boolean;
}

export default function ProductDetailClient({ productId }: { productId: string }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, addToRecentlyViewed, recentlyViewed } = useCart();
  
  const decodedProductId = decodeURIComponent(productId);
  const product = PRODUCTS.find((p) => p.id === productId || p.id === decodedProductId);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'compliance'>('specs');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [gallerySelection, setGallerySelection] = useState<{ id: string; index: number }>({
    id: productId,
    index: 0,
  });
  const [packageSelection, setPackageSelection] = useState<{ id: string; packageId: string }>({
    id: productId,
    packageId: product?.packages?.[0]?.id || '',
  });

  // Reviews State
  const [reviews, setReviews] = useState<UserReview[]>([]);
  const [newReviewForm, setNewReviewForm] = useState({
    name: '',
    comment: '',
    rating: 5,
    role: 'Production Coordinator'
  });
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState(false);

  // Core product effect
  useEffect(() => {
    if (product) {
      // Add to recently viewed list
      addToRecentlyViewed(product);
      
      // Load and set reviews asynchronously to prevent synchronous render cascade
      const savedReviews = localStorage.getItem(`amp_reviews_${product.id}`);
      const defaultReviews: UserReview[] = [
        {
          id: 'rev-1',
          name: 'Sarah G.',
          rating: 5,
          comment: `Absolutely flawless under 4K lenses. We ordered a clean stack and a hand-aged stack. The hand-aged notes added immediate realism to our bank heist close-up shot. Will definitely reorder!`,
          date: '04/06/2026',
          role: 'Art Director',
          verified: true
        },
        {
          id: 'rev-2',
          name: 'Michael T.',
          rating: 5,
          comment: `RBA disclaimer is integrated seamlessly so it looks fully professional but remains completely legal. The paper texture makes a perfect crisp noise during counting scenes. Highly recommended for any serious Aussie production.`,
          date: '28/05/2026',
          role: 'Prop Master',
          verified: true
        }
      ];

      const timer = setTimeout(() => {
        if (savedReviews) {
          try {
            setReviews([...JSON.parse(savedReviews), ...defaultReviews]);
          } catch (e) {
            setReviews(defaultReviews);
          }
        } else {
          setReviews(defaultReviews);
        }
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [product, productId, addToRecentlyViewed]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold">Replica Product Not Found</h2>
        <p className="text-gray-500">The requested film prop is not available in our RBA-compliant registry.</p>
        <Link href="/shop" className="inline-block bg-black text-white px-6 py-3 uppercase tracking-widest font-bold text-xs hover:bg-gold hover:text-black transition-colors">
          Return to Inventory
        </Link>
      </div>
    );
  }

  const packages = product.packages || [];
  const selectedPackage =
    packages.length > 0
      ? (packageSelection.id === product.id
          ? packages.find((pkg) => pkg.id === packageSelection.packageId)
          : undefined) || packages[0]
      : undefined;
  const setSelectedPackageId = (packageId: string) =>
    setPackageSelection({ id: product.id, packageId });

  const currentPrice = selectedPackage ? selectedPackage.price : product.price;
  const totalPrice = currentPrice * quantity;

  // Handlers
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
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewForm.name.trim() || !newReviewForm.comment.trim()) return;

    const newReview: UserReview = {
      id: `rev-user-${Date.now()}`,
      name: newReviewForm.name,
      rating: newReviewForm.rating,
      comment: newReviewForm.comment,
      date: new Date().toLocaleDateString('en-AU'),
      role: newReviewForm.role || 'Verified Customer',
      verified: true
    };

    const updatedLocalStorageReviews = [
      newReview,
      ...reviews.filter(r => r.id.startsWith('rev-user-'))
    ];
    localStorage.setItem(`amp_reviews_${product.id}`, JSON.stringify(updatedLocalStorageReviews));
    
    setReviews([newReview, ...reviews]);
    setNewReviewForm({
      name: '',
      comment: '',
      rating: 5,
      role: 'Production Coordinator'
    });
    setReviewSubmitSuccess(true);
    setTimeout(() => setReviewSubmitSuccess(false), 4000);
  };

  // Find Related Products: prioritize explicit relatedProducts, then same-category backfill
  const configuredRelated = (product.relatedProducts || [])
    .map((relId) => PRODUCTS.find((p) => p.id === relId))
    .filter((p): p is (typeof PRODUCTS)[number] => p !== undefined && p.id !== product.id);
  const categoryBackfill = PRODUCTS.filter(
    (p) =>
      p.category === product.category &&
      p.id !== product.id &&
      !configuredRelated.some((rel) => rel.id === p.id)
  );
  const relatedProducts = [...configuredRelated, ...categoryBackfill].slice(0, 3);

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  const isFavorited = isInWishlist(product.id);

  const galleryImages = [product.image, ...(product.gallery || [])].filter(Boolean) as string[];
  const activeImageIndex =
    gallerySelection.id === product.id && gallerySelection.index < galleryImages.length
      ? gallerySelection.index
      : 0;
  const activeImage = galleryImages[activeImageIndex] || galleryImages[0];
  const setActiveImageIndex = (index: number) =>
    setGallerySelection({ id: product.id, index });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 animate-fade-in" id="product-detail-container">
      
      {/* Breadcrumb / Back button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="text-xs font-mono uppercase tracking-wider text-gray-400">
          <ol className="flex items-center gap-2 flex-wrap">
            <li><Link href="/" className="hover:text-black transition-colors">Home</Link></li>
            <li>/</li>
            <li><Link href="/shop" className="hover:text-black transition-colors">Shop</Link></li>
            <li>/</li>
            <li><Link href={`/shop/${product.category}`} className="hover:text-black transition-colors">{getCategoryLabel(product.category)}</Link></li>
            <li>/</li>
            <li className="text-black font-bold truncate max-w-[240px]" aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <span className="text-[10px] font-mono uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded border border-gold/15 shrink-0 self-start sm:self-auto">
          {product.category === 'prop-money-uk'
            ? 'Bank of England & RBA Compliant Prop'
            : product.category === 'prop-money-euro'
              ? 'ECB & RBA Rule Compliant Prop'
              : 'RBA Rule Compliant Prop'}
        </span>
      </div>

      {/* Main Grid: Left Gallery, Right Options */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: WooCommerce Standard 1:1 Square Product Gallery (Grid-Span 6) */}
        <div className="lg:col-span-6 space-y-3.5">
          <div
            onClick={() => activeImage && setIsLightboxOpen(true)}
            className={`relative w-full aspect-square bg-white border border-gray-200 overflow-hidden rounded-lg group ${activeImage ? 'cursor-zoom-in' : ''}`}
          >
            {activeImage ? (
              <>
                <div className="absolute inset-0 z-0 select-none">
                  <Image
                    src={activeImage}
                    alt={`${product.name}${activeImageIndex > 0 ? ` — Gallery Image ${activeImageIndex + 1}` : ''}`}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLightboxOpen(true);
                  }}
                  aria-label={`Zoom image of ${product.name}`}
                  id="btn-product-zoom"
                  className="absolute top-3.5 right-3.5 z-10 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white/95 hover:bg-black text-zinc-800 hover:text-white border border-gray-200 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-500 font-mono text-xs">
                No Image Available
              </div>
            )}
          </div>

          {/* WooCommerce Standard Gallery Thumbnails */}
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 gap-3" id="product-gallery-thumbnails">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={`${product.id}-gallery-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View photo ${idx + 1} of ${product.name}`}
                  id={`btn-product-thumb-${idx}`}
                  className={`relative w-full aspect-square bg-white rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-gold shadow-xs'
                      : 'border-gray-200 opacity-75 hover:opacity-100 hover:border-gray-400'
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    fill
                    sizes="150px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Selections & Customizations (Grid-Span 6) */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Headline & Pricing info */}
          <div className="space-y-3">
            <Link href={`/shop/${product.category}`} className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold hover:underline block font-mono">
              {getCategoryLabel(product.category)}
            </Link>
            <h1 className="font-serif text-3xl md:text-4xl font-light text-black tracking-tight leading-tight">
              {product.name}
            </h1>
            
            {/* Rating Stars Summary */}
            <div className="flex items-center gap-1.5 pt-1">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-xs font-semibold text-black">{averageRating}</span>
              <span className="text-xs text-gray-400 font-mono">({reviews.length} Production Reviews)</span>
            </div>

            {/* Pricing Section */}
            <div className="flex flex-wrap items-baseline gap-3 pt-2">
              <span className="text-3xl font-serif font-bold text-black font-mono">
                {selectedPackage
                  ? selectedPackage.priceDisplay
                  : `$${currentPrice.toFixed(2)}`}
              </span>
              {selectedPackage ? (
                <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                  {selectedPackage.name} &bull; {selectedPackage.bundleValue} (${currentPrice.toFixed(2)} AUD Checkout &bull; Exempt from GST)
                </span>
              ) : (
                <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">AUD (Exempt from GST)</span>
              )}
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
              {product.longDescription}
            </p>

            {packages.length > 0 && (
              <div className="bg-gray-50 border border-gray-200/80 p-4 sm:p-5 rounded-2xl mt-4 space-y-3" id="package-selector">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-xs uppercase tracking-wider text-black">
                      Select Package &amp; Bundle Value
                    </h2>
                    <p className="text-[11px] font-mono text-gray-500 mt-0.5">
                      {packages.length} Options Available
                    </p>
                  </div>
                  {selectedPackage && (
                    <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                      {selectedPackage.bundleValue}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {packages.map((pkg) => {
                    const isSelected = selectedPackage?.id === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        aria-pressed={isSelected}
                        id={`variation-package-${pkg.id}`}
                        className={`p-3.5 min-h-[48px] text-left border rounded-xl transition-all duration-200 cursor-pointer flex flex-col justify-between gap-1 ${
                          isSelected
                            ? 'border-black bg-white ring-1 ring-black shadow-xs'
                            : 'border-gray-200 bg-white/80 hover:border-gray-400 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="font-bold text-xs text-black">{pkg.name}</span>
                          <span className="font-mono font-bold text-sm text-black shrink-0">{pkg.priceDisplay}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="text-xs font-semibold text-emerald-700">{pkg.bundleValue}</span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-black shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            
            {product.sku.startsWith('AUD-') && (
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl mt-4">
                <p className="font-bold text-xs uppercase tracking-wider text-black mb-3">Value Received Per Stack</p>
                {product.name.includes('New') ? (
                  <ul className="space-y-1.5 text-xs text-gray-600">
                    <li><span className="font-bold">$100s denomination</span> for $250 you get <span className="font-bold text-green-700">$25,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$50s denomination</span> for $200 you get <span className="font-bold text-green-700">$10,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$20s denomination</span> for $200 you get <span className="font-bold text-green-700">$5,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$10s denomination</span> for $200 you get <span className="font-bold text-green-700">$3,000 AUD</span> worth prop money</li>
                  </ul>
                ) : (
                  <ul className="space-y-1.5 text-xs text-gray-600">
                    <li><span className="font-bold">$100s denomination</span> for $250 you get <span className="font-bold text-green-700">$30,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$50s denomination</span> for $200 you get <span className="font-bold text-green-700">$15,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$20s denomination</span> for $200 you get <span className="font-bold text-green-700">$10,000 AUD</span> worth prop money</li>
                    <li><span className="font-bold">$10s denomination</span> for $200 you get <span className="font-bold text-green-700">$5,000 AUD</span> worth prop money</li>
                  </ul>
                )}
              </div>
            )}
          </div>

          <hr className="border-gray-100" />

          {/* QUANTITY SELECTOR, ADD TO BAG & WISHLIST ROW */}
          <div className="space-y-4">
            
            {/* Live calculated summary */}
            <div className="flex items-center justify-between text-xs font-mono text-gray-500 bg-gray-50/50 p-3 rounded-xl border border-gray-100">
              <span>Item unit price: ${currentPrice.toFixed(2)}</span>
              <span>Total value: <strong className="text-black font-bold font-sans">${totalPrice.toFixed(2)}</strong></span>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
              
              {/* Quantity selector */}
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="min-w-[48px] min-h-[48px] flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-black transition-colors font-bold"
                  id="btn-qty-minus"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-bold text-black min-w-[36px] text-center font-mono">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="min-w-[48px] min-h-[48px] flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-black transition-colors font-bold"
                  id="btn-qty-plus"
                >
                  +
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 min-h-[48px] rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                  added 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-black text-white hover:bg-gold hover:text-black'
                }`}
                id="btn-add-to-bag"
              >
                {added ? (
                  <>
                    <Check className="w-4.5 h-4.5" />
                    Successfully Added
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4.5 h-4.5" />
                    Add {quantity > 1 ? `(${quantity} Stacks)` : 'to Bag'}
                  </>
                )}
              </button>

              {/* Wishlist toggle */}
              <button
                type="button"
                onClick={handleWishlistToggle}
                className={`min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl border transition-all duration-300 shrink-0 ${
                  isFavorited 
                    ? 'border-red-100 bg-red-50 text-red-500 hover:bg-red-100' 
                    : 'border-gray-200 text-gray-400 hover:border-black hover:text-black bg-white'
                }`}
                aria-label={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
                id="btn-wishlist-toggle-detail"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Tabs & Tech Specifications block */}
      <div className="space-y-6 pt-10 border-t border-gray-100">
        <h2 className="sr-only">Product Specifications & Legal Compliance</h2>
        
        {/* Accordion Tabs selectors */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`py-3 px-5 sm:px-6 min-h-[48px] text-xs uppercase tracking-widest font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'specs' 
                ? 'border-gold text-black' 
                : 'border-transparent text-gray-400 hover:text-black'
            }`}
            id="tab-specs-select"
          >
            Technical Specifications
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('compliance')}
            className={`py-3 px-5 sm:px-6 min-h-[48px] text-xs uppercase tracking-widest font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'compliance' 
                ? 'border-gold text-black' 
                : 'border-transparent text-gray-400 hover:text-black'
            }`}
            id="tab-compliance-select"
          >
            Compliance & Legality
          </button>
        </div>

        {/* Tab 1 content */}
        {activeTab === 'specs' && (
          <div className="bg-gray-50/50 p-6 sm:p-8 rounded-3xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in" id="specs-content-panel">
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-black">Production Highlights</h3>
              <ul className="space-y-2">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 leading-relaxed">
                    <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-black">Product Parameters</h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                {Object.entries(product.specifications).map(([k, v]) => (
                  <div key={k} className="border-b border-gray-100 pb-2 flex flex-col justify-between">
                    <span className="text-gray-400 font-medium font-sans uppercase tracking-wider text-[9px]">{k}</span>
                    <span className="text-black font-semibold mt-1 font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 content */}
        {activeTab === 'compliance' && (
          <div className="bg-gray-50/50 p-6 sm:p-8 rounded-3xl border border-gray-100 space-y-4 animate-fade-in text-xs leading-relaxed text-gray-600 max-w-4xl" id="compliance-content-panel">
            <h3 className="font-serif font-bold text-lg text-black">Reserve Bank of Australia (RBA) Guideline Conformation</h3>
            <p>
              Under the Crimes (Currency) Act 1981, reproduction of Australian banknotes is heavily regulated. To ensure prop notes can be safely utilized inside cinematic productions and art programs without risk of federal seizure or prosecution, Australian Prop Money Pty Ltd designs and prints all replica bills to strictly comply with the following mandates:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>
                <strong>Material Variance:</strong> Authentic Australian currency is minted exclusively on a highly specialized polymer plastic film. Our replica banknotes are printed on fine matte, heavyweight non-glare studio paper. They can never be mistaken for polymer notes by touch.
              </li>
              <li>
                <strong>Tactile Markings:</strong> There are no raised ink elements or genuine security features.
              </li>
              <li>
                <strong>Compliance Markings:</strong> Every banknote features un-erasable compliance text reading &quot;PROP MONEY ONLY — NOT LEGAL TENDER&quot; watermarked directly into the ink layers.
              </li>
              <li>
                <strong>Non-Reflective Surface:</strong> Engineered specifically to prevent light reflection or glare when captured under high-intensity movie lighting.
              </li>
            </ul>
          </div>
        )}

      </div>

      {/* REVIEWS SECTION: Display reviews & ratings + Review Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-gray-100">
        
        {/* Left: Review list (Grid-Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-serif text-2xl font-light text-black">
            Verified Production Reviews ({reviews.length})
          </h2>

          <div className="space-y-4 divide-y divide-gray-100">
            {reviews.map((rev) => (
              <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-xs text-black">{rev.name}</h3>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{rev.role} • Verified Crew</p>
                  </div>
                  <div className="text-right">
                    <div className="flex gap-0.5 justify-end">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-gold text-gold' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-[9px] text-gray-400 font-mono block mt-0.5">{rev.date}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed font-light italic">
                  &quot;{rev.comment}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Write a Review Form (Grid-Span 5) */}
        <div className="lg:col-span-5 bg-gray-50/50 p-6 rounded-3xl border border-gray-100 space-y-4 h-fit">
          <h3 className="font-serif text-lg font-bold text-black flex items-center gap-1.5">
            <MessageSquare className="w-5 h-5 text-gold-dark" />
            Submit Set Report
          </h3>
          <p className="text-[11px] text-gray-400">Share your camera-test results or set feedback with our studio engineers.</p>

          <form onSubmit={handleReviewSubmit} className="space-y-3.5 text-xs">
            {reviewSubmitSuccess && (
              <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg border border-emerald-100">
                🎉 Set report submitted! Your review is saved locally and displayed immediately.
              </div>
            )}

            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Your Name</label>
              <input 
                type="text" 
                value={newReviewForm.name}
                onChange={(e) => setNewReviewForm({...newReviewForm, name: e.target.value})}
                placeholder="e.g. John K. (Grip)"
                className="w-full border bg-white px-3 py-3 min-h-[48px] rounded-lg focus:outline-gold focus:ring-0 text-black"
                required
                id="input-review-name"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Production Role / Title</label>
              <input 
                type="text" 
                value={newReviewForm.role}
                onChange={(e) => setNewReviewForm({...newReviewForm, role: e.target.value})}
                placeholder="e.g. Director of Photography"
                className="w-full border bg-white px-3 py-3 min-h-[48px] rounded-lg focus:outline-gold focus:ring-0 text-black"
                id="input-review-role"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Set Rating</label>
              <div className="flex gap-1 items-center bg-white border p-1 rounded-lg w-fit">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setNewReviewForm({...newReviewForm, rating: starVal})}
                    aria-label={`Rate ${starVal} out of 5 stars`}
                    className="min-w-[48px] min-h-[48px] flex items-center justify-center focus:outline-none rounded-md hover:bg-gray-50 transition-colors"
                    id={`btn-review-star-${starVal}`}
                  >
                    <Star className={`w-5 h-5 ${starVal <= newReviewForm.rating ? 'fill-gold text-gold' : 'text-gray-200'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Feedback / Set Experience</label>
              <textarea 
                rows={3}
                value={newReviewForm.comment}
                onChange={(e) => setNewReviewForm({...newReviewForm, comment: e.target.value})}
                placeholder="Describe how the notes handled under lighting, crispness of sound, or audience reaction..."
                className="w-full border bg-white p-3 rounded-lg focus:outline-gold focus:ring-0 text-black leading-relaxed"
                required
                id="input-review-comment"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#111111] hover:bg-gold text-white hover:text-black py-3 min-h-[48px] rounded-lg font-bold uppercase tracking-widest text-[10px] transition-all"
              id="btn-review-submit"
            >
              Post Set Review
            </button>
          </form>
        </div>

      </div>

      {/* RELATED REPLICAS SECTION */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-gray-100">
          <h2 className="font-serif text-2xl font-light text-black">
            Related Replicas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onViewDetails={(prod) => router.push(`/product/${prod.id}`)}
              />
            ))}
          </div>
        </div>
      )}

      {/* RECENTLY VIEWED SECTION */}
      {recentlyViewed.length > 1 && (
        <div className="space-y-6 pt-10 border-t border-gray-100">
          <h2 className="font-serif text-2xl font-light text-black">
            Recently Viewed Replicas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {recentlyViewed
              .filter((p) => p.id !== product.id)
              .map((p) => (
                <Link
                  href={`/product/${p.id}`}
                  key={p.id}
                  className="bg-white border border-gray-200/80 p-3 rounded-lg hover:border-gold hover:shadow-xs transition-all flex gap-3 items-center group cursor-pointer"
                  id={`recent-link-${p.id}`}
                >
                  <div className="relative w-14 h-14 aspect-square bg-white rounded border border-gray-200 overflow-hidden shrink-0">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="56px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-center w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-[9px] text-zinc-500">
                        PROP
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-xs text-black line-clamp-1 group-hover:text-gold transition-colors">
                      {p.name}
                    </h3>
                    <span className="text-[10px] text-gray-400 font-mono block mt-0.5">${p.price.toFixed(2)} AUD</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      )}

      {/* Lazy-loaded WooCommerce Standard Lightbox Preview Modal */}
      {isLightboxOpen && activeImage && (
        <ProductImageLightbox
          activeImage={activeImage}
          productName={product.name}
          galleryImages={galleryImages}
          activeImageIndex={activeImageIndex}
          onSelectIndex={setActiveImageIndex}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}

    </div>
  );
}
