import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import JsonLd from '@/components/JsonLd';
import { img, type ImageKey, type Faq, type Service } from '@/lib/content';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { whatsappHref } from '@/lib/site';

/* Photo with an optional caption (none by default). Pass `caption="…"` to show one under a specific image. */
export function Photo({
  image,
  variant,
  priority,
  caption = null,
  sizes = '(max-width: 1100px) 100vw, 560px',
}: {
  image: ImageKey;
  variant?: 'tall' | 'square' | 'wide';
  priority?: boolean;
  caption?: string | null;
  sizes?: string;
}) {
  const i = img(image);
  return (
    <figure className={variant ? `photo ${variant}` : 'photo'}>
      <Image src={i.src} width={i.width} height={i.height} alt={i.alt} sizes={sizes} priority={priority} fetchPriority={priority ? 'high' : undefined} />
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  );
}

/* WhatsApp button: opens WhatsApp once a number is set in lib/site.ts, otherwise goes to /contact. */
export function WhatsAppButton({ className = 'btn btn-outline' }: { className?: string }) {
  const href = whatsappHref();
  return href ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
  ) : (
    <Link className={className} href="/contact">WhatsApp us</Link>
  );
}

/* Visible breadcrumb trail plus matching BreadcrumbList structured data. */
export function Crumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <div className="wrap">
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {trail.map((t) => (
            <li key={t.label}>
              {t.href ? <Link href={t.href}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

export function Cta({
  title = 'Got something that needs to go?',
  text = 'Tell us what it is and where you are in Dubai, and we’ll arrange the collection with you.',
}: { title?: string; text?: string }) {
  return (
    <section className="cta on-ink" aria-labelledby="cta-title">
      <div className="wrap cta-in">
        <div>
          <h2 id="cta-title" className="h2">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btns">
          <Link className="btn btn-light" href="/contact">Request a collection</Link>
          <WhatsAppButton className="btn btn-ghost-light" />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks({ image = '02', soft = true }: { image?: ImageKey; soft?: boolean }) {
  return (
    <section className={soft ? 'section soft' : 'section line-top'} aria-labelledby="how-title">
      <div className="wrap two">
        <Photo image={image} variant="square" />
        <div className="copy">
          <h2 id="how-title" className="h2">How it works</h2>
          <p className="lede">Arranging a collection is straightforward.</p>
          <ol className="steps">
            <li><span className="step-n" aria-hidden="true">1</span><h3>Get in touch</h3><p>Tell us what you’d like collected and where you are in Dubai.</p></li>
            <li><span className="step-n" aria-hidden="true">2</span><h3>Arrange the details</h3><p>We go through the collection with you and agree it together.</p></li>
            <li><span className="step-n" aria-hidden="true">3</span><h3>We take it away</h3><p>We come to you and collect your junk.</p></li>
          </ol>
          <div className="btns"><Link className="btn btn-primary" href="/contact">Request a collection</Link></div>
        </div>
      </div>
    </section>
  );
}

/** Numbered steps written for one page (services and areas). */
export function Steps({ items, flush }: { items: [string, string][]; flush?: boolean }) {
  return (
    <ol className="steps" style={flush ? { marginTop: 0 } : undefined}>
      {items.map(([title, text], i) => (
        <li key={title}><span className="step-n" aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ol>
  );
}

export function FaqSection({
  title,
  items,
  intro = 'Can’t see your question? Ask us.',
  soft = false,
  firstOpen = true,
}: { title: string; items: Faq[]; intro?: string; soft?: boolean; firstOpen?: boolean }) {
  // Only answered questions are shown (and marked up). With none, the section is hidden.
  const answered = items.filter((f) => f.a);
  if (!answered.length) return null;
  return (
    <section className={soft ? 'section soft' : 'section line-top'} aria-labelledby="faq-title">
      <JsonLd data={faqSchema(answered)} />
      <div className="wrap two-narrow">
        <div>
          <h2 id="faq-title" className="h2">{title}</h2>
          <p className="muted" style={{ marginTop: 14 }}>{intro}</p>
        </div>
        <div className="faq">
          {answered.map((f, i) => (
            <details key={f.q} open={firstOpen && i === 0}>
              <summary>{f.q}<span className="chev" aria-hidden="true" /></summary>
              <div className="answer">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceCards({ items }: { items: Service[] }) {
  return (
    <ul className="cards">
      {items.map((s) => {
        const i = img(s.image);
        return (
          <li key={s.slug}>
            <Link className="card" href={`/services/${s.slug}`}>
              <Image src={i.src} width={i.width} height={i.height} alt="" sizes="(max-width: 640px) 50vw, (max-width: 1100px) 50vw, 380px" />
              <h3>{s.name}</h3>
              <p>{s.short}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Ticks({ items, one }: { items: (string | [string, string])[]; one?: boolean }) {
  return (
    <ul className={one ? 'ticks one' : 'ticks'}>
      {items.map((t) =>
        typeof t === 'string' ? (
          <li key={t}>{t}</li>
        ) : (
          <li key={t[0]}><strong>{t[0]}</strong> <span>{t[1]}</span></li>
        ),
      )}
    </ul>
  );
}

export function Panel({ title, text, children, split }: { title: string; text: string; children: ReactNode; split?: boolean }) {
  return (
    <div className={split ? 'panel split' : 'panel'}>
      <div>
        <h2 className="h3">{title}</h2>
        <p>{text}</p>
      </div>
      {children}
    </div>
  );
}
