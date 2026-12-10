import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { geoInterpolate, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopology from 'world-atlas/land-110m.json';
import { ArrowDown, ArrowRight } from 'lucide-react';
import EliasAlberka from './ui/elias-alberka';

interface DirectorSectionProps {
  onExploreFleet: () => void;
  onOpenCompanyProfile: () => void;
}

const CHAPTERS = [
  {
    number: '01',
    eyebrow: 'Where it began',
    title: 'A business built on trust.',
    paragraphs: [
      'At Alberka Enterprises Ltd, our journey has always been about more than selling cars. It has been about building trust, creating opportunities and delivering value to every customer we serve.',
      'Since establishing our journey in 2008, my vision has been to build a company where quality, integrity and customer satisfaction are never compromised.',
      'Over the years, we have grown through the confidence of our customers, the dedication of our team and our commitment to doing business with honesty and transparency. Every milestone we have achieved reflects the relationships we have built and the trust our customers have placed in us.',
    ],
    visual: 'foundation',
    poster: '/images/ceo-story/foundation.webp',
    video: '/images/ceo-story/foundation.mp4',
  },
  {
    number: '02',
    eyebrow: 'The decision',
    title: 'A vehicle is a meaningful choice.',
    paragraphs: [
      'We understand that purchasing a vehicle is an important decision. Whether it is your first car, a family vehicle, a luxury automobile or a commercial investment, our responsibility is to make your experience smooth, transparent and rewarding.',
    ],
    visual: 'decision',
    poster: '/images/ceo-story/decision.webp',
    video: '/images/ceo-story/decision.mp4',
  },
  {
    number: '03',
    eyebrow: 'Across the distance',
    title: 'The world, closer to home.',
    paragraphs: [
      'Through our international sourcing network across Japan, the United Kingdom, Germany and Thailand, we continue to bring quality vehicles closer to our customers in Kenya.',
    ],
    visual: 'sourcing',
    poster: '/images/ceo-story/sourcing.webp',
    video: '/images/ceo-story/sourcing.mp4',
  },
  {
    number: '04',
    eyebrow: 'Your way forward',
    title: 'A way to buy that works for you.',
    paragraphs: [
      'We also recognise that every customer has different financial needs. That is why we offer flexible purchasing solutions through cash payments, bank financing and hire purchase arrangements.',
    ],
    visual: 'finance',
    poster: '/images/ceo-story/finance.webp',
    video: '/images/ceo-story/finance.mp4',
  },
  {
    number: '05',
    eyebrow: 'The road ahead',
    title: 'Our commitment continues.',
    paragraphs: [
      'As we look towards the future, our commitment remains stronger than ever: to raise standards, embrace new opportunities and continue earning the trust of every customer who chooses Alberka.',
      'Thank you for being part of our journey. Your trust inspires us, your satisfaction motivates us, and your support drives us forward.',
    ],
    visual: 'future',
    poster: '/images/ceo-story/future.webp',
    video: '/images/ceo-story/future.mp4',
  },
] as const;

const LAND = feature(landTopology as Parameters<typeof feature>[0], 'land');
const MAP_WIDTH = 720;
const MAP_HEIGHT = 360;
const MAP_PROJECTION = geoNaturalEarth1().fitExtent([[14, 14], [MAP_WIDTH - 14, MAP_HEIGHT - 14]], LAND);
const MAP_PATH = geoPath(MAP_PROJECTION);
const MOMBASA: [number, number] = [39.66, -4.04];
const MARKETS = [
  { name: 'Japan', position: [139.64, 35.45] as [number, number] },
  { name: 'United Kingdom', position: [-1.4, 50.9] as [number, number] },
  { name: 'Germany', position: [9.99, 53.55] as [number, number] },
  { name: 'Thailand', position: [100.88, 13.1] as [number, number] },
];

function ChapterMedia({
  poster,
  video,
  className,
  alt,
}: {
  poster: string;
  video: string;
  className: string;
  alt: string;
}) {
  return (
    <video
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-label={alt}
    >
      {/* Prefer a WebM alpha source when available (e.g. keyed/transparent export). */}
      <source src={video.replace(/\.mp4$/i, '.webm')} type="video/webm" />
      <source src={video} type="video/mp4" />
    </video>
  );
}

function SourcingMap() {
  const destination = MAP_PROJECTION(MOMBASA);
  if (!destination) return null;

  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className="w-full" role="img" aria-label="Japan, the United Kingdom, Germany and Thailand connected to Mombasa, Kenya">
      <path d={MAP_PATH(LAND) ?? undefined} fill="#e7e5e4" stroke="#a8a29e" strokeWidth="0.7" />
      {MARKETS.map((market) => {
        const origin = MAP_PROJECTION(market.position);
        if (!origin) return null;
        const interpolate = geoInterpolate(market.position, MOMBASA);
        const coordinates = Array.from({ length: 41 }, (_, index) => interpolate(index / 40));
        const route = MAP_PATH({ type: 'LineString', coordinates });
        return (
          <g key={market.name}>
            <path d={route ?? undefined} pathLength={1} className={`source-route source-route-${MARKETS.indexOf(market) + 1}`} fill="none" stroke="#dc2626" strokeOpacity="0.9" strokeWidth="1.6" strokeDasharray="1" strokeDashoffset="1" />
            <circle className={`source-origin source-origin-${MARKETS.indexOf(market) + 1}`} cx={origin[0]} cy={origin[1]} r="4.8" fill="#dc2626" />
            <text x={origin[0]} y={origin[1] - 12} textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="700" fontFamily="Arial, sans-serif">{MARKETS.indexOf(market) + 1}</text>
          </g>
        );
      })}
      <circle className="source-destination-halo" cx={destination[0]} cy={destination[1]} r="7" fill="#dc2626" fillOpacity="0.35" />
      <circle cx={destination[0]} cy={destination[1]} r="4.5" fill="#7f1d1d" />
      <text x={destination[0] + 12} y={destination[1] + 5} fill="#18181b" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">Mombasa</text>
    </svg>
  );
}

