import type { MetadataRoute } from 'next';
import { areas, services } from '@/lib/content';
import { publishedPosts } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo';

/**
 * `lastModified` is only set where a real date exists (a post's `updated` or `date`).
 * Pages without a known update date leave it out rather than reporting the build time,
 * which search engines learn to ignore.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/services', '/areas', '/blog', '/about', '/contact'];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p) })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`) })),
    // Only indexable areas (with their own content); the rest are noindex.
    ...areas.filter((a) => a.indexable).map((a) => ({ url: absoluteUrl(`/areas/${a.slug}`) })),
    // Only published posts (with a written article) are listed.
    ...publishedPosts.map((p) => {
      const lastModified = p.updated ?? p.date;
      return { url: absoluteUrl(`/blog/${p.slug}`), ...(lastModified ? { lastModified } : {}) };
    }),
  ];
}
