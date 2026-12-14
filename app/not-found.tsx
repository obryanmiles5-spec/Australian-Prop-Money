import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-3xl font-serif font-bold text-black mb-4">404 - Page Not Found</h1>
      <p className="text-gray-500 mb-8 max-w-md">
        The page you are looking for does not exist or may have moved to a new catalog URL.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="bg-black text-white px-6 py-3 min-h-[48px] inline-flex items-center justify-center rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gold hover:text-black transition-colors"
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className="border border-gray-300 text-black px-6 py-3 min-h-[48px] inline-flex items-center justify-center rounded-xl font-bold uppercase tracking-wider text-xs hover:border-black transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
