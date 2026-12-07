import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ImageKey } from './content';

/**
 * Blog posts. Posts with a body are published.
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
        <p>These details come from Dubai Municipality announcements published in <a href="https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2020</a> and <a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2022</a>, so check the current details and whether your community is covered with Dubai Municipality before you rely on it. For how to submit a request, see our guide to <Link href="/blog/dubai-municipality-bulky-waste-collection-guide">Dubai Municipality bulky waste collection</Link>.</p>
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
    slug: 'how-to-dispose-of-renovation-waste-dubai',
    title: 'How to dispose of renovation waste in Dubai',
    seoTitle: 'How to Dispose of Renovation Waste',
    excerpt: 'Rubble, tiles, plaster and old kitchen units: your options for disposing of renovation waste in Dubai, and what the rules say.',
    topic: 'home',
    image: '09',
    date: '2026-12-05',
    toc: [
      { id: 'r1', label: 'Short answer' },
      { id: 'r2', label: 'Types of renovation waste' },
      { id: 'r3', label: 'Who is responsible: you or your contractor?' },
      { id: 'r4', label: 'Check your building’s rules' },
      { id: 'r5', label: 'Your options' },
      { id: 'r6', label: 'Why you can’t just dump it' },
      { id: 'r7', label: 'Where can I dump renovation waste?' },
      { id: 'r8', label: 'Which option fits?' },
    ],
    body: (
      <>
        <p>To dispose of renovation waste in Dubai, have it collected and taken to an approved disposal or recycling facility, either by your contractor or by a waste collection service. Don’t leave rubble, tiles or old units by the bins or on the roadside: Dubai’s waste law bans dumping waste anywhere that isn’t designated for it.</p>
        <p>This guide is for homeowners and tenants renovating a flat or villa. It covers the kinds of waste a renovation produces, who usually deals with it, and the options you have.</p>

        <h2 id="r1">Short answer</h2>
        <ul>
          <li><strong>Ask your contractor first</strong> whether debris removal is included in the job.</li>
          <li><strong>If it isn’t</strong>, book a collection for the rubble, tiles, plaster and old fittings.</li>
          <li><strong>For a large project</strong>, a contractor or waste company may provide a container on site.</li>
          <li><strong>Keep hazardous items separate</strong>, such as paint, solvents and anything you suspect contains asbestos.</li>
          <li><strong>Never dump or burn it.</strong></li>
        </ul>

        <h2 id="r2">Types of renovation waste</h2>
        <h3>Light waste</h3>
        <p>Packaging, offcuts, old curtains and blinds, carpet, and the furniture you cleared out before the work started.</p>
        <h3>Heavy waste</h3>
        <p>Rubble, broken tiles, plaster, concrete pieces, old kitchen units and bathroom fittings such as basins, toilets and vanities. This is the part that bins and municipal bulky-waste services are not set up for.</p>
        <h3>Hazardous waste</h3>
        <p>Leftover paint, solvents, adhesives, some sealants and, in older buildings, materials that may contain asbestos. Keep these out of the general debris and ask your contractor or Dubai Municipality how they should be handled.</p>

        <h2 id="r3">Who is responsible: you or your contractor?</h2>
        <p>It depends on your agreement. Many contractors include debris removal; others leave it to you. Ask before the work starts, get the answer in writing, and ask where the debris will be taken.</p>
        <p>Dubai Municipality’s technical guidelines on construction and demolition waste (version 1.0, dated 22 August 2024) say this waste should be transported by licensed waste management companies and delivered to an approved facility or proper disposal site. The same guidelines make the client or waste generator responsible for having containers ready at the collection point and giving the collector access. <a href="https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf" rel="noopener noreferrer" target="_blank">Read the guidelines (PDF)</a>.</p>

        <h2 id="r4">Check your building’s rules</h2>
        <p>Buildings and communities set their own rules for renovation work, so check with your building or community management before you start. Ask:</p>
        <ul>
          <li>whether you need their approval for the work;</li>
          <li>when the service lift can be used, and whether it needs to be booked or protected;</li>
          <li>where debris may be stored while the work is going on;</li>
          <li>which hours work and collections are allowed.</li>
        </ul>

        <h2 id="r5">Your options</h2>
        <h3>Your contractor removes it</h3>
        <p>The simplest route if it’s included in your contract. Confirm it covers everything, including the old units and fittings, not just the rubble.</p>
        <h3>A container on site</h3>
        <p>For a large villa project, a contractor or waste company may arrange a container. Check with your community management whether one can be placed outside your home, and for how long.</p>
        <h3>A collection</h3>
        <p>For a flat or a smaller job, a collection is often easier. We collect renovation debris, including rubble, tiles, plaster, concrete pieces, broken fixtures, and old kitchens and bathrooms. We collect from any room and any floor, using the building’s service lift, and take everything to authorised waste disposal or recycling facilities. See <Link href="/services/renovation-waste-removal">renovation waste removal</Link> for what we collect.</p>
        <p>If you’re replacing appliances as well, the old fridge or cooker can go in the same collection; see <Link href="/services/appliance-removal">appliance removal</Link>. For furniture you cleared out before the work, the options are in <Link href="/blog/furniture-you-no-longer-need">what to do with furniture you no longer need</Link>.</p>

        <h2 id="r6">Why you can’t just dump it</h2>
        <p>Dubai <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" rel="noopener noreferrer" target="_blank">Law No. 18 of 2024 Regulating Waste Management</a>, issued on 4 September 2024, bans dumping or leaving waste in public places or anywhere not designated for it, and bans disposing of waste by open burning. It allows fines of up to AED 500,000, with the specific violations and amounts set by a separate resolution.</p>
        <p>The schedule of fines issued in 2015 (<a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20%2814%29%20of%202015.html" rel="noopener noreferrer" target="_blank">Executive Council Resolution No. 14 of 2015</a>) listed AED 5,000 for disposing of construction or demolition debris outside approved disposal sites. Amounts may have changed since the 2024 law, so check the current figure with Dubai Municipality.</p>

        <h2 id="r7">Where can I dump renovation waste?</h2>
        <p>You can’t dump it anywhere yourself. Renovation waste has to go to an approved disposal or recycling facility, carried by someone allowed to transport it. In practice, that means your contractor, a waste company or a collection service takes it there for you.</p>

        <h2 id="r8">Which option fits?</h2>
        <ul>
          <li><strong>Removal is in your contract</strong>: let your contractor handle it, and confirm what’s included.</li>
          <li><strong>A large villa project</strong>: ask about a container on site, and check with your community first.</li>
          <li><strong>A flat, a smaller job, or debris left after the contractor has gone</strong>: book a collection.</li>
        </ul>
        <p>Have renovation debris to clear? <Link href="/contact">Tell us what needs to go</Link> and we’ll arrange the collection with you.</p>
      </>
    ),
  },
  {
    slug: 'how-to-get-rid-of-garden-waste-dubai',
    title: 'How to get rid of garden waste in Dubai',
    seoTitle: 'How to Get Rid of Garden Waste in Dubai',
    excerpt: 'Cuttings, branches, palm fronds and grass: how to get rid of garden waste in Dubai, from your bin to composting and collection.',
    topic: 'home',
    image: '02',
    date: '2026-12-05',
    toc: [
      { id: 'g1', label: 'Short answer' },
      { id: 'g2', label: 'Small amounts: your bin' },
      { id: 'g3', label: 'Bulk green waste: municipal and community options' },
      { id: 'g4', label: 'A private collection' },
      { id: 'g5', label: 'Why not to dump or burn it' },
      { id: 'g6', label: 'Composting at home' },
      { id: 'g7', label: 'Common questions' },
    ],
    body: (
      <>
        <p>To get rid of garden waste in Dubai, put small amounts in your bin if your community allows it, and arrange a collection for larger loads of branches, palm fronds and grass. Never leave garden waste on the roadside or burn it: Dubai’s waste law bans both.</p>
        <p>Villa gardens produce a lot of green waste, especially after a big trim. Here are the options, from the smallest jobs to the largest.</p>

        <h2 id="g1">Short answer</h2>
        <ul>
          <li><strong>A few clippings</strong>: your household bin, if your community allows it.</li>
          <li><strong>Bulk green waste</strong>: ask your community management and Dubai Municipality what they offer in your area.</li>
          <li><strong>A big clear-up</strong>: book a collection.</li>
          <li><strong>Leaves and soft cuttings</strong>: compost them at home.</li>
        </ul>

        <h2 id="g2">Small amounts: your bin</h2>
        <p>Light clippings and a few leaves can often go in your household bin. Check your community’s rules first: some don’t want garden waste in general bins, and large branches can block a bin or stop it being emptied. Bag loose leaves and grass, and cut small branches to short lengths.</p>

        <h2 id="g3">Bulk green waste: municipal and community options</h2>
        <p>Dubai Municipality’s free bulky waste service is described, in its <a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2022 announcement</a>, as covering used household furniture, electrical appliances and electronics. That announcement does not mention garden waste, so ask Dubai Municipality whether green waste can be collected at your address before you rely on it.</p>
        <p>Many villa communities have their own arrangements for garden waste, through community management or the landscaping contractor. Ask them what they collect, where it should be left, and when.</p>

        <h2 id="g4">A private collection</h2>
        <p>A collection makes sense after a big trim, when there’s more than your bin can take, or when you’d rather not deal with it yourself. We collect garden green waste, including cuttings, branches, palm fronds and grass, and take everything to authorised waste disposal or recycling facilities. See <Link href="/services/garden-waste-removal">garden waste removal</Link> for what we collect.</p>
        <p>Clearing old outdoor furniture, pots or a broken parasol at the same time? See <Link href="/services/balcony-and-garden-junk">balcony and garden junk removal</Link>.</p>

        <h2 id="g5">Why not to dump or burn it</h2>
        <p>Dubai <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" rel="noopener noreferrer" target="_blank">Law No. 18 of 2024 Regulating Waste Management</a>, issued on 4 September 2024, bans dumping waste in public places or anywhere not designated for it, and bans disposing of waste by open burning.</p>
        <p>The schedule of fines issued in 2015 (<a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20%2814%29%20of%202015.html" rel="noopener noreferrer" target="_blank">Executive Council Resolution No. 14 of 2015</a>) listed AED 1,000 for dumping tree or garden waste outside the places designated for it. Amounts may have changed since the 2024 law, so check the current figure with Dubai Municipality.</p>

        <h2 id="g6">Composting at home</h2>
        <p>Leaves, grass clippings and soft cuttings can be composted in a bin or a shaded corner of the garden. Mix green material such as grass with drier material such as dead leaves, keep the pile slightly damp, and turn it now and then.</p>
        <p>Thick branches and palm fronds are tough and slow to break down, so they are usually better collected than composted.</p>

        <h2 id="g7">Common questions</h2>
        <h3>How do I get rid of garden waste in Dubai?</h3>
        <p>Use your bin for small amounts if your community allows it, compost what you can, and arrange a collection for branches, palm fronds and larger loads.</p>
        <h3>Is garden waste collection free in Dubai?</h3>
        <p>Dubai Municipality’s free bulky waste service, as described in 2022, covers furniture, appliances and electronics, and doesn’t mention garden waste. Ask Dubai Municipality and your community management what is available at your address.</p>
        <h3>Can I put branches in the bin?</h3>
        <p>Small, cut-down branches may be fine if your community allows garden waste in household bins. Large branches and palm fronds can block bins, so arrange a collection for those.</p>
        <p>Have a garden clear-up coming? <Link href="/contact">Tell us what needs to go</Link> and we’ll arrange the collection with you.</p>
      </>
    ),
  },
  {
    slug: 'how-to-dispose-of-a-mattress-in-dubai',
    title: 'How to dispose of a mattress in Dubai',
    seoTitle: 'How to Dispose of a Mattress in Dubai',
    excerpt: 'Retailer take-back, donation, Dubai Municipality bulky waste or a collection: how to dispose of an old mattress in Dubai without leaving it by the bins.',
    topic: 'home',
    image: '10',
    date: '2026-12-07',
    toc: [
      { id: 'm1', label: 'Short answer' },
      { id: 'm2', label: 'Your options' },
      { id: 'm3', label: 'Preparing a mattress for collection' },
      { id: 'm4', label: 'What happens to old mattresses' },
      { id: 'm5', label: 'Common questions' },
    ],
    body: (
      <>
        <p>To dispose of a mattress in Dubai, ask your bed retailer about take-back, donate a clean mattress if a local group accepts it, request Dubai Municipality’s bulky waste service where covered, or book a collection from inside your home. Never leave an old mattress beside building bins or on the pavement: Dubai’s waste law bans dumping waste in undesignated places.</p>
        <p>An old mattress is too large for household chutes or wheelie bins and awkward to carry down stairs or fit into a car. Here is how to get rid of an old mattress in Dubai properly.</p>

        <h2 id="m1">Short answer</h2>
        <ul>
          <li><strong>Buying a new bed:</strong> ask the retailer whether it takes away the old mattress on delivery.</li>
          <li><strong>Clean and usable:</strong> check whether a charity or community group accepts used mattresses.</li>
          <li><strong>Eligible residential areas:</strong> check Dubai Municipality’s free bulky waste service.</li>
          <li><strong>Worn out, bulky or outside municipal coverage:</strong> book a private collection from your room.</li>
        </ul>

        <h2 id="m2">Your options</h2>
        <h3>Retailer take-back when buying new</h3>
        <p>Some mattress and furniture retailers offer to take away an old mattress when delivering a replacement. Policies, conditions and any fees vary by store, so ask before you place your order and confirm whether they carry the old mattress out of the bedroom.</p>

        <h3>Donating a clean mattress</h3>
        <p>If the mattress is clean, dry and in good condition, friends, neighbours or local community groups may be glad of it. Many charities have strict hygiene rules for bedding and mattresses, so check directly that a charity accepts used mattresses and whether it collects or requires drop-off.</p>

        <h3>Dubai Municipality bulky waste collection</h3>
        <p>Dubai Municipality describes its bulky waste disposal service as a free public service covering used household furniture, electrical appliances and electronics, except in real estate development zones and free zones, according to its <a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2022 announcement</a> (also noted in <a href="https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2020</a>). Check directly with Dubai Municipality whether your address is covered and whether mattresses can be included in your request — see our guide to <Link href="/blog/dubai-municipality-bulky-waste-collection-guide">Dubai Municipality bulky waste collection</Link> for the official channels.</p>

        <h3>A private collection from inside your home</h3>
        <p>When a mattress is stained, damaged, too heavy to move downstairs, or in a community outside municipal coverage, a private collection is the simplest route. Pickup Junk Dubai collects mattresses, bed frames and other bedroom items from inside your flat or villa — any room and any floor, using the building’s service lift — so you don’t need to carry anything outside. See <Link href="/services/furniture-removal">old furniture removal</Link> for what we collect, or read <Link href="/blog/furniture-you-no-longer-need">what to do with furniture you no longer need</Link> if you’re clearing other pieces too.</p>

        <h2 id="m3">Preparing a mattress for collection</h2>
        <p>A few simple steps make collection straightforward, whether you live in a villa or a tower:</p>
        <ul>
          <li><strong>Strip the bed first:</strong> remove sheets, pillows, toppers and mattress protectors before the crew arrives.</li>
          <li><strong>Measure tight turns:</strong> check tight corridors, doorways and lift dimensions if you have a king or super-king mattress.</li>
          <li><strong>Check with building management:</strong> in apartment buildings, ask whether you need to book the service lift or notify security before large items are carried out.</li>
          <li><strong>Mention the bed frame:</strong> if the base or headboard is going as well, include it when you arrange the pickup so everything goes in one trip.</li>
        </ul>

        <h2 id="m4">What happens to old mattresses</h2>
        <p>Clean mattresses passed on privately or through accepting groups stay in use. For items collected through Dubai Municipality’s bulky waste service, the municipality states in its 2022 announcement that recycling companies screen and recycle most of the collected waste for reuse. Everything Pickup Junk Dubai collects is taken to authorised waste disposal or recycling facilities.</p>
        <p>Whichever route you use, don’t leave a mattress next to communal bins or on the street. Dubai <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" rel="noopener noreferrer" target="_blank">Law No. 18 of 2024 Regulating Waste Management</a> (issued 4 September 2024) prohibits dumping or leaving waste in public places or anywhere not designated for it.</p>

        <h2 id="m5">Common questions</h2>
        <h3>Can I leave a mattress next to the building bin?</h3>
        <p>No. Leaving bulky items beside communal bins or on the pavement counts as improper disposal, and buildings generally prohibit blocking bin rooms and shared corridors. Arrange retailer take-back, donation or a scheduled collection instead.</p>

        <h3>Does Dubai Municipality collect mattresses?</h3>
        <p>Dubai Municipality’s free bulky waste service covers used household furniture, electrical appliances and electronics in eligible areas, excluding real estate development zones and free zones (2022 announcement). Contact Dubai Municipality on 800900 or its digital services portal to confirm current item and address eligibility.</p>

        <h3>Can I donate a used mattress in Dubai?</h3>
        <p>Only if it is clean and accepted by the recipient. Many charities decline used mattresses for hygiene reasons, so confirm before taking one to a drop-off point or booking a charity pickup.</p>

        <h3>Where can I throw away an old mattress in Dubai?</h3>
        <p>You can’t throw a mattress in regular household bins or dump it outdoors. Your options are retailer take-back when buying new, donating a clean mattress, using Dubai Municipality’s bulky waste service if your area is covered, or booking a private pickup.</p>

        <p>Need an old mattress or bed frame taken away? <Link href="/contact">Book a pickup</Link> and tell us the mattress size and which floor you’re on.</p>
      </>
    ),
  },
  {
    slug: 'dubai-municipality-bulky-waste-collection-guide',
    title: 'Dubai Municipality bulky waste collection: how it works',
    seoTitle: 'Dubai Municipality Bulky Waste Guide',
    excerpt: 'What Dubai Municipality’s free bulky waste service covers, who is excluded, how to request a collection, and when a private pickup fits better.',
    topic: 'home',
    image: '01',
    date: '2026-12-07',
    toc: [
      { id: 'b1', label: 'Short answer' },
      { id: 'b2', label: 'What it covers' },
      { id: 'b3', label: 'Who it does not cover' },
      { id: 'b4', label: 'How to request it' },
      { id: 'b5', label: 'When a private collection makes sense' },
      { id: 'b6', label: 'Common questions' },
    ],
    body: (
      <>
        <p>Dubai Municipality offers a free bulky waste disposal service for residents in eligible areas to get rid of used household furniture, electrical appliances and electronics. Requests go through Dubai Municipality’s official digital services hub or its 800900 helpline, and the service excludes real estate development zones and free zones, according to the municipality’s 2022 announcement.</p>
        <p>This guide explains what the municipal service covers, who is excluded, and how to submit a request through official channels.</p>

        <h2 id="b1">Short answer</h2>
        <ul>
          <li><strong>Cost:</strong> Dubai Municipality describes bulky waste disposal as one of its free public services (<a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">DM announcement, 2022</a>).</li>
          <li><strong>Items covered:</strong> used household furniture, electrical appliances and electronics.</li>
          <li><strong>Areas excluded:</strong> real estate development zones and free zones.</li>
          <li><strong>Official channels:</strong> Dubai Municipality’s online services hub or contact centre on 800900 (phone and WhatsApp).</li>
        </ul>

        <h2 id="b2">What it covers</h2>
        <p>According to Dubai Municipality announcements published in <a href="https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2020</a> and <a href="https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" rel="noopener noreferrer" target="_blank">2022</a>, the bulky waste service is designed for large household items that do not belong in ordinary domestic bins — specifically used household furniture, electrical appliances and electronics. The 2022 announcement also notes that recycling companies screen and recycle most of the collected bulky waste for reuse.</p>
        <p>It is a residential bulky-item service, not a general contractor clean-up. The 2022 announcement does not list renovation rubble or garden waste under this service — for those, see our guides on <Link href="/blog/how-to-dispose-of-renovation-waste-dubai">how to dispose of renovation waste in Dubai</Link> and <Link href="/blog/how-to-get-rid-of-garden-waste-dubai">how to get rid of garden waste in Dubai</Link>.</p>

        <h2 id="b3">Who it does not cover</h2>
        <p>Dubai Municipality’s 2022 announcement states that residents across Dubai can apply for the service except those in real estate development zones and free zones. Many master-planned freehold communities and towers are managed separately from standard municipal residential zones.</p>
        <p>Because zone boundaries and service arrangements can change, confirm with Dubai Municipality or your community management whether your building or villa is eligible before putting items out.</p>

        <h2 id="b4">How to request it</h2>
        <p>On Dubai Municipality’s <a href="https://www.dm.gov.ae/contact/service-centers/" rel="noopener noreferrer" target="_blank">official contact and service centres page</a> and services directory (checked 7 December 2026), residents are directed to:</p>
        <ol>
          <li><strong>Apply online through the unified services hub:</strong> sign in and submit a waste service request via <a href="https://hub.dm.gov.ae/link/service" rel="noopener noreferrer" target="_blank">Dubai Municipality’s services portal</a>.</li>
          <li><strong>Contact the 800900 helpline:</strong> call 800900 or message Dubai Municipality’s official WhatsApp helpline listed on its service centres page if you need assistance or want to check whether your address is covered.</li>
          <li><strong>Follow the placement instructions given:</strong> confirm the scheduled collection window and where items should be left so they are not left unattended in undesignated areas.</li>
        </ol>
        <p>Always check the current application steps, required address details and any item limits directly on Dubai Municipality’s portal or via 800900, as digital forms and schedules can change.</p>

        <h2 id="b5">When a private collection makes sense</h2>
        <p>If your home is in a development zone or free zone outside municipal coverage, if you need items carried out from inside an upper-floor flat or villa rather than moved outside yourself, or if you have a mix of furniture, appliances and renovation leftovers to clear together, a private collection is often more practical. Pickup Junk Dubai collects from inside any room and any floor using the building’s service lift and takes everything to authorised waste disposal or recycling facilities — see <Link href="/services/furniture-removal">old furniture removal</Link>, <Link href="/services/appliance-removal">appliance removal</Link> or our full comparison of options in <Link href="/blog/furniture-you-no-longer-need">what to do with furniture you no longer need</Link> (or <Link href="/blog/how-to-dispose-of-a-mattress-in-dubai">how to dispose of a mattress in Dubai</Link> for beds and mattresses).</p>

        <h2 id="b6">Common questions</h2>
        <h3>Is Dubai Municipality bulky waste collection free?</h3>
        <p>Yes. Dubai Municipality describes bulky waste disposal as one of its free services for eligible residential areas in its 2022 announcement.</p>

        <h3>What is the Dubai Municipality bulky waste collection number?</h3>
        <p>Dubai Municipality’s official contact centre helpline is 800900, available by phone and through the WhatsApp link on its service centres page, alongside its online services portal.</p>

        <h3>What items does Dubai Municipality collect?</h3>
        <p>Dubai Municipality’s 2022 announcement lists used household furniture, electrical appliances and electronics. Check with 800900 if you are unsure about a specific item such as a mattress or mixed clutter.</p>

        <h3>Is my community covered?</h3>
        <p>The service covers Dubai residents outside real estate development zones and free zones, per Dubai Municipality’s 2022 announcement. Confirm eligibility for your exact address via 800900 or your community management before booking.</p>

        <p>Outside municipal coverage or prefer a pickup from inside your home? <Link href="/contact">Arrange collection</Link> with Pickup Junk Dubai and tell us what needs to go.</p>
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
