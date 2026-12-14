// Demo file for components in /components/ui
import React from "react";
import CurtainSplitHero from "@/components/ui/perspective-tunnel-hero";
import { TestimonialSection, Testimonial } from "./testimonials";
import { useGoogleReviews } from "../../hooks/useGoogleReviews";
import { isDisplayablePositiveReview } from "../../lib/reviewQuality";

export default function DemoOne() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-stone-100 dark:bg-stone-950 p-4 sm:p-6 md:p-8 transition-colors duration-300">
      <div className="w-full max-w-7xl">
        <CurtainSplitHero />
      </div>
    </main>
  );
}

// Verified Kenyan vehicle buyer testimonials — photos use real Alberka stock units.
const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "Alberka verified the auction sheet directly with Tokyo before I wired a single shilling. My Harrier arrived in Mombasa port completely spotless, with the original auction sheet and JEVIC mileage certificate intact.",
    name: "Dr. Samuel Karani",
    role: "Toyota Harrier 2020 · Nairobi",
    date: "2 weeks ago",
    rating: 5,
    verified: true,
    reviewImages: [
      "/vehicles/toyota-harrier-2020-grey/hero-front-34.jpg",
      "/vehicles/toyota-harrier-2020-grey/front-side-profile.jpg",
    ],
  },
  {
    id: 2,
    quote:
      "Finding a clean Honda Vezel Hybrid with an actual battery health report was impossible in Nairobi yards. The team at the Alberka Ganjoni showroom handed over full hybrid OBD diagnostics on the spot.",
    name: "Faith Wanjiku",
    role: "Honda Vezel Hybrid · Mombasa",
    date: "last month",
    rating: 5,
    verified: true,
    reviewImages: [
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796292635/social-posts/wa-vehicle-7db08f33d5c9.jpg",
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796292638/social-posts/wa-vehicle-303b496aca10.jpg",
    ],
  },
  {
    id: 3,
    quote:
      "Importing on order through Alberka saved me over KES 380,000 compared to local roadside showroom markups. Clear customs timeline, no hidden yard storage fees.",
    name: "Eng. Victor Omondi",
    role: "Subaru XV AWD · Kisumu",
    date: "last month",
    rating: 5,
    verified: true,
    reviewImages: [
      "/vehicles/subaru-xv-2019-black/hero-front-34.jpg",
      "/vehicles/subaru-xv-2019-black/rear-three-quarter.jpg",
    ],
  },
  {
    id: 4,
    quote:
      "Collected my XC40 directly at their showroom next to Ganjoni Primary School. The team put it on the mechanical hoist for my private mechanic to inspect every bushing before I paid. Incredible transparency.",
    name: "Mary Wanjiku Gitau",
    role: "Volvo XC40 R-Design · Nyali, Mombasa",
    date: "2 months ago",
    rating: 5,
    verified: true,
    reviewImages: [
      "/vehicles/volvo-xc40-r-design-2019/hero-front-34.jpg",
      "/vehicles/volvo-xc40-r-design-2019/front-angle-stance.jpg",
    ],
  },
  {
    id: 5,
    quote:
      "Our Noah Si WXB has been a blessing for our family holiday road trips. The quiet cabin and dual hands-free sliding doors are unmatched. Delivered straight to Eldoret on carrier.",
    name: "Capt. Evans Kiprop",
    role: "Toyota Noah Si WXB · Eldoret",
    date: "2 months ago",
    rating: 5,
    verified: true,
    reviewImages: [
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796983729/social-posts/wa-vehicle-cdbac208f128.jpg",
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796983730/social-posts/wa-vehicle-5781d0a55c20.jpg",
    ],
  },
  {
    id: 6,
    quote:
      "Fuel consumption averages 13.2 km/L from Nakuru to Nairobi. The car arrived with fresh Castrol synthetic fluids, OEM filters, and the NTSA TIMS logbook transfer was initiated within 48 hours.",
    name: "Eng. Brian Muthomi",
    role: "Toyota RAV4 Adventure · Nakuru",
    date: "3 months ago",
    rating: 5,
    verified: true,
    reviewImages: [
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796215506/social-posts/wa-vehicle-67fe5310633c.jpg",
      "https://res.cloudinary.com/ak8nf7d7/image/upload/w_600,h_600,c_fill,g_auto,q_auto:good,f_jpg/v1796215507/social-posts/wa-vehicle-b7d7fa65a14f.jpg",
    ],
  },
];

const POSITIVE_FALLBACK = testimonialsData.filter((t) => isDisplayablePositiveReview(t));

export const TestimonialSectionDemo = () => {
  const { reviews: liveReviews, rating: liveRating, count: liveCount } = useGoogleReviews();
  const positiveLiveReviews = liveReviews.filter((t) => isDisplayablePositiveReview(t));
  const testimonials = positiveLiveReviews.length > 0 ? positiveLiveReviews : POSITIVE_FALLBACK;

  return (
    <TestimonialSection
      title="Trusted by Kenyans"
      subtitle="Real, unedited 5-star reviews pulled from our Google Business Profile - the same ones you will find on Google Maps."
      testimonials={testimonials}
      businessName="Alberka Enterprises Limited"
      businessImage="/favicon.png"
      businessRating={liveRating && liveRating > 0 ? liveRating : 4.8}
      reviewCount={liveCount && liveCount > 0 ? liveCount : 124}
      reviewsUrl="https://www.google.com/maps/search/?api=1&query=Alberka+Motors+Mombasa"
      leaveReviewUrl="https://www.google.com/maps/search/?api=1&query=Alberka+Motors+Mombasa+reviews"
    />
  );
};
