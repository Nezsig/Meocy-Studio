import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Page, Button, Eyebrow, Heading, wrap, h2 } from '../../../components/Ui';
import { CallToAction } from '../../../components/Sections';
import { deliveryRule, priceNote, projects, revisionRule, servicePages, services } from '../../../data/agency';
import { pageMetadata } from '../../../lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => (process.env.NEXT_PUBLIC_PROTOTYPES === 'true' ? servicePages.map((p) => ({ slug: p.slug })) : []);

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = servicePages.find((p) => p.slug === params.slug);
  const service = services.find((s) => s.id === page?.serviceId);
  return page && service ? pageMetadata({ path: `/services/${page.slug}`, title: `${service.title} — MEOCY Digital Agency`, description: page.intro.slice(0, 155).replace(/\s+\S*$/, '') + '…' }) : {};
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const page = servicePages.find((p) => p.slug === params.slug);
  const service = services.find((s) => s.id === page?.serviceId);
  if (!page || !service) notFound();
  const examples = projects.filter((p) => p.categories.includes(page.category)).slice(0, 4);
  const list = (title: string, items: string[]) => (
    <div><h2 className="font-display text-3xl">{title}</h2><ul className="mt-4 space-y-2">{items.map((x) => <li key={x}>✓ {x}</li>)}</ul></div>
  );
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Eyebrow>{service.title}</Eyebrow>
        <h1 className={`${h2} max-w-3xl`}>{page.title}</h1>
        <p className="mt-5 max-w-2xl text-slate2">{page.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`/contact?service=${encodeURIComponent(service.option)}`}>Request a Quote ↗</Button>
          <Button href="/pricing" tone="line">See pricing</Button>
        </div>
        <p className="mt-4 text-[14px] font-medium">From €49. {priceNote}</p>
      </section>
      <section className={`${wrap} grid gap-10 pb-16 md:grid-cols-2`}>{list('A good fit for', page.goodFor)}{list('What you send us', page.youSend)}</section>
      <section className={`${wrap} pb-16`}>
        <Heading eyebrow="Concept projects" title="Our own samples." />
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {examples.map((p) => (
            <li key={p.slug}><Link href={`/work?sample=${p.slug}`} className="block">
              <img src={`/video/${p.slug}.webp`} alt="" width={540} height={960} loading="lazy" className="aspect-[9/16] w-full rounded-xl2 object-cover" />
              <p className="mt-3 font-semibold">{p.title}</p><p className="text-[14px] text-slate2">{p.kind}</p>
            </Link></li>
          ))}
        </ul>
      </section>
      <section className={`${wrap} max-w-3xl pb-16`}>
        <h2 className="font-display text-3xl">Questions</h2>
        {[...page.questions, ['When do I get the first preview?', deliveryRule] as [string, string], ['What counts as a revision?', revisionRule] as [string, string]].map(([q, a]) => (
          <details key={q} className="border-b border-mist py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-slate2">{a}</p></details>
        ))}
      </section>
      <CallToAction />
    </Page>
  );
}
