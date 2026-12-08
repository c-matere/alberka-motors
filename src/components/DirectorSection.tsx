import React from 'react';
import MinimalistAlberka from './ui/minimalist-alberka'
import {
  ArrowRight,
  Banknote,
  CalendarClock,
  Globe2,
  Landmark,
} from 'lucide-react';

interface DirectorSectionProps {
  onExploreFleet: () => void;
  onOpenCompanyProfile: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Globe2,
    title: 'International sourcing across 4 markets',
    desc: 'Quality vehicles sourced from Japan, the United Kingdom, Germany and Thailand.',
  },
  {
    icon: Banknote,
    title: 'Cash Purchase',
    desc: 'Enjoy a straightforward vehicle purchase with competitive pricing and a smooth buying experience.',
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
  return (
    <section className="w-full bg-white text-[#222222]">
      <MinimalistAlberka />

      {/* 2. Quiet White Gallery Wall Letter */}
      <div id="ceo-message" className="max-w-[1040px] mx-auto py-12 sm:py-16 px-5 sm:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Right Column: Quiet White Gallery Wall Editorial Content */}
          <div className="lg:col-span-12 space-y-8 text-left">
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
