import React from 'react';
import Link from 'next/link';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';

export const wrap = 'mx-auto max-w-[1240px] px-5 sm:px-8';
export const h2 = 'mt-4 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.03] tracking-tighter-display';

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full w-full bg-paper font-sans text-ink">
      <div className="sticky top-0 z-30"><Nav /></div>
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate2">
      <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/20" aria-hidden />{children}
    </p>
  );
}

export function Heading({ eyebrow, title, as: Tag = 'h2' }: { eyebrow: string; title: string; as?: 'h1' | 'h2' }) {
  return (<div className="max-w-2xl"><Eyebrow>{eyebrow}</Eyebrow><Tag className={h2}>{title}</Tag></div>);
}

export function Button({ href, children, tone = 'ink' }: { href: string; children: React.ReactNode; tone?: 'ink' | 'line' | 'accent' }) {
  const tones = { ink: 'bg-ink text-chalk', line: 'border border-mist bg-chalk text-ink', accent: 'bg-accent text-ink' };
  return (
    <Link href={href} className={`inline-flex min-h-[48px] items-center rounded-full px-6 text-[14.5px] font-medium transition-transform duration-150 ease-smooth hover:-translate-y-0.5 ${tones[tone]}`}>
      {children}
    </Link>
  );
}
