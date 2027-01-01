# SEO Project Context — Pickup Junk Dubai

> Project memory. Update whenever a business fact is confirmed or the architecture changes.
> Last reviewed: 1 Jan 2027 (owner answers on flooring, wardrobe dismantling, and debris bags).

## 1. Confirmed business information [AC]

| Fact | Value | Confirmed | Source of truth |
|---|---|---|---|
| Business name | Pickup Junk Dubai | Original site | `lib/site.ts` |
| Domain | pickupjunkdubai.com (canonical host, no www) | Owner, deployment | `lib/site.ts`, `middleware.ts` |
| Phone and WhatsApp | +971 55 356 3316 | Owner, 4 Dec 2026 | `lib/site.ts` |
| Service | Junk removal / collection in Dubai | Original site | `site.description` |
| Customers | Homes (apartments, villas) and offices | Site content | `lib/content.ts` |
| Collection from inside | Any room, any floor, including high-rise apartments, using the building's service lift; customers don't need to bring items outside | Owner, 29 Nov 2026 | `confirmed.insideCollection`, `highRise`, `noNeedToBringOut` |
| Disposal | Everything collected goes to authorised waste disposal or recycling facilities | Owner, 29 Nov 2026 | `confirmed.disposal` |
| Electronics | Collected from homes and offices (TVs, computers, monitors, printers) | Owner, 29 Nov 2026 | `confirmed.electronics` |
| Renovation debris | Collected: all renovation debris, including rubble, tiles, plaster, concrete pieces, broken fixtures, old kitchens and bathrooms, and lifted old carpet, laminate, parquet and vinyl flooring | Owner, 4 Dec 2026 & 1 Jan 2027 (chat answers) | `confirmed.renovationDebris`, `confirmed.flooring` |
| Wardrobe dismantling | Offered: wardrobe dismantling as well as collection | Owner, 1 Jan 2027 (chat answer) | `confirmed.wardrobeDismantling` |
| Renovation debris bags | Supplied: Pickup Junk Dubai supplies bags for renovation debris | Owner, 1 Jan 2027 (chat answer) | `confirmed.debrisBags` |
| Green waste | Collected: garden green waste (cuttings, branches, palm fronds, grass) | Owner, 4 Dec 2026 (chat answer) | `confirmed.greenWaste` (added 5 Dec 2026) |
| Hazardous items | Collected: paint and chemicals, loose batteries, asbestos — handled separately from general junk, transported separately and taken to authorised facilities for that type of waste. Gas cylinders **not** confirmed ("ask us first"). Owner's general statement: "We collect everything with following the precautions" | Owner, 22 Dec 2026 (chat answers) | `confirmed.hazardousItems` (added 22 Dec 2026) |
| Pricing | **Don't mention pricing yet** (owner decision) | Owner, 29 Nov 2026 | — |
| Contact form recipient | Set via the `CONTACT_TO_EMAIL` environment variable (owner's inbox; not published) | Owner, 4 Dec 2026 | Hostinger env vars |

## 2. Services [AC published on site]

Old furniture removal · Appliance removal · Household junk removal · Office clearance · Moving-out clearance · Balcony and garden junk removal. **Built 5 Dec 2026, not deployed:** Renovation waste removal · Garden waste removal.

⚠ The `services` block in `lib/content.ts` is still marked **PROPOSED** in a code comment. The service list and item examples haven't been explicitly confirmed item by item. **Balcony and garden** = outdoor furniture and items, **not** green waste. Green waste was confirmed by the owner on 4 Dec 2026 and is planned for its own page (`/services/garden-waste-removal`, not live).

## 3. Website architecture [AC]

- **Stack:** Next.js 15.5 App Router, React 19, TypeScript strict, plain CSS. Static (SSG) except `/api/contact`. Middleware redirects www → apex.
- **Hosting:** Hostinger "Node.js web app", imported from GitHub `MuhammadKashif10/pickupjunkdubai`, branch `main`. Every push to `main` redeploys (about 2–5 minutes). Hostinger's CDN shows bots a "Checking your browser" page.
- **Content data:**
  - `lib/site.ts` — business details
  - `lib/content.ts` — services, areas, FAQs, `confirmed`
  - `lib/posts.tsx` — blog
  - `lib/images.json` — images
- **SEO plumbing:**
  - `lib/seo.ts` — `pageMeta()`
  - `lib/schema.ts` — JSON-LD
  - `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`
  - `next.config.mjs` — headers
- **Routes:** `/`, `/services` (+6 live; +8 in the local build of 5 Dec 2026), `/areas` (+25), `/blog` (+3 published), `/about`, `/contact`, `/api/contact`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, icons.
- **Indexable URLs:** 21 live (sitemap); 23 in the local build of 5 Dec 2026 (2 new service pages). 19 area pages are `noindex,follow`.
- **UI:** floating call (left) and WhatsApp (right) buttons; phone in the top bar, footer and About page.
- **Contact form:** `/api/contact` emails requests via the Resend HTTP API. It needs the `RESEND_API_KEY` and `CONTACT_TO_EMAIL` env vars on Hostinger, plus optional `CONTACT_FROM_EMAIL`. Without them, the form tells visitors to call or WhatsApp.
- **Audit workspace:** `pickupjunkdubai.com-audit/` (git-ignored).

## 4. SEO constraints (standing owner instructions)

- Don't invent business information, reviews, credentials, addresses, history, prices, service capabilities, disposal methods or local facts.
- Don't change existing URLs; don't create thin or doorway pages or unnecessary pages.
- Don't change the UI/design or branding beyond what a task requires.
- Don't retarget the balcony/garden page to "garden waste".
- Don't invent search volumes, difficulty or rankings; validate with UAE Keyword Planner before volume-based changes.
- Don't push or deploy without the owner's go-ahead.
- Keep secrets (API keys) out of git: `.env*` is ignored except `.env.example` (no values).

## To confirm

| Item | Needed for | Status |
|---|---|---|
| Pricing approach or ranges | Price FAQs, "price" keywords | Owner said don't mention yet |
| How soon collections can happen | "How soon can you collect?" FAQ | Unanswered |
| Whether the customer must be present | FAQ | Unanswered |
| Who books the service lift | FAQ | Unanswered |
| Reply time to requests | Contact FAQ | Unanswered |
| Whether customers can send photos | Contact FAQ | Unanswered |
| Opening hours | Site, schema, GBP | Not provided |
| Public email address | Site, schema | Not provided |
| Business story (who, why, since when) | About page (section hidden until set) | Not provided |
| Real job / team photos | Images, trust | Not provided |
| Service and item list sign-off | Remove the PROPOSED note | Not explicitly confirmed |
| Green waste details: soil, tree trimming offered? | Garden-waste service page (2 FAQs hidden until answered) | Green waste itself confirmed 4 Dec 2026 |
| Real photo of garden green waste | Garden-waste page image (placeholder `02` used) | Not provided |
| DM registration/permit for construction & demolition waste transport (own or partner), disposal receipts | Debris service page, E-cluster articles | **Unanswered — blocks commercial debris claims** |
| Excluded items (hazardous, asbestos, chemicals, paint, gas cylinders, loose batteries, tyres) | C7, A8, C6 articles; service pages | **Partly answered 22 Dec 2026:** paint/chemicals, loose batteries and asbestos are collected (handled separately). Still open: gas cylinders, tyres |
| DM permit/authorisation for hazardous waste and asbestos transport (own or partner) | C6, C7 articles; any hazardous or asbestos claim | **Unanswered.** Dubai Law No. 18 of 2024 regulates who may carry hazardous waste. Until confirmed, articles state only the confirmed collection fact and tell readers suspected asbestos must be removed by an approved specialist; no licence/permit claims |
| Collected or not: AC units, water heaters, gym equipment, glass, artificial grass, hardscape (paving), infested furniture | Remaining planned articles | Owner confirmed lifted carpet, laminate, parquet and vinyl flooring on 1 Jan 2027 (unlocks D5). Still open item by item: AC units, water heaters, gym equipment, glass, artificial grass, hardscape, infested furniture |
| Bags supplied for debris? Dismantling offered (e.g. built-in wardrobes)? | D9, D11, renovation page | **Confirmed 1 Jan 2027:** Pickup Junk Dubai supplies renovation debris bags (unlocks D11) and offers wardrobe dismantling (unlocks D9) |
| Approval of the 30-day content plan | Article production | Pending (plan created 4 Dec 2026) |
| Article publish dates | `date` on 3 posts | Not set |
| Local detail for Business Bay, JLT, Deira, Downtown | Area differentiation | Not provided |
| Google Business Profile URL | `sameAs`, local SEO | Not set up |
| Directory listings | Citations | None recorded |

## 6. Accounts and data access

| Tool | Status |
|---|---|
| GitHub repo | Connected (push from this machine works) |
| Hostinger | Owner's account; env vars `RESEND_API_KEY`, `CONTACT_TO_EMAIL` **to be added by owner** |
| Resend | Owner's account; API key held in local `.env.local` (git-ignored); sending domain not verified (uses onboarding@resend.dev) |
| Google Search Console | Not connected |
| Google Analytics 4 | Not connected |
| PageSpeed Insights API key | None (keyless quota fails) |
| Google Ads / Keyword Planner | Not available |
| Claude SEO plugin | v2.7.1 installed; runtime ready (`/seo doctor` ready: true, 4 Dec 2026); `/seo` skills and agents loaded in sessions from 5 Dec 2026 |
| DataForSEO / SERP API | Not connected (needed for volumes, difficulty and localised SERP checks) |
