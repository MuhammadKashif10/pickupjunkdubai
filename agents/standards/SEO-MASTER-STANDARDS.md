# SEO Master Standards — Pickup Junk Dubai

> **Read this file first** before any SEO, content, metadata, schema or page work on this project.
> Last reviewed: 5 Dec 2026 (documentation audit). Full list of documents and reading order: [../SEO-DOCUMENTATION-INDEX.md](../SEO-DOCUMENTATION-INDEX.md).

Website: https://pickupjunkdubai.com · Repo: this folder (Next.js 15 App Router) · Hosting: Hostinger Node.js web app, auto-deploys from GitHub `main`.

---

## 1. Evidence labels (mandatory in every document and report)

| Label | Meaning | Examples |
|---|---|---|
| **[AC]** | **Actual confirmed** information: confirmed by the owner, present in the code or live site, or measured by a tool with a named source. | Phone number, the `confirmed` answers in `lib/content.ts`, a crawl result, a build result |
| **[SERP]** | **Observed in search results**: Google autocomplete, a search results page or a competitor's site. Always give the source and date. Proves a phrase or competitor *exists*, not how big it is. | "junk removal dubai" appeared in Google autocomplete (gl=ae), 29 Nov 2026 |
| **[S]** | **Suggested or unverified**: our judgement, estimate or recommendation. | "This article should target X" |

> **Label history.** The first keyword report (29 Nov 2026, in the conversation history) used `[AC]` to mean "seen in Google autocomplete". In this documentation system those observations are relabelled **[SERP]**. `[AC]` now only means confirmed.

**Never invent** search volumes, keyword difficulty, rankings, traffic, business credentials, prices, service offerings, reviews, ratings, addresses, opening hours or business history. If a fact is unknown, write `TO CONFIRM` and leave it off the live site.

---

## 2. Overall strategy [S, based on the audit of 4 Dec 2026]

1. **The home page owns the head term** "junk removal Dubai" / "junk collection Dubai".
2. **Each service page owns one service phrase.** Each published article owns one informational question. Indexable area pages own "junk removal {area}". See [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md).
3. **No thin or doorway pages.** An area page is indexable only when it has its own written intro. Duplicate or near-duplicate pages stay `noindex,follow`.
4. **Trust beats volume.** Only confirmed facts go on the site. Unconfirmed FAQs stay hidden.
5. **Off-site matters as much as on-site.** [SERP] The results for "junk removal Dubai" are dominated by portals (Property Finder, Dubizzle, Bayut) and news sites. A Google Business Profile, directory listings and reviews are needed alongside on-page work. See [LOCAL-SEO-STANDARDS.md](LOCAL-SEO-STANDARDS.md).
6. **Measure before re-targeting.** Get UAE volumes from Google Keyword Planner and data from Search Console before changing priorities based on how much something is searched. See [SEO-PERFORMANCE-TRACKING.md](SEO-PERFORMANCE-TRACKING.md).
7. **Five keyword themes (owner brief, 4 Dec 2026):** junk removal Dubai, Dubai junk collection, waste removal, renovation removal, debris removal. The plan to grow them is in [../strategy/30-DAY-SEO-CONTENT-STRATEGY.md](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md). It is **planned, awaiting approval**; renovation, debris and green-waste pages need Phase 0 (owner facts in `confirmed`, new service pages) first.

---

## 3. Mandatory workflow (permanent rule)

**This rule applies to every future content session, without exception.** Before creating or optimising any page or article, Claude **MUST**:

