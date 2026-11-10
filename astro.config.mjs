import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://manastirea-saharna.md",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  prefetch: true,
  i18n: {
    defaultLocale: "ro",
    locales: ["ro", "en", "ru"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "ro", locales: { ro: "ro", en: "en", ru: "ru" } },
    }),
  ],
});
