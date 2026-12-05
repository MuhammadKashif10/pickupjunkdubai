# Keyword Cannibalisation — Prevention Rules

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

Cannibalisation means two or more of our URLs compete for the same query **with the same intent**. Search engines then split signals or pick the wrong page.

## 1. How to identify it

Check a candidate page or keyword against every indexable URL in [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md):

1. **Primary keyword clash:** is the keyword already someone's primary? → Stop. Improve that page instead.
2. **Title and H1 overlap:** do two titles or H1s share the same head phrase (e.g. both "Junk Collection Services in Dubai")?
3. **Content overlap:** do item lists, sections or FAQs repeat? The project measures this with 5-word shingle Jaccard similarity (area names masked). **≥ 80% = near-duplicate**; 70–80% = watch.
4. **Search evidence (after launch):** in Search Console, the same query shows impressions for two URLs with alternating positions.
5. **Plugin check:** `keyword_discover.py` outputs `cannibalization_candidates`. Treat them as leads to investigate, not verdicts.

## 2. Comparing competing URLs

For each competing pair, record:

| Question | Evidence |
|---|---|
| Which intent does each page satisfy? | Page type, title, H1, CTA |
| Which has more internal links pointing to it? | Snapshot or crawl `inlinks` |
| Which is indexed and in the sitemap? | `robots` meta, `/sitemap.xml` |
| Which earns impressions or clicks for the query? | Search Console [AC] — not available yet |
| Which has external links? | Backlink data — not available yet |
| How old is each URL, and is it linked externally (GBP, directories)? | Changelog, owner |

## 3. Informational vs transactional intent

| Signal | Transactional (service / area / home) | Informational (article) |
|---|---|---|
| Query shape | "{service} dubai", "{service} company", "near me", "price" | "how to…", "what to do with…", "checklist", "can I…" |
| Page goal | Book a collection | Explain options, then link to the service |
| CTA | Primary, above the fold | Contextual, near the end |
| Example pair | `/services/furniture-removal` (old furniture removal dubai) | `/blog/furniture-you-no-longer-need` (how to dispose old furniture in dubai) |

**An article may mention the service, but must not try to rank for the service's booking query.** A service page may answer short questions, but must not reproduce the article's guide.

## 4. Overlapping service and article content (known pairs)

| Pair | Risk | Resolution in place [AC] |
|---|---|---|
| `/`, `/services`, `/services/household-junk` | Same head term (fixed Phase A) | Home = junk removal dubai; hub = services list; household = household junk |
| `/services/furniture-removal` vs `/services/moving-clear-outs` | Sofas, beds and mattresses on both | Furniture = **by item**; moving = **by situation**; they link to each other |
| `/services/moving-clear-outs` vs `/blog/moving-out-room-by-room-guide` and `/blog/clearing-out-before-handing-back-keys` | Moving out | The service books; the articles guide and link to the service |
| `/services/furniture-removal` vs `/blog/furniture-you-no-longer-need` | Old furniture | The article targets "how to dispose…" and links to the service |
| `/services/appliance-removal` vs `/services/household-junk` | Small kitchen appliances | Appliance page owns appliances; household owns clutter |
| `/services/office-clear-outs` vs `/services/furniture-removal` | Desks and chairs | Office owns office clearance; furniture stays about homes |
| Business Bay vs JLT area pages | 86.6% similar | **Watch** — needs owner-provided local detail |
| Deira / Downtown vs Business Bay | 87–90% similar | Resolved 4 Dec 2026: Deira and Downtown made `noindex,follow` |

