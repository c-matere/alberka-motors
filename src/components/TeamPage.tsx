import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ship,
  Wrench,
} from 'lucide-react';
import { TEAM_DESKS, TeamDesk, TeamDeskIcon } from '../data/team';
import { CmsSiteSettings } from '../services/cmsContent';

const DESK_ICONS: Record<TeamDeskIcon, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  sourcing: Ship,
  inspection: ClipboardCheck,
  workshop: Wrench,
  handover: MessageCircle,
};

const DESK_DISCIPLINES: Record<TeamDeskIcon, string> = {
  sourcing: 'Sourcing & procurement',
  inspection: 'Compliance & documentation',
  workshop: 'Technical operations',
  handover: 'Client services & logistics',
};

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;

const METRICS = [
  { label: 'Specialist desks', value: '4', note: 'Sourcing to handover' },
  { label: 'Source markets', value: '4', note: 'Japan · UK · Germany · Thailand' },
  { label: 'Years trading', value: '18+', note: 'Established in 2008' },
  { label: 'Client coverage', value: 'Nationwide', note: 'Delivered across Kenya' },
];

const Eyebrow: React.FC<{ children: React.ReactNode; className?: string; accent?: boolean; light?: boolean }> = ({
  children,
  className = '',
  accent = false,
  light = false,
}) => (
  <p
    className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${
      light ? 'text-white/55' : 'text-[#6a6a6a]'
    } ${className}`}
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

interface TeamPageProps {
  settings?: CmsSiteSettings;
  members?: TeamDesk[];
  onOpenDirector: () => void;
  onOpenCompanyProfile: () => void;
  onExploreFleet: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({
  settings,
  members,
  onOpenDirector,
  onOpenCompanyProfile,
  onExploreFleet,
}) => {
  const desks = members && members.length > 0 ? members : TEAM_DESKS;

  const phone = settings?.phone || '+254 790 890856';
  const whatsapp = (settings?.whatsappNumber || '254790890856').replace(/\D/g, '');
  const email = settings?.email || 'info@alberka.co.ke';
  const showroomAddress = settings?.mombasaYardAddress || 'Next to Ganjoni Primary School, Mombasa, Kenya';
  const workingHours = settings?.workingHours || 'Mon – Sat: 8:00 AM – 6:00 PM';

  const contacts: { label: string; value: string; href: string; icon: IconType; external?: boolean }[] = [
    {
      label: 'Call the team',
      value: phone,
      href: `tel:${phone.replace(/\s+/g, '')}`,
      icon: Phone,
    },
    {
      label: 'WhatsApp',
      value: 'Chat with a desk',
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        'Hello Alberka Enterprises, I would like to speak to the team about a vehicle.',
      )}`,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
      icon: Mail,
    },
  ];

  const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Alberka Enterprises, ${showroomAddress}`,
  )}`;

  return (
    <section className="relative w-full bg-[#f7f7f7] px-4 py-12 text-[#222222] sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* 1 · Editorial hero */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow accent>Our team &amp; desks · Mombasa</Eyebrow>
            <h1 className="mt-5 max-w-[13ch] text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] text-[#222222] sm:mt-6 sm:text-[54px] lg:text-[66px] xl:text-[74px]">
              Four desks. One standard.
            </h1>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#e4e4e4] lg:pl-10">
            <p className="text-[14.5px] leading-[1.75] text-[#6a6a6a] sm:text-[15px]">
              Every Alberka vehicle passes through four accountable desks — sourcing, provenance,
              workshop preparation and client handover. No anonymous departments. No handoffs.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  'Hello Alberka Enterprises, I would like to speak to the right desk about a vehicle.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#222222] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-black"
              >
                Talk to the team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={onOpenCompanyProfile}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dddddd] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#222222] transition-colors hover:border-[#222222] cursor-pointer"
              >
                Company profile
              </button>
            </div>
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8a8a8a]">
              Est. 2008 · Ganjoni, Mombasa
            </p>
          </div>
        </header>

        {/* 2 · Photograph-first band */}
        <figure className="relative mt-10 overflow-hidden rounded-[20px] bg-[#ebebeb] sm:mt-14 sm:rounded-[28px]">
          <img
            src="/vehicles/hero-alberka-showroom.jpg"
            alt="The Alberka Enterprises showroom and yard in Ganjoni, Mombasa"
            className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[490px]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

          <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:top-6">
            <TrustPill>Established 2008</TrustPill>
            <TrustPill>{desks.length} specialist desks</TrustPill>
          </div>

          <figcaption className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
              One file · Four desks
            </p>
            <p className="mt-2 max-w-[34ch] text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[26px]">
              A single team owns your vehicle from auction lane to logbook.
            </p>
          </figcaption>
        </figure>

        {/* 3 · Metrics */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-[#e4e4e4] py-8 sm:mt-12 sm:py-10 md:grid-cols-4">
          {METRICS.map((metric, index) => (
            <div
              key={metric.label}
              className={index > 0 ? 'md:border-l md:border-[#e4e4e4] md:pl-6' : ''}
            >
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                {metric.label}
              </dt>
              <dd
                className={`mt-2.5 font-semibold tracking-[-0.03em] text-[#222222] ${
                  metric.value.length > 8
                    ? 'text-[17px] leading-snug sm:text-[19px]'
                    : 'text-[26px] leading-none sm:text-[30px]'
                }`}
              >
                {metric.value}
              </dd>
              <dd className="mt-2 text-[12.5px] leading-snug text-[#6a6a6a]">{metric.note}</dd>
            </div>
          ))}
        </dl>

        {/* 4 · Leadership */}
        <section className="pt-16 sm:pt-20">
          <div className="overflow-hidden rounded-[22px] border border-[#ebebeb] bg-white sm:rounded-[28px]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[300px] bg-[#ededed] sm:min-h-[360px] lg:col-span-5 lg:min-h-full">
                <img
                  src="/team/waqas-facing-forward.webp"
                  alt="Waqas Rafique, Chief Executive Officer of Alberka Enterprises Ltd"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain object-bottom px-6 pt-8"
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                  Leadership
                </span>
              </div>

              <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
                <Eyebrow>Founder &amp; Chief Executive Officer</Eyebrow>
                <h2 className="mt-3 text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#222222] sm:text-[32px]">
                  Waqas Rafique
                </h2>
                <p className="mt-4 text-[14px] leading-[1.75] text-[#5f5f5f]">
                  Accountability starts at the top. Since 2008, Waqas has led Alberka around a
                  simple discipline: source honestly, document everything, and stand behind every
                  vehicle that leaves the yard.
                </p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#5f5f5f]">
                  That standard is what the four desks below are held to — and what every client is
                  invited to test before they buy.
                </p>

                <div className="mt-7 flex flex-col gap-4 border-t border-[#ebebeb] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] italic text-[#8a8a8a]">
                    &ldquo;Your trusted car partner since 2008.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDirector}
                    className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#222222] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-black cursor-pointer"
                  >
                    Read the CEO&apos;s message
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · Desks & positions */}
        <section id="team-desks" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Positions &amp; desks</Eyebrow>
              <h2 className="mt-3 max-w-[18ch] text-[26px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#222222] sm:text-[34px]">
                The four desks behind every file.
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#6a6a6a] sm:text-right">
              Each desk owns a distinct part of the chain — and can be held accountable for it.
            </p>
          </div>

          <div className="mt-9 border-t border-[#222222] lg:-mx-4 lg:px-4">
            {desks.map((desk, index) => {
              const Icon = DESK_ICONS[desk.icon] || Ship;
              const discipline = DESK_DISCIPLINES[desk.icon] || 'Specialist desk';
              const hasNamedPerson = Boolean(desk.name && desk.name !== desk.title);
              const inquiry = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
                `Hello Alberka Enterprises, I would like to speak to the ${desk.title} about a vehicle.`,
              )}`;

              return (
                <article
                  key={desk.id}
                  className="grid grid-cols-1 gap-6 border-b border-[#e4e4e4] py-8 transition-colors hover:bg-white lg:-mx-4 lg:grid-cols-12 lg:gap-8 lg:px-4 lg:py-10"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                      {desk.photo ? (
                        <img
                          src={desk.photo}
                          alt={hasNamedPerson ? `${desk.name}, ${desk.title}` : desk.title}
                          loading="lazy"
                          className="h-11 w-11 shrink-0 rounded-full border border-[#e4e4e4] bg-[#ebebeb] object-cover"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e4] bg-white text-[#222222]">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                        </span>
                      )}
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#9a9a9a]">
                        {desk.index || String(index + 1).padStart(2, '0')} / {String(desks.length).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
                      {desk.eyebrow || discipline}
                    </p>
                    <h3 className="mt-2 text-[22px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#222222] sm:text-[26px]">
                      {hasNamedPerson ? desk.name : desk.title}
                    </h3>
                    {hasNamedPerson && (
                      <p className="mt-1.5 text-[13px] font-semibold text-[#DC2626]">{desk.title}</p>
                    )}
                    <p className="mt-3 inline-flex rounded-full bg-[#f0f0f0] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4a4a4a]">
                      {discipline}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    {desk.description && (
                      <p className="text-[13.5px] leading-[1.7] text-[#5f5f5f]">{desk.description}</p>
                    )}
                    {desk.responsibilities.length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {desk.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]" strokeWidth={1.8} />
                            <span className="text-[12.5px] leading-relaxed text-[#3f3f3f]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex items-start lg:col-span-3 lg:justify-end">
                    <a
                      href={inquiry}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#dddddd] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#222222] transition-colors hover:border-[#222222]"
                    >
                      Ask this desk
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-[11.5px] leading-relaxed text-[#8a8a8a]">
            Named team members and portraits are published from the CMS as they are confirmed. Every
            desk below is active today and reachable on the number above.
          </p>
        </section>

        {/* 6 · Contact */}
        <section className="pt-16 sm:pt-20">
          <div className="relative overflow-hidden rounded-[22px] bg-[#1b1b1b] px-6 py-12 sm:rounded-[28px] sm:px-12 sm:py-14 lg:px-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <Eyebrow light accent>
                  Talk to the team
                </Eyebrow>
                <h2 className="mt-5 max-w-[16ch] text-[27px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[36px]">
                  Your file has a name behind it.
                </h2>
                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/60">
                  Ask about a specific unit, request the original auction sheet, or arrange a
                  showroom visit. The desk that owns your file will answer.
                </p>

                <dl className="mt-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/70" strokeWidth={1.6} />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                        Showroom &amp; yard
                      </dt>
                      <dd className="mt-0.5 text-[13px] leading-relaxed text-white/85">
                        {showroomAddress}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/70" strokeWidth={1.6} />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                        Opening hours
                      </dt>
                      <dd className="mt-0.5 text-[13px] leading-relaxed text-white/85">
                        {workingHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/75 transition-colors hover:text-white"
                >
                  Get directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
                {contacts.map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={contact.external ? '_blank' : undefined}
                      rel={contact.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/80">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                        <span>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                            {contact.label}
                          </span>
                          <span className="mt-0.5 block text-[13.5px] font-medium text-white">
                            {contact.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[12px] text-white/45">
                Alberka Enterprises Ltd · Est. 2008 · Mombasa, Kenya
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenCompanyProfile}
                  className="rounded-full border border-white/20 px-4 py-2 text-[12px] font-semibold text-white/85 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                >
                  Company profile
                </button>
                <button
                  type="button"
                  onClick={onExploreFleet}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#222222] transition-colors hover:bg-white/90 cursor-pointer"
                >
                  Explore the fleet
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};
