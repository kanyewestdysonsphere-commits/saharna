import type { ImageMetadata } from "astro";
import type { Key } from "@/i18n";

/** Album folders in src/assets/gallery/, in display order. The folder name is also the i18n key `gallery.<name>`. */
export const albumKeys = ["complex", "sfantaTreime", "cave", "nasterea", "relics"] as const;
export type AlbumKey = (typeof albumKeys)[number];

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/gallery/*/*.webp", { eager: true });

export type Album = { key: AlbumKey; label: Key; photos: ImageMetadata[] };

export const albums: Album[] = albumKeys.map((key) => ({
  key,
  label: `gallery.${key}` as Key,
  photos: Object.entries(files)
    .filter(([path]) => path.includes(`/gallery/${key}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, module]) => module.default),
}));

/** The widest landscape photo of the whole complex, used on the home page. */
export const heroPhoto = albums
  .flatMap((a) => a.photos)
  .filter((p) => p.width > p.height)
  .sort((a, b) => b.width - a.width)[0]!;
