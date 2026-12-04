# Pickup Junk Dubai — website

Next.js 15 (App Router) + TypeScript + plain CSS. No UI libraries.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint (Next.js core-web-vitals + TypeScript rules)
```

Node.js 22 is used (`engines` in package.json; Vercel picks this up).

## Deploy

Works on Vercel out of the box (import the repo, no settings needed), or any
host that runs Node.js (`npm run build && npm start`).

## Where things live

```
app/
  layout.tsx              fonts (Sora 600, Alexandria 400), header, footer, site-wide SEO defaults, JSON-LD
  page.tsx                Home
  services/page.tsx       Services
  services/[slug]/        One page per service (6, from lib/content.ts)
  areas/page.tsx          Areas A–Z
  areas/[slug]/           One page per area (25, from lib/content.ts)
  blog/page.tsx           Blog list with topic filter
  blog/[slug]/            Blog article
  about/page.tsx          About us
  contact/page.tsx        Contact page + form
  api/contact/route.ts    Emails form submissions via Resend (env vars — see below)
  sitemap.ts, robots.ts   SEO files
  llms.txt/route.ts       /llms.txt summary for AI tools, built from lib/ content (nothing extra to edit)
  favicon.ico, icon.png,  Browser and home-screen icons (from the logo emblem)
  apple-icon.png
  not-found.tsx, error.tsx, global-error.tsx   Error pages
  globals.css             All styles (brand colours at the top)
components/               Header, Footer, BlogList, ContactForm, shared UI pieces
lib/site.ts               Business details: WhatsApp, phone, email, hours
lib/content.ts            Services, areas and FAQ text
lib/posts.tsx             Blog posts
lib/seo.ts                pageMeta(): title, description, canonical, Open Graph, Twitter per page
lib/schema.ts             Structured data (JSON-LD) builders — confirmed facts only
lib/images.json           Image paths, sizes and alt text
public/images/            Logo, photos (WebP) and og-default.png (1200×630 social image)
```

## Before launch — what you need to fill in

1. **Contact details** — `lib/site.ts`
   Set `whatsapp`, `phone`, `email` and `hours`. Every "WhatsApp us" button,
   the top bar and the contact page switch to tap-to-contact links
   automatically, and phone/email are added to the structured data. While a
   value is `null` it is simply not shown, and WhatsApp buttons go to /contact.

2. **Contact form delivery** — `app/api/contact/route.ts`
   Requests are emailed with Resend. Set these environment variables on the
   host (Hostinger: the app's environment variables), never in the code —
   see `.env.example`: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optionally
   `CONTACT_FROM_EMAIL`. Until they are set, the form tells visitors to call or
   WhatsApp instead. The default sender (onboarding@resend.dev) only delivers
   to your Resend account's own email; verify pickupjunkdubai.com in Resend to
   send from your domain.

3. **FAQ answers** — `lib/content.ts`
   Any question whose answer is `null` is hidden (and left out of the FAQ
   structured data); a section with no answers is hidden. Confirmed answers
   (collection from inside, any floor; authorised disposal or recycling
   facilities; electronics) live in `confirmed` and are reused everywhere.
   Still to answer: pricing, collection timing, whether the customer must be
   present, service-lift booking, replies and photos. Don't publish guesses.

4. **Service list and examples** — `lib/content.ts` (`services`)
   These are proposed. Confirm, edit or remove.

5. **Area list** — `lib/content.ts` (`areaNames`, `nearbyMap`)
   Proposed. Confirm which areas you want listed.

6. **Our story** — `app/about/page.tsx` (`story`, marked `TODO`). The section
   is hidden until you add it.

7. **Blog** — `lib/posts.tsx`
   Three articles are written (moving out room by room, clearing a flat
   before handover, what to do with old furniture). The other three are
   suggested topics: they have no page and are not listed or in the sitemap until you add a `body`.
   Add publish dates in `date` (e.g. `'2026-12-01'`) and, after edits,
   `updated`; dates feed the article page, structured data and sitemap.
   The furniture article cites Dubai Municipality announcements from 2020
   and 2022 — re-check them before publishing and when updating.

8. **Photos** — `public/images/`
   Images show no caption. When you have real photos of your team and jobs, add
   them under new file names and update `lib/images.json` (optimised images are
   cached for 7 days, so a replaced file with the same name can show the old
   photo for a while). To caption a specific image, pass `caption="…"` to `<Photo>`.

## Notes

- Colours: charcoal `#292B2C`, magenta `#C43B80` (accents only), dark magenta
  `#9B245F` (buttons and links, passes WCAG AA on white), white background.
- The logo is a raster file from the draft brand package. It is designed for
  white backgrounds only. Replace `public/images/logo.webp` with a final
  vector (SVG) when available.
- Accessibility: skip link, visible focus outlines, semantic headings,
  labelled form fields, 44px+ touch targets, reduced-motion support.
