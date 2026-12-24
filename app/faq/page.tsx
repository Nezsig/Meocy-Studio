import type { Metadata } from 'next';
import { Page, Heading, wrap } from '../../components/Ui';
import { CallToAction, FaqList } from '../../components/Sections';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/faq', title: 'FAQ — MEOCY Digital Agency', description: 'Answers about projects, assets, pricing, delivery and revisions.' });

export default function Faq() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="FAQ" title="Good to know." />
        <FaqList />
      </section>
      <CallToAction />
    </Page>
  );
}
