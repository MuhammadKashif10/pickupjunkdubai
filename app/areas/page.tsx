import type { Metadata } from 'next';
import Link from 'next/link';
import { Crumbs, Cta, Panel, Photo } from '@/components/ui';
import { areas, areasByRegion, services } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Areas We Cover for Junk Removal in Dubai',
  description: `Junk removal across Dubai: ${areas.length} communities from Dubai Marina and JLT to Deira, Mirdif and Jebel Ali. Find your area and see how collections work there.`,
  path: '/areas',
});

export default function AreasPage() {
  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Areas' }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">Areas we cover in Dubai</h1>
              <p className="lede">
                Pickup Junk Dubai collects across the city, from homes and offices. Choose from {areas.length} communities
                below to see what we collect there and what to tell us about access.
              </p>
              <div className="btns"><Link className="btn btn-primary" href="/contact">Request a collection</Link></div>
            </div>
            <Photo image="15" priority />
          </div>
        </section>

        <nav className="section line-top" aria-labelledby="jump-title" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <h2 id="jump-title" className="h3" style={{ marginBottom: 20 }}>Jump to a part of the city</h2>
            <ul className="chips">
              {areasByRegion.map((r) => <li key={r.key}><a href={`#${r.key}`}>{r.name}</a></li>)}
            </ul>
          </div>
        </nav>

        <div className="section">
          <div className="wrap regions">
            {areasByRegion.map((r) => (
              <section key={r.key} id={r.key} aria-labelledby={`${r.key}-title`}>
                <div>
                  <h2 id={`${r.key}-title`} className="h3">{r.name}</h2>
                  <p className="muted">{r.text}</p>
                </div>
                <ul className="linkcols">
                  {r.areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <section className="section soft" aria-labelledby="svc-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="svc-title" className="h2">Available in every area</h2>
              <p className="muted" style={{ marginTop: 14 }}>Each service covers the whole city. Area pages show the ones that matter most locally.</p>
            </div>
            <ul className="linkcols">
              {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </div>
        </section>

        <section className="section" aria-label="Other areas">
          <div className="wrap">
            <Panel title="Don’t see your area?" text="If you’re in Dubai, ask us. Tell us where you are and what needs collecting.">
              <Link className="btn btn-primary" href="/contact">Ask us</Link>
            </Panel>
          </div>
        </section>
      </main>
      <Cta />
    </>
  );
}
