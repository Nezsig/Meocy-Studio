'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CookieSettings } from './CookieSettings';
import { useWhatsAppClickTracking } from '../lib/whatsapp-tracking';
import { contact, navLinks, services } from '../data/agency';

export function Footer() {
  const [settings, setSettings] = useState(false);
  const track = useWhatsAppClickTracking();
  const head = 'mb-4 text-xs font-semibold uppercase tracking-wide text-[#9a998f]';
  const a = 'inline-block py-1 hover:text-accent';
  return (
    <footer className="bg-ink text-chalk">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/meocy-logo-wide-white.png" alt="MEOCY" width={182} height={44} className="h-[40px] w-auto" />
            <p className="mt-5 text-chalk/80">Digital creative agency. Milan, working worldwide.</p>
          </div>
          <div><h2 className={head}>Contact</h2>
            <a className={a} href={`mailto:${contact.email}`}>{contact.email}</a><br />
            <a className={a} href={contact.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('footer')}>WhatsApp {contact.phone}</a><br />
            <a className={a} href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <div><h2 className={head}>Navigation</h2><ul>{navLinks.map((l) => <li key={l.href}><Link className={a} href={l.href}>{l.label}</Link></li>)}</ul></div>
          <div><h2 className={head}>Services</h2><ul className="space-y-2">{services.map((s) => <li key={s.id}>{s.title}</li>)}</ul></div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-8 text-sm text-[#9a998f]">
          <span>© {new Date().getFullYear()} MEOCY Digital Agency</span>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookie-policy">Cookie Policy</Link>
          <button type="button" onClick={() => setSettings(true)}>Cookie settings</button>
        </div>
      </div>
      {settings && <CookieSettings onClose={() => setSettings(false)} />}
    </footer>
  );
}
