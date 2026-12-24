import type { Metadata } from 'next';
import { Page, Heading, wrap } from '../../components/Ui';
import { CallToAction, Steps } from '../../components/Sections';
import { services } from '../../data/agency';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/services', title: 'Services — MEOCY Digital Agency', description: 'Social media content, motion graphics, product advertising, video editing, brand identity and monthly content.' });

export default function Services() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="Services" title="One partner for moving brands." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="scroll-mt-28 rounded-xl2 border border-mist bg-chalk p-7">
              <p className="text-[12px] font-semibold text-slate2">0{i + 1}</p>
              <h2 className="mt-6 font-display text-3xl">{s.title}</h2>
              <p className="mt-1 text-slate2">{s.line}</p>
              <ul className="mt-5 space-y-2 border-t border-mist pt-5 text-[14.5px]">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <Steps />
      <CallToAction />
    </Page>
  );
}
