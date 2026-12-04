import type { Metadata } from 'next';
import { site } from './site';

/** Default social sharing image (1200×630), used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = { url: '/images/og-default.png', width: 1200, height: 630, alt: site.name };

/** Title shown in search results and on social cards for a page title. */
export const fullTitle = (title: string) => `${title} — ${site.name}`;

/** Absolute URL for a site path, e.g. '/areas' → 'https://pickupjunkdubai.com/areas'. */
export const absoluteUrl = (path: string) => (path === '/' ? site.url : `${site.url}${path}`);

type PageMetaInput = {
  /** Page title without the brand suffix. Ignored when `absoluteTitle` is set. */
  title?: string;
  /** Full title used as-is (for the home page). */
  absoluteTitle?: string;
  description: string;
  /** Site path starting with '/', used for the canonical and og:url. */
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: 'website' | 'article';
  /** Article dates, only when real dates exist. */
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

/**
 * Builds a page's metadata so the title, description, canonical URL,
 * Open Graph and Twitter tags always describe the same page.
 */
export function pageMeta(input: PageMetaInput): Metadata {
  const resolvedTitle = input.absoluteTitle ?? fullTitle(input.title ?? site.name);
  const image = input.image ?? DEFAULT_OG_IMAGE;
  const url = absoluteUrl(input.path);

  return {
    title: input.absoluteTitle ? { absolute: input.absoluteTitle } : input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: input.type ?? 'website',
      siteName: site.name,
      locale: 'en_AE',
      url,
      title: resolvedTitle,
      description: input.description,
      images: [image],
      ...(input.type === 'article' && input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.type === 'article' && input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: input.description,
      images: [image.url],
    },
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
