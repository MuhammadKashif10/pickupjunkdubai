import type { Metadata } from 'next';
import Link from 'next/link';
import { Crumbs, Cta, Panel, Photo } from '@/components/ui';
import { areas } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Areas We Cover for Junk Removal in Dubai',
  description:
    'Junk removal across Dubai, from Dubai Marina and JLT to Business Bay and Mirdif. Find your area, or tell us where you are.',
  path: '/areas',
});

export default function AreasPage() {
  const groups = areas.reduce<Record<string, typeof areas>>((acc, a) => {
    (acc[a.name[0]] ||= []).push(a);
    return acc;
  }, {});

  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Areas' }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">Areas we cover in Dubai</h1>
              <p className="lede">
                Pickup Junk Dubai collects all kinds of junk in Dubai. Find your area below, or tell us where you are
                when you get in touch.
              </p>
              <div className="btns"><Link className="btn btn-primary" href="/contact">Request a collection</Link></div>
            </div>
            <Photo image="15" priority />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="az-title">
          <div className="wrap">
            <h2 id="az-title" className="h2" style={{ marginBottom: 40 }}>Find your area</h2>
            <div className="az">
              {Object.entries(groups).map(([letter, list]) => (
                <div key={letter}>
                  <h3>{letter}</h3>
                  <ul>
                    {list.map((a) => (
                      <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 72 }}>
              <Panel title="Don’t see your area?" text="If you’re in Dubai, ask us. Tell us where you are and what needs collecting.">
                <Link className="btn btn-primary" href="/contact">Ask us</Link>
              </Panel>
            </div>
          </div>
        </section>
      </main>
      <Cta />
    </>
  );
}
