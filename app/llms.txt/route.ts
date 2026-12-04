import { areas, confirmed, services } from '@/lib/content';
import { publishedPosts } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/**
 * /llms.txt — a plain Markdown summary of the business and its key pages for AI
 * tools (llmstxt.org format). Built from the same confirmed content as the site,
 * so it never says anything the pages don't.
 */
export function GET() {
  const contact = [
    site.phone && `- Phone: ${site.phone}`,
    site.whatsapp && `- WhatsApp: ${site.whatsapp}`,
    site.email && `- Email: ${site.email}`,
    `- Contact page: ${absoluteUrl('/contact')}`,
  ].filter(Boolean);

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- ${confirmed.insideCollection.replace(/^Yes\.\s*/, '')}`,
    `- ${confirmed.disposal}`,
    '',
    '## Contact',
    '',
    ...contact,
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.headline}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short}`),
    '',
    '## Areas',
    '',
    `We collect across Dubai. Area pages: ${absoluteUrl('/areas')}`,
    '',
    ...areas.filter((a) => a.indexable).map((a) => `- [Junk removal in ${a.name}](${absoluteUrl(`/areas/${a.slug}`)})`),
    '',
    '## Guides',
    '',
    ...publishedPosts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Optional',
    '',
    `- [About ${site.name}](${absoluteUrl('/about')})`,
    `- [Sitemap](${absoluteUrl('/sitemap.xml')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
