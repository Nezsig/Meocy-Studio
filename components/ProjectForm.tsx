'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useConsent } from '../contexts/ConsentContext';
import { getSubmissionAttribution } from '../lib/attribution-client';
import { useWhatsAppClickTracking } from '../lib/whatsapp-tracking';
import { ANALYTICS_ENABLED } from '../lib/analytics-gate';
import { contact, monthlyPackages, packageOptions, platformOptions, projectPackages, serviceOptions } from '../data/agency';

const input = 'mt-1 w-full rounded-xl border border-mist bg-chalk px-4 py-3 text-[16px]';

function Field({ name, label, type = 'text', required, area, max = 200 }: { name: string; label: string; type?: string; required?: boolean; area?: boolean; max?: number }) {
  return (
    <label className={`block text-[14px] font-medium ${area ? 'sm:col-span-2' : ''}`}>
      {label}{required ? ' *' : ''}
      {area ? <textarea name={name} required={required} minLength={required ? 10 : undefined} maxLength={3000} rows={4} className={input} />
        : <input name={name} type={type} required={required} maxLength={max} className={input} />}
    </label>
  );
}

function Select({ name, label, options, value, onChange }: { name: string; label: string; options: string[]; value?: string; onChange?: (v: string) => void }) {
  return (
    <label className="block text-[14px] font-medium">{label}
      <select name={name} className={input} {...(onChange ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value) } : {})}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <fieldset className="mt-10">
    <legend className="font-display text-3xl">0{n} — {title}</legend>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
  </fieldset>
);

export function ProjectForm() {
  const { preferences } = useConsent();
  const track = useWhatsAppClickTracking();
  const [pack, setPack] = useState(packageOptions[0]);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  // Preselect the package chosen on the pricing page.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('package');
    const all = [...projectPackages, ...monthlyPackages];
    const i = all.findIndex((p) => p.id === id);
    if (i >= 0) setPack(packageOptions[i + 1]);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/project', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, attribution: getSubmissionAttribution(preferences) }) });
      if (!res.ok) throw new Error();
      setState('done');
      if (ANALYTICS_ENABLED) {
        if (preferences?.analytics) (window as any).gtag?.('event', 'generate_lead');
        if (preferences?.marketing) (window as any).fbq?.('track', 'Lead');
      }
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="mt-10 max-w-xl rounded-xl2 bg-accent p-8">
        <h2 className="font-display text-4xl">Request received.</h2>
        <p className="mt-3">We will review it and reply with a quotation.</p>
        <a className="mt-5 inline-block font-semibold underline" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('request_confirmation')}>Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="max-w-3xl">
      <Step n={1} title="What do you need?">
        <Select name="service" label="Service" options={serviceOptions} />
        <Select name="package" label="Package" options={packageOptions} value={pack} onChange={setPack} />
      </Step>
      <Step n={2} title="Your project">
        <Field name="business" label="Business name" required />
        <Field name="industry" label="Industry" />
        <Field name="website" label="Website / Instagram" />
        <Select name="platform" label="Main platform" options={platformOptions} />
        <Field name="description" label="Project description" area required />
        <Field name="audience" label="Target audience" />
        <Field name="style" label="Preferred style" />
        <Field name="duration" label="Video length" />
        <Field name="budget" label="Budget" />
        <Field name="deadline" label="Preferred deadline" type="date" />
      </Step>
      <Step n={3} title="Creative assets">
        <Field name="assets" label="Drive / Dropbox link (logo, photos, videos)" type="url" max={500} />
        <Field name="reference" label="Reference video link" type="url" max={500} />
      </Step>
      <Step n={4} title="Your details">
        <Field name="name" label="Full name" required max={100} />
        <Field name="email" label="Email" type="email" required max={254} />
        <Field name="whatsapp" label="WhatsApp" type="tel" />
        <Field name="country" label="Country" />
      </Step>
      {/* Honeypot for bots */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="mt-6 text-[13px] text-slate2">We use these details only to handle your request. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      <button type="submit" disabled={state === 'sending'} className="mt-4 min-h-[52px] rounded-full bg-accent px-8 font-semibold text-ink disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Submit Project Request ↗'}
      </button>
      {state === 'error' && <p role="alert" className="mt-3 text-[#c0361a]">Something went wrong. Please try again or write to {contact.email}.</p>}
    </form>
  );
}
