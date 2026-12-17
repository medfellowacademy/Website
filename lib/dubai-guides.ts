import type { Metadata } from 'next';
import data from './dubai-guides-data.json';
import { DUBAI_SITE } from './dubai-courses';

// High-risk pregnancy topic cluster for Dubai: 2 guides under /dubai/ and 5 blog posts,
// taken from the "HRP" SEO briefs. Text may hold [label](/path) links.

export interface Cta { eyebrow: string; h: string; text: string; buttons: { label: string; href: string }[] }

export type Block =
  | { t: 'h2'; eyebrow: string | null; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'steps'; items: { title: string; text: string }[] }
  | { t: 'table'; rows: string[][] }
  | ({ t: 'cta' } & Cta)
  | { t: 'faq'; items: { title: string; text: string }[] }
  | { t: 'cards'; items: { title: string; text: string; href: string }[] };

export interface DubaiGuide {
  slug: string;
  path: string;
  kind: 'guide' | 'blog';
  schemaType: 'Article' | 'BlogPosting';
  title: string;
  shortTitle: string;
  description: string;
  keyword: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string[];
  stats: { value: string; label: string }[] | null;
  blocks: Block[];
  readMinutes: number;
}

export const dubaiGuides = data.pages as DubaiGuide[];
export const HRP_COURSE_PATH = '/dubai/courses/fellowship-in-high-risk-pregnancy';
export const HRP_IMAGE = '/courses/high-risk-pregnancy.jpg';
/** Shown as "Last updated" and used as the publish date. Change it when the copy changes. */
export const GUIDES_UPDATED = { iso: '2026-12-17', label: '17 December 2026', short: '17 Dec 2026' };

export function getDubaiGuide(path: string): DubaiGuide {
  const guide = dubaiGuides.find((g) => g.path === path);
  if (!guide) throw new Error(`No Dubai guide for ${path}`);
  return guide;
}

/** Removes [label](/path) link markup. */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export function guideMetadata(path: string): Metadata {
  const g = getDubaiGuide(path);
  const url = `${DUBAI_SITE}${g.path}`;
  const ogTitle = g.title.replace(/ \| MedFellow$/, '');
  return {
    title: { absolute: g.title },
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: url, languages: { 'en-AE': url } },
    openGraph: {
      type: 'article', locale: 'en_AE', url, siteName: 'MedFellow Academy', title: ogTitle, description: g.description,
      publishedTime: GUIDES_UPDATED.iso, modifiedTime: GUIDES_UPDATED.iso,
      images: [{ url: HRP_IMAGE, alt: g.keyword }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: g.description, images: [HRP_IMAGE] },
  };
}
