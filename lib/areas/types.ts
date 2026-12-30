import type { ImageKey } from '../content';

export type PropertyKind = 'apartments' | 'villas' | 'offices';

/** Geographic groups used by the /areas directory, in display order. */
export const regions = {
  marina: { name: 'Dubai Marina, JLT and Palm Jumeirah', text: 'Waterfront towers, beachfront apartments and island villas. Most collections here start on an upper floor.' },
  emirates: { name: 'Emirates Living and the lakes', text: 'Established villa and townhouse communities, plus the low-rise apartments of The Greens.' },
  barsha: { name: 'Al Barsha, Al Quoz, JVC and Dubai Hills', text: 'Apartments, villas, offices and workshops between Sheikh Zayed Road and Sheikh Mohammed Bin Zayed Road.' },
  dubailand: { name: 'Dubailand and Al Qudra Road', text: 'Family villa and townhouse communities, with golf, sports and motorsport districts among them.' },
  south: { name: 'Jebel Ali, Al Furjan and DIP', text: 'Garden apartments, newer villa communities and the city’s large business and industrial parks.' },
  downtown: { name: 'Downtown, Business Bay and DIFC', text: 'High-rise homes and offices, with older low-rise streets in Al Satwa next door.' },
  coast: { name: 'Jumeirah and the coast', text: 'Villa streets close to the beach, from Jumeirah 1 down to Umm Suqeim.' },
  creek: { name: 'Deira, Bur Dubai and Dubai Creek', text: 'The oldest districts in the city and the newer waterfront communities along the creek.' },
  east: { name: 'Mirdif, Al Qusais and the east', text: 'Villa neighbourhoods, family apartments and light industry on the airport and Sharjah side.' },
  southeast: { name: 'Silicon Oasis and Nad Al Sheba', text: 'Tech-park apartments, themed low-rise clusters, villa plots and warehouses inland from the creek.' },
} as const;
export type RegionKey = keyof typeof regions;

/**
 * One location page. Everything here is written for that community only.
 *  - Place facts (layout, property types, neighbours, roads) come from the source recorded in
 *    agents/memory/AREA-SOURCES.md. Never add building rules, prices, timings or customer stories.
 *  - Business facts come only from `confirmed` and `services` in lib/content.ts.
 */
export type AreaInput = {
  name: string;
  /** Shorter form used in the <title> when the full name is too long. */
  short?: string;
  region: RegionKey;
  /** Main property types, most common first. */
  kinds: PropertyKind[];
  /** Neighbouring listed areas (exact names). */
  nearby: string[];
  image: ImageKey;
  description: string;
  /** Lead paragraph under the H1. */
  intro: string;
  /** What the community is like and what that means for a clear-out: [heading, text]. */
  homes: [string, string];
  /** Services that matter here, most relevant first: [service slug, why here]. */
  services: [string, string][];
  /** Reaching and collecting the items: [heading, text]. */
  access: [string, string];
  /** How a collection runs here: three [title, text] steps. */
  steps: [string, string][];
  faq: { q: string; a: string }[];
  /** Two published guides that fit the area. */
  guides: string[];
  /** Closing call to action. */
  cta: string;
};

/* Short keys for service slugs, to keep the records readable. */
export const F = 'furniture-removal';
export const A = 'appliance-removal';
export const H = 'household-junk';
export const O = 'office-clear-outs';
export const M = 'moving-clear-outs';
export const R = 'renovation-waste-removal';
export const B = 'balcony-and-garden-junk';
export const G = 'garden-waste-removal';
