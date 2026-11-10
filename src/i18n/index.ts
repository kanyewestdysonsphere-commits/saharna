import en from "./en.json";
import ro from "./ro.json";
import ru from "./ru.json";

export const langs = ["ro", "en", "ru"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "ro";

export const langNames: Record<Lang, string> = { ro: "Română", en: "English", ru: "Русский" };

type Dict = typeof ro;
export type Key = {
  [S in keyof Dict]: `${S & string}.${keyof Dict[S] & string}`;
}[keyof Dict];

const dicts: Record<Lang, Record<string, Record<string, string>>> = { ro, en, ru };

/** A UI string in `lang`. A missing translation shows the Romanian text. */
export function t(lang: Lang, key: Key): string {
  const [section, ...rest] = key.split(".");
  const name = rest.join(".");
  return dicts[lang][section!]?.[name] ?? dicts.ro[section!]?.[name] ?? key;
}

/** The language of the current page, from the `lang` route param. */
export function langOf(param: string | undefined): Lang {
  return langs.find((l) => l === param) ?? defaultLang;
}

/** Static paths for a page that exists in every language. */
export function allLangs() {
  return langs.map((l) => ({ params: { lang: l === defaultLang ? undefined : l } }));
}

/** `/slujbe/` in Romanian stays `/slujbe/`; in English it becomes `/en/slujbe/`. */
export function href(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === "/" ? "/" : clean}`;
}
