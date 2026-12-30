import images from './images.json';
import { site } from './site';

export type ImageKey = keyof typeof images;
export type Img = { src: string; width: number; height: number; alt: string };
export const img = (key: ImageKey): Img => images[key];

/** An FAQ with a null answer is hidden (page and structured data) until you confirm it. */
export type Faq = { q: string; a: string | null };

/* ------------------------------------------------------------------ Services
 * PROPOSED: the list of services and the example items are suggestions.
 * Confirm or edit them before launch. */
/** A short link to a related page, rendered as: before + <a>anchor</a> + after. */
export type RelatedLink = { before: string; href: string; anchor: string; after: string };

/*
 * SEO: each service has one distinct search intent (see the keyword map), so pages
 * don't compete with each other or with the home page ("junk removal Dubai").
 *  - `name`        card, breadcrumb and link text
 *  - `headline`    the H1
 *  - `seoTitle`    the <title> (brand suffix added automatically)
 *  - `description` meta description, built only from the service's own item list
 *  - `focus`       the page's main topic, used in its section headings
 */
export type Service = {
  slug: string;
  name: string;
  short: string;
  typical: string;
  image: ImageKey;
  headline: string;
  seoTitle: string;
  description: string;
  focus: string;
  itemsHeading: string;
  lede: string;
  items: string[];
  faq: Faq[];
  /** Links to closely related pages, so overlapping topics point to each other. */
  related?: RelatedLink[];
  /** A short sub-section (H3) for a topic people search for specifically. Confirmed facts only. */
  spotlight?: { heading: string; text: string };
};

/**
 * Facts confirmed by the business owner (29 Nov 2026). FAQ answers and page copy reuse
 * these exact statements, so nothing goes beyond what was confirmed.
 * Not confirmed yet (keep hidden): pricing, timing, whether the customer must be present.
 * Renovation debris and green waste: confirmed by the owner on 4 Dec 2026 (chat answers).
 * Hazardous items (paint and chemicals, loose batteries, asbestos), handled separately: confirmed by the owner on 22 Dec 2026 (chat answers).
 * Not confirmed: soil, tree trimming, bags for debris, gas cylinders, permits or licences (C&D or hazardous waste transport).
 */
export const confirmed = {
  insideCollection:
    'Yes. We carry items out from wherever they are — any room and any floor, including high-rise apartments, using the building’s service lift.',
  highRise: 'Yes. We collect from any floor, using the building’s service lift.',
  noNeedToBringOut: 'No. We collect from inside your home or office, from any room and any floor.',
  disposal: 'We take everything we collect to authorised waste disposal or recycling facilities.',
  electronics:
    'Yes. We collect electronics from homes and offices, including TVs, computers, monitors and printers, and take them to authorised waste disposal or recycling facilities.',
  renovationDebris:
    'Yes. We collect renovation debris, including rubble, tiles, plaster, concrete pieces, broken fixtures, and old kitchens and bathrooms.',
  greenWaste: 'Yes. We collect garden green waste, including cuttings, branches, palm fronds and grass.',
  hazardousItems:
    'Yes. We collect paint and chemicals, loose batteries and asbestos. We handle them separately from general junk, transport them separately and take them to authorised facilities for that type of waste.',
};

const serviceFaq = (thing: string): Faq[] => [
  {
    q: `What ${thing} do you collect?`,
    a: `We collect all kinds of junk in Dubai, including ${thing}. If you’re not sure about a particular item, ask us.`,
  },
  { q: 'Do you collect from inside my flat, villa or office?', a: confirmed.insideCollection },
  { q: 'How much does a collection cost?', a: null },
  { q: 'What happens to the items after collection?', a: confirmed.disposal },
];

