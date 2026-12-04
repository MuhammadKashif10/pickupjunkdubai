import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { Crumbs, FaqSection } from '@/components/ui';
import { contactFaq } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { emailHref, phoneHref, site, whatsappHref } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Book a Junk Collection in Dubai',
  description: 'Tell us what needs collecting and where you are in Dubai, and we’ll arrange your junk collection.',
  path: '/contact',
});

/** Contact methods that have a confirmed value. Missing ones are not shown. */
const directContacts = [
  { label: 'WhatsApp', value: site.whatsapp, href: whatsappHref() },
  { label: 'Phone', value: site.phone, href: phoneHref() },
  { label: 'Email', value: site.email, href: emailHref() },
].filter((c): c is { label: string; value: string; href: string } => Boolean(c.value && c.href));

export default function ContactPage() {
  return (
    <main id="main">
      <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <section className="page-head" aria-labelledby="page-title" style={{ paddingBottom: 104 }}>
        <div className="wrap">
          <h1 id="page-title" className="h1">Request a collection</h1>
          <p className="lede">
            Tell us what needs collecting and where you are in Dubai. Use the form, or contact us directly.
          </p>
          <div className="contact-grid" style={{ marginTop: 48 }}>
            <ContactForm />
            <div className="side">
              {directContacts.length > 0 && (
                <div className="side-box">
                  <h2 className="h3">Contact us directly</h2>
                  <ul>
                    {directContacts.map((c) => (
                      <li key={c.label}><b>{c.label}</b><a href={c.href}>{c.value}</a></li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="side-box">
                <h2 className="h3">Where we collect</h2>
                <p>Dubai. <Link href="/areas">Find your area</Link></p>
              </div>
              {site.hours && (
                <div className="side-box">
                  <h2 className="h3">Opening hours</h2>
                  <p>{site.hours}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <FaqSection title="Before you get in touch" items={contactFaq} soft />
    </main>
  );
}
