import type { Metadata } from 'next';
import BlogList, { type BlogCard } from '@/components/BlogList';
import { Crumbs, Cta } from '@/components/ui';
import { img } from '@/lib/content';
import { formatDate, publishedPosts, topicLabel, type Post } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Decluttering & Moving-Out Tips',
  description: 'Practical tips on decluttering and moving out in Dubai, from Pickup Junk Dubai.',
  path: '/blog',
});

const toCard = (p: Post): BlogCard => {
  const i = img(p.image);
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    topic: p.topic,
    topicLabel: topicLabel[p.topic],
    date: formatDate(p.date),
    image: { src: i.src, width: i.width, height: i.height },
  };
};

export default function BlogPage() {
  // Only published posts (with a written article) are listed.
  const [featured, ...rest] = publishedPosts;
  return (
    <>
      <main id="main">
        <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
        <section className="page-head" aria-labelledby="page-title" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <h1 id="page-title" className="h1">Tips for clearing out</h1>
            <p className="lede">Short, practical guides on decluttering, moving and making space.</p>
          </div>
        </section>
        {featured && <BlogList featured={toCard(featured)} posts={rest.map(toCard)} />}
      </main>
      <Cta />
    </>
  );
}
