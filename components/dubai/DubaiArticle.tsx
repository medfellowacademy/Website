import { Fragment, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Breadcrumbs, CheckList, FaqList, JsonLd, LinkCards } from '@/components/dubai/DubaiSections';
import { breadcrumbSchema, DUBAI_HUB_PATH, DUBAI_SITE, faqSchema } from '@/lib/dubai-courses';
import {
  dubaiGuides, getDubaiGuide, GUIDES_UPDATED, HRP_COURSE_PATH, HRP_IMAGE, plainText, type Block, type Cta,
} from '@/lib/dubai-guides';

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith('http')) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

/** Renders text with [label](/path) links. */
function Rich({ text, linkClass = 'text-[#15401E] font-medium underline underline-offset-2 hover:no-underline' }: { text: string; linkClass?: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index));
    out.push(<SmartLink key={m.index} href={m[2]} className={linkClass}>{m[1]}</SmartLink>);
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const bodyText = 'text-[1rem] leading-[1.75] text-[#374151]';

function ArticleCta({ cta }: { cta: Cta }) {
  return (
    <aside className="my-10 rounded-xl bg-[#15401E] px-6 py-7 sm:px-8">
      <p className="text-[0.75rem] font-semibold uppercase tracking-wider mb-2" style={{ color: '#86EFAC' }}>{cta.eyebrow}</p>
      <h2 className="text-xl sm:text-2xl font-semibold leading-snug mb-2" style={{ color: '#FFFFFF' }}>{cta.h}</h2>
      <p className="text-[0.9375rem] leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.85)' }}>
        <Rich text={cta.text} linkClass="underline underline-offset-2 hover:no-underline text-white" />
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        {cta.buttons.map((b, i) => (
          <SmartLink
            key={b.label}
            href={b.href}
            className={`inline-flex items-center justify-center px-5 py-2.5 rounded-md text-sm font-semibold transition-colors ${
              i ? 'border border-white/50 text-white hover:bg-white/10' : 'bg-white text-[#15401E] hover:bg-[#e8f2ea]'
            }`}
          >
            {b.label}
          </SmartLink>
        ))}
      </div>
    </aside>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case 'h2':
      return (
        <div id={slugify(block.text)} className="pt-8 scroll-mt-24">
          {block.eyebrow && <p className="section-label">{block.eyebrow}</p>}
          <h2 className="text-[1.5rem] sm:text-[1.75rem] font-bold leading-tight text-[#111827] mb-4">{block.text}</h2>
        </div>
      );
    case 'h3':
      return <h3 className="text-[1.1875rem] font-semibold text-[#111827] mt-6 mb-2">{block.text}</h3>;
    case 'p':
      return <p className={`${bodyText} mb-4`}><Rich text={block.text} /></p>;
    case 'ul':
      return (
        <div className="mb-5">
          <CheckList items={block.items.map(plainText)} />
        </div>
      );
    case 'steps':
      return (
        <ol className="mb-6 space-y-4">
          {block.items.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span aria-hidden className="w-8 h-8 shrink-0 rounded-full bg-[#15401E] text-white text-sm font-semibold flex items-center justify-center">{i + 1}</span>
              <p className={`${bodyText} pt-0.5`}>
                <strong className="text-[#111827]">{s.title}.</strong> <Rich text={s.text} />
              </p>
            </li>
          ))}
        </ol>
      );
    case 'table': {
      const [head, ...rows] = block.rows;
      return (
        <div className="mb-6 overflow-x-auto border border-[#E5E7EB] rounded-lg" tabIndex={0} role="region" aria-label={head.join(', ')}>
          <table className={`w-full text-left text-[0.875rem] ${head.length > 3 ? 'min-w-[480px]' : ''}`}>
            <thead>
              <tr className="bg-[#15401E]">
                {head.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold" style={{ color: '#FFFFFF' }}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-[#E5E7EB] bg-white">
                  <th scope="row" className="px-4 py-3 font-semibold text-[#15401E] align-top">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i} className="px-4 py-3 text-[#374151] align-top">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case 'cta':
      return <ArticleCta cta={block} />;
    case 'faq':
      return (
        <div className="mb-6">
          <FaqList items={block.items} renderText={(text) => <Rich text={text} />} />
        </div>
      );
    case 'cards':
      return <div className="mb-4 [&_.grid]:lg:grid-cols-2"><LinkCards items={block.items} /></div>;
  }
}

