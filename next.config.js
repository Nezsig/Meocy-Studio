/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Analytics only in the Vercel production build; Preview, development and unset environments fail closed.
  env: {
    NEXT_PUBLIC_ANALYTICS_ENABLED: process.env.VERCEL_ENV === 'production' ? 'true' : 'false',
  },
  // Low-risk hardening headers. No Content-Security-Policy yet (needs a separately tested rollout).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
    ];
  },
  // Permanent redirects for old Google-indexed URLs
  // Old photography URLs (indexed by Google and used in ads) go to their nearest new page.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/booking', destination: '/', permanent: true },
      { source: '/milan-photoshoot', destination: '/', permanent: true },
      { source: '/paris-photoshoot', destination: '/', permanent: true },
      { source: '/collaborate', destination: '/', permanent: true },
      { source: '/work-with-meocy', destination: '/', permanent: true },
      { source: '/booking-policy', destination: '/terms', permanent: true },
      { source: '/packages', destination: '/pricing', permanent: true },
    ];
  },
};
module.exports = nextConfig;
