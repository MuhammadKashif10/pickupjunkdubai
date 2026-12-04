import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Crumbs, Cta, FaqSection, HowItWorks, Panel, Photo, ServiceCards, Ticks, WhatsAppButton } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { areasForService, getService, services } from '@/lib/content';
import { serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: s.seoTitle,
    description: s.description,
    path: `/services/${s.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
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

        <section className="section line-top" aria-labelledby="items-title">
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
              {s.related?.map((r) => (
                <p key={r.href} className="muted" style={{ marginTop: 14 }}>
                  {r.before}<Link href={r.href}>{r.anchor}</Link>{r.after}
                </p>
              ))}
            </div>
            <Ticks items={s.items} />
          </div>
        </section>

        <section className="section" aria-label="Helpful details" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Panel split title="Helpful to tell us" text="These details make it quicker to arrange your collection.">
              <Ticks
                one
                items={[
                  ['What the items are', '— a short list is enough'],
                  ['Roughly how many', 'or how much space they take up'],
                  ['Anything very large or heavy', 'so we know what to expect'],
                  ['Where you are', 'your area and building in Dubai'],
                  ['Access', 'which floor, and whether there’s a lift'],
                ]}
              />
            </Panel>
          </div>
        </section>

        <HowItWorks />

        <FaqSection title={`${s.focus} questions`} items={s.faq} />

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
      <Cta title="Got something that needs to go?" />
    </>
  );
}
