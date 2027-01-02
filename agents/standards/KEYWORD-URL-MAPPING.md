# Keyword → URL Mapping — Pickup Junk Dubai

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> **Check this file before creating any page or changing any title, H1 or target.**
> Last reviewed: 5 Dec 2026 (documentation audit; then updated for the home page, two new service pages and the Google UAE SERP research of 5 Dec 2026). Titles taken from the built site (commit `e49d344`), plus the locally built pages in the next section.

## Rules

1. **One URL = one primary keyword and one distinct search intent.** A primary keyword appears in exactly one row.
2. Secondary keywords may support only their own page's intent. They must not be another page's primary keyword.
3. Before adding a row, run [KEYWORD-CANNIBALIZATION.md](KEYWORD-CANNIBALIZATION.md).
4. Evidence uses the labels in the master file: [AC] confirmed · [SERP] observed in search (Google autocomplete gl=ae, 29 Nov 2026, unless stated) · [S] suggested.
5. **Status values:** `Implemented` (title/H1/content target it, verified) · `Partial` (targeted but content gap) · `Planned` · `Blocked` (needs owner info) · `Watch` (risk noted).
6. Keep titles here in sync with the live site after each change.

## Indexable URLs (107, live 30 Dec 2026)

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

### Built locally, not deployed (5 Dec 2026)

These pages exist in the code and the local build (sitemap: 23 URLs locally) but **not on the live site** until the owner approves a push. Move them into the table above once deployed and checked live.

| URL | Primary keyword | Secondary keywords | Intent | Audience | Current title | Status | Evidence |
|---|---|---|---|---|---|---|---|
| `/services/renovation-waste-removal` | renovation waste removal dubai | renovation debris removal dubai, home renovation debris removal, kitchen removal dubai | Transactional (homeowners) | Households after a kitchen, bathroom or flooring job | Renovation Waste Removal in Dubai — Pickup Junk Dubai | Implemented (not deployed) | [SERP] 5 Dec 2026: the phrase returns waste and junk operators; [AC] items confirmed 4 Dec 2026. **Not** "renovation removal dubai": that query returns demolition contractors [SERP 5 Dec 2026] |
| `/services/garden-waste-removal` | garden waste removal dubai | green waste removal dubai, garden waste collection dubai, garden waste disposal dubai, green waste collection dubai | Transactional | Villa owners and households | Garden Waste Removal in Dubai — Pickup Junk Dubai | Implemented (not deployed); FAQ gaps (soil, trimming) | [SERP] 5 Dec 2026 (operator service pages rank); [AC] items confirmed 4 Dec 2026 |

**Home page (5 Dec 2026, not deployed):** primary unchanged (junk removal dubai; "junk collection dubai" secondary). Google UAE returns almost the same results for both [SERP, 5 Dec 2026], which confirms one URL for both. The new home page links to all 8 services, 6 areas and the published guides.

### Indexable area pages (54)

**Live since 30 Dec 2026.** All target "junk removal {area}" [Transactional, local]. Title: `Junk Removal in {Area} — Pickup Junk Dubai`. Each page is written individually (`lib/areas/`), with a top-four service list that supports, but does not target, the service keywords. No service + area pages exist or should be created. Evidence: "junk removal {area}" was seen in autocomplete for Marina, Business Bay, JVC and Al Barsha [SERP]; the rest are [S] until Keyword Planner data exists.

