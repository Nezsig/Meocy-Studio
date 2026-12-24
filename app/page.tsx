import type { Metadata } from 'next';
import { Page as Shell, Button, Eyebrow, Heading, wrap } from '../components/Ui';
import { CallToAction, Reasons, ServiceCards, Slogans, Steps } from '../components/Sections';
import { WorkGrid } from '../components/WorkGrid';
import { showreel } from '../data/agency';
import { organizationJsonLd, pageMetadata, websiteJsonLd } from '../lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: 'MEOCY — Digital Agency for Motion & Social Content',
  description: 'Social content, motion graphics, product commercials and brand identities for businesses worldwide.',
});

const jsonLd = { '@context': 'https://schema.org', '@graph': [organizationJsonLd, websiteJsonLd] };

export default function Home() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className={`${wrap} grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <Eyebrow>Independent digital agency · Milan / Worldwide</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(3rem,9vw,6.6rem)] leading-[0.98] tracking-tighter-display">We put brands<br /><em>in motion.</em></h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate2">We create scroll-stopping social content, motion graphics, product commercials and brand identities for businesses around the world.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Start a Project ↗</Button>
            <Button href="/work" tone="line">Explore Our Work</Button>
          </div>
        </div>
        {showreel ? (
          <video src={showreel} autoPlay muted loop playsInline className="aspect-[4/5] w-full rounded-xl2 object-cover" />
        ) : (
          <div aria-hidden className="grid aspect-[4/5] max-h-[560px] w-full content-center justify-items-center rounded-xl2 bg-ink text-center">
            {['Social', 'Motion', 'Product', 'Brand'].map((w, i) => (
              <span key={w} className={`word block font-display text-[clamp(3rem,8vw,5.4rem)] italic leading-[1.05] ${i % 2 ? 'text-chalk' : 'text-accent'}`} style={{ animationDelay: `${i * -0.8}s` }}>{w}</span>
            ))}
          </div>
        )}
      </section>
      <ServiceCards />
      <Slogans />
      <section className={`${wrap} py-20 sm:py-28`}>
        <Heading eyebrow="Selected work" title="Concepts in motion." />
        <WorkGrid limit={8} />
        <div className="mt-10"><Button href="/work" tone="line">See all work ↗</Button></div>
      </section>
      <Steps />
      <Reasons />
      <CallToAction />
    </Shell>
  );
}
