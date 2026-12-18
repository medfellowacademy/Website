import type { Metadata } from 'next';
import hrpData from './dubai-guides-data.json';
import fetalData from './dubai-fetal-guides-data.json';
import { DUBAI_SITE } from './dubai-courses';

// Dubai topic clusters, one per course: 2 guides under /dubai/ and 5 blog posts each,
// taken from the SEO briefs. Text may hold [label](/path) links.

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

export interface GuideCluster {
  courseName: string;
  coursePath: string;
  image: string;
  /** Heading above the list of the cluster's pages. */
  navTitle: string;
  /** Shown as "Last updated" and used as the publish date. Change it when the copy changes. */
  updated: { iso: string; label: string };
}

export interface DubaiGuide {
  cluster: GuideCluster;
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

const highRiskPregnancy: GuideCluster = {
  courseName: 'Fellowship in High-Risk Pregnancy',
  coursePath: '/dubai/courses/fellowship-in-high-risk-pregnancy',
  image: '/courses/high-risk-pregnancy.jpg',
  navTitle: 'High-Risk Pregnancy Guides',
  updated: { iso: '2026-12-17', label: '17 December 2026' },
};

const fetalMedicine: GuideCluster = {
  courseName: 'Fellowship in Fetal Medicine',
  coursePath: '/dubai/courses/fellowship-in-fetal-medicine',
  image: '/courses/fellowship-in-fetal-medicine.jpg',
  navTitle: 'Fetal Medicine Guides',
  updated: { iso: '2026-12-18', label: '18 December 2026' },
};

const withCluster = (pages: unknown, cluster: GuideCluster) =>
  (pages as Omit<DubaiGuide, 'cluster'>[]).map((page): DubaiGuide => ({ ...page, cluster }));

export const dubaiGuides: DubaiGuide[] = [
  ...withCluster(hrpData.pages, highRiskPregnancy),
  ...withCluster(fetalData.pages, fetalMedicine),
];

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
  const image = g.cluster.image;
  const updated = g.cluster.updated.iso;
  return {
    title: { absolute: g.title },
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: url, languages: { 'en-AE': url } },
    openGraph: {
      type: 'article', locale: 'en_AE', url, siteName: 'MedFellow Academy', title: ogTitle, description: g.description,
      publishedTime: updated, modifiedTime: updated,
      images: [{ url: image, alt: g.keyword }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: g.description, images: [image] },
  };
}
