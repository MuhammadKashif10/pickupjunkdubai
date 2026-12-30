import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Crumbs, Cta, FaqSection, Photo, ServiceCards, Steps, Ticks, WhatsAppButton } from '@/components/ui';
import { areasForService, getService, services, type Service } from '@/lib/content';
import { serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { serviceDetails } from '@/lib/service-details';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.description, path: `/services/${s.slug}` });
}

/** Short facts come from `services` (lib/content.ts); the long-form copy from lib/service-details.ts. */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  const d = serviceDetails[slug];
  if (!s || !d) notFound();
  const others = d.others.map(getService).filter((o): o is Service => Boolean(o));
  const serviceAreas = areasForService(s.slug);

  return (
    <>
      <main id="main">
        <JsonLd data={serviceSchema(s)} />
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: s.name }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">{s.headline}</h1>
              <p className="lede">{s.lede}</p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                <WhatsAppButton />
              </div>
            </div>
            <Photo image={s.image} priority />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="about-title">
          <div className="wrap two-narrow">
            <h2 id="about-title" className="h2">{d.about.title}</h2>
            <div className="copy">{d.about.text.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </section>

        <section className="section soft" aria-labelledby="why-title">
          <div className="wrap">
            <h2 id="why-title" className="h2" style={{ marginBottom: 36 }}>{d.benefits.title}</h2>
            <ul className="reasons three">
              {d.benefits.items.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="items-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="items-title" className="h2">{s.itemsHeading}</h2>
              <p className="muted" style={{ marginTop: 14 }}>Some common examples. If yours isn’t listed, ask us.</p>
              {s.spotlight && (
                <>
                  <h3 className="h3" style={{ marginTop: 28 }}>{s.spotlight.heading}</h3>
                  <p className="muted" style={{ marginTop: 10 }}>{s.spotlight.text}</p>
                </>
              )}
            </div>
            <div>
              <Ticks items={s.items} />
              <div className="note">
                <h3 className="h3">{d.limits.title}</h3>
                <ul>{d.limits.items.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section line-top" aria-labelledby="how-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="how-title" className="h2">{d.steps.title}</h2>
              <div className="btns" style={{ marginTop: 28 }}><Link className="btn btn-primary" href="/contact">Request a collection</Link></div>
            </div>
            <Steps items={d.steps.items} flush />
          </div>
        </section>

        <section className="section soft" aria-labelledby="cases-title">
          <div className="wrap">
            <h2 id="cases-title" className="h2" style={{ marginBottom: 36 }}>{d.cases.title}</h2>
            <ul className="reasons three">
              {d.cases.items.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}
            </ul>
          </div>
        </section>

        <FaqSection title={`${s.focus} questions`} items={d.faq} />

        {s.related && s.related.length > 0 && (
          <section className="section line-top" aria-labelledby="related-title">
            <div className="wrap two-narrow">
              <h2 id="related-title" className="h2">Related advice</h2>
              <ul className="textlinks">
                {s.related.map((r) => <li key={r.href}>{r.before}<Link href={r.href}>{r.anchor}</Link>{r.after}</li>)}
              </ul>
            </div>
          </section>
        )}

        {serviceAreas.length > 0 && (
          <section className="section line-top" aria-labelledby="areas-title">
            <div className="wrap">
              <div className="sec-head">
                <h2 id="areas-title" className="h2">{s.focus} across Dubai</h2>
                <Link className="more" href="/areas">All areas</Link>
              </div>
              <ul className="chips">
                {serviceAreas.map((a) => (
                  <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section line-top" aria-labelledby="more-title">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="more-title" className="h2">Other services</h2>
              <Link className="more" href="/services">All services</Link>
            </div>
            <ServiceCards items={others} />
          </div>
        </section>
      </main>
      <Cta title={d.cta} />
    </>
  );
}
