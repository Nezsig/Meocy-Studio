import type { Metadata } from 'next';
import { Page, Heading, Button, wrap } from '../../components/Ui';
import { Reasons } from '../../components/Sections';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/about', title: 'About — MEOCY Digital Agency', description: 'MEOCY is an independent digital creative agency based in Milan, working with brands worldwide.' });

export default function About() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="About us" title="Creativity without borders." />
        <div className="mt-6 max-w-xl space-y-4 text-[16.5px] leading-relaxed text-slate2">
          <p>MEOCY is an independent digital creative agency based in Milan, Italy, working with brands and businesses worldwide.</p>
          <p>We focus on modern digital advertising, motion design and brand identity.</p>
          <p>From a single product image to a complete digital campaign, we help businesses communicate through design and movement.</p>
        </div>
        <div className="mt-8"><Button href="/contact">Start a Project ↗</Button></div>
      </section>
      <Reasons />
    </Page>
  );
}
