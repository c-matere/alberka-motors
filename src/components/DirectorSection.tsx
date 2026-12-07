import React from 'react';
import { ArrowRight, Globe2, MapPin, ShieldCheck } from 'lucide-react';

interface DirectorSectionProps {
  onExploreFleet: () => void;
  onOpenCompanyProfile: () => void;
}

const SOURCING_MARKETS = [
  { code: 'JP', country: 'Japan', note: 'USS · TAA · CAA Auctions' },
  { code: 'UK', country: 'United Kingdom', note: 'Executive RHD Imports' },
  { code: 'DE', country: 'Germany', note: 'Precision European Spec' },
  { code: 'TH', country: 'Thailand', note: 'Commercial & Utility' },
];

const PURCHASE_OPTIONS = [
  { index: '01', title: 'Cash Purchase', detail: 'Competitive direct pricing & swift handover' },
  { index: '02', title: 'Bank Finance', detail: 'Structured asset financing with partner banks' },
  { index: '03', title: 'Hire Purchase', detail: 'Flexible instalment terms tailored to you' },
];

export const DirectorSection: React.FC<DirectorSectionProps> = ({
  onExploreFleet,
  onOpenCompanyProfile,
}) => {
  return (
    <section className="w-full bg-[#faf9f7] text-[#141416] relative">
      {/* 1. Dark Architectural Executive Header */}
      <div className="bg-[#0e0e11] text-white border-b border-white/10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-5 text-left">
              <div className="inline-flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.24em] text-white/65">
                <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                <span>Office of the Chief Executive Officer · Est. 2008</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-white">
                A Message From{' '}
                <span className="font-serif italic font-normal text-[#DC2626]">
                  Our CEO
                </span>
              </h1>

              <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
                Driven by Trust. Defined by Quality. Inspired by Excellence. — More than cars, a commitment to every customer across Kenya since 2008.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-white/15 pt-5 lg:pt-0 lg:pl-8 space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 block">
                CHIEF EXECUTIVE OFFICER
              </span>
              <p className="text-2xl font-bold tracking-tight text-white">
                Waqas Rafique
              </p>
              <p className="text-xs text-white/65">
                Alberka Enterprises Ltd · Mombasa, Kenya
              </p>
            </div>
          </div>

          {/* Hairline 4-Market Strip */}
          <div className="mt-12 pt-6 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
            {SOURCING_MARKETS.map((m) => (
              <div key={m.code} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#DC2626] tracking-widest">
                    {m.code}
                  </span>
                  <span className="text-xs font-semibold text-white">{m.country}</span>
                </div>
                <p className="text-[11px] text-white/55">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Editorial Broadsheet Letter */}
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <article className="bg-white border border-[#e6e4df] px-6 sm:px-12 md:px-16 py-10 sm:py-14 shadow-[0_1px_3px_rgba(0,0,0,0.04)] text-left">
          {/* Letterhead Rule */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-8 border-b border-[#e6e4df]">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#555]">
              <Globe2 className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>ALBERKA ENTERPRISES LTD · EXECUTIVE LETTER</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#777]">
              <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Ganjoni, Mombasa</span>
            </div>
          </div>

          {/* Body Copy with Editorial Drop Cap */}
          <div className="space-y-5 text-[15px] sm:text-[16.5px] text-[#2b2b2f] leading-[1.85] font-normal">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#DC2626]">
              At Alberka Enterprises Ltd, our journey has always been about more than selling cars. It has been about building trust, creating opportunities and delivering value to every customer we serve.
            </p>
            <p>
              Since establishing our journey in 2008, my vision has been to build a company where quality, integrity and customer satisfaction are never compromised.
            </p>
            <p>
              Over the years, we have grown through the confidence of our customers, the dedication of our team and our commitment to doing business with honesty and transparency. Every milestone we have achieved reflects the relationships we have built and the trust our customers have placed in us.
            </p>
            <p>
              We understand that purchasing a vehicle is an important decision. Whether it is your first car, a family vehicle, a luxury automobile or a commercial investment, our responsibility is to make your experience smooth, transparent and rewarding.
            </p>
            <p>
              Through our international sourcing network across Japan, the United Kingdom, Germany and Thailand, we continue to bring quality vehicles closer to our customers in Kenya.
            </p>
            <p>
              We also recognise that every customer has different financial needs. That is why we offer flexible purchasing solutions through cash payments, bank financing and hire purchase arrangements.
            </p>
            <p>
              As we look towards the future, our commitment remains stronger than ever: to raise standards, embrace new opportunities and continue earning the trust of every customer who chooses Alberka.
            </p>
          </div>

          {/* Hairline Editorial Pull Quote */}
          <blockquote className="my-10 py-6 border-y border-[#e6e4df] font-serif italic text-xl sm:text-2xl text-[#141416] leading-snug">
            &ldquo;Thank you for being part of our journey. Your trust inspires us, your satisfaction motivates us, and your support drives us forward.&rdquo;
          </blockquote>

          {/* 3-Column Hairline Ownership Summary (Flat, No Nested Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-10 mb-8 border-b border-[#e6e4df]">
            {PURCHASE_OPTIONS.map((opt) => (
              <div key={opt.index} className="space-y-1">
                <span className="font-mono text-[10px] font-bold text-[#DC2626] tracking-widest block">
                  {opt.index}
                </span>
                <h3 className="text-sm font-bold text-[#141416]">{opt.title}</h3>
                <p className="text-xs text-[#666] leading-relaxed">{opt.detail}</p>
              </div>
            ))}
          </div>

          {/* Signature & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div className="space-y-1">
              <span className="text-xs text-[#666] block">Warm regards,</span>
              <p className="font-serif italic text-3xl text-[#141416] tracking-tight pt-1">
                Waqas Rafique
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#141416] pt-1">
                Chief Executive Officer · ALBERKA ENTERPRISES LTD
              </p>
              <p className="text-xs text-[#777] italic">
                Your Trusted Car Partner Since 2008.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCompanyProfile}
                className="py-2.5 px-5 rounded-full border border-[#d6d3cd] bg-white hover:bg-[#f5f4f1] text-[#141416] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Company Profile</span>
              </button>
              <button
                type="button"
                onClick={onExploreFleet}
                className="py-2.5 px-5 rounded-full bg-[#141416] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Explore Fleet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
