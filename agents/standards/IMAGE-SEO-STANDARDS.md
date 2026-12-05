# Image SEO Standards

> Part of the SEO documentation system. Read [SEO-MASTER-STANDARDS.md](SEO-MASTER-STANDARDS.md) first.
> Last reviewed: 5 Dec 2026 (documentation audit).

## 1. Current setup [AC]

- Source images live in `public/images/` (WebP, 25–82 KB; logo 13 KB). Their metadata (src, width, height, **alt**) is in `lib/images.json`, keyed `01`–`15`.
- Rendering goes through `next/image` in `<Photo>` (`components/ui.tsx`), service cards and the about cards. Next.js serves AVIF/WebP, resized per `sizes`, cached for 7 days (`images.minimumCacheTTL`).
- No captions by default (since 4 Dec 2026). Pass `caption="…"` to `<Photo>` only when a caption adds information.
- Current photos are illustrative (not real jobs). Replace them with real photos when available.
- The social image is `public/images/og-default.png` (1200×630).

## 2. Filenames

- Lowercase, hyphenated, descriptive: `NN-topic-subject.webp` (e.g. `10-service-furniture.webp`).
- **Replacing a photo: use a new filename.** Optimised images are cached for 7 days, so reusing a name can show the old image.
- Update `lib/images.json` with the new `src`, real `width`/`height` and alt.

## 3. ALT text

- Describe what's actually in the image, in context: "Unwanted household items — a rattan chair, side table, boxes and a rolled rug — waiting by an apartment door".
- 8–20 words; no "image of"; no keyword lists; no claims (don't describe stock photos as "our team" or "our truck").
- **Decorative images get `alt=""`.** Service-card and about-card images are decorative by design [AC], because the card's heading already names the link. The plugin reports these as "missing alt". That's expected; don't add duplicate alt text.
- The logo alt is "Pickup Junk Dubai".

## 4. Formats and compression

- Source: WebP (quality ~75–80) for photos; PNG only for the OG image or where transparency needs it.
- Keep source photos ≤ ~100 KB and ≤ 2000 px on the long edge. Next.js produces the smaller variants.
- Don't upload AVIF as the source; Next.js negotiates AVIF/WebP per browser.

## 5. Dimensions and responsive images

- Always pass the real `width`/`height` (from `images.json`) to prevent layout shift. CLS is 0 sitewide [AC, lab, 4 Dec 2026]; keep it that way.
- Always set `sizes` to match the CSS width (e.g. logo `204px`, footer logo `176px`, hero `(max-width: 1100px) 100vw, 560px`). Without `sizes`, Next.js can serve images 2–4× too large.

## 6. Loading

- **The above-the-fold hero/LCP image uses `priority`**, which preloads it and adds `fetchpriority="high"`. Exactly one per page.
- Everything else is lazy-loaded (Next.js default). Don't add `priority` to below-the-fold images.

## 7. Accessibility

- Meaningful images have alt text; decorative images have empty alt.
- Text must never be baked into images (except the logo).
- Captions, when used, add information, not repetition.

## 8. Checks

- `/seo images <url>` or `analyze_visual.py <url> --json`.
- Built HTML: every `<img>` has `alt`, `width`, `height`; one `fetchpriority="high"` per page.
- Lab Core Web Vitals (LCP, CLS) after big image changes; field data needs a PageSpeed API key.
