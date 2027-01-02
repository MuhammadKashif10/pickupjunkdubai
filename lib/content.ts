import { eastAreas } from './areas/east';
import { regions, type AreaInput, type RegionKey } from './areas/types';
import { westAreas } from './areas/west';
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
 * The long-form page copy (overview, limits, steps, use cases, FAQs) is in lib/service-details.ts.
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
 * Lifted flooring (old carpet, laminate, parquet, vinyl), wardrobe dismantling, and supplying renovation debris bags: confirmed by the owner on 1 Jan 2027 (chat answers).
 * Not confirmed: soil, tree trimming, gas cylinders, tyres, gym equipment, AC units, water heaters, glass, artificial grass, hardscape, infested furniture, permits or licences (C&D or hazardous waste transport).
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
    'Yes. We collect renovation debris, including rubble, tiles, plaster, concrete pieces, broken fixtures, old kitchens and bathrooms, and lifted old carpet, laminate, parquet and vinyl flooring.',
  flooring:
    'Yes. We collect lifted old carpet, laminate, parquet and vinyl flooring from any room and any floor, and take it to authorised waste disposal or recycling facilities.',
  wardrobeDismantling:
    'Yes. We offer wardrobe dismantling as well as collection from inside your home.',
  debrisBags: 'Yes. We supply bags for renovation debris.',
  greenWaste: 'Yes. We collect garden green waste, including cuttings, branches, palm fronds and grass.',
  hazardousItems:
    'Yes. We collect paint and chemicals, loose batteries and asbestos. We handle them separately from general junk, transport them separately and take them to authorised facilities for that type of waste.',
};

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
    related: [
      { before: 'Fridges, washing machines and other large appliances: see ', href: '/services/appliance-removal', anchor: 'appliance removal', after: '.' },
      { before: 'Not sure what to keep? Our ', href: '/blog/moving-out-room-by-room-guide', anchor: 'room-by-room decluttering guide', after: ' works for any clear-out, not only a move.' },
      { before: 'Renovating soon? Read ', href: '/blog/clear-the-space-before-a-renovation', anchor: 'how to clear a room before a renovation', after: '.' },
      { before: 'Reclaiming space in a villa? Follow our guide to ', href: '/blog/garage-clear-out-dubai-villa', anchor: 'clearing out a villa garage in Dubai', after: '.' },
      { before: 'Tackling a packed cupboard or utility room? See our ', href: '/blog/time-to-clear-your-storeroom', anchor: 'storeroom declutter checklist', after: '.' },
      { before: 'Preparing a property for photos or viewings? Read how to ', href: '/blog/declutter-before-selling-or-renting-dubai', anchor: 'declutter before selling or renting out your Dubai home', after: '.' },
      { before: 'Taking down an artificial tree and festive boxes? See our ', href: '/blog/christmas-tree-removal-dubai', anchor: 'Christmas tree removal guide for Dubai homes', after: '.' },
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
      { before: 'Clearing bricks or concrete pieces? Read ', href: '/blog/how-to-dispose-of-rubble-dubai', anchor: 'how to dispose of rubble, bricks and concrete', after: '.' },
      { before: 'Left with broken ceramic or porcelain offcuts? See ', href: '/blog/how-to-dispose-of-old-tiles', anchor: 'how to dispose of old tiles in Dubai', after: '.' },
      { before: 'Replacing carpet, laminate, parquet or vinyl? Read ', href: '/blog/old-carpet-and-flooring-disposal-dubai', anchor: 'old carpet and flooring disposal in Dubai', after: '.' },
      { before: 'Taking out fitted bedroom storage? See ', href: '/blog/built-in-wardrobe-removal-dubai', anchor: 'removing built-in wardrobes in Dubai', after: '.' },
      { before: 'Packing up loose tiles, rubble or plaster? Read ', href: '/blog/bagging-renovation-waste-what-goes-where', anchor: 'bagging renovation waste: what goes where', after: '.' },
      { before: 'Weighing a skip bin against inside pickup? Compare ', href: '/blog/skip-hire-or-junk-collection-dubai', anchor: 'skip hire or junk collection for renovation waste', after: '.' },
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
    spotlight: {
      heading: 'Palm fronds and branches',
      text: 'Palm fronds and cut branches are bulky and awkward to get rid of. Tell us roughly how much there is and where it is — garden, driveway or roof — and we’ll arrange the collection.',
    },
    related: [
      { before: 'Old outdoor chairs, plant pots or a broken parasol? See ', href: '/services/balcony-and-garden-junk', anchor: 'balcony and garden junk removal', after: '.' },
      { before: 'Bin, compost or collection? Read ', href: '/blog/how-to-get-rid-of-garden-waste-dubai', anchor: 'how to get rid of garden waste in Dubai', after: '.' },
      { before: 'Not sure what counts? See ', href: '/blog/what-is-green-waste', anchor: 'what is green waste', after: '.' },
      { before: 'Sorting a bare real tree, artificial tree or lights after the holidays? Read ', href: '/blog/christmas-tree-disposal-dubai', anchor: 'Christmas tree disposal in Dubai', after: '.' },
      { before: 'Comparing January collection options? See ', href: '/blog/christmas-tree-pickup-dubai', anchor: 'Christmas tree pickup in Dubai', after: '.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ Areas
 * One hand-written record per community lives in lib/areas/ (west.ts, east.ts); the rules for
 * writing them are in lib/areas/types.ts and the sources in agents/memory/AREA-SOURCES.md.
 * Every listed area has its own content, so every area page is indexable. Don't add an area
 * without a full record: there is no generic fallback page.
 */
export type { AreaInput, PropertyKind, RegionKey } from './areas/types';
export { regions } from './areas/types';
export type Area = AreaInput & { slug: string };

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const areas: Area[] = [...westAreas, ...eastAreas].map((a) => ({ ...a, slug: slugify(a.name) }));
export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const areaHref = (name: string) => `/areas/${slugify(name)}`;

/** Areas grouped for the directory, in the display order set in `regions`. */
export const areasByRegion = (Object.keys(regions) as RegionKey[]).map((key) => ({
  key,
  ...regions[key],
  areas: areas.filter((a) => a.region === key),
}));

/** Areas linked from the home page: one or two from each part of the city. The rest are on /areas. */
export const featuredAreas = [
  'Al Barsha', 'Al Quoz', 'Arabian Ranches', 'Business Bay', 'Deira', 'Downtown Dubai', 'Dubai Hills Estate', 'Dubai Marina',
  'Jumeirah', 'Jumeirah Lake Towers', 'Jumeirah Village Circle', 'Mirdif', 'Palm Jumeirah', 'The Springs', 'Al Qusais',
].map((n) => areas.find((a) => a.name === n)).filter((a): a is Area => Boolean(a));

/** Areas where a service matters most (its position in the area's own list), for links from service pages. */
export function areasForService(slug: string, limit = 14): Area[] {
  return areas
    .map((a) => ({ a, rank: a.services.findIndex(([s]) => s === slug) }))
    .filter((x) => x.rank >= 0)
    .sort((x, y) => x.rank - y.rank)
    .slice(0, limit)
    .map((x) => x.a);
}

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
