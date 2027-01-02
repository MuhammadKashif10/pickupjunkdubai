# Content Registry — All Existing and Planned Content

> Project memory. **Check before creating any content.** Update after every publish or change.
> Snapshot of the built site at commit `e49d344`, 4 Dec 2026. "Inlinks" = internal links from main content (excluding header and footer navigation).
> Publication dates: no page has a recorded publish date [AC]. The site was first deployed to Hostinger on 4 Dec 2026, after the first push to GitHub.

## Published — indexable (21)

| Title (H1) | URL | Type | Primary keyword | Intent | Status | Published | Inlinks | Key outbound links | Last reviewed |
|---|---|---|---|---|---|---|---|---|---|
| Junk removal and collection in Dubai | `/` | Home | junk removal dubai | Transactional | Live | Not recorded | 39 | /services, areas, /blog, /contact | 4 Dec 2026 |
| Junk removal services in Dubai | `/services` | Hub | junk removal services dubai | Transactional | Live | Not recorded | 33 | 6 services | 4 Dec 2026 |
| Areas we cover in Dubai | `/areas` | Hub | junk removal areas dubai | Navigational | Live | Not recorded | 34 | 25 areas | 4 Dec 2026 |
| Tips for clearing out | `/blog` | Hub | decluttering tips dubai | Informational | Live | Not recorded | 4 | 3 posts | 4 Dec 2026 |
| About Pickup Junk Dubai | `/about` | About | brand | Trust | Live (story section hidden) | Not recorded | 1 | 6 services, /areas, /contact | 4 Dec 2026 |
| Request a collection | `/contact` | Conversion | book junk collection dubai | Transactional | Live (form emailing pending Hostinger env vars) | Not recorded | 38 | — | 4 Dec 2026 |
| Old furniture removal and disposal in Dubai | `/services/furniture-removal` | Service | old furniture removal dubai | Transactional | Live | Not recorded | 35 | moving-clear-outs, furniture article | 4 Dec 2026 |
| Appliance removal and disposal in Dubai | `/services/appliance-removal` | Service | appliance removal dubai | Transactional | Live | Not recorded | 17 | household-junk | 4 Dec 2026 |
| Household junk removal in Dubai | `/services/household-junk` | Service | household junk removal dubai | Transactional | Live | Not recorded | 10 | appliance-removal | 4 Dec 2026 |
| Office clearance in Dubai | `/services/office-clear-outs` | Service | office clearance dubai | Transactional | Live | Not recorded | 14 | other services | 4 Dec 2026 |
| Moving-out house clearance in Dubai | `/services/moving-clear-outs` | Service | house clearance dubai | Transactional | Live | Not recorded | 30 | furniture-removal, both moving articles | 4 Dec 2026 |
| Balcony and garden junk removal in Dubai | `/services/balcony-and-garden-junk` | Service | balcony and garden junk removal dubai | Transactional | Live | Not recorded | 11 | other services | 4 Dec 2026 |
| Junk removal in Al Barsha | `/areas/al-barsha` | Area | junk removal al barsha | Local | Live | Not recorded | 13 | 3 services, nearby | 4 Dec 2026 |
| Junk removal in Business Bay | `/areas/business-bay` | Area | junk removal business bay | Local | Live (watch: 86.6% similar to JLT) | Not recorded | 10 | 3 services, nearby | 4 Dec 2026 |
| Junk removal in Dubai Marina | `/areas/dubai-marina` | Area | junk removal dubai marina | Local | Live | Not recorded | 10 | 3 services, nearby | 4 Dec 2026 |
| Junk removal in Jumeirah Lake Towers | `/areas/jumeirah-lake-towers` | Area | junk removal jlt | Local | Live (watch) | Not recorded | 12 | 3 services, nearby | 4 Dec 2026 |
| Junk removal in Jumeirah Village Circle | `/areas/jumeirah-village-circle` | Area | junk removal jvc | Local | Live | Not recorded | 10 | 3 services, nearby | 4 Dec 2026 |
| Junk removal in Mirdif | `/areas/mirdif` | Area | junk removal mirdif | Local | Live | Not recorded | 11 | 3 services, nearby | 4 Dec 2026 |
| Moving out? A room-by-room guide to deciding what to keep | `/blog/moving-out-room-by-room-guide` | Article | moving out checklist | Informational | Live | **date not set** | 4 | furniture-removal, moving-clear-outs, /contact | 4 Dec 2026 |
| Clearing out a flat before you hand back the keys | `/blog/clearing-out-before-handing-back-keys` | Article | clearing flat before handover dubai | Informational | Live | **date not set** | 4 | room-by-room guide, moving-clear-outs, /contact | 4 Dec 2026 |
| What to do with furniture you no longer need | `/blog/furniture-you-no-longer-need` | Article | how to dispose old furniture in dubai | Informational | Live | **date not set** | 4 | furniture-removal, moving-clear-outs, dm.gov.ae ×2 | 4 Dec 2026 |

