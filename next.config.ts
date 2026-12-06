import type { NextConfig } from 'next';

/**
 * Security headers. The site loads no third party script by default, so the
 * policy starts closed and is opened only where a feature genuinely needs it.
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [400, 640, 800, 1080, 1200, 1920],
    imageSizes: [200, 260, 400],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/go/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    // Comparison slugs are canonicalised alphabetically. Anything arriving in
    // the reverse order is permanently redirected in src/app/(site)/compare.
    return [];
  },
};

export default nextConfig;
