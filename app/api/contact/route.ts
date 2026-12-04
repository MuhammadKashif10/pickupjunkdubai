import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

/**
 * Receives collection requests from the contact form and emails them with Resend
 * (https://resend.com), using its HTTP API — no extra packages.
 *
 * Configure these environment variables on the host (Hostinger: the app's
 * Environment variables settings), never in the code:
 *  - RESEND_API_KEY     required. The API key from your Resend account.
 *  - CONTACT_TO_EMAIL   required. Where requests are sent (your inbox).
 *  - CONTACT_FROM_EMAIL optional. The sender. Defaults to Resend's test sender
 *                       "onboarding@resend.dev", which can only send to the email
 *                       address your Resend account was created with. After you
 *                       verify pickupjunkdubai.com in Resend, set it to e.g.
 *                       "Pickup Junk Dubai <requests@pickupjunkdubai.com>".
 * If the required variables are missing, the form says so and points people to
 * the phone number, so nothing is silently lost.
 */

const FALLBACK_SENDER = `${site.name} <onboarding@resend.dev>`;

const directContact = site.phone ? ` Please call or WhatsApp us on ${site.phone}.` : ' Please contact us directly.';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const isEmail = (s: string) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s);

const REPLY_LABEL: Record<string, string> = { whatsapp: 'WhatsApp', phone: 'Phone call', email: 'Email' };

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors leave this empty.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const str = (k: string, max = 2000) => (typeof body[k] === 'string' ? (body[k] as string).trim().slice(0, max) : '');
  const req = {
    name: str('name', 200),
    phone: str('phone', 50),
    email: str('email', 200),
    area: str('area', 300),
    items: str('items'),
    reply: REPLY_LABEL[str('reply', 20)] ?? 'Not specified',
  };

  if (!req.name || !req.phone || !req.area || !req.items) {
    return NextResponse.json({ message: 'Please fill in your name, phone, area and what needs collecting.' }, { status: 400 });
  }
  if (req.email && !isEmail(req.email)) {
    return NextResponse.json({ message: 'Please check your email address, or leave it empty.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error('[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set; request not delivered.');
    return NextResponse.json({ message: `Sorry, the form isn’t working right now.${directContact}` }, { status: 503 });
  }

  const rows: [string, string][] = [
    ['Name', req.name],
    ['Phone / WhatsApp', req.phone],
    ['Email', req.email || '—'],
    ['Area and building', req.area],
    ['Preferred reply', req.reply],
    ['What needs collecting', req.items],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html =
    `<h2 style="font-family:sans-serif">New collection request</h2><table style="font-family:sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;vertical-align:top;padding:6px 12px 6px 0">${escapeHtml(k)}</th>` +
          `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join('') +
    `</table>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || FALLBACK_SENDER,
        to: to.split(',').map((s) => s.trim()).filter(Boolean),
        subject: `Collection request: ${req.name.replace(/[\r\n]+/g, ' ')} — ${req.area.replace(/[\r\n]+/g, ' ')}`.slice(0, 200),
        text,
        html,
        ...(req.email ? { reply_to: req.email } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, (await res.text()).slice(0, 500));
      return NextResponse.json({ message: `Sorry, we couldn’t send your request.${directContact}` }, { status: 502 });
    }
  } catch (err) {
    console.error('[contact] Resend request failed', err);
    return NextResponse.json({ message: `Sorry, we couldn’t send your request.${directContact}` }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
