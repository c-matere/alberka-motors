import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Banknote,
  Building2,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Landmark,
  MapPin,
  ShieldCheck,
} from 'lucide-react';

interface DirectorSectionProps {
  onExploreFleet: () => void;
  onOpenCompanyProfile: () => void;
}

const DIRECTOR_IMAGE = '/team/waqas-rafique.png';

const HIGHLIGHTS = [
  {
    icon: Globe2,
    title: 'International sourcing across 4 markets',
    desc: 'Direct vehicle procurement from Japan, the United Kingdom, Germany and Thailand.',
  },
  {
    icon: Banknote,
    title: 'Cash Purchase',
    desc: 'Straightforward vehicle purchase with competitive, transparent pricing and smooth handover.',
  },
  {
    icon: Landmark,
    title: 'Bank Finance',
    desc: 'Get behind the wheel of your preferred vehicle through available bank financing options.',
  },
  {
    icon: CalendarClock,
    title: 'Hire Purchase',
    desc: 'Flexible instalment payment arrangements, subject to agreed terms and conditions.',
  },
];

export const DirectorSection: React.FC<DirectorSectionProps> = ({
  onExploreFleet,
  onOpenCompanyProfile,
}) => {
  const scrollToMessage = () => {
    const el = document.getElementById('ceo-message');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="w-full bg-white text-[#222222]">
      {/* 1. Immersive Airbnb-Aligned Executive Hero */}
      <div className="relative w-full bg-[#f7f7f7] border-b border-[#ebebeb] overflow-hidden flex items-center min-h-[calc(100svh-5rem)]">
        {/* Subtle radial gallery light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 80% at 72% 45%, rgba(255,255,255,0.95) 0%, rgba(247,247,247,0.4) 60%, transparent 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-8 py-6 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
            {/* Hero Copy (Left) */}
            <div className="col-span-1 sm:col-span-7 space-y-4 sm:space-y-5 text-left">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-[#DC2626] shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
                  Chief Executive Officer · Est. 2008
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-[#222222] leading-[1.03]">
                  Waqas Rafique
                </h1>
                <p className="text-sm sm:text-lg font-medium text-[#222222] tracking-[-0.01em]">
                  Driven by Trust. Defined by Quality. Inspired by Excellence.
                </p>
                <p className="hidden sm:block text-[14px] sm:text-[15px] text-[#6a6a6a] max-w-xl leading-relaxed">
                  Leading Alberka Enterprises Ltd in Mombasa since 2008 — connecting Kenyan drivers to verified vehicles across Japan, the United Kingdom, Germany and Thailand.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToMessage}
                  className="px-5 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-[13px] font-semibold inline-flex items-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <span>Read CEO&apos;s Message</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreFleet}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#ebebeb]/60 border border-[#dddddd] text-[#222222] text-[13px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Explore Fleet</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Quiet Hairline Stat Bar */}
              <div className="pt-4 border-t border-[#e5e5e5] grid grid-cols-3 gap-5 max-w-md">
                <div>
                  <span className="text-lg sm:text-xl font-bold text-[#222222] tracking-tight block">
                    18+ Yrs
                  </span>
                  <span className="text-[11.5px] text-[#6a6a6a]">Automotive heritage</span>
                </div>
                <div>
                  <span className="text-lg sm:text-xl font-bold text-[#222222] tracking-tight block">
                    4 Markets
                  </span>
                  <span className="text-[11.5px] text-[#6a6a6a]">JP · UK · DE · TH</span>
                </div>
                <div>
                  <span className="text-lg sm:text-xl font-bold text-[#222222] tracking-tight block">
                    Since 2008
                  </span>
                  <span className="text-[11.5px] text-[#6a6a6a]">Mombasa, Kenya</span>
                </div>
              </div>
            </div>

            {/* Hero Portrait Cutout (Right — Grounded on Canvas, Stretches to the Fold) */}
            <div className="col-span-1 sm:col-span-5 flex justify-center sm:justify-end items-center h-full">
              <div className="relative w-full max-w-[240px] sm:max-w-[780px] h-[190px] sm:h-[min(650px,calc(100svh-10rem))] sm:min-h-[420px] sm:max-h-[650px] flex justify-center sm:justify-end">
                <img
                  src={DIRECTOR_IMAGE}
                  alt="Waqas Rafique — Chief Executive Officer, Alberka Enterprises Ltd"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-auto max-w-full object-contain object-bottom select-none drop-shadow-[0_18px_32px_rgba(0,0,0,0.14)]"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 84%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, black 84%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Airbnb Host-Style Profile + Quiet White Gallery Wall Letter */}
      <div id="ceo-message" className="max-w-[1040px] mx-auto py-12 sm:py-16 px-5 sm:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Airbnb Host-Style Profile Card + Verified Details */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border border-[#ebebeb] shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col items-center text-center flex-1">
                  <div className="relative w-24 h-24 rounded-full bg-[#f7f7f7] border border-[#ebebeb] overflow-hidden">
                    <img
                      src={DIRECTOR_IMAGE}
                      alt="Waqas Rafique"
                      className="w-full h-full object-cover object-top scale-110"
                    />
                    <span
                      className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center border-2 border-white shadow-xs"
                      title="Verified Director"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h2 className="mt-3.5 text-[20px] font-bold tracking-[-0.02em] text-[#222222] leading-tight">
                    Waqas Rafique
                  </h2>
                  <p className="text-[13px] font-medium text-[#6a6a6a] mt-0.5">
                    Chief Executive Officer
                  </p>
                </div>

                {/* Airbnb 3-Row Stat Stack */}
                <div className="flex flex-col justify-center pl-4 border-l border-[#ebebeb] space-y-3 shrink-0 min-w-[96px]">
                  <div>
                    <span className="text-[18px] font-bold text-[#222222] leading-none block">
                      18+
                    </span>
                    <span className="text-[11px] text-[#6a6a6a] block mt-0.5">
                      Years active
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#ebebeb]">
                    <span className="text-[18px] font-bold text-[#222222] leading-none block">
                      4
                    </span>
                    <span className="text-[11px] text-[#6a6a6a] block mt-0.5">
                      Source markets
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#ebebeb]">
                    <span className="text-[18px] font-bold text-[#222222] leading-none block">
                      2008
                    </span>
                    <span className="text-[11px] text-[#6a6a6a] block mt-0.5">
                      Established
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flat Confirmed Info List */}
            <div className="px-1 space-y-3.5 text-[14px] text-[#222222]">
              <h3 className="text-[16px] font-semibold tracking-tight text-[#222222]">
                Waqas&apos;s confirmed details
              </h3>
              <ul className="space-y-3 text-[13.5px] text-[#222222]">
                <li className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-[#222222] shrink-0" />
                  <span>Alberka Enterprises Ltd</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#222222] shrink-0" />
                  <span>Next to Ganjoni Primary School, Mombasa</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0" />
                  <span>Japan, UK, Germany &amp; Thailand imports</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0" />
                  <span>Cash, Bank Finance &amp; Hire Purchase</span>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Column: Quiet White Gallery Wall Editorial Content */}
          <div className="lg:col-span-8 space-y-8 text-left">
            <div className="space-y-2 pb-6 border-b border-[#ebebeb]">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DC2626] block">
                A Message From Our CEO
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#222222] leading-[1.18]">
                More Than Cars. A Commitment to Excellence.
              </h2>
            </div>

            {/* Clean Geometric Sans Letter */}
            <div className="space-y-4 text-[15px] text-[#222222] leading-[1.75]">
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

            {/* Airbnb-Style Icon Highlight Rows */}
            <div className="pt-8 border-t border-[#ebebeb] space-y-5">
              <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#222222]">
                Our commitment to every buyer
              </h3>
              <div className="space-y-5">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <Icon className="w-6 h-6 text-[#222222] shrink-0 mt-0.5" strokeWidth={1.6} />
                      <div className="space-y-0.5">
                        <h4 className="text-[15px] font-semibold text-[#222222] leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[14px] text-[#6a6a6a] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Closing Note & Signature */}
            <div className="pt-8 border-t border-[#ebebeb] space-y-6">
              <p className="text-[15px] font-medium text-[#222222] leading-relaxed bg-[#f7f7f7] rounded-[16px] p-5">
                Thank you for being part of our journey. Your trust inspires us, your satisfaction motivates us, and your support drives us forward.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-0.5">
                  <span className="text-[13px] text-[#6a6a6a] block">Warm regards,</span>
                  <p className="text-[18px] font-bold text-[#222222] tracking-tight">
                    Waqas Rafique
                  </p>
                  <p className="text-[13px] text-[#6a6a6a]">
                    Chief Executive Officer · Alberka Enterprises Ltd
                  </p>
                  <p className="text-[12px] text-[#6a6a6a] italic">
                    Your Trusted Car Partner Since 2008.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenCompanyProfile}
                    className="px-5 py-2.5 rounded-full border border-[#222222] bg-white hover:bg-[#f7f7f7] text-[#222222] text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    Company Profile
                  </button>
                  <button
                    type="button"
                    onClick={onExploreFleet}
                    className="px-5 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Explore Fleet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
