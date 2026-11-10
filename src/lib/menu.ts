import type { Key } from "@/i18n";

export type MenuGroup = { label: Key; links: { path: string; label: Key }[] };

/** The menu, grouped by what a visitor wants to do. Paths are language-neutral. */
export const menu: MenuGroup[] = [
  {
    label: "nav.visit",
    links: [
      { path: "/slujbe/", label: "page.slujbe" },
      { path: "/cum-de-ajuns/", label: "page.cum-de-ajuns" },
      { path: "/cazare/", label: "page.cazare" },
      { path: "/contact/", label: "page.contact" },
    ],
  },
  {
    label: "nav.prayer",
    links: [
      { path: "/pomelnic/", label: "page.pomelnic" },
      { path: "/donations/", label: "page.donations" },
      { path: "/macarie/", label: "page.macarie" },
      { path: "/viata-si-activitatea/", label: "page.viata-si-activitatea" },
      { path: "/moastele/", label: "page.moastele" },
      { path: "/acatistul/", label: "page.acatistul" },
      { path: "/slujba/", label: "page.slujba" },
    ],
  },
  {
    label: "nav.news",
    links: [
      { path: "/posts/", label: "page.posts" },
      { path: "/galerie/", label: "page.galerie" },
    ],
  },
  {
    label: "nav.about",
    links: [
      { path: "/prezentare/", label: "page.prezentare" },
      { path: "/istoria/", label: "page.istoria" },
      { path: "/cronologie/", label: "page.cronologie" },
      { path: "/obstea/", label: "page.obstea" },
      { path: "/mitropolitul/", label: "page.mitropolitul" },
      { path: "/staretul/", label: "page.staretul" },
      { path: "/sfanta-treime/", label: "page.sfanta-treime" },
      { path: "/nasterea-maicii-domnului/", label: "page.nasterea-maicii-domnului" },
      { path: "/bunavestirea/", label: "page.bunavestirea" },
      { path: "/biblioteca/", label: "page.biblioteca" },
    ],
  },
];

/** Pages that exist only in Romanian (news). */
export const romanianOnly = ["/posts/"];
