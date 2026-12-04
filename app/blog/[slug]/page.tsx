import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Crumbs, Cta } from '@/components/ui';
import { img } from '@/lib/content';
import { formatDate, getPost, publishedPosts, topicLabel } from '@/lib/posts';
import { blogPostingSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

// Only published posts get a page. Any other slug (including unwritten topics) is a 404,
// so an unfinished article can never be built, linked or indexed by accident.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const cover = img(p.image);
  return pageMeta({
    title: p.seoTitle ?? p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    type: 'article',
    image: { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt },
    publishedTime: p.date ?? undefined,
    modifiedTime: p.updated ?? undefined,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const cover = img(p.image);
  const date = formatDate(p.date);
  const related = publishedPosts.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <main id="main">
        <JsonLd data={blogPostingSchema(p)} />
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: p.title }]} />
        <article aria-labelledby="page-title">
          <header className="article-head">
            <div className="wrap">
              <p className="meta"><span className="cat">{topicLabel[p.topic]}</span></p>
              <h1 id="page-title" className="h1">{p.title}</h1>
              <p className="lede">{p.excerpt}</p>
              <p className="meta">
                <span>By Pickup Junk Dubai</span>
                {date && (
                  <>
                    <span aria-hidden="true">·</span>
                    <time dateTime={p.date ?? undefined}>{date}</time>
                  </>
                )}
              </p>
            </div>
          </header>
          <div className="wrap">
            <Image className="article-img" src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} sizes="(max-width: 1200px) 100vw, 1104px" priority />
          </div>
          <div className="wrap article-grid">
            <div className="prose">{p.body}</div>
            <aside aria-label="Arrange a collection">
              <div className="aside-card">
                <h2 className="h3">Need something collected?</h2>
                <p>Tell us what needs to go and we’ll arrange the collection with you.</p>
                <Link className="btn btn-primary" href="/contact">Request a collection</Link>
                {p.toc && (
                  <nav className="toc" aria-label="In this article">
                    <h2>In this article</h2>
                    <ol>
                      {p.toc.map((t) => (
                        <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>
                      ))}
                    </ol>
                  </nav>
                )}
              </div>
            </aside>
          </div>
        </article>

        {related.length > 0 && (
          <section className="section line-top" aria-labelledby="rel-title">
            <div className="wrap">
              <div className="sec-head">
                <h2 id="rel-title" className="h2">More articles</h2>
                <Link className="more" href="/blog">All articles</Link>
              </div>
              <ul className="posts">
                {related.map((r) => {
                  const i = img(r.image);
                  return (
                    <li key={r.slug}>
                      <Link className="post-card" href={`/blog/${r.slug}`}>
                        <Image className="row-img" src={i.src} width={i.width} height={i.height} alt="" sizes="(max-width: 640px) 100vw, 380px" />
                        <p className="meta"><span className="cat">{topicLabel[r.topic]}</span></p>
                        <h3>{r.title}</h3>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Cta />
    </>
  );
}
