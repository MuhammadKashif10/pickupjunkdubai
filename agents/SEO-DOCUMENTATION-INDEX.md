# SEO Documentation Index — Pickup Junk Dubai

> **The single list of every SEO document in this project.** Created 5 Dec 2026 (documentation audit). Update this file whenever a document is added, renamed or removed.
> Evidence labels used everywhere: **[AC]** actual confirmed · **[SERP]** observed in search results (source and date) · **[S]** suggested/unverified.

## 1. Mandatory reading order for any SEO task

Before creating or optimising any page or article, Claude **must**, in this order (the binding version is [SEO-MASTER-STANDARDS.md §3](standards/SEO-MASTER-STANDARDS.md#3-mandatory-workflow-permanent-rule)):

1. Read [standards/SEO-MASTER-STANDARDS.md](standards/SEO-MASTER-STANDARDS.md).
2. Read the relevant specialist standards (table in §3 below, "When to read").
3. Check [memory/CONTENT-REGISTRY.md](memory/CONTENT-REGISTRY.md): does the content exist or is it planned?
4. Check [standards/KEYWORD-URL-MAPPING.md](standards/KEYWORD-URL-MAPPING.md): who owns the keyword?
5. Check [standards/KEYWORD-CANNIBALIZATION.md](standards/KEYWORD-CANNIBALIZATION.md) and run its checklist.
6. Follow the right structure: [CONTENT-ARTICLE-STRUCTURE.md](standards/CONTENT-ARTICLE-STRUCTURE.md) or [SERVICE-PAGE-STRUCTURE.md](standards/SERVICE-PAGE-STRUCTURE.md).
7. Complete [standards/CONTENT-QUALITY-CHECKLIST.md](standards/CONTENT-QUALITY-CHECKLIST.md).
8. Update the registry, the mapping and [memory/SEO-CHANGELOG.md](memory/SEO-CHANGELOG.md) after implementation.

Also read [memory/SEO-PROJECT-CONTEXT.md](memory/SEO-PROJECT-CONTEXT.md) for confirmed business facts and the "To confirm" list before writing any copy. For planned articles, the brief in [strategy/30-DAY-PUBLISHING-CALENDAR.md](strategy/30-DAY-PUBLISHING-CALENDAR.md) is the starting point (only after the owner approves the plan).

## 2. Quick routing by task

| Task | Read (in addition to steps 1–8) |
|---|---|
| Write or update a blog article | CONTENT-ARTICLE-STRUCTURE, AEO-GEO-STANDARDS, INTERNAL-LINKING, IMAGE-SEO-STANDARDS, the calendar brief |
| Create or update a service page | SERVICE-PAGE-STRUCTURE, SCHEMA-STANDARDS, INTERNAL-LINKING, LOCAL-SEO-STANDARDS |
| Change titles, meta, headings | KEYWORD-URL-MAPPING, KEYWORD-CANNIBALIZATION, master §5 |
| Area pages (indexable or not) | LOCAL-SEO-STANDARDS, KEYWORD-CANNIBALIZATION (similarity), INTERNAL-LINKING §3 |
| Schema change | SCHEMA-STANDARDS |
| Images | IMAGE-SEO-STANDARDS |
| Keyword research or reprioritising | KEYWORD-RESEARCH, KEYWORD-CLUSTER-MAP, CONTENT-OPPORTUNITY-ANALYSIS |
| Competitor work | COMPETITOR-RESEARCH, COMPETITOR-CONTENT-GAP-ANALYSIS |
| Merge, redirect, noindex or URL change | KEYWORD-CANNIBALIZATION §5–6 (owner approval required) |
| Measuring results | SEO-PERFORMANCE-TRACKING |
| Google Business Profile, citations | LOCAL-SEO-STANDARDS |

## 3. All SEO documents

### Entry points

| File | Location | Purpose | When Claude must read it | Depends on |
|---|---|---|---|---|
| CLAUDE.md | [../CLAUDE.md](../CLAUDE.md) | Project instructions loaded automatically each session; points here; hard rules | Automatically, every session | This index, master standards |
| SEO-DOCUMENTATION-INDEX.md | `agents/` (this file) | Master list, reading order, dependencies | Start of any SEO task | — |
| README.md | [README.md](README.md) | Short folder overview pointing to this index | Optional | This index |

### Standards (`agents/standards/`) — rules and templates

| File | Purpose | When Claude must read it | Depends on |
|---|---|---|---|
| [SEO-MASTER-STANDARDS.md](standards/SEO-MASTER-STANDARDS.md) | Evidence labels, strategy, **mandatory workflow**, plugin commands, technical SEO rules, verification and reporting | **Always first** | All other standards (summarises them) |
| [KEYWORD-RESEARCH.md](standards/KEYWORD-RESEARCH.md) | Research method, UAE targeting, intent classes, keyword evidence, priorities, exclusions, validation sources | Researching or prioritising keywords | Master; cluster map |
| [KEYWORD-URL-MAPPING.md](standards/KEYWORD-URL-MAPPING.md) | Which URL owns which keyword (live, reserved, planned) | Before any new page, title change or retargeting | Registry; cannibalisation; cluster map |
| [KEYWORD-CANNIBALIZATION.md](standards/KEYWORD-CANNIBALIZATION.md) | Detecting and resolving competing URLs; URL protection; checklist | Before any new page, merge, redirect or retargeting | Mapping; registry; changelog |
| [CONTENT-ARTICLE-STRUCTURE.md](standards/CONTENT-ARTICLE-STRUCTURE.md) | Article template (mapped to `lib/posts.tsx`) and the **publishing procedure** for planned articles | Writing or publishing an article | AEO-GEO; internal linking; images; schema; checklist; calendar |
| [SERVICE-PAGE-STRUCTURE.md](standards/SERVICE-PAGE-STRUCTURE.md) | Service page fields (`lib/content.ts`), rendered order, rules, adding a service | Creating or changing a service page | Schema; internal linking; project context |
| [AEO-GEO-STANDARDS.md](standards/AEO-GEO-STANDARDS.md) | Answer-first writing, entity facts, AI discoverability, source credibility | Any copy, FAQ or `llms.txt` change | Project context; schema |
| [INTERNAL-LINKING.md](standards/INTERNAL-LINKING.md) | Hub and spoke model, required links, anchors, orphans, broken links | Adding or changing links; publishing | Mapping; registry |
| [SCHEMA-STANDARDS.md](standards/SCHEMA-STANDARDS.md) | JSON-LD implementation (`lib/schema.ts`), rules, validation | Any structured-data change; new service or article types | Project context (facts) |
| [IMAGE-SEO-STANDARDS.md](standards/IMAGE-SEO-STANDARDS.md) | Filenames, alt, formats, sizes, loading | Adding or replacing images | — |
| [LOCAL-SEO-STANDARDS.md](standards/LOCAL-SEO-STANDARDS.md) | Service-area business, NAP+W, area pages, GBP, citations | Areas, business details, GBP, directories | Project context; internal linking; schema |
| [CONTENT-QUALITY-CHECKLIST.md](standards/CONTENT-QUALITY-CHECKLIST.md) | Mandatory pre-publish checklist (A–I) | **Before publishing anything** | All standards |
| [SEO-PERFORMANCE-TRACKING.md](standards/SEO-PERFORMANCE-TRACKING.md) | What to measure, sources, review cadence, measurement log | Reviews (day 10/20 of the plan), reporting results | Project context §6 (data access) |

### Memory (`agents/memory/`) — project state; update after every change

| File | Purpose | When Claude must read it | Depends on |
|---|---|---|---|
| [SEO-PROJECT-CONTEXT.md](memory/SEO-PROJECT-CONTEXT.md) | Confirmed business facts, architecture, constraints, "To confirm" list, data access | Before writing any copy; before claims | `lib/site.ts`, `confirmed` in `lib/content.ts` (sources of truth) |
| [CONTENT-REGISTRY.md](memory/CONTENT-REGISTRY.md) | Every page: published (indexable, noindex), generated files, planned | Before creating content; after publishing | Mapping |
| [AREA-SOURCES.md](memory/AREA-SOURCES.md) | Source of the place facts on every area page; areas left out and why | Before adding or editing an area page | LOCAL-SEO-STANDARDS |
| [SEO-CHANGELOG.md](memory/SEO-CHANGELOG.md) | Dated history of SEO changes with commits and verification | After every change; when investigating regressions | — |
| [COMPETITOR-RESEARCH.md](memory/COMPETITOR-RESEARCH.md) | Ongoing competitor observations log | Competitor work; before claims comparisons | Gap analysis |

### Strategy (`agents/strategy/`) — plans; **planned, not live**

| File | Purpose | When Claude must read it | Depends on |
|---|---|---|---|
| [30-DAY-SEO-CONTENT-STRATEGY.md](strategy/30-DAY-SEO-CONTENT-STRATEGY.md) | The 30-day plan: method, Phase 0 prerequisites, clusters, cadence, leads, AEO/GEO, distribution | Before any work on the content plan | All strategy files; project context |
| [30-DAY-PUBLISHING-CALENDAR.md](strategy/30-DAY-PUBLISHING-CALENDAR.md) | 60 article briefs (day, keyword, outline, links, CTA, sources, blockers) | Before writing a planned article | Cluster map; mapping; article structure |
| [KEYWORD-CLUSTER-MAP.md](strategy/KEYWORD-CLUSTER-MAP.md) | Five themes, ownership incl. proposed service pages, cannibalisation results, SERP evidence | Keyword decisions for planned content | Mapping |
| [CONTENT-OPPORTUNITY-ANALYSIS.md](strategy/CONTENT-OPPORTUNITY-ANALYSIS.md) | Analysis of the five keyword groups; rejected topics | Changing topics or priorities | Keyword research |
| [COMPETITOR-CONTENT-GAP-ANALYSIS.md](strategy/COMPETITOR-CONTENT-GAP-ANALYSIS.md) | Competitor content types and gaps | Planning new topics | Competitor research |
| [PICKUP-JUNK-DUBAI-30-DAY-SEO-KEYWORD-PLAN.md](strategy/PICKUP-JUNK-DUBAI-30-DAY-SEO-KEYWORD-PLAN.md) (+ `.pdf`) | Owner-facing research report: Google UAE SERP research (5 Dec 2026), five keyword strategies, competitor findings, intent, area plan, day-by-day calendar and all 60 briefs. Generated from the same plan data as the calendar | Presenting or reviewing the plan; checking SERP evidence | Calendar (working briefs), cluster map, mapping |

### Outside `agents/`

| File | Status | Note |
|---|---|---|
| [../README.md](../README.md) | Developer README (not an SEO standard) | Describes code structure, images, contact form. SEO rules live here in `agents/`, not in the README |
| `pickupjunkdubai.com-audit/FULL-AUDIT-REPORT.md` | **Local only, git-ignored** | Historical audit report (4 Dec 2026). Its findings are carried into the changelog; don't treat it as current rules |

## 4. Document dependency map

```
CLAUDE.md ─► SEO-DOCUMENTATION-INDEX ─► SEO-MASTER-STANDARDS
                                         │
         ┌───────────────┬───────────────┼────────────────┬──────────────────┐
   KEYWORD-RESEARCH  KEYWORD-URL-MAPPING ◄─► KEYWORD-CANNIBALIZATION   CONTENT-QUALITY-CHECKLIST
         │               │      ▲                                       (uses all standards)
         ▼               ▼      │
   KEYWORD-CLUSTER-MAP ─► 30-DAY-PUBLISHING-CALENDAR ─► CONTENT-ARTICLE-STRUCTURE ─► AEO-GEO, INTERNAL-LINKING,
   (strategy)              (strategy)                    SERVICE-PAGE-STRUCTURE        SCHEMA, IMAGE, LOCAL
                                                                │
                         SEO-PROJECT-CONTEXT (facts) ◄──────────┘
                         CONTENT-REGISTRY · SEO-CHANGELOG · SEO-PERFORMANCE-TRACKING (records, updated after work)
```

## 5. Maintenance rules

- One topic, one file. Don't create parallel documents; extend the owning file and update this index.
- Every file carries a "Last reviewed" date. Change it when the file is materially edited.
- After documentation changes, check internal links and anchors (all relative links must resolve).
- Strategy files describe **plans**. Status in the registry and mapping decides what is live; never mark planned content as published.
