import React, { useState } from 'react';
import {
  Calendar,
  Gauge,
  Cpu,
  Sliders,
  Compass,
  Fuel,
  Heart,
  ArrowRight,
  CheckCircle2,
  Camera,
  MessageCircle
} from 'lucide-react';
import { Vehicle, vehicleDisplayName } from '../data/vehicles';
import { getVehiclePricing } from '../data/modelHubs';
import { suppliedValue } from '../lib/utils';
import { isMarkedUnavailable, isNewArrival } from '../lib/vehicleAvailability';

interface VehicleSbtListCardProps {
  vehicle: Vehicle;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (vehicle: Vehicle) => void;
  onInquire?: (vehicle: Vehicle) => void;
}

export const VehicleSbtListCard: React.FC<VehicleSbtListCardProps> = ({
  vehicle,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onInquire,
}) => {
  const pricing = getVehiclePricing(vehicle);
  const [activeThumbIndex, setActiveThumbIndex] = useState<number>(0);

  // Compile quick thumbnail strip (up to 4 photos)
  const thumbnails = [
    vehicle.heroImage,
    ...(vehicle.gallery || []).slice(0, 3).map((g) => g.url),
  ].filter(Boolean);

  const activeImageUrl = thumbnails[activeThumbIndex] || vehicle.heroImage;

  // Car Maker Brand Logo Mapping
  const makeKey = vehicle.name.split(' ')[0].toLowerCase();
  const makerLogos: Record<string, string> = {
    toyota: '/logos/toyota.png',
    nissan: '/logos/nissan.png',
    subaru: '/logos/subaru.png',
    suzuki: '/logos/suzuki.png',
    volvo: '/logos/volvo.png',
    mazda: '/logos/mazda.png',
    honda: '/logos/honda.png',
    mitsubishi: '/logos/mitsubishi.png',
    lexus: '/logos/lexus.png',
    mercedes: '/logos/mercedes.png',
    bmw: '/logos/bmw.png',
    volkswagen: '/logos/volkswagen.png',
    audi: '/logos/audi.png',
    landrover: '/logos/landrover.png',
    isuzu: '/logos/isuzu.png',
    daihatsu: '/logos/daihatsu.png',
    hyundai: '/logos/hyundai.png',
    porsche: '/logos/porsche.png',
    ford: '/logos/ford.png',
    peugeot: '/logos/peugeot.png',
    jeep: '/logos/jeep.png',
    kia: '/logos/kia.png',
    renault: '/logos/renault.png',
  };
  const makeLogo = makerLogos[makeKey] || null;

  // Active SBT equipment options
  const activeOptions: string[] = [];
  if (vehicle.options) {
    if (vehicle.options.pushStart) activeOptions.push('Push Start');
    if (vehicle.options.smartKey) activeOptions.push('Smart Key');
    if (vehicle.options.leatherSeats) activeOptions.push('Leather Seats');
    if (vehicle.options.sunroof) activeOptions.push('Sunroof');
    if (vehicle.options.camera360) activeOptions.push('360° Camera');
    else if (vehicle.options.backCamera) activeOptions.push('Rear Camera');
    if (vehicle.options.radarCruise) activeOptions.push('Radar Cruise');
    if (vehicle.options.laneAssist) activeOptions.push('Lane Assist');
    if (vehicle.options.alloyWheels) activeOptions.push('Alloy Wheels');
    if (vehicle.options.ledLights) activeOptions.push('LED Headlights');
    if (vehicle.options.powerBackDoor) activeOptions.push('Power Tailgate');
    if (vehicle.options.doubleAc) activeOptions.push('Dual A/C');
  }

  const handleWhatsAppInquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onInquire) {
      onInquire(vehicle);
      return;
    }
    const message = encodeURIComponent(
      `Hello Alberka Enterprises, I am interested in the ${vehicleDisplayName(vehicle.year, vehicle.name)} (Stock: ${vehicle.stockNo}, Stock ID: ${vehicle.sbtStockId || vehicle.stockNo}) listed for KES ${vehicle.priceKes.toLocaleString()}. Please share more details and availability.`
    );
    window.open(`https://wa.me/254790890856?text=${message}`, '_blank');
  };

  // Format engine summary displacement to prevent grid squeezing
  const formatEngineSummary = (eng: string) => {
    const supplied = suppliedValue(eng);
    if (!supplied) return '—';
    const m = supplied.match(/^(\d[\d,]*\s*(?:cc|L))/i);
    if (m) return m[1];
    return supplied.split(' ')[0] || supplied;
  };

  const grade = suppliedValue(vehicle.auctionGrade);

  const specs = [
    { icon: Gauge, label: 'Mileage', value: `${vehicle.mileageKm.toLocaleString()} KM` },
    { icon: Calendar, label: 'Year', value: `${vehicle.year} / ${vehicle.registrationMonth || '08'}` },
    { icon: Cpu, label: 'Engine', value: formatEngineSummary(vehicle.engine), title: vehicle.engine },
    { icon: Sliders, label: 'Gearbox', value: vehicle.transmission || 'Automatic' },
    { icon: Compass, label: 'Drive', value: suppliedValue(vehicle.drivetrain) || '—' },
    { icon: Fuel, label: 'Fuel', value: vehicle.fuelType || 'Petrol' },
  ];

  return (
    <article
      onClick={() => onSelect(vehicle)}
      className="group relative flex cursor-pointer flex-col gap-4 rounded-[14px] bg-white p-3 text-left transition-colors duration-300 hover:bg-[#fcfcfc] lg:flex-row lg:gap-5 sm:p-4"
    >
      {/* 1. LEFT COLUMN: Media Viewer & Gallery Preview */}
      <div className="w-full shrink-0 space-y-2 sm:w-80 lg:w-72 xl:w-80">
        <div className="group/img relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#f0f0f0]">
          <img
            src={activeImageUrl}
            alt={vehicle.name}
            loading="lazy"
            className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.03] ${
              isMarkedUnavailable(vehicle) ? 'grayscale-[60%] opacity-90' : ''
            }`}
          />

          {isMarkedUnavailable(vehicle) && (
            <div className="absolute left-2.5 top-[3.6rem] z-10">
              <span className="inline-flex items-center rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
                Unavailable
              </span>
            </div>
          )}

          {vehicle.isNewArrival && isNewArrival(vehicle) && (
            <div className="absolute left-2.5 top-2.5 z-10">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
                New Arrival
              </span>
            </div>
          )}

          {/* Soft film for legibility of overlay pills */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

          {/* Top-Left: Auction Grade Pill (only when the CMS supplied one) */}
          {grade ? (
            <div className="absolute left-2.5 top-2.5 z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#222222] shadow-[0_1px_3px_rgba(0,0,0,0.14)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                <span>Grade {grade}</span>
              </span>
            </div>
          ) : null}

          {/* Top-Right: Wishlist Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(vehicle.id);
            }}
            className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.14)] backdrop-blur-xs transition-all hover:scale-110 active:scale-95 ${
              isFavorite
                ? 'bg-white text-[#DC2626]'
                : 'bg-white/85 text-[#222222] hover:bg-white hover:text-[#DC2626]'
            }`}
            title={isFavorite ? 'Remove from saved' : 'Save vehicle'}
            aria-label={isFavorite ? 'Remove from saved' : 'Save vehicle'}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-[#DC2626] text-[#DC2626]' : 'stroke-[2.2]'}`} />
          </button>

          {/* Bottom-Left: Photo Count Pill */}
          <div className="absolute bottom-2.5 left-2.5 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-medium text-[#222222] shadow-[0_1px_3px_rgba(0,0,0,0.14)] backdrop-blur-md">
              <Camera className="h-3 w-3" />
              <span>{vehicle.gallery?.length || 15} photos</span>
            </span>
          </div>

          {/* Bottom-Right: Stock Location */}
          <div className="absolute bottom-2.5 right-2.5 z-10">
            <span className="inline-flex items-center rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-medium text-[#222222] shadow-[0_1px_3px_rgba(0,0,0,0.14)] backdrop-blur-md">
              Mombasa stock
            </span>
          </div>
        </div>

        {/* Thumbnail Preview Selector (Interactive 4-Photo Strip) */}
        {thumbnails.length > 1 && (
          <div className="grid grid-cols-4 gap-1.5" onClick={(e) => e.stopPropagation()}>
            {thumbnails.map((url, tIdx) => (
              <button
                key={tIdx}
                onMouseEnter={() => setActiveThumbIndex(tIdx)}
                onClick={() => setActiveThumbIndex(tIdx)}
                className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-[8px] bg-[#f7f7f7] transition-all ${
                  activeThumbIndex === tIdx
                    ? 'opacity-100 ring-2 ring-[#222222] ring-offset-1 ring-offset-white'
                    : 'opacity-55 hover:opacity-100'
                }`}
                title={`Preview photo ${tIdx + 1}`}
              >
                <img src={url} alt={`Preview ${tIdx + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. MIDDLE COLUMN: Vehicle Identity & Detailed Specifications Table */}
      <div className="flex min-w-0 flex-1 flex-col justify-between space-y-3 py-0.5">
        {/* Identity & Reference Header */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#6a6a6a]">
            <span className="font-semibold text-[#222222]">Stock {vehicle.stockNo}</span>
            {vehicle.sbtStockId && (
              <>
                <span className="text-[#dddddd]">·</span>
                <span>ID {vehicle.sbtStockId}</span>
              </>
            )}
            <span className="text-[#dddddd]">·</span>
            <span className="inline-flex items-center gap-1 text-[#222222]">
              <CheckCircle2 className="h-3 w-3" />
              JEVIC verified
            </span>
          </div>

          {/* Vehicle Title & Maker Logo */}
          <div className="flex items-center gap-2.5">
            {makeLogo && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center">
                <img
                  src={makeLogo}
                  alt={makeKey}
                  className="h-6 w-6 shrink-0 object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
              </div>
            )}
            <h2 className="text-[20px] font-medium leading-snug tracking-[-0.02em] text-[#222222] sm:text-[22px]">
              {vehicleDisplayName(vehicle.year, vehicle.name)}
            </h2>
          </div>

          <p className="line-clamp-1 text-[13px] font-normal text-[#6a6a6a]">
            {vehicle.tagline || vehicle.moniker}
          </p>
        </div>

        {/* Specification Matrix — hairline rules, no boxed chrome */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#ebebeb] pt-3 sm:grid-cols-3 lg:grid-cols-2">
          {specs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div key={spec.label} className="flex min-w-0 items-center gap-2">
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#9a9a9a]" />
                <div className="min-w-0">
                  <span className="mb-0.5 block text-[10px] font-medium uppercase tracking-[0.08em] text-[#6a6a6a]">
                    {spec.label}
                  </span>
                  <span
                    className="block truncate text-[13px] font-medium leading-tight text-[#222222]"
                    title={spec.title || spec.value}
                  >
                    {spec.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Highlights Badges */}
        {activeOptions.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {activeOptions.slice(0, 6).map((opt, oIdx) => (
              <span
                key={oIdx}
                className="rounded-full bg-[#f7f7f7] px-2.5 py-1 text-[11px] font-normal text-[#4a4a4a]"
              >
                {opt}
              </span>
            ))}
            {activeOptions.length > 6 && (
              <span className="text-[11px] text-[#6a6a6a]">
                +{activeOptions.length - 6} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* 3. RIGHT COLUMN: Pricing & Direct Actions */}
      <div className="flex w-full shrink-0 flex-col justify-between space-y-3.5 border-t border-[#ebebeb] pt-3 lg:w-64 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 xl:w-72">
        {/* Delivered Cash Price Block */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a6a6a]">
              Delivered cash price
            </span>
            {pricing.hasDiscount && (
              <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#f7f7f7] px-2 py-0.5 text-[10px] font-semibold text-[#222222]">
                Save KES {pricing.savingsKes.toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <div className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#222222] sm:text-[27px]">
              KES {vehicle.priceKes.toLocaleString()}
            </div>
          </div>

          {pricing.hasDiscount && (
            <div className="text-[11.5px] text-[#6a6a6a] line-through">
              Was KES {pricing.originalPrice.toLocaleString()}
            </div>
          )}

          <p className="pt-0.5 text-[11.5px] font-normal leading-snug text-[#6a6a6a]">
            Includes KRA customs duty, port clearance & Mombasa yard handover.
          </p>
        </div>

        {/* Action Buttons (Pill-shaped, Airbnb hierarchy) */}
        <div className="space-y-2 pt-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onSelect(vehicle)}
            className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#222222] px-4 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-black active:scale-[0.98] cursor-pointer"
          >
            <span>Explore vehicle dossier</span>
            <ArrowRight className="h-3.5 w-3.5 text-white/90" />
          </button>

          <button
            onClick={handleWhatsAppInquiry}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#dddddd] bg-white px-4 py-2 text-[12.5px] font-medium text-[#222222] transition-colors hover:border-[#222222] hover:bg-[#f7f7f7] active:scale-[0.98] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5 fill-[#222222]" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const VehicleSbtListCardSkeleton: React.FC = () => {
  return (
    <div className="flex animate-pulse flex-col gap-4 rounded-[14px] bg-white p-3 text-left lg:flex-row lg:gap-5 sm:p-4">
      {/* Left Media skeleton */}
      <div className="w-full shrink-0 space-y-2 sm:w-80 lg:w-72 xl:w-80">
        <div className="aspect-[4/3] rounded-[12px] bg-[#f0f0f0]" />
        <div className="grid grid-cols-4 gap-1.5">
          <div className="aspect-[4/3] rounded-[8px] bg-[#f0f0f0]" />
          <div className="aspect-[4/3] rounded-[8px] bg-[#f0f0f0]" />
          <div className="aspect-[4/3] rounded-[8px] bg-[#f0f0f0]" />
          <div className="aspect-[4/3] rounded-[8px] bg-[#f0f0f0]" />
        </div>
      </div>

      {/* Middle Specs skeleton */}
      <div className="flex-1 space-y-3 py-1">
        <div className="h-4 w-40 rounded bg-[#f0f0f0]" />
        <div className="h-6 w-3/4 rounded bg-[#f0f0f0]" />
        <div className="h-4 w-1/2 rounded bg-[#f0f0f0]" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#ebebeb] pt-3 sm:grid-cols-3 lg:grid-cols-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-8 rounded bg-[#f7f7f7]" />
          ))}
        </div>
        <div className="flex gap-1.5">
          <div className="h-6 w-20 rounded-full bg-[#f7f7f7]" />
          <div className="h-6 w-20 rounded-full bg-[#f7f7f7]" />
          <div className="h-6 w-20 rounded-full bg-[#f7f7f7]" />
        </div>
      </div>

      {/* Right Price skeleton */}
      <div className="flex w-full shrink-0 flex-col justify-between space-y-3.5 border-t border-[#ebebeb] pt-3 lg:w-64 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 xl:w-72">
        <div className="space-y-2">
          <div className="h-3 w-32 rounded bg-[#f0f0f0]" />
          <div className="h-8 w-44 rounded bg-[#f0f0f0]" />
          <div className="h-3 w-full rounded bg-[#f0f0f0]" />
        </div>
        <div className="space-y-2">
          <div className="h-9 w-full rounded-full bg-[#f0f0f0]" />
          <div className="h-9 w-full rounded-full bg-[#f0f0f0]" />
        </div>
      </div>
    </div>
  );
};
