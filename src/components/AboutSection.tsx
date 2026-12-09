import React from 'react';
import {
  ArrowRight,
  Award,
  Banknote,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  Globe2,
  Headphones,
  Landmark,
  MapPin,
  Tag,
  Users,
} from 'lucide-react';
import { CmsPage, CmsSiteSettings } from '../services/cmsContent';
import { Vehicle } from '../data/vehicles';
import { TeamDesk } from '../data/team';
import { LocationImage } from '../data/location';

interface AboutSectionProps {
  onExploreFleet: () => void;
  onExploreLocations?: () => void;
  onOpenDirector?: () => void;
  onOpenTeam?: () => void;
  pageData?: CmsPage;
  settings?: CmsSiteSettings;
  vehicles?: Vehicle[];
  teamMembers?: TeamDesk[];
  locationPhotos?: LocationImage[];
}

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;

interface Market {
  index: string;
  name: string;
  discipline: string;
  note: string;
}

interface OwnershipPath {
  index: string;
  title: string;
  copy: string;
  icon: IconType;
}

const FALLBACK_HERO_TITLE = '18+ Years in Kenya. 4,000+ Verified Imports.';
const FALLBACK_HERO_SUBTITLE =
  'Established in 2008, Alberka Enterprises Ltd is a trusted automotive dealership based in Mombasa, Kenya, specialising in the importation, sourcing and sale of quality motor vehicles from Japan, the United Kingdom, Germany and Thailand.';

const FALLBACK_STATS = [
  { label: 'Established', value: '2008', description: '18+ years of automotive experience' },
  { label: 'Vehicles delivered', value: '4,000+', description: 'Kenyan clients nationwide' },
  { label: 'Source markets', value: '4', description: 'Japan · UK · Germany · Thailand' },
  { label: 'Warranty', value: '5,000 KM', description: 'Backed by our in-house workshop' },
];

const MARKETS: Market[] = [
  {
    index: '01',
    name: 'Japan',
    discipline: 'Auction-direct',
    note: 'Hand-picked units sourced through licensed wholesale auction lanes.',
  },
  {
    index: '02',
    name: 'United Kingdom',
    discipline: 'Premium saloons',
    note: 'Low-mileage executive and luxury stock with full service history.',
  },
  {
    index: '03',
    name: 'Germany',
    discipline: 'Performance & luxury',
    note: 'Engineering-led flagships chosen for condition and provenance.',
  },
  {
    index: '04',
    name: 'Thailand',
    discipline: 'Family & commercial',
    note: 'Practical, high-value vehicles for everyday business and family use.',
  },
];

const OWNERSHIP_PATHS: OwnershipPath[] = [
  {
    index: '01',
    title: 'Cash Purchase',
    copy: 'Enjoy a straightforward vehicle purchase with competitive pricing and a smooth buying experience.',
    icon: Banknote,
  },
  {
    index: '02',
    title: 'Bank Finance',
    copy: 'Get behind the wheel of your preferred vehicle through available bank financing options.',
    icon: Landmark,
  },
  {
    index: '03',
    title: 'Hire Purchase',
    copy: 'Flexible instalment payment arrangements, subject to agreed terms and conditions.',
    icon: CalendarClock,
  },
];

const REASONS: { icon: IconType; text: string }[] = [
  { icon: Award, text: 'An established automotive dealership since 2008.' },
  { icon: Globe2, text: 'Quality vehicles imported from Japan, the UK, Germany and Thailand.' },
  { icon: Car, text: 'A wide selection of luxury, family, executive and commercial vehicles.' },
  { icon: Tag, text: 'Competitive and transparent pricing on every unit.' },
  { icon: Banknote, text: 'Cash, bank finance and hire purchase ownership options.' },
  { icon: Headphones, text: 'Professional service and personalised assistance.' },
  { icon: Users, text: 'A commitment to long-term customer relationships.' },
];

