import type { Metadata } from 'next';
import { Page, Heading, wrap } from '../../components/Ui';
import { WorkGrid } from '../../components/WorkGrid';
import { CallToAction, CaseStudies, BeforeAfter } from '../../components/Sections';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/work', title: 'Our Work — MEOCY Digital Agency', description: 'Concept projects in motion, advertising, social media and branding by MEOCY.' });

export default function Work() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="Our work" title="Ideas, set in motion." />
        <p className="mt-4 max-w-xl text-slate2">Concept projects are our own samples, not client commissions.</p>
        <h2 className="sr-only">Projects</h2>
        <WorkGrid />
      </section>
      <CaseStudies />
      <BeforeAfter />
      <CallToAction />
    </Page>
  );
}
