import type { Lang } from "@/i18n";
import type { Key } from "@/i18n";
import days from "@/data/schedule.json";

type Service = { time: string; name: string; nameEn?: string; nameRu?: string; note?: string; noteEn?: string; noteRu?: string };
type Block = { title?: string; services: Service[] };

export type Day = { key: "monWed" | "thu" | "fri" | "sat" | "sun"; label: Key; blocks: { title?: Key; services: Service[] }[] };

const blockTitles: Record<string, Key> = { first: "schedule.firstLiturgy", second: "schedule.secondLiturgy" };

export const schedule: Day[] = (Object.keys(days) as Day["key"][]).map((key) => ({
  key,
  label: `schedule.${key}` as Key,
  blocks: (days[key] as { blocks: Block[] }).blocks.map((b) => ({ title: b.title ? blockTitles[b.title] : undefined, services: b.services })),
}));

/** The service name or note in the reader's language; Romanian when not translated. */
export function pick(service: Service, field: "name" | "note", lang: Lang): string | undefined {
  const suffix = lang === "en" ? "En" : lang === "ru" ? "Ru" : "";
  return (service[`${field}${suffix}` as keyof Service] as string | undefined) || service[field];
}
