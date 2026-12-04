import { MOCK } from "@/lib/config";
import { CATEGORIES, AGES, SERIES, BANNERS, FAQS } from "@/lib/mockData";
import type { Banner, Faq, Taxonomy } from "@/types";
import { get } from "./http";

export async function getTaxonomy(): Promise<Taxonomy> {
  if (MOCK) return { categories: CATEGORIES, ages: AGES, series: SERIES };
  return (await get<Taxonomy>("/taxonomy/")) || { categories: [], ages: [], series: [] };
}
export async function getBanners(): Promise<Banner[]> { return MOCK ? BANNERS : (await get<Banner[]>("/banners/")) || []; }
export async function getFaqs(): Promise<Faq[]> { return MOCK ? FAQS : (await get<Faq[]>("/faqs/")) || []; }