1. **Read this file** (SEO-MASTER-STANDARDS.md).
2. **Read the relevant specialist standards** (routing table in [../SEO-DOCUMENTATION-INDEX.md](../SEO-DOCUMENTATION-INDEX.md#2-quick-routing-by-task)), plus [../memory/SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md) for confirmed facts.
3. **Check [../memory/CONTENT-REGISTRY.md](../memory/CONTENT-REGISTRY.md):** does the content already exist, or is it planned (and with which slug and keyword)?
4. **Check [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md):** who owns the keyword (live, reserved or planned)?
5. **Check [KEYWORD-CANNIBALIZATION.md](KEYWORD-CANNIBALIZATION.md)** and run its checklist.
6. **Follow the appropriate content structure:** [CONTENT-ARTICLE-STRUCTURE.md](CONTENT-ARTICLE-STRUCTURE.md) (articles; planned articles also follow their brief in the [calendar](../strategy/30-DAY-PUBLISHING-CALENDAR.md)) or [SERVICE-PAGE-STRUCTURE.md](SERVICE-PAGE-STRUCTURE.md) (service pages). Verify search intent and label the keyword evidence.
7. **Complete [CONTENT-QUALITY-CHECKLIST.md](CONTENT-QUALITY-CHECKLIST.md)**, including the relevant Claude SEO checks (§4) and the build checks (§7).
8. **Update the registry and changelog after implementation** — [content registry](../memory/CONTENT-REGISTRY.md), [keyword mapping](KEYWORD-URL-MAPPING.md) and [changelog](../memory/SEO-CHANGELOG.md).

**No new page or article may be created without steps 3–5.** If a keyword is already owned, improve the owning page instead. If a step can't be completed (missing owner fact, missing official source), stop that item and report it; don't work around it. The final report must state that steps 1–8 were followed, or which one wasn't and why.

---

## 4. Using the Claude SEO plugin (v2.7.1)

Plugin skills load only in a Claude Code session started **after** the install (they were available from 5 Dec 2026). If `/seo` commands are not available, run the same bundled scripts directly (path below), and **say so in the report**. Never claim a skill, agent or external integration was used if it wasn't. Commands below were checked against the installed v2.7.1 skill list on 5 Dec 2026.

| Task | Skill / command | Direct script fallback (`claude-seo run <script>`) |
|---|---|---|
| Runtime health | `/seo doctor` (`/seo setup` to repair) | `claude-seo doctor --json` |
| Full-site audit | `/seo audit https://pickupjunkdubai.com` | `crawl_site.py`, `render_page.py`, `sitemap_discovery.py`, `keyword_discover.py` |
| One page | `/seo page <url>` | `page_checks.py --url <url>` or `--file .next/server/app/<route>.html --base-url <url>` |
| Technical | `/seo technical <url>` | `transport_check.py`, `preload_check.py` |
| Content and E-E-A-T | `/seo content <url>` (also cleans AI-typical phrasing in drafts) | `content_quality.py`, `metadata_template.py` |
| Article brief before writing | `/seo content-brief <topic or url>` (start from the calendar brief) | — |
| Search-intent / page-type mismatch | `/seo sxo <url>` | — |
| Schema | `/seo schema <url>` | — |
| Sitemap | `/seo sitemap <url>` | `sitemap_discovery.py` |
| Images | `/seo images <url>` | `analyze_visual.py` |
| Local | `/seo local <url>`, `/seo maps` (DataForSEO only) | — |
| AI search | `/seo geo <url>`, `/seo agentic <url>` (default mode = audit) | `agentic_check.py` |
| Keywords and clusters | `/seo cluster <seed>` (SERP-overlap clustering; its Audit Mode adds PAA questions, a competitor snapshot and a content-gap matrix), `/seo plan local-service` | `keyword_discover.py` (`--autocomplete` only with the owner's consent; the owner agreed on 4 Dec 2026 for generic seed keywords) |
| Competitor research | `/seo cluster` Audit Mode (competitor snapshot, gaps) and `/seo sxo <url>`; crawl a competitor with `crawl_site.py` | `crawl_site.py`, `render_page.py` |
| Comparison pages ("X vs Y", "alternatives") | `/seo competitor-pages` — **generates comparison pages; not a research tool.** Not used on this site (no competitor-name targeting) | — |
| Google data (GSC, CrUX, GA4, indexing) | `/seo google …` (needs Google API setup — not connected) | `pagespeed_check.py` (needs an API key; the keyless quota fails) |
| Regression monitoring | `/seo drift baseline <url>` before a deploy, `/seo drift compare <url>` after | — |
| Screenshots and mobile | `/seo audit` visual stage | `capture_screenshot.py --viewport mobile` |

- **Script path (Windows):** `bash ~/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/2.7.1/scripts/claude-seo run <script>.py …`. Python 3.14 is at `C:\Users\DELL\AppData\Local\Python\bin`.
- **Audit outputs** go in `pickupjunkdubai.com-audit/` (git-ignored, never deployed). The latest report is `pickupjunkdubai.com-audit/FULL-AUDIT-REPORT.md`.
- **Hostinger** shows automated browsers a "Checking your browser" page. Plugin HTTP scripts get through; headless screenshots may need a second attempt.
- **Do not** pass `--autocomplete` to `keyword_discover.py` or `--ua-matrix` to `agentic_check.py` unless the owner agrees, because they send data to third parties or impersonate bots.

---

## 5. Technical SEO requirements [AC = current implementation]

| Area | Rule | Where in code |
|---|---|---|
| Metadata | Every page uses `pageMeta()`: unique title, meta description 70–160 characters (aim for 120–155 on service and hub pages), absolute canonical, Open Graph and Twitter tags. | `lib/seo.ts` |
| Titles | ≤ 60 characters including the ` — Pickup Junk Dubai` suffix (the home page uses an absolute title). Count `&` as one character. | `pageMeta({ title })`; posts use `seoTitle` |
| Headings | Exactly one H1 per page, then H2 → H3 with no skipped levels. | page files |
| Canonical host | `https://pickupjunkdubai.com`. `www` → apex 301 (middleware), http → https 301 (Hostinger), trailing slash → 308. | `middleware.ts` |
| Indexing | Area pages are indexable only with `indexable: true` **and** an `intro`; the others are `noindex,follow` and left out of the sitemap. Unpublished posts (no `body`) return 404. | `lib/content.ts`, `lib/posts.tsx` |
| Sitemap | Generated: static pages, services, indexable areas, published posts. `lastModified` only from real post dates. | `app/sitemap.ts` |
| robots.txt | Allow all, disallow `/api/`, declare the sitemap. | `app/robots.ts` |
| llms.txt | Generated from the same content, never edited by hand. | `app/llms.txt/route.ts` |
| Rendering | Static (SSG) HTML. Content must be readable without JavaScript. | — |
| Performance | `next/image` only. LCP photo has `priority` (→ fetchpriority high). Logo has `sizes`. CLS must stay at 0. | `components/ui.tsx` |
| Security | Security headers in `next.config.mjs`. No `X-Powered-By`. | `next.config.mjs` |
| Errors | Branded 404 (`noindex`), `error.tsx`, `global-error.tsx`. | `app/` |
| URLs | **Never change an existing URL** without a 301 and the cannibalisation review. | — |

---

## 6. Content, AEO/GEO and local rules (summaries — see the specialist files)

- **Content:** original, useful, written for Dubai residents and offices; no keyword stuffing; no claims that aren't confirmed (no "same-day", "24/7", "free" (except when describing the Dubai Municipality service), prices, "licensed", "insured", "eco-friendly", "we donate/recycle" unless confirmed). See [CONTENT-QUALITY-CHECKLIST.md](CONTENT-QUALITY-CHECKLIST.md).
- **AEO/GEO:** answer first; question-style headings where natural; consistent entity facts across the site, schema and `llms.txt`; cite official sources for third-party facts. See [AEO-GEO-STANDARDS.md](AEO-GEO-STANDARDS.md).
- **Local:** service-area business across Dubai; no address, map pin or hours until confirmed; identical name and phone everywhere. See [LOCAL-SEO-STANDARDS.md](LOCAL-SEO-STANDARDS.md).
- **Business facts** have one source of truth: `lib/site.ts` (name, URL, phone, WhatsApp, email, hours) and `confirmed` in `lib/content.ts`. Reuse them; never retype them.

---

## 7. Verification and reporting rules

Before committing any SEO change:

1. `npm run lint`, `npx tsc --noEmit` and `npx next build` must all pass.
2. Start `npx next start -p 3456` and check the changed pages: title, description, canonical, robots, H1, JSON-LD, internal links and status codes. Run plugin `page_checks.py` on the built HTML.
3. Check that no banned claims (see §6) appear in the visible text.
4. Stop the local server afterwards (port 3456 must be free).
5. Commit with a descriptive message. **Never push without the owner's go-ahead**, because a push to `main` deploys to the live site.
6. After a deploy, check the live site (allow about 2–5 minutes for Hostinger) and record the result in the [changelog](../memory/SEO-CHANGELOG.md).

**Reports must state:** what changed (URLs), what was verified and how, which tools or skills actually ran, what could not be measured (for example PSI, GSC or keyword volumes), and what needs the owner.

---

## 8. Things that need the owner (do not guess)

See the "To confirm" list in [../memory/SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md#to-confirm).

---

## 9. Document index

The complete, maintained list (purpose, location, when to read, dependencies) is [../SEO-DOCUMENTATION-INDEX.md](../SEO-DOCUMENTATION-INDEX.md). Summary:

| File | Use when |
|---|---|
| [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md) | Researching or prioritising keywords |
| [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md) | Before any new page, title change or retargeting |
| [KEYWORD-CANNIBALIZATION.md](KEYWORD-CANNIBALIZATION.md) | Before any new page, merge, redirect or retargeting |
| [CONTENT-ARTICLE-STRUCTURE.md](CONTENT-ARTICLE-STRUCTURE.md) | Writing or updating a blog article |
| [SERVICE-PAGE-STRUCTURE.md](SERVICE-PAGE-STRUCTURE.md) | Writing or updating a service page |
| [AEO-GEO-STANDARDS.md](AEO-GEO-STANDARDS.md) | Answers, FAQs, entity facts, `llms.txt` |
| [INTERNAL-LINKING.md](INTERNAL-LINKING.md) | Adding or changing links |
| [SCHEMA-STANDARDS.md](SCHEMA-STANDARDS.md) | Any structured-data change |
| [IMAGE-SEO-STANDARDS.md](IMAGE-SEO-STANDARDS.md) | Adding or replacing images |
| [LOCAL-SEO-STANDARDS.md](LOCAL-SEO-STANDARDS.md) | Areas, business details, Google Business Profile |
| [CONTENT-QUALITY-CHECKLIST.md](CONTENT-QUALITY-CHECKLIST.md) | Before publishing anything |
| [SEO-PERFORMANCE-TRACKING.md](SEO-PERFORMANCE-TRACKING.md) | Measuring and reporting results |
| [../strategy/30-DAY-SEO-CONTENT-STRATEGY.md](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md) | 30-day content plan (with calendar, cluster map, analyses) |
| [../memory/SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md) | Confirmed facts, architecture, constraints |
| [../memory/COMPETITOR-RESEARCH.md](../memory/COMPETITOR-RESEARCH.md) | Competitor observations |
| [../memory/CONTENT-REGISTRY.md](../memory/CONTENT-REGISTRY.md) | Every existing and planned page |
| [../memory/SEO-CHANGELOG.md](../memory/SEO-CHANGELOG.md) | History of SEO changes |
