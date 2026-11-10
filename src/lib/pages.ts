import { getCollection, type CollectionEntry } from "astro:content";
import { defaultLang, langs, type Lang } from "@/i18n";

type Page = CollectionEntry<"pages">;

const slugOf = (entry: Page) => entry.id.split("/").pop()!;
const langOf = (entry: Page) => entry.id.split("/")[0] as Lang;

/** Every slug that has a Romanian text. These are the routes of the long-form pages. */
export async function pageSlugs(): Promise<string[]> {
  const entries = await getCollection("pages");
  return entries.filter((e) => langOf(e) === defaultLang).map(slugOf);
}

export type PageText = {
  entry: Page;
  /** Language of the body. Differs from the page language when the text is not translated. */
  bodyLang: Lang;
};

/**
 * The page in `lang`. English and Russian files may carry only a translated
 * title and lead; then the Romanian body is shown under it.
 */
export async function getPage(slug: string, lang: Lang): Promise<PageText> {
  const entries = await getCollection("pages");
  const find = (l: Lang) => entries.find((e) => langOf(e) === l && slugOf(e) === slug);
  const ro = find(defaultLang);
  if (!ro) throw new Error(`No Romanian page for "${slug}"`);
  const own = find(lang);
  if (!own || lang === defaultLang) return { entry: ro, bodyLang: defaultLang };
  const hasBody = (own.body ?? "").trim() !== "";
  return { entry: hasBody ? own : { ...own, body: ro.body, rendered: ro.rendered } as Page, bodyLang: hasBody ? lang : defaultLang };
}

export { langs };
