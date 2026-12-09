import React, { useState } from 'react';
import { ArrowRight, HelpCircle, Minus, Plus } from 'lucide-react';
import { BUYER_FAQS } from '../data/faqs';

interface HomeFaqProps {
  onOpenHelpCenter: () => void;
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

/** Short FAQ block mirroring the Help Center; full policies stay in the modal. */
export const HomeFaq: React.FC<HomeFaqProps> = ({ onOpenHelpCenter }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = BUYER_FAQS.slice(0, 5);

  return (
    <section className="w-full bg-transparent px-4 py-16 text-[#222222] sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Eyebrow accent>Before you buy</Eyebrow>
            <h2 className="mt-4 max-w-[14ch] text-[30px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#222222] sm:text-[40px]">
              Clear answers, in writing.
            </h2>
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.75] text-[#6a6a6a]">
              Mileage verification, duty, inspection and delivery — the questions buyers ask most,
              answered by the desks that handle them.
            </p>

            <button
              type="button"
              onClick={onOpenHelpCenter}
              className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#222222] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-black"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Open the Help Center</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[16px] bg-white">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={faq.q} className={i > 0 ? 'border-t border-[#ebebeb]' : ''}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#fafafa] sm:px-6 sm:py-5"
                    >
                      <span className="text-[14px] font-semibold leading-snug text-[#222222] sm:text-[15px]">
                        {faq.q}
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#6a6a6a]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.8} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.8} />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-5 text-[13px] leading-[1.75] text-[#6a6a6a] sm:px-6 sm:pb-6 sm:text-[13.5px]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
