'use client';
import React from 'react';
import { contact } from '../data/agency';
import { useWhatsAppClickTracking } from '../lib/whatsapp-tracking';

export function WhatsAppButton() {
  const track = useWhatsAppClickTracking();
  return (
    <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" onClick={() => track('floating')}
      className="fixed bottom-4 right-4 z-20 grid h-14 w-14 place-items-center rounded-full bg-ink text-accent shadow-lg">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        <path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6L3 21z" /><path d="M9 8.5c0 3.5 3 6.500 6.500 6.500l1-1.500-2.200-1-1 1c-1.200-.500-2.300-1.600-2.800-2.800l1-1-1-2.200L9 8.500z" />
      </svg>
    </a>
  );
}
