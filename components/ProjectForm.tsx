'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useConsent } from '../contexts/ConsentContext';
import { getSubmissionAttribution } from '../lib/attribution-client';
import { useWhatsAppClickTracking } from '../lib/whatsapp-tracking';
import { ANALYTICS_ENABLED } from '../lib/analytics-gate';
import { contact, packagesFor, platformOptions, projects, selectionForPackage, serviceOptions, usageOptions } from '../data/agency';

const input = 'mt-1 w-full rounded-xl border border-mist bg-chalk px-4 py-3 text-[16px]';

function Field({ name, label, type = 'text', required, area, max = 200, initial, hint, placeholder, min }: { name: string; label: string; type?: string; required?: boolean; area?: boolean; max?: number; initial?: string; hint?: string; placeholder?: string; min?: string }) {
  const [error, setError] = useState('');
  const url = type === 'url';
  return (
    <label className={`block text-[14px] font-medium ${area ? 'sm:col-span-2' : ''}`}>
      {label}{required ? ' *' : ''}
      {area ? <textarea name={name} required={required} minLength={required ? 10 : undefined} maxLength={3000} rows={4} defaultValue={initial} className={input} />
        : <input name={name} type={type} required={required} maxLength={max} min={min} placeholder={placeholder} className={input}
          aria-invalid={error ? true : undefined} aria-describedby={hint ? `${name}-hint` : undefined}
          onInvalid={url ? () => setError('Enter a full link starting with https://, or leave this empty.') : undefined}
          onChange={url ? () => setError('') : undefined} />}
      {hint && <span id={`${name}-hint`} className="mt-1 block text-[13px] font-normal text-slate2">{hint}</span>}
      {error && <span role="alert" className="mt-1 block text-[13px] font-normal text-[#c0361a]">{error}</span>}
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

// Order and labels of the review shown before sending. Empty fields are left out.
const summaryFields: [string, string][] = [
  ['service', 'Service'], ['package', 'Package'], ['deadline', 'Requested deadline'], ['usage', 'Intended use'], ['confidential', 'Confidentiality'],
  ['description', 'Project description'], ['assets', 'Product files'], ['reference', 'Reference video'],
  ['name', 'Full name'], ['email', 'Email'], ['whatsapp', 'WhatsApp'], ['business', 'Business name'],
  ['industry', 'Industry'], ['website', 'Website / Instagram'], ['platform', 'Main platform'], ['audience', 'Target audience'], ['style', 'Preferred style'], ['budget', 'Budget'], ['country', 'Country'],
];

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <fieldset className="mt-10">
    <legend className="font-display text-3xl">0{n} — {title}</legend>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
  </fieldset>
);

export function ProjectForm() {
  const { preferences } = useConsent();
  const track = useWhatsAppClickTracking();
  const [service, setService] = useState(serviceOptions[0]);
  const [pack, setPack] = useState(packagesFor(serviceOptions[0])[0]);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [ref, setRef] = useState('');
  const [preview, setPreview] = useState(false);
  const [sample, setSample] = useState('');
  const [today, setToday] = useState('');
  const sending = useRef(false);
  const requestId = useRef('');
  const started = useRef(false);
  const [review, setReview] = useState<[string, string][] | null>(null);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const reviewed = useRef(false);
  // Keep the visitor at the top of what just appeared: the summary, or the form again after "Edit details".
  useEffect(() => {
    const target = review ? reviewRef.current : reviewed.current ? formRef.current?.querySelector<HTMLElement>('select[name=service]') : null;
    reviewed.current = !!review;
    if (!target) return;
    (review ? target : formRef.current!).scrollIntoView({ block: 'start', behavior: 'auto' });
    target.focus({ preventScroll: true });
  }, [review]);

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  function start() {
    if (started.current) return;
    started.current = true;
    if (ANALYTICS_ENABLED && preferences?.analytics) (window as any).gtag?.('event', 'quote_start');
  }

  function chooseService(next: string) {
    setService(next);
    setPack(packagesFor(next)[0]);
  }

  // Preselect from the link that brought the visitor here: package, service or sample video.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const chosen = selectionForPackage(q.get('package'));
    const project = projects.find((p) => p.slug === q.get('project'));
    if (project) setSample(`${project.title} (${project.kind})`);
    if (chosen) { setService(chosen.service); setPack(chosen.pack); return; }
    const wanted = q.get('service') ?? (project?.categories.includes('Branding') ? 'Logo & Branding' : null);
    if (wanted && serviceOptions.includes(wanted)) chooseService(wanted);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    // First submit (after the browser has validated the fields) shows the review; the second one sends.
    if (!review) {
      const fields = new FormData(e.currentTarget);
      const rows = summaryFields.map(([k, label]) => [label, String(fields.get(k) ?? '').trim()] as [string, string]).filter(([label, v]) => v && !(label === 'Main platform' && v === 'Not sure'));
      setReview(sample ? [rows[0], rows[1], ['Sample reference', sample], ...rows.slice(2)] : rows);
      setState('idle');
      return;
    }
    sending.current = true;
    requestId.current ||= `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/project', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout?.(30000), body: JSON.stringify({ ...data, requestId: requestId.current, attribution: getSubmissionAttribution(preferences) }) });
      if (!res.ok) throw new Error();
      const reply = await res.json();
      setRef(reply.ref ?? '');
      setPreview(!!reply.preview);
      setState('done');
      if (ANALYTICS_ENABLED) {
        if (preferences?.analytics) (window as any).gtag?.('event', 'generate_lead');
        if (preferences?.marketing) (window as any).fbq?.('track', 'Lead');
      }
    } catch {
      setState('error');
    } finally {
      sending.current = false;
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="mt-10 max-w-xl rounded-xl2 bg-accent p-8">
        <h2 className="font-display text-4xl">Request received.</h2>
        <p className="mt-3">{preview ? 'Preview test: no email was sent.' : 'We will review it and reply with a quotation.'}</p>
        {ref && <p className="mt-3 font-semibold">Reference: {ref}</p>}
        <a className="mt-5 inline-block font-semibold underline" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('request_confirmation')}>Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} onInput={start} className="max-w-3xl scroll-mt-24">
      <div className={review ? 'hidden' : undefined}>
      <Step n={1} title="Your project">
        <Select name="service" label="Service" options={serviceOptions} value={service} onChange={chooseService} />
        <Select name="package" label="Package" options={packagesFor(service)} value={pack} onChange={setPack} />
        <Field key={sample} name="description" label="Project description" area required initial={sample ? `I would like something like your sample "${sample}". ` : ''} />
      </Step>
      <Step n={2} title="Your assets">
        <Select name="usage" label="Intended use" options={usageOptions} />
        <Field name="deadline" label="Preferred deadline" type="date" min={today || undefined} />
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[14px] font-medium"><input type="checkbox" name="confidential" value="Yes, please keep this project confidential" className="mt-1 h-5 w-5 shrink-0" />Please keep this project confidential</label>
          <p className="mt-1 text-[13px] text-slate2">Terms are confirmed in writing. Please hold back sensitive files until we have agreed how to share them; you can send the request without any files.</p>
        </div>
        <Field name="assets" label="Product files (Drive / Dropbox link)" type="url" max={500} hint="Check that the link can be opened by us." />
        <Field name="reference" label="Reference video link" type="url" max={500} />
      </Step>
      <Step n={3} title="Contact details">
        <Field name="name" label="Full name" required max={100} />
        <Field name="email" label="Email" type="email" required max={254} />
        <Field name="whatsapp" label="WhatsApp" type="tel" placeholder="+39 333 123 4567" hint="Include your country code." />
        <Field name="business" label="Business name" />
      </Step>
      <details className="mt-8">
        <summary className="cursor-pointer font-semibold">Additional details (optional)</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field name="industry" label="Industry" />
          <Field name="website" label="Website / Instagram" />
          <Select name="platform" label="Main platform" options={platformOptions} />
          <Field name="audience" label="Target audience" />
          <Field name="style" label="Preferred style" />
          <Field name="budget" label="Budget" />
          <Field name="country" label="Country" />
        </div>
      </details>
      {/* Honeypot for bots */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>
      {review && (
        <section aria-labelledby="review-title" className="mt-10 rounded-xl2 border border-mist bg-chalk p-6">
          <h2 id="review-title" ref={reviewRef} tabIndex={-1} className="scroll-mt-28 font-display text-3xl">Check your request</h2>
          <dl className="mt-4 divide-y divide-mist">
            {review.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr]"><dt className="text-[14px] font-semibold">{k}</dt><dd className="whitespace-pre-wrap break-words text-slate2">{v}</dd></div>)}
          </dl>
          <button type="button" disabled={state === 'sending'} onClick={() => setReview(null)} className="mt-2 min-h-[44px] text-[14px] font-medium underline">Edit details</button>
        </section>
      )}
      <p className="mt-6 text-[13px] text-slate2">We use these details only to handle your request. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      <button type="submit" disabled={state === 'sending'} className="mt-4 min-h-[52px] rounded-full bg-accent px-8 font-semibold text-ink disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : review ? 'Send Project Request ↗' : 'Review Request ↗'}
      </button>
      {state === 'error' && <p role="alert" className="mt-3 text-[#c0361a]">Something went wrong. Please try again or write to {contact.email}.</p>}
    </form>
  );
}
