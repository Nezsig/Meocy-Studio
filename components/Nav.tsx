'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MenuIcon, XIcon } from 'lucide-react';
import { navLinks } from '../data/agency';

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="border-b border-mist/80 bg-paper/90 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="MEOCY home"><Image src="/meocy-logo-wide.png" alt="" width={149} height={36} priority className="h-[26px] w-auto sm:h-[30px]" /></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}><Link href={l.href} aria-current={path === l.href ? 'page' : undefined} className="rounded-full px-3 py-2 text-[13px] font-medium text-slate2 hover:text-ink aria-[current=page]:text-ink">{l.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="hidden whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-semibold text-ink min-[400px]:inline-flex">Start a Project ↗</Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="grid h-11 w-11 place-items-center rounded-full border border-mist lg:hidden">
            {open ? <XIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="grid grid-cols-2 gap-2 border-t border-mist/70 px-5 py-4 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl bg-chalk px-4 py-3 font-medium">{l.label}</Link></li>
          ))}
        </ul>
      )}
    </header>
  );
}
