# Internal Linking Standards

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

## 1. Hub and spoke model [AC: current architecture]

```
Home (/) ──► Services hub (/services) ──► 6 service pages
   │                                         │  ▲
   │                                         ▼  │ (related links, both ways)
   ├──► Areas hub (/areas) ──► area pages ◄── "{focus} across Dubai" chips (indexable areas only)
   │                                         ▲
   └──► Blog hub (/blog) ──► articles ───────┘ (articles link to their owning service)
Header/footer: Services, Areas, About, Blog, Contact on every page.
```

- **Hubs** list every child page (`/services` all services; `/areas` all 25 areas; `/blog` all published posts).
- **Spokes** link back up (breadcrumbs) and across to related spokes.

## 2. Required links

| From | To | Rule |
|---|---|---|
| Every service page | ≥ 1 related service; the article for its informational query (if one exists); `/contact` | Via `related` and the CTA |
| Every article | Its owning service page (≥ 1); ≥ 1 related article where relevant; `/contact` | In-body `<Link>` with a descriptive anchor |
| Every indexable area page | 3 relevant services; nearby areas; `/contact` | Generated (`servicesForArea`, `nearby`) |
| Home | Services hub, priority areas, blog, contact | Generated |
| About | All services, areas hub | Generated |

**Current service ↔ article links [AC, snapshot 4 Dec 2026]:**
- furniture-removal → `/blog/furniture-you-no-longer-need`, moving-clear-outs
- moving-clear-outs → both moving-out articles, furniture-removal
- appliance-removal ↔ household-junk
- Every article → its service(s) and the other articles

Gaps [S]: office-clear-outs and appliance-removal have no article yet (household-junk now links to the room-by-room guide; balcony ↔ garden-waste link to each other since 5 Dec 2026). Don't link them to off-topic articles just to add links. The 30-day plan fills these gaps (e.g. B4 → office, C5 → appliance, B11 → balcony) once published.

**Implemented 5 Dec 2026 (local build, not deployed) [AC]:** home → all 8 services (cards and "Items we collect"), 6 areas and the published guides ("Helpful guides", updates automatically); renovation → household junk and appliances; household junk → room-by-room guide; area pages → 1–2 guides matching their property type (apartments: handover and room-by-room guides; villas: furniture and room-by-room guides). 45 internal links checked, 0 broken.

**Planned content [S]:** every brief in the [calendar](../strategy/30-DAY-PUBLISHING-CALENDAR.md) lists its outgoing links and the planned articles that link to it ("Linked from"; validated 5 Dec 2026: every planned article links to a service page and has at least one planned inbound link). Rules: link only to **live** URLs; links to proposed service pages wait until those pages exist; when an article goes live, add the "Linked from" links in articles already published. Pillars: D1 (renovation), E2 (debris), C1 (garden waste), B2 (municipal service) — each proposed service page should link down to its pillar once both are live.

## 3. Location links

- Service pages link only to **indexable** areas relevant to that service's property types (`areasForService`).
- Area pages link to "nearby" areas (including `noindex` ones; these are useful to visitors and `follow` is kept).
- Don't add long keyword-stuffed lists of areas to body copy or the footer.

## 4. Anchor text

- Descriptive and natural: describe the destination ("old furniture removal", "moving-out house clearance", "room-by-room guide").
- Vary anchors naturally; don't repeat the exact primary keyword in every link.
- Never use "click here"/"read more" alone for in-body links. Card links carry the heading text.
- Anchors must match the destination's intent (don't link "free furniture pickup" to a paid service).

## 5. Orphan-page prevention

- Every indexable URL must have ≥ 1 in-content link from another indexable page, besides the sitemap and navigation.
- Current lowest [AC, 4 Dec 2026 snapshot, main-content links]: each article has 4 inbound links; `/about` has 1 (plus header/footer on every page). Indexable areas have 10–13.
- New posts and areas aren't listed on their hubs until published/indexable, so add their contextual links at publish time.

## 6. Broken-link checks

- After any change: build, then run the local verification script (checks every internal link on 40 routes) or crawl with `crawl_site.py`.
- External links (e.g. dm.gov.ae) are checked with a HEAD/GET request when articles change; replace or remove dead sources.
- When a URL changes (rare, see cannibalisation §6), update every internal link and keep a 301.
