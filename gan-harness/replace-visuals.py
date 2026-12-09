from pathlib import Path

path = Path(r"C:\Users\ADMIN\alberka-motors\src\components\DirectorSection.tsx")
source = path.read_text(encoding="utf-8")
start = source.index("function FoundationVisual()")
end = source.index("function ChapterVisual(", start)
replacement = r'''function FoundationVisual() {
  return (
    <div className="relative mx-auto aspect-[1.22] w-full max-w-[560px] overflow-hidden bg-[#111113] [perspective:1400px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_34%,rgba(220,38,38,.14),transparent_50%)]" />
      <div className="absolute inset-y-0 right-[-3%] w-[57%]">
        <img src="/team/waqas-facing-forward.webp" alt="Waqas Rafique, Chief Executive Officer" className="founder-portrait absolute bottom-[-4%] h-[108%] w-full object-contain object-bottom opacity-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111113] via-transparent to-transparent" />
      </div>
      <div className="absolute left-[7%] top-[12%] z-[1]">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#f87171]">The beginning</span>
        <p className="mt-2 text-[clamp(62px,10vw,112px)] font-semibold leading-[0.78] tracking-[-0.08em] text-white">2008</p>
        <p className="mt-4 max-w-[160px] text-[10px] uppercase leading-[1.7] tracking-[0.13em] text-[#a1a1aa]">A promise to build trust, one relationship at a time.</p>
      </div>
      <div className="absolute bottom-[10%] left-[7%] z-[1] flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.15em] text-[#71717a]"><span className="h-px w-8 bg-[#DC2626]" />Mombasa, Kenya</div>
      <div className="story-cover absolute inset-y-0 left-0 z-10 w-[62%] origin-left border-r border-[#7f1d1d] bg-[#171719] p-[7%] shadow-[18px_0_44px_rgba(0,0,0,0.45)] [transform-style:preserve-3d] motion-reduce:!transform-none">
        <div aria-hidden="true" className="absolute inset-3 border border-[#f87171]/30 sm:inset-5" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#e4e4e7] sm:text-[10px]">Alberka Enterprises Ltd<br /><span className="mt-1 inline-block text-[#f87171]">Est. 2008</span></div>
          <div><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#f87171] sm:text-[10px]">A message from our CEO</p><p className="mt-3 text-[clamp(36px,6vw,68px)] leading-[0.86] text-white" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>The road<br /><span className="italic text-[#d4d4d8]">we share.</span></p></div>
          <p className="border-t border-white/15 pt-3 font-mono text-[8px] uppercase tracking-[0.15em] text-[#a1a1aa] sm:text-[10px]">Waqas Rafique</p>
        </div>
      </div>
    </div>
  );
}

function DecisionVisual() {
  return (
    <div className="decision-scene relative mx-auto aspect-[1.22] w-full max-w-[560px] overflow-hidden bg-[#131315]">
      <img src="/vehicles/toyota-harrier-2020-grey/hero-front-34.jpg" alt="Grey Toyota Harrier in the Alberka vehicle inventory" className="decision-car absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/25 to-transparent" />
      <div className="absolute inset-y-0 left-0 flex w-[54%] flex-col justify-center p-[7%]">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#fca5a5] sm:text-[10px]">Every journey is different</p>
        <div className="mt-4 border-l border-[#f87171]/80 pl-4 sm:pl-5">
          {['First car', 'Family', 'Luxury', 'Commercial'].map((item, index) => <div key={item} className={`decision-row decision-row-${index + 1} py-1.5 text-[clamp(11px,1.5vw,15px)] font-medium text-white`}><span className="mr-2 font-mono text-[8px] text-[#f87171]">0{index + 1}</span>{item}</div>)}
        </div>
      </div>
      <div className="absolute bottom-[7%] right-[6%] font-mono text-[8px] uppercase tracking-[0.15em] text-white/65">Choose with confidence</div>
    </div>
  );
}

function SourcingVisual() {
  return (
    <div className="sourcing-scene relative mx-auto aspect-[1.22] w-full max-w-[560px] overflow-hidden bg-[#111113]">
      <img src="/team/japan-to-mombasa-background.webp" alt="Shipping container being prepared for international transport" className="sourcing-container absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-[#09090b]" />
      <div className="absolute left-[6%] right-[6%] top-[7%] flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.15em] text-white/80 sm:text-[9px]"><span>From our sourcing markets</span><span className="text-[#fca5a5]">To Kenya</span></div>
      <div className="absolute inset-x-[5%] bottom-[7%] bg-[#0c0c0e]/85 p-3 backdrop-blur-sm sm:p-4">
        <SourcingMap />
        <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[7px] uppercase tracking-[0.12em] text-[#a1a1aa] sm:grid-cols-4 sm:text-[8px]">{MARKETS.map((market, index) => <span key={market.name}><span className="mr-1 text-[#f87171]">0{index + 1}</span>{market.name}</span>)}</div>
      </div>
    </div>
  );
}

function FinanceVisual() {
  return (
    <div className="finance-scene relative mx-auto flex aspect-[1.22] w-full max-w-[560px] items-center justify-center overflow-hidden bg-[#141416] p-6 sm:p-10">
      <div aria-hidden="true" className="absolute inset-0 opacity-50" style={{ backgroundImage: 'linear-gradient(115deg, transparent 49.8%, rgb(255 255 255 / 0.035) 50%, transparent 50.2%)', backgroundSize: '72px 72px' }} />
      <div className="finance-paper relative w-[82%] rotate-[-3deg] border border-[#d4d4d8]/20 bg-[#e4e4e7] p-[6%] text-[#18181b] shadow-[16px_24px_44px_rgba(0,0,0,0.45)]">
        <div className="flex items-start justify-between border-b border-black/15 pb-3"><div><p className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#52525b] sm:text-[8px]">Alberka Enterprises Ltd</p><p className="mt-1 text-[15px] font-semibold sm:text-[20px]">Purchase arrangements</p></div><span className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#71717a] sm:text-[8px]">Customer options</span></div>
        <div className="py-2 sm:py-3">{['Cash payment', 'Bank financing', 'Hire purchase'].map((option, index) => <div key={option} className={`finance-option finance-option-${index + 1} flex items-center gap-3 border-b border-black/10 py-2 text-[11px] sm:py-3 sm:text-[14px]`}><span className="font-mono text-[8px] text-[#b91c1c]">0{index + 1}</span><span className="font-medium">{option}</span><span className="finance-connector ml-auto h-px w-8 bg-[#b91c1c]/60 sm:w-14" /></div>)}</div>
        <div className="flex items-center justify-between pt-2 font-mono text-[7px] uppercase tracking-[0.13em] text-[#52525b] sm:text-[8px]"><span>Flexible by design</span><span>01 / 03</span></div>
        <span aria-hidden="true" className="absolute -right-[5%] -top-[7%] grid h-12 w-12 rotate-[13deg] place-items-center rounded-full border border-[#b91c1c]/70 text-[6px] font-bold uppercase leading-tight text-[#b91c1c] sm:h-16 sm:w-16 sm:text-[7px]">Your<br />choice</span>
      </div>
    </div>
  );
}

function FutureVisual() {
  return (
    <div className="future-scene relative mx-auto aspect-[1.22] w-full max-w-[560px] overflow-hidden bg-[#101012]">
      <img src="/vehicles/subaru-xv-2019-black/hero-front-34.jpg" alt="A Subaru XV at Alberka’s Mombasa dealership" className="future-car absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-black/20 to-black/5" />
      <div className="future-road-markings absolute bottom-0 left-1/2 h-[45%] w-[26%] -translate-x-1/2" style={{ clipPath: 'polygon(48% 0,52% 0,100% 100%,0 100%)' }} />
      <div className="absolute bottom-[7%] left-[7%] right-[7%] flex items-end justify-between gap-4"><p className="max-w-[310px] text-[clamp(24px,4vw,44px)] italic leading-[0.95] text-white" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>The journey<br />continues.</p><span className="future-arrival grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 text-white"><ArrowRight size={17} /></span></div>
    </div>
  );
}

'''
path.write_text(source[:start] + replacement + source[end:], encoding="utf-8")