| URL | Primary keyword | Change |
|---|---|---|
| `/areas/dubai-marina` | junk removal dubai marina | Rewritten |
| `/areas/jumeirah-beach-residence` | junk removal jbr | Rewritten, noindex removed |
| `/areas/jumeirah-lake-towers` | junk removal jlt | Rewritten |
| `/areas/palm-jumeirah` | junk removal palm jumeirah | Rewritten, noindex removed |
| `/areas/al-sufouh` | junk removal al sufouh | New |
| `/areas/the-greens` | junk removal the greens | Rewritten, noindex removed |
| `/areas/emirates-hills` | junk removal emirates hills | New |
| `/areas/the-springs` | junk removal the springs | New |
| `/areas/the-meadows` | junk removal the meadows | New |
| `/areas/jumeirah-park` | junk removal jumeirah park | New |
| `/areas/jumeirah-islands` | junk removal jumeirah islands | New |
| `/areas/al-barsha` | junk removal al barsha | Rewritten |
| `/areas/al-quoz` | junk removal al quoz | Rewritten, noindex removed |
| `/areas/jumeirah-village-circle` | junk removal jvc | Rewritten |
| `/areas/dubai-hills-estate` | junk removal dubai hills estate | Rewritten, noindex removed |
| `/areas/arjan` | junk removal arjan | New |
| `/areas/arabian-ranches` | junk removal arabian ranches | Rewritten, noindex removed |
| `/areas/motor-city` | junk removal motor city | Rewritten, noindex removed |
| `/areas/sports-city` | junk removal sports city | Rewritten, noindex removed |
| `/areas/jumeirah-golf-estates` | junk removal jumeirah golf estates | New |
| `/areas/town-square` | junk removal town square | New |
| `/areas/mudon` | junk removal mudon | New |
| `/areas/al-furjan` | junk removal al furjan | Rewritten, noindex removed |
| `/areas/discovery-gardens` | junk removal discovery gardens | Rewritten, noindex removed |
| `/areas/jebel-ali` | junk removal jebel ali | New |
| `/areas/dubai-investments-park` | junk removal dubai investments park | New |
| `/areas/downtown-dubai` | junk removal downtown dubai | Rewritten, noindex removed |
| `/areas/business-bay` | junk removal business bay | Rewritten |
| `/areas/difc` | junk removal difc | New |
| `/areas/al-satwa` | junk removal al satwa | New |
| `/areas/jumeirah` | junk removal jumeirah | Rewritten, noindex removed |
| `/areas/umm-suqeim` | junk removal umm suqeim | New |
| `/areas/al-safa` | junk removal al safa | New |
| `/areas/al-wasl` | junk removal al wasl | New |
| `/areas/deira` | junk removal deira | Rewritten, noindex removed |
| `/areas/bur-dubai` | junk removal bur dubai | Rewritten, noindex removed |
| `/areas/karama` | junk removal al karama | Rewritten, noindex removed |
| `/areas/oud-metha` | junk removal oud metha | New |
| `/areas/al-jaddaf` | junk removal al jaddaf | New |
| `/areas/al-garhoud` | junk removal al garhoud | New |
| `/areas/dubai-festival-city` | junk removal dubai festival city | New |
| `/areas/dubai-creek-harbour` | junk removal dubai creek harbour | New |
| `/areas/mirdif` | junk removal mirdif | Rewritten |
| `/areas/al-warqa` | junk removal al warqa | New |
| `/areas/al-khawaneej` | junk removal al khawaneej | New |
| `/areas/al-mizhar` | junk removal al mizhar | New |
| `/areas/muhaisnah` | junk removal muhaisnah | New |
| `/areas/al-qusais` | junk removal al qusais | Rewritten, noindex removed |
| `/areas/al-nahda` | junk removal al nahda | Rewritten, noindex removed |
| `/areas/al-twar` | junk removal al twar | New |
| `/areas/dubai-silicon-oasis` | junk removal dubai silicon oasis | Rewritten, noindex removed |
| `/areas/international-city` | junk removal international city | Rewritten, noindex removed |
| `/areas/ras-al-khor` | junk removal ras al khor | New |
| `/areas/nad-al-sheba` | junk removal nad al sheba | New |

### Articles (3 published)

| URL | Primary keyword | Secondary keywords | Intent | Audience | Current SEO title | Status | Evidence |
|---|---|---|---|---|---|---|---|
| `/blog/furniture-you-no-longer-need` | how to dispose old furniture in dubai | how to get rid of furniture in dubai, dubai municipality furniture disposal, furniture disposal dubai free | Informational | Residents weighing options | How to Dispose of Old Furniture in Dubai — Pickup Junk Dubai | Implemented | [SERP] |
| `/blog/clearing-out-before-handing-back-keys` | clearing flat before handover dubai | moving out process dubai | Informational | Tenants moving out | Clearing a Flat Before Handover in Dubai — Pickup Junk Dubai | Implemented (meta description 63 chars, below the 70 minimum — lengthen `excerpt`) | [S] / [SERP] |
| `/blog/moving-out-room-by-room-guide` | moving out checklist | declutter before moving [S], moving out of dubai checklist [SERP] | Informational | Anyone moving home | Moving Out Checklist: A Room-by-Room Guide — Pickup Junk Dubai | Implemented | [S] / [SERP] |

## Non-indexed URLs (no primary keyword assigned)

