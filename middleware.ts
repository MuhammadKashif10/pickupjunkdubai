import { NextResponse, type NextRequest } from 'next/server';
import { site } from '@/lib/site';

/** The one host the site should be served on, e.g. "pickupjunkdubai.com". */
const CANONICAL_HOST = new URL(site.url).host;

/**
 * Permanently redirects www.pickupjunkdubai.com to pickupjunkdubai.com (same path and
 * query), so search engines only ever see one copy of the site.
 * Behind Hostinger's CDN the original host arrives in x-forwarded-host.
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '');

  if (host === `www.${CANONICAL_HOST}`) {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(`${site.url}${pathname}${search}`, 301);
  }
  return NextResponse.next();
}
