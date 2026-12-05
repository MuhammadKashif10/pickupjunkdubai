# Keyword Research — Pickup Junk Dubai

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

**No search volumes, keyword difficulty or rankings exist for this site yet.** No measured tool has been connected (Keyword Planner, Search Console, DataForSEO, Ahrefs, Semrush). Every keyword below is labelled with its evidence.

---

## 1. Methodology

1. **Seed** from the services the site actually offers ([AC], `lib/content.ts`) and from the plugin's `keyword_discover.py` on-site n-grams.
2. **Discover** real phrasings with Google autocomplete set to the UAE (`gl=ae`, `hl=en`). This shows the phrase exists. Label it [SERP] with the date.
3. **Check intent** by looking at the result types (service pages, portals, municipality news) → [SERP].
4. **Exclude** phrases for services the business doesn't offer or a different need (§6).
5. **Validate volume** in Google Keyword Planner (location: United Arab Emirates, or Dubai where available; language: English). Record the result as [AC] with the tool and date. **Required before** changing page targets or area priorities on the basis of volume.
6. **After launch**, use Search Console queries and impressions ([AC]) to confirm or re-map.
7. Record every decision in [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md) and the [changelog](../memory/SEO-CHANGELOG.md).

Autocomplete order is a loose hint, not a measurement. Never turn it into numbers.

---

## 2. UAE and Dubai targeting

- **Market:** Dubai, UAE; English-language searches [AC: site language `en`, locale `en_AE`].
- **Geo modifier:** "Dubai" is in every commercial target. Community modifiers (for example "Dubai Marina") are used only on indexable area pages.
- **Spelling:** UAE English is mixed. Searchers use "junk removal" and "rubbish removal" [SERP]. Use natural British/International spelling in copy ("authorised") and don't stuff in variants.
- **Arabic:** not targeted. The site has no Arabic content [AC]. Any Arabic version would need `hreflang` and a separate decision.

---

## 3. Search intent classes

| Intent | Description | Page type |
|---|---|---|
| **Transactional / local** | Ready to book a collection in Dubai | Home, service pages, indexable area pages, contact |
| **Commercial investigation** | Comparing options: price, reviews, near me, "company" | Home and service FAQs (once answers are confirmed), Google Business Profile |
| **Informational** | How to get rid of X in Dubai, checklists | Blog articles |
| **"Free" / municipality** | Looking for Dubai Municipality's free bulky-waste service | Covered honestly inside the furniture article. **Never claim a free service.** |
| **Navigational (other organisation)** | Municipality phone number, competitor brands | Don't target |
| **Different need** | Selling furniture, movers, scrap dealers, contracted waste management, cleaning | Exclude |

---

## 4. Keywords found

> Research for the five themes (junk removal, junk collection, waste removal, renovation removal, debris removal) was extended on 4 Dec 2026: see [KEYWORD-CLUSTER-MAP.md](../strategy/KEYWORD-CLUSTER-MAP.md) and [CONTENT-OPPORTUNITY-ANALYSIS.md](../strategy/CONTENT-OPPORTUNITY-ANALYSIS.md).

Source for all [SERP] rows: Google autocomplete, gl=ae, hl=en, 29 Nov 2026, unless stated otherwise.

### 4.1 Primary commercial terms
| Keyword | Evidence | Intent |
|---|---|---|
| junk removal dubai | [SERP] top completion for every junk-related seed tried | Transactional |
| junk collection dubai · junk collectors dubai · junk pick up dubai · junk disposal dubai | [SERP] | Transactional |
| junk removal service in dubai | [SERP] | Transactional |
| rubbish removal dubai · rubbish collection dubai · rubbish clearance dubai | [SERP] | Transactional |
| Modifiers: free · municipality · price · near me · now · reviews · reddit | [SERP] | Mixed — see §3 |

### 4.2 Service terms
| Topic | Keywords | Evidence |
|---|---|---|
| Furniture | furniture disposal dubai · furniture removal dubai · old furniture removal / pick up / disposal / collection dubai · furniture collection dubai · sofa disposal / removal / collection dubai | [SERP] |
| Mattress | mattress disposal dubai · mattress recycling dubai · how to dispose old mattress in dubai | [SERP] |
| Appliances | appliance removal dubai · washing machine disposal / removal dubai | [SERP] |
| Office | office clearance dubai | [SERP] |
| House | house clearance dubai · house clearance company dubai | [SERP] |
| Garden | garden waste removal / collection / disposal dubai | [SERP] — green waste; confirmed 4 Dec 2026, reserved for the proposed garden-waste page (not the balcony page) |
| E-waste | e waste dubai · e waste collection / disposal / recycling dubai · how to dispose electronic waste in dubai | [SERP] |
| Bulky waste | bulky waste collection / removal dubai · dubai municipality bulky waste collection | [SERP] |
| Decluttering | declutter service dubai | [SERP] — ambiguous (can mean professional organisers) |