- **No area page is `noindex` any more (live 30 Dec 2026).** All 54 have their own content.
- **Planned articles (no page yet):** see [Planned (not live)](#planned-not-live) below and [CONTENT-REGISTRY.md](../memory/CONTENT-REGISTRY.md#planned).

## Reserved and unassigned keywords

| Keyword | Status | Note |
|---|---|---|
| junk removal dubai price / cost | Blocked | Needs confirmed pricing. Would go in home and service FAQs, not a new page. |
| e-waste disposal dubai | Reserved for the appliance / office electronics sections | Don't create a separate page without the cannibalisation review. Planned article C5 targets the informational "how to dispose electronic waste in dubai" and must not use this phrase as its title |
| dubai municipality bulky waste vs private | Covered inside the furniture article | Don't create a separate comparison article (decided 29 Nov 2026) |
| office clearance checklist | Reserved for the planned office article (B4, `/blog/office-clear-out-without-stopping-work`) | Must link to the office service, not compete with it |
| garden waste removal dubai (+ green waste removal / garden waste collection / garden waste disposal dubai) | Assigned | `/services/garden-waste-removal` (Built 5 Dec 2026 — committed locally, **not deployed**). The balcony-and-garden page keeps its target (don't retarget it) |
| renovation waste removal dubai (+ kitchen removal dubai) | Assigned | `/services/renovation-waste-removal` (Built 5 Dec 2026 — committed locally, **not deployed**). "renovation removal dubai" is **not** used as a target: Google UAE returns demolition contractors for it [SERP, 5 Dec 2026] |
| debris removal dubai (+ construction waste removal dubai) | Reserved, blocked | For the proposed `/services/debris-removal` (contractors, construction and demolition waste). Blocked until the DM C&D transport status is confirmed. Google UAE [SERP, 5 Dec 2026]: "debris removal dubai" returns general junk removal operators; "construction waste removal dubai" returns licensed waste firms and DM circulars. Homeowner rubble, tiles and plaster are covered by the renovation page. If both SERPs still match when the page is built, keep one page |
| rubble removal dubai | Secondary of the renovation page (homeowners) | Planned article E3 takes the informational "how to dispose of rubble" |
| waste removal dubai | Reserved, unassigned | Google UAE [SERP, 5 Dec 2026]: mixed — contracted waste firms (Averda), government (dm.gov.ae, u.ae), junk operators. No dedicated page; the home page and cluster C articles serve it ([strategy §5](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#5-cluster-strategy)) |
| skip hire dubai, post renovation cleaning dubai | Excluded | Not offered unless confirmed |

## Planned (not live)

> Added 4 Dec 2026 from the [30-day plan](../strategy/30-DAY-PUBLISHING-CALENDAR.md). **Awaiting owner approval. None of these URLs exist.** When a page goes live, move its row into the tables above with status `Implemented`.

### Proposed service pages (Phase 0)

| URL | Primary keyword | Secondary keywords | Intent | Status | Evidence |
|---|---|---|---|---|---|
| `/services/renovation-waste-removal` | renovation waste removal dubai | — | — | Built 5 Dec 2026 — see "Built locally, not deployed" above | [SERP] |
| `/services/debris-removal` | debris removal dubai | construction waste removal dubai, construction debris removal services, rubble removal dubai | Transactional (contractors, villa works) | Planned (blocked until DM C&D transport status confirmed) | [SERP] |
| `/services/garden-waste-removal` | garden waste removal dubai | — | — | Built 5 Dec 2026 — see "Built locally, not deployed" above | [SERP] |

### Planned articles (60)

| Planned URL (ID) | Primary keyword | Secondary keywords | Intent | Target service | Status | Evidence |
|---|---|---|---|---|---|---|
| `/blog/how-to-choose-a-junk-removal-company-dubai` (A1) | how to choose a junk removal company in dubai | junk removal dubai reviews [SERP], junk removal companies dubai [S] | Commercial investigation | `/` | Implemented 8 Dec 2026 (title: Choosing a Junk Removal Company in Dubai — Pickup Junk Dubai) | [S] |
| `/blog/how-to-dispose-of-a-mattress-in-dubai` (A2) | how to dispose mattress in dubai | how to dispose old mattress in dubai [SERP], how to get rid of old mattress in dubai [SERP], where to throw away mattress [SERP] | Informational | `/services/furniture-removal` | Implemented 7 Dec 2026 (pushed to `main`) | [SERP] |
| `/blog/furniture-with-bed-bugs-what-to-do-dubai` (A3) | disposing of furniture with bed bugs | how to get rid of bed bugs in dubai [SERP] (context only), bed bug mattress disposal [S] | Informational (problem-led) | `/services/furniture-removal` | Blocked (skipped 23 Dec 2026: infested furniture needs item-by-item owner confirmation; official DM public-health source still to find) | [S] |
| `/blog/clearing-a-loved-ones-home-dubai` (A4) | deceased estate clearance dubai | estate clearance dubai [S], clearing a parent's home [S] | Informational | `/services/moving-clear-outs` | Blocked (skipped 25 Dec 2026: remote arrangements and whether customer must be present are unconfirmed; official inheritance/tenancy links still to find) | [S] |
| `/blog/what-happens-to-your-junk-after-collection-dubai` (A5) | what happens to junk after collection | does dubai recycle [SERP], dubai waste to energy [SERP] | Informational | `/` | Implemented 14 Dec 2026 (title: What Happens to Junk After Collection?) | [S] |
| `/blog/moving-out-sale-dubai-sell-donate-clear` (A6) | moving out sale dubai | where to sell used furniture in dubai [SERP] | Informational / commercial | `/services/moving-clear-outs` | Implemented 21 Dec 2026 (title: Moving Out Sale in Dubai: A Timeline; "moving out checklist" stays with the room-by-room guide) | [SERP] (re-checked 21 Dec 2026: results are marketplace "move out sale" listings plus moving guides) |
| `/blog/replacing-furniture-in-a-holiday-home-dubai` (A7) | holiday home furniture replacement dubai | holiday home refresh dubai [S] | Informational (B2B-leaning) | `/services/furniture-removal` | Implemented 30 Dec 2026 (title: Holiday Home Furniture Replacement Dubai; cites official DET Hospitality services & New Holiday Homes permit pages) | [S] (re-checked 30 Dec 2026: turnkey holiday-home furnishing suppliers dominate SERP) |
| `/blog/garage-clear-out-dubai-villa` (A8) | garage clear out dubai | villa storage clear out [S] | Informational | `/services/household-junk` | Implemented 26 Dec 2026 (title: Clearing Out a Villa Garage in Dubai; paint/chemicals/loose batteries collected separately; tyres and gas cylinders marked "ask us first") | [S] (re-checked 26 Dec 2026: Dubai junk removal operators and villa organisers appear on SERP) |
| `/blog/time-to-clear-your-storeroom` (A9) | storeroom declutter checklist | storeroom organisation apartment [S] | Informational | `/services/household-junk` | Implemented 27 Dec 2026 (title: Storeroom Declutter Checklist: 5 Signs; "storeroom clear-out dubai" kept for `/services/household-junk`) | [S] (re-checked 27 Dec 2026: Dubai decluttering and clearance guides appear on SERP) |
| `/blog/flood-damaged-furniture-disposal-dubai` (A10) | flood damaged furniture disposal dubai | water damaged furniture [S], wet carpet disposal [S] | Informational (problem-led) | `/services/furniture-removal` | Implemented 29 Dec 2026 (title: Flood-Damaged Furniture Disposal Dubai; cites DEWA 4 Nov 2026 rain safety, DM 24 Dec 2026 rainy season guidance, UAE emergency numbers; fitted carpet marked "ask us first") | [S] (re-checked 29 Dec 2026) |
| `/blog/how-to-prepare-for-a-junk-pickup` (A11) | how to prepare for junk removal | junk pickup checklist [S] | Informational (pre-conversion) | `/contact` | Implemented 24 Dec 2026 (title: How to Prepare for a Junk Pickup) | [S] (re-checked 24 Dec 2026: Dubai operator prep checklists appear on SERP) |
| `/blog/junk-removal-in-high-rise-buildings-dubai` (A12) | service lift booking dubai | move out permit dubai [SERP], junk removal apartment dubai [S] | Informational | `/` | Implemented 15 Dec 2026 (title: Service Lift Booking in Dubai Towers) | [S] |
| `/blog/how-junk-collection-works-dubai` (B1) | how does junk collection work | junk collection process [S] | Informational (pre-conversion) | `/` | Implemented 15 Dec 2026 (title: How Junk Collection Works, Step by Step; "junk collection dubai" kept for the home page) | [S] |
| `/blog/dubai-municipality-bulky-waste-collection-guide` (B2) | dubai municipality bulky waste collection | dubai municipality bulky waste collection number [SERP], dubai municipality junk removal [SERP], free junk removal dubai municipality [SERP] | Informational / navigational | `/services/furniture-removal` | Implemented 7 Dec 2026 (pushed to `main`) | [SERP] |
| `/blog/what-is-bulky-waste` (B3) | what is bulky waste | what happens to bulky waste [SERP], bulky waste examples [S] | Informational (definition) | `/services/furniture-removal` | Implemented 29 Dec 2026 (title: What Counts as Bulky Waste in Dubai?; links to B2 for municipal request steps without repeating them) | [SERP] |
| `/blog/office-clear-out-without-stopping-work` (B4) | office clearance checklist | office move clear out [S] | Informational (B2B) | `/services/office-clear-outs` | Implemented 16 Dec 2026 (title: Office Clearance Checklist, Zone by Zone; "office clearance dubai" kept for the service page) | [S] |
| `/blog/dispose-old-laptops-and-computers-securely-dubai` (B5) | how to dispose old laptops securely | data wiping before recycling [S], office it disposal dubai [S] | Informational | `/services/office-clear-outs` | Implemented 25 Dec 2026 (title: How to Dispose of Old Laptops Securely; "how to dispose electronic waste in dubai" stays with C5) | [S] (re-checked 25 Dec 2026: ITAD and e-waste operators appear on SERP) |
| `/blog/how-to-clear-a-warehouse-dubai` (B6) | warehouse clear out | storage unit clear out dubai [S], warehouse clearance dubai [SERP — mostly "warehouse sale" intent] | Informational (B2B) | `/services/office-clear-outs` | Implemented 24 Dec 2026 (title: Warehouse & Storage Clear-Out in Dubai; "warehouse clearance dubai" kept out of title) | [S] (re-checked 24 Dec 2026: operator warehouse cleanout guides appear on SERP) |
| `/blog/closing-a-shop-clearing-fixtures-dubai` (B7) | shop closure clearance dubai | retail fixtures disposal [S] | Informational (B2B) | `/services/office-clear-outs` | Implemented 27 Dec 2026 (title: Shop Closure Clearance Guide for Dubai; keeps structural strip-out waste with E8) | [S] (re-checked 27 Dec 2026: Dubai retail clearance and reinstatement guides appear on SERP) |
| `/blog/clearing-a-rental-between-tenants-dubai` (B8) | landlord clearance between tenants dubai | abandoned furniture rental dubai [S] | Informational | `/services/moving-clear-outs` | Implemented 28 Dec 2026 (title: Landlord Clearance Between Tenants Dubai; cites official DLD/RDC Law No. 26 of 2007 and u.ae; no unverified legal claims) | [S] (re-checked 28 Dec 2026: Dubai handover and deposit guides appear on SERP) |
| `/blog/how-to-dispose-of-gym-equipment-dubai` (B9) | gym equipment disposal dubai | treadmill disposal dubai [S] | Informational | `/services/furniture-removal` | Blocked (skipped 29 Dec 2026: gym equipment collection needs item-by-item owner confirmation) | [S] |
| `/blog/outgrown-baby-and-kids-furniture-dubai` (B10) | what to do with old baby furniture | donate kids furniture dubai [S] | Informational | `/services/furniture-removal` | Blocked (skipped 29 Dec 2026: no official UAE baby-furniture safety or recall guidance source found) | [S] |
| `/blog/balcony-clutter-rules-dubai` (B11) | balcony rules dubai | balcony misuse fine dubai [S] | Informational | `/services/balcony-and-garden-junk` | Blocked (skipped 30 Dec 2026: no official Dubai Municipality page on residential balcony clutter/misuse rules or fines found) | [S] |
| `/blog/movers-or-junk-removal-who-takes-leftovers-dubai` (B12) | movers vs junk removal | moving company dubai leftovers [S] | Commercial investigation | `/services/moving-clear-outs` | Implemented 22 Dec 2026 (title: Movers vs Junk Removal: Who Takes What?) | [S] |
| `/blog/how-to-get-rid-of-garden-waste-dubai` (C1) | how to get rid of garden waste | free garden waste removal dubai [SERP], how to remove garden waste [SERP] | Informational | `/services/garden-waste-removal` | Written 5 Dec 2026 (committed locally, not deployed) | [SERP] |
| `/blog/what-is-green-waste` (C2) | what is green waste | green waste examples [SERP], green waste rules [SERP] | Informational (definition) | `/services/garden-waste-removal` | Implemented 14 Dec 2026 (title: What Is Green Waste? Examples Explained) | [SERP] |
| `/blog/palm-tree-frond-disposal-dubai` (C3) | palm tree waste disposal | palm frond removal dubai [S] | Informational | `/services/garden-waste-removal` | Blocked (skipped 16 Dec 2026: no official source on palm waste) | [S] |
| `/blog/how-to-dispose-of-artificial-grass-dubai` (C4) | how to dispose artificial grass | artificial turf removal [S] | Informational | `/services/balcony-and-garden-junk` | Blocked (skipped 25 Dec 2026: artificial grass collection needs item-by-item owner confirmation; official source still to find) | [S] |
| `/blog/how-to-dispose-of-electronic-waste-dubai` (C5) | how to dispose electronic waste in dubai | where to dispose electronic waste in dubai [SERP], e waste recycling in dubai [SERP], e waste dubai municipality [SERP] | Informational | `/services/appliance-removal` | Implemented 8 Dec 2026 (title: Disposing of Electronic Waste in Dubai — Pickup Junk Dubai; \"e-waste disposal dubai\" kept out of title) | [SERP] |
| `/blog/where-to-dispose-batteries-dubai` (C6) | where to dispose batteries in dubai | how to dispose batteries in dubai [SERP], where to recycle batteries in dubai [SERP] | Informational | `/services/appliance-removal` | Implemented 23 Dec 2026 (title: Where to Dispose of Batteries in Dubai) | [SERP] |
| `/blog/hazardous-household-waste-dubai` (C7) | hazardous household waste dubai | how to dispose paint dubai [S], gas cylinder disposal dubai [S] | Informational | `/` | Implemented 23 Dec 2026 (title: Hazardous Household Waste in Dubai) | [S] |
| `/blog/waste-segregation-at-home-dubai` (C8) | waste segregation at home dubai | dubai two bins per home [S], green bin dubai [SERP] | Informational | `/` | Implemented 26 Dec 2026 (title: Waste Segregation at Home in Dubai; cites DM 16 Dec 2026 67-area rollout and Dec 2024 Waste Segregation Guide) | [S] (re-checked 26 Dec 2026: DM rollout news and Dubai sorting guides rank) |
| `/blog/dubai-landfill-closure-2027` (C9) | dubai landfills closure 2027 | dubai landfill free 2027 [SERP], al qusais landfill [SERP], dubai waste to energy plant [SERP] | Informational (news explainer) | `/` | Implemented 16 Dec 2026 (title: Dubai Landfill Closure 2027 Explained) | [SERP] |
| `/blog/waste-collection-company-or-junk-removal-dubai` (C10) | waste removal companies in dubai | waste collection companies in dubai [SERP], waste removal dubai [SERP] | Commercial investigation | `/` | Implemented 23 Dec 2026 (title: Waste Collection vs Junk Removal Dubai) | [SERP] (re-checked 23 Dec 2026: directories and contracted waste firms dominate SERP) |
| `/blog/recycling-centres-in-dubai` (C11) | recycling centres in dubai | recycling points dubai [S] | Informational | `/` | Implemented 28 Dec 2026 (title: Recycling Centres in Dubai: Where to Go; 13 official DM Smart Sustainability Oasis locations verified 24 Dec 2026) | [S] (re-checked 28 Dec 2026: DM Service Centers directory and local drop-off guides rank) |
| `/blog/dubai-waste-management-law-explained` (C12) | dubai waste management law | law no 18 of 2024 dubai [S] | Informational | `/` | Blocked (skipped 24 Dec 2026: `dlp.dubai.gov.ae` primary law text inaccessible from this environment) | [S] |
| `/blog/how-to-dispose-of-renovation-waste-dubai` (D1) | how to dispose of renovation waste | where to dump renovation waste [SERP], renovation waste disposal [SERP], renovation debris disposal [SERP] | Informational (pillar) | `/services/renovation-waste-removal` | Written 5 Dec 2026 (committed locally, not deployed) | [SERP] |
| `/blog/clear-the-space-before-a-renovation` (D2) | clear room before renovation | prepare room for renovation [S] | Informational | `/services/household-junk` | Implemented 22 Dec 2026 (title: How to Clear a Room Before a Renovation) | [S] |
| `/blog/old-kitchen-removal-what-to-do-dubai` (D3) | old kitchen cabinets disposal | kitchen removal dubai [SERP] (renovation page secondary), old worktop disposal [S] | Informational | `/services/renovation-waste-removal` | Implemented 14 Dec 2026 (title: Old Kitchen Cabinets Disposal in Dubai; "kitchen removal dubai" kept for the renovation page) | [S] |
| `/blog/bathroom-renovation-waste-dubai` (D4) | bathroom renovation waste | old toilet disposal [S], vanity unit disposal [S] | Informational | `/services/renovation-waste-removal` | Implemented 16 Dec 2026 (title: Bathroom Renovation Waste in Dubai) | [S] |
| `/blog/old-carpet-and-flooring-disposal-dubai` (D5) | old carpet disposal dubai | laminate flooring disposal [S], parquet removal waste [S] | Informational | `/services/renovation-waste-removal` | Implemented 1 Jan 2027 (title: Old Carpet & Flooring Disposal Dubai; lifted carpet, laminate, parquet & vinyl confirmed 1 Jan 2027) | [S] (re-checked 1 Jan 2027) |
| `/blog/apartment-renovation-rules-dubai-waste` (D6) | apartment renovation rules dubai | renovation permit dubai [S], building management noc renovation [S] | Informational | `/services/renovation-waste-removal` | Implemented 21 Dec 2026 (title: Apartment Renovation Rules in Dubai) | [S] |
| `/blog/post-renovation-checklist-dubai` (D7) | post renovation checklist dubai | after renovation checklist [S] | Informational | `/services/renovation-waste-removal` | Implemented 25 Dec 2026 (title: Post-Renovation Checklist: Dubai Homes; avoids "post renovation cleaning" keywords) | [S] (re-checked 25 Dec 2026: cleaning firms dominate SERP; article stays on snagging, materials, packaging and debris) |
| `/blog/does-your-renovation-contractor-remove-debris` (D8) | renovation contractor debris removal | renovation contractors in dubai [SERP] (context) | Commercial investigation | `/services/renovation-waste-removal` | Implemented 15 Dec 2026 (title: Does Your Contractor Remove the Debris?) | [S] |
| `/blog/built-in-wardrobe-removal-dubai` (D9) | built in wardrobe removal | fitted wardrobe disposal [S] | Informational | `/services/renovation-waste-removal` | Implemented 1 Jan 2027 (title: Built-In Wardrobe Removal in Dubai; wardrobe dismantling confirmed 1 Jan 2027) | [S] (re-checked 1 Jan 2027) |
| `/blog/old-ac-and-water-heater-disposal-dubai` (D10) | old ac unit disposal dubai | water heater disposal dubai [S] | Informational | `/services/appliance-removal` | Blocked (skipped 29 Dec 2026: AC unit and water heater collection needs item-by-item owner confirmation; official refrigerant rules source still to find) | [S] |
| `/blog/bagging-renovation-waste-what-goes-where` (D11) | renovation waste bags | renovation waste bin [SERP] | Informational | `/services/renovation-waste-removal` | Implemented 2 Jan 2027 (title: Renovation Waste Bags: What Goes Where; debris bags supplied confirmed 1 Jan 2027; cites DMCD v1.0 22 Aug 2024 & LAW18) | [SERP] (re-checked 2 Jan 2027) |
| `/blog/declutter-before-selling-or-renting-dubai` (D12) | declutter home before selling dubai | prepare home for viewings dubai [S] | Informational | `/services/household-junk` | Implemented 30 Dec 2026 (title: Declutter Before Selling a Dubai Home; moving checklist stays on `/blog/moving-out-room-by-room-guide`) | [S] (re-checked 30 Dec 2026: Dubai decluttering and pre-sale guides appear on SERP) |
| `/blog/what-is-construction-debris` (E1) | what is construction debris | what is demolition waste [SERP], construction waste examples [SERP], what is considered rubble [SERP] | Informational (definition) | `/services/debris-removal` | Planned | [SERP] |
| `/blog/construction-waste-disposal-dubai-rules` (E2) | construction waste disposal dubai | how to get rid of construction waste [SERP], construction waste management dubai [S] | Informational (pillar) | `/services/debris-removal` | Blocked (skipped 7 Dec 2026: needs `/services/debris-removal` and DM C&D transport confirmation) | [SERP] |
| `/blog/how-to-dispose-of-rubble-dubai` (E3) | how to dispose of rubble | how to get rid of bricks and rubble [SERP], how to reuse concrete rubble [SERP] | Informational | `/services/renovation-waste-removal` | Implemented 31 Dec 2026 (title: How to Dispose of Rubble in Dubai; "rubble removal dubai" kept for `/services/debris-removal`; cites DMCD v1.0 22 Aug 2024 & LAW18) | [SERP] (re-checked 31 Dec 2026) |
| `/blog/how-to-dispose-of-old-tiles` (E4) | how to dispose old tiles | where to dispose old tiles [SERP], how to recycle old tiles [SERP] | Informational | `/services/renovation-waste-removal` | Implemented 31 Dec 2026 (title: How to Dispose of Old Tiles in Dubai; cites DM Dec 2024 Waste Segregation Guide, DMCD v1.0 22 Aug 2024 & LAW18) | [SERP] (re-checked 31 Dec 2026) |
| `/blog/gypsum-board-waste-disposal-dubai` (E5) | gypsum board disposal | false ceiling removal waste [S] | Informational | `/services/debris-removal` | Planned | [S] |
| `/blog/skip-hire-or-junk-collection-dubai` (E6) | skip hire vs junk removal | skip hire dubai [SERP] (excluded as service target; comparison context only), skip bin dubai [SERP] | Commercial investigation | `/services/renovation-waste-removal` | Implemented 2 Jan 2027 (title: Skip Hire vs Junk Removal in Dubai; retargeted to `/services/renovation-waste-removal`; explicitly states Pickup Junk Dubai does not offer skip hire) | [S] (re-checked 2 Jan 2027) |
| `/blog/illegal-dumping-fines-dubai` (E7) | illegal dumping fine dubai | dumping waste fine dubai [S] | Informational | `/services/debris-removal` | Planned | [S] |
| `/blog/office-and-shop-strip-out-waste-dubai` (E8) | fit out strip out dubai | strip out waste removal [S] | Informational (B2B) | `/services/debris-removal` | Planned | [S] |
| `/blog/site-clean-up-before-handover-dubai` (E9) | construction site clean up before handover dubai | construction handover checklist dubai [S] | Informational (B2B) | `/services/debris-removal` | Planned | [S] |
| `/blog/construction-waste-recycling-dubai` (E10) | construction waste recycling dubai | recycled aggregate dubai [S] | Informational | `/services/debris-removal` | Planned | [S] |
| `/blog/broken-glass-disposal-dubai` (E11) | broken glass disposal dubai | shower screen disposal [S], old window disposal [S] | Informational | `/services/debris-removal` | Planned | [S] |
| `/blog/landscaping-debris-removal-dubai-villa` (E12) | landscaping debris removal | old paving stones disposal [S], garden hardscape removal [S] | Informational | `/services/debris-removal` | Planned | [S] |

### Seasonal articles (owner-requested, 1 Jan 2027)

Intent split verified against [KEYWORD-CANNIBALIZATION.md](KEYWORD-CANNIBALIZATION.md): `disposal` owns waste-stream classification (real vs potted vs artificial vs fairy lights/batteries), `removal` owns physical takedown/wrapping/tower service lifts/office trees, and `pickup` owns comparing January collection channels and booking details.

| URL (ID) | Primary keyword | Secondary keywords | Intent | Target service | Status | Evidence |
|---|---|---|---|---|---|---|
| `/blog/christmas-tree-disposal-dubai` (S1) | christmas tree disposal dubai | real vs artificial christmas tree disposal [S], christmas fairy lights disposal dubai [S] | Informational (waste streams & options) | `/services/garden-waste-removal` | Implemented 1 Jan 2027 (title: Christmas Tree Disposal in Dubai; cites DM 2024 WEEE/organic guidelines, DM Dec 2024 Waste Segregation Guide & LAW18) | [SERP] (checked 1 Jan 2027) |
| `/blog/christmas-tree-removal-dubai` (S2) | christmas tree removal dubai | how to wrap christmas tree needles [S], apartment christmas tree removal dubai [S] | Informational (takedown, wrapping & lift logistics) | `/services/household-junk` | Implemented 1 Jan 2027 (title: Christmas Tree Removal in Dubai; distinct how-to takedown & high-rise/office logistics angle) | [SERP] (checked 1 Jan 2027) |
| `/blog/christmas-tree-pickup-dubai` (S3) | christmas tree pickup dubai | christmas tree collection dubai [SERP], book christmas tree pickup dubai [S] | Informational / pre-conversion (pickup routes & booking) | `/services/garden-waste-removal` | Implemented 1 Jan 2027 (title: Christmas Tree Pickup in Dubai; cites DM 2022 bulky waste announcement & services portal; no unverified 2027 retailer dates/prices) | [SERP] (checked 1 Jan 2027) |
