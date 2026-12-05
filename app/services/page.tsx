import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Crumbs, Cta, HowItWorks, Panel, Photo } from '@/components/ui';
import { img, services } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Junk Removal Services in Dubai',
  description:
    'Furniture, appliance, household, office, moving-out, renovation waste and garden waste removal in Dubai. See what we collect, or tell us what you have.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">Junk removal services in Dubai</h1>
              <p className="lede">
                We collect all kinds of junk in Dubai. Not sure which of these fits? It doesn’t matter — tell us what
                you have.
              </p>
              <div className="btns"><Link className="btn btn-primary" href="/contact">Request a collection</Link></div>
            </div>
            <Photo image="12" priority />
          </div>
        </section>

        <section className="section line-top" aria-label="Services">
          <div className="wrap zz">
            {services.map((s) => {
              const i = img(s.image);
              return (
                <article className="zz-row" key={s.slug}>
                  <div className="zz-img">
                    <Image src={i.src} width={i.width} height={i.height} alt="" sizes="(max-width: 900px) 100vw, 600px" />
                  </div>
                  <div>
                    <h2 className="h2">{s.name}</h2>
                    <p>{s.short}</p>
                    <p className="typ"><b>Typical items:</b> {s.typical}</p>
                    <Link className="more" href={`/services/${s.slug}`}>{s.name}</Link>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="wrap" style={{ marginTop: 96 }}>
            <Panel title="Something not listed?" text="We collect all kinds of junk. Ask us about it.">
              <Link className="btn btn-primary" href="/contact">Ask about an item</Link>
            </Panel>
          </div>
        </section>

        <HowItWorks image="14" />
      </main>
      <Cta />
    </>
  );
}
