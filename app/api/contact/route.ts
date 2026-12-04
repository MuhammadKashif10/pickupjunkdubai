import { NextResponse } from 'next/server';

/**
 * Receives collection requests from the contact form.
 *
 * TODO: connect a delivery method before launch, for example:
 *  - send an email with a provider such as Resend, Postmark or SendGrid, or
 *  - save the request to a database / Google Sheet, or
 *  - post it to a WhatsApp Business or Slack webhook.
 * Until then it validates the request and returns 501 so nothing is silently lost.
 */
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

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim().slice(0, 2000) : '');
  const request_ = {
    name: str('name'),
    phone: str('phone'),
    email: str('email'),
    area: str('area'),
    items: str('items'),
    reply: str('reply'),
  };

  if (!request_.name || !request_.phone || !request_.area || !request_.items) {
    return NextResponse.json({ message: 'Please fill in your name, phone, area and what needs collecting.' }, { status: 400 });
  }

  // TODO: deliver `request_` here (see note above), then return { ok: true }.
  console.log('[contact] collection request (not delivered — no method configured):', request_);
  return NextResponse.json(
    { message: 'The form isn’t connected yet. Please contact us directly for now.' },
    { status: 501 },
  );
}
