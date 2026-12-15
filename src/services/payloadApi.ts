import { Vehicle } from '../data/vehicles';
import { suppliedValue } from '../lib/utils';
import { getNewArrivals, hasUnavailableGraceExpired, isUnavailableGraceActive } from '../lib/vehicleAvailability';

const PAYLOAD_API_URL = import.meta.env.VITE_PAYLOAD_API_URL || '/api';

const CMS_VEHICLES_QUERY = '/vehicles?limit=200&depth=1';

/**
 * The CMS is the single source of truth. Every visible vehicle comes from a
 * Payload document with `publishToSite` enabled; there is no local catalogue.
 */
function mapPayloadVehicle(doc: any): Vehicle {
  return {
    id: doc.slug || String(doc.id),
    stockNo: doc.stockNo || '',
    sbtStockId: doc.sbtStockId || doc.stockNo || '',
    modelCode: doc.modelCode || 'N/A',
    engineCode: doc.engineCode || 'N/A',
    name: doc.name || '',
    moniker: doc.moniker || doc.name || '',
    essenceQuote: doc.essenceQuote || '',
    kicker: doc.kicker || 'Verified Import',
    tagline: doc.tagline || '',
    priceKes: doc.priceKes,
    originalPriceKes: doc.originalPriceKes,
    discountPercent: doc.discountPercent,
    hubId: doc.hubId,
    priceUsd: doc.priceUsd,
    freightUsd: doc.freightUsd,
    vanningUsd: doc.vanningUsd,
    inspectionUsd: doc.inspectionUsd,
    insuranceUsd: doc.insuranceUsd,
    totalCifUsd: doc.totalCifUsd,
    inventoryLocation: doc.inventoryLocation || '',
    sbtGrade: doc.sbtGrade || '',
    year: doc.year,
    registrationMonth: doc.registrationMonth || '01',
    manufactureYearMonth: doc.manufactureYearMonth || `${doc.year} / 01`,
    mileageKm: doc.mileageKm,
    steering: doc.steering || 'RHD',
    category: doc.category || 'suv',
    bodyType: doc.bodyType || 'SUV',
    fuelType: doc.fuelType || 'Petrol',
    transmission: doc.transmission || 'Automatic',
    drivetrain: doc.drivetrain || '2WD',
    engine: doc.engine || 'Factory Standard',
    power: doc.power || 'Factory Standard',
    torque: doc.torque || 'Factory Standard',
    fuelEconomy: doc.fuelEconomy || 'Factory Verified',
    exteriorColor: doc.exteriorColor || 'Pearl White',
    colorCode: doc.colorCode || '070',
    interiorColor: doc.interiorColor || 'Standard Interior',
    doors: doc.doors || 5,
    seats: doc.seats || 5,
    locationYard: doc.locationYard || 'Mombasa Showroom',
    dimensions: doc.dimensions || 'Standard',
    m3: doc.m3 || '',
    wheelbase: doc.wheelbase || '2,690 mm',
    groundClearance: doc.groundClearance || '195 mm',
    curbWeight: doc.curbWeight || '1,650 kg',
    grossWeight: doc.grossWeight || '1,950 kg',
    maxLoadingCapacity: doc.maxLoadingCapacity || '',
    fuelTankCapacity: doc.fuelTankCapacity || '55 L',
    auctionGrade: suppliedValue(doc.auctionGrade) ?? '',
    interiorGrade: suppliedValue(doc.interiorGrade) ?? '',
    exteriorGrade: suppliedValue(doc.exteriorGrade) ?? '',
    auctionHall: doc.auctionHall || '',
    inspectionStatus: suppliedValue(doc.inspectionStatus) ?? '',
    options: {
      pushStart: Boolean(doc.optPushStart),
      smartKey: Boolean(doc.optSmartKey),
      powerWindows: Boolean(doc.optPowerWindows),
      airConditioner: Boolean(doc.optAirConditioner),
      powerSeats: Boolean(doc.optPowerSeats),
      leatherSeats: Boolean(doc.optLeatherSeats),
      sunroof: Boolean(doc.optSunroof),
      alloyWheels: Boolean(doc.optAlloyWheels),
      abs: Boolean(doc.optAbs),
      airbags: Boolean(doc.optAirbags),
      backCamera: Boolean(doc.optBackCamera),
      camera360: Boolean(doc.optCamera360),
      radarCruise: Boolean(doc.optRadarCruise),
      laneAssist: Boolean(doc.optLaneAssist),
      ledLights: Boolean(doc.optLedLights),
      navigation: Boolean(doc.optNavigation),
      roofRails: Boolean(doc.optRoofRails),
      audioPlayer: Boolean(doc.optAudioPlayer),
      fogLights: Boolean(doc.optFogLights),
      rearSpoiler: Boolean(doc.optRearSpoiler),
      woodSteering: Boolean(doc.optWoodSteering),
      doubleAc: Boolean(doc.optDoubleAc),
      powerBackDoor: Boolean(doc.optPowerBackDoor),
    },
    status: doc.status || 'Cleared Port',
    unavailableAt: doc.unavailableAt || null,
    createdAt: doc.createdAt,
    heroVideo: doc.heroVideo || '',
    heroImage: doc.heroImage || '/car_hero.png',
    colors: doc.colors || [],
    closerLookPoints: doc.closerLookPoints || [],
    editorialFeatures: doc.editorialFeatures || [],
    chapters: doc.chapters || [],
    gallery: doc.gallery || [],
    specifications: doc.specifications || [],
    workshopProtocol: doc.workshopProtocol || [],
    equipmentChecklist: doc.equipmentChecklist || [],
    equipmentRemarks: doc.equipmentRemarks || '',
  };
}

export async function fetchVehiclesFromPayload(): Promise<Vehicle[] | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const res = await fetch(`${PAYLOAD_API_URL}${CMS_VEHICLES_QUERY}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timeoutId);

    if (!res.ok) return null;

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) return null;

    const data = await res.json();
    if (!data || !Array.isArray(data.docs)) return null;

    const now = Date.now();
    const vehicles: Vehicle[] = data.docs
      .filter((doc: any) => {
        if (!doc?.name || !doc?.year || !doc?.priceKes) return false;

        const availability = {
          status: doc.status,
          unavailableAt: doc.unavailableAt ?? null,
        } as Vehicle;

        // Sold listings remain visible, flagged Unavailable, for 7 days even
        // when the CMS publish flag has already been turned off.
        if (isUnavailableGraceActive(availability, now)) return true;
        if (hasUnavailableGraceExpired(availability, now)) return false;

        return doc.publishToSite === true;
      })
      .map(mapPayloadVehicle);

    // Cap the New Arrival sticker at the 10 newest vehicles still inside their
    // 2-week window, computed centrally so every card view agrees.
    const newArrivalIds = new Set(getNewArrivals(vehicles, 10, now).map((v) => v.id));
    vehicles.forEach((vehicle) => {
      vehicle.isNewArrival = newArrivalIds.has(vehicle.id);
    });

    console.info(`Payload CMS is the source of truth: ${vehicles.length} published vehicle(s).`);
    return vehicles;
  } catch (error) {
    console.info('Payload CMS unreachable; there is no local catalogue fallback.');
    return null;
  }
}
