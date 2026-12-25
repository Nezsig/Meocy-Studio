/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Analytics only in the Vercel production build; Preview, development and unset environments fail closed.
  env: {
    NEXT_PUBLIC_ANALYTICS_ENABLED: process.env.VERCEL_ENV === 'production' ? 'true' : 'false',
    // Pages and layouts still awaiting owner review. Off in the Vercel production build.
    NEXT_PUBLIC_PROTOTYPES: process.env.VERCEL_ENV === 'production' ? 'false' : 'true',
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
  // Old photography URLs with a relevant new page. Old URLs with no replacement answer 410 (lib/gone.ts).
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/booking-policy', destination: '/terms', permanent: true },
      { source: '/packages', destination: '/pricing', permanent: true },
    ];
  },
};
module.exports = nextConfig;
