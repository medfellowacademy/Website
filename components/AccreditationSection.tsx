import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Award, Globe, CheckCircle2 } from "lucide-react";

const TRUST_ICONS = [Globe, ShieldCheck, Award, CheckCircle2];

const DEFAULT_TRUST_POINTS = [
  { title: "40+ countries",    desc: "Certificates accepted globally" },
  { title: "Quality assured",  desc: "Rigorous curriculum by ACTD" },
  { title: "Career validated", desc: "Recognised by top hospitals" },
  { title: "Annually audited", desc: "Highest international standards" },
];

interface AccreditationProps {
  heading?: string;
  body?: string;
  ctaText?: string;
  badgeCaption?: string;
  trustPoints?: { title: string; desc: string }[];
  /** When set, the CTA opens this action (e.g. a landing-page enquiry form) instead of linking to /apply. */
  onCtaClick?: () => void;
  /** Also show the IAO (International Accreditation Organization) badge next to ACTD. */
  showIao?: boolean;
}

const IAO_TEXT = 'MedFellow Academy is also accredited by the International Accreditation Organization (IAO), whose International Accreditation Commission evaluates institutions for academic quality and integrity.';

export default function AccreditationSection({ heading, body, ctaText, badgeCaption, trustPoints, onCtaClick, showIao }: AccreditationProps = {}) {
  const displayPoints = (trustPoints && trustPoints.length > 0) ? trustPoints : DEFAULT_TRUST_POINTS;
  const baseHeading = heading || 'Globally accredited by ACTD';
  const headingText = showIao && !baseHeading.includes('IAO') ? baseHeading.replace('ACTD', 'ACTD & IAO') : baseHeading;
  const highlight = headingText.match(/ACTD(?: & IAO)?|IAO/)?.[0] ?? '';
  const baseBody = body || 'MedFellow Academy programs are internationally accredited by the American Council of Training and Development — your gateway to a globally recognised fellowship certificate.';
  return (
    <section className="section-padding bg-[#15401E] overflow-hidden">
      <div className="container-custom">

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-16 items-center">

          {/* Right: accreditation badges — shown first on mobile, last on desktop */}
          <div className="flex flex-col items-center gap-3 order-first lg:order-last">
            {showIao ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-[360px]">
                {[
                  { src: '/accreditations/ACTD.png', alt: 'ACTD Accreditation', name: 'ACTD', full: 'American Council of Training and Development' },
                  { src: '/accreditations/IAO.webp', alt: 'IAO Accreditation', name: 'IAO', full: 'International Accreditation Organization' },
                ].map(b => (
                  <div key={b.name} className="flex flex-col items-center gap-2">
                    <div
                      className="w-full aspect-square rounded-xl flex items-center justify-center"
                      style={{ background: '#FFFFFF', border: '2px solid rgba(240,192,64,0.50)' }}
                    >
                      <Image
                        src={b.src}
                        alt={b.alt}
                        width={400}
                        height={400}
                        quality={100}
                        sizes="(max-width: 640px) 140px, 170px"
                        className="w-[78%] h-[78%] object-contain"
                      />
                    </div>
                    <p className="text-[0.6875rem] text-center leading-snug" style={{ color: 'rgba(255,255,255,0.60)' }}>
                      <span className="block font-semibold text-white">{b.name}</span>
                      {b.full}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="w-40 h-40 sm:w-52 sm:h-52 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: '#FFFFFF', border: '2px solid rgba(240,192,64,0.50)' }}
              >
                <Image
                  src="/accreditations/ACTD.png"
                  alt="ACTD Accreditation"
                  width={400}
                  height={400}
                  quality={100}
                  sizes="(max-width: 640px) 176px, 208px"
                  className="w-32 h-32 sm:w-44 sm:h-44 object-contain"
                />
              </div>
            )}
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-md text-[0.8125rem] font-semibold"
              style={{ background: 'rgba(240,192,64,0.15)', border: '1px solid rgba(240,192,64,0.30)', color: '#F0C040' }}
            >
              <ShieldCheck className="w-4 h-4" /> {showIao ? 'Dual International Accreditation' : 'Officially Accredited'}
            </div>
            {!showIao && (
              <p className="text-[0.75rem] text-center w-full max-w-xs" style={{ color: 'rgba(255,255,255,0.50)' }}>
                {badgeCaption || 'American Council of Training and Development — recognised in 40+ countries'}
              </p>
            )}
          </div>

          {/* Left: content */}
          <div className="order-last lg:order-first">
            <span
              className="inline-block text-[0.6875rem] font-semibold uppercase tracking-wider px-2.5 py-1 rounded mb-4"
              style={{ background: 'rgba(245,213,80,0.15)', color: '#F0C040', border: '1px solid rgba(240,192,64,0.25)' }}
            >
              International Accreditation
            </span>
            <h2 className="text-[clamp(1.375rem,3vw,1.875rem)] font-bold mb-2 leading-tight tracking-tight">
              <span style={{ color: '#FFFFFF' }}>{(highlight ? headingText.replace(highlight, '') : headingText).trim()}{' '}</span>
              <span style={{ color: '#FF6B00' }}>{highlight}</span>
            </h2>
            <p className="text-[0.9375rem] mb-6" style={{ color: 'rgba(255,255,255,0.72)' }}>
              {baseBody}
              {showIao && !baseBody.includes('IAO') && <> {IAO_TEXT}</>}
            </p>

            {/* Trust grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {displayPoints.map((pt, i) => {
                const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(240,192,64,0.12)' }}>
                      <Icon className="w-4 h-4" style={{ color: '#F0C040' }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[0.8125rem] font-semibold text-white">{pt.title}</p>
                      <p className="text-[0.75rem]" style={{ color: 'rgba(255,255,255,0.55)' }}>{pt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              {onCtaClick ? (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.875rem] font-semibold transition-opacity hover:opacity-90"
                  style={{ background: '#F0C040', color: '#1A1400' }}
                >
                  <Award className="w-4 h-4" />
                  {ctaText || 'Enroll & get accredited'}
                </button>
              ) : (
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.875rem] font-semibold transition-opacity hover:opacity-90"
                  style={{ background: '#F0C040', color: '#1A1400' }}
                >
                  <Award className="w-4 h-4" />
                  {ctaText || 'Enroll & get accredited'}
                </Link>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
