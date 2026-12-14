import React from 'react';
import Link from 'next/link';

interface CategoryDescriptionProps {
  categoryId: string;
  className?: string;
  linkClassName?: string;
}

export default function CategoryDescription({
  categoryId,
  className = 'text-xs sm:text-sm text-zinc-600 font-light leading-relaxed',
  linkClassName = 'text-black font-medium underline decoration-gold/70 underline-offset-2 hover:text-gold transition-colors',
}: CategoryDescriptionProps) {
  if (categoryId === 'prop-money-australia' || categoryId === 'australian-notes') {
    return (
      <p className={className}>
        Shop camera-ready <strong className="font-semibold text-black">Prop Money Australia</strong> ($10–$100 AUD old and new series) crafted on non-glare matte paper under{' '}
        <a
          href="https://www.rba.gov.au/banknotes/using-banknote-images/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          Reserve Bank of Australia guidelines
        </a>{' '}
        for film and{' '}
        <a
          href="https://www.screenaustralia.gov.au/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          Screen Australia
        </a>
        -calibre shoots. Review our{' '}
        <Link href="/faq" className={linkClassName}>
          RBA compliance FAQ
        </Link>{' '}
        or request{' '}
        <Link href="/wholesale" className={linkClassName}>
          wholesale production bundles
        </Link>
        .
      </p>
    );
  }

  if (categoryId === 'prop-money-euro') {
    return (
      <p className={className}>
        Order realistic <strong className="font-semibold text-black">Prop Money Euro</strong> (€10–€200 studio banknotes) printed on non-reflective matte paper aligned with{' '}
        <a
          href="https://www.ecb.europa.eu/euro/banknotes/html/index.en.html"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          European Central Bank standards
        </a>{' '}
        for international cinema and{' '}
        <a
          href="https://www.imdb.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          IMDb
        </a>
        -featured dramas. Pair with{' '}
        <Link href="/shop/prop-money-australia" className={linkClassName}>
          Prop Money Australia
        </Link>{' '}
        or book a{' '}
        <Link href="/wholesale" className={linkClassName}>
          custom studio quote
        </Link>
        .
      </p>
    );
  }

  if (categoryId === 'prop-money-uk') {
    return (
      <p className={className}>
        Source studio-grade <strong className="font-semibold text-black">Prop Money UK</strong> (£10–£50 British Pound Sterling replica stacks) following{' '}
        <a
          href="https://www.bankofengland.co.uk/banknotes/using-images-of-banknotes"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          Bank of England banknote rules
        </a>{' '}
        for television and{' '}
        <a
          href="https://www.bfi.org.uk/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          BFI
        </a>{' '}
        stage productions. Explore our{' '}
        <Link href="/shop/prop-money-euro" className={linkClassName}>
          Prop Money Euro
        </Link>{' '}
        range or read our{' '}
        <Link href="/blog" className={linkClassName}>
          film prop journal
        </Link>
        .
      </p>
    );
  }

  return null;
}
