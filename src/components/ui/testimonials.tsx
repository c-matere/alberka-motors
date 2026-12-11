import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, BadgeCheck } from "lucide-react";

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  imageSrc: string;
  date: string;
  rating: number;
  verified?: boolean;
  reviewImages?: string[];
}

export interface TestimonialSectionProps {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
  businessName?: string;
  businessImage?: string;
  businessRating?: number;
  reviewCount?: number;
  reviewsUrl?: string;
  leaveReviewUrl?: string;
}

const GoogleMark = ({ className = "h-[18px] w-auto" }: { className?: string }) => (
  <svg viewBox="0 0 272 92" className={className} aria-label="Google" role="img">
    <path fill="#4285F4" d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
    <path fill="#EA4335" d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
    <path fill="#FBBC05" d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"/>
    <path fill="#4285F4" d="M225 3v65h-9.5V3h9.5z"/>
    <path fill="#34A853" d="M262.02 54.29l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.2 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"/>
    <path fill="#EA4335" d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"/>
  </svg>
);

const Stars = ({ rating, size = 16 }: { rating: number; size?: number }) => (
  <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => {
      const filled = i < Math.round(rating);
      return (
        <Star
          key={i}
          size={size}
          className={filled ? "fill-[#FBBC04] text-[#FBBC04]" : "fill-[#e0e0e0] text-[#e0e0e0]"}
        />
      );
    })}
  </div>
);

const ReviewCard = ({ t }: { t: Testimonial }) => {
  const [expanded, setExpanded] = useState(false);
  const long = t.quote.length > 170;
  const text = !expanded && long ? t.quote.slice(0, 170).trimEnd() + "..." : t.quote;

  return (
    <article className="flex h-full w-[300px] sm:w-[340px] shrink-0 flex-col rounded-[14px] border border-[#e8e8e8] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={t.imageSrc}
            alt={t.name}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover bg-[#f2f2f2]"
          />
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold text-[#1f1f1f]">{t.name}</p>
            <p className="text-[12px] text-[#6f6f6f]">{t.date}</p>
          </div>
        </div>
        <div className="shrink-0 text-[#9aa0a6]" aria-hidden="true" title="Google review">
          <svg viewBox="0 0 24 24" className="h-5 w-5">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Stars rating={t.rating} size={15} />
        {t.verified && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3c7d3c]">
            <BadgeCheck size={14} className="text-[#4a9b5a] fill-[#eaf6ee]" />
            Verified
          </span>
        )}
      </div>

      <p className="mt-3 text-[14px] leading-[1.7] text-[#3f3f3f]">{text}</p>
      {long && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 self-start text-[13px] font-medium text-[#5f6368] underline underline-offset-2 hover:text-[#1f1f1f]"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}

      {t.reviewImages && t.reviewImages.length > 0 && (
        <div className={`mt-4 grid gap-2 ${t.reviewImages.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
          {t.reviewImages.slice(0, 4).map((src, i) => (
            <div key={i} className="overflow-hidden rounded-[10px] bg-[#f2f2f2] aspect-[4/3]">
              <img src={src} alt={`Review photo ${i + 1} from ${t.name}`} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}

      <p className="mt-auto pt-4 text-[12px] text-[#7a7a7a]">{t.role}</p>
    </article>
  );
};

export const TestimonialSection = ({
  title,
  subtitle,
  testimonials,
  businessName = "Alberka Motors",
  businessImage = "/favicon.png",
  businessRating = 4.8,
  reviewCount = 124,
  reviewsUrl = "https://www.google.com/search?q=Alberka+Motors+Mombasa+reviews",
  leaveReviewUrl = "https://www.google.com/search?q=Alberka+Motors+Mombasa+reviews",
}: TestimonialSectionProps) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const amount = (card?.offsetWidth || 320) + 20;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#f7f7f7] py-14 sm:py-20 border-t border-[#ebebeb]">
      <div className="mx-auto max-w-6xl px-4">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />
          <span>Client experiences · Alberka Enterprises Limited</span>
        </p>
        <h2 className="mt-4 max-w-[22ch] text-[30px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#222222] sm:text-[40px] md:text-[46px]">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-[14.5px] sm:text-[15px] leading-[1.75] text-[#6a6a6a]">
          {subtitle}
        </p>

        <div className="mt-10 rounded-[18px] border border-[#e6e6e6] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
                <img
                  src={businessImage}
                  alt={`${businessName} logo`}
                  className="h-14 w-14 rounded-full object-cover border border-[#ececec] bg-white"
                  loading="lazy"
                />
              </a>
              <div className="min-w-0">
                <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="block truncate text-[20px] sm:text-[22px] font-semibold text-[#1f1f1f] hover:underline decoration-[#cfcfcf] underline-offset-2">
                  {businessName}
                </a>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[20px] font-semibold leading-none text-[#1f1f1f]">{businessRating.toFixed(1)}</span>
                  <Stars rating={businessRating} size={17} />
                </div>
                <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-[#5f6368] hover:text-[#1f1f1f]">
                  <span>{reviewCount.toLocaleString()} reviews on</span>
                  <GoogleMark className="h-[16px] w-auto translate-y-[1px]" />
                </a>
              </div>
            </div>

            <a
              href={leaveReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center self-start rounded-full bg-[#1a73e8] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#1765cc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-2"
            >
              Leave a Review
            </a>
          </div>

          <div className="relative mt-6">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollBy(-1)}
              className="absolute -left-2 sm:-left-4 top-1/2 z-10 hidden md:flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0e0e0] bg-white text-[#444] shadow-sm hover:bg-[#f8f8f8]"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scrollBy(1)}
              className="absolute -right-2 sm:-right-4 top-1/2 z-10 hidden md:flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0e0e0] bg-white text-[#444] shadow-sm hover:bg-[#f8f8f8]"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
            >
              {testimonials.map((t) => (
                <div key={t.id} className="snap-start">
                  <ReviewCard t={t} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
            <button type="button" aria-label="Previous reviews" onClick={() => scrollBy(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e0e0e0] bg-white text-[#444] shadow-sm">
              <ChevronLeft size={20} />
            </button>
            <button type="button" aria-label="Next reviews" onClick={() => scrollBy(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e0e0e0] bg-white text-[#444] shadow-sm">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
