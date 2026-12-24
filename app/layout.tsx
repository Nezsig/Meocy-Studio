// Self-hosted fonts (same files, weights and styles as the former Google Fonts import).
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Providers } from './providers';
import { DEFAULT_SOCIAL_IMAGE } from '../lib/seo';
import { CookieBanner } from '../components/CookieBanner';
import { ConsentGate } from '../components/ConsentGate';
import { AttributionCapture } from '../components/AttributionCapture';

export const metadata: Metadata = {
  metadataBase: new URL('https://meocy.com'),
  title: 'MEOCY — Digital Agency for Motion & Social Content',
  description:
    'Social content, motion graphics, product commercials and brand identities for businesses worldwide.',
  // Site-wide fallbacks only (e.g. the 404 page). Pages set their own URL/title/description via pageMetadata().
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: { type: 'website', siteName: 'MEOCY', locale: 'en_US', images: [DEFAULT_SOCIAL_IMAGE] },
  twitter: { card: 'summary_large_image', images: [{ url: DEFAULT_SOCIAL_IMAGE.url, alt: DEFAULT_SOCIAL_IMAGE.alt }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Scripts loaded dynamically after consent in ConsentGate */}
      </head>
      <body>
        <Providers>
          <ConsentGate />
          <AttributionCapture />
          <CookieBanner />
          {children}
        </Providers>
      </body>
    </html>
  );
}
