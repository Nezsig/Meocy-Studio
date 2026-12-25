import type { Metadata } from 'next';
import { Page, Button, Heading, wrap } from '../../components/Ui';
import { CallToAction, Steps } from '../../components/Sections';
import Link from 'next/link';
import { servicePages, services } from '../../data/agency';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/services', title: 'Services — MEOCY Digital Agency', description: 'Social media content, motion graphics, product advertising, video editing, brand identity and monthly content.' });

export default function Services() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="Services" title="One partner for moving brands." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="flex scroll-mt-28 flex-col rounded-xl2 border border-mist bg-chalk p-7">
              <p className="text-[12px] font-semibold text-slate2">0{i + 1}</p>
              <h2 className="mt-6 font-display text-3xl">{s.title}</h2>
              <p className="mt-2 text-slate2">{s.about}</p>
              <p className="mt-4 text-[13px] leading-relaxed text-slate2">{s.items.join(' · ')}</p>
              <p className="mt-5 border-t border-mist pt-5 text-[13px] font-semibold uppercase tracking-wide">What you receive</p>
              <ul className="mt-3 space-y-2 text-[14.5px]">{s.gets.map((x) => <li key={x}>✓ {x}</li>)}</ul>
              <p className="mt-5 font-semibold">{s.id === 'branding' || s.id === 'editing' ? 'Custom quote' : s.id === 'monthly' ? 'From €249 / month' : s.id === 'social' ? 'From €49 for one basic reel' : 'From €49'}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href={`/contact?service=${encodeURIComponent(s.option)}`}>Request a Quote ↗</Button>
                <Button href={s.examples} tone="line">{s.id === 'monthly' ? 'View Packages' : s.id === 'editing' ? 'View All Work' : 'View Examples'}</Button>
              </div>
              {process.env.NEXT_PUBLIC_PROTOTYPES === 'true' && servicePages.filter((p) => p.serviceId === s.id).map((p) => <Link key={p.slug} href={`/services/${p.slug}`} className="mt-2 inline-flex min-h-[44px] items-center text-[14px] font-medium underline">Read more about {s.title}</Link>)}
            </article>
          ))}
        </div>
      </section>
      <Steps />
      <CallToAction />
    </Page>
  );
}
