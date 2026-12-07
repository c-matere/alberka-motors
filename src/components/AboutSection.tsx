import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CmsPage, CmsSiteSettings } from '../services/cmsContent';
import { Vehicle } from '../data/vehicles';
import { TeamDesk } from '../data/team';
import { LocationImage } from '../data/location';

interface AboutSectionProps {
  onExploreFleet: () => void;
  onExploreLocations?: () => void;
  onOpenDirector?: () => void;
  pageData?: CmsPage;
  settings?: CmsSiteSettings;
  vehicles?: Vehicle[];
  teamMembers?: TeamDesk[];
  locationPhotos?: LocationImage[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenDirector,
  pageData,
}) => {
  return (
    <section className="w-full bg-transparent py-16 sm:py-24 px-4 sm:px-8 text-zinc-900 relative">
      <div className="max-w-[1240px] mx-auto space-y-16 sm:space-y-20 relative z-10">

        {/* Section Header — Company Profile */}
        <div id="about-provenance" className="text-center max-w-[840px] mx-auto space-y-4 scroll-mt-24">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-zinc-950 tracking-[-0.035em] leading-[1.06]">
            {pageData?.heroTitle || (
              <>Driven by Trust.<br />Defined by Quality.</>
            )}
          </h1>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#DC2626]">
            More Than Cars. A Commitment to Excellence.
          </p>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed font-normal max-w-2xl mx-auto">
            {pageData?.heroSubtitle || 'Established in 2008, Alberka Enterprises Ltd is a trusted automotive dealership based in Mombasa, Kenya, specialising in the importation, sourcing and sale of quality motor vehicles from Japan, the United Kingdom, Germany and Thailand.'}
          </p>
          {onOpenDirector && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenDirector}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#dddddd] hover:bg-[#222222] hover:border-[#222222] hover:text-white text-xs font-semibold text-[#222222] shadow-2xs transition-all cursor-pointer"
              >
                <span>Read CEO&apos;s Message — Waqas Rafique</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#DC2626]" />
              </button>
            </div>
          )}
        </div>

        {/* Sourcing video */}
        <div className="space-y-8">
          <div className="w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[320px] sm:min-h-[440px] md:min-h-[520px] max-h-[620px] overflow-hidden relative bg-zinc-950 border border-zinc-200 rounded-2xl shadow-xl">
            <video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover">
              <source src="/videos/port-container-shipping.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 flex items-end p-4 sm:p-8 md:p-10 pointer-events-none">
              <div className="text-left text-white max-w-[620px] space-y-1.5 drop-shadow-md">
                <span className="font-mono text-[9.5px] sm:text-xs text-red-600 uppercase tracking-widest block font-bold">
                  GLOBAL SOURCING · JAPAN · UK · GERMANY · THAILAND
                </span>
                <p className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug">
                  Quality vehicles imported from Japan, the United Kingdom, Germany and Thailand.
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Metric Matrix (Hairline Dividers) */}
          <div className="border-y border-zinc-200 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mb-1">ESTABLISHED</span>
              <span className="text-base sm:text-lg font-bold text-zinc-950 block">Since 2008</span>
              <span className="text-xs text-zinc-600">18+ years automotive experience</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mb-1">GLOBAL SOURCING</span>
              <span className="text-base sm:text-lg font-bold text-zinc-950 block">4 Source Markets</span>
              <span className="text-xs text-zinc-600">Japan · UK · Germany · Thailand</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mb-1">FLEET RANGE</span>
              <span className="text-base sm:text-lg font-bold text-zinc-950 block">All Segments</span>
              <span className="text-xs text-zinc-600">Luxury, Saloons, SUVs &amp; Commercial</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mb-1">OWNERSHIP OPTIONS</span>
              <span className="text-base sm:text-lg font-bold text-zinc-950 block">3 Payment Paths</span>
              <span className="text-xs text-zinc-600">Cash · Bank Finance · Hire Purchase</span>
            </div>
          </div>

          {/* Company Profile: Making Car Ownership Easier + Why Choose Alberka + Vision */}
          <div id="company-profile" className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 scroll-mt-24 text-left">
            {/* Making Car Ownership Easier */}
            <div className="lg:col-span-7 bg-white border border-[#ebebeb] rounded-[20px] p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] space-y-5">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DC2626] font-bold block">
                  MAKING CAR OWNERSHIP EASIER
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  Three Convenient Ways to Purchase
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  With over 18 years of experience, we offer flexible purchasing solutions tailored to different lifestyles, preferences and budgets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="bg-[#f7f7f7] border border-[#ebebeb] rounded-2xl p-4 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-[#DC2626] tracking-widest">01</span>
                  <h3 className="text-sm font-bold text-zinc-950">Cash Purchase</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Enjoy a straightforward vehicle purchase with competitive pricing and a smooth buying experience.
                  </p>
                </div>
                <div className="bg-[#f7f7f7] border border-[#ebebeb] rounded-2xl p-4 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-[#DC2626] tracking-widest">02</span>
                  <h3 className="text-sm font-bold text-zinc-950">Bank Finance</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Get behind the wheel of your preferred vehicle through available bank financing options.
                  </p>
                </div>
                <div className="bg-[#f7f7f7] border border-[#ebebeb] rounded-2xl p-4 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-[#DC2626] tracking-widest">03</span>
                  <h3 className="text-sm font-bold text-zinc-950">Hire Purchase</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Drive your preferred vehicle through flexible instalment payment arrangements, subject to agreed terms and conditions.
                  </p>
                </div>
              </div>

              {/* Our Vision */}
              <div className="pt-4 border-t border-[#ebebeb] space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold block">
                  OUR VISION
                </span>
                <p className="text-sm text-zinc-800 font-medium leading-relaxed">
                  To become one of Kenya&apos;s most respected automotive brands, recognised for excellence, reliability, integrity and long-term customer relationships.
                </p>
              </div>
            </div>

            {/* Why Choose Alberka Enterprises Ltd? */}
            <div className="lg:col-span-5 bg-white border border-[#ebebeb] rounded-[20px] p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DC2626] font-bold block">
                WHY CHOOSE ALBERKA ENTERPRISES LTD?
              </span>
              <h3 className="text-xl font-bold text-zinc-950 tracking-tight">
                Built on Trust, Integrity &amp; Quality
              </h3>
              <ul className="space-y-3 text-xs sm:text-[13px] text-zinc-700">
                {[
                  'Established automotive dealership since 2008.',
                  'Quality vehicles imported from Japan, UK, Germany and Thailand.',
                  'Wide selection of luxury, family, executive and commercial vehicles.',
                  'Competitive and transparent pricing.',
                  'Cash, bank finance and hire purchase options.',
                  'Professional customer service and personalised assistance.',
                  'Commitment to long-term customer relationships.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