**Planned pairs (from the 30-day plan, not live yet) [S]** — resolutions to keep when building them; full list in [KEYWORD-CLUSTER-MAP.md §6](../strategy/KEYWORD-CLUSTER-MAP.md#6-cannibalisation-check-results):

| Pair | Risk | Planned resolution |
|---|---|---|
| `/services/renovation-waste-removal` (built 5 Dec 2026, not deployed) vs proposed `/services/debris-removal` | Highest: "renovation debris" fits both | Renovation page = homeowners clearing renovation leftovers, including rubble, tiles and plaster [AC]; debris page (blocked) = contractors and construction/demolition waste. Google UAE, 5 Dec 2026: "debris removal dubai" returns general junk operators, "construction waste removal dubai" returns licensed waste firms [SERP]. **Re-check before building the debris page; if the SERPs match, keep one page** |
| `/services/garden-waste-removal` (built 5 Dec 2026, not deployed) vs `/services/balcony-and-garden-junk` | "Garden" on both | Garden-waste page = green waste (cuttings, branches, palm fronds, grass); balcony page = outdoor furniture and items (unchanged, never retargeted). The two pages link to each other with distinct anchors |
| Planned C5 (e-waste article) vs `/services/appliance-removal` | E-waste | Article = "how to dispose electronic waste in dubai"; appliance page keeps the commercial "e-waste disposal dubai" |
| Planned A2 (mattress article) vs `/services/furniture-removal` | Mattress | Article = "how to dispose mattress in dubai"; service keeps "mattress disposal dubai" |
| Planned B2 (municipal guide) vs `/blog/furniture-you-no-longer-need` | Municipal option | B2 = how to request the municipal service; the private-vs-municipal comparison stays in the furniture article (decided 29 Nov 2026) |
| Home vs "dubai junk collection" | Same Google UAE results as "junk removal dubai" [SERP, 5 Dec 2026] | One URL (home) for both; never create a separate junk-collection page |
| Planned E3, E4, D11 vs the renovation page | Rubble, tiles, bags | Retargeted to the renovation page on 5 Dec 2026; articles keep informational primaries ("how to dispose of rubble", "how to dispose old tiles", "renovation waste bags"); the service page keeps "renovation waste removal dubai" |
| Planned D1 vs planned E2 | Renovation vs construction waste disposal | D1 = homeowners; E2 = rules for contractors and building works |

## 5. Resolving competing pages — decision rules

| Situation | Action |
|---|---|
| Same intent, one page clearly stronger, other has no unique value | **Consolidate**: merge useful content into the stronger page, then **301** the weaker URL (only after §6) |
| Same topic, different intents | **Differentiate**: retarget titles, H1s and sections to their own intent; link between them |
| Near-duplicate templated pages (areas) with no unique facts | **Retain but `noindex,follow`** until unique content exists |
| Overlap is incidental (a few shared items) | **Retain**; clarify ownership in the mapping |
| Thin page with an established URL and no unique value, and no near replacement | Improve it; delete (410) only as a last resort with owner approval |
| New page idea overlaps an existing owner | **Don't create it**; add a section to the owning page |

Prefer the least destructive option: differentiate → noindex → consolidate with 301 → remove.

## 6. Protecting established URLs

**Never merge, delete, redirect or change an established URL without reviewing its existing value and evidence.** Before doing so:

1. Record the URL's current status, inlinks, sitemap presence and canonical.
2. Check Search Console (impressions, clicks, links) once connected. If GSC isn't connected, state this in the decision and get owner approval.
3. Check whether the URL is used off-site (GBP, directories, ads, printed material) — ask the owner.
4. Use a **301** to the closest equivalent page (never to the home page by default), update every internal link and the sitemap, and keep the redirect permanently.
5. Record the change in the [changelog](../memory/SEO-CHANGELOG.md), the [mapping](KEYWORD-URL-MAPPING.md) and the [registry](../memory/CONTENT-REGISTRY.md).

URLs in this project have not been changed since the initial commit. Keep it that way unless there is a documented reason.

## 7. Cannibalisation audit checklist

Run before any new page, retargeting, merge or redirect, and quarterly:

- [ ] The proposed primary keyword is not another URL's primary in the mapping
- [ ] Title and H1 head phrases are unique across indexable pages (snapshot check)
- [ ] Intent is classified (transactional / informational) and matches the page type
- [ ] Item lists and FAQs don't duplicate another page's beyond incidental overlap
- [ ] Similarity check on templated pages is < 80% (area pages)
- [ ] The new or changed page links to the related owner page with a descriptive anchor
- [ ] Search Console reviewed for shared queries (when available) — or noted as unavailable
- [ ] Mapping, registry and changelog updated
