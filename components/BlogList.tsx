'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import PostCard, { type BlogCard } from './PostCard';

export type { BlogCard };

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'moving', label: 'Moving' },
  { id: 'home', label: 'Home' },
  { id: 'office', label: 'Office' },
];

export default function BlogList({ featured, posts }: { featured: BlogCard; posts: BlogCard[] }) {
  const [topic, setTopic] = useState('all');
  const shown = posts.filter((p) => topic === 'all' || p.topic === topic);
  const showFeatured = topic === 'all' || featured.topic === topic;

  // Only offer topics that have at least one published article.
  const topics = new Set([featured, ...posts].map((p) => p.topic));
  const filters = FILTERS.filter((f) => f.id === 'all' || topics.has(f.id));

  return (
    <>
      {filters.length > 2 && (
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter articles by topic">
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={topic === f.id} onClick={() => setTopic(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {showFeatured && (
        <section className="section line-top" aria-label="Featured article" style={{ paddingTop: 56, paddingBottom: 72, marginTop: 56 }}>
          <div className="wrap">
            <Link className="feature" href={`/blog/${featured.slug}`}>
              <Image src={featured.image.src} width={featured.image.width} height={featured.image.height} alt="" sizes="(max-width: 1100px) 100vw, 640px" priority />
              <div>
                <p className="meta">
                  <span className="cat">{featured.topicLabel}</span>
                  {featured.date && <span>{featured.date}</span>}
                </p>
                <h2 className="h2">{featured.title}</h2>
                <p className="ex">{featured.excerpt}</p>
                <p style={{ marginTop: 20 }}><span className="more">Read the guide</span></p>
              </div>
            </Link>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section line-top" aria-labelledby="latest-title" style={{ paddingTop: 56, marginTop: showFeatured ? 0 : 56 }}>
          <div className="wrap">
            <h2 id="latest-title" className="h2" style={{ marginBottom: 36 }}>Latest articles</h2>
            {shown.length ? (
              <ul className="posts">
                {shown.map((p) => (
                  <li key={p.slug}>
                    <PostCard card={p} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No articles in this topic yet.</p>
            )}
          </div>
        </section>
      )}
    </>
  );
}
