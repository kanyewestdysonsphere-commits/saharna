# Mănăstirea Saharna

Website of the Holy Trinity Monastery of Saharna (manastirea-saharna.md). Astro, static output, Romanian / English / Russian. No server, no database, no CMS.

## Where things go
- `src/pages/[...lang]/`: one file per page, shared by all three languages. Pages arrange components and read data; no logic beyond that.
- `src/pages/posts/`: news. Romanian only.
- `src/content/pages/<lang>/<slug>.md`: long-form pages. en/ru files may hold only a translated title and lead; the body then falls back to Romanian.
- `src/content/posts/<slug>.md`: one news post per file. Photos in `src/assets/posts/<slug>/`.
- `src/site.ts`: phones, emails, address, bank details, coordinates. Facts live here once.
- `src/i18n/{ro,en,ru}.json`: every UI string. Add a key to all three.
- `src/data/schedule.json`: the service schedule.
- `src/components/`: components used by more than one page. A component used by one page lives in that page.
- `src/lib/`: logic with no markup (menu, content queries, schedule, gallery).
- `src/styles/global.css`: tokens (`:root`), fonts, base elements, shared classes. Component styles stay in the component.
- `public/`: files served as they are (fonts, favicons, page photos, PDFs, `_redirects`).

## Rules
- Names say what a thing is about. English, lowercase, hyphens. Never misc, helpers, new, final, v2.
- No old copies or backup folders. Git is the history.
- Colours, sizes and spacing come from the tokens in `global.css`. No hex codes in components.
- Romanian ș and ț use the comma below (U+0219, U+021B), never the cedilla forms (ş ţ).
- Routes keep the old site's names (`/posts/`, `/donations/`) because `public/_redirects` points old WordPress URLs at them.
- Do not add a dependency for something a few lines of code can do.

## Before saying something is done
Run `bun run check` and `bun run build`, then `bun run links`. Look at the page at 390px and 1440px wide. Report failures as they are. Commit only when asked.
