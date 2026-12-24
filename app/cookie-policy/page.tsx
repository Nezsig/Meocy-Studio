import type { Metadata } from 'next';
import { Page, wrap } from '../../components/Ui';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/cookie-policy', title: 'Cookie Policy — MEOCY', description: 'How meocy.com uses cookies and browser storage.' });

export default function Cookies() {
  return (
    <Page>
      <div className={`${wrap} py-16 sm:py-24`}><div className="max-w-2xl space-y-5 leading-relaxed text-slate2">
        <h1 className="font-display text-5xl text-ink">Cookie Policy</h1>
        <p>Essential storage keeps your consent choices (meocy-consent and meocy-consent-dismissed).</p>
        <p>Analytics (Google Analytics 4) and marketing (Meta Pixel) are optional, off by default, and load only after you enable them.</p>
        <p>If you consent, campaign details (meocy_attribution) are stored for the current browser tab only.</p>
        <p>You can change your choice at any time with “Cookie settings” in the footer.</p>
      </div></div>
    </Page>
  );
}
