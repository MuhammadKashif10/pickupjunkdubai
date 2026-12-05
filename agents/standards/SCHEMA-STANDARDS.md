# Structured Data (Schema.org) Standards

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

All JSON-LD is built in **`lib/schema.ts`** and rendered by **`components/JsonLd.tsx`**, which escapes `<` as `\u003c` [AC]. Never hand-write JSON-LD in a page. Add a builder to `lib/schema.ts`.

## 1. Current implementation [AC, verified on the live site 4 Dec 2026]

| Type | Where | Builder | Notes |
|---|---|---|---|
| `LocalBusiness` + `WebSite` (`@graph`) | Every page (root layout) | `siteGraph()` | `@id` `https://pickupjunkdubai.com/#business` / `#website` |
| `BreadcrumbList` | Every page with breadcrumbs (inside `Crumbs`) | `breadcrumbSchema()` | Mirrors the visible trail; last item has no `item` |
| `Service` | 6 service pages | `serviceSchema()` | `@id` `…/services/{slug}#service`, `provider` → business `@id` |
| `BlogPosting` | 3 published articles | `blogPostingSchema()` | headline = visible title; dates only when set |
| `FAQPage` | Pages with ≥ 1 answered FAQ (inside `FaqSection`) | `faqSchema()` | Answered items only |

**LocalBusiness properties:** name, url, description (`site.description`), logo, image, `areaServed` (City Dubai in the UAE + 25 community `Place`s), `knowsAbout`, `hasOfferCatalog` (6 Offers → Service `@id`s), telephone, ContactPoint (customer service, AE). Email and opening hours appear automatically once they're set in `lib/site.ts` (hours need a structured `openingHoursSpecification` first).

## 2. Rules

1. **Schema must match visible content.** Every value must be shown on the page or the site and be confirmed ([AC]).
2. **One entity, one `@id`.** Reference the business with `{ '@id': BUSINESS_ID }`; never redefine it on other pages. No duplicate LocalBusiness blocks.
3. **One FAQPage per page**, generated only by `FaqSection`. Don't add another FAQ block in a page.
4. **No fake or self-written reviews or ratings.** No `Review` / `AggregateRating` until there are genuine third-party reviews, and even then self-serving reviews on LocalBusiness don't qualify for rich results.
5. **No unsupported claims:** no `priceRange`, `offers.price`, `openingHours`, `address`, `geo`, `foundingDate`, `award`, `hasCredential` or `sameAs` unless confirmed and visible.
6. **No address.** It's a service-area business with no published address [AC]. Use `areaServed`; never invent `PostalAddress` or `geo`.
7. **FAQ eligibility:** FAQPage is valid schema, but Google shows FAQ rich results mainly for authoritative government and health sites (Google change, Aug 2023). We keep it for machine readability. Never add FAQs just to get markup.
8. **Deprecated or unsuitable types:** don't use `HowTo` (rich result retired). Check the plugin reference `skills/seo-schema/references/deprecated-types-2024-2026.md` before adding a type.
9. **Type choice:** `LocalBusiness` is kept deliberately. No schema.org subtype fits junk removal for both homes and offices exactly. Changing the type needs a documented reason.
10. **Blog dates:** `datePublished` / `dateModified` only from real `date` / `updated` values. Never default to "today".

**Planned changes [S]:** each new service added to `services` in `lib/content.ts` (e.g. the three proposed in the [30-day strategy](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#4-phase-0--prerequisites-before-day-1)) automatically gets a `Service` block and joins `hasOfferCatalog`. Its `description` must contain only confirmed facts (no licence or compliance claims for debris until confirmed). Articles keep using BlogPosting only; no FAQPage for articles unless the article template gets an FAQ component (code change, owner approval).

## 3. Adding or changing schema

1. Confirm every value is [AC] and visible.
2. Add or change the builder in `lib/schema.ts`; use `absoluteUrl()` for URLs.
3. Build and inspect the JSON-LD on the local server (parse every `<script type="application/ld+json">`).
4. Validate with `/seo schema <url>`, Google's Rich Results Test (https://search.google.com/test/rich-results) and the Schema.org validator (https://validator.schema.org) after deploy.
5. Record it in the [changelog](../memory/SEO-CHANGELOG.md).

## 4. Validation checklist

- [ ] All JSON-LD blocks parse (no syntax errors)
- [ ] No duplicate entity definitions; `@id`s consistent
- [ ] Every value visible and confirmed; no placeholders or `TO CONFIRM`
- [ ] FAQPage only with answered questions, at most one per page
- [ ] No Review / AggregateRating / price / address / hours unless confirmed
- [ ] BreadcrumbList matches the visible breadcrumb
- [ ] Rich Results Test shows no errors (warnings reviewed)
