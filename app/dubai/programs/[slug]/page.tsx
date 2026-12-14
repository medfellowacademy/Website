import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Breadcrumbs, CheckList, CtaBand, CtaLink, DataTable, FactsTable, FaqList, JsonLd, LastUpdated, LinkCards, ListCards,
  Section, Steps, TextCards, heroPrimary, heroSecondary,
} from '@/components/dubai/DubaiSections';
import {
  breadcrumbSchema, DUBAI_HUB_PATH, DUBAI_SITE, dubaiCourseSlugs, faqSchema, getDubaiCourse, type DubaiCourse,
} from '@/lib/dubai-courses';
import { getProgramImage } from '@/lib/course-images';

interface PageProps { params: Promise<{ slug: string }> }

export const dynamicParams = false;

export function generateStaticParams() {
  return dubaiCourseSlugs.map((slug) => ({ slug }));
}

const courseUrl = (course: DubaiCourse) => `${DUBAI_SITE}/dubai/programs/${course.slug}`;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const course = getDubaiCourse((await params).slug);
  if (!course) return {};
  const url = courseUrl(course);
  const ogTitle = course.metaTitle.replace(' | MedFellow', '');
  const image = { url: getProgramImage(course.slug), alt: `${course.name} for doctors in Dubai` };
  return {
    title: course.metaTitle,
    description: course.metaDescription,
    keywords: course.keywords,
    alternates: { canonical: url, languages: { 'en-AE': url } },
    openGraph: {
      type: 'website', locale: 'en_AE', url, siteName: 'MedFellow Academy',
      title: ogTitle, description: course.metaDescription, images: [image],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: course.metaDescription, images: [image.url] },
  };
}

function courseGraph(course: DubaiCourse) {
  const url = courseUrl(course);
  return [
    {
      '@type': 'Course', '@id': `${url}#course`, name: course.name, description: course.metaDescription, url,
      inLanguage: 'en', courseCode: course.slug,
      provider: { '@type': 'EducationalOrganization', name: 'MedFellow Academy', url: DUBAI_SITE },
      educationalCredentialAwarded: 'Fellowship certificate issued by MedFellow Academy',
      audience: {
        '@type': 'Audience', audienceType: course.audience, geographicArea: { '@type': 'City', name: 'Dubai' },
      },
      hasCourseInstance: [
        {
          '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT10H', duration: 'P12M',
          location: { '@type': 'VirtualLocation', url },
        },
        { '@type': 'CourseInstance', courseMode: 'blended', courseWorkload: 'PT10H', duration: 'P12M' },
      ],
      offers: {
        '@type': 'Offer', category: 'Paid', price: String(course.price), priceCurrency: 'INR',
        availability: 'https://schema.org/InStock', url: `${DUBAI_SITE}/apply`,
      },
    },
    faqSchema(url, course.faq.items),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Dubai Fellowship Courses', path: DUBAI_HUB_PATH },
      { name: course.crumb, path: `/dubai/programs/${course.slug}` },
    ]),
  ];
}

const bodyText = 'text-[0.9375rem] leading-relaxed text-[#374151]';
const MODULES = ['Module 1', 'Module 2', 'Module 3', 'Module 4'];

export default async function DubaiCoursePage({ params }: PageProps) {
  const course = getDubaiCourse((await params).slug);
  if (!course) notFound();

  const topic = `the ${course.name}`;
  const { hero, what, why, eligibility, curriculum, formats, fees, careers, validity, apply, faq, related } = course;
  // The last paragraph of the validity section introduces its list.
  const validityIntro = validity.paragraphs.slice(0, -1);
  const validityListLabel = validity.paragraphs[validity.paragraphs.length - 1];

  return (
    <div className="min-h-screen bg-white">
      <JsonLd graph={courseGraph(course)} />
      <Navbar />
      <main>
        <section className="bg-[#15401E] py-12 lg:py-16">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto">
              <Breadcrumbs
                items={[
                  { name: 'Home', path: '/' },
                  { name: 'Dubai Fellowship Courses', path: DUBAI_HUB_PATH },
                  { name: course.crumb },
                ]}
              />
              <div className="grid lg:grid-cols-[1fr_380px] gap-9 lg:gap-12 items-center">
                <div>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-wider mb-3" style={{ color: '#86EFAC' }}>{hero.eyebrow}</p>
                  <h1 className="text-[clamp(1.625rem,3.6vw,2.375rem)] font-bold leading-tight mb-5" style={{ color: '#FFFFFF' }}>{hero.h}</h1>
                  {hero.intro.map((p) => (
                    <p key={p} className="text-base leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.85)' }}>{p}</p>
                  ))}
                  <p className="text-[0.9375rem]" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    Compare it with our other{' '}
                    <Link href={DUBAI_HUB_PATH} className="underline underline-offset-2 hover:no-underline" style={{ color: '#FFFFFF' }}>
                      online fellowship courses in Dubai
                    </Link>.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <CtaLink label="Apply Now" topic={topic} className={heroPrimary} />
                    <CtaLink label="Talk to an Advisor" topic={topic} className={heroSecondary} />
                  </div>
                  <LastUpdated />
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0f2e15]">
                  <Image
                    src={getProgramImage(course.slug)}
                    alt={`${course.keywords[0]}, 12 months part-time for doctors in the UAE`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section eyebrow={what.eyebrow} h={what.h} intro={what.answer}>
          <FactsTable rows={what.facts} />
        </Section>

        <Section eyebrow={why.eyebrow} h={why.h} tint>
          <TextCards items={why.items} />
        </Section>

        <Section eyebrow={eligibility.eyebrow} h={eligibility.h} intro={eligibility.intro}>
          <CheckList items={eligibility.items} />
          <p className={`${bodyText} mt-6 max-w-3xl`}>{eligibility.note}</p>
        </Section>
        <CtaBand cta={eligibility.cta} topic={topic} />

        <Section eyebrow={curriculum.eyebrow} h={curriculum.h} intro={curriculum.intro}>
          <ListCards items={curriculum.stages} labels={MODULES} />
        </Section>

        <Section eyebrow={formats.eyebrow} h={formats.h} intro={formats.intro} tint>
          <ListCards items={formats.items} />
          <p className={`${bodyText} mt-6 max-w-3xl`}>{formats.note}</p>
        </Section>

        <Section eyebrow={fees.eyebrow} h={fees.h}>
          <DataTable rows={fees.table} caption={fees.h} />
          <p className="text-[0.875rem] leading-relaxed text-[#6B7280] mt-4 max-w-3xl">{fees.note}</p>
        </Section>
        <CtaBand cta={fees.cta} topic={topic} />

        <Section eyebrow={careers.eyebrow} h={careers.h} intro={careers.intro}>
          <TextCards items={careers.items} cols={2} />
        </Section>

        <Section eyebrow={validity.eyebrow} h={validity.h} tint>
          <div className="space-y-4 max-w-3xl">
            {validityIntro.map((p) => <p key={p} className={bodyText}>{p}</p>)}
            <p className={`${bodyText} font-semibold`}>{validityListLabel}</p>
            <CheckList items={validity.items} />
          </div>
        </Section>

        <Section eyebrow={apply.eyebrow} h={apply.h}>
          <Steps steps={apply.steps} />
        </Section>
        <CtaBand cta={apply.cta} topic={topic} />

        <Section eyebrow={faq.eyebrow} h={faq.h}>
          <FaqList items={faq.items} />
        </Section>

        <Section eyebrow={related.eyebrow} h={related.h} tint>
          <LinkCards items={related.items} />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
