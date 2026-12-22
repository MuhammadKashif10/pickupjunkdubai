# SEO Changelog

> Project memory. Newest first. Each entry: date · commit · change · affected URLs · verification.
> Git history starts on 4 Dec 2026 (`7977c0b`). Earlier work happened before git was set up and is summarised at the bottom; exact dates weren't recorded except where stated.

## Entry format

```
### YYYY-MM-DD — <short title>  (`<commit>`, pushed: yes/no)
- Change: …
- URLs: …
- Verification: build / local checks / live check (date) / tools used
- Notes: owner decisions, follow-ups
```

---

### 2026-12-22 — Blog listing newest first; home "Latest articles" moved before the closing CTA  (`ded2b98`, pushed: yes, owner go-ahead in chat)

- **Owner request (22 Dec 2026):** blog cards showed oldest first; daily articles should appear first. Home page should show a blog section like the blog page, with only the three most recent, before the footer.
- **Code:** `latestPosts` in `lib/posts.tsx` (published posts sorted by `date` descending; same-day posts newest-added first; undated posts last). `/blog` now uses it, so the newest article is the featured card. New shared `components/PostCard.tsx` (card with topic and date) used by `/blog` and the home page; `lib/blog-cards.ts` holds `toCard`. Home: the "Helpful guides" section (no dates, in file order) is replaced by **"Latest articles"** (3 newest, dated, same card as /blog, "All articles" link), placed after the FAQs and directly before the closing CTA band and footer.
- **Unchanged:** URLs, titles, metadata, schema, sitemap and `llms.txt` (still in file order; order doesn't matter there). Article pages' "related" cards still use `publishedPosts` order.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (71 pages); Playwright at 390 and 1366 px: /blog featured = newest (22 Dec 2026), cards newest first; home shows 3 newest dated cards as the last section before the CTA; 0 horizontal overflow, 0 console errors.
- **Live check (22 Dec 2026, a few minutes after push):** pickupjunkdubai.com home shows "Latest articles" as the last section before the CTA with the 3 newest (22, 22, 21 Dec 2026); /blog features the newest article and lists the rest newest first.

### 2026-12-22 — Owner answers: hazardous items collected (C6, C7 unblocked)  (`ca731df`, pushed: yes, with `ded2b98`)

- **Owner (chat, 22 Dec 2026):** "We collect everything with following the precautions." Follow-up answers: we collect **paint and chemicals, loose batteries and asbestos**; precautions = **we handle them separately** (transported separately, taken to authorised facilities for that type of waste). **Gas cylinders not confirmed** (articles say "ask us first").
- **Code:** `confirmed.hazardousItems` added to `lib/content.ts` (not yet used on any page; no visible change).
- **Records:** SEO-PROJECT-CONTEXT facts table and "To confirm" list updated (excluded items partly answered; new open row: DM authorisation for hazardous/asbestos transport). C6 and C7 moved from skipped to ready in the calendar, registry and mapping.
- **Guardrail for C6/C7:** state the confirmed collection fact only; no permit, licence or "certified" claims; suspected asbestos must be removed by an approved specialist before collection.

### 2026-12-22 — Day 14A & 14B articles: D2 clear the space before a renovation, B12 movers or junk removal (E8, C7 blocked)  (`9fc284f`, pushed: yes, owner go-ahead in chat)

- **Order:** after 12A/12B (published 21 Dec 2026 in `b626b06`), the next briefs are 13A · E8, 13B · C7, 14A · D2, 14B · B12. **E8** stays skipped (debris cluster, recorded 7 Dec 2026). **C7 skipped:** its brief says "Owner to confirm our exclusions list before publishing"; still unanswered. Published **D2** and **B12**.
- **Published:** `/blog/clear-the-space-before-a-renovation` (D2; body added to the existing slug, as the brief says) and `/blog/movers-or-junk-removal-who-takes-leftovers-dubai` (B12), with `date: 2026-12-22`.
- **Sources:** both briefs list only "OWN"; no third-party facts are stated, so no external sources are cited. Business facts used: household junk, furniture and renovation debris collection (`confirmed.renovationDebris`), the moving-clearance items list, `insideCollection`, `disposal`, and the moving page's "tell us your moving date … arrange the collection with you". No timing, price, same-day or photo claims.
- **B12:** no claims about other companies' services (brief blocker): movers' handling of unwanted items is "varies: ask" throughout, including the comparison table. "Can I book junk removal on moving day?" is answered without promising a date.
- **D2:** kept to the pre-renovation clear-out (D1 owns disposal); renovation waste is handed off to D8, D1 and the renovation page.
- **Titles & meta:** D2 "How to Clear a Room Before a Renovation" (59); B12 "Movers vs Junk Removal: Who Takes What?" (59). Descriptions 145 and 143.
- **Links:** In: D8 and household-junk `related` → D2; A6 and moving-clear-outs `related` → B12; home "Helpful guides" and /blog automatically. Out: D2 → furniture guide, household-junk, furniture-removal, D8, D1, renovation page, /contact; B12 → moving-clear-outs, room-by-room guide, A6, A12, handover guide, /contact. D9 link waits (not live).
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (71 pages); local server: both 200, one H1, canonical, no robots restriction, JSON-LD parses; 45 internal links / 0 broken; sitemap 42 URLs incl. both; `/llms.txt` lists both; banned-terms scan clean; Playwright 390 and 1366 px: 0 overflow, 0 console errors (B12 three-column table included). Claude SEO plugin not installed in this cloud session (not run).
- **Images:** D2 keeps its planned `09`, B12 reuses `14`.
- **Live check (22 Dec 2026, a few minutes after push of `9fc284f`):** both URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; live sitemap 42 URLs.

### 2026-12-21 — Day 12A & 12B articles: D6 apartment renovation rules, A6 moving-out sale  (`b626b06`, pushed: yes, owner go-ahead in chat)

- **Order:** after 11B, the next briefs in day order are **12A · D6** and **12B · A6**. Both ready (D6's blocker = no permit/fee facts without an official source; handled as below).
- **Written:** `/blog/apartment-renovation-rules-dubai-waste` (D6), `/blog/moving-out-sale-dubai-sell-donate-clear` (A6), `date: 2026-12-21`.
- **Sources re-opened 21 Dec 2026 [AC, official]:** Dubai Media Office, 13 Aug 2023, "Dubai Municipality launches new service for building self-maintenance permit request" (200: no permit for basic maintenance and painting, incl. non-structural floor altering and interior/exterior painting; self-maintenance permit for minor structural issues, for landowners and firms registered with Dubai BPS); DMCD PDF (200, text extracted locally: v1.0, 22/08/2024; client/waste generator prepares containers and gives access; transport by licensed companies to approved facility). **Could not open:** `dlp.dubai.gov.ae` timed out (LO3 and Administrative Resolution No. 85 of 2019 on decoration works), so neither is cited; Law No. 18 of 2024 link kept as in D1 (200 on 8 Dec 2026). **No official source found for construction working hours/noise** (only news reports with conflicting times), so D6's "Working hours and noise" section states no hours and tells readers to ask building management. D6 says permits for structural work "may" be needed and points readers to their contractor and the authority.
- **A6 (brief source AC, OWN):** SERP for "moving out sale dubai" re-checked 21 Dec 2026 [SERP]: marketplace listings plus moving guides. Sales channels described generically (no platforms named, no endorsements); no price figures. Kept about selling ("moving out checklist" stays with the room-by-room guide). Notice periods not stated; readers told to check their tenancy contract.
- **Business facts used:** `confirmed.renovationDebris`, `insideCollection`/`highRise`, `disposal`. No prices, timing, photos, permits, licence or bag claims. "Licensed" appears only in attributed DM guideline text.
- **Titles & meta:** D6 "Apartment Renovation Rules in Dubai" (55 with suffix); A6 "Moving Out Sale in Dubai: A Timeline" (56). Descriptions 144 and 151.
- **Links:** Out: D6 → A12, D8, D1, renovation page, /contact, DM sources, Law 18; A6 → room-by-room guide, handover guide, B2, furniture guide, moving-clear-outs, /contact. In: A12 and D1 → D6; renovation `related` → D6; handover guide and moving-clear-outs `related` → A6; home "Helpful guides" and /blog automatically. D12 and B12 links wait (not live).
- **Checks:** fresh `npm ci` (old local node_modules was a different project); `npm run lint`, `npx tsc --noEmit`, `npx next build` pass; local server (3456): both 200, one H1, canonical, no robots restriction, JSON-LD parses (LocalBusiness+WebSite, BlogPosting, BreadcrumbList); internal links 25 and 23 / 0 broken; sitemap 40 URLs incl. both; `/llms.txt` lists both; banned-terms scan clean. Claude SEO plugin v2.7.1 scripts run directly: `page_checks.py` 0 findings (45 checks each); `content_quality.py` overall 89 / 90, filler 0, AI-pattern 0. Mobile (390 px) visual check **not run** this session.
- **Images:** D6 reuses `09`, A6 reuses `04`.
- **Live check (21 Dec 2026, about 3 minutes after push of `b626b06`):** both URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; live sitemap 40 URLs.

### 2026-12-16 — Day 10A, 10B & 11B articles: D4 bathroom waste, C9 landfill closures, B4 office clear-out (C3 blocked)  (`4bae894`, pushed: yes, owner go-ahead in chat)

- **Order:** next briefs in day order were 10A · D4, 10B · C9, 11A · C3, 11B · B4. **C3 skipped:** its brief needs an official or academic source on what happens to palm waste ("FIND"). Searches of dm.gov.ae, mediaoffice.ae, u.ae, moccae.gov.ae and wam.ae found only a 2014 federal article on farm waste, which isn't enough. Published **D4**, **C9**, **B4**.
- **Published:** `/blog/bathroom-renovation-waste-dubai` (D4), `/blog/dubai-landfill-closure-2027` (C9), `/blog/office-clear-out-without-stopping-work` (B4; body added to the existing slug, as the brief says), all with `date: 2026-12-16`.
- **Sources re-opened 16 Dec 2026 [AC, official]:** u.ae waste-to-energy page (200: Warsan, Jebel Ali and Hatta landfills closed; Al Qusais and Al Bayadiyah due to close by 2027; landfill elimination by 2041; Warsan up to 6,000 t/day, ~45% of Dubai's waste, 35-year PPP); u.ae waste management page (200: DM Waste Management Department implements the Dubai Integrated Waste Management Strategy 2021–2041); Dubai Media Office 30 Apr 2025 (200: plans to close all landfills by 2027) and 15 Feb 2026 (200: 4.5 million+ tonnes, 62% diverted, goal of eliminating landfill sites by 2041, phase 2 later in 2026); DM sustainability page (200, Jan 2024). C9 states every date with its source and explains how 2027 and 2041 relate (brief blocker: sources disagree, so attributed statements only). GNLAND and ZAWYA not used (context only).
- **D4 (brief source "OWN"):** only `confirmed.renovationDebris` (tiles, rubble, plaster, broken fixtures, old bathrooms) and the renovation page's "old bathroom fittings". Glass collection and bag supply are unconfirmed, so the glass section gives handling advice and says "mention any glass when you arrange the collection", with no claim that we collect it. Tile detail kept short (E4 owns tile disposal; E4/E11 links wait).
- **B4 (brief source "OWN"):** office items and electronics from the live office service page and `confirmed.electronics`; building rules framed as "ask your building management". B5 and E8 links wait.
- **Titles & meta:** D4 "Bathroom Renovation Waste in Dubai" (54); C9 "Dubai Landfill Closure 2027 Explained" (57); B4 "Office Clearance Checklist, Zone by Zone" (60; "office clearance dubai" stays with the service page). Descriptions 152, 147, 156.
- **Links:** In: renovation `related` and D3 → D4; A5 → C9; office-clear-outs `related` and C5 → B4; home "Helpful guides" and /blog automatically. Out: D4 → D3, D8, D1, renovation page, /contact; C9 → A5, C5, B2, /about, /contact, official sources, Law 18; B4 → A12, C5, office page, /contact.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (67 pages); local server: all three 200, one H1, canonical, no robots restriction, JSON-LD parses; 41 internal links / 0 broken; sitemap 38 URLs incl. all three; `/llms.txt` lists all three; banned-terms scan clean; Playwright 390 and 1366 px: 0 overflow, 0 console errors. Claude SEO plugin not installed in this cloud session (not run).
- **Images:** D4 reuses `09`, C9 reuses `01`, B4 keeps its planned `07` (office desks).
- **Live check (16 Dec 2026, a few minutes after push of `4bae894`):** all three URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; live sitemap 38 URLs.

### 2026-12-15 — Day 7B, 8A & 9B articles: B1 how collection works, D8 contractor debris, A12 high-rise buildings (C6 blocked)  (`31f458b`, pushed: yes, owner go-ahead in chat)

- **Order:** 7A · E4 and 9A · E6 stay skipped (recorded 7 Dec 2026 as blocked with the debris cluster). **8B · C6 skipped:** its brief requires the owner to confirm that we don't collect loose batteries; still unanswered ("Excluded items" in SEO-PROJECT-CONTEXT). Published the next ready briefs: **7B · B1**, **8A · D8**, **9B · A12**.
- **Published:** `/blog/how-junk-collection-works-dubai` (B1), `/blog/does-your-renovation-contractor-remove-debris` (D8), `/blog/junk-removal-in-high-rise-buildings-dubai` (A12), with `date: 2026-12-15`.
- **B1 (brief source "OWN"):** written only from live, confirmed copy: the home page "How it works" steps, `bookingAnswer` (phone rendered from `site.phone`, not retyped), `insideCollection`, `noNeedToBringOut`, `disposal`. The brief's "What we don't collect" section became "Items to ask about first", because excluded items are unconfirmed. No timing, price, presence, photo or lift-booking claims.
- **D8:** DM C&D waste collection and transportation guidelines v1.0, 22 Aug 2024, re-opened 15 Dec 2026 (200): duty of care, waste recorded and transported by licensed waste management companies to an approved facility, client/waste generator prepares containers and gives access. DMDOC (Technical Guideline No. 4) still redirects to the DM home page, so it isn't cited. "Licensed" appears only in attributed guideline text, never about us. The D2 link waits (D2 not published).
- **A12:** building rules, permits, fees and lift bookings are all framed as "ask your building management"; only the confirmed any-floor/service-lift fact is stated about us.
- **Correction to D3 (live):** removed "send photos" from the booking paragraph, because whether customers can send photos is still on the "To confirm" list.
- **Titles & meta:** B1 "How Junk Collection Works, Step by Step" (59; "junk collection dubai" kept for the home page); D8 "Does Your Contractor Remove the Debris?" (59); A12 "Service Lift Booking in Dubai Towers" (56). Descriptions 129, 154, 158.
- **Links:** In: A1 → B1; D1 and renovation `related` → D8; handover and mattress guides → A12; home "Helpful guides" and /blog automatically. Out: B1 → /, /contact, A5, A1, furniture guide; D8 → D1, D3, renovation and household-junk pages, /contact, DMCD, Law 18; A12 → handover guide, moving-clear-outs, furniture-removal, B1, /contact. Links to planned A11, D2, D6, B9, B11 wait until those are live.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (64 pages); local server: all three 200, one H1, canonical, no robots restriction, JSON-LD parses; 38 internal links / 0 broken; sitemap 35 URLs incl. all three; `/llms.txt` lists all three; banned-terms scan clean; Playwright 390 and 1366 px: 0 overflow, 0 console errors. `dlp.dubai.gov.ae` still resets connections from this container (200 on 8 Dec 2026; kept). Claude SEO plugin not installed in this cloud session (not run).
- **Images:** B1 reuses `02`, D8 reuses `09`, A12 reuses `13`.
- **Live check (15 Dec 2026, a few minutes after push of `31f458b`):** all three URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; live sitemap 35 URLs; D3 correction live.

### 2026-12-14 — Day 5A, 5B & 6B articles: D3 old kitchen, C2 green waste, A5 what happens to junk (E1 still blocked)  (`7198716`, pushed: yes, owner go-ahead in chat)

- **Order:** next ready briefs in day order were **5A · D3**, **5B · C2** and **6B · A5**. **6A · E1** stays skipped (blocked: `/services/debris-removal` not live, DM C&D transport status unconfirmed).
- **Published:** `/blog/old-kitchen-removal-what-to-do-dubai` (D3), `/blog/what-is-green-waste` (C2), `/blog/what-happens-to-your-junk-after-collection-dubai` (A5), with `date: 2026-12-14`.
- **Network:** owner-approved addition of `mediaoffice.ae`, `www.mediaoffice.ae` and `u.ae` to the `pickupjunkdubai` environment, to verify official Warsan and landfill facts.
- **Sources re-opened 14 Dec 2026 [AC, official]:** DM "Shaping a more sustainable future" (200, 12 Jan 2024: Warsan treats ~2 million tonnes a year, power for 135,000+ homes); u.ae waste-to-energy page (200: largest WtE facility in the Middle East, up to 6,000 t/day; Warsan, Jebel Ali and Hatta landfills closed, Al Qusais and Al Bayadiyah due to close by 2027; landfill elimination by 2041); Dubai Media Office 30 Apr 2025 (200: DM plans to close all landfills by 2027); Dubai Media Office 15 Feb 2026 (200: 4.5 million+ tonnes processed, 62% diverted from landfill, phase 2 later in 2026); DM WEEE guideline v1.0 (200: reuse priority, lead and mercury; "organic waste like yard trimmings" listed as non-hazardous); DM 2022 bulky waste release (200). The article states both the 2027 and 2041 framings with dates, and tells readers to check the latest. **Dropped:** DMREC PDF (redirects to the DM home page); GNLAND and ZAWYA not used (context only; replaced by official sources). `dlp.dubai.gov.ae` (Law No. 18 of 2024) reset the connection today; it was 200 on 8 Dec 2026 and is kept.
- **D3 and the brief's "OWN" source:** written only from `confirmed.renovationDebris` (old kitchens and bathrooms collected) and general safety advice. No dismantling, tear-out, gas/electrical or bag claims; disconnections are left to a qualified technician (brief blocker: no DIY gas/electrical instructions).
- **C2:** no soil claim (still on the "To confirm" list): readers are told to keep soil separate and mention it. Pots and outdoor furniture are pointed to the balcony page (live service).
- **A5:** only the confirmed disposal wording about our service; no "we recycle/donate" claims.
- **Titles & meta:** D3 "Old Kitchen Cabinets Disposal in Dubai" (58 chars with suffix; "kitchen removal dubai" stays with the renovation page); C2 "What Is Green Waste? Examples Explained" (59); A5 "What Happens to Junk After Collection?" (58). Descriptions 141, 151, 151 chars.
- **Code:** `.prose table` styles added to `app/globals.css` (no table style existed; C2's brief asks for an examples table).
- **Links:** Out: D3 → renovation page, appliance page, D1, C5, /contact, Law 18; C2 → C1, garden-waste and balcony pages, /contact, DM guideline, Law 18; A5 → furniture guide, C5, A1, /about, /contact, official sources. In: renovation-waste-removal and garden-waste-removal `related`; D1 → D3; C1 → C2; A1 → A5; home "Helpful guides" and /blog automatically. Links to planned C3, C9, C11, D9, D10 wait until those are live.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (61 pages); local server: all three 200, one H1, canonical, no robots restriction, JSON-LD parses (LocalBusiness+WebSite, BlogPosting, BreadcrumbList); 35 internal links / 0 broken; sitemap 32 URLs incl. all three; `/llms.txt` lists all three; banned-terms scan clean ("free" only describes the DM service); Playwright 390 and 1366 px: 0 overflow, 0 console errors (table included). Claude SEO plugin not installed in this cloud session (not run).
- **Images:** D3 reuses `03`, C2 reuses `15`, A5 reuses `14`.
- **Live check (14 Dec 2026, a few minutes after push of `7198716`):** all three URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; C2 table rendered; live sitemap 32 URLs.

### 2026-12-08 — Day 3B & Day 4B articles: C5 electronic waste, A1 choosing a junk removal company (E3 still blocked)  (`17858be`, pushed: yes, owner go-ahead in chat)

- **Order:** next ready briefs in day order were **3B · C5** and **4B · A1**. **4A · E3** stays skipped (blocked since 7 Dec 2026: `/services/debris-removal` not live, DM C&D transport status unconfirmed).
- **Published:** `/blog/how-to-dispose-of-electronic-waste-dubai` (C5) and `/blog/how-to-choose-a-junk-removal-company-dubai` (A1), with `date: 2026-12-08`.
- **Network:** the session's Default environment blocked all source hosts; a personal environment `pickupjunkdubai` was created (owner-approved) allowing only dm.gov.ae hosts, dlp.dubai.gov.ae, bayut.com, thenationalnews.com, propertyfinder.ae and pickupjunkdubai.com.
- **Sources re-opened 8 Dec 2026:** [AC, official] DM *Technical Guidelines on Recycling of WEEE* v1.0, 22 Aug 2024 (200; hazardous substances such as lead and mercury, battery fire risk, WDS permits via hub.dm.gov.ae to DM-accredited recyclers for businesses, recyclers' data-deletion duty); DM services page (200; "bulky waste like furniture and electronics … for free … doesn't include investment zones"); DM 2022 bulky waste announcement (200); DM service centres page (200; 800900); Law No. 18 of 2024 (200); DM battery recycling guideline v1.0 (200, not cited). [Context only] The National, 24 Mar 2020 (200; copycat services with same or similar names; a "free" service charging per item) — attributed in the text, no companies named; Property Finder guide, 21 Nov 2025 (200; read, not cited — contains unverified "eco-friendly/same-day/24/7" generalisations). **Dropped:** Bayut e-waste article (HTTP 410). DM Waste Segregation Guide PDF (2024/12) now redirects to the DM home page — not cited, so no drop-off locations (e.g. Smart Sustainability Oasis) are named. `hub.dm.gov.ae/link/service` reset the connection from this container (was 200 on 7 Dec 2026; kept).
- **Business facts used:** `confirmed.electronics`, `confirmed.insideCollection`, `confirmed.disposal`. No prices, speed, licence, insurance, review, exclusion or dismantling claims about our service. "Free" only describes the municipal service.
- **Titles & meta:** C5 "Disposing of Electronic Waste in Dubai" (58 chars with suffix; keeps "e-waste disposal dubai", owned by the appliance page, out of the title); A1 "Choosing a Junk Removal Company in Dubai" (60). Descriptions 159 and 145 chars.
- **Links:** C5 → appliance-removal, office-clear-outs, B2 guide, /contact, DM sources. A1 → `/`, `/services`, furniture guide, B2 guide, C5, /contact, Law 18, The National. Inbound: appliance-removal and office-clear-outs `related` → C5 (office gets its first `related` list); B2 guide → C5 and A1; home "Helpful guides" and /blog automatically. Links to planned B5, C6, D10, A11 wait until those are live.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (58 pages); local server (`localhost:3456`): both pages 200, one H1, canonical correct, no robots restriction, JSON-LD parses (LocalBusiness+WebSite, BlogPosting, BreadcrumbList); 32 internal links / 0 broken; sitemap 29 URLs incl. both; `/llms.txt` lists both; no banned terms in visible text; Playwright at 390 and 1366 px: 0 horizontal overflow, 0 console errors. The Claude SEO plugin (`page_checks.py`, `content_quality.py`) is not installed in this cloud session, so it was **not run**.
- **Images:** C5 reuses `11` (fridge and washing machine), A1 reuses `12` (household boxes).
- **Live check (8 Dec 2026, about 1–2 minutes after push of `17858be`):** both URLs 200 on pickupjunkdubai.com with the expected titles and canonicals; live sitemap 29 URLs.

### 2026-12-07 — Day 2B & Day 3A articles: A2 mattress disposal, B2 DM bulky waste guide (E2 skipped: blocked)  (`04d7585`, pushed: yes)

- **Skipped (blocked):** **2A · E2** (`/blog/construction-waste-disposal-dubai-rules`) skipped per [CONTENT-ARTICLE-STRUCTURE.md](../standards/CONTENT-ARTICLE-STRUCTURE.md) because its target service page (`/services/debris-removal`) is still proposed/blocked and the owner has not yet confirmed DM C&D waste transport registration/licence status.
- **Published:** `/blog/how-to-dispose-of-a-mattress-in-dubai` (A2, Day 2B) and `/blog/dubai-municipality-bulky-waste-collection-guide` (B2, Day 3A), with `date: 2026-12-07`.
- **Sources re-opened 7 Dec 2026 [AC, official]:** `dm.gov.ae` 2020 and 2022 free bulky waste announcements (both 200; covers used household furniture, electrical appliances and electronics; excludes real estate development zones and free zones); `dm.gov.ae/contact/service-centers/` (200; helpline `800900` by phone and WhatsApp); `hub.dm.gov.ae/link/service` (200); Dubai Law No. 18 of 2024 Regulating Waste Management on `dlp.dubai.gov.ae` (200). `Technical-Guideline-No.10-Disposal-of-Unwanted-Materials2.pdf` still redirects to the DM home page and was not cited. Unverified news claims (e.g. pickup turnaround days) were omitted.
- **Business facts used:** `confirmed.insideCollection` (any room, any floor, service lift), `confirmed.disposal` (authorised waste disposal or recycling facilities). No prices, speed, licence or donation claims.
- **Links:** Out to `/services/furniture-removal`, `/services/appliance-removal`, `/blog/furniture-you-no-longer-need`, `/blog/how-to-dispose-of-renovation-waste-dubai`, `/blog/how-to-get-rid-of-garden-waste-dubai`, `/contact`, and cross-links between A2 and B2. Inbound links added from `/services/furniture-removal` (`related` in `lib/content.ts`) and `/blog/furniture-you-no-longer-need` (`lib/posts.tsx`), plus home `latestGuides` and `/blog`. Links to planned articles (`A3`, `B3`) wait until those go live.
- **Titles & meta:** A2 `seoTitle` "How to Dispose of a Mattress in Dubai" (57 chars with suffix, avoids "mattress disposal dubai" owned by `/services/furniture-removal`); B2 `seoTitle` "Dubai Municipality Bulky Waste Guide" (56 chars with suffix). Meta descriptions 152 and 143 chars.
- **Checks:** `npm run lint`, `npx tsc --noEmit`, `npx next build` (56 pages); local server (`localhost:3456`) 200 across all changed routes, 28 internal links / 0 broken, `sitemap.xml` 27 URLs, `/llms.txt` updated, `BlogPosting` + `BreadcrumbList` JSON-LD parse; Claude SEO plugin `page_checks.py` 0 findings (45 checks each) and `content_quality.py` `filler_score: 0`, `ai_pattern_score: 0` on both built HTML files.
- **Images:** A2 reuses `10` (`10-service-furniture.webp`), B2 reuses `01` (`01-home-about.webp`).

### 2026-12-05 — Day 1 articles: D1 renovation waste, C1 garden waste  (`7d399e7`, pushed: yes in `92ad981`)

- **Published (locally):** `/blog/how-to-dispose-of-renovation-waste-dubai` (D1) and `/blog/how-to-get-rid-of-garden-waste-dubai` (C1), with `date: 2026-12-05`, after the owner approved the plan.
- **Sources re-opened 5 Dec 2026 [AC, official]:** DM C&D waste collection and transportation guidelines v1.0 (22 Aug 2024); Dubai Law No. 18 of 2024 (issued 4 Sep 2024; Art. 6 dumping and open burning, Art. 20 fines up to AED 500,000 set by resolution); Executive Council Resolution No. 14 of 2015 (SN 7 C&D debris AED 5,000, SN 14 garden waste AED 1,000 — cited as "the 2015 schedule", readers told to check current amounts); DM free bulky waste release (12 Jul 2022; garden waste not mentioned).
- **Could not open:** DM Technical Guidelines No. 4 (duty of care) and No. 10 (disposal of unwanted materials) — the URLs now serve the DM home page. Not cited.
- **Business facts used:** `confirmed.renovationDebris`, `confirmed.greenWaste`, inside collection any room/floor, authorised disposal. No prices, speed, licence, hazardous-waste, soil or trimming claims.
- **Links:** out to the renovation, appliance, garden-waste and balcony service pages, the furniture guide and /contact. In: renovation and garden-waste service pages (`related`), home "Helpful guides", /blog. Links to planned articles (D3, D6, D8, E2, E6, E7, C2, C3) will be added when those go live.
- **Titles:** D1 seoTitle shortened to "How to Dispose of Renovation Waste" (54 characters with suffix).
- **Checks:** lint, tsc, build (54 pages); both pages 200, one H1, canonical, BlogPosting JSON-LD; page_checks 0 findings; no overflow at 390/1366 px, no console errors; sitemap 25 URLs; internal links 0 broken.
- **Image:** C1 reuses image 02 (gloves and box) until a real garden-waste photo exists.

### 2026-12-05 — Google UAE research, keyword plan PDF, home page, 2 service pages, area pages  (`cf89185` + `859df54`, pushed 5 Dec 2026, live verified)
- Research: 25 Google searches (`gl=ae&hl=en&pws=0`), People also ask and related searches recorded; 8 competitor pages crawled (Playwright). Findings: junk removal and junk collection share one SERP (home owns both); "renovation removal dubai" = demolition contractors (not targeted); "debris removal dubai" = general junk operators; area queries are led by operator area pages. [SERP]
- Plan: new `agents/strategy/PICKUP-JUNK-DUBAI-30-DAY-SEO-KEYWORD-PLAN.md` + `.pdf` (generated from the calendar's plan data). Calendar: E3, E4, D11 retargeted from the blocked debris page to the renovation page; blockers for D1/C1 updated. Topics, keywords, slugs and days unchanged. Validation: 30 days × 2, 12 per cluster, 60 unique primaries, 0 orphans; dependencies on unbuilt pages 24 → 10 (debris only).
- Site (local, not deployed): `confirmed.renovationDebris` and `confirmed.greenWaste` added (owner answers of 4 Dec 2026). New `/services/renovation-waste-removal` and `/services/garden-waste-removal` (Service schema, sitemap, `llms.txt`, hub automatically). Home page rebuilt (intro, services, items we collect, how it works, reasons from confirmed facts, areas, published guides, 7 FAQs, CTA). Six indexable area pages: local geography paragraph, booking prompt, matching guides. Balcony ↔ garden-waste and household → guide links. `site.description` and `knowsAbout` updated.
- URLs: `/`, `/services`, 2 new service pages, `/services/balcony-and-garden-junk`, `/services/household-junk`, 6 indexable area pages; all other area pages get the new services in their cards.
- Verification: lint, `tsc`, production build pass; local checks — 42 routes 200, sitemap 23 URLs, 45 internal links / 0 broken, one H1 per page, canonicals correct, JSON-LD parses (LocalBusiness, WebSite, Service, BreadcrumbList, FAQPage), noindex kept on 19 areas, no horizontal overflow at 390 px and 1366 px, no console errors. Area similarity 58.0% → 51.3% average. Lab performance in [SEO-PERFORMANCE-TRACKING.md](../standards/SEO-PERFORMANCE-TRACKING.md#4-measurement-log).

### 2026-12-05 — SEO documentation audit and finalisation  (`266538e`, pushed 5 Dec 2026)
- Change: documentation only. Added `agents/SEO-DOCUMENTATION-INDEX.md` (master index, reading order, dependencies) and `agents/standards/SEO-PERFORMANCE-TRACKING.md` (no tracking standard existed). Master standards: permanent 8-step rule (§3); plugin command table checked against the installed v2.7.1 skills (`/seo competitor-pages` corrected — it generates comparison pages, it doesn't research competitors; added `content-brief`, `sxo`, `drift`, `cluster` Audit Mode; `plan local-service`; `agentic` syntax). Article structure: step-by-step procedure for publishing planned articles. Schema: escape text corrected (`\u003c`). Cannibalisation, internal linking, AEO/GEO, local, service-page and keyword-research files updated for the planned pages and owner decisions. `agents/README.md` reduced to a pointer to the index (no duplicate lists).
- Calendar: 31 links added so every planned article links to a service page and has at least one planned inbound link; each brief now lists "Linked from"; FAQ outline line aligned with the article template (no FAQ component). Topics, keywords, slugs and days unchanged.
- Verification: calendar validator (30 days × 2, 12 per cluster, 60 unique primaries, none owned by a live page, approved CTA on all, 0 orphans); all internal doc links and anchors resolve; no planned item marked published.

### 2026-12-04 — 30-day content strategy and publishing calendar (planning only)  (`c8ea777`, pushed 5 Dec 2026)
- Change: added `agents/strategy/` (strategy, 60-article calendar, cluster map, opportunity analysis, competitor gap analysis). Planned rows added to the keyword mapping and content registry; owner decisions recorded in project context and keyword research. **No website changes; no article written or published.**
- Owner decisions (4 Dec 2026): all renovation debris is collected; garden green waste is collected; autocomplete research allowed; volumes to be added later from Keyword Planner.
- Research: plugin `keyword_discover.py --autocomplete` (3 batches, ok); 93 Google autocomplete queries gl=ae (399 suggestions); 14 web searches (DM rules, green waste, e-waste, landfills, skips, permits, competitors). No volumes or difficulty data.
- Verification: script check of all 60 primaries (unique; no clash with 35 owned/reserved keywords; no slug collisions; same-day pairs differ); internal doc links checked.
- Follow-up: owner approval; Phase 0 (`confirmed` update, 3 service pages, DM C&D transport status); Keyword Planner export.

### 2026-12-04 — SEO documentation system created  (`7a95f21`, pushed: yes)
- Change: added `agents/standards/` (12 files), `agents/memory/` (4 files), `agents/README.md`, root `CLAUDE.md` pointer. No website changes.
- URLs: none.
- Verification: internal documentation links checked by script; facts cross-checked against the built site (`e49d344`) and `lib/` data.

### 2026-12-04 — Contact form emails requests via Resend  (`e49d344`, pushed: yes)
- Change: `/api/contact` sends requests through the Resend HTTP API (no new dependency); settings in the env vars `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, optional `CONTACT_FROM_EMAIL`; `.env.example` added (no values). An API key accidentally placed in `.env.example` was removed from the commit before any push (git history checked: 0 matches).
- URLs: `/api/contact`, `/contact`.
- Verification: lint, tsc, build; local tests: missing settings → 503 with phone fallback; validation 400s; honeypot; fake key → Resend 401 → 502; **real key (local `.env.local`) → 200, test email accepted by Resend** for the owner's inbox.
- Live (4 Dec 2026, after push): validation works; a real send returns 503 "form isn't working" because `RESEND_API_KEY` / `CONTACT_TO_EMAIL` are not yet set in Hostinger.
- Follow-up: owner to add the env vars in Hostinger and redeploy; then a live test send. Optional: verify the domain in Resend.

### 2026-12-04 — Downtown Dubai and Deira set to noindex  (`3236fc8`, pushed: yes)
- Change: `indexable: false` (pages 87–90% similar to Business Bay). Owner decision.
- URLs: `/areas/downtown-dubai`, `/areas/deira` (now `noindex,follow`); sitemap 23 → 21; removed from `/llms.txt` and from home and service area lists; still linked from `/areas`.
- Verification: local and **live** (after 5 min): robots meta, sitemap count, `llms.txt`, 40 routes / 43 links → 0 problems. Average similarity of indexable areas 68% → 63%.

### 2026-12-04 — SEO, AEO, GEO and local improvements (Claude SEO audit)  (`5a1afb9`, pushed: yes)
- Change: logo `sizes`; `fetchpriority=high` on the LCP photo; shorter default description; furniture title ≤ 60 characters; About page sections (what / how / where) and phone; fuller FAQ answers plus "How do I book a junk collection?" (home) and "Can I book by phone or WhatsApp?" (contact); clearer `site.description`; LocalBusiness `areaServed` (Dubai + 25 communities), `hasOfferCatalog`, `ContactPoint`, `knowsAbout`; Service `@id`s; new `/llms.txt`; phone in the footer.
- URLs: `/`, `/about`, `/contact`, `/services/furniture-removal`, `/llms.txt`, all pages (schema, footer).
- Verification: lint, tsc, build 50/50; local regression 0 problems; plugin `page_checks.py`: home, about and furniture have no Critical/High/Medium findings (contact "thin" — intentional); **live** check after 5 min: 14/14 checks pass.
- Tools actually run: Claude SEO scripts `crawl_site`, `render_page`, `sitemap_discovery`, `keyword_discover`, `transport_check`, `page_checks`, `agentic_check`, `preload_check`, `analyze_visual`, `capture_screenshot`; `pagespeed_check` failed (no API key). Lab CWV measured with Playwright. `/seo` skills and agents were not loaded in that session.
- Report: `pickupjunkdubai.com-audit/FULL-AUDIT-REPORT.md` (local, git-ignored).

### 2026-12-04 — Floating call and WhatsApp buttons; business phone set  (`e3b7a91`, pushed: yes)
- Change: fixed call (left) and WhatsApp (right) buttons; `site.phone` / `site.whatsapp` = +971 55 356 3316, which enables the top bar, contact links, WhatsApp buttons and LocalBusiness `telephone`.
- Verification: buttons on every page type; links `tel:+971553563316` / `wa.me/971553563316`; live check passed.

### 2026-12-04 — "Illustrative image" captions removed  (`31e892c`, pushed: yes)
- Change: `<Photo>` has no caption by default. Owner request.
- Verification: 0 captions in 35 built pages; live check passed.

### 2026-12-04 — www → apex 301 redirect  (`5751ea9`, pushed: yes)
- Change: `middleware.ts` 301-redirects `www.pickupjunkdubai.com` (Host or X-Forwarded-Host) to the apex, keeping the path and query.
- Verification: 9 local cases; live: `https://www.…/about` → 301 → apex.

### 2026-12-04 — Initial commit and first deployment  (`7977c0b`, pushed: yes)
- Change: project put under git, pushed to GitHub `MuhammadKashif10/pickupjunkdubai`, deployed on Hostinger (Node.js web app, Next.js preset).
- Verification: live check of 40 routes and 43 links, sitemap (23), headers, image optimisation, robots → 0 problems; found the `www` duplicate (fixed in `5751ea9`).

---

## Before git (summary; included in `7977c0b`)

| When | Change | Verification |
|---|---|---|
| On or before 29 Nov 2026 | **Technical SEO (Phase 1):** `pageMeta()` (canonical, OG, Twitter), `lib/schema.ts` (LocalBusiness, WebSite, BreadcrumbList, Service, BlogPosting, FAQPage answered-only), placeholders hidden, unpublished posts 404, file-based icons and 1200×630 OG image, sitemap `lastModified` from real dates only, branded 404/error pages, security headers, `poweredByHeader: false`, image cache 7 days, ESLint flat config, Node 22 engine | lint, tsc, build; verify script |
| On or before 29 Nov 2026 | **Area pages:** 8 priority areas indexable with written intros; the other 17 `noindex,follow` and out of the sitemap; content varied by property type (similarity ~95% → ~68%); service ↔ area links | similarity script; link checks |
| 29 Nov 2026 | **Keyword research and mapping** (Google autocomplete gl=ae; web search) — see [KEYWORD-RESEARCH.md](../standards/KEYWORD-RESEARCH.md) | Evidence labelled; no volumes |
| ~29 Nov 2026 | **Phase A/B — metadata, headings, internal links:** home owns "junk removal dubai"; each service given a distinct primary phrase; `seoTitle` for posts; services ↔ articles links | Cannibalisation check: each primary appears in one indexable title |
| 29 Nov 2026 | **Phase C/D/E:** owner confirmations (`confirmed`: inside collection, any floor, authorised disposal, electronics; no pricing); FAQ answers; spotlight sections (furniture, appliances, office, moving); electronics added; 2 articles published (`furniture-you-no-longer-need`, `clearing-out-before-handing-back-keys`) | Banned-claims scan; FAQ visible ↔ schema; dm.gov.ae links 200 |
