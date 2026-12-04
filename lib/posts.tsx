import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ImageKey } from './content';

/**
 * Blog posts. Only the first post has a written article.
 * The others are SUGGESTED TOPICS: they are not published anywhere
 * (no page, no listing, not in the sitemap) until you add a `body`.
 */
export type Topic = 'moving' | 'home' | 'office';
export type Post = {
  slug: string;
  title: string;
  /** Optional search-result title (<title>, og:title). The visible headline stays `title`. */
  seoTitle?: string;
  excerpt: string;
  topic: Topic;
  image: ImageKey;
  date: string | null; // TODO: publish date, e.g. '2026-12-01'
  updated?: string | null; // optional: last meaningful update, e.g. '2027-01-15'
  toc?: { id: string; label: string }[];
  body?: ReactNode;
};

export const topicLabel: Record<Topic, string> = { moving: 'Moving', home: 'Home', office: 'Office' };

export const posts: Post[] = [
  {
    slug: 'moving-out-room-by-room-guide',
    title: 'Moving out? A room-by-room guide to deciding what to keep',
    seoTitle: 'Moving Out Checklist: A Room-by-Room Guide',
    excerpt: 'Moving is the easiest time to let go of things. Here’s a simple way to work through your home, one room at a time.',
    topic: 'moving',
    image: '04',
    date: null,
    toc: [
      { id: 's1', label: 'Start with the rooms you use least' },
      { id: 's2', label: 'Use four simple groups' },
      { id: 's3', label: 'Room by room' },
      { id: 's4', label: 'Arrange the collection early' },
    ],
    body: (
      <>
        <p>Every item you move costs you time to pack, space in the van and effort to unpack. So before the boxes come out, it’s worth deciding what is really coming with you.</p>
        <h2 id="s1">Start with the rooms you use least</h2>
        <p>Storerooms, balconies and spare rooms are where unwanted things collect. They’re also the rooms you’ll miss least while you sort them, so begin there and build momentum.</p>
        <h2 id="s2">Use four simple groups</h2>
        <ul>
          <li><strong>Keep</strong> — things you use, need or love.</li>
          <li><strong>Sell</strong> — items in good condition that are worth the effort of listing.</li>
          <li><strong>Give away</strong> — useful things a friend, neighbour or charity could use.</li>
          <li><strong>Collect</strong> — everything else that simply needs to go, from <Link href="/services/furniture-removal">old furniture</Link> to the boxes you never unpacked.</li>
        </ul>
        <blockquote>If you haven’t used it since your last move, you probably don’t need to move it again.</blockquote>
        <h2 id="s3">Room by room</h2>
        <h3>Kitchen</h3>
        <p>Look for duplicates: three frying pans, a drawer of mismatched lids, appliances that haven’t left the cupboard in a year.</p>
        <h3>Bedrooms</h3>
        <p>Clothes and bedding take up more space than you expect. Old mattresses and bed frames are often the biggest single items to deal with.</p>
        <h3>Living room</h3>
        <p>Measure your new space before deciding on large furniture. A sofa that doesn’t fit the new room is better left behind.</p>
        <h3>Storeroom and balcony</h3>
        <p>Boxes you never unpacked last time are a good sign of what you can let go of now.</p>
        <h2 id="s4">Arrange the collection early</h2>
        <p>Once you know what’s going, get in touch so the collection can be arranged around your move — not squeezed in at the last minute.</p>
        <p>Our <Link href="/services/moving-clear-outs">moving-out house clearance</Link> covers the furniture, appliances and boxes that aren’t coming with you.</p>
      </>
    ),
  },
  {
    slug: 'clearing-out-before-handing-back-keys',
    title: 'Clearing out a flat before you hand back the keys',
    seoTitle: 'Clearing a Flat Before Handover in Dubai',
    excerpt: 'What to clear, in what order, and when to arrange a collection.',
    topic: 'moving',
    image: '05',
    date: null,
    toc: [
      { id: 'k1', label: 'Give yourself time' },
      { id: 'k2', label: 'Check what your tenancy contract asks for' },
      { id: 'k3', label: 'Clear the places people forget' },
      { id: 'k4', label: 'Ask your building about lifts and access' },
      { id: 'k5', label: 'Book the collection before the final inspection' },
    ],
    body: (
      <>
        <p>Handing back the keys is easier when the flat is already empty. Leftover furniture, boxes in the storeroom and a balcony full of old chairs all have to go somewhere before you leave — and the last day of a tenancy is the worst time to deal with them.</p>
        <h2 id="k1">Give yourself time</h2>
        <p>Start sorting as soon as you know your moving date. Decide early what is coming with you, what you can sell or give away, and what simply needs to go. Our <Link href="/blog/moving-out-room-by-room-guide">room-by-room guide</Link> is a simple way to work through it.</p>
        <h2 id="k2">Check what your tenancy contract asks for</h2>
        <p>Read your tenancy contract and any move-out instructions from your landlord or agent. They set out the condition the property should be handed back in. If the flat came furnished, make a list of the items that belong to the landlord so they stay where they are.</p>
        <h2 id="k3">Clear the places people forget</h2>
        <ul>
          <li><strong>Storeroom</strong> — boxes that were never unpacked from the last move.</li>
          <li><strong>Balcony</strong> — old chairs, plant pots and anything stored outside.</li>
          <li><strong>Built-in wardrobes and kitchen cupboards</strong> — the top shelves especially.</li>
          <li><strong>Your parking space</strong> — anything kept next to the car.</li>
        </ul>
        <h2 id="k4">Ask your building about lifts and access</h2>
        <p>Buildings handle moves differently. Ask your building management whether you need to book the service lift or arrange a move-out permit, and which times are allowed. Knowing this early makes the collection easier to plan.</p>
        <h2 id="k5">Book the collection before the final inspection</h2>
        <p>Arrange the collection for a day or two before your handover, so the flat is empty when it’s inspected. We collect from any room and any floor, and take everything to authorised waste disposal or recycling facilities. See <Link href="/services/moving-clear-outs">moving-out house clearance</Link> for what we collect, or <Link href="/contact">request a collection</Link>.</p>
      </>
    ),
  },
  {
    slug: 'furniture-you-no-longer-need',
    title: 'What to do with furniture you no longer need',
    seoTitle: 'How to Dispose of Old Furniture in Dubai',
    excerpt: 'Sell it, give it away, use Dubai Municipality’s service or have it collected: a simple way to decide.',
    topic: 'home',
    image: '06',
    date: null,
    toc: [
      { id: 'f1', label: 'Sell it' },
      { id: 'f2', label: 'Give it away or donate it' },
      { id: 'f3', label: 'Use Dubai Municipality’s bulky waste service' },
      { id: 'f4', label: 'Have it collected' },
      { id: 'f5', label: 'Which option fits?' },
    ],
    body: (
      <>
        <p>A sofa you’ve replaced, a bed frame from the spare room, a wardrobe that won’t fit in your new place: furniture is often the hardest junk to get rid of, simply because of its size. In Dubai there are four main routes. Which one fits depends on the condition of the furniture, how much there is, and how much effort you want to put in.</p>
        <h2 id="f1">Sell it</h2>
        <p>If the furniture is in good condition, selling it is often worth the effort. List it on an online marketplace with clear photos and measurements, and agree up front who will carry it out and transport it.</p>
        <h2 id="f2">Give it away or donate it</h2>
        <p>Friends, neighbours and community groups are often glad of usable furniture. If you want to donate to a charity, check first that it accepts furniture, what condition it needs to be in, and whether it collects or you have to deliver it.</p>
        <h2 id="f3">Use Dubai Municipality’s bulky waste service</h2>
        <p>Dubai Municipality has described its bulky waste disposal service as one of its free services, covering used household furniture, electrical appliances and electronics. According to the municipality, the service is not available in real estate development zones or free zones, and requests are made through the municipality’s own channels. It also says recycling companies screen and recycle most of the bulky waste it collects.</p>
        <p>These details come from Dubai Municipality announcements published in <a href="https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2020</a> and <a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2022</a>, so check the current details and whether your community is covered with Dubai Municipality before you rely on it.</p>
        <h2 id="f4">Have it collected</h2>
        <p>A private collection makes sense when there’s a lot to clear, when items are large or heavy, or when you’d rather not move anything yourself. We collect furniture from inside your home — any room and any floor, using the building’s service lift — and take everything to authorised waste disposal or recycling facilities. See <Link href="/services/furniture-removal">old furniture removal</Link> for what we collect.</p>
        <blockquote>Whichever route you choose, don’t leave furniture next to the bins or on the pavement. Arrange for it to be sold, given away or collected.</blockquote>
        <h2 id="f5">Which option fits?</h2>
        <ul>
          <li><strong>Good condition and you have time</strong> — sell it or give it away.</li>
          <li><strong>Usable, but you want it gone quickly</strong> — offer it to friends or a charity that collects.</li>
          <li><strong>Worn out or broken</strong> — use the municipality’s service if your area is covered, or have it collected.</li>
          <li><strong>A lot of items, or a whole flat to clear</strong> — book a collection. When you’re moving out, see <Link href="/services/moving-clear-outs">moving-out house clearance</Link>.</li>
        </ul>
      </>
    ),
  },
  {
    slug: 'office-clear-out-without-stopping-work',
    title: 'Planning an office clear-out without stopping work',
    excerpt: 'How to clear desks, storage and old equipment in stages.',
    topic: 'office',
    image: '07',
    date: null,
  },
  {
    slug: 'time-to-clear-your-storeroom',
    title: 'Five signs it’s time to clear your storeroom',
    excerpt: 'If you can’t get to the thing you need, start here.',
    topic: 'home',
    image: '08',
    date: null,
  },
  {
    slug: 'clear-the-space-before-a-renovation',
    title: 'Before a renovation: clear the space first',
    excerpt: 'Why an empty room makes the work easier, and what to move out.',
    topic: 'home',
    image: '09',
    date: null,
  },
];

/** A post is published once it has a written body. Unpublished posts get no page and appear nowhere. */
export const isPublished = (p: Post) => Boolean(p.body);
export const publishedPosts = posts.filter(isPublished);
export const getPost = (slug: string) => publishedPosts.find((p) => p.slug === slug);

/** Formatted date, or null when no date is set (nothing is shown). */
export function formatDate(date: string | null | undefined): string | null {
  if (!date) return null;
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai' });
}
