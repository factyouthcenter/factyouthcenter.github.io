import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export const slugOf = (id: string) => id.split('/').slice(1).join('/');
const inLang = (lang: Lang) => (e: { id: string; data: { draft?: boolean } }) =>
  e.id.startsWith(`${lang}/`) && !(import.meta.env.PROD && e.data.draft);

const RANK = { upcoming: 0, ongoing: 0, completed: 1 } as const;

/** Upcoming and ongoing first, then newest first. */
export async function getProjects(lang: Lang) {
  return (await getCollection('projects', inLang(lang))).sort(
    (a, b) => RANK[a.data.status] - RANK[b.data.status] || +b.data.startDate - +a.data.startDate,
  );
}
/** Active first, then by title. */
export async function getWorkshops(lang: Lang) {
  return (await getCollection('workshops', inLang(lang))).sort(
    (a, b) => Number(b.data.active) - Number(a.data.active) || a.data.title.localeCompare(b.data.title, lang),
  );
}
export async function getNews(lang: Lang) {
  return (await getCollection('news', inLang(lang))).sort((a, b) => +b.data.date - +a.data.date);
}

export async function getTeam(lang: Lang) {
  return (await getCollection('team', inLang(lang))).sort((a, b) => a.data.order - b.data.order);
}

export const isEuropean = (p: CollectionEntry<'projects'>) => p.data.type === 'erasmus-plus' || p.data.type === 'mobility';

const locale = (lang: Lang) => (lang === 'el' ? 'el-GR' : 'en-GB');
export const formatDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
export const formatRange = (a: Date, b: Date | undefined, lang: Lang) =>
  b
    ? new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatRange(a, b)
    : formatDate(a, lang);
/** An ongoing project without an end date reads "since ...". */
export const projectDates = (d: CollectionEntry<'projects'>['data'], lang: Lang) =>
  d.status === 'ongoing' && !d.endDate
    ? `${lang === 'el' ? 'από' : 'since'} ${formatDate(d.startDate, lang)}`
    : formatRange(d.startDate, d.endDate, lang);
