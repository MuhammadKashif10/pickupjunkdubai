import Image from 'next/image';
import Link from 'next/link';

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  topicLabel: string;
  /** Formatted publish date, or null when not set (no date is shown). */
  date: string | null;
  image: { src: string; width: number; height: number };
};

/** Article card used on the blog listing and the home page, so both look the same. */
export default function PostCard({ card, headingLevel = 'h3' }: { card: BlogCard; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <Link className="post-card" href={`/blog/${card.slug}`}>
      <Image className="row-img" src={card.image.src} width={card.image.width} height={card.image.height} alt="" sizes="(max-width: 640px) 100vw, 380px" />
      <p className="meta">
        <span className="cat">{card.topicLabel}</span>
        {card.date && <span>{card.date}</span>}
      </p>
      <Heading>{card.title}</Heading>
      <p>{card.excerpt}</p>
    </Link>
  );
}
