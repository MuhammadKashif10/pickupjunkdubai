import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Crumbs, Cta, FaqSection, HowItWorks, Panel, Photo, ServiceCards, Ticks, WhatsAppButton } from '@/components/ui';
import {
  areaFaq,
  areaHref,
  areas,
  bookingChecklist,
  getArea,
  servicesForArea,
  type Area,
  type ImageKey,
  type PropertyKind,
} from '@/lib/content';
import { publishedPosts } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

/** Hero image by the area's main property type. */
const KIND_IMAGE: Record<PropertyKind, ImageKey> = { apartments: '03', villas: '12', offices: '13' };

const KIND_LABEL: Record<PropertyKind, string> = { apartments: 'apartments', villas: 'villas', offices: 'offices' };

/** Published guides that fit the area's main property type (none for offices until an office guide is live). */
const KIND_GUIDES: Record<PropertyKind, string[]> = {
  apartments: ['clearing-out-before-handing-back-keys', 'moving-out-room-by-room-guide'],
  villas: ['furniture-you-no-longer-need', 'moving-out-room-by-room-guide'],
  offices: [],
};
const guidesForArea = (a: Area) =>
  publishedPosts.filter((p) => a.kinds.some((k) => KIND_GUIDES[k].includes(p.slug))).slice(0, 2);

/** "apartments, villas and offices" */
const listText = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0];

/** Built from the area's own services and property types; kept short enough not to be cut off in results. */
function areaDescription(a: Area): string {
  const svc = servicesForArea(a, 2).map((s) => s.name.toLowerCase());
  return `Junk removal in ${a.name}: ${listText(svc)} from ${listText(a.kinds.map((k) => KIND_LABEL[k]))}. Tell us what needs to go.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMeta({
    title: `Junk Removal in ${a.name}`,
    description: areaDescription(a),
    path: `/areas/${a.slug}`,
    // Pages without their own written content stay out of search results (and the sitemap).
    noindex: !a.indexable,
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const primary = a.kinds[0];
  const areaServices = servicesForArea(a);
  const nearby = a.nearby.filter((n) => areas.some((o) => o.name === n));
  const guides = a.indexable ? guidesForArea(a) : [];
  const checklist = a.local ? [a.local.tip, ...bookingChecklist[primary]] : bookingChecklist[primary];

  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Areas', href: '/areas' }, { label: a.name }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">Junk removal in {a.name}</h1>
              <p className="lede">
                {a.intro ? `${a.intro} ` : `Clearing out a home or office in ${a.name}? `}
                Tell us what needs to go and where you are, and we’ll arrange the collection with you.
              </p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                <WhatsAppButton />
              </div>
            </div>
            <Photo image={KIND_IMAGE[primary]} priority />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="collect-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="collect-title" className="h2">Junk we collect in {a.name}</h2>
                <p className="lede">All kinds of junk, from {listText(a.kinds.map((k) => KIND_LABEL[k]))}.</p>
              </div>
              <Link className="more" href="/services">All services</Link>
            </div>
            <ServiceCards items={areaServices} />
          </div>
        </section>

        {a.local && (
          <section className="section soft" aria-labelledby="local-title">
            <div className="wrap two-narrow">
              <h2 id="local-title" className="h2">Collecting in {a.name}</h2>
              <div className="copy">
                <p className="lede">{a.local.text}</p>
                <p className="muted">
                  We collect from any room and any floor, so you don’t need to bring anything down first. Tell us
                  what needs to go and we’ll arrange the collection with you.
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="section" aria-label="Helpful details" style={a.local ? undefined : { paddingTop: 0 }}>
          <div className="wrap">
            <Panel split title="Helpful to tell us" text={`Mention these when you contact us about a collection in ${a.name}.`}>
              <Ticks one items={checklist} />
            </Panel>
          </div>
        </section>

        <HowItWorks />

        <FaqSection title={`Junk removal in ${a.name}: questions`} items={areaFaq(a)} firstOpen={false} />

        {guides.length > 0 && (
          <section className="section line-top" aria-labelledby="guides-title">
            <div className="wrap">
              <div className="sec-head">
                <h2 id="guides-title" className="h2">Helpful guides</h2>
                <Link className="more" href="/blog">All guides</Link>
              </div>
              <ul className="chips">
                {guides.map((p) => (
                  <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {nearby.length > 0 && (
          <section className="section line-top" aria-labelledby="near-title">
            <div className="wrap">
              <div className="sec-head">
                <h2 id="near-title" className="h2">Nearby areas</h2>
                <Link className="more" href="/areas">All areas</Link>
              </div>
              <ul className="chips">
                {nearby.map((n) => (
                  <li key={n}><Link href={areaHref(n)}>{n}</Link></li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Cta title={`Junk to clear in ${a.name}?`} />
    </>
  );
}
