'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProductImageLightboxProps {
  activeImage: string;
  productName: string;
  galleryImages: string[];
  activeImageIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export default function ProductImageLightbox({
  activeImage,
  productName,
  galleryImages,
  activeImageIndex,
  onSelectIndex,
  onClose,
}: ProductImageLightboxProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-xs"
      onClick={onClose}
      id="product-image-lightbox"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="absolute top-4 right-4 sm:top-5 sm:right-5 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white/95 hover:bg-gold text-black flex items-center justify-center shadow-lg transition-colors cursor-pointer z-20"
      >
        <X className="w-5 h-5" />
      </button>

      {galleryImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((activeImageIndex - 1 + galleryImages.length) % galleryImages.length);
            }}
            aria-label="Previous product image"
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white/90 hover:bg-gold text-black flex items-center justify-center shadow-lg transition-colors cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((activeImageIndex + 1) % galleryImages.length);
            }}
            aria-label="Next product image"
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white/90 hover:bg-gold text-black flex items-center justify-center shadow-lg transition-colors cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="relative w-full max-w-2xl aspect-square bg-white rounded-lg overflow-hidden border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={activeImage}
          alt={productName}
          fill
          sizes="(max-width: 768px) 95vw, 672px"
          referrerPolicy="no-referrer"
          className="object-cover object-center w-full h-full"
        />
      </div>
    </div>
  );
}
