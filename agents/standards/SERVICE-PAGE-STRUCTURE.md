# Service Page Structure — Commercial Pages

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

All six service pages are generated from the `services` array in `lib/content.ts` by `app/services/[slug]/page.tsx` [AC]. **Change content in `lib/content.ts`, not in the page template.** A new service needs owner confirmation that the business offers it, plus a cannibalisation review.

> **Since 30 Dec 2026** the long-form copy (overview, benefits, limits, steps, use cases, FAQs, related services, CTA) is in `lib/service-details.ts`, one entry per service, and replaces the old `faq` field and the shared "How it works" block. Rendered order: hero → overview → benefits → items and limits → steps → use cases → FAQs → related advice → areas → other services → CTA. Unconfirmed items are worded "ask us first".

## Data fields (per service) [AC]

| Field | Purpose | Rule |
|---|---|---|
| `slug` | URL `/services/{slug}` | Never change once live (see cannibalisation §6) |
| `name` | Short name (cards, breadcrumbs, links) | e.g. "Old furniture removal" |
| `headline` | **H1** and Service schema `name` | Service + "in Dubai", sentence case |
| `seoTitle` | `<title>` (suffix added) | ≤ 60 characters total; primary keyword first |
| `description` | Meta description | 70–160 characters (aim for 120–155); items + "Tell us what…" |
| `lede` | Answer-first intro under the H1 (also Service schema `description`) | 1–2 sentences: what we collect and that we arrange it |
| `short` | Card text, `llms.txt` line | One sentence |
| `focus` | Used in H2s ("{focus} questions", "{focus} across Dubai") | The primary phrase in sentence case |
| `itemsHeading` | H2 for the item list | e.g. "Furniture we collect" |
| `items` | What's included | **Marked PROPOSED in code — owner confirmation outstanding.** Don't add items the business doesn't collect. |
| `spotlight` | Optional H3 + paragraph for a key sub-topic | e.g. "Sofas, beds and mattresses" |
| `related` | Contextual links to other services and articles | Descriptive anchors |
| `faq` | Service FAQs | Only confirmed answers render (`a: null` = hidden) |
| `image` | Hero image key | See image standards |

## Page structure (rendered order) [AC]

1. **Breadcrumbs** (Home › Services › {name}) and BreadcrumbList schema.
2. **H1 = `headline`**, then the **answer-first `lede`**, then the primary CTA ("Request a collection") and WhatsApp.
3. **Hero image** (priority-loaded).
4. **H2 `itemsHeading` — what is included:** the item list, the "if yours isn't listed, ask us" line, the optional **spotlight H3**, and the **`related` links**.
5. **"Helpful to tell us"** panel — process expectations (what, how many, size, where, access).
6. **H2 "How it works"** — the three-step process (shared component).
7. **H2 "{focus} questions"** — confirmed FAQs, plus FAQPage schema.
8. **H2 "{focus} across Dubai"** — chips linking to relevant indexable area pages.
9. **H2 "Other services"** — cards.
10. **CTA band.**

## Content rules

- **Answer first:** the lede must say plainly what the service is and that we collect it in Dubai.
- **Service explanation:** specific items and situations, not generic marketing.
- **Process and expectations:** use only confirmed facts (collection from inside any room and floor, using the service lift; authorised disposal or recycling facilities). Don't promise timing, prices or availability until confirmed.
- **Trust signals available now [AC]:** a real phone/WhatsApp number, clear process, honest FAQs, disposal statement. **Not available** (don't add): reviews, ratings, years in business, licences, insurance, guarantees, photos of real jobs.
- **FAQs:** 2–5 per page; specific to the service; reuse the `confirmed` answers; never fabricate.
- **Contextual links:** to the closest related service (by item ↔ by situation) and to the article answering the informational version of the query.
- **CTA:** "Request a collection" + WhatsApp; no urgency or discount language.
- **Don't duplicate blog content.** A service page can answer a short question in one paragraph and link to the guide. It must not reproduce step-by-step guides.
- **Don't duplicate other service pages.** Overlapping items are fine only when incidental (see cannibalisation §4).

## New and proposed services

Built on 5 Dec 2026 (committed locally, **not deployed**): `/services/renovation-waste-removal` and `/services/garden-waste-removal`, from `confirmed.renovationDebris` and `confirmed.greenWaste` only. Unanswered questions (bags, exclusions, soil, trimming, price) are `null` FAQs, so they stay hidden. Still proposed and **blocked**: `/services/debris-removal` ([strategy Phase 0](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#4-phase-0--prerequisites-before-day-1)). **The debris page must not make licence, permit or compliance claims** until the owner confirms Dubai Municipality registration for construction and demolition waste transport. Primaries: [KEYWORD-URL-MAPPING.md](KEYWORD-URL-MAPPING.md#built-locally-not-deployed-5-dec-2026).

## Adding a new service (only with owner confirmation)

1. Confirm the business offers it, the items and anything specific (e.g. green waste).
2. Run the cannibalisation checklist; add the mapping row.
3. Add the service object to `lib/content.ts`; map it in `KIND_SERVICES` if it suits a property type.
4. Build and verify, complete the checklist, update the registry and changelog.
