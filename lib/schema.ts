/**
 * Structured data (schema.org JSON-LD) builders.
 *
 * Rules:
 *  - Only use confirmed facts from lib/site.ts, lib/content.ts and lib/posts.tsx.
 *    Never add a value here that isn't shown on the site.
 *  - Optional fields (phone, email, dates…) appear automatically once they're filled in.
 */
import type { Area, Faq, Service } from './content';
import { areas, img, services } from './content';
import type { Post } from './posts';
import { absoluteUrl, DEFAULT_OG_IMAGE } from './seo';
import { site } from './site';

type Schema = Record<string, unknown>;

export const BUSINESS_ID = `${site.url}/#business`;
export const WEBSITE_ID = `${site.url}/#website`;

const DUBAI = { '@type': 'City', name: 'Dubai', containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' } };

/** Dubai plus the communities the site lists as covered (the /areas pages). */
const SERVICE_AREAS = [
  DUBAI,
  ...areas.map((a) => ({ '@type': 'Place', name: a.name, containedInPlace: { '@type': 'City', name: 'Dubai' } })),
];

export const serviceId = (slug: string) => `${site.url}/services/${slug}#service`;

export function localBusinessSchema(): Schema {
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: absoluteUrl('/images/logo.webp'),
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    areaServed: SERVICE_AREAS,
    knowsAbout: ['Junk removal', 'Furniture removal', 'Appliance removal', 'Office clearance', 'House clearance', 'Renovation waste removal', 'Garden waste removal'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Junk removal services in Dubai',
      itemListElement: services.map((sv) => ({
        '@type': 'Offer',
        itemOffered: { '@id': serviceId(sv.slug), '@type': 'Service', name: sv.headline, url: absoluteUrl(`/services/${sv.slug}`) },
      })),
    },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone
      ? { contactPoint: { '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service', areaServed: 'AE' } }
      : {}),
    // Opening hours are free text in lib/site.ts; add `openingHoursSpecification`
    // here once confirmed hours exist in a structured form.
  };
}

export function websiteSchema(): Schema {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: site.name,
    inLanguage: 'en',
    publisher: { '@id': BUSINESS_ID },
  };
}

/** Site-wide graph: the business and the website. */
export function siteGraph(): Schema {
  return { '@context': 'https://schema.org', '@graph': [localBusinessSchema(), websiteSchema()] };
}

/** Mirrors the visible breadcrumb trail. The current page (no href) has no `item`, as Google allows. */
export function breadcrumbSchema(trail: { label: string; href?: string }[]): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.label,
      ...(t.href ? { item: absoluteUrl(t.href) } : {}),
    })),
  };
}

export function serviceSchema(s: Service): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': serviceId(s.slug),
    name: s.headline,
    serviceType: s.name,
    description: s.lede,
    url: absoluteUrl(`/services/${s.slug}`),
    image: absoluteUrl(img(s.image).src),
    provider: { '@id': BUSINESS_ID },
    areaServed: DUBAI,
  };
}

/** Junk removal as offered in one community (area pages). No address or geo: it's a service-area business. */
export function areaServiceSchema(a: Area): Schema {
  const url = absoluteUrl(`/areas/${a.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `Junk removal in ${a.name}`,
    serviceType: 'Junk removal',
    description: a.intro,
    url,
    image: absoluteUrl(img(a.image).src),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Place', name: a.name, containedInPlace: DUBAI },
  };
}

export function blogPostingSchema(p: Post): Schema {
  const url = absoluteUrl(`/blog/${p.slug}`);
  const modified = p.updated ?? p.date;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.excerpt,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(img(p.image).src),
    inLanguage: 'en',
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    ...(p.date ? { datePublished: p.date } : {}),
    ...(modified ? { dateModified: modified } : {}),
  };
}

/** Only answered questions are included, matching what the page shows. Returns null if none. */
export function faqSchema(items: Faq[]): Schema | null {
  const answered = items.filter((f): f is { q: string; a: string } => Boolean(f.a));
  if (!answered.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: answered.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
