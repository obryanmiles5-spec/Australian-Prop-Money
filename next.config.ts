import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function createNextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://*.clarity.ms",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://drive.google.com https://lh3.googleusercontent.com https://*.googleusercontent.com https://images.unsplash.com https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://c.clarity.ms https://*.clarity.ms",
    "font-src 'self' data: https://fonts.gstatic.com",
    `connect-src 'self'${isDev ? ' ws: wss:' : ''} https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://*.clarity.ms https://drive.google.com https://lh3.googleusercontent.com https://*.googleusercontent.com`,
    "frame-src 'self' https://www.youtube.com https://youtube.com https://drive.google.com",
    "object-src 'none'",
    "base-uri 'self'",
  ].join('; ') + ';';

  return {
    // Isolate dev server artifacts from `next build` so builds never corrupt a live dev server.
    distDir: isDev ? '.next-dev' : '.next',
    reactStrictMode: true,
    poweredByHeader: false,
    compress: true,
    experimental: {
      optimizePackageImports: ['lucide-react', 'motion'],
    },
    async headers() {
      const commonHeaders = [
        {
          key: 'Access-Control-Allow-Origin',
          value: '*',
        },
        {
          key: 'Access-Control-Allow-Methods',
          value: 'GET, POST, PUT, DELETE, OPTIONS, HEAD',
        },
        {
          key: 'Access-Control-Allow-Headers',
          value:
            'X-Requested-With, Content-Type, Authorization, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Url, Accept',
        },
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
        {
          key: 'Content-Security-Policy',
          value: cspDirectives,
        },
        ...(!isDev
          ? [
              {
                key: 'Strict-Transport-Security',
                value: 'max-age=31536000; includeSubDomains; preload',
              },
            ]
          : []),
      ];

      const apiHeaders = {
        source: '/api/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      };

      if (isDev) {
        return [
          apiHeaders,
          {
            // Never cache unhashed dev chunks; caching them causes hydration mismatches after edits.
            source: '/_next/static/:path*',
            headers: [
              {
                key: 'Cache-Control',
                value: 'no-store, must-revalidate',
              },
            ],
          },
          {
            // Purge any previously cached immutable dev chunks on full document reloads in dev.
            source: '/((?!_next|api|images|icon\\.svg|favicon\\.ico).*)',
            missing: [{ type: 'header', key: 'rsc' }],
            headers: [
              {
                key: 'Clear-Site-Data',
                value: '"cache"',
              },
              {
                key: 'Cache-Control',
                value: 'no-store, must-revalidate',
              },
            ],
          },
          {
            source: '/:path*',
            headers: commonHeaders,
          },
        ];
      }

      return [
        apiHeaders,
        {
          source: '/images/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable',
            },
          ],
        },
        {
          source: '/icon.svg',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=86400, stale-while-revalidate=604800',
            },
          ],
        },
        {
          source: '/:path*',
          headers: commonHeaders,
        },
      ];
    },
    async redirects() {
      return [
        {
          source: '/shop/australian-notes',
          destination: '/shop/prop-money-australia',
          permanent: true,
        },
        {
          source: '/shop/australian-dollar',
          destination: '/shop/prop-money-australia',
          permanent: true,
        },
        {
          source: '/shop/us-dollar',
          destination: '/shop/prop-money-australia',
          permanent: true,
        },
        {
          source: '/product/100-australian-dollar-prop-note',
          destination: '/product/100-aud-new-prop-money',
          permanent: true,
        },
        {
          source: '/blog/how-prop-money-is-used-in-film',
          destination: '/blog/where-to-buy-realistic-australian-prop-money-film-photography',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$10-aud-old',
          destination: '/product/10-aud-old-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$20-aud-old',
          destination: '/product/20-aud-old-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$50-aud-old',
          destination: '/product/50-aud-old-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$100-aud-old',
          destination: '/product/100-aud-old-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$10-aud-new',
          destination: '/product/10-aud-new-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$20-aud-new',
          destination: '/product/20-aud-new-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$50-aud-new',
          destination: '/product/50-aud-new-prop-money',
          permanent: true,
        },
        {
          source: '/product/buy-counterfeit-$100-aud-new',
          destination: '/product/100-aud-new-prop-money',
          permanent: true,
        },
      ];
    },
    images: {
      // Serve pre-optimized static assets directly from /images/* so Vercel
      // deployments never fail with 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED
      // when Image Optimization quota is exhausted.
      unoptimized: true,
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'drive.google.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'lh3.googleusercontent.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: '*.googleusercontent.com',
          port: '',
          pathname: '/**',
        },
      ],
    },
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    ...(process.env.VERCEL ? {} : { output: 'standalone' as const }),
    webpack: (config, { dev }) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      return config;
    },
  };
}
