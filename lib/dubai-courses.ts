import data from './dubai-courses-data.json';

// Copy for the Dubai hub (/dubai/courses) and its 15 course pages
// (/dubai/programs/[slug]), taken from the Dubai Course Cluster SEO briefs.

export interface TitledText { title: string; text: string }
export interface TitledList { title: string; items: string[] }
export interface LinkCard { title: string; text: string; href: string }
export interface Cta { h: string; text: string; buttons: string[] }
interface Heading { eyebrow: string; h: string }

export interface DubaiCourse {
  slug: string;
  name: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  audience: string;
  /** Lowest online fee in INR, used in the Course schema. */
  price: number;
  hero: Heading & { intro: string[] };
  what: Heading & { answer: string; facts: string[][] };
  why: Heading & { items: TitledText[] };
  eligibility: Heading & { intro: string; items: string[]; note: string; cta: Cta };
  curriculum: Heading & { intro: string; stages: TitledList[] };
  formats: Heading & { intro: string; items: TitledList[]; note: string };
  fees: Heading & { table: string[][]; note: string; cta: Cta };
  careers: Heading & { intro: string; items: TitledText[] };
  validity: Heading & { paragraphs: string[]; items: string[] };
  apply: Heading & { steps: TitledText[]; cta: Cta };
  faq: Heading & { items: TitledText[] };
  related: Heading & { items: LinkCard[] };
}

export interface DubaiHub {
  metaTitle: string;
  metaDescription: string;
  hero: Heading & { intro: string[] };
  what: Heading & { answer: string; facts: string[][] };
  groups: (Heading & { intro: string; cta: Cta | null; courses: (LinkCard & { bestFor: string })[] })[];
  how: Heading & { items: TitledList[]; cta: Cta };
  compare: Heading & { intro: string; table: string[][] };
  validity: Heading & { paragraphs: string[] };
  apply: Heading & { table: string[][]; steps: TitledText[]; cta: Cta };
  faq: Heading & { items: TitledText[] };
  more: Heading & { items: LinkCard[] };
}

export const DUBAI_SITE = 'https://www.medfellowacademy.com';
export const DUBAI_HUB_PATH = '/dubai/courses';
/** Shown as "Last updated" on every Dubai page. Change it when the copy changes. */
export const DUBAI_LAST_UPDATED = { iso: '2026-12-14', label: '14 December 2026' };

export const dubaiHub = data.hub as DubaiHub;
export const dubaiCourses = data.courses as DubaiCourse[];
export const dubaiCourseSlugs = dubaiCourses.map((c) => c.slug);

export function getDubaiCourse(slug: string): DubaiCourse | undefined {
  return dubaiCourses.find((c) => c.slug === slug);
}

export function faqSchema(url: string, items: TitledText[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.title,
      acceptedAnswer: { '@type': 'Answer', text: f.text },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${DUBAI_SITE}${item.path}`,
    })),
  };
}
