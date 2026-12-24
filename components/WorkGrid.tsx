'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { projects, type Category, type Project } from '../data/agency';

const filters: ('All' | Category)[] = ['All', 'Motion', 'Advertising', 'Social Media', 'Branding'];
const tones = ['bg-ink text-accent', 'bg-accent text-ink', 'bg-chalk text-ink border border-mist'];

function Tile({ p, i }: { p: Project; i: number }) {
  return (
    <li>
      <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-xl2 ${tones[i % 3]}`}>
        {p.video ? (
          <video src={p.video} poster={p.image} controls muted loop playsInline preload="metadata" className="h-full w-full object-cover" />
        ) : p.image ? (
          <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
        ) : (
          <span aria-hidden className="word font-display text-[clamp(2rem,7vw,3.6rem)] italic">{p.word}</span>
        )}
      </div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate2">Concept Project</p>
      <h3 className="font-semibold">{p.title}</h3>
      <p className="text-[14px] text-slate2">{p.kind}</p>
    </li>
  );
}

export function WorkGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const list = projects.filter((p) => filter === 'All' || p.categories.includes(filter)).slice(0, limit);
  return (
    <>
      {!limit && (
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}
              className={`min-h-[44px] rounded-full border px-5 text-[14px] font-medium ${f === filter ? 'border-ink bg-ink text-chalk' : 'border-mist bg-chalk'}`}>{f}</button>
          ))}
        </div>
      )}
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {list.map((p, i) => <Tile key={p.title} p={p} i={i} />)}
      </ul>
    </>
  );
}
