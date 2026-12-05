# Competitor Research — Observations Log

> Project memory. Every entry is [SERP] (observed) unless labelled otherwise, with source and date.
> These observations come from a US-based web search tool and Google autocomplete (gl=ae). They are **not** localised Dubai rankings.
> **Never copy competitor claims onto our site.** Our claims must be [AC].
> Last reviewed: 5 Dec 2026 (documentation audit).

## 1. SERP landscape — "junk removal Dubai"

| Date | Observation | Source |
|---|---|---|
| 29 Nov & 4 Dec 2026 | Results dominated by property portals' guides and listicles, plus news; few company homepages | Web search |
| 4 Dec 2026 | Property Finder guide lists junk removal operators | https://www.propertyfinder.ae/blog/junk-removal-services/ |
| 4 Dec 2026 | Dubizzle blog "Top junk removal service companies in Dubai" | https://www.dubizzle.com/blog/property/junk-removal-services-dubai/ |
| 4 Dec 2026 | Bayut guide to getting rid of unwanted items in Dubai | https://www.bayut.com/mybayut/home-junk-removal-dubai |
| 4 Dec 2026 | The National: cost-effective ways to get rid of items; warns of **copycat services with similar names** | https://www.thenationalnews.com/business/money/the-most-cost-effective-way-to-get-rid-of-your-unwanted-items-1.996080 |
| 4 Dec 2026 | Many self-published promo posts (dev.to, hackmd, vocal.media, scrapbox) and Dubizzle classified ads | Web search |
| 4 Dec 2026 | Yellow Pages UAE has a waste-removal category | https://www.yellowpages-uae.com/uae/waste-removal |

**Implication [S]:** inclusion in portal listicles, Dubizzle, directories and a Google Business Profile carries as much weight as on-page work for the head term.

## 2. Named competitors (as described by third parties — unverified)

| Competitor | What sources say | Source, date |
|---|---|---|
| Take My Junk UAE | Social enterprise; free collection of furniture and appliances; featured by Property Finder and Bayut; described with same-day / 24/7 | Property Finder, Bayut (https://www.bayut.com/mybayut/take-my-junk-uae/), 4 Dec 2026 |
| Remove My Junk Dubai | Homes and offices; 24-hour | Dubizzle blog, 4 Dec 2026 |
| Dubai Junk | Residential and commercial | Dubizzle blog, 4 Dec 2026 |
| Fast Junk, Get My Junk UAE | Promotional profiles | about.me, gust.com, 4 Dec 2026 |
| Dubizzle classified operators | Sofa/bed/mattress removal; trucks 1–10 tons; claimed same-day and 7 AM–11 PM | Dubizzle listings, 4 Dec 2026 |

## 3. Common competitor selling points [SERP]

Same-day service, 24/7 availability, free pickup, recycling and donation, truck sizes, "near me". **We use none of these unless the owner confirms them.**

## 4. Public alternative — Dubai Municipality bulky waste

| Date | Observation | Source |
|---|---|---|
| 2020, 2022 (articles) | DM describes its bulky waste disposal service as free; covers used household furniture, electrical appliances and electronics; not available in real estate development zones or free zones; recycling companies screen collected waste | https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/ · https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/ |
| News (various years) | WhatsApp booking, scheduling and early-morning collection; limits for high-rise buildings | Gulf News, Khaleej Times — **not confirmed on dm.gov.ae, so not used on the site** |

## 5. Competitor page structures (to study next) [S]

4 Dec 2026: content-type and gap analysis for the five themes is in [COMPETITOR-CONTENT-GAP-ANALYSIS.md](../strategy/COMPETITOR-CONTENT-GAP-ANALYSIS.md). New observations [SERP, web search 4 Dec 2026]: templated "construction debris removal {community}" promo pages with near-identical text (e.g. on `*.it.com` domains); green-waste results are mostly 2015–2016 news; renovation results are dominated by cleaning companies and contractors; debris results by DM guidelines and a Meydan FZ business guide.


Not yet analysed page by page. Next step: `/seo cluster` Audit Mode (competitor snapshot) or `crawl_site.py` on 2–3 operator sites that appear in a localised UAE SERP, or a manual review (`/seo competitor-pages` only generates comparison pages; it is not a research tool) (service page sections, FAQs, schema, trust signals). Record findings here with URLs and dates.

## 5b. Observations 5 Dec 2026 — Google UAE and page crawl [SERP]

- **Method:** google.com `gl=ae&hl=en&pws=0` (25 queries, searcher outside the UAE — indicative only) and a Playwright crawl of 8 pages. Details and tables: [../strategy/PICKUP-JUNK-DUBAI-30-DAY-SEO-KEYWORD-PLAN.md §4](../strategy/PICKUP-JUNK-DUBAI-30-DAY-SEO-KEYWORD-PLAN.md#4-competitor-research-findings).
- **Recurring domains:** takemyjunkuae.com, junkserviceindubai.com, alphajunkremoving.com, dubaijunkcollection.com, junkremovaldubai24.com, dubaiwaste.com, takemyjunk.services, junkremovalservices.ae; Averda for waste and construction-waste queries; dm.gov.ae on most commercial queries.
- **Home pages:** 990–2,216 words; pattern = services grid, process, why us, areas, latest guides, FAQ (FAQPage), CTA.
- **Area pages:** every area query tested is led by operator area pages (667–1,455 words, 3–5 area FAQs, BreadcrumbList + Service + FAQPage); local claims (parking, lift rules) are unverified.
- **Schema:** LocalBusiness with AggregateRating and many Review items on the operator's own site (junkserviceindubai) — not eligible for review stars; we don't copy it.
- **Claims seen, never copied:** free, same-day, from AED 150/350/400, insured, uniformed, DM-licensed, waste-transfer note in 24h, 92% recycling, customer counts.

## 6. Log format for new entries

`| YYYY-MM-DD | Observation | Source URL or tool |` — label anything that isn't directly observed as [S].
