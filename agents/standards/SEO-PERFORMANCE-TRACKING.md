# SEO Performance Tracking

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Created 5 Dec 2026 (documentation audit). **No performance data exists yet [AC]:** Search Console, GA4, Keyword Planner and a PageSpeed API key are not connected ([SEO-PROJECT-CONTEXT.md §6](../memory/SEO-PROJECT-CONTEXT.md#6-accounts-and-data-access)).

## 1. Rules

1. **Only record measured numbers, with source and date.** Label them [AC]. Never estimate traffic, rankings or conversions, and never fill a table cell with a guess. An empty cell or "not measured" is correct.
2. **Don't judge an article or page before it has had time to be crawled and indexed.** Check indexing first, then impressions, then clicks and leads.
3. **Rank checks by hand** (an incognito search) are [SERP] observations: personalised, location-dependent and not repeatable. Record them only with date, location and device, and never report them as "our ranking".
4. Performance findings that change targeting must go through the [cannibalisation review](KEYWORD-CANNIBALIZATION.md) before any page is changed.

## 2. What to track and where it comes from

| Metric | Source (tool) | Status | Frequency once available |
|---|---|---|---|
| Indexing status per URL | Search Console URL Inspection / Pages report; `/seo google` (needs API setup) | **Not connected** | After each publish, then monthly |
| Impressions, clicks, CTR, average position per query and page | Search Console Performance | **Not connected** | Weekly during the 30-day plan, then monthly |
| Shared queries between two URLs (cannibalisation evidence) | Search Console (filter by query, compare pages) | **Not connected** | Monthly |
| Organic sessions and landing pages | GA4; or `/seo posthog` if PostHog is used | **Not connected** | Monthly |
| Leads: contact-form submissions, `tel:` and WhatsApp clicks | GA4 events (needs a code change and owner approval), Resend email count, owner's call/WhatsApp log | **Not set up** | Weekly |
| Core Web Vitals (field) | CrUX via PageSpeed Insights API, `/seo google` | **No API key** (keyless quota fails) | Monthly |
| Core Web Vitals (lab) | Playwright lab run, `pagespeed_check.py` with a key | Lab measured 4 Dec 2026 (CLS 0) | After template or image changes |
| Search volumes (UAE) | Google Keyword Planner | **Not available** | When the owner exports it |
| On-page regressions | `/seo drift baseline <url>` then `/seo drift compare <url>` | No baseline yet | Baseline before the next deploy; compare after each deploy |
| Local visibility | Google Business Profile Insights; `/seo maps` (DataForSEO only) | GBP not set up | Monthly |
| AI search mentions | `/seo geo <url>` grounding check ([SERP], not guaranteed) | Not run | Quarterly |

## 3. 30-day content plan reviews

As set out in the [strategy §6](../strategy/30-DAY-SEO-CONTENT-STRATEGY.md#6-cadence-and-quality-guardrails):

- **Day 10 and Day 20 reviews:** for every published article, check (a) indexed or not, (b) impressions, (c) the queries it appears for, (d) any query shared with another URL. Record them in the log below.
- If an article appears for another URL's primary keyword, run the cannibalisation checklist before changing anything.
- If an article isn't indexed after 2 weeks: check the sitemap, internal links pointing to it, `robots` and canonical, then request indexing in Search Console.

## 4. Measurement log

Add one row per measurement. Newest first. Leave this table empty until real data exists.

| Date | URL or scope | Metric | Value | Source | Notes |
|---|---|---|---|---|---|
| — | — | — | — | — | No measurements yet: Search Console, GA4 and PSI not connected (5 Dec 2026) |

## 5. Before data exists

- Ask the owner to connect Search Console (domain property for `pickupjunkdubai.com`) and submit `/sitemap.xml`. This is the single most useful step.
- Capture a `/seo drift baseline https://pickupjunkdubai.com` before the next deploy, so regressions can be detected.
- Lead tracking (GA4 events on the form, call and WhatsApp buttons) is a site change: propose it, don't add it without approval.
