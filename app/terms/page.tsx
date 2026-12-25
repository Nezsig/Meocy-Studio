import type { Metadata } from 'next';
import { Page, wrap } from '../../components/Ui';
import { deliveryRule, monthlyRule, revisionRule } from '../../data/agency';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/terms', title: 'Terms & Conditions — MEOCY', description: 'Terms for MEOCY digital agency services.' });

const sections = [
  ['Services.', 'MEOCY provides social media content, motion graphics, product advertising, video editing, brand identity and monthly creative content, as agreed for each project.'],
  ['Requests and quotations.', 'Submitting a form is a request, not an order. Work starts once we agree the scope, price and timeline in writing.'],
  ['Prices and payment.', 'Prices are in euro (€). Payment terms are set out in your quotation.'],
  ['Your materials.', 'You confirm that you have the right to use the logos, images, footage, music and other materials you send us.'],
  ['Music and source files.', 'Music is available upon request. Additional licensing costs may apply. Client-provided music with appropriate usage rights is accepted. Editable source files are not part of standard packages and are quoted separately where available.'],
  ['Delivery.', deliveryRule],
  ['Revisions.', `The number of revisions is that of your package or quotation. ${revisionRule}`],
  ['Monthly services.', monthlyRule],
  ['Cancellation.', 'If you need to cancel or change a project, tell us as early as possible. Cancellation and refund terms are confirmed in your quotation, subject to applicable law.'],
  ['Portfolio and usage.', 'Unless we agree otherwise in writing, MEOCY may show delivered work in its portfolio and social media. You receive the agreed usage rights once payment is complete.'],
  ['Liability.', 'To the extent permitted by law, our liability is limited to the amount you paid for the service.'],
  ['Governing law.', 'These terms are governed by the laws of Italy. Contact: hello@meocy.com.'],
];

export default function Terms() {
  return (
    <Page>
      <div className={`${wrap} py-16 sm:py-24`}><div className="max-w-2xl">
        <h1 className="font-display text-5xl">Terms &amp; Conditions</h1>
        <p className="mt-3 text-[14px] text-slate2">Last updated: December 2026</p>
        {sections.map(([h, p]) => (<section key={h} className="mt-8"><h2 className="font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-slate2">{p}</p></section>))}
      </div></div>
    </Page>
  );
}
