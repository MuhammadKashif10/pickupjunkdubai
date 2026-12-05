# Local SEO Standards — Dubai

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

## 1. Business model [AC]

**Service-area business (SAB)** covering Dubai, collecting from homes (apartments, villas) and offices. **No published address, opening hours or map location.** Never invent an address, office, warehouse, map pin, opening hours, team size or years in business.

## 2. NAP+W consistency (name, phone, website)

| Field | Canonical value [AC] |
|---|---|
| Name | **Pickup Junk Dubai** (exactly; no "LLC", "Services" or keyword stuffing) |
| Phone | **+971 55 356 3316** (WhatsApp: same number) |
| Website | **https://pickupjunkdubai.com** |
| Email | Not published (TO CONFIRM if one is wanted publicly) |
| Hours | Not published (TO CONFIRM) |
| Address | None (SAB) |

On the site these come only from `lib/site.ts`: header top bar, footer, About facts, contact page, floating buttons, LocalBusiness schema, `llms.txt`. Every off-site listing must use the same values.

## 3. Service-area optimisation

- Coverage statement: "We collect across Dubai, from apartments, villas and offices." [AC]
- **25 community pages** exist at `/areas/{slug}`; **6 are indexable** (Al Barsha, Business Bay, Dubai Marina, JLT, JVC, Mirdif) [AC, 4 Dec 2026].
- An area page becomes indexable **only** when it has an owner-informed unique `intro` and passes the < 80% similarity check. No doorway pages: never mass-produce area pages by swapping names.
- **Local detail (`local` in `lib/content.ts`, 5 Dec 2026):** each indexable area has one short paragraph of **public geography** (e.g. JLT's lettered clusters, JVC's numbered districts, Al Barsha 1/2/3) and one booking prompt. Prompts ask the customer for information; they never state building rules. Similarity of the 6 indexable pages fell from 58.0% to 51.3% on average (highest pair 84.1% → 68.7%) [AC, local build].
- Next area candidates [S] (only with unique content and the owner's OK): Palm Jumeirah, Arabian Ranches, Dubai Hills Estate, Jumeirah Beach Residence, Al Quoz. Google UAE shows competitors' area landing pages for every area query tested on 5 Dec 2026 [SERP].
- **Never invent local facts:** building rules, service-lift booking rules, parking, permits, community regulations, "we've cleared X flats in Y".
- Changing which areas are indexable needs Keyword Planner data (see [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md#43-area-terms)) and the cannibalisation review.
- LocalBusiness `areaServed` lists Dubai plus all 25 communities (visible on `/areas`).

## 4. Location-related internal linking

See [INTERNAL-LINKING.md](INTERNAL-LINKING.md#3-location-links): services → relevant indexable areas; areas → 3 services and nearby areas; the home page lists the indexable areas.

## 5. Google Business Profile alignment (owner action — not set up yet)

- Create or verify the profile as a **service-area business** (hide the address), name "Pickup Junk Dubai", phone +971 55 356 3316, website https://pickupjunkdubai.com.
- Primary category [S]: choose the closest available category for junk removal / rubbish removal in GBP. Don't add categories for services not offered.
- Services in GBP = the services live on the site (six today; more only once their pages are live), worded the same.
- GBP posts [S]: once the profile exists, one post per week summarising a genuinely useful published article, with real photos only and no offers (see the [strategy §9](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#9-distribution)).
- Service areas = Dubai and the communities actually served.
- Description = consistent with `site.description`; no claims beyond [AC] facts.
- Reviews: ask real customers; never buy, write or incentivise reviews; reply to all reviews.
- Once live, add the GBP URL to `sameAs` in the LocalBusiness schema (see [SCHEMA-STANDARDS.md](SCHEMA-STANDARDS.md)).

## 6. Citations and directories (owner action)

[SERP] Portals and directories rank for "junk removal Dubai" (Property Finder, Dubizzle, Bayut guides; Yellow Pages UAE). List the business where genuine listings are possible, with identical NAP+W. Record each listing (URL, date, values) in [SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md).

## 7. Local checks

- `/seo local https://pickupjunkdubai.com` (SAB checks); `/seo maps` only with DataForSEO.
- Search the site for the phone number: one value, the same everywhere.
- Before publishing an area page: unique intro, no invented facts, similarity < 80%.
