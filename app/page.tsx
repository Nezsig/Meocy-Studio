import type { Metadata } from 'next';
import ReactDOM from 'react-dom';
import { Page as Shell, Button, Eyebrow, Heading, wrap } from '../components/Ui';
import { CallToAction, FaqList, PricingPreview, TrustPoints, BeforeAfter, Reasons, ServiceCards, Slogans, Steps } from '../components/Sections';
import { WorkGrid } from '../components/WorkGrid';
import { Video } from '../components/Video';
import { showreel } from '../data/agency';
import { organizationJsonLd, pageMetadata, websiteJsonLd } from '../lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: 'MEOCY — Digital Agency for Motion & Social Content',
  description: 'Social content, motion graphics, product commercials and brand identities for businesses worldwide.',
});

const jsonLd = { '@context': 'https://schema.org', '@graph': [organizationJsonLd, websiteJsonLd] };

export default function Home() {
  ReactDOM.preload(showreel.replace('.mp4', '.webp'), { as: 'image', fetchPriority: 'high' });
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className={`${wrap} grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <Eyebrow>Independent digital agency · Milan / Worldwide</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(3rem,9vw,6.6rem)] leading-[0.98] tracking-tighter-display">We put brands<br /><em>in motion.</em></h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate2">Send us your product photos, logo or raw footage. We turn them into professional commercials, motion graphics and social content for your brand.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Start a Project ↗</Button>
            <Button href="/work" tone="line">Explore Our Work</Button>
          </div>
          <p className="mt-5 text-[13.5px] font-medium">Starting from €49 · Worldwide delivery · No payment to enquire</p>
        </div>
        <Video src={showreel} label="MEOCY agency showreel" className="mx-auto w-full max-w-[340px]" />
      </section>
      <TrustPoints />
      <BeforeAfter />
      <section className={`${wrap} py-20 sm:py-28`}>
        <Heading eyebrow="Selected work" title="Concepts in motion." />
        <WorkGrid limit={8} />
        <div className={`mt-10 ${process.env.NEXT_PUBLIC_PROTOTYPES === 'true' ? 'max-sm:hidden' : ''}`}><Button href="/work" tone="line">See all work ↗</Button></div>
      </section>
      <ServiceCards />
      <Slogans />
      <Steps />
      <PricingPreview />
      <Reasons />
      <section className={`${wrap} py-20`}>
        <Heading eyebrow="FAQ" title="Before you ask." />
        <FaqList limit={4} />
        <div className="mt-8"><Button href="/faq" tone="line">All questions ↗</Button></div>
      </section>
      <CallToAction />
    </Shell>
  );
}
