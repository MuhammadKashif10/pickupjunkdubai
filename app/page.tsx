import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Cta, FaqSection, HowItWorks, Photo, ServiceCards, WhatsAppButton } from '@/components/ui';
import { confirmed, homeFaq, img, priorityAreas, services } from '@/lib/content';
import { publishedPosts, topicLabel } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';
import { phoneHref, site } from '@/lib/site';

// Primary target for "junk removal Dubai" and "junk collection Dubai" (see the keyword map).
// Service pages each target a narrower intent; this page links to them rather than competing.
export const metadata: Metadata = pageMeta({
  absoluteTitle: 'Junk Removal & Collection in Dubai | Pickup Junk Dubai',
  description:
    'Junk removal in Dubai for homes and offices: furniture, appliances, household clutter, office items, renovation debris and garden waste. Any room, any floor.',
  path: '/',
});

/** Why choose us: confirmed facts only (lib/content.ts `confirmed`, lib/site.ts). No speed, price or licence claims. */
const reasons: { title: string; text: string }[] = [
  { title: 'We do the carrying', text: confirmed.noNeedToBringOut.replace(/^No\.\s*/, '') + ' You don’t need to bring anything outside.' },
  { title: 'High-rise apartments too', text: confirmed.highRise.replace(/^Yes\.\s*/, '') },
  { title: 'Responsible disposal', text: confirmed.disposal },
  { title: 'One place to ask', text: 'From a single sofa to renovation debris or a full office clear-out, you only need to tell us what needs to go.' },
];

/** Newest published articles first (unpublished topics never appear). Updates automatically when a post gets a body. */
const latestGuides = [...publishedPosts].reverse().slice(0, 3);

export default function HomePage() {
  const tel = phoneHref();
  return (
    <>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div>
              <h1 id="hero-title" className="h1">Junk removal and collection in Dubai</h1>
              <p className="lede">
                Old furniture, broken appliances, boxes of clutter, office leftovers, renovation debris — tell us what
                needs to go and where you are, and we’ll arrange a collection with you.
              </p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                <WhatsAppButton />
              </div>
              <div className="hero-meta">
                <span>Any room, any floor</span>
                <span>Homes and offices</span>
                <span>Across Dubai</span>
              </div>
            </div>
            <div className="hero-photo">
              <Photo image="01" priority sizes="(max-width: 1100px) 100vw, 620px" />
            </div>
          </div>
        </section>

        <section className="section line-top" aria-labelledby="intro-title">
          <div className="wrap two">
            <div className="copy">
              <h2 id="intro-title" className="h2">One call for the things you no longer need</h2>
              <p className="lede">
                Pickup Junk Dubai is a junk collection business serving homes and offices across Dubai.
              </p>
              <p className="muted">
                Whether it’s one old sofa, a fridge you’ve replaced, a storeroom you can’t get into or the rubble left
                after a bathroom refit, you have one place to ask. We collect from inside your apartment, villa or
                office, and everything we collect goes to authorised waste disposal or recycling facilities.
              </p>
              <Link className="more" href="/about">More about us</Link>
            </div>
            <Photo image="03" />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="services-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="services-title" className="h2">Our junk removal services</h2>
                <p className="lede">Choose the closest match, or just tell us what you have.</p>
              </div>
              <Link className="more" href="/services">All services</Link>
            </div>
            <ServiceCards items={services} />
          </div>
        </section>

        <section className="section soft" aria-labelledby="items-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="items-title" className="h2">Items we collect</h2>
                <p className="lede">Some of the things people ask us to take away most often.</p>
              </div>
            </div>
            <ul className="itemgroups">
              {services.map((s) => (
                <li key={s.slug}>
                  <p className="ig-title"><Link href={`/services/${s.slug}`}>{s.name}</Link></p>
                  <p>{s.items.slice(0, 5).join(' · ')}</p>
                </li>
              ))}
            </ul>
            <div className="after-note">
              <p>Something else? If you want it gone, ask us about it.</p>
              <Link className="more" href="/contact">Ask about an item</Link>
            </div>
          </div>
        </section>

        <HowItWorks soft={false} />

        <section className="section soft" aria-labelledby="why-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="why-title" className="h2">Why people call us</h2>
                <p className="lede">Plain, practical help with getting rid of junk.</p>
              </div>
            </div>
            <ul className="reasons">
              {reasons.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
              {site.phone && tel && (
                <li>
                  <h3>Easy to reach</h3>
                  <p>
                    Call or WhatsApp <a href={tel}>{site.phone}</a> and tell us what needs collecting and where you are
                    in Dubai.
                  </p>
                </li>
              )}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="areas-title">
          <div className="wrap two-narrow">
            <div>
              <h2 id="areas-title" className="h2">Junk collection across Dubai</h2>
              <p className="muted" style={{ marginTop: 14 }}>
                We collect from apartments, villas and offices across Dubai. Find your area, or just tell us where you
                are when you get in touch.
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

        {latestGuides.length > 0 && (
          <section className="section line-top" aria-labelledby="guides-title">
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <h2 id="guides-title" className="h2">Helpful guides</h2>
                  <p className="lede">Practical advice on clearing out, moving and getting rid of things in Dubai.</p>
                </div>
                <Link className="more" href="/blog">All guides</Link>
              </div>
              <ul className="posts">
                {latestGuides.map((p) => {
                  const i = img(p.image);
                  return (
                    <li key={p.slug}>
                      <Link className="post-card" href={`/blog/${p.slug}`}>
                        <Image className="row-img" src={i.src} width={i.width} height={i.height} alt="" sizes="(max-width: 640px) 100vw, 380px" />
                        <p className="meta"><span className="cat">{topicLabel[p.topic]}</span></p>
                        <h3>{p.title}</h3>
                        <p>{p.excerpt}</p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <FaqSection title="Common questions" items={homeFaq} soft />
      </main>
      <Cta />
    </>
  );
}
