import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Breadcrumbs, CtaBand, CtaLink, DataTable, FactsTable, FaqList, JsonLd, LastUpdated, LinkCards, ListCards, Section, Steps,
  heroPrimary, heroSecondary,
} from '@/components/dubai/DubaiSections';
import { breadcrumbSchema, DUBAI_HUB_PATH, DUBAI_SITE, dubaiCourses, dubaiHub as hub, faqSchema } from '@/lib/dubai-courses';
import { getProgramImage } from '@/lib/course-images';

const PAGE_URL = `${DUBAI_SITE}${DUBAI_HUB_PATH}`;
const TOPIC = 'your online fellowship courses';

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  keywords: [
    'online fellowship courses in Dubai', 'Dubai fellowship course online for doctors', 'medical fellowship courses in UAE',
    'online fellowship for doctors in Dubai', 'fellowship courses after MBBS in Dubai',
  ],
  alternates: { canonical: PAGE_URL, languages: { 'en-AE': PAGE_URL } },
  openGraph: {
    type: 'website', locale: 'en_AE', url: PAGE_URL, siteName: 'MedFellow Academy',
    title: hub.hero.h, description: hub.metaDescription,
    images: [{ url: '/logo.png', width: 1200, height: 630, alt: 'MedFellow Academy' }],
  },
  twitter: { card: 'summary_large_image', title: hub.hero.h, description: hub.metaDescription, images: ['/logo.png'] },
};

const graph = [
  {
    '@type': 'CollectionPage', '@id': `${PAGE_URL}#page`, url: PAGE_URL, name: hub.hero.h, description: hub.metaDescription,
    about: { '@type': 'Thing', name: 'Medical fellowship courses' }, inLanguage: 'en',
  },
  {
    '@type': 'ItemList', '@id': `${PAGE_URL}#courses`,
    itemListElement: dubaiCourses.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, url: `${DUBAI_SITE}/dubai/programs/${c.slug}`, name: c.name,
    })),
  },
  {
    '@type': 'EducationalOrganization', '@id': `${DUBAI_SITE}#org`, name: 'MedFellow Academy', url: DUBAI_SITE,
    email: 'info@medfellow.in', areaServed: ['Dubai', 'United Arab Emirates'],
    sameAs: [
      'https://www.linkedin.com/in/medfellow-academy-4628823b8/',
      'https://www.facebook.com/people/MedFellow-Academy/61576370840302/',
      'https://www.instagram.com/medfellow_academy/',
    ],
  },
  faqSchema(PAGE_URL, hub.faq.items),
  breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Dubai Fellowship Courses', path: DUBAI_HUB_PATH }]),
];

export default function DubaiCoursesHub() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd graph={graph} />
      <Navbar />
      <main>
        <section className="bg-[#15401E] py-12 lg:py-16">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto">
              <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Dubai Fellowship Courses' }]} />
              <p className="text-[0.75rem] font-semibold uppercase tracking-wider mb-3" style={{ color: '#86EFAC' }}>{hub.hero.eyebrow}</p>
              <h1 className="text-[clamp(1.75rem,4.2vw,2.75rem)] font-bold leading-tight mb-5 max-w-3xl" style={{ color: '#FFFFFF' }}>{hub.hero.h}</h1>
              {hub.hero.intro.map((p) => (
                <p key={p} className="text-base leading-relaxed mb-3 max-w-3xl" style={{ color: 'rgba(255,255,255,0.85)' }}>{p}</p>
              ))}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <a href="#courses" className={heroPrimary}>Explore Courses</a>
                <CtaLink label="Talk to an Advisor" topic={TOPIC} className={heroSecondary} />
              </div>
              <LastUpdated />
            </div>
          </div>
        </section>

        <Section eyebrow={hub.what.eyebrow} h={hub.what.h} intro={hub.what.answer}>
          <FactsTable rows={hub.what.facts} />
        </Section>

        <div id="courses" className="scroll-mt-16">
          {hub.groups.map((group, i) => (
            <div key={group.h}>
              <Section eyebrow={group.eyebrow} h={group.h} intro={group.intro} tint={i % 2 === 0}>
                <div className="grid gap-5 sm:grid-cols-2">
                  {group.courses.map((course) => (
                    <Link key={course.href} href={course.href} className="card overflow-hidden flex flex-col group">
                      <div className="relative aspect-[16/9] bg-[#e8f2ea]">
                        <Image
                          src={getProgramImage(course.href.split('/').pop() ?? '')}
                          alt={`${course.title} for doctors in Dubai`}
                          fill
                          sizes="(max-width: 640px) 100vw, 500px"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-[1.0625rem] font-semibold text-[#15401E] mb-1.5 group-hover:underline">{course.title}</h3>
                        <p className="text-[0.875rem] leading-relaxed text-[#374151] mb-2">{course.text}</p>
                        <p className="text-[0.875rem] leading-relaxed text-[#6B7280] mb-4">{course.bestFor}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#15401E]">
                          View course <ArrowRight className="w-4 h-4" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Section>
              {group.cta && <CtaBand cta={group.cta} topic={TOPIC} />}
            </div>
          ))}
        </div>

        <Section eyebrow={hub.how.eyebrow} h={hub.how.h} tint>
          <ListCards items={hub.how.items} />
        </Section>
        <CtaBand cta={hub.how.cta} topic={TOPIC} />

        <Section eyebrow={hub.compare.eyebrow} h={hub.compare.h} intro={hub.compare.intro}>
          <DataTable rows={hub.compare.table} caption={hub.compare.h} />
        </Section>

        <Section eyebrow={hub.validity.eyebrow} h={hub.validity.h} tint>
          <div className="space-y-4 max-w-3xl">
            {hub.validity.paragraphs.map((p) => <p key={p} className="text-[0.9375rem] leading-relaxed text-[#374151]">{p}</p>)}
          </div>
        </Section>

        <Section eyebrow={hub.apply.eyebrow} h={hub.apply.h}>
          <div className="mb-9"><DataTable rows={hub.apply.table} caption="Fellowship fees in INR and AED" /></div>
          <Steps steps={hub.apply.steps} />
        </Section>
        <CtaBand cta={hub.apply.cta} topic={TOPIC} />

        <Section eyebrow={hub.faq.eyebrow} h={hub.faq.h}>
          <FaqList items={hub.faq.items} />
        </Section>

        <Section eyebrow={hub.more.eyebrow} h={hub.more.h} tint>
          <LinkCards items={hub.more.items} />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
