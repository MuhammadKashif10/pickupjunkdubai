'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { phoneHref, site, whatsappHref } from '@/lib/site';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Areas' },
  { href: '/about', label: 'About us' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/');
  const wa = whatsappHref();
  const tel = phoneHref();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <div className="topbar">
        <div className="wrap topbar-in">
          <span className="tb-left">Junk collection in Dubai</span>
          {/* Each contact shows once its number is set in lib/site.ts. */}
          {(wa || tel) && (
            <ul>
              {wa && (
                <li>
                  <b>WhatsApp</b>
                  <a href={wa} style={{ color: '#FFFFFF' }}>{site.whatsapp}</a>
                </li>
              )}
              {tel && (
                <li>
                  <b>Call</b>
                  <a href={tel} style={{ color: '#FFFFFF' }}>{site.phone}</a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <header className="header">
        <div className="wrap header-in">
          <Link className="brand" href="/" aria-label="Pickup Junk Dubai — home">
            <Image src="/images/logo.webp" width={720} height={238} alt="Pickup Junk Dubai" sizes="204px" priority />
          </Link>

          <nav className="nav" aria-label="Main">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isCurrent(item.href) ? 'current' : undefined}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary btn-small" href="/contact">Contact us</Link>
          </nav>

          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="bars" aria-hidden="true"><span /><span /><span /></span>
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        <div id="mobile-nav" className={open ? 'mobile-nav open' : 'mobile-nav'}>
          <nav className="wrap" aria-label="Mobile">
            <ul>
              {[...NAV, { href: '/contact', label: 'Contact' }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isCurrent(item.href) ? 'current' : undefined}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" href="/contact">Request a collection</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
