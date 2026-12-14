import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Vehicle } from '../data/vehicles';
import { VehicleCard, VehicleCardSkeleton } from './VehicleCard';

interface HomeNewArrivalsProps {
  vehicles: Vehicle[];
  favorites: string[];
  loading: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onInquire: (vehicle: Vehicle) => void;
  onViewAll: () => void;
}

const ARRIVALS_LIMIT = 5;
const SLIDE_MS = 6500;

function createdAtMs(vehicle: Vehicle): number {
  if (!vehicle.createdAt) return 0;
  const parsed = Date.parse(vehicle.createdAt);
  return Number.isFinite(parsed) ? parsed : 0;
}

interface ArrivalSlideProps {
  vehicle: Vehicle;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (vehicle: Vehicle) => void;
  onInquire: (vehicle: Vehicle) => void;
  staggerIndex: number;
}

/** One arrival card whose photo cycles through that vehicle's own gallery. */
const ArrivalSlide: React.FC<ArrivalSlideProps> = ({
  vehicle,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onInquire,
  staggerIndex,
}) => {
  const photos = [vehicle.heroImage, ...(vehicle.gallery || []).slice(0, 3).map((g) => g.url)]
    .filter(Boolean);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
    if (photos.length <= 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setPhotoIndex((previous) => (previous + 1) % photos.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [vehicle.id, photos.length]);

  const displayVehicle =
    photos.length > 1 ? { ...vehicle, heroImage: photos[photoIndex] } : vehicle;

  return (
    <div className="relative w-[84%] sm:w-[48%] lg:w-[31%] xl:w-[23%] shrink-0 snap-start">
      <span className="absolute left-1/2 top-2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
        New Arrival
      </span>
      <VehicleCard
        vehicle={displayVehicle}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        onSelect={() => onSelect(vehicle)}
        onInquire={onInquire}
        staggerIndex={staggerIndex}
      />
    </div>
  );
};

/**
 * Homepage "New Arrivals" slideshow. The CMS document creation date is the
 * source of truth for what is new; Sold vehicles are excluded from the rail.
 */
export const HomeNewArrivals: React.FC<HomeNewArrivalsProps> = ({
  vehicles,
  favorites,
  loading,
  onToggleFavorite,
  onSelectVehicle,
  onInquire,
  onViewAll,
}) => {
  const arrivals = [...vehicles]
    .filter((vehicle) => vehicle.status !== 'Sold')
    .sort((a, b) => createdAtMs(b) - createdAtMs(a))
    .slice(0, ARRIVALS_LIMIT);

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (track && slide) {
      track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    }
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (arrivals.length === 0) return;
      const next = (index + arrivals.length) % arrivals.length;
      setActive(next);
      scrollToSlide(next);
    },
    [arrivals.length, scrollToSlide],
  );

  // Auto-advance like a slideshow, but never fight the user or reduced-motion.
  useEffect(() => {
    if (paused || arrivals.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActive((previous) => {
        const next = (previous + 1) % arrivals.length;
        scrollToSlide(next);
        return next;
      });
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, arrivals.length, scrollToSlide]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    let nearest = 0;
    let shortest = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (distance < shortest) {
        shortest = distance;
        nearest = index;
      }
    });
    setActive((previous) => (previous === nearest ? previous : nearest));
  };

  return (
    <section id="new-arrivals" className="w-full bg-transparent py-12 sm:py-16 px-4 sm:px-8 relative">
      <div className="max-w-[1520px] mx-auto space-y-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#ebebeb]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a] mb-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />
              <span>Mombasa showroom · Verified stock</span>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#222222] tracking-[-0.035em]">
              New Arrivals
            </h2>
            <p className="text-[13.5px] sm:text-[14px] text-[#6a6a6a] mt-1.5 leading-relaxed">
              The latest verified Japanese imports to land in Mombasa — duty-paid, auction sheets checked, and ready for handover.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onViewAll}
              className="text-[13px] py-2.5 px-5 self-start sm:self-auto inline-flex items-center gap-1.5 shrink-0 cursor-pointer rounded-full bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] font-semibold transition-colors"
            >
              <span>View Full Collection ({vehicles.length})</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#6a6a6a]" />
            </button>

            {!loading && arrivals.length > 1 && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Previous new arrival"
                  onClick={() => goTo(active - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dddddd] bg-white text-[#222222] transition-colors hover:bg-[#f7f7f7] cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next new arrival"
                  onClick={() => goTo(active + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dddddd] bg-white text-[#222222] transition-colors hover:bg-[#f7f7f7] cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(ARRIVALS_LIMIT)].map((_, i) => (
              <VehicleCardSkeleton key={i} />
            ))}
          </div>
        ) : arrivals.length > 0 ? (
          <>
            <div
              ref={trackRef}
              onScroll={handleScroll}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {arrivals.map((vehicle, idx) => (
                <ArrivalSlide
                  key={vehicle.id}
                  vehicle={vehicle}
                  isFavorite={favorites.includes(vehicle.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelect={onSelectVehicle}
                  onInquire={onInquire}
                  staggerIndex={idx}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 pt-1">
              {arrivals.map((vehicle, index) => (
                <button
                  key={vehicle.id}
                  type="button"
                  aria-label={`Show new arrival ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => goTo(index)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === active ? 'w-6 bg-[#222222]' : 'w-2 bg-[#d4d4d4] hover:bg-[#8a8a8a]'
                  }`}
                />
              ))}

              <div className="ml-3 flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  aria-label="Previous new arrival"
                  onClick={() => goTo(active - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dddddd] bg-white text-[#222222]"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label="Next new arrival"
                  onClick={() => goTo(active + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dddddd] bg-white text-[#222222]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <p className="text-[14px] text-[#6a6a6a]">New arrivals are being prepared. Check back shortly.</p>
        )}

        <div className="text-center pt-2">
          <button
            onClick={onViewAll}
            className="py-3 px-8 text-[13px] sm:text-sm rounded-full font-semibold bg-[#222222] hover:bg-black text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore All {vehicles.length} Vehicles in Stock</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeNewArrivals;
