# 30-Day SEO Content Strategy — Pickup Junk Dubai

> Strategy file. Created 4 Dec 2026. **Status: awaiting owner approval. No article has been written or published.**
> Follows [SEO-MASTER-STANDARDS.md](../standards/SEO-MASTER-STANDARDS.md). Evidence labels: **[AC]** confirmed · **[SERP]** observed in search results (source and date) · **[S]** suggested/unverified.
> Companion files: [30-DAY-PUBLISHING-CALENDAR.md](30-DAY-PUBLISHING-CALENDAR.md) (60 briefs) · [KEYWORD-CLUSTER-MAP.md](KEYWORD-CLUSTER-MAP.md) (ownership) · [CONTENT-OPPORTUNITY-ANALYSIS.md](CONTENT-OPPORTUNITY-ANALYSIS.md) (research per keyword group) · [COMPETITOR-CONTENT-GAP-ANALYSIS.md](COMPETITOR-CONTENT-GAP-ANALYSIS.md).

## 1. Objective

Build sustainable organic visibility in Google UAE for five keyword themes and turn it into qualified enquiries (calls, WhatsApp messages, contact-form requests). **No ranking, traffic or AI-citation outcome is promised or predicted.** Ranking movement for competitive commercial terms typically takes months; 30 days of publishing is a foundation, not a result.

| # | Theme (owner brief) | Observed search phrasing [SERP] | Commercial owner (URL) |
|---|---|---|---|
| 1 | Junk Removal Dubai | junk removal dubai, junk removal in dubai, junk removal dubai municipality, … | `/` (home) — unchanged |
| 2 | Dubai Junk Collection | dubai junk collection, junk collection dubai, dubai junk collection services | `/` (home) — unchanged (secondary "junk collection dubai") |
| 3 | Waste Removal | waste removal dubai, waste collection dubai, garden waste removal dubai, bulky waste removal dubai | Head term reserved (see §5); garden → **proposed** `/services/garden-waste-removal` |
| 4 | Renovation Removal | **"renovation removal" returned no suggestions**; observed: renovation waste removal, renovation debris removal, how to dispose of renovation waste | **Proposed** `/services/renovation-waste-removal` |
| 5 | Debris Removal | debris removal dubai, construction waste removal dubai, construction waste disposal dubai | **Proposed** `/services/debris-removal` |

## 2. Owner decisions recorded on 4 Dec 2026

| Decision | Effect |
|---|---|
| The business collects **all renovation debris** (rubble, tiles, plaster, concrete pieces, broken fixtures, old kitchens and bathrooms) | Themes 4 and 5 can be targeted commercially. Replaces the old exclusion "construction waste / debris removal: not offered". |
| The business collects **garden green waste** (cuttings, branches, palm fronds, grass) | Green-waste keywords can be targeted, on a **new** page. The balcony-and-garden page keeps its current target. |
| Keyword discovery may send generic seed keywords to Google/DuckDuckGo autocomplete | Done 4 Dec 2026 (plugin `keyword_discover.py` + direct gl=ae queries). |
| Plan now, add Keyword Planner volumes later | Every volume/difficulty field is **empty, not estimated**. Re-prioritise when the export arrives. |

These are recorded in [SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md). They are **not yet in `lib/content.ts` `confirmed`**, which is the site's source of truth (CLAUDE.md). Adding them is Phase 0 work.

## 3. Methodology and sources

