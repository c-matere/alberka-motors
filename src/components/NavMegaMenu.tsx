import React from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";

export interface NavMenuItem {
  label: string;
  desc: string;
  icon: LucideIcon;
  /** Small count pill shown beside the label (e.g. units in a category). */
  count?: number;
  /** Short uppercase tag, e.g. NEW. */
  badge?: string;
  onSelect: () => void;
}

export interface NavMenuGroup {
  title: string;
  items: NavMenuItem[];
}

export interface NavMenuFeature {
  eyebrow: string;
  title: string;
  desc: string;
  cta: string;
  image?: string;
  /** Dark rail used when there is no photograph to show. */
  tone?: "light" | "dark";
  onSelect: () => void;
}

export interface NavMenuDefinition {
  id: string;
  label: string;
  /** How the panel lines up with its trigger. */
  align?: "center" | "right";
  groups: NavMenuGroup[];
  feature?: NavMenuFeature;
}

const MenuRow: React.FC<{ item: NavMenuItem; onDone: () => void }> = ({ item, onDone }) => {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => {
        item.onSelect();
        onDone();
      }}
      className="group flex w-full items-start gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors hover:bg-[#f7f7f7] focus-visible:bg-[#f7f7f7] focus-visible:outline-none"
    >
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-[#ebebeb] bg-white text-[#222222] transition-colors group-hover:border-[#dddddd]">
        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#222222]">{item.label}</span>
          {item.badge ? (
            <span className="rounded-full bg-[#222222] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.08em] text-white">
              {item.badge}
            </span>
          ) : null}
          {typeof item.count === "number" && item.count > 0 ? (
            <span className="rounded-full bg-[#f7f7f7] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#6a6a6a]">
              {item.count}
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block text-[11.5px] leading-snug text-[#6a6a6a]">{item.desc}</span>
      </span>
      <ArrowRight
        className="mt-2.5 h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#c1c1c1] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
        aria-hidden="true"
      />
    </button>
  );
};

const FeatureCard: React.FC<{ feature: NavMenuFeature; onDone: () => void }> = ({ feature, onDone }) => {
  const dark = feature.tone === "dark";
  return (
    <button
      type="button"
      onClick={() => {
        feature.onSelect();
        onDone();
      }}
      className={`group flex h-full flex-col overflow-hidden rounded-[14px] text-left transition-colors ${
        dark ? "bg-[#222222] hover:bg-black" : "bg-[#f7f7f7] hover:bg-[#f2f2f2]"
      }`}
    >
      {feature.image ? (
        <span className="relative m-2 mb-0 block aspect-[4/3] overflow-hidden rounded-[10px] bg-[#ebebeb]">
          <img
            src={feature.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </span>
      ) : null}
      <span className={`flex flex-1 flex-col ${feature.image ? "p-3.5" : "p-4"}`}>
        <span
          className={`text-[9.5px] font-bold uppercase tracking-[0.16em] ${
            dark ? "text-white/55" : "text-[#9a9a9a]"
          }`}
        >
          {feature.eyebrow}
        </span>
        <span
          className={`mt-1.5 line-clamp-2 text-[13px] font-semibold leading-snug tracking-[-0.01em] ${
            dark ? "text-white" : "text-[#222222]"
          }`}
        >
          {feature.title}
        </span>
        <span
          className={`mt-1 line-clamp-3 text-[11.5px] leading-snug ${
            dark ? "text-white/65" : "text-[#6a6a6a]"
          }`}
        >
          {feature.desc}
        </span>
        <span
          className={`mt-auto inline-flex items-center gap-1 pt-3 text-[11.5px] font-semibold ${
            dark ? "text-white" : "text-[#222222]"
          }`}
        >
          {feature.cta}
          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
};

export const MegaMenuPanel: React.FC<{
  id: string;
  menu: NavMenuDefinition;
  onDone: () => void;
}> = ({ id, menu, onDone }) => {
  const hasFeature = Boolean(menu.feature);

  return (
    <div
      id={id}
      className={`absolute top-full z-[60] pt-2 ${
        menu.align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
      }`}
    >
      <div className="mega-panel-in w-[660px] max-w-[calc(100vw-2rem)] rounded-[20px] border border-[#ebebeb] bg-white p-2 shadow-[0_18px_48px_rgba(0,0,0,0.16)]">
        <div className={hasFeature ? "grid gap-1 sm:grid-cols-[minmax(0,1fr)_232px]" : ""}>
          <div className="min-w-0 py-0.5">
            {menu.groups.map((group, index) => (
              <div
                key={group.title}
                className={index > 0 ? "mt-1 border-t border-[#f1f1f1] pt-1.5" : ""}
              >
                <p className="px-3 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a9a9a]">
                  {group.title}
                </p>
                {group.items.map((item) => (
                  <MenuRow key={`${group.title}-${item.label}`} item={item} onDone={onDone} />
                ))}
              </div>
            ))}
          </div>

          {menu.feature ? (
            <div className="p-0 sm:py-0.5">
              <FeatureCard feature={menu.feature} onDone={onDone} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
