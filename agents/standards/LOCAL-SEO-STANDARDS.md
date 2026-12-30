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
- **54 community pages** at `/areas/{slug}`, all indexable (built 30 Dec 2026). One record per area in `lib/areas/west.ts` and `east.ts`; fields and rules in `lib/areas/types.ts`; sources in [AREA-SOURCES.md](../memory/AREA-SOURCES.md).
- **To add an area:** verify its facts and record the source, then write every field from scratch (intro, homes, four services with a local reason, access, three steps, three FAQs, two guides, CTA). There is no fallback text. Add it to its neighbours' `nearby` lists.
- **Similarity:** keep any two area pages under 20% (5-word shingles, area names masked). On 30 Dec 2026: average 3.7%, highest 7.0% [AC, local build]. No service + area combinations.
- **Never invent local facts:** building rules, service-lift booking rules, parking, permits, community regulations, "we've cleared X flats in Y".
- Changing which areas are indexable needs Keyword Planner data (see [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md#43-area-terms)) and the cannibalisation review.
- LocalBusiness `areaServed` lists Dubai plus all listed communities (visible on `/areas`).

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