## Area, service and directory pages — live since 30 Dec 2026 (`2cd0d72`)

54 area pages (29 new, 19 rewritten with `noindex` removed, 6 rewritten), all 8 service pages extended, `/areas` rebuilt as a grouped directory. Full URL list: [KEYWORD-URL-MAPPING.md](../standards/KEYWORD-URL-MAPPING.md).

## Other generated files

| URL | Purpose | Status |
|---|---|---|
| `/sitemap.xml` | 21 indexable URLs | Live |
| `/robots.txt` | Allow all except `/api/` | Live |
| `/llms.txt` | AI summary generated from site data | Live |
| `/api/contact` | Form endpoint (POST) | Code live; emailing goes live with commit `e49d344` + Hostinger env vars |

## Built locally — not deployed (5 Dec 2026)

> **Not live.** Committed locally; becomes live only after the owner approves a push (a push deploys). After deploying: check live, then move rows into "Published — indexable" with the real date.

| Title (H1) | URL | Type | Primary keyword | Status | Change | Inlinks (local build) |
|---|---|---|---|---|---|---|
| Renovation waste removal in Dubai | `/services/renovation-waste-removal` | Service (new) | renovation waste removal dubai | Built, not deployed | New page from owner-confirmed facts (`confirmed.renovationDebris`). No licence, permit, bag or price claims | Home (card + item list), services hub, apartment and villa area pages |
| Garden waste removal in Dubai | `/services/garden-waste-removal` | Service (new) | garden waste removal dubai | Built, not deployed | New page from `confirmed.greenWaste`. Soil/trimming FAQs hidden until confirmed. Image is a placeholder (needs a real photo) | Home, services hub, balcony page, villa area pages |
| Junk removal and collection in Dubai | `/` | Home (rebuilt) | junk removal dubai | Built, not deployed | Intro, 8 service cards, "Items we collect", how it works, "Why people call us" (confirmed facts only), areas, "Helpful guides" (published posts only, automatic), 7 FAQs, CTA | — |
| 6 indexable area pages | `/areas/{al-barsha, business-bay, dubai-marina, jumeirah-lake-towers, jumeirah-village-circle, mirdif}` | Area (improved) | junk removal {area} | Built, not deployed | "Collecting in {area}" (public geography), area-specific booking prompt, 1–2 matching guides | — |

Sitemap in the local build: **23** URLs (21 live + the 2 new service pages). Area pages still `noindex`: 19 (unchanged).

## Planned

> **Nothing in this section is published.** Source: [30-DAY-PUBLISHING-CALENDAR.md](../strategy/30-DAY-PUBLISHING-CALENDAR.md) (4 Dec 2026), awaiting owner approval. When an article goes live: move its row to "Published — indexable" with the real publish date, inlinks and outbound links, and record it in the changelog. Never mark an article published before it is live.

### Proposed service pages (Phase 0 — before the articles that link to them)

| Title | Planned URL | Primary keyword | Status | Blocker |
|---|---|---|---|---|
| Renovation waste removal in Dubai | `/services/renovation-waste-removal` | renovation waste removal dubai | **Built 5 Dec 2026, not deployed** (see above) | Open: bags supplied? excluded materials? |
| Debris and construction waste removal in Dubai | `/services/debris-removal` | debris removal dubai | Planned | DM C&D transport registration status; disposal receipts |
| Garden waste removal in Dubai | `/services/garden-waste-removal` | garden waste removal dubai | **Built 5 Dec 2026, not deployed** (see above) | Open: soil? trimming? real photo |

### Planned articles (60)

