import type { BlogCard } from '@/components/PostCard';
import { img } from './content';
import { formatDate, topicLabel, type Post } from './posts';

/** Turns a post into the data its card needs (blog listing and home page). */
export const toCard = (p: Post): BlogCard => {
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
