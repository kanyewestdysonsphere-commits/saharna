import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "@/lib/posts";
import { t } from "@/i18n";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: t("ro", "site.title"),
    description: t("ro", "site.description"),
    site: context.site!,
    items: posts.slice(0, 50).map((p) => ({ title: p.data.title, description: p.data.excerpt, pubDate: p.data.publishedAt, link: `/posts/${p.id}/` })),
  });
}
