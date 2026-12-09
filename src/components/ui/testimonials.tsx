import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// TypeScript interface for a single testimonial object
export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  imageSrc: string;
}

// TypeScript interface for the component's props
export interface TestimonialSectionProps {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

/**
 * A responsive auto-scrolling testimonial marquee section.
 * Features a single-row infinite track scrolling smoothly from right to left.
 * Retains an authentic light background canvas per user requirements.
 */
export const TestimonialSection = ({
  title,
  subtitle,
  testimonials,
}: TestimonialSectionProps) => {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate the 6 cards so the right-to-left marquee loops infinitely with zero stutter
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="w-full bg-[#f7f7f7] py-16 sm:py-24 border-t border-[#ebebeb] overflow-hidden relative">
      <div className="container mx-auto max-w-6xl px-4 text-center mb-10 sm:mb-14">
        {/* Section Header */}
        <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />
          <span>Client experiences · Alberka Enterprises Limited</span>
        </p>
        <h2 className="mx-auto mt-4 max-w-[22ch] text-[30px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#222222] sm:text-[40px] md:text-[46px]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[14.5px] sm:text-[15px] leading-[1.75] text-[#6a6a6a]">
          {subtitle}
        </p>
      </div>

      {/* Single-Row Auto-Scrolling Marquee Track (Right to Left) */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Left & Right Soft Ambient Vignette Masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#f7f7f7] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#f7f7f7] to-transparent z-10" />

        <motion.div
          className="flex gap-6 w-max px-4"
          animate={{
            x: isPaused ? undefined : ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 36,
              ease: "linear",
            },
          }}
        >
          {duplicatedTestimonials.map((testimonial, idx) => (
            <div
              key={`${testimonial.id}-${idx}`}
              className="relative w-[310px] sm:w-[380px] shrink-0 overflow-hidden rounded-[14px] bg-white transition-all duration-300 group text-left select-none"
            >
              <div className="relative h-96 sm:h-[420px] w-full overflow-hidden bg-zinc-100">
                <img
                  src={testimonial.imageSrc}
                  alt={testimonial.name}
                  className="h-full w-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />
              </div>

              {/* Content within the card */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-left text-white pointer-events-none">
                <Quote
                  className="mb-3 h-7 w-7 text-white/50"
                  aria-hidden="true"
                />
                <blockquote className="text-sm sm:text-[15px] font-medium leading-relaxed text-white drop-shadow-sm">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-4 pt-3 border-t border-white/20">
                  <p className="font-semibold text-white text-sm">
                    {testimonial.name}
                    <span className="ml-1.5 text-zinc-300 font-normal">
                      · {testimonial.role}
                    </span>
                  </p>
                </figcaption>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Interaction Hint */}
      <div className="mt-6 text-center">
        <span className="text-[11px] text-[#9a9a9a]">
          Auto-scrolling single row · Hover or touch to pause
        </span>
      </div>
    </section>
  );
};

export default TestimonialSection;