export const services: Service[] = [
  {
    slug: 'furniture-removal',
    name: 'Old furniture removal',
    short: 'Sofas, beds, wardrobes, tables and anything else you no longer want.',
    typical: 'sofas, beds, wardrobes, tables, shelving',
    image: '10',
    headline: 'Old furniture removal and disposal in Dubai',
    seoTitle: 'Old Furniture Removal & Disposal Dubai',
    description: 'Get rid of old sofas, beds, mattresses, wardrobes and tables in Dubai. Tell us what furniture needs to go and we’ll arrange the collection.',
    focus: 'Furniture disposal',
    itemsHeading: 'Furniture we collect',
    lede: 'An old sofa, a broken wardrobe, a bed you’ve replaced? Tell us what furniture needs to go and we’ll arrange the collection with you.',
    items: ['Sofas and armchairs', 'Beds and bed frames', 'Wardrobes', 'Dining tables and chairs', 'Desks', 'Shelving and bookcases', 'Mattresses', 'Outdoor furniture'],
    faq: [
      ...serviceFaq('furniture').slice(0, 1),
      { q: 'Can you take furniture apart if it won’t fit through the door?', a: null },
      ...serviceFaq('furniture').slice(1),
    ],
    spotlight: {
      heading: 'Sofas, beds and mattresses',
      text: 'We collect sofas and armchairs, beds and bed frames, and mattresses from any room and any floor. Tell us the sizes and how many, and we’ll arrange the collection.',
    },
    related: [
      { before: 'Clearing out a whole home when you move? See ', href: '/services/moving-clear-outs', anchor: 'moving-out clearance', after: '.' },
      { before: 'Weighing up your options? Read ', href: '/blog/furniture-you-no-longer-need', anchor: 'how to dispose of old furniture in Dubai', after: '.' },
      { before: 'Getting rid of a bed or mattress? See ', href: '/blog/how-to-dispose-of-a-mattress-in-dubai', anchor: 'how to dispose of a mattress in Dubai', after: '.' },
      { before: 'Checking the public service first? Read ', href: '/blog/dubai-municipality-bulky-waste-collection-guide', anchor: 'how Dubai Municipality bulky waste collection works', after: '.' },
      { before: 'Not sure which items count? See ', href: '/blog/what-is-bulky-waste', anchor: 'what counts as bulky waste (and what doesn’t)', after: '.' },
      { before: 'Clearing up after heavy rain or a leak? Read our guide to ', href: '/blog/flood-damaged-furniture-disposal-dubai', anchor: 'flood-damaged furniture disposal in Dubai', after: '.' },
      { before: 'Managing a short-term let? See ', href: '/blog/replacing-furniture-in-a-holiday-home-dubai', anchor: 'replacing furniture in a Dubai holiday home between guests', after: '.' },
    ],
  },
  {
    slug: 'appliance-removal',
    name: 'Appliance removal',
    short: 'Old fridges, washing machines, cookers and other household appliances.',
    typical: 'fridges, washing machines, cookers, microwaves',
    image: '11',
    headline: 'Appliance removal and disposal in Dubai',
    seoTitle: 'Appliance Removal & Disposal in Dubai',
    description: 'Old fridges, freezers, washing machines, dryers, cookers and dishwashers collected in Dubai. Tell us what needs to go and we’ll arrange it.',
    focus: 'Appliance removal',
    itemsHeading: 'Appliances we collect',
    lede: 'Replaced your fridge or washing machine? Tell us what appliances need to go and we’ll arrange the collection with you.',
    items: ['Fridges and freezers', 'Washing machines', 'Dryers', 'Cookers and ovens', 'Dishwashers', 'Microwaves', 'Water dispensers', 'Small kitchen appliances', 'TVs and electronics'],
    faq: [...serviceFaq('appliances'), { q: 'Do you collect TVs and other electronics?', a: confirmed.electronics }],
    spotlight: {
      heading: 'TVs and electronics',
      text: 'Along with large appliances, we collect TVs and other electronics from homes, and take everything to authorised waste disposal or recycling facilities.',
    },
    related: [
      { before: 'Small kitchen appliances and everyday clutter: see ', href: '/services/household-junk', anchor: 'household junk removal', after: '.' },
      { before: 'Clearing old TVs, computers or phones? Read ', href: '/blog/how-to-dispose-of-electronic-waste-dubai', anchor: 'how to dispose of electronic waste in Dubai', after: '.' },
      { before: 'Getting rid of loose or used batteries? Read ', href: '/blog/where-to-dispose-batteries-dubai', anchor: 'where to dispose of batteries in Dubai', after: '.' },
    ],
  },
  {
    slug: 'household-junk',
    name: 'Household junk removal',
    short: 'Boxes, toys, lamps and the everyday clutter that builds up at home.',
    typical: 'boxes, toys, lamps, bags of clutter',
    image: '12',
    headline: 'Household junk removal in Dubai',
    seoTitle: 'Household Junk Removal in Dubai',
    description: 'Boxes, toys, lamps, rugs, kitchenware and storeroom clutter collected from homes in Dubai. Tell us what needs to go.',
    focus: 'Household junk removal',
    itemsHeading: 'Household junk we collect',
    lede: 'Boxes in the storeroom, toys nobody plays with, a lamp that stopped working — tell us what needs to go and we’ll arrange the collection with you.',
    items: ['Boxes of clutter', 'Toys', 'Lamps', 'Kitchenware', 'Rugs', 'Suitcases', 'Small furniture', 'Storeroom leftovers'],
    faq: serviceFaq('household items'),
    related: [
      { before: 'Fridges, washing machines and other large appliances: see ', href: '/services/appliance-removal', anchor: 'appliance removal', after: '.' },
      { before: 'Not sure what to keep? Our ', href: '/blog/moving-out-room-by-room-guide', anchor: 'room-by-room decluttering guide', after: ' works for any clear-out, not only a move.' },
      { before: 'Renovating soon? Read ', href: '/blog/clear-the-space-before-a-renovation', anchor: 'how to clear a room before a renovation', after: '.' },
      { before: 'Reclaiming space in a villa? Follow our guide to ', href: '/blog/garage-clear-out-dubai-villa', anchor: 'clearing out a villa garage in Dubai', after: '.' },
      { before: 'Tackling a packed cupboard or utility room? See our ', href: '/blog/time-to-clear-your-storeroom', anchor: 'storeroom declutter checklist', after: '.' },
      { before: 'Preparing a property for photos or viewings? Read how to ', href: '/blog/declutter-before-selling-or-renting-dubai', anchor: 'declutter before selling or renting out your Dubai home', after: '.' },
    ],
  },
  {
    slug: 'office-clear-outs',
    name: 'Office clearance',
    short: 'Desks, chairs, filing cabinets and other office items.',
    typical: 'desks, chairs, filing cabinets, shelving',
    image: '13',
    headline: 'Office clearance in Dubai',
    seoTitle: 'Office Clearance in Dubai',
    description: 'Office clearance in Dubai: desks, chairs, filing cabinets, partitions, computers and printers collected. Tell us what needs to go.',
    focus: 'Office clearance',
    itemsHeading: 'Office items we collect',
    lede: 'Moving office, downsizing or replacing furniture? Tell us what needs to go and we’ll arrange the collection with you.',
    items: ['Desks', 'Office chairs', 'Filing cabinets', 'Shelving', 'Meeting tables', 'Partitions', 'Computers and monitors', 'Printers'],
    faq: [...serviceFaq('office items'), { q: 'Do you collect office electronics?', a: confirmed.electronics }],
    spotlight: {
      heading: 'Computers, printers and other electronics',
      text: 'Office electronics can go in the same collection as your furniture, and we take them to authorised waste disposal or recycling facilities. Remove or wipe any data storage before the collection.',
    },
    related: [
      { before: 'Getting rid of computers and printers? Read our guide to ', href: '/blog/how-to-dispose-of-electronic-waste-dubai', anchor: 'disposing of electronic waste in Dubai', after: '.' },
      { before: 'Keeping the office running during the clear-out? See our ', href: '/blog/office-clear-out-without-stopping-work', anchor: 'office clearance checklist', after: '.' },
      { before: 'Deciding between a regular bin contract and a one-off clear-out? Read ', href: '/blog/waste-collection-company-or-junk-removal-dubai', anchor: 'waste collection company or junk removal service', after: '.' },
      { before: 'Emptying a storage unit or commercial unit? Read ', href: '/blog/how-to-clear-a-warehouse-dubai', anchor: 'clearing a warehouse or storage unit in Dubai', after: '.' },
      { before: 'Wiping and clearing company machines? Read ', href: '/blog/dispose-old-laptops-and-computers-securely-dubai', anchor: 'how to dispose of old laptops and computers securely', after: '.' },
      { before: 'Handing back retail premises? Follow our ', href: '/blog/closing-a-shop-clearing-fixtures-dubai', anchor: 'shop closure clearance guide for Dubai', after: '.' },
    ],
  },
  {
    slug: 'moving-clear-outs',
    name: 'Moving-out clearance',
    short: 'The things that aren’t coming with you when you move.',
    typical: 'anything left behind after packing',
    image: '14',
    headline: 'Moving-out house clearance in Dubai',
    seoTitle: 'Moving-Out House Clearance in Dubai',
    description: 'Moving out in Dubai? We collect the furniture, appliances, boxes and mattresses that aren’t coming with you. Tell us what’s staying behind.',
    focus: 'Moving-out clearance',
    itemsHeading: 'What we clear when you move out',
    lede: 'Moving out and not taking everything with you? Tell us what’s staying behind and we’ll arrange the collection with you.',
    items: ['Furniture that won’t fit', 'Old appliances', 'Packing boxes', 'Things you never unpacked', 'Mattresses', 'Storeroom leftovers'],
    faq: serviceFaq('items from a move'),
    spotlight: {
      heading: 'Before you hand back the keys',
      text: 'Clearing a flat or villa at the end of a tenancy? Tell us your moving date and what’s staying behind. We collect from any room and any floor, and arrange the collection with you.',
    },
    related: [
      { before: 'Only getting rid of a few pieces? See ', href: '/services/furniture-removal', anchor: 'old furniture removal', after: '.' },
      { before: 'Planning what to keep? Read our ', href: '/blog/moving-out-room-by-room-guide', anchor: 'room-by-room guide to what to keep', after: '.' },
      { before: 'Ending a tenancy? See ', href: '/blog/clearing-out-before-handing-back-keys', anchor: 'clearing out a flat before you hand back the keys', after: '.' },
      { before: 'Selling furniture before you leave? Follow our ', href: '/blog/moving-out-sale-dubai-sell-donate-clear', anchor: 'moving-out sale timeline', after: '.' },
      { before: 'Booked movers already? See ', href: '/blog/movers-or-junk-removal-who-takes-leftovers-dubai', anchor: 'who takes the leftovers: movers or junk removal', after: '.' },
      { before: 'Turning around a rental property? Read our ', href: '/blog/clearing-a-rental-between-tenants-dubai', anchor: 'landlord’s guide to clearing a rental between tenants', after: '.' },
    ],
  },
  {
    slug: 'renovation-waste-removal',
    name: 'Renovation waste removal',
    short: 'Rubble, tiles, plaster, broken fixtures and old kitchens and bathrooms.',
    typical: 'rubble, tiles, plaster, old fixtures',
    image: '09',
    headline: 'Renovation waste removal in Dubai',
    seoTitle: 'Renovation Waste Removal in Dubai',
    description: 'Renovation waste removal in Dubai: rubble, tiles, plaster, concrete pieces, broken fixtures and old kitchens and bathrooms collected. Tell us what needs to go.',
    focus: 'Renovation waste removal',
    itemsHeading: 'Renovation waste we collect',
    lede: 'Finished a kitchen, bathroom or flooring job? Tell us what’s left behind and where it is, and we’ll arrange the collection with you.',
    items: ['Rubble', 'Broken tiles', 'Plaster', 'Concrete pieces', 'Broken fixtures', 'Old kitchen units', 'Old bathroom fittings'],
    faq: [
      { q: 'What renovation waste do you collect?', a: confirmed.renovationDebris },
      { q: 'Do you collect from inside my flat, villa or office?', a: confirmed.insideCollection },
      { q: 'Do you supply bags for the debris?', a: null },
      { q: 'How much does a collection cost?', a: null },
      { q: 'What happens to the debris after collection?', a: confirmed.disposal },
    ],
    spotlight: {
      heading: 'Old kitchens and bathrooms',
      text: 'Replacing a kitchen or bathroom? We collect the old units, fittings and broken fixtures along with the rubble and tiles, from any room and any floor.',
    },
    related: [
      { before: 'Clearing furniture and boxes before the work starts? See ', href: '/services/household-junk', anchor: 'household junk removal', after: '.' },
      { before: 'Replacing the fridge or cooker too? See ', href: '/services/appliance-removal', anchor: 'appliance removal', after: '.' },
      { before: 'Not sure who should remove the debris? Read ', href: '/blog/how-to-dispose-of-renovation-waste-dubai', anchor: 'how to dispose of renovation waste in Dubai', after: '.' },
      { before: 'Replacing a kitchen? Read ', href: '/blog/old-kitchen-removal-what-to-do-dubai', anchor: 'what to do with your old kitchen', after: '.' },
      { before: 'Hiring a contractor? Check ', href: '/blog/does-your-renovation-contractor-remove-debris', anchor: 'whether your contractor removes the debris', after: '.' },
      { before: 'Refitting a bathroom? Read ', href: '/blog/bathroom-renovation-waste-dubai', anchor: 'bathroom renovation waste', after: '.' },
      { before: 'Renovating a flat? Check the ', href: '/blog/apartment-renovation-rules-dubai-waste', anchor: 'apartment renovation rules for waste', after: '.' },
      { before: 'Wrapping up a home refit? Follow our ', href: '/blog/post-renovation-checklist-dubai', anchor: 'post-renovation checklist for Dubai homes', after: '.' },
    ],
  },
  {
    slug: 'balcony-and-garden-junk',
    name: 'Balcony and garden junk',
    short: 'Old outdoor chairs, plant pots and other balcony or garden items.',
    typical: 'outdoor furniture, plant pots, parasols',
    image: '15',
    headline: 'Balcony and garden junk removal in Dubai',
    seoTitle: 'Balcony & Garden Junk Removal in Dubai',
    description: 'Old outdoor chairs and tables, plant pots, parasols, barbecues and garden tools collected in Dubai. Tell us what needs to go.',
    focus: 'Balcony and garden junk removal',
    itemsHeading: 'Balcony and garden items we collect',
    lede: 'Faded outdoor chairs, empty pots, a broken parasol? Tell us what needs to go and we’ll arrange the collection with you.',
    items: ['Outdoor chairs and tables', 'Plant pots', 'Parasols', 'Old barbecues', 'Garden tools', 'Balcony storage'],
    faq: serviceFaq('balcony and garden items'),
    related: [
      { before: 'Cuttings, branches, palm fronds or grass? See ', href: '/services/garden-waste-removal', anchor: 'garden waste removal', after: '.' },
      { before: 'Clearing outdoor gear and clutter from a villa? Read ', href: '/blog/garage-clear-out-dubai-villa', anchor: 'clearing out a villa garage in Dubai', after: '.' },
    ],
  },
  {
    slug: 'garden-waste-removal',
    name: 'Garden waste removal',
    short: 'Garden cuttings, branches, palm fronds and grass.',
    typical: 'cuttings, branches, palm fronds, grass',
    image: '02', // TODO: replace with a real photo of garden green waste
    headline: 'Garden waste removal in Dubai',
    seoTitle: 'Garden Waste Removal in Dubai',
    description: 'Garden waste removal in Dubai: cuttings, branches, palm fronds and grass collected from villas and homes. Tell us what needs to go and we’ll arrange it.',
    focus: 'Garden waste removal',
    itemsHeading: 'Garden waste we collect',
    lede: 'Cut back the hedges, trimmed a palm or cleared an overgrown corner? Tell us what green waste needs to go and where it is, and we’ll arrange the collection with you.',
    items: ['Garden cuttings', 'Branches', 'Palm fronds', 'Grass'],
    faq: [
      { q: 'What garden waste do you collect?', a: confirmed.greenWaste },
      { q: 'Do you collect soil or sand?', a: null },
      { q: 'Do you also trim trees or cut grass?', a: null },
      { q: 'How much does a collection cost?', a: null },
      { q: 'What happens to the garden waste after collection?', a: confirmed.disposal },
    ],
    spotlight: {
      heading: 'Palm fronds and branches',
      text: 'Palm fronds and cut branches are bulky and awkward to get rid of. Tell us roughly how much there is and where it is — garden, driveway or roof — and we’ll arrange the collection.',
    },
    related: [
      { before: 'Old outdoor chairs, plant pots or a broken parasol? See ', href: '/services/balcony-and-garden-junk', anchor: 'balcony and garden junk removal', after: '.' },
      { before: 'Bin, compost or collection? Read ', href: '/blog/how-to-get-rid-of-garden-waste-dubai', anchor: 'how to get rid of garden waste in Dubai', after: '.' },
      { before: 'Not sure what counts? See ', href: '/blog/what-is-green-waste', anchor: 'what is green waste', after: '.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ Areas
 * PROPOSED: confirm which areas you want listed before launch.
 *
 * `kinds` (the main property types) and `nearby` use general, public Dubai
 * geography — please confirm them. They choose which services, booking
 * checklist and FAQs an area page shows, so pages differ where it's useful.
 *
 * `indexable`: only areas with their own written content (`intro`) are shown
 * to search engines and listed in the sitemap. Every other area page still
 * works for visitors but is `noindex` until it has unique content.
 * Never add local facts you haven't confirmed (building rules, parking,
 * customer stories): leave them out instead.
 */
export type PropertyKind = 'apartments' | 'villas' | 'offices';

export type Area = {
  slug: string;
  name: string;
  /** Main property types, most common first. */
  kinds: PropertyKind[];
  /** Neighbouring listed areas. */
  nearby: string[];
  /** One or two factual sentences about the area. Required for `indexable`. */
  intro?: string;
  /** Area-specific detail for indexable pages: public geography only (no building rules, no customer stories). */
  local?: { text: string; tip: [string, string] };
  indexable?: boolean;
};

type AreaInput = Omit<Area, 'slug'>;

const areaData: AreaInput[] = [
  { name: 'Al Barsha', kinds: ['apartments', 'villas', 'offices'], nearby: ['Al Quoz', 'Dubai Hills Estate', 'The Greens', 'Jumeirah Village Circle', 'Jumeirah'], indexable: true,
    intro: 'Al Barsha, around Mall of the Emirates, has a mix of apartment buildings, villas and offices.',
    local: { text: 'Al Barsha is divided into Al Barsha 1, 2 and 3, with Al Barsha South beyond them. Apartment buildings, villas and offices are spread across all of them, so one collection can look very different from the next.', tip: ['Which part of Al Barsha', '— e.g. Al Barsha 1 — and the building or villa number'] }, },
  { name: 'Al Furjan', kinds: ['villas', 'apartments'], nearby: ['Discovery Gardens', 'Jumeirah Lake Towers'] },
  { name: 'Al Nahda', kinds: ['apartments'], nearby: ['Al Qusais', 'Mirdif', 'Deira'] },
  { name: 'Al Quoz', kinds: ['offices', 'apartments'], nearby: ['Al Barsha', 'Business Bay', 'Dubai Hills Estate', 'Jumeirah'] },
  { name: 'Al Qusais', kinds: ['apartments'], nearby: ['Al Nahda', 'Deira', 'Mirdif'] },
  { name: 'Arabian Ranches', kinds: ['villas'], nearby: ['Motor City', 'Sports City', 'Dubai Hills Estate'] },
  { name: 'Bur Dubai', kinds: ['apartments', 'offices'], nearby: ['Karama', 'Deira', 'Jumeirah'] },
  { name: 'Business Bay', kinds: ['apartments', 'offices'], nearby: ['Downtown Dubai', 'Al Quoz', 'Jumeirah'], indexable: true,
    intro: 'Business Bay is a district of office and apartment towers along the Dubai Water Canal.',
    local: { text: 'Most of Business Bay is high-rise: residential towers, office towers and buildings that mix both, many of them along the Dubai Water Canal. Office clear-outs and apartment move-outs are both common reasons to clear space here.', tip: ['Home or office', '— and the tower name and floor'] }, },
  { name: 'Deira', kinds: ['apartments', 'offices'], nearby: ['Bur Dubai', 'Karama', 'Al Qusais', 'Al Nahda'], indexable: false, // hidden from Google: too similar to Business Bay; set true once it has its own local detail
    intro: 'Deira is one of Dubai’s oldest districts, with dense apartment buildings, shops and offices around Dubai Creek.' },
  { name: 'Discovery Gardens', kinds: ['apartments'], nearby: ['Al Furjan', 'Jumeirah Lake Towers'] },
  { name: 'Downtown Dubai', kinds: ['apartments', 'offices'], nearby: ['Business Bay', 'Jumeirah', 'Al Quoz'], indexable: false, // hidden from Google: too similar to Business Bay; set true once it has its own local detail
    intro: 'Downtown Dubai is a district of high-rise apartments and offices around Burj Khalifa and Dubai Mall.' },
  { name: 'Dubai Hills Estate', kinds: ['villas', 'apartments'], nearby: ['Al Barsha', 'Al Quoz', 'Arabian Ranches'] },
  { name: 'Dubai Marina', kinds: ['apartments'], nearby: ['Jumeirah Beach Residence', 'Jumeirah Lake Towers', 'Palm Jumeirah', 'The Greens'], indexable: true,
    intro: 'Dubai Marina is a waterfront district made up mostly of high-rise apartment towers.',
    local: { text: 'Dubai Marina is built around a long man-made marina lined mostly with residential towers, so almost every collection here starts on an upper floor.', tip: ['How much there is', 'roughly, so we know what to expect for the lift'] }, },
  { name: 'Dubai Silicon Oasis', kinds: ['apartments', 'villas', 'offices'], nearby: ['International City', 'Mirdif'] },
  { name: 'International City', kinds: ['apartments'], nearby: ['Dubai Silicon Oasis', 'Mirdif'] },
  { name: 'Jumeirah', kinds: ['villas'], nearby: ['Downtown Dubai', 'Business Bay', 'Bur Dubai', 'Al Barsha'] },
  { name: 'Jumeirah Beach Residence', kinds: ['apartments'], nearby: ['Dubai Marina', 'Jumeirah Lake Towers', 'Palm Jumeirah'] },
  { name: 'Jumeirah Lake Towers', kinds: ['apartments', 'offices'], nearby: ['Dubai Marina', 'Jumeirah Beach Residence', 'The Greens', 'Discovery Gardens'], indexable: true,
    intro: 'Jumeirah Lake Towers (JLT) is a cluster of residential and office towers set around man-made lakes.',
    local: { text: 'JLT’s towers are grouped into lettered clusters set around man-made lakes, with apartments and offices often in the same cluster.', tip: ['Your cluster letter', '— e.g. Cluster D — and the tower name'] }, },
  { name: 'Jumeirah Village Circle', kinds: ['apartments', 'villas'], nearby: ['Sports City', 'Motor City', 'Al Barsha'], indexable: true,
    intro: 'Jumeirah Village Circle (JVC) has a mix of apartment buildings, villas and townhouses.',
    local: { text: 'JVC is laid out in numbered districts, with apartment buildings, villas and townhouses side by side, so it helps to know which kind of home we’re collecting from.', tip: ['Your district number', 'and the building, villa or townhouse'] }, },
  { name: 'Karama', kinds: ['apartments'], nearby: ['Bur Dubai', 'Deira'] },
  { name: 'Mirdif', kinds: ['villas', 'apartments'], nearby: ['Al Qusais', 'Al Nahda', 'International City', 'Dubai Silicon Oasis'], indexable: true,
    intro: 'Mirdif is a mainly residential area of villas and townhouses, with some apartment buildings.',
    local: { text: 'Mirdif is mainly villas and townhouses on residential streets, with some apartment buildings. In a villa, things to clear are often in the garage, on the roof or in the garden as well as inside.', tip: ['Street and villa number', 'and whether items are inside, in the garage or garden'] }, },
  { name: 'Motor City', kinds: ['apartments', 'villas'], nearby: ['Sports City', 'Arabian Ranches', 'Jumeirah Village Circle'] },
  { name: 'Palm Jumeirah', kinds: ['apartments', 'villas'], nearby: ['Dubai Marina', 'Jumeirah Beach Residence'] },
  { name: 'Sports City', kinds: ['apartments'], nearby: ['Motor City', 'Jumeirah Village Circle', 'Arabian Ranches'] },
  { name: 'The Greens', kinds: ['apartments'], nearby: ['Jumeirah Lake Towers', 'Dubai Marina', 'Al Barsha'] },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const areas: Area[] = areaData.map((a) => ({
  ...a,
  slug: slugify(a.name),
  // An area is only indexable once it has its own written content.
  indexable: Boolean(a.indexable && a.intro),
}));
export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const areaHref = (name: string) => `/areas/${slugify(name)}`;

/** Areas with their own content: shown to search engines and featured on the home page. */
export const priorityAreas = areas.filter((a) => a.indexable);

/* Services most relevant to each property type, best first. */
const KIND_SERVICES: Record<PropertyKind, string[]> = {
  apartments: ['furniture-removal', 'moving-clear-outs', 'appliance-removal', 'household-junk', 'renovation-waste-removal'],
  villas: ['furniture-removal', 'garden-waste-removal', 'balcony-and-garden-junk', 'household-junk', 'appliance-removal', 'renovation-waste-removal'],
  offices: ['office-clear-outs', 'furniture-removal', 'moving-clear-outs'],
};

/** Up to `limit` services that fit an area, taking turns across its property types. */
export function servicesForArea(a: Area, limit = 3): Service[] {
  const picked: string[] = [];
  const lists = a.kinds.map((k) => KIND_SERVICES[k]);
  for (let i = 0; picked.length < limit && lists.some((l) => i < l.length); i++) {
    for (const l of lists) {
      const slug = l[i];
      if (slug && !picked.includes(slug) && picked.length < limit) picked.push(slug);
    }
  }
  return picked.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is Service => Boolean(s));
}

/** Priority areas where a service is relevant (used to link service pages to area pages). */
export function areasForService(slug: string): Area[] {
  return priorityAreas.filter((a) => a.kinds.some((k) => KIND_SERVICES[k].includes(slug)));
}

/** What to mention when booking, by the area's main property type. Prompts only, no claims about buildings. */
export const bookingChecklist: Record<PropertyKind, [string, string][]> = {
  apartments: [
    ['Your building', '— the tower or building name'],
    ['Floor and unit', 'where the items are now'],
    ['Lift access', 'whether there’s a service lift'],
    ['Loading area', 'parking or loading near the entrance'],
    ['What needs collecting', 'a short list, or roughly how much'],
  ],
  villas: [
    ['Your villa', '— the community, street and number'],
    ['Where the items are', 'inside, garage, garden or roof'],
    ['Access', 'gate, driveway or parking near the door'],
    ['Anything very large or heavy', 'so we know what to expect'],
    ['What needs collecting', 'a short list, or roughly how much'],
  ],
  offices: [
    ['Your building and office', '— the tower and office number'],
    ['Floor', 'and whether there’s a service or goods lift'],
    ['Timing', 'when the office can be accessed'],
    ['Loading area', 'parking or loading near the entrance'],
    ['What needs collecting', 'desks, chairs, cabinets — roughly how much'],
  ],
};

/* ------------------------------------------------------------------ FAQs */

/** How to book. Built from the phone number in lib/site.ts; null (hidden) while no number is set. */
const bookingAnswer = site.phone
  ? `Call or WhatsApp us on ${site.phone} and tell us what needs collecting and where you are in Dubai. We’ll arrange the collection with you.`
  : null;

export const homeFaq: Faq[] = [
  { q: 'What kinds of junk do you collect?', a: 'All kinds of junk: old furniture, appliances and electronics, household clutter, office furniture and equipment, the things left behind when you move out, renovation debris, garden green waste, and balcony and garden junk. If you’re not sure about a particular item, contact us and ask.' },
  { q: 'Which areas do you cover?', a: 'We collect across Dubai, from apartments, villas and offices.' },
  { q: 'How do I book a junk collection?', a: bookingAnswer },
  { q: 'How much does a collection cost?', a: null },
  { q: 'How soon can you collect?', a: null },
  { q: 'Do I need to be there during the collection?', a: null },
  { q: 'Do I need to bring items outside first?', a: confirmed.noNeedToBringOut },
  { q: 'What happens to my junk after collection?', a: confirmed.disposal },
  { q: 'Do you collect renovation debris?', a: confirmed.renovationDebris },
  { q: 'Do you collect garden waste?', a: confirmed.greenWaste },
];

export const contactFaq: Faq[] = [
  { q: 'What kinds of junk do you collect?', a: 'All kinds of junk, from old furniture and appliances to household clutter and office clear-outs. If you’re not sure about a particular item, ask us.' },
  { q: 'Which areas do you cover?', a: 'We collect across Dubai, from apartments, villas and offices.' },
  { q: 'Can I book by phone or WhatsApp?', a: site.phone ? `Yes. Call or WhatsApp us on ${site.phone}.` : null },
  { q: 'How quickly will you reply?', a: null },
  { q: 'Can I send photos of the items?', a: null },
];

/**
 * Area FAQs. Answers only restate what the site already says (we collect all kinds
 * of junk across Dubai, from homes and offices, and the published service item lists).
 * Questions that need confirmed business answers stay null and are hidden until answered.
 */
export function areaFaq(a: Area): Faq[] {
  const faq: Faq[] = [
    {
      q: `Do you collect in ${a.name}?`,
      a: `Yes. We collect all kinds of junk across Dubai, including ${a.name}. Tell us where you are and what needs to go, and we’ll arrange the collection with you.`,
    },
  ];
  if (a.kinds.includes('apartments')) {
    faq.push({
      q: `What should I tell you about my building in ${a.name}?`,
      a: 'The building name, the floor and unit, whether there’s a service lift, and where a vehicle can load near the entrance. These details make the collection quicker to arrange.',
    });
    faq.push({ q: 'Can you collect from a high-rise apartment?', a: confirmed.highRise });
    faq.push({ q: 'Do I need to book my building’s service lift?', a: null });
  }
  if (a.kinds.includes('villas')) {
    faq.push({
      q: `Do you collect garden and outdoor items from villas in ${a.name}?`,
      a: 'Yes. We collect garden green waste such as cuttings, branches, palm fronds and grass, and outdoor items such as chairs and tables, plant pots, parasols, old barbecues and garden tools.',
    });
  }
  if (a.kinds.includes('offices')) {
    faq.push({
      q: `Do you collect from offices in ${a.name}?`,
      a: 'Yes. We collect from homes and offices, including desks, office chairs, filing cabinets, shelving, meeting tables and old computers and printers.',
    });
  }
  faq.push({ q: 'How much does a collection cost?', a: null });
  return faq;
}
