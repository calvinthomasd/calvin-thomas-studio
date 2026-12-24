import type { NextConfig } from 'next'
import photoSizes from './src/images/sizes.json'

const isDev = process.env.NODE_ENV !== 'production'

// next/font self-hosts the Google fonts at build time, so font-src stays 'self'.
// Next.js emits inline bootstrap scripts, so script-src needs 'unsafe-inline'
// (dev also needs 'unsafe-eval' for React's debugging tools).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const nextConfig: NextConfig = {
  images: {
    // Photos are ready-made files, not resized by the host. See scripts/photos.mjs.
    loader: 'custom',
    loaderFile: './src/images/loader.ts',
    deviceSizes: photoSizes.deviceSizes,
    imageSizes: photoSizes.imageSizes,
  },
  // Enables gzip/brotli compression
  compress: true,
  // Strict mode for catching issues in dev
  reactStrictMode: true,
  // Removes X-Powered-By header
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ],
      },
      {
        // The names change whenever a photo changes, so browsers can keep these for a year.
        source: '/photos/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/professional-pricing',    destination: '/professionals/pricing', permanent: true },
      { source: '/headshot-pricing',        destination: '/pricing',               permanent: true },
      { source: '/actor-pricing',           destination: '/actors/pricing',        permanent: true },
      { source: '/booking',                 destination: '/bookings',              permanent: true },
      { source: '/actor-headshots-toronto', destination: '/actors',                permanent: true },
      { source: '/2259-2',                  destination: '/',                      permanent: true },
      { source: '/index.html',              destination: '/',                      permanent: true },
    ]
  },
}

export default nextConfig
