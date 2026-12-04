import type { Metadata } from 'next';
import Link from 'next/link';

// No canonical URL: a missing page must not point search engines at another page.
export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="wrap">
        <h1 className="h1">Page not found</h1>
        <p className="lede" style={{ marginTop: 20 }}>The page you’re looking for doesn’t exist or has moved.</p>
        <div className="btns" style={{ marginTop: 32 }}>
          <Link className="btn btn-primary" href="/">Go to the home page</Link>
          <Link className="btn btn-outline" href="/contact">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
