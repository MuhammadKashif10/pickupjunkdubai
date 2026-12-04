import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Crumbs, Cta, Photo } from '@/components/ui';
import { confirmed, img, services, type ImageKey } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { phoneHref, site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  absoluteTitle: 'About Pickup Junk Dubai — Junk Removal in Dubai',
  description: 'Pickup Junk Dubai collects unwanted furniture, appliances and household and office junk from homes and offices across Dubai. How we work.',
  path: '/about',
});

/** TODO: your real story (how and why the business started, who runs it). The section stays hidden while this is null. */
const story: string | null = null;

const links: { href: string; title: string; text: string; image: ImageKey }[] = [
  { href: '/services', title: 'Our services', text: 'The kinds of collection people ask for most.', image: '12' },
  { href: '/areas', title: 'Areas in Dubai', text: 'Find your area.', image: '15' },
  { href: '/blog', title: 'Tips for clearing out', text: 'Practical guides from our blog.', image: '05' },
];

export default function AboutPage() {
  const tel = phoneHref();
  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'About us' }]} />
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap ph-grid">
            <div>
              <h1 id="page-title" className="h1">About Pickup Junk Dubai</h1>
              <p className="lede">
                We’re a junk collection business serving Dubai. We collect all kinds of junk, so you have one place to
                ask when something needs to go.
              </p>
              <div className="btns"><Link className="btn btn-primary" href="/contact">Contact us</Link></div>
            </div>
            <Photo image="02" priority />
          </div>
        </section>

        <section className="section line-top" aria-labelledby="what-title">
          <div className="wrap two top">
            <div className="copy">
              <h2 id="what-title" className="h2">What we do</h2>
              <p className="lede">We collect the things you no longer want — at home, at work, or anywhere in between.</p>
              <p className="muted">
                Get in touch, tell us what you have and where you are in Dubai, and we’ll arrange the collection with you.
              </p>
              <h3 className="h3" style={{ marginTop: 28 }}>What we collect</h3>
              <ul className="muted" style={{ marginTop: 10, paddingLeft: 20 }}>
                {services.map((s) => (
                  <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
                ))}
              </ul>
              <h3 className="h3" style={{ marginTop: 28 }}>How we collect</h3>
              <p className="muted" style={{ marginTop: 10 }}>{confirmed.insideCollection}</p>
              <h3 className="h3" style={{ marginTop: 28 }}>Where your junk goes</h3>
              <p className="muted" style={{ marginTop: 10 }}>{confirmed.disposal}</p>
            </div>
            <dl className="facts">
              <div><dt>Business</dt><dd>{site.name}</dd></div>
              <div><dt>Service</dt><dd>Junk collection</dd></div>
              <div><dt>Area</dt><dd><Link href="/areas">Across Dubai</Link></dd></div>
              <div><dt>We collect from</dt><dd>Homes and offices</dd></div>
              <div><dt>We collect</dt><dd>All kinds of junk</dd></div>
              {site.phone && tel && (
                <div><dt>Phone and WhatsApp</dt><dd><a href={tel}>{site.phone}</a></dd></div>
              )}
              <div><dt>Website</dt><dd>{site.domain}</dd></div>
            </dl>
          </div>
        </section>

        {story && (
          <section className="section soft" aria-labelledby="story-title">
            <div className="wrap two">
              <Photo image="03" />
              <div className="copy">
                <h2 id="story-title" className="h2">Our story</h2>
                <p style={{ marginTop: 20 }}>{story}</p>
              </div>
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="next-title">
          <div className="wrap">
            <div className="sec-head"><h2 id="next-title" className="h2">Find out more</h2></div>
            <ul className="cards">
              {links.map((l) => {
                const i = img(l.image);
                return (
                  <li key={l.href}>
                    <Link className="card" href={l.href}>
                      <Image src={i.src} width={i.width} height={i.height} alt="" sizes="(max-width: 640px) 50vw, 380px" />
                      <h3>{l.title}</h3>
                      <p>{l.text}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Cta />
    </>
  );
}
