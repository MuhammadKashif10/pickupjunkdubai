import type { Metadata, Viewport } from 'next';
import { Alexandria, Sora } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import JsonLd from '@/components/JsonLd';
import { siteGraph } from '@/lib/schema';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';
import { site } from '@/lib/site';
import './globals.css';

const sora = Sora({ subsets: ['latin'], weight: ['600'], variable: '--font-sora', display: 'swap' });
const alexandria = Alexandria({ subsets: ['latin'], weight: ['400'], variable: '--font-alexandria', display: 'swap' });

/**
 * Site-wide defaults only. Page-specific values (canonical, og:url, og:title…)
 * are set on each page with `pageMeta()` from lib/seo.ts, so no page can
 * inherit another page's URL or title.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Junk Removal & Collection in Dubai | Pickup Junk Dubai',
    template: '%s — Pickup Junk Dubai',
  },
  description: 'Junk removal and collection in Dubai for homes and offices: old furniture, appliances, electronics and household and office junk.',
  applicationName: site.name,
  // Google Search Console ownership (URL-prefix property https://pickupjunkdubai.com/). Keep this tag.
  verification: { google: 'ZD_oNnGVP4GvuJVUKeA30QpENyBmWv073t5YhUFKKMI' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_AE',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
};

export const viewport: Viewport = { themeColor: '#292B2C' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${alexandria.variable}`}>
      <body>
        {/* Structured data uses confirmed facts only (see lib/schema.ts). */}
        <JsonLd data={siteGraph()} />
        <Header />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
