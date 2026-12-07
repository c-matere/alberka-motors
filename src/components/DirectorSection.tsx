import React from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CreditCard,
  Globe2,
  Quote,
  ShieldCheck,
} from 'lucide-react';

interface DirectorSectionProps {
  onExploreFleet: () => void;
  onOpenCompanyProfile: () => void;
}

const SOURCING_MARKETS = [
  { country: 'Japan', detail: 'USS, TAA & CAA direct auction lanes' },
  { country: 'United Kingdom', detail: 'Executive & luxury right-hand-drive units' },
  { country: 'Germany', detail: 'Precision European engineering & saloons' },
  { country: 'Thailand', detail: 'Commercial pickups & utility fleets' },
];

export const DirectorSection: React.FC<DirectorSectionProps> = ({
  onExploreFleet,
  onOpenCompanyProfile,
}) => {
  return (
    <section className="w-full bg-transparent py-16 sm:py-24 px-4 sm:px-8 text-zinc-900 relative">
      <div className="max-w-[1160px] mx-auto space-y-14 sm:space-y-16 relative z-10">
        {/* Header */}
        <div className="text-center max-w-[820px] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#ebebeb] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-zinc-700 font-semibold">
              OFFICE OF THE CHIEF EXECUTIVE OFFICER · EST. 2008
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-zinc-950 tracking-[-0.035em] leading-[1.06]">
            A Message From Our CEO
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Leadership philosophy, international sourcing standards, and our commitment to every driver we serve across Kenya.
          </p>
        </div>

        {/* Main CEO Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Identity & Key Pillars Column */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-[#ebebeb] rounded-[20px] p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.05)] space-y-5 text-left">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#18181b] text-white flex items-center justify-center font-bold text-xl tracking-tight shrink-0 shadow-sm">
                  WR
                </div>
                <div>
                  <h2 className="text-xl font-bold text-zinc-950 tracking-tight leading-tight">
                    Waqas Rafique
                  </h2>
                  <p className="text-xs font-semibold text-[#DC2626] mt-0.5">
                    Chief Executive Officer
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 mt-1">
                    Alberka Enterprises Ltd
                  </p>
                </div>
              </div>

              <div className="border-t border-[#ebebeb] pt-4 space-y-3 text-xs text-zinc-600">
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-950">18+ Years Leadership:</strong> Guiding Alberka Enterprises Ltd since 2008.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-950">Global Network:</strong> Direct sourcing across Japan, UK, Germany &amp; Thailand.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CreditCard className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-950">Flexible Ownership:</strong> Cash Purchase, Bank Finance &amp; Hire Purchase.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-zinc-950">Mombasa Flagship:</strong> Next to Ganjoni Primary School, Mombasa.
                  </span>
                </div>
              </div>
            </div>

            {/* Sourcing Markets Mini Grid */}
            <div className="bg-white border border-[#ebebeb] rounded-[20px] p-5 sm:p-6 shadow-2xs space-y-3 text-left">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 font-semibold block">
                INTERNATIONAL SOURCING
              </span>
              <div className="space-y-2.5">
                {SOURCING_MARKETS.map((m) => (
                  <div
                    key={m.country}
                    className="flex items-start justify-between gap-3 border-b border-[#f2f2f2] last:border-0 pb-2 last:pb-0"
                  >
                    <span className="text-xs font-bold text-zinc-950">{m.country}</span>
                    <span className="text-[11px] text-zinc-600 text-right">{m.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Letter Column */}
          <article className="lg:col-span-8 bg-white border border-[#ebebeb] rounded-[24px] p-6 sm:p-10 md:p-12 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.06)] text-left space-y-6">
            <div className="flex items-center justify-between border-b border-[#ebebeb] pb-5">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DC2626] font-bold block">
                  EXECUTIVE STATEMENT
                </span>
                <p className="text-sm font-medium text-zinc-500">
                  Driven by Trust. Defined by Quality. Inspired by Excellence.
                </p>
              </div>
              <Quote className="w-8 h-8 text-[#DC2626]/20 shrink-0" />
            </div>

            <div className="space-y-5 text-sm sm:text-[15.5px] text-zinc-700 leading-[1.8]">
              <p>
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

            <blockquote className="bg-[#f7f7f7] border-l-4 border-[#DC2626] rounded-r-xl px-5 py-4 text-sm sm:text-base font-semibold text-zinc-950 leading-relaxed">
              Thank you for being part of our journey. Your trust inspires us, your satisfaction motivates us, and your support drives us forward.
            </blockquote>

            {/* Signature Block */}
            <div className="pt-4 border-t border-[#ebebeb] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1">
                <span className="text-xs text-zinc-500 block">Warm regards,</span>
                <p className="text-lg font-bold text-zinc-950 tracking-tight">Waqas Rafique</p>
                <p className="text-xs font-semibold text-zinc-700">
                  Chief Executive Officer · ALBERKA ENTERPRISES LTD
                </p>
                <p className="text-xs italic text-zinc-500">
                  Your Trusted Car Partner Since 2008.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCompanyProfile}
                  className="py-2.5 px-5 rounded-full border border-[#dddddd] bg-white hover:bg-[#f7f7f7] text-[#222222] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Company Profile</span>
                </button>
                <button
                  type="button"
                  onClick={onExploreFleet}
                  className="py-2.5 px-5 rounded-full bg-[#222222] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Explore Fleet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
