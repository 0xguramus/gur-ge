import { getCollection } from 'astro:content';
import { existsSync } from 'node:fs';
import path from 'node:path';
export const SITE = { title: 'genius.ge', description: 'პირადი ჩანაწერები ფსიქოლოგიაზე, ჯანსაღ ცხოვრებაზე, ბიზნესსა და მარკეტინგზე.' };
export const CATEGORIES = {
  psychology: 'ფსიქოლოგია',
  health: 'ჯანსაღი ცხოვრება',
  business: 'ბიზნესი და მარკეტინგი',
  notes: 'ჩანაწერები',
} as const;
export type Cat = keyof typeof CATEGORIES;
export const PAGE_SIZE = 20;
/** სურათის მისამართი, თუ ფაილი ნამდვილად არსებობს public/-ში; სხვა შემთხვევაში undefined (გატეხილი სურათი რომ არ გამოჩნდეს) */
export const postImage = (src?: string) => {
  if (!src) return undefined;
  if (!src.startsWith('/')) return src;
  return existsSync(path.join(process.cwd(), 'public', src)) ? src : undefined;
};
const MONTHS = ['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'];
export const fmt = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`;
/** ჩანაწერის მისამართი: ძველი მისამართი, თუ მითითებულია, სხვა შემთხვევაში /posts/<id>/ */
export const postUrl = (p: { id: string; data: { legacyPath?: string } }) => {
  const lp = p.data.legacyPath?.trim();
  if (!lp) return `/posts/${p.id}/`;
  return '/' + lp.replace(/^\/+|\/+$/g, '') + '/';
};
export async function getPosts() {
  return (await getCollection('posts', p => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
}

/** რამდენიმე ჩანაწერს ერთი და იგივე ფოტო აქვს. სიაში თითოეულს ფოტოს სხვა ნაწილი ვაჩვენოთ: 0 = უცვლელი, 1–5 = .cr1–.cr5 */
let crops: Map<string, number> | undefined;
export async function cropOf(id: string) {
  if (!crops) {
    crops = new Map(); const seen = new Map<string, number>();
    for (const p of await getPosts()) { const i = p.data.image; if (!i) continue; const n = seen.get(i) ?? 0; crops.set(p.id, n % 6); seen.set(i, n + 1); }
  }
  return crops.get(id) ?? 0;
}

export const tagSlug = (t: string) => t.trim().toLowerCase().replace(/\s+/g, '-');
export const readingTime = (body = '') => {
  const words = body.replace(/[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
};
export const rtLabel = (min: number) => `${min} წთ საკითხავი`;
export async function getTags() {
  const map = new Map<string, { name: string; count: number }>();
  for (const p of await getPosts()) for (const t of p.data.tags) {
    const k = tagSlug(t); const e = map.get(k) ?? { name: t.trim(), count: 0 }; e.count++; map.set(k, e);
  }
  return [...map.entries()].map(([slug, v]) => ({ slug, ...v })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ka'));
}