function FoundationVisual({ poster, video }: { poster: string; video: string }) {
  return (
    <div className="relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden bg-[#f7f4ec] [perspective:1400px]">
      <ChapterMedia
        poster={poster}
        video={video}
        alt="A hand-drawn coastal Kenyan town, the beginning of a journey"
        className="chapter-art foundation-art absolute inset-y-0 left-[42%] h-full w-[58%] object-cover object-left"
      />
      <div className="absolute left-[6%] top-[9%] z-[1] w-[34%] text-left">
        <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#7f1d1d] sm:text-[8px]">The beginning</span>
        <p className="mt-1 text-[clamp(38px,5vw,52px)] font-semibold leading-[0.78] tracking-[-0.07em] text-[#18181b]">2008</p>
        <p className="mt-2 text-[8px] leading-[1.25] tracking-[0.01em] text-[#3f3f46] sm:text-[9px]">A promise to build trust, one relationship at a time.</p>
        <span aria-hidden="true" className="mt-2 block h-px w-7 bg-[#7f1d1d]" />
        <p className="mt-1.5 font-mono text-[7px] uppercase tracking-[0.13em] text-[#52525b] sm:text-[8px]">The standard</p>
        <p className="mt-1 text-[clamp(16px,1.8vw,19px)] leading-[0.88] text-[#18181b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Quality.<br /><span className="text-[#3f3f46]">Integrity.</span><br /><span className="italic text-[#7f1d1d]">Trust.</span></p>
      </div>
      <div className="absolute bottom-[7%] right-[5%] z-[1] bg-[#f7f4ec]/90 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.13em] text-[#3f3f46]">Mombasa, Kenya</div>
      <div className="story-cover absolute inset-y-0 left-0 z-10 w-[62%] origin-left border-r border-[#d6caba] bg-[#fbf9f5] p-[7%] shadow-[18px_0_44px_rgba(23,20,18,0.3)] [transform-style:preserve-3d] motion-reduce:!transform-none">
        <div aria-hidden="true" className="absolute inset-3 border border-[#dc2626]/40 sm:inset-5" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#27272a] sm:text-[10px]">Alberka Enterprises Ltd<br /><span className="mt-1 inline-block text-[#7f1d1d]">Est. 2008</span></div>
          <div><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#7f1d1d] sm:text-[10px]">A message from our CEO</p><p className="mt-3 text-[clamp(36px,6vw,68px)] leading-[0.86] text-[#18181b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>The road<br /><span className="italic text-[#52525b]">we share.</span></p></div>
          <p className="border-t border-black/15 pt-3 font-mono text-[8px] uppercase tracking-[0.15em] text-[#52525b] sm:text-[10px]">Waqas Rafique</p>
        </div>
      </div>
    </div>
  );
}

function DecisionVisual({ poster, video }: { poster: string; video: string }) {
  return (
    <div className="decision-scene relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden bg-[#131315]">
      <ChapterMedia
        poster={poster}
        video={video}
        alt="A family considering a vehicle together, drawn in graphite and ink"
        className="chapter-art decision-car absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#f7f4ec]/95 via-[#f7f4ec]/65 to-transparent" />
      <div className="absolute inset-y-0 left-0 flex w-[54%] flex-col justify-center p-[7%]">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#7f1d1d] sm:text-[10px]">Every journey is different</p>
        <div className="mt-4 border-l border-[#7f1d1d]/80 pl-4 sm:pl-5">
          {['Your first car', 'A family vehicle', 'A luxury automobile', 'A commercial investment'].map((item, index) => <div key={item} className={`decision-row decision-row-${index + 1} py-1.5 text-[clamp(10px,1.25vw,13px)] font-medium text-[#18181b]`}><span className="mr-2 font-mono text-[8px] text-[#7f1d1d]">0{index + 1}</span>{item}</div>)}
        </div>
      </div>
      <div className="absolute bottom-[7%] right-[6%] font-mono text-[8px] uppercase tracking-[0.15em] text-[#27272a]/75">Choose with confidence</div>
    </div>
  );
}

function SourcingVisual({ poster, video }: { poster: string; video: string }) {
  return (
    <div className="sourcing-scene relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden bg-[#111113]">
      <ChapterMedia
        poster={poster}
        video={video}
        alt="A hand-drawn cargo ship carrying vehicles across the ocean"
        className="chapter-art sourcing-container absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#f7f4ec]/80" />
      <div className="absolute left-[6%] right-[6%] top-[7%] flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.15em] text-[#18181b] sm:text-[9px]"><span>From our sourcing markets</span><span className="text-[#7f1d1d]">To Kenya</span></div>
      <div className="absolute inset-x-[5%] bottom-[7%] border border-black/10 bg-[#fbf9f5]/95 p-3 text-[#18181b] shadow-[0_8px_24px_rgba(23,20,18,0.15)] backdrop-blur-sm sm:p-4">
        <SourcingMap />
        <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[7px] uppercase tracking-[0.12em] text-[#a1a1aa] sm:grid-cols-4 sm:text-[8px]">{MARKETS.map((market, index) => <span key={market.name}><span className="mr-1 text-[#dc2626]">0{index + 1}</span>{market.name}</span>)}</div>
      </div>
    </div>
  );
}

function FinanceVisual({ poster, video }: { poster: string; video: string }) {
  return (
    <div className="finance-scene relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden bg-[#141416]">
      <ChapterMedia
        poster={poster}
        video={video}
        alt="A hand-drawn key reached by three paths, illustrating flexible purchase choices"
        className="chapter-art finance-art absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#f7f4ec]/95 via-transparent to-white/10" />
      <div className="absolute bottom-[5%] left-[5%] right-[5%] grid grid-cols-3 divide-x divide-black/20 border-t border-black/25 pt-2 text-center text-[8px] font-medium text-[#18181b] sm:text-[11px]">
        {['Cash payment', 'Bank financing', 'Hire purchase'].map((option, index) => <div key={option} className={`finance-option finance-option-${index + 1} px-1`}><span className="mb-1 block font-mono text-[7px] text-[#7f1d1d] sm:text-[8px]">0{index + 1}</span>{option}</div>)}
      </div>
      <span className="absolute right-[5%] top-[5%] rounded-full border border-[#7f1d1d]/35 bg-[#f7f4ec]/90 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-[#27272a]">Illustrative · Not a quote</span>
    </div>
  );
}

function FutureVisual({ poster, video }: { poster: string; video: string }) {
  return (
    <div className="future-scene relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden bg-[#101012]">
      <ChapterMedia
        poster={poster}
        video={video}
        alt="A hand-drawn car following a coastal road toward the horizon"
        className="chapter-art future-car absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#f7f4ec]/90 via-transparent to-white/10" />
      <div className="absolute bottom-[7%] left-[7%] right-[7%] flex items-end justify-between gap-4"><p className="max-w-[310px] text-[clamp(24px,4vw,44px)] italic leading-[0.95] text-[#18181b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>The journey<br />continues.</p><span className="future-arrival grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#7f1d1d]/60 text-[#7f1d1d]"><ArrowRight size={17} /></span></div>
    </div>
  );
}

function ChapterVisual({ chapter }: { chapter: typeof CHAPTERS[number] }) {
  const media = { poster: chapter.poster, video: chapter.video };
  if (chapter.visual === 'foundation') return <FoundationVisual {...media} />;
  if (chapter.visual === 'decision') return <DecisionVisual {...media} />;
  if (chapter.visual === 'sourcing') return <SourcingVisual {...media} />;
  if (chapter.visual === 'finance') return <FinanceVisual {...media} />;
  return <FutureVisual {...media} />;
}

export const DirectorSection: React.FC<DirectorSectionProps> = ({ onExploreFleet, onOpenCompanyProfile }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const chapters = Array.from(section.querySelectorAll<HTMLElement>('[data-story-chapter]'));
    let observer: IntersectionObserver | null = null;
    if (!('IntersectionObserver' in window)) {
      chapters.forEach((chapter) => chapter.dataset.visible = 'true');
    } else {
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = 'true';
          currentObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
      chapters.forEach((chapter) => observer?.observe(chapter));
    }

    gsap.registerPlugin(ScrollTrigger);
    const desktopPin = window.matchMedia('(min-width: 1024px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      chapters.forEach((chapter) => {
        const words = chapter.querySelectorAll<HTMLElement>('.director-title-word');
        if (!words.length) return;
        if (reducedMotion) {
          gsap.set(words, { color: '#18181b' });
          return;
        }

        gsap.set(words, { color: '#737373' });
        gsap.timeline({
          scrollTrigger: {
            trigger: desktopPin ? chapter : chapter.querySelector('.director-chapter-title'),
            start: desktopPin ? 'top 112px' : 'top 84%',
            end: desktopPin ? '+=75%' : 'top 28%',
            scrub: true,
            pin: desktopPin ? chapter : false,
            pinSpacing: desktopPin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        }).to(words, { color: '#18181b', stagger: 0.055, ease: 'none' });
      });
    }, section);
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      observer?.disconnect();
      context.revert();
    };
  }, []);

  return (
    <section className="w-full bg-white text-[#222222]">
      <EliasAlberka />
      <div ref={sectionRef} id="ceo-message" className="relative scroll-mt-20 border-t border-[#e5e5e5] bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 14% 8%, rgb(127 29 29 / 0.035), transparent 32%)' }} />
        <div className="relative mx-auto max-w-[1320px] px-5 pt-16 sm:px-8 sm:pt-24 lg:px-12">
          <header className="max-w-[920px] pb-10 sm:pb-14">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7f1d1d] sm:text-[11px]"><span className="h-px w-8 bg-[#7f1d1d]" /> A message from our CEO <span className="text-[#a1a1aa]">/</span> Mombasa, Kenya</p>
            <h2 className="text-[40px] font-semibold leading-[0.98] tracking-[-0.04em] text-[#222222] sm:text-[62px] lg:text-[78px]">More than cars.<br /><span className="font-normal italic text-[#52525b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>A commitment to excellence.</span></h2>
            <div className="mt-7 flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-[#6a6a6a] sm:text-[9px]"><span>Five chapters</span><span className="h-px w-8 bg-[#d4d4d8]" /><span>One continuing journey</span><ArrowDown size={12} className="ml-auto text-[#7f1d1d]" /></div>
          </header>

          <div className="divide-y divide-[#e5e5e5]">
            {CHAPTERS.map((chapter, index) => (
              <article key={chapter.number} data-story-chapter="" className="group grid items-center gap-8 py-12 opacity-0 transition-opacity duration-700 ease-out data-[visible=true]:opacity-100 sm:gap-12 sm:py-16 lg:min-h-[74svh] lg:grid-cols-2 lg:gap-16 lg:py-20 motion-reduce:!transition-none">
                <div className={`chapter-visual ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <ChapterVisual chapter={chapter} />
                </div>
                <div className={`chapter-copy ${index % 2 === 1 ? 'lg:order-1' : ''} max-w-[580px]`}>
                  <div className="mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.17em] sm:text-[10px]"><span className="text-[#7f1d1d]">{chapter.number}</span><span className="h-px w-6 bg-[#d6caba]" /><span className="text-[#6a6a6a]">{chapter.eyebrow}</span></div>
                  <h3 className="director-chapter-title max-w-[550px] text-[32px] font-medium leading-[1.04] tracking-[-0.035em] text-[#222222] sm:text-[42px] lg:text-[52px]">{chapter.title.split(/\s+/).map((word, wordIndex, allWords) => <React.Fragment key={`${wordIndex}-${word}`}><span className="director-title-word">{word}</span>{wordIndex < allWords.length - 1 ? ' ' : ''}</React.Fragment>)}</h3>
                  <blockquote className="ceo-message-quote relative mt-6 space-y-4 border-l border-[#7f1d1d] pl-7 pr-7 text-[19px] leading-[1.55] text-[#3f3f46] sm:text-[22px] sm:leading-[1.55]">
                    <span aria-hidden="true" className="ceo-quote-mark ceo-quote-open">“</span>
                    {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <span aria-hidden="true" className="ceo-quote-mark ceo-quote-close">”</span>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          <footer className="flex flex-col gap-8 py-12 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[12px] text-[#6a6a6a]">Warm regards,</p>
              <p className="mt-1 text-[42px] italic leading-none text-[#222222] sm:text-[50px]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Waqas Rafique</p>
              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#6a6a6a] sm:text-[11px]">Chief Executive Officer <span className="px-1 text-[#7f1d1d]">·</span> Alberka Enterprises Ltd</p>
              <p className="mt-2 text-[12px] italic text-[#6a6a6a]">Your Trusted Car Partner Since 2008.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={onOpenCompanyProfile} className="rounded-full border border-[#d4d4d8] px-5 py-3 text-[13px] font-semibold text-[#27272a] transition-colors hover:border-[#a1a1aa] hover:bg-black/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f1d1d]">Company Profile</button>
              <button type="button" onClick={onExploreFleet} className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc2626]"><span>Explore Fleet</span><ArrowRight className="h-4 w-4" /></button>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};
