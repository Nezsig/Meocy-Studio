import type { Metadata } from 'next';
import Link from 'next/link';
import { Page, wrap } from '../../components/Ui';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/privacy', title: 'Privacy Policy — MEOCY', description: 'How MEOCY collects, uses and keeps personal data, and your rights under GDPR.' });

const sections = [
  ['Who we are.', 'MEOCY is a digital creative agency run by Chamila Prasanna, based in Milan, Italy. For privacy questions, contact hello@meocy.com.'],
  ['What we collect.', 'The details you put in the project request form (name, email, WhatsApp number, country, business details, project brief and links to your files) and the messages you send us. Bookings and enquiries sent before this website became a digital agency are kept in our mailboxes.'],
  ['How we use it.', 'To reply to you, prepare a quotation, produce and deliver your project, and send related emails. We never sell your data.'],
  ['Legal basis (GDPR).', 'We process your data to respond to your request and to take steps toward a possible contract.'],
  ['Who processes it for us.', 'Vercel (website hosting), Resend (sending request emails) and Google (Gmail, which receives our internal notifications).'],
  ['Analytics and marketing.', 'Google Analytics 4 and Meta Pixel run only if you enable them, and both are off by default. With consent, campaign tags (UTM) from the link you arrived through are attached to our internal notification of your request.'],
  ['Technical data.', 'Our host processes standard technical data such as IP addresses. When you submit the form, your IP address is also held briefly in server memory to limit spam.'],
  ['Browser storage.', 'Your consent choices (meocy-consent, meocy-consent-dismissed) are kept in local storage. Campaign details (meocy_attribution) are kept for the current tab only, if you consented.'],
  ['How long we keep it.', 'Request emails are kept in our mailboxes and our email provider’s systems. Fixed retention periods are not yet defined and will be published here once they are.'],
  ['Your rights.', 'You can ask to access, correct or delete your data, or object to its use, by emailing hello@meocy.com. You may also complain to the Garante per la protezione dei dati personali.'],
];

export default function Privacy() {
  return (
    <Page>
      <div className={`${wrap} py-16 sm:py-24`}><div className="max-w-2xl">
        <h1 className="font-display text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-[14px] text-slate2">Last updated: December 2026</p>
        {sections.map(([h, p]) => (<section key={h} className="mt-8"><h2 className="font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-slate2">{p}</p></section>))}
        <p className="mt-8"><Link href="/cookie-policy" className="underline">Cookie Policy</Link></p>
      </div></div>
    </Page>
  );
}
