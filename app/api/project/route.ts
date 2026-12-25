import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { attributionEmailRows } from '../../../lib/attribution';
import { parseAttribution } from '../../../lib/attribution-server';
import { packagesFor, serviceOptions } from '../../../data/agency';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS: [key: string, label: string, max: number][] = [
  ['name', 'Name', 100], ['email', 'Email', 254], ['whatsapp', 'WhatsApp', 60], ['country', 'Country', 80],
  ['service', 'Service', 60], ['package', 'Package', 60], ['platform', 'Platform', 40],
  ['business', 'Business', 200], ['industry', 'Industry', 200], ['website', 'Website / Instagram', 200],
  ['description', 'Project description', 3000], ['audience', 'Target audience', 200], ['style', 'Style', 200],
  ['duration', 'Video length', 100], ['budget', 'Budget', 100], ['deadline', 'Deadline', 40],
  ['usage', 'Intended use', 40], ['confidential', 'Confidential', 60],
  ['assets', 'Assets link', 500], ['reference', 'Reference link', 500],
];

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Best-effort spam limit: 5 requests per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

// Lets a retry of the same request (lost response, double tap) get the same reference (per server instance).
const accepted = new Map<string, string>();

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    if (typeof body.company_website === 'string' && body.company_website.trim()) return NextResponse.json({ ok: true });

    const v: Record<string, string> = {};
    for (const [key, , max] of FIELDS) v[key] = typeof body[key] === 'string' ? body[key].trim().slice(0, max) : '';
    if (v.name.length < 2 || !EMAIL_RE.test(v.email) || v.description.length < 10) {
      return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
    }
    const retryKey = typeof body.requestId === 'string' && body.requestId ? `${body.requestId.slice(0, 80)}:${JSON.stringify(v)}` : '';
    const earlier = accepted.get(retryKey);
    if (earlier) return NextResponse.json({ ok: true, ref: earlier });
    if (limited(req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown')) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const ref = `MY-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    const rows = [
      ['Reference', ref],
      ...FIELDS.filter(([k]) => v[k]).map(([k, label]) => [label, v[k]]),
      ...attributionEmailRows(parseAttribution(body.attribution)),
    ];
    const table = rows.map(([k, val]) => `<tr><td style="padding:4px 12px 4px 0;vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${escapeHtml(val)}</td></tr>`).join('');

    // Preview deployments never send real email, whatever keys they have.
    if (process.env.VERCEL_ENV === 'preview') {
      console.log('preview: email not sent', ref);
      return NextResponse.json({ ok: true, ref, preview: true });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const sent = await resend.emails.send({
      from: 'MEOCY <hello@meocy.com>',
      to: ['hello@meocy.com', 'meocystudio@gmail.com'],
      replyTo: v.email,
      subject: `${ref} ${v.confidential ? '[CONFIDENTIAL] ' : ''}New project request — ${(v.business || v.name).replace(/[\r\n]+/g, ' ')}`,
      html: `<table>${table}</table>`,
    });
    if (sent.error) throw new Error(sent.error.message);

    if (retryKey) {
      accepted.set(retryKey, ref);
      if (accepted.size > 200) accepted.delete(accepted.keys().next().value as string);
    }

    // No user-typed text in the client email, so the form cannot be used to send spam:
    // only values that match our own options or a plain date are repeated.
    const summary = [
      serviceOptions.includes(v.service) ? ['Service', v.service] : null,
      serviceOptions.includes(v.service) && packagesFor(v.service).includes(v.package) ? ['Package', v.package] : null,
      /^\d{4}-\d{2}-\d{2}$/.test(v.deadline) ? ['Requested deadline (not yet confirmed)', v.deadline] : null,
    ].filter(Boolean) as string[][];
    // The admin email is already sent, so a failed confirmation must not fail the request.
    try {
      const confirm = await resend.emails.send({
        from: 'MEOCY <hello@meocy.com>',
        to: v.email,
        replyTo: 'hello@meocy.com',
        subject: `We received your project request (${ref}) — MEOCY`,
        html: `<p>Thank you for your project request. Your reference is <b>${ref}</b>.</p>${summary.length ? `<p>${summary.map(([k, val]) => `${k}: ${escapeHtml(val)}`).join('<br>')}</p>` : ''}<p>We will review it and reply with a quotation. You can reply to this email to add anything.</p><p>MEOCY Digital Agency<br>meocy.com</p>`,
        text: [`Thank you for your project request. Your reference is ${ref}.`, '', ...summary.map(([k, val]) => `${k}: ${val}`), '', 'We will review it and reply with a quotation. You can reply to this email to add anything.', '', 'MEOCY Digital Agency', 'meocy.com'].join('\n'),
      });
      if (confirm.error) console.error('project route: confirmation failed', confirm.error);
    } catch (e) {
      console.error('project route: confirmation failed', e);
    }

    return NextResponse.json({ ok: true, ref });
  } catch (e) {
    console.error('project route error', e);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
