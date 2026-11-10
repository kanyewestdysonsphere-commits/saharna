# Mănăstirea Saharna

Static website for the Holy Trinity Monastery of Saharna, Rezina, Moldova. Astro, in Romanian, English and Russian.

```sh
bun install
bun run dev        # http://localhost:4321
bun run build      # type check + build into dist/
bun run links      # check every internal link in dist/
```

Where things live and the rules: [AGENTS.md](AGENTS.md). Decisions and what was left out: [docs/decisions.md](docs/decisions.md).

## Editing content
- A news post: add a file to `src/content/posts/`.
- A long page: edit `src/content/pages/ro/<slug>.md` (and the en/ru file for a translated title).
- The service schedule: `src/data/schedule.json`.
- Phones, emails, bank details: `src/site.ts`.
