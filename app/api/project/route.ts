import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { attributionEmailRows } from '../../../lib/attribution';
import { parseAttribution } from '../../../lib/attribution-server';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS: [key: string, label: string, max: number][] = [
  ['name', 'Name', 100], ['email', 'Email', 254], ['whatsapp', 'WhatsApp', 60], ['country', 'Country', 80],
  ['service', 'Service', 60], ['package', 'Package', 60], ['platform', 'Platform', 40],
  ['business', 'Business', 200], ['industry', 'Industry', 200], ['website', 'Website / Instagram', 200],
  ['description', 'Project description', 3000], ['audience', 'Target audience', 200], ['style', 'Style', 200],
  ['duration', 'Video length', 100], ['budget', 'Budget', 100], ['deadline', 'Deadline', 40],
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

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    if (typeof body.company_website === 'string' && body.company_website.trim()) return NextResponse.json({ ok: true });

    const v: Record<string, string> = {};
    for (const [key, , max] of FIELDS) v[key] = typeof body[key] === 'string' ? body[key].trim().slice(0, max) : '';
    if (v.name.length < 2 || !EMAIL_RE.test(v.email) || !v.business || v.description.length < 10) {
      return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
    }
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

    const resend = new Resend(process.env.RESEND_API_KEY);
    const sent = await resend.emails.send({
      from: 'MEOCY <hello@meocy.com>',
      to: ['hello@meocy.com', 'meocystudio@gmail.com'],
      replyTo: v.email,
      subject: `${ref} New project request — ${v.business.replace(/[\r\n]+/g, ' ')}`,
      html: `<table>${table}</table>`,
    });
    if (sent.error) throw new Error(sent.error.message);

    // No user-typed text in the client email, so the form cannot be used to send spam.
    const confirm = await resend.emails.send({
      from: 'MEOCY <hello@meocy.com>',
      to: v.email,
      replyTo: 'hello@meocy.com',
      subject: `We received your project request (${ref}) — MEOCY`,
      html: `<p>Thank you for your project request. Your reference is <b>${ref}</b>.</p><p>We will review it and reply with a quotation. You can reply to this email to add anything.</p><p>MEOCY Digital Agency<br>meocy.com</p>`,
    });
    if (confirm.error) console.error('project route: confirmation failed', confirm.error);

    return NextResponse.json({ ok: true, ref });
  } catch (e) {
    console.error('project route error', e);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