const OUR_VISION =
  "To become one of Kenya's most respected automotive brands — recognised for excellence, reliability, integrity and long-term customer relationships.";

const Eyebrow: React.FC<{ children: React.ReactNode; className?: string; accent?: boolean }> = ({
  children,
  className = '',
  accent = false,
}) => (
  <p
    className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a] ${className}`}
  >
    {accent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

const TrustPill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold tracking-[-0.01em] text-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.12)] backdrop-blur-sm">
    {children}
  </span>
);

export const AboutSection: React.FC<AboutSectionProps> = ({
  onExploreFleet,
  onOpenDirector,
  onOpenTeam,
  pageData,
  settings,
}) => {
  const heroTitle = pageData?.heroTitle || FALLBACK_HERO_TITLE;
  const heroSubtitle = pageData?.heroSubtitle || FALLBACK_HERO_SUBTITLE;
  const heroBadge = pageData?.badge || 'About Alberka Enterprises · Established 2008';

  const stats = (pageData?.stats && pageData.stats.length > 0 ? pageData.stats : FALLBACK_STATS).map(
    (stat) => ({
      label: stat.label,
      value: String(stat.value || '').replace(/^year\s+/i, ''),
      description: stat.description || '',
    }),
  );

  const whatsappNumber = (settings?.whatsappNumber || '254790890856').replace(/\D/g, '');
  const showroomAddress =
    settings?.mombasaYardAddress || 'Next to Ganjoni Primary School, Mombasa, Kenya';
  const workingHours = settings?.workingHours || 'Mon – Sat: 8:00 AM – 6:00 PM';
  const showroomQuery = encodeURIComponent(`Alberka Enterprises, ${showroomAddress}`);
  const directionsLink = `https://www.google.com/maps/search/?api=1&query=${showroomQuery}`;

  return (
    <section className="relative w-full bg-[#f7f7f7] px-4 py-12 text-[#222222] sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* 1 · Editorial hero — type on the left, the promise on the right */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Eyebrow accent className="tracking-[0.16em]">
              {heroBadge}
            </Eyebrow>
            <h1 className="mt-5 max-w-[16ch] text-[36px] font-semibold leading-[1.02] tracking-[-0.045em] text-[#222222] sm:mt-6 sm:text-[52px] lg:text-[64px] xl:text-[72px]">
              {heroTitle}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[#e4e4e4] lg:pl-10">
            <p className="text-[14.5px] leading-[1.75] text-[#6a6a6a] sm:text-[15px]">
              {heroSubtitle}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onExploreFleet}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#222222] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-black cursor-pointer"
              >
                Explore the fleet
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              {onOpenDirector && (
                <button
                  type="button"
                  onClick={onOpenDirector}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dddddd] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#222222] transition-colors hover:border-[#222222] cursor-pointer"
                >
                  Read the CEO&apos;s message
                </button>
              )}
            </div>
          </div>
        </header>

        {/* 2 · Photograph-first band — the video carries the story */}
        <figure className="relative mt-10 overflow-hidden rounded-[20px] bg-[#ebebeb] sm:mt-14 sm:rounded-[28px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[500px]"
            aria-label="Vehicle container shipping from global markets into Mombasa port"
          >
            <source src="/videos/port-container-shipping.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

          <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:top-6">
            <TrustPill>4,000+ vehicles delivered</TrustPill>
            <TrustPill>Japan · UK · Germany · Thailand</TrustPill>
          </div>

          <figcaption className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
              Global sourcing
            </p>
            <p className="mt-2 max-w-[32ch] text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[26px]">
              Quality vehicles, sourced with provenance and priced with clarity.
            </p>
          </figcaption>
        </figure>

        {/* 3 · Metrics — hairline band, no boxes */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-[#e4e4e4] py-8 sm:mt-12 sm:py-10 md:grid-cols-4">
          {stats.map((stat, index) => {
            const isLongValue = stat.value.length > 18;
            return (
              <div
                key={`${stat.label}-${index}`}
                className={index > 0 ? 'md:border-l md:border-[#e4e4e4] md:pl-6' : ''}
              >
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                  {stat.label}
                </dt>
                <dd
                  className={`mt-2.5 font-semibold tracking-[-0.03em] text-[#222222] ${
                    isLongValue
                      ? 'text-[15px] leading-snug sm:text-[16px]'
                      : 'text-[26px] leading-none sm:text-[30px]'
                  }`}
                >
                  {stat.value}
                </dd>
                {stat.description && (
                  <dd className="mt-2 text-[12.5px] leading-snug text-[#6a6a6a]">
                    {stat.description}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>

        {/* 4 · Source markets — one quiet spec table */}
        <section className="pt-16 sm:pt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Sourcing network</Eyebrow>
              <h2 className="mt-3 text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
                Four markets. One standard.
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#6a6a6a] sm:text-right">
              Luxury, executive, family and commercial vehicles — selected for condition,
              provenance and value.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-[#e4e4e4] bg-[#e4e4e4] sm:grid-cols-2 lg:grid-cols-4">
            {MARKETS.map((market) => (
              <div
                key={market.name}
                className="group bg-[#f7f7f7] p-6 transition-colors duration-300 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#9a9a9a]">
                    {market.index}
                  </span>
                  <ArrowRight className="h-4 w-4 -rotate-45 text-[#b5b5b5] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#222222]" />
                </div>
                <h3 className="mt-8 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#222222]">
                  {market.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6a6a6a]">
                  {market.discipline}
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-[#6a6a6a]">{market.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 · Ownership paths — editorial rows, not cards */}
        <section className="pt-16 sm:pt-20">
          <div className="max-w-2xl">
            <Eyebrow>Making car ownership easier</Eyebrow>
            <h2 className="mt-3 text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
              Three ways to make it yours.
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#6a6a6a]">
              With over 18 years of experience, we tailor every purchase to your lifestyle,
              preferences and budget.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-7 lg:gap-10">
            {OWNERSHIP_PATHS.map((path) => {
              const Icon = path.icon;
              const inquiry = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                `Hello Alberka Enterprises, I would like to know more about paying by ${path.title}.`,
              )}`;
              return (
                <a
                  key={path.title}
                  href={inquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border-t border-[#222222] pt-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#6a6a6a]">
                      {path.index}
                    </span>
                    <Icon className="h-5 w-5 text-[#222222]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.02em] text-[#222222] sm:mt-10">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#6a6a6a]">{path.copy}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#222222]">
                    Ask about this option
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* 6 · Vision — dark editorial interlude */}
        <section className="pt-16 sm:pt-20">
          <div className="relative overflow-hidden rounded-[22px] bg-[#1b1b1b] px-6 py-12 sm:rounded-[28px] sm:px-12 sm:py-16 lg:px-16">
            <div className="relative">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                <span className="h-3.5 w-[3px] rounded-full bg-[#DC2626]" aria-hidden="true" />
                Our vision
              </p>
              <blockquote className="mt-6 max-w-[24ch] text-[27px] font-semibold leading-[1.1] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[44px]">
                {OUR_VISION}
              </blockquote>
              <div className="mt-9 flex items-center gap-3">
                <span className="h-px w-10 bg-white/25" aria-hidden="true" />
                <span className="text-[12.5px] font-medium text-white/60">
                  Alberka Enterprises Ltd · Since 2008
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 7 · Why choose — amenities grid */}
        <section className="pt-16 sm:pt-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Eyebrow>Why choose Alberka</Eyebrow>
              <h2 className="mt-3 text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
                Built on trust, integrity &amp; quality.
              </h2>
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#6a6a6a]">
                Seven reasons buyers across Kenya choose to work with us.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {onOpenTeam && (
                  <button
                    type="button"
                    onClick={onOpenTeam}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#222222] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-black cursor-pointer"
                  >
                    Meet the team
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}
                {onOpenDirector && (
                  <button
                    type="button"
                    onClick={onOpenDirector}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dddddd] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#222222] transition-colors hover:border-[#222222] cursor-pointer"
                  >
                    Read the full letter
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {REASONS.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <li
                      key={reason.text}
                      className="flex items-start gap-3.5 border-t border-[#e4e4e4] py-4"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e4e4e4] bg-white text-[#222222]">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <span className="text-[13.5px] leading-relaxed text-[#3f3f3f]">
                        {reason.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 8 · CEO letter card */}
        <section className="pt-16 sm:pt-20">
          <div className="overflow-hidden rounded-[22px] border border-[#ebebeb] bg-white sm:rounded-[28px]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[280px] bg-[#ededed] sm:min-h-[340px] lg:col-span-5 lg:min-h-full">
                <img
                  src="/team/waqas-facing-forward.webp"
                  alt="Waqas Rafique, Chief Executive Officer of Alberka Enterprises Ltd"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain object-bottom px-6 pt-8"
                />
              </div>

              <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
                <Eyebrow>A message from our CEO</Eyebrow>
                <h2 className="mt-3 text-[24px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#222222] sm:text-[30px]">
                  More Than Cars. A Commitment to Excellence.
                </h2>
                <p className="mt-4 text-[14px] leading-[1.75] text-[#5f5f5f]">
                  At Alberka Enterprises Ltd, our journey has always been about more than selling
                  cars. It has been about building trust, creating opportunities and delivering
                  value to every customer we serve.
                </p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#5f5f5f]">
                  Since 2008, my vision has been to build a company where quality, integrity and
                  customer satisfaction are never compromised — and to keep earning the confidence
                  of every customer who chooses Alberka.
                </p>

                <div className="mt-7 flex flex-col gap-4 border-t border-[#ebebeb] pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[12px] text-[#6a6a6a]">Warm regards,</p>
                    <p className="mt-1 text-[17px] font-semibold tracking-tight text-[#222222]">
                      Waqas Rafique
                    </p>
                    <p className="text-[12.5px] text-[#6a6a6a]">
                      Chief Executive Officer · Alberka Enterprises Ltd
                    </p>
                    <p className="mt-1 text-[11.5px] italic text-[#8a8a8a]">
                      Your Trusted Car Partner Since 2008.
                    </p>
                  </div>
                  {onOpenDirector && (
                    <button
                      type="button"
                      onClick={onOpenDirector}
                      className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#222222] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-black cursor-pointer"
                    >
                      Read full message
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9 · Visit the showroom */}
        <section id="about-showroom-location" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Eyebrow accent>Visit the showroom</Eyebrow>
              <h2 className="mt-3 text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
                Come see the cars for yourself.
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#6a6a6a]">
                Walk the yard, inspect the vehicles and talk through ownership options with our
                team — no pressure, no obligation.
              </p>

              <dl className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#222222]" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                      Showroom &amp; yard
                    </dt>
                    <dd className="mt-0.5 text-[13.5px] leading-relaxed text-[#222222]">
                      {showroomAddress}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#222222]" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                      Opening hours
                    </dt>
                    <dd className="mt-0.5 text-[13.5px] leading-relaxed text-[#222222]">
                      {workingHours}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#222222] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-black"
                >
                  Get directions
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    'Hello Alberka Enterprises, I would like to book a showroom visit.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dddddd] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#222222] transition-colors hover:border-[#222222]"
                >
                  Book a visit on WhatsApp
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#ebebeb] sm:rounded-[24px]">
              <img
                src="/vehicles/hero-alberka-showroom.jpg"
                alt="Alberka Enterprises showroom and yard in Mombasa"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#DC2626]" />
                Ganjoni, Mombasa
              </span>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};
