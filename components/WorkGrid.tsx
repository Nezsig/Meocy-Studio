'use client';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { XIcon } from 'lucide-react';
import { beforeAfter, categories, projectPackages, projects, type Category, type Project } from '../data/agency';

const used = categories.filter((c) => projects.some((p) => p.categories.includes(c.key)));
const filters: ('All' | Category)[] = ['All', ...used.map((c) => c.key)];
const labelOf = (f: string) => categories.find((c) => c.key === f)?.label ?? f;
const slugOf = (f: string) => categories.find((c) => c.key === f)?.slug ?? 'all';
const src = (p: Project, ext: 'mp4' | 'webp') => `/video/${p.slug}.${ext}`;

/**
 * Only one preview plays at a time: the hovered one with a mouse,
 * otherwise the one most visible on screen.
 */
function usePreviews(root: React.RefObject<HTMLUListElement | null>, paused: boolean, key: string) {
  useEffect(() => {
    const list = root.current;
    if (!list || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const videos = Array.from(list.querySelectorAll('video'));
    const play = (target: HTMLVideoElement | null) =>
      videos.forEach((v) => (v === target ? void v.play().catch(() => {}) : v.pause()));

    if (window.matchMedia('(hover: hover)').matches) {
      const enter = (e: Event) => play(e.currentTarget as HTMLVideoElement);
      const leave = () => play(null);
      videos.forEach((v) => { v.addEventListener('mouseenter', enter); v.addEventListener('mouseleave', leave); });
      return () => { play(null); videos.forEach((v) => { v.removeEventListener('mouseenter', enter); v.removeEventListener('mouseleave', leave); }); };
    }

    const ratios = new Map<HTMLVideoElement, number>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => ratios.set(e.target as HTMLVideoElement, e.intersectionRatio));
      const best = videos.reduce<HTMLVideoElement | null>((a, v) => ((ratios.get(v) ?? 0) > (a ? ratios.get(a)! : 0.6) ? v : a), null);
      play(best);
    }, { threshold: [0, 0.6, 0.8, 1] });
    const start = () => videos.forEach((v) => io.observe(v));
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); io.disconnect(); play(null); };
  }, [root, paused, key]);
}

function Preview({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
    document.querySelectorAll('video').forEach((v) => { if (!dialog.current?.contains(v)) v.pause(); });
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const pack = projectPackages.find((x) => x.id === p.packageId);
  const details = ([['Industry', p.industry], ['Deliverables', p.deliverables], ['Technique', p.technique], ['Relevant package', pack && `${pack.name} (${pack.price})`]] as const).filter(([, v]) => v);

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} aria-label={p.title}
      className="m-auto w-[min(92vw,420px)] rounded-xl2 bg-paper p-0 text-ink backdrop:bg-ink/80">
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate2">Concept Project</p>
            <h2 className="font-display text-2xl">{p.title}</h2>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-mist"><XIcon size={18} /></button>
        </div>
        {/* Opened by a click, so it may start with sound; the player gives pause, mute and fullscreen. */}
        <video src={src(p, 'mp4')} poster={src(p, 'webp')} controls autoPlay loop playsInline className="mx-auto mt-3 aspect-[9/16] max-h-[60vh] rounded-xl bg-ink" />
        <p className="mt-3 text-[14px] text-slate2">{p.kind} · {p.categories.map(labelOf).join(', ')} · {p.seconds} sec</p>
        {details.length > 0 && <dl className="mt-2 space-y-1 text-[14px]">{details.map(([k, v]) => <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline text-slate2">{v}</dd></div>)}</dl>}
        <Link href={`/contact?project=${p.slug}${pack ? `&package=${pack.id}` : ''}`} className="mt-3 flex min-h-[48px] items-center justify-center rounded-full bg-accent px-6 font-semibold">Create Something Like This ↗</Link>
      </div>
    </dialog>
  );
}

export function WorkGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [open, setOpen] = useState<Project | null>(null);
  const root = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  // Touch screens play previews on their own, so they get a pause control.
  useEffect(() => {
    setAutoplay(!window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // /work?category=motion is shareable, and Back returns to the previous selection.
  useLayoutEffect(() => {
    if (limit) return;
    const read = () => {
      const wanted = new URLSearchParams(window.location.search).get('category');
      setFilter(filters.find((f) => slugOf(f) === wanted) ?? 'All');
    };
    const sample = projects.find((p) => p.slug === new URLSearchParams(window.location.search).get('sample'));
    if (sample) setOpen(sample);
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, [limit]);

  function choose(f: (typeof filters)[number]) {
    if (f === filter) return;
    setFilter(f);
    window.history.pushState(null, '', f === 'All' ? '/work' : `/work?category=${slugOf(f)}`);
  }

  const list = projects.filter((p) => filter === 'All' || p.categories.includes(filter)).slice(0, limit);
  usePreviews(root, !!open || paused, filter);

  return (
    <>
      {!limit && (
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => choose(f)}
              className={`min-h-[44px] rounded-full border px-5 text-[14px] font-medium ${f === filter ? 'border-ink bg-ink text-chalk' : 'border-mist bg-chalk'}`}>{labelOf(f)}</button>
          ))}
          {beforeAfter.length > 0 && <a href="#before-after" className="inline-flex min-h-[44px] items-center rounded-full border border-mist bg-chalk px-5 text-[14px] font-medium">Before &amp; After</a>}
        </div>
      )}
      {autoplay && (
        <button type="button" onClick={() => setPaused(!paused)} className="mt-6 min-h-[44px] text-[14px] font-medium underline">
          {paused ? 'Play previews' : 'Pause previews'}
        </button>
      )}
      <ul ref={root} className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {list.map((p, i) => (
          <li key={p.slug}>
            <button type="button" onClick={() => setOpen(p)} aria-label={`Open ${p.title}`} className="relative block w-full overflow-hidden rounded-xl2">
              <img src={src(p, 'webp')} alt="" width={540} height={960} loading={i < 2 && !limit ? 'eager' : 'lazy'} fetchPriority={i < 2 && !limit ? 'high' : 'auto'} className="absolute inset-0 h-full w-full object-cover" />
              <video src={`/video/preview/${p.slug}.mp4`} muted loop playsInline preload="none" className="relative aspect-[9/16] w-full object-cover" />
            </button>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate2">Concept Project</p>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-[14px] text-slate2">{p.kind}</p>
          </li>
        ))}
      </ul>
      {open && <Preview project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
