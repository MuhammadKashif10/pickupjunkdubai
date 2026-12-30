import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Crumbs, Cta, FaqSection, Photo, Steps, WhatsAppButton } from '@/components/ui';
import { areaHref, areas, getArea, getService } from '@/lib/content';
import { getPost } from '@/lib/posts';
import { areaServiceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

// Only the listed communities exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMeta({ title: `Junk Removal in ${a.short ?? a.name}`, description: a.description, path: `/areas/${a.slug}` });
}

/** All page copy comes from the area's own record in lib/areas/. */
export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const guides = a.guides.map(getPost).filter((p) => p !== undefined);

  return (
    <>
      <main id="main">
        <JsonLd data={areaServiceSchema(a)} />
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Areas', href: '/areas' }, { label: a.name }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">Junk removal in {a.name}</h1>
              <p className="lede">{a.intro}</p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                <WhatsAppButton />
              </div>
            </div>
            <Photo image={a.image} priority />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="homes-title">
          <div className="wrap two-narrow">
            <h2 id="homes-title" className="h2">{a.homes[0]}</h2>
            <div className="copy"><p className="lede">{a.homes[1]}</p></div>
          </div>
        </section>

        <section className="section soft" aria-labelledby="collect-title">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="collect-title" className="h2">What we collect in {a.name}</h2>
              <Link className="more" href="/services">All services</Link>
            </div>
            <ul className="reasons four">
              {a.services.map(([s, why]) => (
                <li key={s}>
                  <h3><Link href={`/services/${s}`}>{getService(s)?.name}</Link></h3>
                  <p>{why}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="access-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="access-title" className="h2">{a.access[0]}</h2>
              <p className="muted" style={{ marginTop: 20 }}>{a.access[1]}</p>
            </div>
            <div>
              <h2 className="h3">Your {a.name} collection, step by step</h2>
              <Steps items={a.steps} />
            </div>
          </div>
        </section>

        <FaqSection title={`${a.name}: common questions`} items={a.faq} firstOpen={false} />

        <section className="section line-top" aria-labelledby="near-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="near-title" className="h2">Nearby areas</h2>
              <p style={{ marginTop: 20 }}><Link className="more" href="/areas">All areas</Link></p>
            </div>
            <div>
              <ul className="chips">
                {a.nearby.map((n) => (
                  <li key={n}><Link href={areaHref(n)}>{n}</Link></li>
                ))}
              </ul>
              {guides.length > 0 && (
                <>
                  <h3 className="h3" style={{ marginTop: 40 }}>Useful before you book</h3>
                  <ul className="textlinks">
                    {guides.map((p) => (
                      <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <Cta title={a.cta} />
    </>
  );
}
