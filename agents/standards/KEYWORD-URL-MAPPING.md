# Keyword → URL Mapping — Pickup Junk Dubai

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> **Check this file before creating any page or changing any title, H1 or target.**
> Last reviewed: 4 Dec 2026. Titles taken from the built site (commit `e49d344`).

## Rules

1. **One URL = one primary keyword and one distinct search intent.** A primary keyword appears in exactly one row.
2. Secondary keywords may support only their own page's intent. They must not be another page's primary keyword.
3. Before adding a row, run [KEYWORD-CANNIBALIZATION.md](KEYWORD-CANNIBALIZATION.md).
4. Evidence uses the labels in the master file: [AC] confirmed · [SERP] observed in search (Google autocomplete gl=ae, 29 Nov 2026, unless stated) · [S] suggested.
5. **Status values:** `Implemented` (title/H1/content target it, verified) · `Partial` (targeted but content gap) · `Planned` · `Blocked` (needs owner info) · `Watch` (risk noted).
6. Keep titles here in sync with the live site after each change.

## Indexable URLs (21 — matches the sitemap)

### Core pages

| URL | Type | Primary keyword | Secondary keywords | Intent | Audience | Current title | Status | Evidence |
|---|---|---|---|---|---|---|---|---|
| `/` | Home | junk removal dubai | junk collection dubai, junk pick up dubai, junk disposal dubai, rubbish removal dubai | Transactional (head) | Dubai households and offices | Junk Removal & Collection in Dubai \| Pickup Junk Dubai | Implemented | [SERP] all terms |
| `/services` | Services hub | junk removal services dubai | junk removal service in dubai, rubbish collection dubai | Transactional (hub) | Visitors comparing what can be collected | Junk Removal Services in Dubai — Pickup Junk Dubai | Implemented | [S] built from [SERP] terms |
| `/areas` | Areas hub | junk removal areas dubai | — | Navigational | Visitors checking coverage | Areas We Cover for Junk Removal in Dubai — Pickup Junk Dubai | Implemented | [S] |
| `/blog` | Blog hub | decluttering tips dubai | moving out tips dubai | Informational (hub) | Readers | Decluttering & Moving-Out Tips — Pickup Junk Dubai | Implemented | [S] |
| `/about` | About / entity | Pickup Junk Dubai (brand) | junk collection business dubai | Navigational / trust | Prospective customers, AI systems | About Pickup Junk Dubai — Junk Removal in Dubai | Partial (owner story missing) | [AC] brand |
| `/contact` | Conversion | book junk collection dubai | request junk pickup dubai | Transactional | Ready-to-book visitors | Book a Junk Collection in Dubai — Pickup Junk Dubai | Implemented | [S] |

### Service pages

| URL | Primary keyword | Secondary keywords | Intent | Audience | Current title | Status | Evidence |
|---|---|---|---|---|---|---|---|
| `/services/furniture-removal` | old furniture removal dubai | furniture disposal dubai, sofa disposal dubai, mattress disposal dubai, old furniture pick up dubai, furniture collection dubai | Transactional (by item) | Households with specific furniture | Old Furniture Removal & Disposal Dubai — Pickup Junk Dubai | Implemented | [SERP] |
| `/services/appliance-removal` | appliance removal dubai | washing machine disposal dubai, old fridge disposal dubai [S], TV / electronics disposal dubai [S] | Transactional | Households replacing appliances | Appliance Removal & Disposal in Dubai — Pickup Junk Dubai | Implemented | [SERP] / [S] |
| `/services/household-junk` | household junk removal dubai | storeroom clear-out dubai [S], home junk removal [S] | Transactional | Households decluttering | Household Junk Removal in Dubai — Pickup Junk Dubai | Implemented | [S] |
| `/services/office-clear-outs` | office clearance dubai | office junk removal dubai [S], office furniture disposal dubai [S], office electronics disposal [S] | Transactional (B2B) | Office managers, businesses | Office Clearance in Dubai — Pickup Junk Dubai | Implemented | [SERP] / [S] |
| `/services/moving-clear-outs` | house clearance dubai (moving out) | house clearance company dubai, moving out junk removal dubai [S] | Transactional (by situation) | Tenants and owners moving out | Moving-Out House Clearance in Dubai — Pickup Junk Dubai | Implemented | [SERP] |
| `/services/balcony-and-garden-junk` | balcony and garden junk removal dubai | outdoor furniture disposal dubai [S] | Transactional | Villa and apartment residents | Balcony & Garden Junk Removal in Dubai — Pickup Junk Dubai | Implemented (**do not retarget to "garden waste"**) | [S] |

