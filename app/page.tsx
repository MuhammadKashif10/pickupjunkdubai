import type { Metadata } from 'next';
import Link from 'next/link';
import { Cta, FaqSection, HowItWorks, Photo, ServiceCards, WhatsAppButton } from '@/components/ui';
import { homeFaq, priorityAreas, services } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

// Primary target for "junk removal Dubai" (see keyword map). Service pages each target a narrower intent.
export const metadata: Metadata = pageMeta({
  absoluteTitle: 'Junk Removal & Collection in Dubai | Pickup Junk Dubai',
  description:
    'Junk removal in Dubai for homes and offices: old furniture, appliances, household clutter and office items. Tell us what needs to go and we’ll arrange it.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div>
              <h1 id="hero-title" className="h1">Junk removal and collection in Dubai</h1>
              <p className="lede">
                Old furniture, broken appliances, boxes of clutter, office leftovers — tell us what needs to go and
                where you are, and we’ll arrange a collection with you.
              </p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                <WhatsAppButton />
              </div>
              <div className="hero-meta">
                <span>All kinds of junk</span>
                <span>Homes and offices</span>
                <span>Dubai</span>
              </div>
            </div>
            <div className="hero-photo">
              <Photo image="01" priority sizes="(max-width: 1100px) 100vw, 620px" />
            </div>
          </div>
        </section>

        <section className="section line-top" aria-labelledby="collect-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="collect-title" className="h2">What we collect</h2>
                <p className="lede">All kinds of junk. These are the things people ask about most.</p>
              </div>
              <Link className="more" href="/services">All services</Link>
            </div>
            <ServiceCards items={services} />
            <div className="after-note">
              <p>Something else? If you want it gone, ask us about it.</p>
              <Link className="more" href="/contact">Ask about an item</Link>
            </div>
          </div>
        </section>

        <HowItWorks />

        <section className="section" aria-labelledby="areas-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="areas-title" className="h2">Collections in Dubai</h2>
              <p className="muted" style={{ marginTop: 14 }}>
                Find your area, or just tell us where you are when you get in touch.
              </p>
              <p style={{ marginTop: 20 }}><Link className="more" href="/areas">All areas</Link></p>
            </div>
            <ul className="linkcols">
              {priorityAreas.map((a) => (
                <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section line-top" aria-labelledby="about-title">
          <div className="wrap two">
            <div className="copy">
              <h2 id="about-title" className="h2">About Pickup Junk Dubai</h2>
              <p className="lede">We’re a junk collection business serving Dubai.</p>
              <p className="muted">
                Whether it’s one old sofa or a room full of things you no longer need, you have one place to ask. Tell
                us what you have and we’ll take it from there.
              </p>
              <Link className="more" href="/about">More about us</Link>
            </div>
            <Photo image="03" />
          </div>
        </section>

        <FaqSection title="Common questions" items={homeFaq} soft />
      </main>
      <Cta />
    </>
  );
}
