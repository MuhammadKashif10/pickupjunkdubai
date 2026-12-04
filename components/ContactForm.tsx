'use client';

import { useState, type FormEvent } from 'react';

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        form.reset();
        setStatus({ kind: 'sent', message: 'Thanks — we’ve received your request and will be in touch.' });
      } else {
        setStatus({ kind: 'error', message: json.message ?? 'Something went wrong. Please contact us directly.' });
      }
    } catch {
      setStatus({ kind: 'error', message: 'Something went wrong. Please contact us directly.' });
    }
  }

  return (
    <form className="form" aria-labelledby="form-title" onSubmit={onSubmit} noValidate={false}>
      <h2 id="form-title" className="h2">Your collection</h2>
      <p>We’ll get back to you to arrange the details.</p>

      <div className="fields">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone or WhatsApp</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div className="field full">
          <label htmlFor="f-email">Email <span className="opt">(optional)</span></label>
          <input id="f-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="field full">
          <label htmlFor="f-area">Where are you in Dubai?</label>
          <p className="hint" id="f-area-hint">Area and building, e.g. Dubai Marina, Marina Tower</p>
          <input id="f-area" name="area" type="text" aria-describedby="f-area-hint" required />
        </div>
        <div className="field full">
          <label htmlFor="f-items">What needs collecting?</label>
          <p className="hint" id="f-items-hint">A short list is enough — a sofa, two chairs, six boxes</p>
          <textarea id="f-items" name="items" rows={5} aria-describedby="f-items-hint" required />
        </div>
        <fieldset className="field full">
          <legend>How should we reply?</legend>
          <div className="radios">
            <label className="radio"><input type="radio" name="reply" value="whatsapp" defaultChecked /> WhatsApp</label>
            <label className="radio"><input type="radio" name="reply" value="phone" /> Phone call</label>
            <label className="radio"><input type="radio" name="reply" value="email" /> Email</label>
          </div>
        </fieldset>
        {/* Spam trap: hidden from people, often filled by bots. */}
        <div className="hp" aria-hidden="true">
          <label htmlFor="f-company">Company</label>
          <input id="f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Sending…' : 'Send request'}
        </button>
      </div>
      <p className="form-status" role="status" aria-live="polite">{status.message ?? ''}</p>
    </form>
  );
}