B4, A9 and D2 reuse the three slugs already in `lib/posts.tsx` (B4 published 16 Dec 2026, D2 published 22 Dec 2026, A9 published 27 Dec 2026). The other 57 are not in the code originally.

| ID | Title | Planned URL | Cluster | Primary keyword | Intent | Plan day | Target service | Status |
|---|---|---|---|---|---|---|---|---|
| A1 | How to Choose a Junk Removal Company in Dubai | `/blog/how-to-choose-a-junk-removal-company-dubai` | Junk Removal Dubai | how to choose a junk removal company in dubai [S] | Commercial investigation | Day 4B | `/` | Published 8 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| A2 | How to Dispose of a Mattress in Dubai | `/blog/how-to-dispose-of-a-mattress-in-dubai` | Junk Removal Dubai | how to dispose mattress in dubai [SERP] | Informational | Day 2B | `/services/furniture-removal` | Published 7 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| A3 | Furniture With Bed Bugs: What to Do Before You Throw It Out | `/blog/furniture-with-bed-bugs-what-to-do-dubai` | Junk Removal Dubai | disposing of furniture with bed bugs [S] | Informational (problem-led) | Day 15B | `/services/furniture-removal` | Blocked (skipped 23 Dec 2026: infested furniture collection needs item-by-item owner confirmation; official DM public-health source still to find) |
| A4 | Clearing a Loved One's Home in Dubai: A Practical Guide | `/blog/clearing-a-loved-ones-home-dubai` | Junk Removal Dubai | deceased estate clearance dubai [S] | Informational | Day 20B | `/services/moving-clear-outs` | Blocked (skipped 25 Dec 2026: remote arrangements and whether customer must be present are unconfirmed; official inheritance/tenancy links still to find) |
| A5 | What Happens to Your Junk After It's Collected in Dubai | `/blog/what-happens-to-your-junk-after-collection-dubai` | Junk Removal Dubai | what happens to junk after collection [S] | Informational | Day 6B | `/` | Published 14 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| A6 | Moving-Out Sale in Dubai: Sell, Donate, Then Clear the Rest | `/blog/moving-out-sale-dubai-sell-donate-clear` | Junk Removal Dubai | moving out sale dubai [SERP] | Informational / commercial | Day 12B | `/services/moving-clear-outs` | Published 21 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: handover guide, moving-clear-outs `related`, /blog, home |
| A7 | Replacing Furniture in a Dubai Holiday Home Between Guests | `/blog/replacing-furniture-in-a-holiday-home-dubai` | Junk Removal Dubai | holiday home furniture replacement dubai [S] | Informational (B2B-leaning) | Day 29B | `/services/furniture-removal` | Published 30 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: B8, A12, furniture-removal `related`, /blog, home |
| A8 | Clearing Out a Villa Garage in Dubai | `/blog/garage-clear-out-dubai-villa` | Junk Removal Dubai | garage clear out dubai [S] | Informational | Day 22B | `/services/household-junk` | Published 26 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: C7, household-junk `related`, balcony-and-garden-junk `related`, /blog, home |
| A9 | Five Signs It's Time to Clear Your Storeroom | `/blog/time-to-clear-your-storeroom` | Junk Removal Dubai | storeroom declutter checklist [S] | Informational | Day 24B | `/services/household-junk` | Published 27 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A8, moving-out-room-by-room-guide, household-junk `related`, /blog, home |
| A10 | Flood-Damaged Furniture in Dubai: What to Keep and What to Clear | `/blog/flood-damaged-furniture-disposal-dubai` | Junk Removal Dubai | flood damaged furniture disposal dubai [S] | Informational (problem-led) | Day 26B | `/services/furniture-removal` | Published 29 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: furniture guide, A2, furniture-removal `related`, /blog, home |
| A11 | How to Prepare for a Junk Pickup | `/blog/how-to-prepare-for-a-junk-pickup` | Junk Removal Dubai | how to prepare for junk removal [S] | Informational (pre-conversion) | Day 17B | `/contact` | Published 24 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A1, A12, B1, B6, /blog, home |
| A12 | Junk Removal in High-Rise Buildings: Service Lifts and Building Rules | `/blog/junk-removal-in-high-rise-buildings-dubai` | Junk Removal Dubai | service lift booking dubai [S] | Informational | Day 9B | `/` | Published 15 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| B1 | How Junk Collection Works in Dubai, Step by Step | `/blog/how-junk-collection-works-dubai` | Dubai Junk Collection | how does junk collection work [S] | Informational (pre-conversion) | Day 7B | `/` | Published 15 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| B2 | Dubai Municipality Bulky Waste Collection: How It Works | `/blog/dubai-municipality-bulky-waste-collection-guide` | Dubai Junk Collection | dubai municipality bulky waste collection [SERP] | Informational / navigational | Day 3A | `/services/furniture-removal` | Published 7 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| B3 | What Counts as Bulky Waste (and What Doesn't) | `/blog/what-is-bulky-waste` | Dubai Junk Collection | what is bulky waste [SERP] | Informational (definition) | Day 29A | `/services/furniture-removal` | Published 29 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: B2, C7, C8, furniture-removal `related`, /blog, home |
| B4 | Planning an Office Clear-Out Without Stopping Work | `/blog/office-clear-out-without-stopping-work` | Dubai Junk Collection | office clearance checklist [S] | Informational (B2B) | Day 11B | `/services/office-clear-outs` | Published 16 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| B5 | How to Dispose of Old Laptops and Computers Securely | `/blog/dispose-old-laptops-and-computers-securely-dubai` | Dubai Junk Collection | how to dispose old laptops securely [S] | Informational | Day 21B | `/services/office-clear-outs` | Published 25 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: B4, C5, office-clear-outs `related`, /blog, home |
| B6 | Clearing a Warehouse or Storage Unit in Dubai | `/blog/how-to-clear-a-warehouse-dubai` | Dubai Junk Collection | warehouse clear out [S] | Informational (B2B) | Day 19B | `/services/office-clear-outs` | Published 24 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: B4, C10, office-clear-outs `related`, /blog, home |
| B7 | Closing a Shop in Dubai: Clearing Fixtures and Stock | `/blog/closing-a-shop-clearing-fixtures-dubai` | Dubai Junk Collection | shop closure clearance dubai [S] | Informational (B2B) | Day 23B | `/services/office-clear-outs` | Published 27 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: B6, C10, office-clear-outs `related`, /blog, home |
| B8 | Clearing a Rental Between Tenants: A Landlord's Guide | `/blog/clearing-a-rental-between-tenants-dubai` | Dubai Junk Collection | landlord clearance between tenants dubai [S] | Informational | Day 25B | `/services/moving-clear-outs` | Published 28 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: handover guide, moving-clear-outs `related`, /blog, home |
| B9 | How to Get Rid of Old Gym Equipment in Dubai | `/blog/how-to-dispose-of-gym-equipment-dubai` | Dubai Junk Collection | gym equipment disposal dubai [S] | Informational | Day 27B | `/services/furniture-removal` | Blocked (skipped 29 Dec 2026: gym equipment collection needs item-by-item owner confirmation) |
| B10 | Outgrown Baby and Kids' Furniture: Reuse, Donate or Dispose | `/blog/outgrown-baby-and-kids-furniture-dubai` | Dubai Junk Collection | what to do with old baby furniture [S] | Informational | Day 28B | `/services/furniture-removal` | Blocked (skipped 29 Dec 2026: no official UAE baby-furniture safety or recall guidance source found) |
| B11 | Balcony Clutter in Dubai: Rules and How to Clear It | `/blog/balcony-clutter-rules-dubai` | Dubai Junk Collection | balcony rules dubai [S] | Informational | Day 30A | `/services/balcony-and-garden-junk` | Blocked (skipped 30 Dec 2026: no official Dubai Municipality page on residential balcony clutter/misuse rules or fines found) |
| B12 | Movers or Junk Removal: Who Takes the Leftovers? | `/blog/movers-or-junk-removal-who-takes-leftovers-dubai` | Dubai Junk Collection | movers vs junk removal [S] | Commercial investigation | Day 14B | `/services/moving-clear-outs` | Published 22 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| C1 | How to Get Rid of Garden Waste in Dubai | `/blog/how-to-get-rid-of-garden-waste-dubai` | Waste Removal | how to get rid of garden waste [SERP] | Informational | Day 1B | `/services/garden-waste-removal` | Written 5 Dec 2026 (committed locally, not deployed) |
| C2 | What Is Green Waste? Examples and What Isn't | `/blog/what-is-green-waste` | Waste Removal | what is green waste [SERP] | Informational (definition) | Day 5B | `/services/garden-waste-removal` | Published 14 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| C3 | Palm Fronds and Palm Tree Waste: How to Dispose of It | `/blog/palm-tree-frond-disposal-dubai` | Waste Removal | palm tree waste disposal [S] | Informational | Day 11A | `/services/garden-waste-removal` | Blocked (skipped 16 Dec 2026: no official source on palm waste) |
| C4 | How to Dispose of Old Artificial Grass | `/blog/how-to-dispose-of-artificial-grass-dubai` | Waste Removal | how to dispose artificial grass [S] | Informational | Day 20A | `/services/balcony-and-garden-junk` | Blocked (skipped 25 Dec 2026: artificial grass collection needs item-by-item owner confirmation; official source still to find) |
| C5 | How to Dispose of Electronic Waste in Dubai | `/blog/how-to-dispose-of-electronic-waste-dubai` | Waste Removal | how to dispose electronic waste in dubai [SERP] | Informational | Day 3B | `/services/appliance-removal` | Published 8 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| C6 | Where to Dispose of Batteries in Dubai | `/blog/where-to-dispose-batteries-dubai` | Waste Removal | where to dispose batteries in dubai [SERP] | Informational | Day 8B | `/services/appliance-removal` | Published 23 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: C5, C7, appliance-removal `related`, /blog, home |
| C7 | Hazardous Household Waste in Dubai: What Not to Put Out | `/blog/hazardous-household-waste-dubai` | Waste Removal | hazardous household waste dubai [S] | Informational | Day 13B | `/` | Published 23 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: C6, C10, B1, /blog, home |
| C8 | Waste Segregation at Home in Dubai | `/blog/waste-segregation-at-home-dubai` | Waste Removal | waste segregation at home dubai [S] | Informational | Day 23A | `/` | Published 26 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A5, C9, /blog, home |
| C9 | Dubai's Landfill Closures by 2027: What It Means for Residents | `/blog/dubai-landfill-closure-2027` | Waste Removal | dubai landfills closure 2027 [SERP] | Informational (news explainer) | Day 10B | `/` | Published 16 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| C10 | Waste Collection Company or Junk Removal Service: Which Do You Need? | `/blog/waste-collection-company-or-junk-removal-dubai` | Waste Removal | waste removal companies in dubai [SERP] | Commercial investigation | Day 16A | `/` | Published 23 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A1, office-clear-outs `related`, /blog, home |
| C11 | Recycling Centres in Dubai: Where to Take What | `/blog/recycling-centres-in-dubai` | Waste Removal | recycling centres in dubai [S] | Informational | Day 26A | `/` | Published 28 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A5, C8, C9, /blog, home |
| C12 | Dubai's Waste Management Law Explained for Households | `/blog/dubai-waste-management-law-explained` | Waste Removal | dubai waste management law [S] | Informational | Day 18A | `/` | Blocked (skipped 24 Dec 2026: `dlp.dubai.gov.ae` primary law text inaccessible from this environment) |
| D1 | How to Dispose of Renovation Waste in Dubai | `/blog/how-to-dispose-of-renovation-waste-dubai` | Renovation Removal | how to dispose of renovation waste [SERP] | Informational (pillar) | Day 1A | `/services/renovation-waste-removal` | Written 5 Dec 2026 (committed locally, not deployed) |
| D2 | Before a Renovation: Clear the Space First | `/blog/clear-the-space-before-a-renovation` | Renovation Removal | clear room before renovation [S] | Informational | Day 14A | `/services/household-junk` | Published 22 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| D3 | Replacing Your Kitchen? What to Do With the Old One | `/blog/old-kitchen-removal-what-to-do-dubai` | Renovation Removal | old kitchen cabinets disposal [S] | Informational | Day 5A | `/services/renovation-waste-removal` | Published 14 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| D4 | Bathroom Renovation Waste: Tiles, Sanitaryware and Vanities | `/blog/bathroom-renovation-waste-dubai` | Renovation Removal | bathroom renovation waste [S] | Informational | Day 10A | `/services/renovation-waste-removal` | Published 16 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| D5 | Old Carpet and Flooring Disposal in Dubai | `/blog/old-carpet-and-flooring-disposal-dubai` | Renovation Removal | old carpet disposal dubai [S] | Informational | Day 16B | `/services/renovation-waste-removal` | Published 1 Jan 2027 (in `lib/posts.tsx`, pushed to `main`; lifted flooring confirmed 1 Jan 2027). Inlinks: A10, D1, renovation-waste-removal `related`, /blog, home |
| D6 | Renovating an Apartment in Dubai: Building Rules for Waste | `/blog/apartment-renovation-rules-dubai-waste` | Renovation Removal | apartment renovation rules dubai [S] | Informational | Day 12A | `/services/renovation-waste-removal` | Published 21 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A12, D1, renovation `related`, /blog, home |
| D7 | Post-Renovation Checklist for Dubai Homes | `/blog/post-renovation-checklist-dubai` | Renovation Removal | post renovation checklist dubai [S] | Informational | Day 21A | `/services/renovation-waste-removal` | Published 25 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: D2, D8, renovation-waste-removal `related`, /blog, home |
| D8 | Does Your Renovation Contractor Remove the Debris? | `/blog/does-your-renovation-contractor-remove-debris` | Renovation Removal | renovation contractor debris removal [S] | Commercial investigation | Day 8A | `/services/renovation-waste-removal` | Published 15 Dec 2026 (in `lib/posts.tsx`, pushed to `main`) |
| D9 | Removing Built-In Wardrobes: What to Expect | `/blog/built-in-wardrobe-removal-dubai` | Renovation Removal | built in wardrobe removal [S] | Informational | Day 18B | `/services/renovation-waste-removal` | Published 1 Jan 2027 (in `lib/posts.tsx`, pushed to `main`; wardrobe dismantling confirmed 1 Jan 2027). Inlinks: D2, D3, renovation-waste-removal `related`, /blog, home |
| D10 | Replacing AC Units or Water Heaters: What Happens to the Old Ones | `/blog/old-ac-and-water-heater-disposal-dubai` | Renovation Removal | old ac unit disposal dubai [S] | Informational | Day 27A | `/services/appliance-removal` | Blocked (skipped 29 Dec 2026: AC unit and water heater collection needs item-by-item owner confirmation; official refrigerant rules source still to find) |
| D11 | Bagging Renovation Waste: What Goes Where | `/blog/bagging-renovation-waste-what-goes-where` | Renovation Removal | renovation waste bags [SERP] | Informational | Day 24A | `/services/renovation-waste-removal` | Published 2 Jan 2027 (in `lib/posts.tsx`, pushed to `main`; debris bags supplied confirmed 1 Jan 2027). Inlinks: D1, D4, E3, E6, renovation-waste-removal `related`, `/blog`, home |
| D12 | Declutter Before Selling or Renting Out Your Dubai Home | `/blog/declutter-before-selling-or-renting-dubai` | Renovation Removal | declutter home before selling dubai [S] | Informational | Day 30B | `/services/household-junk` | Published 30 Dec 2026 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A6, D7, household-junk `related`, /blog, home |
| E1 | What Is Construction Debris? Types and How They're Handled | `/blog/what-is-construction-debris` | Debris Removal | what is construction debris [SERP] | Informational (definition) | Day 6A | `/services/debris-removal` | Planned |
| E2 | Construction Waste Disposal in Dubai: The Rules Explained | `/blog/construction-waste-disposal-dubai-rules` | Debris Removal | construction waste disposal dubai [SERP] | Informational (pillar) | Day 2A | `/services/debris-removal` | Blocked (skipped 7 Dec 2026: `/services/debris-removal` not live; DM C&D transport status unconfirmed) |
| E3 | How to Dispose of Rubble, Bricks and Concrete | `/blog/how-to-dispose-of-rubble-dubai` | Debris Removal | how to dispose of rubble [SERP] | Informational | Day 4A | `/services/renovation-waste-removal` | Published 31 Dec 2026 (in `lib/posts.tsx`, pushed to `main`; retargeted to live `/services/renovation-waste-removal`, uses only confirmed `renovationDebris` facts). Inlinks: D1, E4, renovation-waste-removal `related`, /blog, home |
| E4 | How to Dispose of Old Tiles | `/blog/how-to-dispose-of-old-tiles` | Debris Removal | how to dispose old tiles [SERP] | Informational | Day 7A | `/services/renovation-waste-removal` | Published 31 Dec 2026 (in `lib/posts.tsx`, pushed to `main`; retargeted to live `/services/renovation-waste-removal`, uses only confirmed `renovationDebris` facts). Inlinks: D4, D1, E3, renovation-waste-removal `related`, /blog, home |
| E5 | Gypsum Board and False Ceiling Waste: How to Dispose of It | `/blog/gypsum-board-waste-disposal-dubai` | Debris Removal | gypsum board disposal [S] | Informational | Day 19A | `/services/debris-removal` | Planned |
| E6 | Skip Hire or Junk Collection for Renovation Waste? | `/blog/skip-hire-or-junk-collection-dubai` | Debris Removal | skip hire vs junk removal [S] | Commercial investigation | Day 9A | `/services/renovation-waste-removal` | Published 2 Jan 2027 (in `lib/posts.tsx`, pushed to `main`; retargeted to live `/services/renovation-waste-removal`, states Pickup Junk Dubai does not offer skips, no skip prices or unverified permit rules). Inlinks: D1, E3, D11, renovation-waste-removal `related`, `/blog`, home |
| E7 | Illegal Dumping in Dubai: Why It's Risky and What to Do Instead | `/blog/illegal-dumping-fines-dubai` | Debris Removal | illegal dumping fine dubai [S] | Informational | Day 15A | `/services/debris-removal` | Planned |
| E8 | Office and Shop Strip-Out Waste in Dubai | `/blog/office-and-shop-strip-out-waste-dubai` | Debris Removal | fit out strip out dubai [S] | Informational (B2B) | Day 13A | `/services/debris-removal` | Planned |
| E9 | Site Clean-Up Before Handover: A Contractor's Checklist | `/blog/site-clean-up-before-handover-dubai` | Debris Removal | construction site clean up before handover dubai [S] | Informational (B2B) | Day 17A | `/services/debris-removal` | Planned |
| E10 | Construction Waste Recycling in Dubai | `/blog/construction-waste-recycling-dubai` | Debris Removal | construction waste recycling dubai [S] | Informational | Day 22A | `/services/debris-removal` | Planned |
| E11 | Broken Glass and Old Windows: Safe Disposal in Dubai | `/blog/broken-glass-disposal-dubai` | Debris Removal | broken glass disposal dubai [S] | Informational | Day 25A | `/services/debris-removal` | Planned |
| E12 | Landscaping Debris: Removing Old Paving, Stones and Hardscape | `/blog/landscaping-debris-removal-dubai-villa` | Debris Removal | landscaping debris removal [S] | Informational | Day 28A | `/services/debris-removal` | Planned |

### Seasonal articles (owner-requested, published 1 Jan 2027)

| ID | Title | URL | Cluster | Primary keyword | Intent | Target service | Status |
|---|---|---|---|---|---|---|---|
| S1 | Christmas tree disposal in Dubai: real, artificial and lights | `/blog/christmas-tree-disposal-dubai` | Waste Removal | christmas tree disposal dubai [SERP] | Informational (options & waste streams) | `/services/garden-waste-removal` | Published 1 Jan 2027 (in `lib/posts.tsx`, pushed to `main`). Inlinks: C1, C2, S2, S3, `garden-waste-removal` `related`, `/blog`, home |
| S2 | Christmas tree removal in Dubai: wrapping, lifts and clear-out | `/blog/christmas-tree-removal-dubai` | Junk Removal Dubai | christmas tree removal dubai [SERP] | Informational (takedown, wrapping & building/office logistics) | `/services/household-junk` | Published 1 Jan 2027 (in `lib/posts.tsx`, pushed to `main`). Inlinks: A12, S1, S3, `household-junk` `related`, `/blog`, home |
| S3 | Christmas tree pickup in Dubai: options and how to book | `/blog/christmas-tree-pickup-dubai` | Dubai Junk Collection | christmas tree pickup dubai [SERP] | Informational / pre-conversion (comparing pickup routes & booking) | `/services/garden-waste-removal` | Published 1 Jan 2027 (in `lib/posts.tsx`, pushed to `main`). Inlinks: C2, A11, S1, S2, `garden-waste-removal` `related`, `/blog`, home |

Unpublished posts return 404 and appear nowhere until they have a `body` [AC].
