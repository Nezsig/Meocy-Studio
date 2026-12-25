'use client';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { contact } from '../data/agency';
import { useWhatsAppClickTracking } from '../lib/whatsapp-tracking';

/**
 * On phones the button gets out of the way: while scrolling down, while a video or the request form is underneath it,
 * while a field has focus and while a video popup is open. Legal pages do not show it at all.
 */
export function WhatsAppButton() {
  const track = useWhatsAppClickTracking();
  const path = usePathname();
  const [scrollingDown, setScrollingDown] = useState(false);
  const [covering, setCovering] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    // Is a video or the request form where the button would sit (bottom-right corner)?
    const check = () => {
      const left = window.innerWidth - 68;
      const top = window.innerHeight - 68;
      setCovering(Array.from(document.querySelectorAll('main video, main form')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.height > 0 && r.right > left && r.bottom > top && r.top < window.innerHeight;
      }));
    };
    const onScroll = () => {
      check();
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setScrollingDown(y > last && y > 80);
      last = y;
    };
    setScrollingDown(false);
    check();
    const later = window.setTimeout(check, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', check);
    return () => { window.clearTimeout(later); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', check); };
  }, [path]);

  if (path === '/privacy' || path === '/terms') return null;

  return (
    <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" onClick={() => track('floating')}
      className={`wa-float fixed bottom-3 right-3 z-20 grid h-12 w-12 place-items-center rounded-full bg-ink text-accent shadow-lg sm:bottom-4 sm:right-4 sm:h-14 sm:w-14 ${scrollingDown || covering ? 'max-sm:invisible' : ''}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden className="h-6 w-6 sm:h-7 sm:w-7">
        <path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6L3 21z" /><path d="M9 8.5c0 3.5 3 6.500 6.500 6.500l1-1.500-2.200-1-1 1c-1.200-.500-2.300-1.600-2.800-2.800l1-1-1-2.200L9 8.500z" />
      </svg>
    </a>
  );
}