### 4.3 Area terms
| Area | Evidence | Current page status [AC] |
|---|---|---|
| Dubai Marina, Business Bay, JVC ("jvc", "in jvc dubai", "service jvc"), Al Barsha | [SERP] "junk removal {area}" | Indexable |
| Deira ("junk removal near deira") | [SERP] | `noindex` since 4 Dec 2026 (near-duplicate) |
| Palm Jumeirah, Arabian Ranches (also "2"), Dubai Hills, JBR, Motor City, Al Quoz | [SERP] | `noindex` (no unique intro) |
| Mirdif, JLT, Downtown Dubai | No area-specific completion found [SERP] | Mirdif and JLT indexable; Downtown `noindex` |

[S] Several `noindex` areas show more search evidence than indexable ones. **Check all 25 areas in Keyword Planner before changing which are indexable.** Promoting an area still needs a genuine written intro.

### 4.4 Questions (long-tail and informational)
| Question | Evidence | Covered by |
|---|---|---|
| how to dispose old furniture in dubai (also "for free") | [SERP] | `/blog/furniture-you-no-longer-need` |
| how to get rid of furniture in dubai | [SERP] | same |
| how to dispose mattress in dubai | [SERP] | Furniture service, "Sofas, beds and mattresses" section |
| how to dispose electronic waste in dubai | [SERP] | Appliance and office pages, electronics sections (partial) |
| moving out of dubai checklist · moving out process dubai · moving out permit dubai | [SERP] | Room-by-room guide and handover article (permit rules not stated — not verified) |
| dubai municipality furniture disposal (contact number, pick up) | [SERP] | Furniture article (official facts and links only) |
| what is bulky waste · how much is bulky waste collection | [SERP] | Not covered [S] |
| how much does it cost to get rid of junk · junk removal dubai price | [SERP] | **Blocked** — pricing not confirmed |

---

## 5. Prioritisation [S]

Priority = (intent fit × the site can genuinely satisfy it × evidence strength), then the effort needed.

| Priority | Keyword group | Why | Blocker |
|---|---|---|---|
| 1 | junk removal / collection dubai | Head term, home page | Off-site authority (GBP, listings) |
| 1 | old furniture removal / furniture disposal dubai | Strong evidence, core service | — |
| 2 | office clearance dubai · house clearance dubai | Clear commercial intent | — |
| 2 | appliance removal dubai | Core service | — |
| 2 | how to dispose old furniture in dubai | Informational, already covered | — |
| 3 | junk removal {area} | Local intent | Needs volumes and unique local content |
| 3 | price / cost queries | High intent | **Owner must confirm pricing** |
| 4 | e-waste, mattress, bulky-waste questions | Long-tail | Partial coverage exists |

**Five-theme plan (4 Dec 2026):** priorities for waste removal, renovation removal, debris removal, green waste and the 60 planned articles are set in [CONTENT-OPPORTUNITY-ANALYSIS.md](../strategy/CONTENT-OPPORTUNITY-ANALYSIS.md) and the [calendar](../strategy/30-DAY-PUBLISHING-CALENDAR.md) order. Both supersede this table for those topics; re-prioritise all of them together when Keyword Planner data arrives.

---

## 6. Excluded and restricted keywords

| Keyword | Reason |
|---|---|
| garden waste removal dubai on the balcony-and-garden page | That page covers outdoor items. Green waste (confirmed 4 Dec 2026) gets its own proposed page. **Do not retarget the balcony-and-garden page.** |
| construction waste / debris removal (commercial claims) | Collection confirmed by the owner on 4 Dec 2026, but **DM C&D transport status is unconfirmed**: no licence or compliance claims, and commercial pages wait for that answer. Research: [KEYWORD-CLUSTER-MAP.md](../strategy/KEYWORD-CLUSTER-MAP.md) |
| used furniture buyers / sell furniture dubai | Different intent (selling) |
| furniture movers / office furniture movers dubai | Different intent (moving) |
| scrap dealer / scrap rate dubai | Different intent (scrap buying) |
| free junk removal dubai (as a claim) | Business is not confirmed as free; may be mentioned only when describing the municipality service |
| same day / 24/7 / near me now | Only if confirmed; "near me" relies on GBP, not copy |
| competitor brand names | Don't target |

---

## 7. Validation sources

| Source | What it proves | Label | Status |
|---|---|---|---|
| Google autocomplete (gl=ae) | The phrase exists | [SERP] | Used 29 Nov and 4 Dec 2026 (93 queries) |
| Claude SEO `keyword_discover.py --autocomplete` | Phrases and questions exist (Google + DuckDuckGo) | [SERP] | Run 4 Dec 2026 with the owner's consent |
| Web search results (US-based search tool) | Who competes, result types | [SERP] | Used 29 Nov and 4 Dec 2026 |
| Claude SEO `keyword_discover.py` | On-site n-grams and cannibalisation candidates | [AC] (on-site only, no volumes) | Run 4 Dec 2026 |
| Google Keyword Planner (UAE) | Volume ranges | [AC] when recorded | **Not yet run — owner's Google Ads account needed** |
| Google Search Console | Real queries, impressions, positions | [AC] | **Not yet connected** |
| DataForSEO / Ahrefs / Semrush | Volumes, difficulty, SERP data | [AC] | Not available |

When Keyword Planner data arrives, add a "Volume (KP range)" column to §4 with the date. Do not overwrite the [SERP] evidence.
