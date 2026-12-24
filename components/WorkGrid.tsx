'use client';
import React, { useState } from 'react';
import { Video } from './Video';
import { projects, type Category, type Project } from '../data/agency';

const filters: ('All' | Category)[] = ['All', 'Motion', 'Advertising', 'Social Media', 'Branding'];
function Tile({ p }: { p: Project }) {
  return (
    <li>
      <Video src={`/video/${p.slug}.mp4`} label={p.title} />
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
        {list.map((p) => <Tile key={p.slug} p={p} />)}
      </ul>
    </>
  );
}
