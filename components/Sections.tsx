import React from 'react';
import Link from 'next/link';
import { beforeAfter, caseStudies, faqs, monthlyExcluded, monthlyIncluded, monthlyPackages, deliveryRule, monthlyRule, priceNote, revisionRule, starterExcludes, projectTerms, projectPackages, reasons, services, steps } from '../data/agency';
import { Button, Eyebrow, Heading, h2, wrap } from './Ui';

export function ServiceCards() {
  const cards = [['01', services[0]], ['02', { ...services[1], title: 'Motion & Video', line: 'Product ads and animation' }], ['03', services[4]]] as const;
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <Heading eyebrow="Services" title="What can we create for you?" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {cards.map(([n, s]) => (
          <Link key={n} href={`/services#${s.id}`} className="group rounded-xl2 border border-mist bg-chalk p-7 transition-colors hover:border-ink">
            <p className="text-[12px] font-semibold text-slate2">{n}</p>
            <h3 className="mt-10 font-display text-3xl">{s.title}</h3>
            <p className="mt-2 text-slate2">{s.line}</p>
            <p className="mt-6 text-[14px] font-medium underline decoration-accent decoration-2 underline-offset-4">Explore ↗</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Slogans() {
  return (
    <section className="bg-accent py-16 sm:py-24">
      <div className={wrap}>
        {['Get noticed.', 'Build recognition.', 'Make an impression.', 'Stay remembered.'].map((w, i) => (
          <p key={w} className={`font-display text-[clamp(2.4rem,8vw,6rem)] leading-[1.05] ${i % 2 ? 'italic sm:text-right' : ''}`}>{w}</p>
        ))}
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <Heading eyebrow="How it works" title="From your idea to the final delivery." />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-xl2 border border-mist bg-chalk p-6">
            <p className="font-display text-4xl">0{i + 1}</p>
            <h3 className="mt-5 font-semibold">{s.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate2">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Reasons() {
  return (
    <section className="bg-ink py-20 text-chalk sm:py-28">
      <div className={wrap}>
        <h2 className={h2}>Why work with MEOCY?</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([t, b]) => (
            <li key={t} className="border-t border-white/15 pt-4">
              <h3 className="font-semibold text-accent">{t}</h3><p className="mt-1 text-chalk/75">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cards({ list, suffix }: { list: typeof projectPackages; suffix?: string }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {list.map((p) => (
        <div key={p.id} className={`flex flex-col rounded-xl2 border p-7 ${p.best ? 'border-ink bg-accent' : 'border-mist bg-chalk'}`}>
          <h3 className="flex items-center justify-between font-semibold">{p.name}{p.best && <span className="rounded-full bg-ink px-3 py-1 text-[11px] uppercase tracking-wide text-chalk">Recommended</span>}</h3>
          <p className="mt-3 font-display text-5xl">{p.price}<span className="font-sans text-[14px]">{suffix}</span></p>
          <ul className="my-6 flex-1 space-y-2 text-[14.5px]">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          <Button href={`/contact?package=${p.id}`} tone="ink">Start a Project ↗</Button>
          {p.example && <Link href={`/work?sample=${p.example}`} className="mt-2 min-h-[44px] content-center text-center text-[14px] font-medium underline">View Example</Link>}
        </div>
      ))}
    </div>
  );
}

export function Pricing({ as = 'h2' }: { as?: 'h1' | 'h2' }) {
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <Heading as={as} eyebrow="Pricing" title="Know the cost before we start." />
      <div className="mt-10"><h2 className="sr-only">Project packages</h2><Eyebrow>Per project</Eyebrow><Cards list={projectPackages} />
        <ul className="mt-6 max-w-2xl space-y-1 text-[14px] text-slate2">{[starterExcludes, deliveryRule, revisionRule, ...projectTerms].map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div id="monthly" className="mt-14 scroll-mt-24"><h2 className="sr-only">Monthly packages</h2><Eyebrow>Monthly content</Eyebrow><Cards list={monthlyPackages} suffix=" / month" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[['Monthly production includes', monthlyIncluded], ['Quoted separately', monthlyExcluded]].map(([title, list]) => (
            <div key={title as string} className="rounded-xl2 border border-mist bg-chalk p-6">
              <h3 className="font-semibold">{title}</h3>
              <ul className="mt-3 space-y-1 text-[14.5px] text-slate2">{(list as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-[14px] text-slate2">{monthlyRule}</p>
      <p className="mt-3 max-w-2xl text-[14px] text-slate2">{priceNote}</p>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className={`${wrap} py-20 text-center`}>
      <p className="mx-auto max-w-3xl font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.05]">Your product. Our creativity. Anywhere.</p>
      <div className="mt-8"><Button href="/contact">Start a Project ↗</Button></div>
    </section>
  );
}

const trust = ['Clear quotation before production', 'Preview before final delivery', 'Revisions included', 'Direct communication', 'Defined delivery timeline'];

export function TrustPoints() {
  return (
    <section className="border-y border-mist bg-chalk">
      <ul className={`${wrap} flex flex-wrap justify-center gap-x-8 gap-y-3 py-6 text-[14px] font-medium`}>
        {trust.map((t) => <li key={t} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/20" aria-hidden />{t}</li>)}
      </ul>
    </section>
  );
}

export function PricingPreview() {
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <Heading eyebrow="Pricing" title="Videos from €49." />
      <Cards list={projectPackages} />
      <p className="mt-6 text-[14px] text-slate2">{projectTerms[1]}</p>
      <div className="mt-8"><Button href="/pricing#monthly" tone="line">Monthly packages ↗</Button></div>
    </section>
  );
}

export function FaqList({ limit }: { limit?: number }) {
  return (
    <div className="mt-10 max-w-3xl divide-y divide-mist border-y border-mist">
      {faqs.slice(0, limit).map(([q, a]) => (
        <details key={q} className="py-5">
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-3 leading-relaxed text-slate2">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function BeforeAfter() {
  if (beforeAfter.length === 0) return null;
  return (
    <section id="before-after" className={`${wrap} scroll-mt-24 py-20 sm:py-28`}>
      <Heading eyebrow="Before & after" title="One photo. A complete commercial." />
      <ul className="mt-10 grid gap-8 lg:grid-cols-2">
        {beforeAfter.map((x) => (
          <li key={x.title}>
            <div className="grid grid-cols-2 gap-3">
              <figure>
                <img src={x.before} alt={`${x.title}: original photo`} loading="lazy" className="aspect-[9/16] w-full rounded-xl2 object-cover" />
                <figcaption className="mt-2 text-[13px] font-semibold">Before</figcaption>
              </figure>
              <figure>
                <video src={x.after} controls muted playsInline preload="metadata" aria-label={`${x.title}: finished commercial`} className="aspect-[9/16] w-full rounded-xl2 bg-ink object-cover" />
                <figcaption className="mt-2 text-[13px] font-semibold">After</figcaption>
              </figure>
            </div>
            <h3 className="mt-3 font-semibold">{x.title}</h3>
          </li>
        ))}
      </ul>
      <div className="mt-8"><Button href="/contact?service=Product%20Advertisement">Turn My Photo Into an Ad ↗</Button></div>
    </section>
  );
}

export function CaseStudies() {
  if (caseStudies.length === 0) return null;
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <Heading eyebrow="Case studies" title="From brief to final video." />
      {caseStudies.map((c) => (
        <article key={c.title} className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            <h3 className="font-display text-3xl">{c.title}</h3>
            <div><h4 className="font-semibold">The brief</h4><p className="mt-1 text-slate2">{c.brief}</p></div>
            <div><h4 className="font-semibold">Supplied to us</h4><ul className="mt-1 text-slate2">{c.assets.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h4 className="font-semibold">Process</h4><ol className="mt-1 list-decimal pl-5 text-slate2">{c.process.map((x) => <li key={x}>{x}</li>)}</ol></div>
          </div>
          <video src={c.video} controls playsInline preload="metadata" aria-label={`${c.title}: final video`} className="aspect-[9/16] w-full max-w-[360px] rounded-xl2 bg-ink" />
        </article>
      ))}
    </section>
  );
}
