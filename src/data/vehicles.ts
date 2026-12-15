export interface VehicleColor {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface CloserLookPoint {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  metric: string;
  metricLabel: string;
}

export interface FeatureSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  metric?: string;
  metricLabel?: string;
}

export interface EditorialFeature {
  id: string; // 'seats' | 'transmission' | 'infotainment' | 'safety'
  badge: string;
  title: string;
  lead: string;
  narrative: string[];
  specs: { label: string; value: string }[];
  slides: FeatureSlide[];
}

export interface SBTOptions {
  pushStart: boolean;
  smartKey: boolean;
  powerWindows: boolean;
  airConditioner: boolean;
  powerSeats: boolean;
  leatherSeats: boolean;
  sunroof: boolean;
  alloyWheels: boolean;
  abs: boolean;
  airbags: boolean;
  backCamera: boolean;
  camera360: boolean;
  radarCruise: boolean;
  laneAssist: boolean;
  ledLights: boolean;
  navigation: boolean;
  roofRails?: boolean;
  audioPlayer?: boolean;
  fogLights?: boolean;
  rearSpoiler?: boolean;
  woodSteering?: boolean;
  doubleAc?: boolean;
  powerBackDoor?: boolean;
}

export interface Vehicle {
  id: string;
  stockNo: string;
  sbtStockId: string; // SBT Japan Exporter Stock ID (e.g. AX2877)
  modelCode: string; // Japanese Model Code
  engineCode: string; // Engine Series Code
  name: string;
  moniker: string;
  essenceQuote: string;
  kicker: string;
  tagline: string;
  priceKes: number;
  originalPriceKes?: number; // Pre-discount showroom benchmark (KES)
  discountPercent?: number; // Promotional discount percentage (e.g. 7, 10)
  hubId?: string; // Model Hub linkage (e.g. 'mazda-cx-5', 'toyota-prado')
  priceUsd?: number; // SBT FOB Price (USD)
  freightUsd?: number; // RoRo Freight (USD)
  vanningUsd?: number; // Vanning (USD)
  inspectionUsd?: number; // QISJ / JEVIC (USD)
  insuranceUsd?: number; // Marine Insurance (USD)
  totalCifUsd?: number; // Total CIF Mombasa (USD)
  inventoryLocation?: string; // e.g. OSAKA, JAPAN
  sbtGrade?: string; // SBT Grade text e.g. TX LIMITED 60TH SPECIAL EDITION
  year: number;
  registrationMonth: string;
  manufactureYearMonth: string;
  mileageKm: number;
  steering: 'RHD' | 'LHD';
  category: 'suv' | 'hybrid' | 'van' | 'compact' | 'executive';
  bodyType: string;
  fuelType: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  power: string;
  torque: string;
  fuelEconomy: string;
  exteriorColor: string;
  colorCode: string;
  interiorColor: string;
  doors: number;
  seats: number;
  locationYard: string;
  dimensions: string; // Length x Width x Height in meters & mm
  m3: string; // SBT Cubic Meters Shipping Volume
  wheelbase: string;
  groundClearance: string;
  curbWeight: string;
  grossWeight: string;
  maxLoadingCapacity?: string;
  fuelTankCapacity: string;
  auctionGrade: string;
  auctionHall: string;
  interiorGrade: string;
  exteriorGrade?: string;
  inspectionStatus: string;
  options: SBTOptions;
  status: 'In Stock' | 'Cleared Port' | 'In Transit' | 'Sold';
  /** Set automatically by the CMS when a vehicle is marked Sold. */
  unavailableAt?: string | null;
  /** ISO timestamp from the CMS document, used to surface new arrivals. */
  createdAt?: string;
  /** True for the 10 newest vehicles still inside their 2-week arrival window. */
  isNewArrival?: boolean;
  heroVideo: string;
  heroImage: string;
  colors: VehicleColor[];
  closerLookPoints: CloserLookPoint[];
  editorialFeatures: EditorialFeature[];
  chapters: {
    id: string;
    tabLabel: string;
    eyebrow: string;
    title: string;
    narrative: string[];
    imageUrl: string;
    videoUrl?: string;
    highlights: { label: string; value: string }[];
  }[];
  gallery: {
    title: string;
    description: string;
    url: string;
  }[];
  specifications: {
    category: string;
    items: { label: string; value: string }[];
  }[];
  workshopProtocol: string[];
  equipmentChecklist?: {
    category: string;
    items: { name: string; active: boolean }[];
  }[];
  equipmentRemarks?: string;
}

/**
 * Display title for a vehicle. Some CMS/bot records store the model year inside
 * `name` while curated records keep it in `year`; never render it twice.
 */
export function vehicleDisplayName(year: number | string, name: string): string {
  const y = String(year ?? '').trim();
  const n = String(name ?? '').trim();
  if (!y || !n) return n || y;
  const hasYear = new RegExp(`(^|\\D)${y}(\\D|$)`).test(n);
  return hasYear ? n : `${y} ${n}`;
}
