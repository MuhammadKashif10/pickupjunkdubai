# Blog Article Structure — Template and Rules

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

Articles live in `lib/posts.tsx` as `Post` objects [AC]. A post is **published only when it has a `body`**. Without a body it has no page, no listing and no sitemap entry. The article page (`app/blog/[slug]/page.tsx`) renders the H1, date (if set), table of contents (`toc`), body, related posts and a CTA, and emits BlogPosting JSON-LD.

**Structure follows intent.** Use the elements below where they help the reader. Don't force identical headings or word counts. A short "how do I…" answer may need 500 words; a full checklist may need more.

## Before writing

1. Complete steps 1–6 of the master workflow: registry → mapping → cannibalisation → intent.
2. Write a one-line **brief**: target question, primary keyword, reader, the answer in one sentence, and which service page it should hand off to.
3. Recommended: `/seo content-brief "<topic>"`, starting from the calendar brief for planned articles (or note that it wasn't available).
4. List the facts the article needs. Each must be [AC] (owner-confirmed or from an official source you'll link to). Anything else is general advice phrased as advice, or `TO CONFIRM` and left out.

## Template

| # | Element | Rule | Where in code |
|---|---|---|---|
| 1 | **SEO title + meta description** | `seoTitle` ≤ 60 characters with the suffix; includes the primary keyword naturally. `excerpt` doubles as the meta description: 70–160 characters, says what the reader gets. | `seoTitle`, `excerpt` |
| 2 | **One H1** | The visible headline (`title`). Can be more conversational than `seoTitle`. | `title` |
| 3 | **Direct answer / summary** | The first paragraph answers the core question in 1–3 sentences (AEO). | first `<p>` of `body` |
| 4 | **Introduction** | Why the problem matters to someone in Dubai; who the article is for. Can merge with #3. | `body` |
| 5 | **H2 sections** | One H2 per main step, option or question. Each H2 has an `id` listed in `toc`. Use question-style H2s where readers would ask them. | `<h2 id>` + `toc` |
| 6 | **H3 subsections** | Only under an H2 (e.g. per room, per option). Never skip from H1 to H3. | `<h3>` |
| 7 | **Practical explanation and examples** | Concrete items, steps, situations. No filler. | `body` |
| 8 | **Dubai context (where justified)** | Tenancy handover, building lifts, Dubai Municipality — only with **official sources** linked, the publication date stated, and readers told to check current details. **Never state building rules, permit rules, fees or parking rules as facts.** | `body` |
| 9 | **Lists or tables** | Use when comparing options or listing steps; keep each item self-contained. | `<ul>`, `<ol>`, `<table>` |
| 10 | **Related services + contextual links** | ≥ 1 link to the owning service page with a descriptive anchor; ≥ 1 link to a related article; `/contact` where a booking makes sense. See [INTERNAL-LINKING.md](INTERNAL-LINKING.md). | `<Link>` in `body` |
| 11 | **FAQs (optional)** | Only real, confirmed answers. The article template has **no FAQ component yet** [AC]; FAQ-style content goes in the body as H2/H3 questions. FAQPage schema for articles would need a code change (see [SCHEMA-STANDARDS.md](SCHEMA-STANDARDS.md)). | — |
| 12 | **Conclusion** | One short section or "Which option fits?" summary. | `body` |
| 13 | **CTA** | The page adds the site CTA automatically. In the body, one natural sentence linking to the service or `/contact`. No pressure language. | `body` |
| 14 | **Image** | Cover from `lib/images.json` (`image` key): descriptive alt, WebP. See [IMAGE-SEO-STANDARDS.md](IMAGE-SEO-STANDARDS.md). | `image` |
| 15 | **Schema** | BlogPosting is automatic (headline = visible title, dates only if set, author/publisher = the business). Add `date` (YYYY-MM-DD) when publishing and `updated` after meaningful edits. | `date`, `updated` |

## Search intent alignment

- The article must satisfy an **informational** query. If the best answer is "book us", it belongs on a service page instead.
- Cover the options a fair answer needs (e.g. sell / give away / municipality / collection), not just ours.

## Keyword placement (natural, not forced)

- Primary keyword (or close variant): `seoTitle`, first paragraph, at least one H2 where natural, `excerpt`.
- Secondary keywords: H2/H3 or body where they fit.
- **No stuffing:** never repeat the exact phrase in every heading; no keyword lists; no hidden text.

## Semantic coverage

Include the entities and sub-topics a knowledgeable answer would mention (e.g. for furniture: condition, size, access, lifts, municipality service, charities, marketplaces). Check the plugin's `keyword_discover.py` questions and autocomplete questions in [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md#44-questions-long-tail-and-informational).

## Readability

- Short paragraphs (1–4 sentences); plain words; active voice.
- Sentence-case headings; UK/International spelling ("authorised").
- Scannable lists; bold sparingly for the key term in a list item.

## Originality

- Written for this site; no spun, copied or lightly rewritten competitor text.
- AI-assisted drafts must be fact-checked line by line against [AC] sources and edited for genuine usefulness.
- Don't publish an article that only repeats a service page.

## E-E-A-T and trust

- Only claim what the business does ([AC] in [SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md)).
- Third-party facts: link the official source (e.g. dm.gov.ae), name its date, advise checking current details.
- No invented experience ("we cleared 500 flats"), testimonials, credentials or statistics.

## AEO-friendly formatting

- Answer first, then detail.
- Question headings where readers ask questions.
- Self-contained paragraphs that still make sense when quoted alone.
- Lists for steps and options; tables for comparisons.

## GEO-friendly facts

- Name the business consistently: **Pickup Junk Dubai**.
- State what we do in the same words as the site (collect from inside any room and floor; authorised waste disposal or recycling facilities).
- Prefer specific, verifiable statements over vague ones.

## Publishing steps

1. Add the post object with `body`, `toc`, `seoTitle`, `excerpt`, `image`, `date`.
2. Add links **to** it from the owning service page (`related` in `lib/content.ts`) and from related articles where natural.
3. Build and verify (master §7), complete [CONTENT-QUALITY-CHECKLIST.md](CONTENT-QUALITY-CHECKLIST.md).
4. Update the registry, mapping and changelog.

## Publishing a planned article from the calendar

Only after the owner has approved the [30-day plan](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#12-approval-gate).

1. **Pick** the next brief in day order from [30-DAY-PUBLISHING-CALENDAR.md](../strategy/30-DAY-PUBLISHING-CALENDAR.md). Read its **Blockers / checks** line. If an owner confirmation, an official source or a proposed service page it needs is missing, skip it, note it in the changelog, and take the next ready brief. Never write around a blocker.
2. **Run the master workflow steps 1–5** (the brief does not replace them): registry, mapping, cannibalisation checklist.
3. **Re-verify the research:** reopen every source in the brief (dated 4 Dec 2026), date it again, and drop any that are dead or outdated. News and portal sources are context only. Check the primary keyword in a current search.
4. **Brief → draft:** `/seo content-brief` if available. Follow the template above and the brief's outline and questions. Facts come only from `lib/site.ts`, `confirmed` or official sources.
5. **Code:** if the slug already exists in `lib/posts.tsx` (B4, A9, D2), add the `body` to that object; otherwise add a new post with the brief's slug (never change a slug after publishing). Set `date` to the real publish date.
6. **Links:** add the brief's "Internal links (from this article)" that point to **live** pages only. Then add links **to** the new article from its target service page's `related` list and from the live articles listed under "Linked from".
7. **Verify:** build, local checks, `/seo page` or `page_checks.py`, `/seo content` on the draft; complete the quality checklist.
8. **Records:** move the article's row in the [registry](../memory/CONTENT-REGISTRY.md) from "Planned" to "Published — indexable" (real date, inlinks); move its mapping row from "Planned (not live)" to "Articles" with status `Implemented` and the real title; add a changelog entry.
9. **Deploy only with the owner's go-ahead.** After the live check, record it in the changelog. Request indexing in Search Console once connected ([SEO-PERFORMANCE-TRACKING.md](SEO-PERFORMANCE-TRACKING.md)).
