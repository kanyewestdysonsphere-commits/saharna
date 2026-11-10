# Decisions

## Rebuilt from two repos
`manastirea-saharna` and `manastirea-saharna-v2` held one site twice, plus a design system, a photo pipeline and two unused backends. This repo keeps the content and the facts, and drops the machinery around them.

## Kept
- All page texts (ro, en, ru) and the 306 news posts.
- The service schedule, contact and bank facts, the translations of every UI string still in use.
- Alegreya (supports ș and ț with comma below, and Cyrillic), the seal, favicons.
- Old-URL redirects in `public/_redirects`.
- Photos: lead photo of each news post, up to six photos for photo-only posts, five gallery albums, the page photos, the brotherhood photos, the PDFs of the library.

## Dropped
- The four-zone "temple" design (zones, descent, rails, gates, gold/pall/river skins) and its design documents.
- The liturgical calendar rail loaded from a third-party site.
- Payload CMS (`apps/cms`), the Sveltia CMS login worker, the old developer's pomelnic worker, Cloudflare setup scripts.
- The photo pipeline and the 10,000 derived images. Astro now resizes originals at build time.
- astro-i18n-aut. Astro's own i18n routing does the job.
- Pirata One and Monomakh fonts, blackletter ornaments, seal tracing.
- Search (Pagefind). Can return as a small add-on.
- The video page.

## Behaviour changes
- News exists in Romanian only (`/posts/…`). The old site also served untranslated copies under `/en/` and `/ru/`.
- Pomelnic: the page shows the guide and the secretariat's email and phone. The online form needs a backend (Cloudflare Worker with Turnstile was the plan). Not built yet.
- "Today's services" is marked in the browser, since the site is static.

## Open
- Calendar: `src/assets/preview/calendar.png` is a screenshot of the calendar.ortodox.md widget (taken 2026-11-10), shown on the schedule page by `CalendarPreview.astro` so the client can preview it. Decide: live widget, link only, or our own calendar. Then delete the screenshot and the component.
- Hosting: not decided (Cloudflare Pages is the likely target; `_redirects` is in Cloudflare format).
- Online pomelnic form backend.
- The photo originals live outside the repo in `~/Projects/msaharna-archive` (2.5 GB, not committed).
