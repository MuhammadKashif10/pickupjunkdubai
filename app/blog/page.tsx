import type { Metadata } from 'next';
import BlogList from '@/components/BlogList';
import { Crumbs, Cta } from '@/components/ui';
import { toCard } from '@/lib/blog-cards';
import { latestPosts } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Decluttering & Moving-Out Tips',
  description: 'Practical tips on decluttering and moving out in Dubai, from Pickup Junk Dubai.',
  path: '/blog',
});

export default function BlogPage() {
  // Only published posts (with a written article) are listed, newest first; the newest is featured.
  const [featured, ...rest] = latestPosts;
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
