import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Page, Button, Eyebrow, wrap, h2 } from '../../../components/Ui';
import { projectPages, projects } from '../../../data/agency';
import { SITE_URL, ORGANIZATION_ID, pageMetadata } from '../../../lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => (process.env.NEXT_PUBLIC_PROTOTYPES === 'true' ? projectPages.map((p) => ({ slug: p.slug })) : []);

const find = (slug: string) => {
  const page = projectPages.find((p) => p.slug === slug);
  const project = projects.find((p) => p.slug === page?.video);
  return page && project ? { page, project } : null;
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const x = find(params.slug);
  return x ? pageMetadata({ path: `/work/${x.page.slug}`, title: `${x.page.heading} — MEOCY`, description: x.page.description }) : {};
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const x = find(params.slug);
  if (!x) notFound();
  const { page, project: p } = x;
  const video = `/video/${p.slug}.mp4`;
  const poster = `/video/${p.slug}.webp`;
  const facts = ([['Type', p.kind], ['Industry', p.industry], ['Creative technique', p.technique], ['Duration', `${p.seconds} sec`], ['Aspect ratio', '9:16']] as const).filter(([, v]) => v);
  const related = projects.filter((o) => o.slug !== p.slug && o.categories.some((c) => p.categories.includes(c))).slice(0, 4);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: page.heading, description: page.description,
    thumbnailUrl: [`${SITE_URL}${poster}`], contentUrl: `${SITE_URL}${video}`, uploadDate: `${page.uploadDate}T00:00:00+01:00`,
    duration: `PT${p.seconds}S`, publisher: { '@id': ORGANIZATION_ID },
  };
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={`${wrap} grid gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1.1fr]`}>
        <video src={video} poster={poster} controls playsInline preload="metadata" aria-label={`${p.title}: concept video`} className="mx-auto aspect-[9/16] max-h-[75vh] w-full max-w-[420px] rounded-xl2 bg-ink" />
        <div>
          <Eyebrow>Concept Project</Eyebrow>
          <h1 className={h2}>{page.heading}</h1>
          <p className="mt-5 text-slate2">{page.description}</p>
          {page.approach && <><h2 className="mt-6 font-semibold">Production approach</h2><p className="mt-1 text-slate2">{page.approach}</p></>}
          <dl className="mt-6 divide-y divide-mist border-y border-mist">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[150px_1fr] gap-3 py-2 text-[14px]"><dt className="font-semibold">{k}</dt><dd className="text-slate2">{v}</dd></div>)}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?project=${p.slug}`}>Create Something Like This ↗</Button>
            <Button href="/work" tone="line">All work</Button>
          </div>
        </div>
      </article>
      <section className={`${wrap} pb-20`}>
        <h2 className="font-display text-3xl">Related projects</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {related.map((r) => {
            const own = projectPages.find((o) => o.video === r.slug);
            return (
              <li key={r.slug}>
                <Link href={own ? `/work/${own.slug}` : `/work?sample=${r.slug}`} className="block">
                  <img src={`/video/${r.slug}.webp`} alt="" width={540} height={960} loading="lazy" className="aspect-[9/16] w-full rounded-xl2 object-cover" />
                  <p className="mt-3 font-semibold">{r.title}</p>
                  <p className="text-[14px] text-slate2">{r.kind}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </Page>
  );
}
