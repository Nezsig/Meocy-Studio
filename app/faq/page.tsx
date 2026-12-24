import type { Metadata } from 'next';
import { Page, Heading, wrap } from '../../components/Ui';
import { CallToAction } from '../../components/Sections';
import { faqs } from '../../data/agency';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/faq', title: 'FAQ — MEOCY Digital Agency', description: 'Answers about projects, assets, pricing, delivery and revisions.' });

export default function Faq() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="FAQ" title="Good to know." />
        <div className="mt-10 max-w-3xl divide-y divide-mist border-y border-mist">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 leading-relaxed text-slate2">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <CallToAction />
    </Page>
  );
}
