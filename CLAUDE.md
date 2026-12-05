# Pickup Junk Dubai — instructions for Claude

Next.js 15 website for a Dubai junk removal business, deployed on Hostinger from GitHub `main` (a push deploys to the live site).

## SEO and content work — mandatory

Before creating or changing any page, article, metadata, schema, internal link or image, read and follow (full list, reading order and dependencies: `agents/SEO-DOCUMENTATION-INDEX.md`):

1. `agents/standards/SEO-MASTER-STANDARDS.md` (workflow, evidence labels, verification rules)
2. The relevant file(s) in `agents/standards/`
3. `agents/memory/CONTENT-REGISTRY.md`, `agents/standards/KEYWORD-URL-MAPPING.md` and `agents/standards/KEYWORD-CANNIBALIZATION.md`
4. `agents/memory/SEO-PROJECT-CONTEXT.md` for confirmed business facts and the "To confirm" list

For planned content, follow `agents/strategy/30-DAY-PUBLISHING-CALENDAR.md` (only after the owner approves the plan).

Then complete `agents/standards/CONTENT-QUALITY-CHECKLIST.md` and update the registry, mapping and `agents/memory/SEO-CHANGELOG.md`.

## Hard rules

- Never invent business facts, prices, reviews, credentials, addresses, hours, local rules, search volumes or rankings.
- Never change existing URLs without the cannibalisation review and a 301.
- Business facts come only from `lib/site.ts` and `confirmed` in `lib/content.ts`.
- Never commit secrets (`.env*` is ignored; `.env.example` must hold no values).
- Run lint, type check and build before committing; **don't push without the owner's go-ahead**.
