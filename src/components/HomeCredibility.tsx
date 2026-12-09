import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface HomeCredibilityProps {
  onOpenAbout: () => void;
  onOpenDirector: () => void;
}

const Eyebrow: React.FC<{ children: React.ReactNode; accent?: boolean }> = ({
  children,
  accent = false,
}) => (
  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
    {accent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

const METRICS = [
  { label: 'Established', value: '2008', note: 'Mombasa, Kenya' },
  { label: 'Years in Kenya', value: '18+', note: 'Of continuous trading' },
  { label: 'Vehicles delivered', value: '4,000+', note: 'Clients nationwide' },
  { label: 'Source markets', value: '4', note: 'Japan · UK · Germany · Thailand' },
];

/**
 * Homepage credibility strip — the company facts that otherwise only live on
 * the About page. CMS-backed stats stay authoritative there; this is a summary.
 */
export const HomeCredibility: React.FC<HomeCredibilityProps> = ({
  onOpenAbout,
  onOpenDirector,
}) => {
  return (
    <section className="w-full bg-transparent px-4 py-16 text-[#222222] sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="rounded-[20px] bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left — statement */}
            <div className="lg:col-span-5">
              <Eyebrow accent>The house behind the fleet</Eyebrow>
              <h2 className="mt-4 max-w-[15ch] text-[30px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#222222] sm:text-[40px]">
                Eighteen years. One standard.
              </h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-[1.75] text-[#6a6a6a]">
                Alberka Enterprises Limited has sourced, cleared and prepared quality vehicles for
                Kenyan drivers since 2008 — direct from Japan, the United Kingdom, Germany and
                Thailand. Cash, bank finance and hire purchase are all handled in-house.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#222222] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-black"
                >
                  <span>Company profile</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDirector}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f7f7f7] px-5 py-2.5 text-[13px] font-semibold text-[#222222] transition-colors hover:bg-[#ebebeb]"
                >
                  <span>Message from the CEO</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right — hairline metrics + vision */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#e4e4e4] lg:pl-12">
              <div className="grid grid-cols-2 gap-x-6">
                {METRICS.map((metric) => (
                  <div key={metric.label} className="border-t border-[#ebebeb] py-5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                      {metric.label}
                    </span>
                    <span className="mt-1.5 block text-[26px] font-semibold leading-none tracking-[-0.03em] text-[#222222] tabular-nums sm:text-[30px]">
                      {metric.value}
                    </span>
                    <span className="mt-1 block text-[12px] leading-snug text-[#6a6a6a]">
                      {metric.note}
                    </span>
                  </div>
                ))}
              </div>

              <blockquote className="border-t border-[#ebebeb] pt-5 text-[14px] leading-[1.75] text-[#222222]">
                “To become one of Kenya’s most respected automotive brands — recognised for
                excellence, reliability, integrity and long-term customer relationships.”
                <footer className="mt-2 text-[12px] font-medium text-[#8a8a8a]">
                  Our vision · Alberka Enterprises Ltd
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCredibility;
