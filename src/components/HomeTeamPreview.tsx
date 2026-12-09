import React from 'react';
import { ArrowRight, ClipboardCheck, MessageCircle, Ship, Wrench } from 'lucide-react';
import { TEAM_DESKS, TeamDesk, TeamDeskIcon } from '../data/team';

interface HomeTeamPreviewProps {
  members?: TeamDesk[];
  onOpenTeam: () => void;
}

const DESK_ICONS: Record<TeamDeskIcon, React.ComponentType<{ className?: string }>> = {
  sourcing: Ship,
  inspection: ClipboardCheck,
  workshop: Wrench,
  handover: MessageCircle,
};

const Eyebrow: React.FC<{ children: React.ReactNode; accent?: boolean }> = ({
  children,
  accent = false,
}) => (
  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
    {accent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

/** Homepage preview of the four accountable desks; full detail lives on #team. */
export const HomeTeamPreview: React.FC<HomeTeamPreviewProps> = ({ members, onOpenTeam }) => {
  const desks = members && members.length > 0 ? members : TEAM_DESKS;

  return (
    <section className="w-full bg-transparent px-4 py-16 text-[#222222] sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow accent>Four desks · Mombasa</Eyebrow>
            <h2 className="mt-4 max-w-[18ch] text-[30px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#222222] sm:text-[40px]">
              The people behind the provenance.
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-[1.75] text-[#6a6a6a]">
              Every vehicle passes through four accountable desks — sourcing, provenance, workshop
              and handover. One file, one owner at each stage.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTeam}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#222222] transition-colors hover:bg-[#ebebeb] sm:self-auto"
          >
            <span>Meet the team</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-[20px] bg-white">
          {desks.map((desk, i) => {
            const Icon = DESK_ICONS[desk.icon];
            return (
              <button
                key={desk.id}
                type="button"
                onClick={onOpenTeam}
                className={`group flex w-full cursor-pointer items-start gap-4 px-5 py-5 text-left transition-colors hover:bg-[#fafafa] sm:items-center sm:gap-7 sm:px-8 sm:py-6 ${
                  i > 0 ? 'border-t border-[#ebebeb]' : ''
                }`}
              >
                <span className="w-7 shrink-0 pt-0.5 text-[12px] font-semibold tabular-nums text-[#b0b0b0] sm:pt-0">
                  {desk.index}
                </span>

                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f7f7f7] text-[#222222] sm:flex">
                  <Icon className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#222222]">
                      {desk.title}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                      {desk.eyebrow}
                    </span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-[#6a6a6a]">
                    {desk.description}
                  </span>
                </span>

                <ArrowRight className="mt-1 hidden h-4 w-4 shrink-0 text-[#c0c0c0] transition-all group-hover:translate-x-0.5 group-hover:text-[#222222] sm:mt-0 sm:block" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeTeamPreview;