export default function DubaiArticle({ path }: { path: string }) {
  const g = getDubaiGuide(path);
  const url = `${DUBAI_SITE}${g.path}`;
  const faq = g.blocks.find((b) => b.t === 'faq');
  const crumbs = g.kind === 'blog'
    ? [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: g.shortTitle, path: g.path }]
    : [{ name: 'Home', path: '/' }, { name: 'Dubai Courses', path: DUBAI_HUB_PATH }, { name: g.shortTitle, path: g.path }];

  const graph: object[] = [
    {
      '@type': g.schemaType,
      '@id': `${url}#article`,
      headline: g.h1,
      description: g.description,
      url,
      mainEntityOfPage: url,
      image: `${DUBAI_SITE}${HRP_IMAGE}`,
      inLanguage: 'en',
      datePublished: GUIDES_UPDATED.iso,
      dateModified: GUIDES_UPDATED.iso,
      keywords: g.keywords.join(', '),
      about: { '@type': 'Course', name: 'Fellowship in High-Risk Pregnancy', url: `${DUBAI_SITE}${HRP_COURSE_PATH}` },
      author: { '@type': 'Organization', name: 'MedFellow Academy', url: DUBAI_SITE },
      publisher: {
        '@type': 'Organization', name: 'MedFellow Academy', url: DUBAI_SITE,
        logo: { '@type': 'ImageObject', url: `${DUBAI_SITE}/logo.png` },
      },
    },
    breadcrumbSchema(crumbs),
  ];
  if (faq?.t === 'faq') graph.push(faqSchema(url, faq.items.map((f) => ({ title: f.title, text: plainText(f.text) }))));

  return (
    <div className="min-h-screen bg-white">
      <JsonLd graph={graph} />
      <Navbar />
      <main>
        <section className="bg-[#15401E] py-12 lg:py-14">
          <div className="container-custom">
            <div className="max-w-6xl mx-auto">
              <Breadcrumbs items={crumbs.map((c, i) => (i === crumbs.length - 1 ? { name: c.name } : c))} />
              <div className="max-w-3xl">
                <p className="text-[0.75rem] font-semibold uppercase tracking-wider mb-3" style={{ color: '#86EFAC' }}>{g.eyebrow}</p>
                <h1 className="text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-tight mb-5" style={{ color: '#FFFFFF' }}>{g.h1}</h1>
                {g.intro.map((p) => (
                  <p key={p} className="text-base leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    <Rich text={p} linkClass="underline underline-offset-2 hover:no-underline text-white" />
                  </p>
                ))}
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] mt-5" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  <span>By MedFellow Academy</span>
                  <span>Last updated: <time dateTime={GUIDES_UPDATED.iso}>{GUIDES_UPDATED.label}</time></span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" aria-hidden />{g.readMinutes} min read</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {g.stats && (
          <section className="bg-[#F8FAF8] border-b border-[#E5E7EB]" aria-label="Fellowship at a glance">
            <div className="container-custom">
              <dl className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E7EB]">
                {g.stats.map((s) => (
                  <div key={s.value} className="bg-[#F8FAF8] px-4 py-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block text-lg font-bold text-[#15401E]">{s.value}</span>
                      <span className="block text-[0.8125rem] text-[#4B5563] mt-0.5">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <div className="container-custom py-10 lg:py-14">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14">
            <article className="min-w-0">
              {g.blocks.map((b, i) => <Fragment key={i}><BlockView block={b} /></Fragment>)}
            </article>

            <aside className="space-y-6 self-start">
              <div className="card overflow-hidden">
                <div className="relative aspect-[16/9]">
                  <Image src={HRP_IMAGE} alt="Online fellowship in high-risk pregnancy for doctors in Dubai" fill sizes="300px" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-base font-semibold text-[#111827] mb-1">Fellowship in High-Risk Pregnancy</p>
                  <p className="text-[0.875rem] text-[#4B5563] mb-4">12 months, part-time, online or hybrid. Built for OBG doctors working in Dubai and the UAE.</p>
                  <div className="flex flex-col gap-2">
                    <Link href="/apply" className="btn-primary justify-center">Apply Now</Link>
                    <Link href={HRP_COURSE_PATH} className="btn-outline justify-center">View the Course</Link>
                  </div>
                </div>
              </div>
              <nav aria-label="High-risk pregnancy guides" className="card p-5">
                <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-[#15401E] mb-3">High-Risk Pregnancy Guides</p>
                <ul className="space-y-2.5">
                  {dubaiGuides.map((other) => (
                    <li key={other.path}>
                      {other.path === g.path
                        ? <span aria-current="page" className="text-[0.875rem] font-semibold text-[#111827]">{other.shortTitle}</span>
                        : <Link href={other.path} className="text-[0.875rem] text-[#15401E] hover:underline">{other.shortTitle}</Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
