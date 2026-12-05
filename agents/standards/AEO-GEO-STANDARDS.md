# AEO and GEO Standards — Answer Engines and Generative Search

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

**AEO** (answer engine optimisation): making content easy to lift as a direct answer (featured snippets, voice and AI answers).
**GEO** (generative engine optimisation): making the business and its content clear, consistent and trustworthy, so AI systems describe it accurately.

**We never promise AI citations, AI Overview inclusion or rankings.** These standards improve clarity and eligibility only.

## 1. Answer-first writing

- The first 1–3 sentences of every page and section answer the question it's about.
- Lead with the fact, then explain ("Yes. We collect from any floor…").
- Keep answers self-contained, so a quoted paragraph still makes sense alone (name the subject, avoid "this/that" without a referent).

## 2. Question-based content

- Use question headings where people actually ask them (from [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md#44-questions-long-tail-and-informational) or the plugin's question discovery).
- FAQ items: one question, one direct answer of 1–3 sentences. Longer explanations go in the page body.
- **Only confirmed answers are published.** An FAQ with `a: null` is hidden from the page and the schema [AC: `FaqSection` in `components/ui.tsx`].

## 3. Entity clarity [AC]

| Fact | Value | Source of truth |
|---|---|---|
| Name | Pickup Junk Dubai | `lib/site.ts` |
| What it is | Junk removal and collection service in Dubai | `site.description` |
| Website | https://pickupjunkdubai.com | `lib/site.ts` |
| Phone / WhatsApp | +971 55 356 3316 | `lib/site.ts` |
| Serves | Homes and offices across Dubai | site copy |
| Collects | Furniture, appliances, electronics, household clutter, office items, moving-out leftovers, balcony and garden items | `services` |
| How | From inside, any room and floor, using the building's service lift | `confirmed.insideCollection` |
| Where items go | Authorised waste disposal or recycling facilities | `confirmed.disposal` |
| Pending (owner-confirmed 4 Dec 2026, **not yet in `confirmed`**) | Renovation debris; garden green waste | [SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md#1-confirmed-business-information-ac) — add to `confirmed` before any page, schema or `llms.txt` mentions them |

Always describe the business with these exact facts. Never add "eco-friendly", "we recycle everything", "free" (about our service), "same-day", "24/7", "licensed" or "insured" unless they're confirmed and added to `confirmed`.

## 4. Brand consistency

- Same name, phone and description on the site, in the schema (`LocalBusiness`), in `/llms.txt`, on the Google Business Profile and in directory listings.
- `llms.txt`, the schema and the pages all read from the same data files, so update the data, not individual pages.
- Before an off-site listing goes live, compare it with the table above.

## 5. Factual accuracy and source credibility

- Business facts: owner-confirmed only, recorded in [SEO-PROJECT-CONTEXT.md](../memory/SEO-PROJECT-CONTEXT.md).
- Third-party facts (e.g. Dubai Municipality): link the **official** page (dm.gov.ae), state its date, tell readers to check current details. News and blog sources are context only; they can't be the sole evidence for a factual claim.
- Never state building rules, permit requirements, fees or parking rules as facts.

## 6. Structured information

- Lists for steps and options, tables for comparisons, definition lists for facts (About page `facts`).
- Consistent headings and the site's breadcrumb trails.
- Structured data per [SCHEMA-STANDARDS.md](SCHEMA-STANDARDS.md): it must match the visible content.

## 7. AI search discoverability [AC: current state]

| Signal | Status |
|---|---|
| Server-rendered HTML (content without JavaScript) | Yes (483 words on the home page without JS — plugin `agentic_check.py`) |
| robots.txt | All crawlers allowed except `/api/`. No AI-specific groups (deliberate: no policy difference). |
| `/llms.txt` | Yes, generated from site data (`app/llms.txt/route.ts`) |
| Sitemap | Yes, 21 URLs |
| Content-Signal line, Markdown versions, WebMCP | Not used (optional; the plugin rates them P1/P2 info) [S] |

Changing the AI-crawler policy (blocking or allowing training) is an owner decision. Don't change it without one.

## 8. Appropriate schema

LocalBusiness (with areaServed, OfferCatalog, ContactPoint), Service, BlogPosting, BreadcrumbList, FAQPage (answered items only). See [SCHEMA-STANDARDS.md](SCHEMA-STANDARDS.md). No schema for content that isn't on the page.

## 9. Trust and authority signals

- **Available now:** real phone/WhatsApp, clear service descriptions, honest FAQs, disposal statement, official-source citations.
- **Needed (owner/off-site):** Google Business Profile, genuine reviews (collected on GBP — never written by us), directory listings, the owner's story on the About page, real job photos, a verified sending domain for email.
- Add each to the site only when it exists and is confirmed.

## 10. Checks

- `/seo geo <url>` and `/seo agentic audit <url>`, or `agentic_check.py <url> --json`.
- Read `/llms.txt` after content changes; it must not say anything the pages don't.
- Search the brand name in Google and AI assistants periodically and record discrepancies in [COMPETITOR-RESEARCH.md](../memory/COMPETITOR-RESEARCH.md) or the changelog. Label them [SERP] with the date; they are not guaranteed results.