| Step | What was done (4 Dec 2026) | Output |
|---|---|---|
| Documentation | Read all 12 standards and 4 memory files | Rules applied throughout |
| Autocomplete (plugin) | `keyword_discover.py --autocomplete`, 3 seed batches (junk / waste and garden / renovation, debris and construction), status `ok` | Raw JSON in `pickupjunkdubai.com-audit/raw/kw-plugin-{1,2,3}.json` (local, git-ignored) |
| Autocomplete (UAE) | 93 queries to Google suggest with `gl=ae&hl=en` (themes, materials, question prefixes "how to dispose / where to dispose / how to get rid of") | 399 unique suggestions; relevant ones summarised in [KEYWORD-CLUSTER-MAP.md](KEYWORD-CLUSTER-MAP.md#appendix-serp-evidence-4-dec-2026) |
| Web research | 10 web searches: DM construction-waste rules, green waste, e-waste and batteries, landfill closure / Warsan, skips, renovation permits, competitors' content | Official sources listed in the calendar's source keys |
| Competitors | Portal guides, operator listings, templated promo pages | [COMPETITOR-CONTENT-GAP-ANALYSIS.md](COMPETITOR-CONTENT-GAP-ANALYSIS.md) |
| Cannibalisation | Script over all 60 primaries: uniqueness, clash with 35 owned/reserved keywords, slug collisions, same-day pairing, token similarity | All checks pass; 8 similar pairs reviewed manually ([KEYWORD-CLUSTER-MAP.md §6](KEYWORD-CLUSTER-MAP.md#6-cannibalisation-check-results)) |

**Limits (state them in every report):**
- **No search volume, keyword difficulty, CPC, ranking or traffic data** exists for this project. Autocomplete shows a query is searched, not how often.
- Web search runs from the US, so it is **not** a localised Dubai SERP. SERP features (featured snippets, PAA, local pack) for each keyword were **not observed** — they need a real UAE SERP check (manual incognito with a UAE location, or a SERP API).
- `/seo` skills were not loaded in this session; plugin scripts were run directly.

## 4. Phase 0 — prerequisites before Day 1

Articles in clusters C (green waste), D and E point to service pages that don't exist yet. Publishing them first would send commercial traffic to the home page, which doesn't mention debris or green waste. **Do these first** (each needs owner approval; each is a site change with the full workflow):

| # | Task | Why | Owner input needed |
|---|---|---|---|
| P1 | Add renovation debris and green waste to `confirmed` in `lib/content.ts` | Business facts may only come from there | Exact wording of what is and isn't collected (e.g. asbestos, chemicals, soil excluded?) — **Done 5 Dec 2026** (`confirmed.renovationDebris`, `confirmed.greenWaste`; not deployed) |
| P2 | Create `/services/renovation-waste-removal` | Commercial owner for theme 4 | Items, any limits, whether bags are supplied — **Built 5 Dec 2026, not deployed**; bags and exclusions still open |
| P3 | Create `/services/debris-removal` | Commercial owner for theme 5 | **Whether the business (or its disposal partner) is registered/permitted by Dubai Municipality to transport construction and demolition waste**, and whether disposal receipts are given. DM rules require licensed transporters and a waste manifest ([duty of care](https://www.dm.gov.ae/wp-content/uploads/2021/09/Technical-Guidelines-no.4-Duty-of-Care.pdf)). Do not publish commercial debris claims until answered. |
| P4 | Create `/services/garden-waste-removal` | Commercial owner for green waste; the balcony page stays as is | Items (cuttings, branches, palm fronds, grass, soil?), whether trimming is offered — **Built 5 Dec 2026, not deployed**; soil and trimming still open |
| P5 | Lengthen the handover article's meta description (63 → 70+ characters) | Existing known issue | — |
| P6 | Set real publish `date`s on the 3 published posts | Articles need dates for BlogPosting schema and freshness | Dates |
| P7 | Connect Google Search Console | Only reliable way to measure impressions and queries per article | Owner access |
| P8 | Answer the item questions flagged in briefs (AC units, gym equipment, glass, artificial grass, hardscape, flooring, infested furniture, loose batteries) | 14 briefs depend on them | Yes/no per item |

Service pages follow [SERVICE-PAGE-STRUCTURE.md](../standards/SERVICE-PAGE-STRUCTURE.md); each is added to `services` in `lib/content.ts`, which puts it in the sitemap, `llms.txt`, schema (`hasOfferCatalog`) and the services hub automatically. Proposed primaries are in [KEYWORD-CLUSTER-MAP.md §2](KEYWORD-CLUSTER-MAP.md#2-ownership-commercial-pages).

## 5. Cluster strategy

Five clusters, **12 articles each**, every article with one unique primary keyword and a distinct intent ([KEYWORD-CLUSTER-MAP.md](KEYWORD-CLUSTER-MAP.md)).

| Cluster | Commercial hub | Article role | Lead value [S] |
|---|---|---|---|
| A — Junk Removal Dubai | `/` + item services | Item-disposal how-tos, choosing a provider, situations (estate, garage, holiday homes, high-rise) | High (close to booking) |
| B — Dubai Junk Collection | `/` + moving/office services | How collection works, municipal option, B2B clear-outs, landlords | High for B2B; medium otherwise |
| C — Waste Removal | Proposed garden page, appliance page, home | Green waste, e-waste, hazardous items, Dubai waste system (law, landfills, segregation) | Medium (green waste high); others build topical authority and trust |
| D — Renovation Removal | Proposed renovation page | Homeowner renovation scenarios (kitchen, bathroom, flooring, wardrobes, rules, contractor) | High |
| E — Debris Removal | Proposed debris page | Materials (rubble, tiles, gypsum, glass), rules, skips vs collection, B2B strip-outs and handovers | High (B2B repeat work) |

**Head-term policy:**
- "junk removal dubai" and "junk collection dubai" stay on the home page. Articles support them with links and never use them as titles.
- "waste removal dubai": autocomplete is dominated by waste-management companies, jobs and municipal services (contracted bin collection), a different service. **Reserved; not assigned** until a real UAE SERP check shows whether one-off collection pages rank. Article C10 targets the commercial-investigation variant "waste removal companies in dubai" honestly.
- "renovation removal" has no observed demand. Use it only as a natural phrase on the renovation page, not as a target.

**Existing articles keep their keywords.** The three already-planned posts (office, storeroom, renovation) are included as B4, A9 and D2 with their existing slugs.

## 6. Cadence and quality guardrails

- The brief asks for 2 articles/day. That is achievable only if each article meets [CONTENT-QUALITY-CHECKLIST.md](../standards/CONTENT-QUALITY-CHECKLIST.md) in full. Google's spam policies treat mass-produced, low-value pages as **scaled content abuse**. Quality wins over cadence: if a day's articles aren't ready (missing owner answer or official source), publish one, or none, and move on. **Never pad an article to hit the count.**
- Every article must contain something a generic article can't: Dubai-specific rules with official citations, the confirmed business facts, or owner experience. 14 briefs are marked "Owner knowledge (to supply)".
- Rule-, law- and fee-related statements come only from official sources (dm.gov.ae, dlp.dubai.gov.ae), dated, with "check the current rules" wording. News and portal sources are context only.
- Day order: pillars and observed-demand topics first (days 1–10), then supporting and B2B topics, with seasonal topics placed before their season (flood-damaged furniture before the winter rains).
- Review after day 10 and day 20 with Search Console data (if connected): indexing status, impressions, any query overlap between articles.

## 7. Lead-generation strategy

| Element | Approach |
|---|---|
| Pathway | Search → article (answers the question fully) → contextual link to the matching service page → contact form / WhatsApp / call. Each brief names the service page and CTA. |
| CTA wording | Approved list: Book a Pickup · Schedule a Pickup · WhatsApp Us · Call Now · Contact Us · Arrange Collection. The site's existing buttons say "Request a collection". Changing the shared CTA component is a site-wide change and needs separate approval; inside article text, use the approved phrases. |
| Matching CTA to intent | Informational how-tos: soft CTA after the answer ("If you'd rather not handle it yourself, Book a Pickup"). Commercial investigation (A1, B12, C10, D8, E6): comparison first, then CTA. B2B (B4, B6, B7, E8, E9): "Contact Us" with the details to send. Urgent (A10): "Call Now". |
| Qualification | Each article ends with "what to tell us" (item list, photos, floor, access), which matches the contact form and reduces unqualified enquiries. |
| Honesty | No prices, discounts, "free", "same-day", "24/7", licences or guarantees unless confirmed. Articles about the free municipal service (B2) are deliberate: they build trust and still catch users the service doesn't cover. |
| Measurement | Needs GA4 or Search Console plus form/WhatsApp click tracking. Not connected today; recommend before Day 1. |

## 8. AEO and GEO strategy

Per [AEO-GEO-STANDARDS.md](../standards/AEO-GEO-STANDARDS.md). Each brief lists its AEO and GEO angle.

- **Answer first:** the first 1–3 sentences answer the title question in plain words, so they can be quoted alone.
- **Snippet formats:** definitions (B3, C2, E1), numbered steps (A2, A11, D11), comparison tables (B12, C10, E6), checklists (B4, D7, E9).
- **PAA questions:** each brief's "Questions to answer" become H2/H3 headings or FAQ items. FAQ answers are 1–3 sentences; only confirmed or sourced answers are published (FAQPage schema for answered items only).
- **Entities:** Dubai Municipality, Law No. 18 of 2024, Warsan Waste-to-Energy Centre, Al Qusais landfill, the business's confirmed facts. Name them consistently and link the official source.
- **Facts stay in one place:** business facts come from `lib/site.ts` and `confirmed`. Any new fact (e.g. debris collection) is added there first, so pages, schema and `llms.txt` stay consistent.
- **No promises:** we improve eligibility and clarity only; AI citation and snippet inclusion are not guaranteed.

## 9. Distribution

| Channel | Recommendation |
|---|---|
| Internal linking | Each article links to its service page and 2–4 related articles ([INTERNAL-LINKING.md](../standards/INTERNAL-LINKING.md)). After publishing, add a link **to** the new article from its service page's `related` list or the closest existing article, so no article is orphaned. Pillars: D1 (renovation), E2 (debris), C1 (garden), B2 (municipal). |
| Google Business Profile | Not set up yet (prerequisite). Once live: one GBP post per week summarising the week's most practical article, with a link and "Book" or "Call" button. Only real photos. No fake offers. |
| Social | Owner's own accounts (if any): share practical articles (garden waste, mattress, e-waste) on Facebook/Instagram; B2B articles (B4, B6, B7, E8, E9) on LinkedIn. Community groups only where self-promotion is allowed, and as helpful answers, not link drops. |
| WhatsApp | Send the relevant article to customers who ask the question (e.g. "how should I bag the debris?" → D11). |
| Not allowed | Paid links, link exchanges, PBNs, mass directory or "guest post" spam, AI-spun syndication, posting the same article on dev.to/hackmd-type sites (a pattern competitors use, see the gap analysis). |

## 10. Implementation priorities

1. **Approval** of this plan (topics, slugs, order).
2. **Phase 0** (P1–P4 especially): owner answers, then the three service pages.
3. **Days 1–10:** pillars and observed-demand topics in all five clusters.
4. **Days 11–30:** supporting, B2B and seasonal topics, adjusted using the day-10 review.
5. **Keyword Planner export** (any time): add volumes to the cluster map and re-order days 11–30 if needed.

## 11. Missing data and external tool requirements

| Need | Why | Status |
|---|---|---|
| Google Keyword Planner (UAE) export | Volumes and competition for prioritisation | Owner to export later |
| Google Search Console | Indexing, impressions, query overlap, cannibalisation evidence | Not connected |
| GA4 + conversion tracking | Leads per article | Not connected |
| Localised UAE SERP check (manual or SERP API) | Real competitors, SERP features (snippets, PAA, local pack) per keyword | Not done; web search is US-based |
| Competitor page-by-page review | Structure, schema and internal links of the top 3 operator sites | Not done (sites not fetched); see gap analysis |
| PageSpeed Insights API key | CWV checks after new pages | Not available |
| Owner answers | Section 4 (P1–P8) and the "To confirm" list | Pending |

## 12. Approval gate

**Stop here.** Article production starts only after the owner approves this plan. Changes to topics, order or keyword ownership are made in the calendar first; then the cluster map, mapping and registry are updated to match (one primary keyword per URL everywhere).
