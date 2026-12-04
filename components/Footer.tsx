import Image from 'next/image';
import Link from 'next/link';
import { areaHref, services } from '@/lib/content';
import { phoneHref, site } from '@/lib/site';

export default function Footer() {
  const tel = phoneHref();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link className="brand" href="/" aria-label="Pickup Junk Dubai — home">
              <Image src="/images/logo.webp" width={720} height={238} alt="Pickup Junk Dubai" sizes="176px" />
            </Link>
            <p className="tagline">Junk collection in Dubai.</p>
            {site.phone && tel && (
              <p className="tagline">Call or WhatsApp: <a href={tel}>{site.phone}</a></p>
            )}
          </div>

          <nav className="f-col" aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.slice(0, 3).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
              <li><Link href="/services">All services</Link></li>
            </ul>
          </nav>

          <nav className="f-col" aria-label="Areas">
            <h2>Areas</h2>
            <ul>
              {['Dubai Marina', 'Jumeirah Lake Towers', 'Business Bay'].map((a) => (
                <li key={a}><Link href={areaHref(a)}>{a}</Link></li>
              ))}
              <li><Link href="/areas">All areas</Link></li>
            </ul>
          </nav>

          <nav className="f-col" aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.domain}</span>
        </div>
      </div>
    </footer>
  );
}
