import type { NextConfig } from 'next';

const config: NextConfig = {
  output: process.env.BUILDVO_STATIC_PREVIEW === 'true' ? 'export' : undefined,
  poweredByHeader: false,
  trailingSlash: false,
  images: { formats: ['image/avif', 'image/webp'], unoptimized: process.env.BUILDVO_STATIC_PREVIEW === 'true' },
  async redirects() {
    return [{ source: '/:path*', has: [{ type: 'host', value: 'www.buildvo.com' }], destination: 'https://buildvo.com/:path*', statusCode: 301 }];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' }
    ] }];
  }
};
export default config;