### Indexable area pages (6)

All target "junk removal {area}" [Transactional, local]. Audience: residents and offices in that community. Template: `Junk Removal in {Area} — Pickup Junk Dubai`.

| URL | Primary keyword | Status | Evidence |
|---|---|---|---|
| `/areas/al-barsha` | junk removal al barsha | Implemented | [SERP] |
| `/areas/business-bay` | junk removal business bay | Watch (86.6% similar to JLT) | [SERP] |
| `/areas/dubai-marina` | junk removal dubai marina | Implemented | [SERP] |
| `/areas/jumeirah-lake-towers` | junk removal jlt | Watch (86.6% similar to Business Bay) | [S] no area-specific completion |
| `/areas/jumeirah-village-circle` | junk removal jvc | Implemented | [SERP] |
| `/areas/mirdif` | junk removal mirdif | Implemented | [S] no area-specific completion |

### Articles (3 published)

| URL | Primary keyword | Secondary keywords | Intent | Audience | Current SEO title | Status | Evidence |
|---|---|---|---|---|---|---|---|
| `/blog/furniture-you-no-longer-need` | how to dispose old furniture in dubai | how to get rid of furniture in dubai, dubai municipality furniture disposal, furniture disposal dubai free | Informational | Residents weighing options | How to Dispose of Old Furniture in Dubai — Pickup Junk Dubai | Implemented | [SERP] |
| `/blog/clearing-out-before-handing-back-keys` | clearing flat before handover dubai | moving out process dubai | Informational | Tenants moving out | Clearing a Flat Before Handover in Dubai — Pickup Junk Dubai | Implemented (meta description 63 chars, below the 70 minimum — lengthen `excerpt`) | [S] / [SERP] |
| `/blog/moving-out-room-by-room-guide` | moving out checklist | declutter before moving [S], moving out of dubai checklist [SERP] | Informational | Anyone moving home | Moving Out Checklist: A Room-by-Room Guide — Pickup Junk Dubai | Implemented | [S] / [SERP] |

## Non-indexed URLs (no primary keyword assigned)

- **19 area pages are `noindex,follow`:** al-furjan, al-nahda, al-quoz, al-qusais, arabian-ranches, bur-dubai, **deira**, discovery-gardens, **downtown-dubai**, dubai-hills-estate, dubai-silicon-oasis, international-city, jumeirah, jumeirah-beach-residence, karama, motor-city, palm-jumeirah, sports-city, the-greens.
- Deira and Downtown were made `noindex` on 4 Dec 2026 because they were 87–90% similar to Business Bay. To make an area indexable again, write a unique `intro`, set `indexable: true`, then add its row above.
- **Planned articles (no page yet):** see [CONTENT-REGISTRY.md](../memory/CONTENT-REGISTRY.md#planned).

## Reserved and unassigned keywords

| Keyword | Status | Note |
|---|---|---|
| junk removal dubai price / cost | Blocked | Needs confirmed pricing. Would go in home and service FAQs, not a new page. |
| e-waste disposal dubai | Reserved for the appliance / office electronics sections | Don't create a separate page without the cannibalisation review |
| dubai municipality bulky waste vs private | Covered inside the furniture article | Don't create a separate comparison article (decided 29 Nov 2026) |
| office clearance checklist | Reserved for the planned office article | Must link to the office service, not compete with it |
| garden waste removal dubai | Excluded | Green waste not confirmed |
