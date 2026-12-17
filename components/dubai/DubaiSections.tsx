import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { DUBAI_LAST_UPDATED, type Cta, type LinkCard, type TitledList, type TitledText } from '@/lib/dubai-courses';

const WHATSAPP = 'https://wa.me/919985044993';

/** The briefs name each button; this decides where it goes. */
function ctaHref(label: string, topic: string): string {
  if (label === 'Apply Now') return '/apply';
  if (label === 'Chat on WhatsApp') {
    return `${WHATSAPP}?text=${encodeURIComponent(`Hi! I'm a doctor in the UAE and I'd like to know more about ${topic}.`)}`;
  }
  return '/contact';
}

export function CtaLink({ label, topic, className }: { label: string; topic: string; className: string }) {
  const href = ctaHref(label, topic);
  if (href.startsWith('https://')) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>;
  }
  return <Link href={href} className={className}>{label}</Link>;
}

const heroBtn = 'inline-flex items-center justify-center px-5 py-2.5 rounded-md text-sm font-semibold transition-colors';
export const heroPrimary = `${heroBtn} bg-white text-[#15401E] hover:bg-[#e8f2ea]`;
export const heroSecondary = `${heroBtn} border border-white/50 text-white hover:bg-white/10`;

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-white/70">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5" aria-hidden />}
            {item.path
              ? <Link href={item.path} className="text-white/80 hover:text-white hover:underline">{item.name}</Link>
              : <span aria-current="page" className="text-white">{item.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Section({ eyebrow, h, intro, tint, children }: {
  eyebrow: string; h: string; intro?: string; tint?: boolean; children: ReactNode;
}) {
  return (
    <section className={`py-12 lg:py-16 ${tint ? 'bg-[#F8FAF8] border-y border-[#E5E7EB]' : 'bg-white'}`}>
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <p className="section-label">{eyebrow}</p>
          <h2 className="section-title mb-3">{h}</h2>
          {intro && <p className="text-[0.9375rem] leading-relaxed text-[#4B5563] max-w-3xl">{intro}</p>}
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function FactsTable({ rows }: { rows: string[][] }) {
  return (
    <div className="border border-[#E5E7EB] rounded-lg overflow-hidden bg-white">
      <table className="w-full text-left text-[0.875rem]">
        <tbody>
          {rows.map(([label, value], i) => (
            <tr key={label} className={i ? 'border-t border-[#E5E7EB]' : ''}>
              <th scope="row" className="w-2/5 sm:w-1/3 align-top px-4 py-3 font-semibold text-[#15401E] bg-[#F1F7F2]">{label}</th>
              <td className="align-top px-4 py-3 text-[#374151]">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** First row is the header row. */
export function DataTable({ rows, caption }: { rows: string[][]; caption: string }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[560px] text-left text-[0.875rem]">
        <thead>
          <tr className="bg-[#15401E]">
            {head.map((cell, i) => cell
              ? <th key={i} scope="col" className="px-4 py-3 font-semibold" style={{ color: '#FFFFFF' }}>{cell}</th>
              : <td key={i} />)}
          </tr>
        </thead>
        <tbody>
          {body.map((row) => (
            <tr key={row[0]} className="border-t border-[#E5E7EB]">
              <th scope="row" className="px-4 py-3 align-top font-semibold text-[#15401E]">{row[0]}</th>
              {row.slice(1).map((cell, i) => <td key={i} className="px-4 py-3 align-top text-[#374151]">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#374151]">
          <Check className="w-4 h-4 mt-1 shrink-0 text-[#2E7D3E]" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TextCards({ items, cols = 3 }: { items: TitledText[]; cols?: 2 | 3 }) {
  return (
    <div className={`grid gap-4 ${cols === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {items.map((item) => (
        <div key={item.title} className="card p-5">
          <h3 className="text-base font-semibold text-[#111827] mb-1.5">{item.title}</h3>
          <p className="text-[0.875rem] leading-relaxed text-[#4B5563]">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/** `labels` adds a small tag above each card, e.g. "Module 1". */
export function ListCards({ items, labels }: { items: TitledList[]; labels?: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <div key={item.title} className="card p-5 sm:p-6">
          {labels && <p className="text-[0.75rem] font-semibold text-[#2E7D3E] mb-1">{labels[i]}</p>}
          <h3 className="text-base font-semibold text-[#111827] mb-3">{item.title}</h3>
          <CheckList items={item.items} />
        </div>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: TitledText[] }) {
  return (
    <ol className="space-y-5">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span aria-hidden className="w-9 h-9 shrink-0 rounded-full bg-[#15401E] text-white text-sm font-semibold flex items-center justify-center">{i + 1}</span>
          <div className="pt-1">
            <h3 className="text-base font-semibold text-[#111827]">{step.title}</h3>
            <p className="text-[0.9375rem] leading-relaxed text-[#4B5563] mt-0.5">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Native <details>, so every answer is in the HTML without JavaScript. */
export function FaqList({ items, renderText }: { items: TitledText[]; renderText?: (text: string) => ReactNode }) {
  return (
    <div className="border border-[#E5E7EB] rounded-lg bg-white divide-y divide-[#E5E7EB]">
      {items.map((item, i) => (
        <details key={item.title} open={i === 0} className="group">
          <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <h3 className="text-[0.9375rem] font-semibold text-[#111827]">{item.title}</h3>
            <ChevronDown className="w-4 h-4 shrink-0 text-[#15401E] transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-[#4B5563]">{renderText ? renderText(item.text) : item.text}</p>
        </details>
      ))}
    </div>
  );
}

export function LinkCards({ items }: { items: LinkCard[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="card p-5 block group">
          <h3 className="text-base font-semibold text-[#15401E] mb-1.5 group-hover:underline">{item.title}</h3>
          <p className="text-[0.875rem] leading-relaxed text-[#4B5563]">{item.text}</p>
        </Link>
      ))}
    </div>
  );
}

export function CtaBand({ cta, topic }: { cta: Cta; topic: string }) {
  return (
    <aside className="bg-white py-6">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto rounded-xl bg-[#15401E] px-6 py-8 sm:px-10 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <p className="text-xl font-semibold mb-1.5" style={{ color: '#FFFFFF' }}>{cta.h}</p>
            <p className="text-[0.9375rem] leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>{cta.text}</p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            {cta.buttons.map((label, i) => (
              <CtaLink key={label} label={label} topic={topic} className={i ? heroSecondary : heroPrimary} />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export function LastUpdated() {
  return (
    <p className="text-[0.8125rem] mt-5" style={{ color: 'rgba(255,255,255,0.7)' }}>
      Last updated: <time dateTime={DUBAI_LAST_UPDATED.iso}>{DUBAI_LAST_UPDATED.label}</time>
    </p>
  );
}

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
