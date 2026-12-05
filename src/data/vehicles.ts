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
  status: 'In Stock' | 'Cleared Port' | 'In Transit';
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

export const VEHICLES: Vehicle[] = [
  {
    id: "toyota-harrier-gr-sport-2019",
    stockNo: "ALB-HR19",
    sbtStockId: "HR2019",
    modelCode: "DBA-ASU60W",
    engineCode: "8AR-FTS / 3ZR-FAE (2.0L Petrol)",
    name: "Toyota Harrier GR Sport 2019",
    moniker: "Sporty Luxury Performance Crossover",
    essenceQuote: "🚘 TOYOTA HARRIER GR SPORT – 2019 MODEL 🚘\n✨ Sporty • Luxury • Performance ✨\n🔹 Model: 2019 GR Sport | Mileage: Very Low Mileage\n🔹 Powerful & Fuel Efficient Petrol Engine | Push Start / Smart Key\n🔹 Sporty GR Body Kit | Premium Alloy Rims 🛞\n🔹 LED Headlights & Fog Lights 💡 | Luxurious Leather Interior\n🔹 Multi-Function Steering Wheel | Reverse Camera 📷 | Cruise Control | Dual-Zone Climate Control ❄️\n🔹 Excellent Condition – Well Maintained\n💯 A premium SUV that combines luxury, comfort, and sporty performance.\n📍 Available at Alberka Enterprises Ltd – Mombasa",
    kicker: "2019 Model · GR Sport Edition · Very Low Mileage · Mombasa Stock",
    tagline: "Toyota Harrier GR Sport · 2.0L Petrol · Factory Gazoo Racing Styling & Performance",
    priceKes: 4200000,
    originalPriceKes: 4500000,
    discountPercent: 7,
    hubId: "toyota-harrier",
    priceUsd: 22500,
    freightUsd: 2200,
    vanningUsd: 0,
    inspectionUsd: 250,
    insuranceUsd: 200,
    totalCifUsd: 25150,
    inventoryLocation: "Ganjoni Showroom, Mombasa (Next to Ganjoni Primary School)",
    sbtGrade: "GR SPORT EDITION",
    year: 2019,
    registrationMonth: "07",
    manufactureYearMonth: "2019 / 07",
    mileageKm: 38000,
    steering: "RHD",
    category: "suv",
    bodyType: "SUV",
    fuelType: "PETROL",
    transmission: "Super CVT-i 7-Speed",
    drivetrain: "2WD",
    doors: 5,
    seats: 5,
    engine: "1,986 cc Petrol Dual VVT-i",
    power: "151 HP @ 6,100 RPM",
    torque: "193 Nm @ 3,800 RPM",
    fuelEconomy: "16.0 km/L",
    exteriorColor: "Sonic Titanium Metallic",
    colorCode: "1J7",
    interiorColor: "Black Leather & Suede with GR Center Stripe",
    locationYard: "Alberka Enterprises Showroom (Next to Ganjoni Primary School, Mombasa)",
    dimensions: "4.72m × 1.83m × 1.69m",
    m3: "14.6 m³",
    wheelbase: "2,660 mm",
    groundClearance: "190 mm",
    curbWeight: "1,580 kg",
    grossWeight: "1,855 kg",
    maxLoadingCapacity: "450 kg",
    fuelTankCapacity: "60 Liters",
    auctionGrade: "4.5",
    auctionHall: "USS Tokyo / SBT Japan Export Center",
    interiorGrade: "A",
    inspectionStatus: "QISJ Certified & JEVIC Odometer Inspected",
    status: "In Stock",
    options: {
    pushStart: true,
    smartKey: true,
    powerWindows: true,
    airConditioner: true,
    powerSeats: true,
    leatherSeats: true,
    sunroof: false,
    alloyWheels: true,
    abs: true,
    airbags: true,
    backCamera: true,
    camera360: false,
    radarCruise: true,
    laneAssist: true,
    ledLights: true,
    navigation: true,
    audioPlayer: true,
    fogLights: true,
    rearSpoiler: true,
    doubleAc: true,
    powerBackDoor: true
    },
    heroImage: "/vehicles/toyota-harrier-gr-sport-2019/hero-front-34.jpg?v=2",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    colors: [
        {
    name: "Sonic Titanium Metallic",
    hex: "#A8A9AD",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/hero-front-34.jpg?v=2"
        }
    ],
    gallery: [
        {
    title: "Toyota Harrier GR Sport — Front Three Quarter",
    description: "Sporty GR aerodynamic front bumper, signature dark honeycomb mesh, and triple LED optics.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/hero-front-34.jpg?v=2"
        },
        {
    title: "Toyota Harrier GR Sport — Front Stance",
    description: "Sonic Titanium finish with piano black chin spoiler and chrome accents.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/front-stance.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Aggressive GR Grille",
    description: "Direct front stance featuring Gazoo Racing honeycomb upper and lower grilles with fog lights.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/front-direct.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Dynamic Front Angle",
    description: "Low athletic stance with aerodynamic front air splitters and LED daytime running lights.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/front-angle.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Rear Stance",
    description: "Dark aerodynamic roof spoiler, diffuser bumper, and single polished chrome exhaust tip.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/rear-stance.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Rear Profile",
    description: "Sharp coupe-like roofline, rear privacy glass, and chrome beltline mouldings.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/rear-profile.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Rear Tailgate & GR Badge",
    description: "Distinctive Gazoo Racing emblem, clear rear LED combination lamps, and tailgate wiper.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/rear-direct.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Centered Rear Stance",
    description: "Rear diffuser apron with integrated reflectors and sculpted aerodynamic contours.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/rear-centered.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Cockpit Panorama",
    description: "High-resolution multimedia navigation display, leather-wrapped sports dashboard, and phone mount.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/cockpit-panorama.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Driver Cockpit",
    description: "Electric power adjustable driver seat with lumbar support, Harrier illuminated scuff plates, and sports pedals.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/driver-cockpit.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — GR Steering Wheel",
    description: "Leather-wrapped GR emblem multi-function steering wheel with audio, phone, and cruise controls.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/steering-controls.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Center Console",
    description: "Carbon-pattern shift gate, dual-zone digital climate control, and electronic parking brake.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/dashboard-center.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Rear Suede & Leather Seats",
    description: "Plush rear passenger bench with embossed geometric pattern, sport center stripe, and ISOFIX anchors.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/rear-leather-seats.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — 19-Inch Alloy Wheels",
    description: "Diamond-cut dual-tone GR Sport alloy wheels with white brake calipers bearing GR logo and Yokohama tires.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/wheel-gr-alloy.jpg"
        },
        {
    title: "Toyota Harrier GR Sport — Cavernous Cargo Bay",
    description: "Wide electric tailgate opening, low loading floor, and custom-fit rubber protective luggage tray.",
    url: "/vehicles/toyota-harrier-gr-sport-2019/open-cargo-boot.jpg"
        }
    ],
    closerLookPoints: [
        {
    id: "gr-bodykit",
    title: "Sporty GR Aerodynamic Kit",
    metric: "GR Sport",
    metricLabel: "Aero Package",
    subtitle: "Gazoo Racing Front Splitter & Diffuser",
    description: "Factory-tuned aerodynamic package with honeycomb grilles, piano-black accents, and rear sports diffuser.",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/hero-front-34.jpg?v=2"
        },
        {
    id: "gr-wheels",
    title: "19\" GR Diamond-Cut Alloys",
    metric: "19-Inch",
    metricLabel: "Alloy Rims",
    subtitle: "Dual-Tone Wheels with White GR Calipers",
    description: "Factory Gazoo Racing 19-inch lightweight alloy wheels with high-grip Yokohama rubber and branded calipers.",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/wheel-gr-alloy.jpg"
        },
        {
    id: "cabin-leather",
    title: "Luxurious Leather & Suede Interior",
    metric: "GR Suede",
    metricLabel: "Cabin Materials",
    subtitle: "Embossed Sports Seats with Silver Stripe",
    description: "High-bolstered front sport seats with genuine leather surrounds, suede inserts, and silver accent center stripe.",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/driver-cockpit.jpg"
        },
        {
    id: "cockpit-tech",
    title: "Push Start & Dual-Zone Climate",
    metric: "Push Start",
    metricLabel: "Driver Tech",
    subtitle: "Smart Key, Multi-Function Steering & Reverse Camera",
    description: "Full suite of driver convenience tech including crystal reverse camera, multi-function steering, and push-button start.",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/dashboard-center.jpg"
        }
    ],
    editorialFeatures: [
        {
    id: "performance",
    title: "Gazoo Racing Dynamics",
    badge: "PERFORMANCE",
    lead: "Precision-tuned suspension and responsive 2.0L Dual VVT-i petrol powertrain.",
    narrative: [
                "The 2019 Toyota Harrier GR Sport brings track-inspired engineering to an executive luxury crossover. Tuned by Toyota Gazoo Racing, it features reinforced underbody bracing and recalibrated shock absorbers.",
                "Delivering smooth, confident power through a 7-speed sequential Super CVT-i gearbox, it balances exhilarating road presence with everyday fuel economy."
            ],
    specs: [
                {
    label: "Engine",
    value: "2.0L Dual VVT-i Petrol"
                },
                {
    label: "Transmission",
    value: "Super CVT-i 7-Speed Sequential"
                },
                {
    label: "Suspension",
    value: "GR Sport Dedicated Tuning"
                }
            ],
    slides: [
                {
    id: "gr-stance-slide",
    title: "Athletic Road Stance",
    subtitle: "Factory Aerodynamics",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/front-stance.jpg",
    description: "Aerodynamic front chin spoiler and rear diffuser channel airflow for high-speed stability."
                },
                {
    id: "gr-rims-slide",
    title: "19\" GR Sport Alloy Wheels",
    subtitle: "White GR Calipers",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/wheel-gr-alloy.jpg",
    description: "Exclusive dual-tone machined alloy wheels wrapped in premium Yokohama performance tires."
                }
            ]
        },
        {
    id: "cockpit",
    title: "Luxurious Sports Sanctuary",
    badge: "CABIN LUXURY",
    lead: "Premium leather, suede sports bolsters, and intuitive digital controls.",
    narrative: [
                "Inside, the Harrier GR Sport surrounds the driver with carbon-finish trim, a dedicated GR steering wheel, and illuminated door sills.",
                "Featuring dual-zone automatic climate control, push-button smart key ignition, and integrated reverse camera for effortless city driving."
            ],
    specs: [
                {
    label: "Seating",
    value: "Leather & Suede Sport Seats"
                },
                {
    label: "Steering",
    value: "GR Multi-Function Wheel"
                },
                {
    label: "Climate",
    value: "Dual-Zone Climate Control"
                }
            ],
    slides: [
                {
    id: "cockpit-slide",
    title: "Command Center Cockpit",
    subtitle: "Intuitive Controls",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/cockpit-panorama.jpg",
    description: "Touchscreen navigation, digital climate panel, and leather-wrapped dashboard."
                },
                {
    id: "seats-slide",
    title: "Embossed Sports Seats",
    subtitle: "Suede & Leather Bolsters",
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/driver-cockpit.jpg",
    description: "Electric power adjustment with memory and supportive lateral bolsters."
                }
            ]
        }
    ],
    chapters: [
        {
    id: "overview",
    tabLabel: "GR Sport Overview",
    eyebrow: "2019 TOYOTA HARRIER GR SPORT",
    title: "Executive Comfort Meets Gazoo Racing DNA",
    narrative: [
                "The Toyota Harrier GR Sport stands out on Mombasa and Nairobi roads with its unmistakable aggressive styling, crystal LED lighting, and polished chrome details.",
                "Inspected and certified in Japan with very low verified mileage, pristine non-smoker interior, and complete export documentation."
            ],
    imageUrl: "/vehicles/toyota-harrier-gr-sport-2019/front-direct.jpg",
    highlights: [
                {
    label: "Model Year",
    value: "2019"
                },
                {
    label: "Condition",
    value: "Very Low Mileage · Pristine"
                },
                {
    label: "Location",
    value: "Ganjoni Showroom, Mombasa"
                }
            ]
        }
    ],
    specifications: [
        {
    category: "Powertrain & Performance",
    items: [
                {
    label: "Engine Type",
    value: "2.0L 4-Cylinder DOHC 16V Dual VVT-i"
                },
                {
    label: "Displacement",
    value: "1,986 cc"
                },
                {
    label: "Horsepower",
    value: "151 HP @ 6,100 RPM"
                },
                {
    label: "Torque",
    value: "193 Nm @ 3,800 RPM"
                },
                {
    label: "Transmission",
    value: "Super CVT-i 7-Speed Sequential Shift"
                },
                {
    label: "Drive System",
    value: "Front-Wheel Drive (2WD)"
                },
                {
    label: "Fuel Delivery",
    value: "Multi-Point EFI (Highly Economical)"
                },
                {
    label: "Fuel Tank Capacity",
    value: "60 Liters"
                }
            ]
        },
        {
    category: "Dimensions & Chassis",
    items: [
                {
    label: "Dimensions (L × W × H)",
    value: "4,720 × 1,835 × 1,690 mm"
                },
                {
    label: "Wheelbase",
    value: "2,660 mm"
                },
                {
    label: "Ground Clearance",
    value: "190 mm"
                },
                {
    label: "Curb Weight",
    value: "1,580 kg"
                },
                {
    label: "Doors / Seats",
    value: "5 Doors / 5 Seats"
                },
                {
    label: "Wheels",
    value: "19-Inch Factory GR Sport Dual-Tone Alloys"
                },
                {
    label: "Tires",
    value: "235/50R19 Yokohama Premium Radial"
                }
            ]
        }
    ],
    workshopProtocol: [
        "Comprehensive 100-point pre-delivery mechanical overhaul at Mombasa workshop",
        "Engine oil and OEM filter replacement with premium synthetic lubricant",
        "CVT transmission diagnostic scan and electronic fluid level check",
        "19-inch alloy wheel balance and high-speed road-force alignment",
        "Air conditioning compressor pressure and dual-zone climate vent sanitation",
        "Complete Japanese export verification, JEVIC certificate, and NTSA TIMS documentation"
    ],
    equipmentChecklist: [
        {
    category: "COMFORT & CONVENIENCE",
    items: [
                {
    name: "ACC (Adaptive Cruise)",
    active: true
                },
                {
    name: "Air Conditioner",
    active: true
                },
                {
    name: "Audio Player",
    active: true
                },
                {
    name: "Both Power Slide Door",
    active: false
                },
                {
    name: "Cooler",
    active: true
                },
                {
    name: "Cruise Control",
    active: true
                },
                {
    name: "Double Air Conditioner",
    active: true
                },
                {
    name: "Left Side Power Slide Door",
    active: false
                },
                {
    name: "Navigation System",
    active: true
                },
                {
    name: "Paddle Shift",
    active: false
                },
                {
    name: "Power Back Door",
    active: true
                },
                {
    name: "Power Seat",
    active: true
                },
                {
    name: "Power Steering",
    active: true
                },
                {
    name: "Power Window All",
    active: true
                },
                {
    name: "Power Window Driver",
    active: true
                },
                {
    name: "Power Window Front",
    active: true
                },
                {
    name: "Push Start",
    active: true
                },
                {
    name: "Steering Switch",
    active: true
                }
            ]
        },
        {
    category: "DRESS UP",
    items: [
                {
    name: "Aero Front",
    active: true
                },
                {
    name: "Aero Rear",
    active: true
                },
                {
    name: "Aero Side",
    active: true
                },
                {
    name: "Alloy Wheels",
    active: true
                },
                {
    name: "Grill Guard",
    active: false
                },
                {
    name: "Rear Spoiler",
    active: true
                },
                {
    name: "Wood Combination Steering",
    active: false
                }
            ]
        },
        {
    category: "EXTERIOR",
    items: [
                {
    name: "Carrier Base",
    active: false
                },
                {
    name: "Roof Box",
    active: false
                },
                {
    name: "Roof Carrier",
    active: false
                },
                {
    name: "Roof Rails",
    active: false
                },
                {
    name: "Sun Roof",
    active: false
                },
                {
    name: "Double Sun Roof",
    active: false
                },
                {
    name: "Glass Roof",
    active: false
                },
                {
    name: "Fog Light",
    active: true
                },
                {
    name: "HID Light",
    active: false
                },
                {
    name: "LED Light",
    active: true
                },
                {
    name: "High Roof",
    active: false
                },
                {
    name: "New Shape",
    active: true
                },
                {
    name: "Slide Glass",
    active: false
                }
            ]
        },
        {
    category: "SAFETY",
    items: [
                {
    name: "ABS",
    active: true
                },
                {
    name: "Air Bag",
    active: true
                },
                {
    name: "Around View Monitor",
    active: false
                },
                {
    name: "Back Camera",
    active: true
                },
                {
    name: "Front Camera",
    active: false
                },
                {
    name: "Side Camera",
    active: false
                },
                {
    name: "Corner Sensor",
    active: true
                },
                {
    name: "ESC",
    active: true
                }
            ]
        },
        {
    category: "OTHER & REMARKS",
    items: [
                {
    name: "Auto Door",
    active: false
                },
                {
    name: "Back Tire",
    active: false
                },
                {
    name: "Just Low",
    active: false
                },
                {
    name: "Half Leather Seat",
    active: true
                },
                {
    name: "Leather Seat",
    active: true
                },
                {
    name: "Same Tire",
    active: true
                },
                {
    name: "Side Lift Up Seat",
    active: false
                },
                {
    name: "Sloper",
    active: false
                }
            ]
        }
    ],
    equipmentRemarks: "5SEATS, GR SPORT EDITION, 19\" ALLOYS, PUSH START, REVERSE CAMERA"
},
  {
    id: "toyota-harrier-2020-grey",
    stockNo: "ALB-HR20",
    sbtStockId: "HR2020G",
    modelCode: "6BA-MXUA80",
    engineCode: "M20A-FKS (2.0L Dynamic Force Petrol)",
    name: "Toyota Harrier 2020 Grey",
    moniker: "80-Series Dynamic Force Luxury Crossover",
    essenceQuote: "🚘 TOYOTA HARRIER 2020 – FOR SALE! 🔥\n✨ Premium Style • Comfort • Performance ✨\n📅 Year: 2020 Model | 🎨 Colour: Grey | 🛣️ Mileage: 74,000 KM\n⛽ Engine: 2.0L Dynamic Force Petrol (M20A-FKS)\n✅ Elegant & Stylish SUV | Spacious & Comfortable Interior\n✅ Premium Exterior Design | Ideal for Family & Business Use | Excellent Road Presence\n🏢 ALBERKA ENTERPRISES LTD — Your Trusted Car Partner, 15 Years in Kenya\n📍 Mombasa, Kenya 🇰🇪 | 📞 Call/WhatsApp: 0786000040",
    kicker: "2020 Model · 80-Series New Shape · 74,000 KM · Mombasa Stock",
    tagline: "Toyota Harrier 2020 · 2.0L Dynamic Force Petrol · Slate Grey Metallic · High Spec G Package",
    priceKes: 4500000,
    originalPriceKes: 4850000,
    discountPercent: 7,
    hubId: "toyota-harrier",
    priceUsd: 23500,
    freightUsd: 2200,
    vanningUsd: 0,
    inspectionUsd: 250,
    insuranceUsd: 200,
    totalCifUsd: 26150,
    inventoryLocation: "Ganjoni Showroom, Mombasa (Next to Ganjoni Primary School)",
    sbtGrade: "G PACKAGE DYNAMIC FORCE",
    year: 2020,
    registrationMonth: "08",
    manufactureYearMonth: "2020 / 08",
    mileageKm: 74000,
    steering: "RHD",
    category: "suv",
    bodyType: "SUV",
    fuelType: "PETROL",
    transmission: "Direct Shift-CVT",
    drivetrain: "2WD",
    doors: 5,
    seats: 5,
    engine: "1,986 cc M20A-FKS Dynamic Force Petrol",
    power: "171 HP @ 6,600 RPM",
    torque: "207 Nm @ 4,800 RPM",
    fuelEconomy: "15.4 km/L",
    exteriorColor: "Slate Grey Metallic",
    colorCode: "1L1",
    interiorColor: "Ash Grey Leather & Patterned Fabric with Wood Trim",
    locationYard: "Alberka Enterprises Showroom (Next to Ganjoni Primary School, Mombasa)",
    dimensions: "4.74m × 1.85m × 1.66m",
    m3: "14.5 m³",
    wheelbase: "2,690 mm",
    groundClearance: "195 mm",
    curbWeight: "1,550 kg",
    grossWeight: "1,825 kg",
    maxLoadingCapacity: "450 kg",
    fuelTankCapacity: "55 Liters",
    auctionGrade: "4.5",
    auctionHall: "USS Tokyo / SBT Japan Export Center",
    interiorGrade: "A",
    inspectionStatus: "QISJ Certified & JEVIC Odometer Inspected",
    status: "In Stock",
    options: {
    pushStart: true,
    smartKey: true,
    powerWindows: true,
    airConditioner: true,
    powerSeats: true,
    leatherSeats: true,
    sunroof: false,
    alloyWheels: true,
    abs: true,
    airbags: true,
    backCamera: true,
    camera360: false,
    radarCruise: true,
    laneAssist: true,
    ledLights: true,
    navigation: true,
    audioPlayer: true,
    fogLights: true,
    rearSpoiler: true,
    doubleAc: true,
    powerBackDoor: true
    },
    heroImage: "/vehicles/toyota-harrier-2020-grey/front-grille-fascia.jpg",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    colors: [
        {
    name: "Slate Grey Metallic",
    hex: "#4A525A",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/front-grille-fascia.jpg"
        }
    ],
    gallery: [
        {
    title: "Toyota Harrier 2020 — Front Three Quarter",
    description: "80-Series front profile with sleek signature LED light guides, radar cruise sensor, and Slate Grey finish.",
    url: "/vehicles/toyota-harrier-2020-grey/hero-front-34.jpg?v=2"
        },
        {
    title: "Toyota Harrier 2020 — Front Grille & Fascia",
    description: "High-gloss upper grille trim, integrated front emblem radar, and lower air intake with chrome lip.",
    url: "/vehicles/toyota-harrier-2020-grey/front-grille-fascia.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Front Side Profile",
    description: "Dynamic coupe-SUV silhouette, sculpted waistline, aerodynamic wing mirrors, and two-tone alloy wheels.",
    url: "/vehicles/toyota-harrier-2020-grey/front-side-profile.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Continuous Rear LED Light Bar",
    description: "Full-width razor-sharp LED taillight strip, dual chrome exhaust outlets, and clean tailgate styling.",
    url: "/vehicles/toyota-harrier-2020-grey/rear-tailgate-led.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Dynamic Force 2.0L Engine Bay",
    description: "M20A-FKS 2.0L Dual VVT-i petrol engine with Direct Shift-CVT. Unblemished chassis bolts and factory labels.",
    url: "/vehicles/toyota-harrier-2020-grey/engine-bay-m20a.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear LED Taillight Detail",
    description: "Razor-sharp rear LED light blade and sculpted Slate Grey Metallic quarter panel.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-01.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Power Folding Wing Mirror",
    description: "Aerodynamic side mirror housing with integrated LED turn signal and 360-degree camera.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-02.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Dunlop Tire & Alloy Wheel",
    description: "Clean Dunlop tread with factory multi-spoke alloy rim.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-03.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Two-Tone Alloy Rim Close-Up",
    description: "Machined two-tone Toyota alloy wheel and ventilated disc brake assembly.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-04.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Direct Front View",
    description: "Commanding front fascia with LED headlamps and Slate Grey Metallic paintwork.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-05.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear Left Quarter Profile",
    description: "Sleek coupe-SUV rear roofline, privacy glass, and wraparound LED tail lamp.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-06.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Driver Cabin Entry",
    description: "Wide-opening driver door revealing the two-tone cockpit and bolstered seating.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-07.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Front Cabin Overview",
    description: "Spacious driver and front passenger seating with clean Harrier floor mats.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-08.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Driver Footwell & Controls",
    description: "Clean Harrier-branded floor mat, pedals, and lower dashboard switch bank.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-09.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Steering Wheel & Cluster",
    description: "Leather-wrapped multi-function steering wheel with adaptive cruise and audio controls.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-10.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Front Two-Tone Seats",
    description: "Ergonomic ash grey leatherette and ribbed fabric bucket seats in pristine condition.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-11.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Saddle Console & Infotainment",
    description: "Floating touchscreen display, dual-zone climate panel, and light woodgrain center console.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-12.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Overhead Console & Mirror",
    description: "Auto-dimming rearview mirror with overhead map lights and SOS call module.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-13.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Harrier Scuff Plate & Power Seat",
    description: "Brushed metallic Harrier door sill plate and multi-way electric seat adjusters.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-14.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Driver Door Switch Panel",
    description: "Light ash wood trim armrest with one-touch power windows and mirror folding switches.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-15.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Driver Dashboard Profile",
    description: "Soft-touch stitched dashboard bolster and ergonomic cockpit layout.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-16.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Passenger Dashboard & Trim",
    description: "Sculpted soft-touch passenger dash with metallic accent strip and glovebox.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-17.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Front Passenger Door & Seat",
    description: "Clean two-tone passenger door card and supportive bolstered front seat.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-18.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Sun Visors & Cabin Roof",
    description: "Dual illuminated vanity mirrors and spotless light grey headliner.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-19.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Leather Gear Shifter",
    description: "Saddle-mounted leather shift knob flanked by light ash woodgrain trim.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-20.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Center Console & Drive Modes",
    description: "Electronic parking brake, Auto Hold, and Drive Mode selector beside the shifter.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-21.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear Cabin Entry",
    description: "Generous rear legroom and clean seatbacks with storage pockets.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-22.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear Passenger Bench",
    description: "Three-across rear seating in immaculate two-tone ash grey upholstery.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-23.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear Door Woodgrain Trim",
    description: "Satin chrome door handle and matching light woodgrain window switch bezel.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-24.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Rear A/C Vents & Dual USB",
    description: "Dedicated rear passenger air conditioning vents and twin USB charging ports.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-25.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Panoramic Cabin View",
    description: "Full-width view of the 80-Series cockpit, center stack, and front seating.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-26.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Center Stack & Push Start",
    description: "Engine push-start button, floating infotainment screen, and climate touch panel.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-27.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Left Wing Mirror & Body Line",
    description: "Gloss black mirror stem and crisp Slate Grey Metallic shoulder crease.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-28.jpg"
        },
        {
    title: "Toyota Harrier 2020 — M20A-FKS Engine Close-Up",
    description: "Clean 2.0L Dynamic Force engine bay with intact factory markings and hoses.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-29.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Open Hood Inspection",
    description: "Straight front radiator support and unblemished engine compartment.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-30.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Showroom Front Left 3/4",
    description: "Full front-left three-quarter stance under our showroom canopy.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-31.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Showroom Front Right 3/4",
    description: "Front-right three-quarter angle highlighting LED DRLs and grille.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-32.jpg"
        },
        {
    title: "Toyota Harrier 2020 — Showroom Wide Stance",
    description: "Wide front three-quarter view ready for immediate viewing and delivery.",
    url: "/vehicles/toyota-harrier-2020-grey/harrier-2020-33.jpg"
        }
    ],
    closerLookPoints: [
        {
    id: "new-shape-80",
    title: "80-Series Aerodynamic Generation",
    subtitle: "TNGA-K Architecture",
    description: "Lower center of gravity, ultra-rigid chassis, and continuous razor-thin rear light signature make the 2020 Harrier an icon on Kenyan highways.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/rear-tailgate-led.jpg",
    metric: "80-SERIES",
    metricLabel: "New Generation Platform"
        },
        {
    id: "dynamic-force-engine",
    title: "Dynamic Force 2.0L Petrol Powertrain",
    subtitle: "M20A-FKS High Thermal Efficiency",
    description: "High-compression 40% thermal efficiency 2.0L Dynamic Force petrol engine paired with Direct Shift-CVT with physical 1st launch gear.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/engine-bay-m20a.jpg",
    metric: "171 HP",
    metricLabel: "Responsive Petrol Power"
        },
        {
    id: "verified-cluster",
    title: "JEVIC Verified 74,000 KM Odometer",
    subtitle: "Complete Tokyo Maintenance History",
    description: "Digital instrument panel verifying authentic 76,045 km Japanese export mileage with zero odometer tampering.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/harrier-2020-10.jpg",
    metric: "74K KM",
    metricLabel: "Low Certified Mileage"
        },
        {
    id: "luxury-cabin",
    title: "Ash Grey Luxury Leather & Wood Cabin",
    subtitle: "Saddle Console & Floating Display",
    description: "Crafted with soft-touch leatherette, authentic light wood trim console, and ambient quiet cabin insulation.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/harrier-2020-12.jpg",
    metric: "EXECUTIVE",
    metricLabel: "G Package Luxury Finish"
        }
    ],
    editorialFeatures: [
        {
    id: "powertrain",
    badge: "M20A-FKS DYNAMIC FORCE",
    title: "Toyota Dynamic Force 2.0L Engine",
    lead: "Responsive acceleration, outstanding thermal efficiency, and physical launch gear CVT.",
    narrative: [
                "The 2020 Toyota Harrier features the next-generation M20A-FKS Dynamic Force 2.0-liter 4-cylinder petrol engine.",
                "Equipped with high-speed combustion, D-4S direct and port injection, and electric VVT-iE, delivering 171 horsepower with exceptional 15.4 km/L fuel efficiency."
            ],
    specs: [
                {
    label: "Engine",
    value: "1,986 cc M20A-FKS Petrol"
                },
                {
    label: "Transmission",
    value: "Direct Shift-CVT with Launch Gear"
                },
                {
    label: "Fuel Economy",
    value: "15.4 KM/L"
                }
            ],
    slides: [
                {
    id: "engine-slide",
    title: "Clean Factory Engine Bay",
    subtitle: "Factory Inspection Marks Intact",
    description: "Fully inspected engine bay with zero leaks, verified fluids, and pristine chassis legs.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/engine-bay-m20a.jpg"
                }
            ]
        },
        {
    id: "interior",
    badge: "LUXURY SUITE",
    title: "Saddle-Style Executive Interior",
    lead: "Premium two-tone leather seats with floating touchscreen and acoustic glass.",
    narrative: [
                "Step into the 80-Series Harrier and you are greeted by an elevated saddle-inspired center console finished in tactile synthetic leather and wood.",
                "Standard multi-zone climate control, power driver seat, and multi-information cluster display provide effortless command."
            ],
    specs: [
                {
    label: "Seating",
    value: "5 Luxury Seats"
                },
                {
    label: "Infotainment",
    value: "Floating Touchscreen with Apple CarPlay / Android Auto"
                },
                {
    label: "Trim",
    value: "Ash Grey Leather & Synthetic Wood"
                }
            ],
    slides: [
                {
    id: "cockpit-slide",
    title: "Driver's Command Center",
    subtitle: "Floating Display & Saddle Console",
    description: "High-resolution display with digital climate controls and multi-function leather steering.",
    imageUrl: "/vehicles/toyota-harrier-2020-grey/harrier-2020-27.jpg"
                }
            ]
        }
    ],
    chapters: [
        {
    id: "overview",
    tabLabel: "Overview",
    eyebrow: "2020 Toyota Harrier G",
    title: "The Executive Standard for Mombasa & Nairobi",
    narrative: [
                "The 2020 Toyota Harrier represents the pinnacle of Japanese crossover refinement.",
                "Available directly at Alberka Enterprises showroom next to Ganjoni Primary School, Mombasa."
            ],
    imageUrl: "/vehicles/toyota-harrier-2020-grey/front-grille-fascia.jpg",
    highlights: [
                {
    label: "Year",
    value: "2020 Model"
                },
                {
    label: "Color",
    value: "Slate Grey"
                },
                {
    label: "Mileage",
    value: "74,000 KM"
                }
            ]
        }
    ],
    specifications: [
        {
    category: "Powertrain & Performance",
    items: [
                {
    label: "Engine",
    value: "1,986 cc M20A-FKS Dynamic Force 4-Cylinder Petrol"
                },
                {
    label: "Power Output",
    value: "171 HP @ 6,600 RPM"
                },
                {
    label: "Torque",
    value: "207 Nm @ 4,800 RPM"
                },
                {
    label: "Transmission",
    value: "Direct Shift-CVT with Physical 1st Gear"
                },
                {
    label: "Drive Type",
    value: "Front-Wheel Drive (2WD)"
                },
                {
    label: "Fuel Tank",
    value: "55 Liters"
                }
            ]
        },
        {
    category: "Dimensions & Utility",
    items: [
                {
    label: "Overall Dimensions",
    value: "4,740 mm × 1,855 mm × 1,660 mm"
                },
                {
    label: "Wheelbase",
    value: "2,690 mm"
                },
                {
    label: "Ground Clearance",
    value: "195 mm"
                },
                {
    label: "Seating Capacity",
    value: "5 Passengers"
                },
                {
    label: "Boot Volume",
    value: "409 Liters (Extendable to 1,000L+)"
                }
            ]
        }
    ],
    workshopProtocol: [
        "QISJ pre-shipment inspection verified in Yokohama port prior to dispatch.",
        "Comprehensive 100-point mechanical check: brake rotors, steering tie-rods, suspension bushings.",
        "Full computer diagnostic scan confirming 0 DTC fault codes across engine, transmission, and radar.",
        "Engine oil and filter renewal with OEM synthetic Toyota 0W-16 specification.",
        "Air conditioning system evacuation and antimicrobial sanitization.",
        "Professional exterior two-stage paint polish and interior leather conditioning."
    ],
    equipmentChecklist: [
        {
    category: "COMFORT & CONVENIENCE",
    items: [
                {
    name: "ACC (Adaptive Cruise)",
    active: true
                },
                {
    name: "Air Conditioner",
    active: true
                },
                {
    name: "Audio Player",
    active: true
                },
                {
    name: "Both Power Slide Door",
    active: false
                },
                {
    name: "Cooler",
    active: true
                },
                {
    name: "Cruise Control",
    active: true
                },
                {
    name: "Double Air Conditioner",
    active: true
                },
                {
    name: "Left Side Power Slide Door",
    active: false
                },
                {
    name: "Navigation System",
    active: true
                },
                {
    name: "Paddle Shift",
    active: false
                },
                {
    name: "Power Back Door",
    active: true
                },
                {
    name: "Power Seat",
    active: true
                },
                {
    name: "Power Steering",
    active: true
                },
                {
    name: "Power Window All",
    active: true
                },
                {
    name: "Power Window Driver",
    active: true
                },
                {
    name: "Power Window Front",
    active: true
                },
                {
    name: "Push Start",
    active: true
                },
                {
    name: "Steering Switch",
    active: true
                }
            ]
        },
        {
    category: "DRESS UP",
    items: [
                {
    name: "Aero Front",
    active: true
                },
                {
    name: "Aero Rear",
    active: true
                },
                {
    name: "Aero Side",
    active: true
                },
                {
    name: "Alloy Wheels",
    active: true
                },
                {
    name: "Grill Guard",
    active: false
                },
                {
    name: "Rear Spoiler",
    active: true
                },
                {
    name: "Wood Combination Steering",
    active: false
                }
            ]
        },
        {
    category: "EXTERIOR",
    items: [
                {
    name: "Carrier Base",
    active: false
                },
                {
    name: "Roof Box",
    active: false
                },
                {
    name: "Roof Carrier",
    active: false
                },
                {
    name: "Roof Rails",
    active: false
                },
                {
    name: "Sun Roof",
    active: false
                },
                {
    name: "Double Sun Roof",
    active: false
                },
                {
    name: "Glass Roof",
    active: false
                },
                {
    name: "Fog Light",
    active: true
                },
                {
    name: "HID Light",
    active: false
                },
                {
    name: "LED Light",
    active: true
                },
                {
    name: "High Roof",
    active: false
                },
                {
    name: "New Shape",
    active: true
                },
                {
    name: "Slide Glass",
    active: false
                }
            ]
        },
        {
    category: "SAFETY",
    items: [
                {
    name: "ABS",
    active: true
                },
                {
    name: "Air Bag",
    active: true
                },
                {
    name: "Around View Monitor",
    active: false
                },
                {
    name: "Back Camera",
    active: true
                },
                {
    name: "Front Camera",
    active: false
                },
                {
    name: "Side Camera",
    active: false
                },
                {
    name: "Corner Sensor",
    active: true
                },
                {
    name: "ESC",
    active: true
                }
            ]
        },
        {
    category: "OTHER & REMARKS",
    items: [
                {
    name: "Auto Door",
    active: false
                },
                {
    name: "Back Tire",
    active: false
                },
                {
    name: "Just Low",
    active: false
                },
                {
    name: "Half Leather Seat",
    active: true
                },
                {
    name: "Leather Seat",
    active: true
                },
                {
    name: "Same Tire",
    active: true
                },
                {
    name: "Side Lift Up Seat",
    active: false
                },
                {
    name: "Sloper",
    active: false
                }
            ]
        }
    ],
    equipmentRemarks: "5SEATS, DYNAMIC FORCE 2.0L, PUSH START, REVERSE CAMERA, POWER BACK DOOR, RADAR CRUISE"
},
  {
    id: "subaru-xv-2019-black",
    stockNo: "ALB-XV19",
    sbtStockId: "XV2019",
    modelCode: "DBA-GT7",
    engineCode: "FB20 (2.0L Boxer Petrol)",
    name: "Subaru XV 2019 AWD",
    moniker: "Symmetrical AWD Adventure Crossover",
    essenceQuote: "SUBARU XV – 2019 MODEL 🚘\n✨ Sporty • AWD Confidence • Adventure-Ready ✨\n🔹 Model: 2019 Subaru XV | Mileage: 102,000 km | Engine Capacity: 1990cc Petrol Engine\n🔹 Color: Sleek Black | Condition: Super Clean, Mechanically Sound – Ready for the Road\n📍 Available at Alberka Enterprises Ltd – Mombasa\n📞 Contact us today for viewing, pricing, and booking.",
    kicker: "2019 Model · 2.0L Boxer Engine · Symmetrical AWD · Mombasa Stock",
    tagline: "Subaru XV 2019 · 2.0L Boxer Engine · Symmetrical All-Wheel Drive · EyeSight Safety Suite · Sleek Black",
    priceKes: 2700000,
    originalPriceKes: 2950000,
    discountPercent: 8,
    hubId: "subaru-xv",
    priceUsd: 15000,
    freightUsd: 2000,
    vanningUsd: 0,
    inspectionUsd: 250,
    insuranceUsd: 180,
    totalCifUsd: 17430,
    inventoryLocation: "Ganjoni Showroom, Mombasa (Next to Ganjoni Primary School)",
    sbtGrade: "2.0i-L EYESIGHT AWD",
    year: 2019,
    registrationMonth: "07",
    manufactureYearMonth: "2019 / 07",
    mileageKm: 102000,
    steering: "RHD",
    category: "suv",
    bodyType: "SUV",
    fuelType: "PETROL",
    transmission: "Lineartronic CVT 7-Speed",
    drivetrain: "AWD",
    doors: 5,
    seats: 5,
    engine: "1,995 cc FB20 Horizontally Opposed 4-Cylinder Boxer",
    power: "154 HP @ 6,000 RPM",
    torque: "196 Nm @ 4,000 RPM",
    fuelEconomy: "16.0 km/L",
    exteriorColor: "Crystal Black Silica",
    colorCode: "D4S",
    interiorColor: "Charcoal Black with Signature Orange Contrast Stitching",
    locationYard: "Alberka Enterprises Showroom (Next to Ganjoni Primary School, Mombasa)",
    dimensions: "4.46m × 1.80m × 1.61m",
    m3: "13.0 m³",
    wheelbase: "2,665 mm",
    groundClearance: "220 mm",
    curbWeight: "1,440 kg",
    grossWeight: "1,940 kg",
    maxLoadingCapacity: "500 kg",
    fuelTankCapacity: "63 Liters",
    auctionGrade: "4.5",
    auctionHall: "USS Tokyo / SBT Japan Export Center",
    interiorGrade: "A",
    inspectionStatus: "QISJ Certified & JEVIC Odometer Inspected",
    status: "In Stock",
    options: {
    pushStart: true,
    smartKey: true,
    powerWindows: true,
    airConditioner: true,
    powerSeats: false,
    leatherSeats: false,
    sunroof: false,
    alloyWheels: true,
    abs: true,
    airbags: true,
    backCamera: true,
    camera360: false,
    radarCruise: true,
    laneAssist: true,
    ledLights: true,
    navigation: true,
    audioPlayer: true,
    fogLights: true,
    rearSpoiler: true,
    doubleAc: false,
    powerBackDoor: false
    },
    heroImage: "https://res.cloudinary.com/ak8nf7d7/image/upload/w_1200,c_limit,q_auto:good,f_jpg/v1796290240/social-posts/subaru-xv-2019-black-622395ada0.jpg",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    colors: [
        {
    name: "Crystal Black Silica",
    hex: "#111215",
    imageUrl: "https://res.cloudinary.com/ak8nf7d7/image/upload/w_1200,c_limit,q_auto:good,f_jpg/v1796290240/social-posts/subaru-xv-2019-black-622395ada0.jpg"
        }
    ],
    gallery: [
        {
    title: "Subaru XV 2019 — Front Three Quarter",
    description: "Hawk-eye LED headlights, rugged lower cladding, and Crystal Black Silica finish under Mombasa sunshine.",
    url: "/vehicles/subaru-xv-2019-black/hero-front-34.jpg?v=2"
        },
        {
    title: "Subaru XV 2019 — Front Direct Grille Stance",
    description: "Hexagonal front grille with chrome winglet and silver accented lower fog light bezels.",
    url: "/vehicles/subaru-xv-2019-black/front-direct-grille.jpg"
        },
        {
    title: "Subaru XV 2019 — Dynamic Side Profile",
    description: "220mm ground clearance, two-tone machine-finished 17-inch alloy wheels, and side door garnishes.",
    url: "/vehicles/subaru-xv-2019-black/front-side-profile.jpg"
        },
        {
    title: "Subaru XV 2019 — Rear Direct AWD View",
    description: "Symmetrical AWD badge, high roof spoiler, and silver underbody diffuser skid garnish.",
    url: "/vehicles/subaru-xv-2019-black/rear-direct-awd.jpg"
        },
        {
    title: "Subaru XV 2019 — Rear Three Quarter",
    description: "C-shaped LED combination taillights and tinted UV-cut rear privacy glass.",
    url: "/vehicles/subaru-xv-2019-black/rear-three-quarter.jpg"
        },
        {
    title: "Subaru XV 2019 — Driver Cockpit & Orange Stitching",
    description: "Perforated leather steering wheel with audio and EyeSight radar cruise controls with orange stitching.",
    url: "/vehicles/subaru-xv-2019-black/cockpit-steering-orange-stitch.jpg"
        },
        {
    title: "Subaru XV 2019 — Digital Odometer Cluster",
    description: "Dual analogue gauges with center LCD screen displaying verified 102,225 km Japanese export mileage.",
    url: "/vehicles/subaru-xv-2019-black/digital-odometer-cluster.jpg"
        },
        {
    title: "Subaru XV 2019 — Full Dashboard Panorama",
    description: "Dual display layout with top multi-function info screen, central touchscreen, and digital climate dials.",
    url: "/vehicles/subaru-xv-2019-black/cabin-dashboard-panorama.jpg"
        },
        {
    title: "Subaru XV 2019 — Front Sport Bucket Seats",
    description: "High-bolster fabric and sport leatherette seats featuring distinctive orange stitching accents.",
    url: "/vehicles/subaru-xv-2019-black/front-sport-seats.jpg"
        },
        {
    title: "Subaru XV 2019 — Rear Passenger Bench",
    description: "Three-passenger rear seat with center armrest, dual cup holders, and fold-flat 60:40 capability.",
    url: "/vehicles/subaru-xv-2019-black/rear-passenger-bench.jpg"
        },
        {
    title: "Subaru XV 2019 — FB20 2.0L Boxer Engine",
    description: "Horizontally opposed 2.0L direct-injection petrol engine with symmetrical layout and low center of gravity.",
    url: "/vehicles/subaru-xv-2019-black/boxer-engine-bay.jpg"
        },
        {
    title: "Subaru XV 2019 — Cavernous Cargo Boot",
    description: "Wide rectangular boot with retractable luggage cover, tie-down anchors, and flat loading surface.",
    url: "/vehicles/subaru-xv-2019-black/open-cargo-boot.jpg"
        }
    ],
    closerLookPoints: [
        {
    id: "boxer-awd",
    title: "Symmetrical All-Wheel Drive",
    subtitle: "Unshakable All-Weather Traction",
    description: "Full-time AWD sends power to all four wheels simultaneously for superior stability on wet highways or loose safari trails.",
    imageUrl: "/vehicles/subaru-xv-2019-black/rear-direct-awd.jpg",
    metric: "AWD",
    metricLabel: "Symmetrical All-Wheel Drive"
        },
        {
    id: "fb20-boxer",
    title: "FB20 Horizontally Opposed Boxer Engine",
    subtitle: "Low Vibration & Center of Gravity",
    description: "Pistons move horizontally in opposition, canceling out vibrations naturally without requiring balance shafts.",
    imageUrl: "/vehicles/subaru-xv-2019-black/boxer-engine-bay.jpg",
    metric: "154 HP",
    metricLabel: "2.0L Boxer Petrol"
        },
        {
    id: "verified-cluster",
    title: "Verified 102,000 KM Odometer",
    subtitle: "Authentic Japanese JEVIC Certificate",
    description: "Multi-information cluster verified at 102,225 km with complete Japanese maintenance history.",
    imageUrl: "/vehicles/subaru-xv-2019-black/digital-odometer-cluster.jpg",
    metric: "102K KM",
    metricLabel: "Verified Odometer"
        },
        {
    id: "ground-clearance",
    title: "220mm High Ground Clearance",
    subtitle: "Ready for Kenyan Roads",
    description: "Class-leading 220mm clearance easily tackles rough terrain, potholes, and elevated speed bumps.",
    imageUrl: "/vehicles/subaru-xv-2019-black/front-side-profile.jpg",
    metric: "220 MM",
    metricLabel: "Ground Clearance"
        }
    ],
    editorialFeatures: [
        {
    id: "awd-capability",
    badge: "SYMMETRICAL AWD",
    title: "Subaru All-Wheel Drive & X-Mode",
    lead: "Command steep inclines, loose gravel, and torrential coastal rain with confidence.",
    narrative: [
                "Subaru's Symmetrical AWD lays the entire powertrain in a straight, balanced symmetrical line along the vehicle's center.",
                "With one press of the X-Mode button, engine throttle, transmission shift timing, and AWD torque split optimize to pull through any road challenge."
            ],
    specs: [
                {
    label: "Drive Layout",
    value: "Symmetrical AWD with X-Mode"
                },
                {
    label: "Ground Clearance",
    value: "220 mm"
                },
                {
    label: "Engine",
    value: "2.0L FB20 Boxer Petrol"
                }
            ],
    slides: [
                {
    id: "awd-slide",
    title: "All-Terrain Stance",
    subtitle: "Symmetrical AWD Badge",
    description: "High ground clearance and skid plate garnishes engineered for road confidence.",
    imageUrl: "/vehicles/subaru-xv-2019-black/rear-direct-awd.jpg"
                }
            ]
        }
    ],
    chapters: [
        {
    id: "overview",
    tabLabel: "Overview",
    eyebrow: "2019 SUBARU XV 2.0i-L",
    title: "The Ultimate Multi-Terrain Companion",
    narrative: [
                "The Subaru XV combines agile urban hatchback dimensions with genuine crossover SUV all-wheel-drive capability.",
                "Available directly at Alberka Enterprises showroom next to Ganjoni Primary School, Mombasa."
            ],
    imageUrl: "https://res.cloudinary.com/ak8nf7d7/image/upload/w_1200,c_limit,q_auto:good,f_jpg/v1796290240/social-posts/subaru-xv-2019-black-622395ada0.jpg",
    highlights: [
                {
    label: "Year",
    value: "2019 Model"
                },
                {
    label: "Engine",
    value: "1990cc Boxer Petrol"
                },
                {
    label: "Color",
    value: "Sleek Black"
                }
            ]
        }
    ],
    specifications: [
        {
    category: "Engine & Drivetrain",
    items: [
                {
    label: "Engine",
    value: "1,995 cc FB20 Boxer 4-Cylinder Petrol DOHC 16V"
                },
                {
    label: "Power Output",
    value: "154 HP @ 6,000 RPM"
                },
                {
    label: "Torque",
    value: "196 Nm @ 4,000 RPM"
                },
                {
    label: "Transmission",
    value: "Lineartronic CVT with 7-Speed Manual Mode"
                },
                {
    label: "Drive System",
    value: "Symmetrical Full-Time All-Wheel Drive (AWD)"
                },
                {
    label: "Fuel Capacity",
    value: "63 Liters"
                }
            ]
        },
        {
    category: "Dimensions & Chassis",
    items: [
                {
    label: "Dimensions",
    value: "4,465 mm × 1,800 mm × 1,615 mm"
                },
                {
    label: "Wheelbase",
    value: "2,665 mm"
                },
                {
    label: "Ground Clearance",
    value: "220 mm"
                },
                {
    label: "Seating",
    value: "5 Passengers"
                },
                {
    label: "Boot Volume",
    value: "385 Liters (Extendable to 1,310L)"
                }
            ]
        }
    ],
    workshopProtocol: [
        "QISJ pre-shipment inspection certified in Japan prior to vessel boarding.",
        "Comprehensive 100-point mechanical check: boxer engine valve covers, Lineartronic CVT fluid, AWD differential seals.",
        "Electronic diagnosis verifying 0 DTC fault codes on Subaru Select Monitor.",
        "Engine oil and OEM filter renewal with synthetic 0W-20 boxer engine lubricant.",
        "Four-wheel laser alignment and brake pad inspection.",
        "Professional exterior polish and interior steam detailing."
    ],
    equipmentChecklist: [
        {
    category: "COMFORT & CONVENIENCE",
    items: [
                {
    name: "ACC (Adaptive Cruise)",
    active: true
                },
                {
    name: "Air Conditioner",
    active: true
                },
                {
    name: "Audio Player",
    active: true
                },
                {
    name: "Both Power Slide Door",
    active: false
                },
                {
    name: "Cooler",
    active: true
                },
                {
    name: "Cruise Control",
    active: true
                },
                {
    name: "Double Air Conditioner",
    active: false
                },
                {
    name: "Left Side Power Slide Door",
    active: false
                },
                {
    name: "Navigation System",
    active: true
                },
                {
    name: "Paddle Shift",
    active: true
                },
                {
    name: "Power Back Door",
    active: false
                },
                {
    name: "Power Seat",
    active: false
                },
                {
    name: "Power Steering",
    active: true
                },
                {
    name: "Power Window All",
    active: true
                },
                {
    name: "Power Window Driver",
    active: true
                },
                {
    name: "Power Window Front",
    active: true
                },
                {
    name: "Push Start",
    active: true
                },
                {
    name: "Steering Switch",
    active: true
                }
            ]
        },
        {
    category: "DRESS UP",
    items: [
                {
    name: "Aero Front",
    active: true
                },
                {
    name: "Aero Rear",
    active: true
                },
                {
    name: "Aero Side",
    active: true
                },
                {
    name: "Alloy Wheels",
    active: true
                },
                {
    name: "Grill Guard",
    active: false
                },
                {
    name: "Rear Spoiler",
    active: true
                },
                {
    name: "Wood Combination Steering",
    active: false
                }
            ]
        },
        {
    category: "EXTERIOR",
    items: [
                {
    name: "Carrier Base",
    active: false
                },
                {
    name: "Roof Box",
    active: false
                },
                {
    name: "Roof Carrier",
    active: false
                },
                {
    name: "Roof Rails",
    active: false
                },
                {
    name: "Sun Roof",
    active: false
                },
                {
    name: "Double Sun Roof",
    active: false
                },
                {
    name: "Glass Roof",
    active: false
                },
                {
    name: "Fog Light",
    active: true
                },
                {
    name: "HID Light",
    active: false
                },
                {
    name: "LED Light",
    active: true
                },
                {
    name: "High Roof",
    active: false
                },
                {
    name: "New Shape",
    active: true
                },
                {
    name: "Slide Glass",
    active: false
                }
            ]
        },
        {
    category: "SAFETY",
    items: [
                {
    name: "ABS",
    active: true
                },
                {
    name: "Air Bag",
    active: true
                },
                {
    name: "Around View Monitor",
    active: false
                },
                {
    name: "Back Camera",
    active: true
                },
                {
    name: "Front Camera",
    active: false
                },
                {
    name: "Side Camera",
    active: false
                },
                {
    name: "Corner Sensor",
    active: true
                },
                {
    name: "ESC",
    active: true
                }
            ]
        },
        {
    category: "OTHER & REMARKS",
    items: [
                {
    name: "Auto Door",
    active: false
                },
                {
    name: "Back Tire",
    active: false
                },
                {
    name: "Just Low",
    active: false
                },
                {
    name: "Half Leather Seat",
    active: true
                },
                {
    name: "Leather Seat",
    active: false
                },
                {
    name: "Same Tire",
    active: true
                },
                {
    name: "Side Lift Up Seat",
    active: false
                },
                {
    name: "Sloper",
    active: false
                }
            ]
        }
    ],
    equipmentRemarks: "5SEATS, SYMMETRICAL AWD, FB20 BOXER, EYESIGHT ADAS, PUSH START, REVERSE CAMERA"
},
  {
    id: "volvo-xc40-r-design-2019",
    stockNo: "ALB-XC40",
    sbtStockId: "XC4019",
    modelCode: "DBA-XB420XC",
    engineCode: "B4204T47 (2.0L Turbo Petrol)",
    name: "Volvo XC40 R-Design 2019",
    moniker: "Scandinavian Luxury Compact Performance SUV",
    essenceQuote: "🔥 VOLVO XC40 R-DESIGN – 2019 Petrol 🔥\n✨ Sporty • Luxury • Compact SUV ✨\n📍 Mileage: 40,000 KM Only\n✅ 2000cc Turbo Petrol Engine | R-DESIGN Sport Package\n✅ Premium Black Leather Interior | LED “Thor Hammer” Headlights\n✅ Digital Meter Display | Large Touchscreen Infotainment | Reverse Camera & Parking Sensors\n✅ Push Start / Smart Key Entry | Electric Seats with Memory | Auto Tailgate with Foot Sensor\n✅ Dual Zone Climate Control | Cruise Control | Multifunction Steering Wheel | Sport Alloy Wheels\n💎 Stunning Scandinavian Design | Perfect Executive & Family SUV | Imported Direct from Japan",
    kicker: "2019 Model · R-Design T4 AWD · 40,000 KM · Mombasa Stock",
    tagline: "Volvo XC40 R-Design 2019 · 2.0L Turbo Petrol · T4 AWD · Harman Kardon · Onyx Black",
    priceKes: 4200000,
    originalPriceKes: 4500000,
    discountPercent: 7,
    hubId: "volvo-xc40",
    priceUsd: 22000,
    freightUsd: 2200,
    vanningUsd: 0,
    inspectionUsd: 250,
    insuranceUsd: 200,
    totalCifUsd: 24650,
    inventoryLocation: "Ganjoni Showroom, Mombasa (Next to Ganjoni Primary School)",
    sbtGrade: "R-DESIGN SPORT PACKAGE",
    year: 2019,
    registrationMonth: "09",
    manufactureYearMonth: "2019 / 09",
    mileageKm: 40000,
    steering: "RHD",
    category: "suv",
    bodyType: "SUV",
    fuelType: "PETROL",
    transmission: "8-Speed Geartronic Automatic",
    drivetrain: "AWD",
    doors: 5,
    seats: 5,
    engine: "1,968 cc 4-Cylinder Turbo Petrol B4204T",
    power: "190 HP @ 4,700 RPM",
    torque: "300 Nm @ 1,400 - 4,000 RPM",
    fuelEconomy: "13.6 km/L",
    exteriorColor: "Onyx Black Metallic",
    colorCode: "717",
    interiorColor: "Charcoal Black Leather & Nubuck Textile",
    locationYard: "Alberka Enterprises Showroom (Next to Ganjoni Primary School, Mombasa)",
    dimensions: "4.43m × 1.86m × 1.65m",
    m3: "13.6 m³",
    wheelbase: "2,702 mm",
    groundClearance: "211 mm",
    curbWeight: "1,675 kg",
    grossWeight: "2,220 kg",
    maxLoadingCapacity: "545 kg",
    fuelTankCapacity: "54 Liters",
    auctionGrade: "4.5",
    auctionHall: "USS Tokyo / SBT Japan Export Center",
    interiorGrade: "A",
    inspectionStatus: "QISJ Certified & JEVIC Odometer Inspected",
    status: "In Stock",
    options: {
    pushStart: true,
    smartKey: true,
    powerWindows: true,
    airConditioner: true,
    powerSeats: true,
    leatherSeats: true,
    sunroof: false,
    alloyWheels: true,
    abs: true,
    airbags: true,
    backCamera: true,
    camera360: true,
    radarCruise: true,
    laneAssist: true,
    ledLights: true,
    navigation: true,
    audioPlayer: true,
    fogLights: true,
    rearSpoiler: true,
    doubleAc: true,
    powerBackDoor: true
    },
    heroImage: "/vehicles/volvo-xc40-r-design-2019/hero-front-34.jpg?v=2",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    colors: [
        {
    name: "Onyx Black Metallic",
    hex: "#0D0E11",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/hero-front-34.jpg?v=2"
        }
    ],
    gallery: [
        {
    title: "Volvo XC40 R-Design — Front Three Quarter",
    description: "Signature Thor's Hammer LED headlights, high-gloss black R-Design mesh grille, and diamond-cut alloys.",
    url: "/vehicles/volvo-xc40-r-design-2019/hero-front-34.jpg?v=2"
        },
        {
    title: "Volvo XC40 R-Design — Aggressive Front Stance",
    description: "Sculpted clamshell hood, contrasting gloss black roof accents, and integrated radar sensor emblem.",
    url: "/vehicles/volvo-xc40-r-design-2019/front-angle-stance.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Driver Cockpit & 360 Display",
    description: "9-inch portrait Sensus touchscreen with 360-degree overhead parking camera and digital instrument display.",
    url: "/vehicles/volvo-xc40-r-design-2019/driver-cockpit-360.jpg"
        },
        {
    title: "Volvo XC40 R-Design — High-Definition Portrait Touchscreen",
    description: "Intuitive portrait center display with Bluetooth connectivity, climate sliders, and satellite navigation.",
    url: "/vehicles/volvo-xc40-r-design-2019/portrait-touchscreen.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Center Console & Shifter",
    description: "Minimalist Scandinavian console with electronic parking brake, drive mode selector, and cup holders.",
    url: "/vehicles/volvo-xc40-r-design-2019/center-console-cockpit.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Harman / Kardon Sound System",
    description: "Audiophile-grade Harman Kardon premium audio with bespoke metallic perforated door speaker grilles.",
    url: "/vehicles/volvo-xc40-r-design-2019/harman-kardon-speaker.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Front Sport Bucket Seats",
    description: "Contoured R-Design sport seats in black perforated leather and nubuck with electric memory controls.",
    url: "/vehicles/volvo-xc40-r-design-2019/front-rdesign-seats.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Rear Passenger Cabin",
    description: "Spacious Scandinavian rear bench with ISOFIX child seat tethers, rear air vents, and contrast stitching.",
    url: "/vehicles/volvo-xc40-r-design-2019/rear-leather-seats.jpg"
        },
        {
    title: "Volvo XC40 R-Design — T4 AWD & Itami Kobe Emblems",
    description: "Official factory Volvo T4 AWD and R-Design badges confirming Japanese dealer delivery history.",
    url: "/vehicles/volvo-xc40-r-design-2019/t4-awd-rdesign-badge.jpg"
        },
        {
    title: "Volvo XC40 R-Design — IntelliSafe Radar & Papago Dashcam",
    description: "Windshield-mounted IntelliSafe radar and dual optical dash camera for full safety recording.",
    url: "/vehicles/volvo-xc40-r-design-2019/intellisafe-dashcam.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Cavernous Cargo Boot",
    description: "Deep square luggage compartment with flat loading floor, load-securing hooks, and parcel shelf.",
    url: "/vehicles/volvo-xc40-r-design-2019/open-cargo-boot.jpg"
        },
        {
    title: "Volvo XC40 R-Design — Rear Tailgate & Vertical LED Lamps",
    description: "Iconic vertical Scandinavian LED taillights, integrated roof spoiler, and chrome dual exhaust finishers.",
    url: "/vehicles/volvo-xc40-r-design-2019/rear-tailgate-full.jpg"
        }
    ],
    closerLookPoints: [
        {
    id: "thor-hammer-led",
    title: "Thor's Hammer Active LED Optics",
    subtitle: "Signature Scandinavian Lighting",
    description: "High-intensity LED headlights with auto high-beam switching and distinct T-shaped daytime running light guides.",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/front-angle-stance.jpg",
    metric: "LED DRL",
    metricLabel: "Thor's Hammer Optics"
        },
        {
    id: "harman-kardon",
    title: "Harman Kardon Premium Sound",
    subtitle: "Concert Hall Acoustic Tuning",
    description: "Multichannel high-fidelity audio system with Air Woofer Technology delivering crystal-clear soundscapes.",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/harman-kardon-speaker.jpg",
    metric: "PREMIUM",
    metricLabel: "Harman Kardon Audio"
        },
        {
    id: "verified-mileage",
    title: "Ultra-Low 40,000 KM Mileage",
    subtitle: "JEVIC Japanese Odometer Certified",
    description: "Rare low-mileage European compact SUV verified directly from Japanese export documentation.",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/cockpit-steering-view.jpg",
    metric: "40K KM",
    metricLabel: "Verified Japanese Odometer"
        },
        {
    id: "t4-awd-powertrain",
    title: "T4 AWD 2.0L Turbo Engine",
    subtitle: "190 HP with 8-Speed Geartronic",
    description: "Surefooted Haldex All-Wheel Drive paired with 300 Nm of low-end torque for cross-country exploration.",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/t4-awd-rdesign-badge.jpg",
    metric: "190 HP",
    metricLabel: "Turbocharged AWD Power"
        }
    ],
    editorialFeatures: [
        {
    id: "scandinavian-safety",
    badge: "INTELLISAFE RADAR",
    title: "World-Class Volvo Safety Architecture",
    lead: "Autonomous emergency braking, blind spot information, and lane keeping assist.",
    narrative: [
                "The Volvo XC40 is constructed with high-strength boron steel forming a rigid safety cage around passengers.",
                "Equipped with IntelliSafe radar suite, pedestrian detection, and 360-degree overhead parking camera."
            ],
    specs: [
                {
    label: "Safety Suite",
    value: "Volvo IntelliSafe with Pilot Assist"
                },
                {
    label: "Camera",
    value: "360-Degree Overhead Parking Monitor"
                },
                {
    label: "Chassis",
    value: "Boron Steel Safety Cage"
                }
            ],
    slides: [
                {
    id: "dashcam-slide",
    title: "IntelliSafe Optical Radar Sensor",
    subtitle: "Front Radar & Dashcam",
    description: "Active collision mitigation sensors mounted in the windshield header.",
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/intellisafe-dashcam.jpg"
                }
            ]
        }
    ],
    chapters: [
        {
    id: "overview",
    tabLabel: "Overview",
    eyebrow: "2019 VOLVO XC40 R-DESIGN",
    title: "The Premium Scandinavian Benchmark",
    narrative: [
                "The Volvo XC40 R-Design combines sporty aesthetics with Scandinavian functionality.",
                "Available directly at Alberka Enterprises showroom next to Ganjoni Primary School, Mombasa."
            ],
    imageUrl: "/vehicles/volvo-xc40-r-design-2019/hero-front-34.jpg?v=2",
    highlights: [
                {
    label: "Year",
    value: "2019 Model"
                },
                {
    label: "Mileage",
    value: "40,000 KM Only"
                },
                {
    label: "Drivetrain",
    value: "T4 All-Wheel Drive"
                }
            ]
        }
    ],
    specifications: [
        {
    category: "Engine & Powertrain",
    items: [
                {
    label: "Engine",
    value: "1,968 cc B4204T 4-Cylinder Turbocharged Petrol"
                },
                {
    label: "Power Output",
    value: "190 HP @ 4,700 RPM"
                },
                {
    label: "Torque",
    value: "300 Nm @ 1,400 - 4,000 RPM"
                },
                {
    label: "Transmission",
    value: "8-Speed Geartronic Automatic"
                },
                {
    label: "Drive Type",
    value: "All-Wheel Drive (AWD)"
                },
                {
    label: "Fuel Tank",
    value: "54 Liters"
                }
            ]
        },
        {
    category: "Dimensions & Utility",
    items: [
                {
    label: "Dimensions",
    value: "4,425 mm × 1,863 mm × 1,652 mm"
                },
                {
    label: "Wheelbase",
    value: "2,702 mm"
                },
                {
    label: "Ground Clearance",
    value: "211 mm"
                },
                {
    label: "Boot Capacity",
    value: "460 Liters (Extendable to 1,336L)"
                },
                {
    label: "Towing Capacity",
    value: "2,100 kg"
                }
            ]
        }
    ],
    workshopProtocol: [
        "QISJ pre-shipment vehicle condition inspection verified at Yokohama port prior to dispatch.",
        "Comprehensive 100-point mechanical evaluation covering turbocharger boost lines and AWD haldex clutch.",
        "Electronic diagnostic scan with VIDA diagnostic software confirming zero fault codes.",
        "Fresh synthetic engine oil and OEM filter replacement according to Volvo Castrol Edge Professional standard.",
        "Four-wheel laser alignment and high-speed tire balancing.",
        "Full interior leather deep cleanse and anti-bacterial cabin sanitization."
    ],
    equipmentChecklist: [
        {
    category: "COMFORT & CONVENIENCE",
    items: [
                {
    name: "ACC (Adaptive Cruise)",
    active: true
                },
                {
    name: "Air Conditioner",
    active: true
                },
                {
    name: "Audio Player",
    active: true
                },
                {
    name: "Both Power Slide Door",
    active: false
                },
                {
    name: "Cooler",
    active: true
                },
                {
    name: "Cruise Control",
    active: true
                },
                {
    name: "Double Air Conditioner",
    active: true
                },
                {
    name: "Left Side Power Slide Door",
    active: false
                },
                {
    name: "Navigation System",
    active: true
                },
                {
    name: "Paddle Shift",
    active: false
                },
                {
    name: "Power Back Door",
    active: true
                },
                {
    name: "Power Seat",
    active: true
                },
                {
    name: "Power Steering",
    active: true
                },
                {
    name: "Power Window All",
    active: true
                },
                {
    name: "Power Window Driver",
    active: true
                },
                {
    name: "Power Window Front",
    active: true
                },
                {
    name: "Push Start",
    active: true
                },
                {
    name: "Steering Switch",
    active: true
                }
            ]
        },
        {
    category: "DRESS UP",
    items: [
                {
    name: "Aero Front",
    active: true
                },
                {
    name: "Aero Rear",
    active: true
                },
                {
    name: "Aero Side",
    active: true
                },
                {
    name: "Alloy Wheels",
    active: true
                },
                {
    name: "Grill Guard",
    active: false
                },
                {
    name: "Rear Spoiler",
    active: true
                },
                {
    name: "Wood Combination Steering",
    active: false
                }
            ]
        },
        {
    category: "EXTERIOR",
    items: [
                {
    name: "Carrier Base",
    active: false
                },
                {
    name: "Roof Box",
    active: false
                },
                {
    name: "Roof Carrier",
    active: false
                },
                {
    name: "Roof Rails",
    active: true
                },
                {
    name: "Sun Roof",
    active: false
                },
                {
    name: "Double Sun Roof",
    active: false
                },
                {
    name: "Glass Roof",
    active: false
                },
                {
    name: "Fog Light",
    active: true
                },
                {
    name: "HID Light",
    active: false
                },
                {
    name: "LED Light",
    active: true
                },
                {
    name: "High Roof",
    active: false
                },
                {
    name: "New Shape",
    active: true
                },
                {
    name: "Slide Glass",
    active: false
                }
            ]
        },
        {
    category: "SAFETY",
    items: [
                {
    name: "ABS",
    active: true
                },
                {
    name: "Air Bag",
    active: true
                },
                {
    name: "Around View Monitor",
    active: true
                },
                {
    name: "Back Camera",
    active: true
                },
                {
    name: "Front Camera",
    active: true
                },
                {
    name: "Side Camera",
    active: true
                },
                {
    name: "Corner Sensor",
    active: true
                },
                {
    name: "ESC",
    active: true
                }
            ]
        },
        {
    category: "OTHER & REMARKS",
    items: [
                {
    name: "Auto Door",
    active: false
                },
                {
    name: "Back Tire",
    active: false
                },
                {
    name: "Just Low",
    active: false
                },
                {
    name: "Half Leather Seat",
    active: true
                },
                {
    name: "Leather Seat",
    active: true
                },
                {
    name: "Same Tire",
    active: true
                },
                {
    name: "Side Lift Up Seat",
    active: false
                },
                {
    name: "Sloper",
    active: false
                }
            ]
        }
    ],
    equipmentRemarks: "5SEATS, R-DESIGN T4 AWD, HARMAN KARDON, 360 CAMERA, POWER TAILGATE, 40K KM ONLY"
},
{
    id: "toyota-probox-2019",
    stockNo: "ALB-PB19",
    sbtStockId: "PB2019S",
    modelCode: "DBE-NCP160V",
    engineCode: "1NZ-FE / 1NR-FE Petrol",
    name: "2019 Toyota Probox",
    moniker: "THE UNBREAKABLE WORKHORSE",
    essenceQuote: "Built for relentless daily utility with legendary Toyota reliability and low running costs.",
    kicker: "2019 Direct Import • Mombasa Showroom",
    tagline: "120,041 km verified mileage, spacious flat-floor cargo bay, and fuel-sipping automatic powertrain.",
    priceKes: 1750000,
    year: 2019,
    registrationMonth: "01",
    manufactureYearMonth: "2019 / 01",
    mileageKm: 120041,
    steering: "RHD",
    category: "van",
    bodyType: "Station Wagon / Commercial Van",
    fuelType: "Petrol",
    transmission: "Automatic (CVT)",
    drivetrain: "2WD (FF)",
    engine: "1.5L Inline-4 DOHC Petrol",
    power: "109 HP",
    torque: "138 Nm",
    fuelEconomy: "18.2 KM/L",
    exteriorColor: "Silver Metallic",
    colorCode: "1E7",
    interiorColor: "Charcoal Grey",
    doors: 5,
    seats: 5,
    locationYard: "Mombasa Showroom (Next to Ganjoni Primary School)",
    dimensions: "4,245 × 1,690 × 1,525 mm",
    m3: "10.94 m³",
    wheelbase: "2,550 mm",
    groundClearance: "140 mm",
    curbWeight: "1,090 kg",
    grossWeight: "1,490 kg",
    maxLoadingCapacity: "400 kg",
    fuelTankCapacity: "50 L",
    auctionGrade: "4",
    interiorGrade: "B",
    auctionHall: "Documentation pending verification",
    inspectionStatus: "Available for physical inspection at Mombasa Showroom",
    options: {
        pushStart: false,
        smartKey: false,
        powerWindows: true,
        airConditioner: true,
        powerSeats: false,
        leatherSeats: false,
        sunroof: false,
        alloyWheels: false,
        abs: true,
        airbags: true,
        backCamera: false,
        camera360: false,
        radarCruise: false,
        laneAssist: true,
        ledLights: false,
        navigation: false,
        audioPlayer: true
    },
    status: "In Stock",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    heroImage: "/vehicles/toyota-probox-2019/probox-02.jpg",
    colors: [
        {
            name: "Silver Metallic",
            hex: "#C0C5CE",
            imageUrl: "/vehicles/toyota-probox-2019/probox-02.jpg"
        }
    ],
    gallery: [
        {
            title: "Toyota Probox — Front Right Three Quarter",
            description: "Silver Metallic XP160 Probox parked at our Mombasa showroom.",
            url: "/vehicles/toyota-probox-2019/probox-02.jpg"
        },
        {
            title: "Toyota Probox — Front Left Three Quarter",
            description: "Clean front bumper, headlamps, and straight side panels.",
            url: "/vehicles/toyota-probox-2019/probox-01.jpg"
        },
        {
            title: "Toyota Probox — Direct Front View",
            description: "Upright hood, clear headlights, and rugged front grille.",
            url: "/vehicles/toyota-probox-2019/probox-04.jpg"
        },
        {
            title: "Toyota Probox — Rear Direct View",
            description: "Wide-opening tailgate with tinted rear glass and clean bumper.",
            url: "/vehicles/toyota-probox-2019/probox-03.jpg"
        },
        {
            title: "Toyota Probox — Rear Right Three Quarter",
            description: "Clean right-side body line and vertical rear tail lamps.",
            url: "/vehicles/toyota-probox-2019/probox-05.jpg"
        },
        {
            title: "Toyota Probox — Rear Left Three Quarter",
            description: "Clean left-side profile and rear quarter panel.",
            url: "/vehicles/toyota-probox-2019/probox-06.jpg"
        },
        {
            title: "Toyota Probox — Open Rear Cargo Bay",
            description: "Cavernous flat-floor luggage compartment with folding rear bench.",
            url: "/vehicles/toyota-probox-2019/probox-07.jpg"
        },
        {
            title: "Toyota Probox — Rear Passenger Bench",
            description: "Clean charcoal fabric rear seating with three-point seatbelts.",
            url: "/vehicles/toyota-probox-2019/probox-08.jpg"
        },
        {
            title: "Toyota Probox — Driver Cockpit",
            description: "Ergonomic dashboard, automatic shifter, and 120,041 km odometer.",
            url: "/vehicles/toyota-probox-2019/probox-09.jpg"
        },
        {
            title: "Toyota Probox — Engine Bay",
            description: "Clean Toyota DOHC petrol engine bay under open hood.",
            url: "/vehicles/toyota-probox-2019/probox-10.jpg"
        }
    ],
    closerLookPoints: [
        {
            id: "probox-exterior",
            title: "Showroom-Ready Silver Metallic Body",
            subtitle: "XP160 Generation",
            description: "Straight panels, durable unpainted corner bumpers, and compact turning radius built for Kenyan roads.",
            imageUrl: "/vehicles/toyota-probox-2019/probox-01.jpg",
            metric: "120K KM",
            metricLabel: "120,041 KM Mileage"
        },
        {
            id: "probox-cargo",
            title: "Flat-Floor Commercial & Family Cargo Bay",
            subtitle: "400 KG Max Payload",
            description: "Low loading lip and fold-flat rear bench swallow bulky cargo, tools, or luggage effortlessly.",
            imageUrl: "/vehicles/toyota-probox-2019/probox-07.jpg",
            metric: "400 KG",
            metricLabel: "Cargo Capacity"
        },
        {
            id: "probox-cockpit",
            title: "Practical Driver Workspace",
            subtitle: "CVT Automatic & A/C",
            description: "Clean, hard-wearing cabin with cold air conditioning, automatic transmission, and clear sightlines.",
            imageUrl: "/vehicles/toyota-probox-2019/probox-09.jpg",
            metric: "18.2 KM/L",
            metricLabel: "Fuel Economy"
        },
        {
            id: "probox-engine",
            title: "Proven Toyota DOHC Petrol Engine",
            subtitle: "Easy Maintenance Nationwide",
            description: "Clean, dry engine bay with widely available parts and legendary long-distance durability.",
            imageUrl: "/vehicles/toyota-probox-2019/probox-10.jpg",
            metric: "KES 1.75M",
            metricLabel: "Showroom Price"
        }
    ],
    editorialFeatures: [
        {
            id: "powertrain",
            badge: "PROVEN UTILITY",
            title: "Built to Earn Every Kilometer",
            lead: "Low fuel consumption, bulletproof mechanicals, and effortless automatic driving.",
            narrative: [
                "The XP160 Toyota Probox pairs a responsive DOHC petrol engine with a smooth CVT automatic transmission.",
                "With 120,041 km on the clock, it is inspected and ready for immediate delivery from our Mombasa showroom."
            ],
            specs: [
                { label: "Mileage", value: "120,041 KM" },
                { label: "Transmission", value: "Automatic (CVT)" },
                { label: "Price", value: "KES 1,750,000" }
            ],
            slides: [
                {
                    id: "probox-engine-slide",
                    title: "Clean Engine Compartment",
                    subtitle: "Ready for Inspection",
                    description: "Clean radiator support and tidy engine bay ready for your mechanic's inspection.",
                    imageUrl: "/vehicles/toyota-probox-2019/probox-10.jpg"
                }
            ]
        },
        {
            id: "interior",
            badge: "CARGO & CABIN",
            title: "Maximum Space, Zero Wasted Inches",
            lead: "Wide rear hatch and durable 5-seat cabin.",
            narrative: [
                "Whether hauling supplies or commuting across town, the flat-floor cargo area and upright seating make every trip practical.",
                "All 10 showroom photos show the exact vehicle on our yard in Mombasa."
            ],
            specs: [
                { label: "Seating", value: "5 Seats" },
                { label: "Exterior Color", value: "Silver Metallic" },
                { label: "Location", value: "Mombasa Showroom" }
            ],
            slides: [
                {
                    id: "probox-cargo-slide",
                    title: "Wide-Open Rear Cargo Bay",
                    subtitle: "Low Loading Sill",
                    description: "Clean cargo floor and tall tailgate opening for effortless loading.",
                    imageUrl: "/vehicles/toyota-probox-2019/probox-07.jpg"
                }
            ]
        }
    ],
    chapters: [
        {
            id: "overview",
            tabLabel: "Overview",
            eyebrow: "2019 Toyota Probox",
            title: "Kenya's Most Trusted Utility Wagon",
            narrative: [
                "Finished in Silver Metallic with 120,041 km, priced at KES 1,750,000.",
                "Available for immediate viewing at Alberka Enterprises showroom next to Ganjoni Primary School, Mombasa."
            ],
            imageUrl: "/vehicles/toyota-probox-2019/probox-02.jpg",
            highlights: [
                { label: "Price", value: "KES 1.75M" },
                { label: "Mileage", value: "120,041 KM" },
                { label: "Color", value: "Silver Metallic" }
            ]
        }
    ],
    specifications: [
        {
            category: "Key Details",
            items: [
                { label: "Model", value: "Toyota Probox (XP160)" },
                { label: "Mileage", value: "120,041 KM" },
                { label: "Price", value: "KES 1,750,000" },
                { label: "Transmission", value: "Automatic (CVT)" },
                { label: "Fuel", value: "Petrol" },
                { label: "Color", value: "Silver Metallic" }
            ]
        }
    ],
    workshopProtocol: [
        "Physical yard inspection completed at Alberka Enterprises Mombasa",
        "Engine bay, fluids, and transmission checked",
        "Ready for viewing next to Ganjoni Primary School"
    ]
},
{
    id: "toyota-vitz-2019",
    stockNo: "ALB-VT19",
    sbtStockId: "VT2019W",
    modelCode: "DBA-NSP130",
    engineCode: "1NR-FKE (1.3L VVT-iE Petrol)",
    name: "2019 Toyota Vitz",
    moniker: "THE AGILE CITY HATCH",
    essenceQuote: "Effortless urban agility with 1NR-FKE VVT-iE fuel economy and facelift styling.",
    kicker: "2019 Direct Import • Mombasa Showroom",
    tagline: "99,250 km mileage, Pearl White finish, two-tone alloy wheels, and reverse camera.",
    priceKes: 1650000,
    year: 2019,
    registrationMonth: "01",
    manufactureYearMonth: "2019 / 01",
    mileageKm: 99250,
    steering: "RHD",
    category: "compact",
    bodyType: "5-Door Hatchback",
    fuelType: "Petrol",
    transmission: "Automatic (CVT)",
    drivetrain: "2WD (FF)",
    engine: "1.3L 1NR-FKE VVT-iE 4-Cylinder Petrol",
    power: "99 HP",
    torque: "121 Nm",
    fuelEconomy: "25.0 KM/L",
    exteriorColor: "Pearl White",
    colorCode: "070",
    interiorColor: "Charcoal Black",
    doors: 5,
    seats: 5,
    locationYard: "Mombasa Showroom (Next to Ganjoni Primary School)",
    dimensions: "3,945 × 1,695 × 1,500 mm",
    m3: "10.03 m³",
    wheelbase: "2,510 mm",
    groundClearance: "145 mm",
    curbWeight: "1,020 kg",
    grossWeight: "1,295 kg",
    fuelTankCapacity: "42 L",
    auctionGrade: "4",
    interiorGrade: "B",
    auctionHall: "Documentation pending verification",
    inspectionStatus: "Available for physical inspection at Mombasa Showroom",
    options: {
        pushStart: false,
        smartKey: false,
        powerWindows: true,
        airConditioner: true,
        powerSeats: false,
        leatherSeats: false,
        sunroof: false,
        alloyWheels: true,
        abs: true,
        airbags: true,
        backCamera: true,
        camera360: false,
        radarCruise: false,
        laneAssist: true,
        ledLights: false,
        navigation: true,
        audioPlayer: true,
        fogLights: true
    },
    status: "In Stock",
    heroVideo: "https://assets.mixkit.co/videos/preview/mixkit-car-driving-through-city-streets-at-night-42417-large.mp4",
    heroImage: "/vehicles/toyota-vitz-2019/vitz-01-front-right-34.jpg",
    colors: [
        {
            name: "Pearl White",
            hex: "#F8F9FA",
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-01-front-right-34.jpg"
        }
    ],
    gallery: [
        {
            title: "Toyota Vitz — Front Right Three Quarter",
            description: "Pearl White facelift Toyota Vitz parked at Alberka Enterprises Mombasa.",
            url: "/vehicles/toyota-vitz-2019/vitz-01-front-right-34.jpg"
        },
        {
            title: "Toyota Vitz — Front Left Three Quarter",
            description: "Sharp lower grille, front fog lamps, and machined two-tone alloy wheels.",
            url: "/vehicles/toyota-vitz-2019/vitz-02-front-left-34.jpg"
        },
        {
            title: "Toyota Vitz — Direct Front View",
            description: "Clean Pearl White hood, clear headlamps, and bold facelift bumper.",
            url: "/vehicles/toyota-vitz-2019/vitz-03-front-direct.jpg"
        },
        {
            title: "Toyota Vitz — Rear Left Three Quarter",
            description: "Sculpted rear LED-style tail lamps, Vitz badging, and privacy glass.",
            url: "/vehicles/toyota-vitz-2019/vitz-04-rear-left-34.jpg"
        },
        {
            title: "Toyota Vitz — Rear Right Three Quarter",
            description: "Clean right-side profile, rain visors, and two-tone alloy rims.",
            url: "/vehicles/toyota-vitz-2019/vitz-05-rear-right-34.jpg"
        },
        {
            title: "Toyota Vitz — Rear Direct View",
            description: "Wide rear hatch with factory reverse camera and rear wiper.",
            url: "/vehicles/toyota-vitz-2019/vitz-06-rear-direct.jpg"
        },
        {
            title: "Toyota Vitz — Two-Tone Alloy Wheel",
            description: "Machined Toyota two-tone alloy wheel with Bridgestone tires.",
            url: "/vehicles/toyota-vitz-2019/vitz-07-alloy-wheel.jpg"
        },
        {
            title: "Toyota Vitz — Driver Cockpit & Dashboard",
            description: "Touchscreen infotainment, dashcam, climate dials, and clean steering wheel.",
            url: "/vehicles/toyota-vitz-2019/vitz-08-cockpit-dash.jpg"
        },
        {
            title: "Toyota Vitz — Front Cockpit & Seating",
            description: "Supportive charcoal patterned seats and spotless dashboard.",
            url: "/vehicles/toyota-vitz-2019/vitz-09-front-seats.jpg"
        },
        {
            title: "Toyota Vitz — Rear Passenger Bench",
            description: "Clean charcoal fabric rear seats with generous legroom.",
            url: "/vehicles/toyota-vitz-2019/vitz-10-rear-seats.jpg"
        },
        {
            title: "Toyota Vitz — Open Rear Cargo Boot",
            description: "Deep hatchback luggage bay with split-folding rear seats.",
            url: "/vehicles/toyota-vitz-2019/vitz-11-open-boot.jpg"
        },
        {
            title: "Toyota Vitz — 1NR-FKE VVT-iE Engine Bay",
            description: "Clean 1.3L VVT-iE engine bay with Panasonic battery and intact factory decals.",
            url: "/vehicles/toyota-vitz-2019/vitz-12-engine-bay.jpg"
        }
    ],
    closerLookPoints: [
        {
            id: "vitz-facelift",
            title: "Pearl White Facelift Styling",
            subtitle: "Fog Lights & Two-Tone Alloys",
            description: "Modern aggressive front grille, chrome accent trim, front fog lamps, and machined two-tone alloy wheels.",
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-01-front-right-34.jpg",
            metric: "99K KM",
            metricLabel: "99,250 KM Mileage"
        },
        {
            id: "vitz-engine",
            title: "1NR-FKE VVT-iE 1.3L Powertrain",
            subtitle: "25.0 KM/L Efficiency",
            description: "Ultra-clean VVT-iE engine bay delivering smooth CVT acceleration and exceptional daily fuel savings.",
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-12-engine-bay.jpg",
            metric: "25.0 KM/L",
            metricLabel: "Fuel Economy"
        },
        {
            id: "vitz-cockpit",
            title: "Touchscreen & Reverse Camera",
            subtitle: "Ready for City Parking",
            description: "Factory touchscreen head unit, reverse camera, dashcam, and clean charcoal fabric interior.",
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-08-cockpit-dash.jpg",
            metric: "KES 1.65M",
            metricLabel: "Showroom Price"
        },
        {
            id: "vitz-boot",
            title: "Practical 5-Door Hatchback Boot",
            subtitle: "60:40 Folding Rear Bench",
            description: "Deep rear luggage compartment with fold-flat rear seats for shopping, travel, or daily errands.",
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-11-open-boot.jpg",
            metric: "5-DOOR",
            metricLabel: "Versatile Hatch"
        }
    ],
    editorialFeatures: [
        {
            id: "powertrain",
            badge: "1NR-FKE VVT-iE",
            title: "Built for Kenyan City & Highway Commutes",
            lead: "Smooth CVT automatic, crisp throttle response, and class-leading fuel economy.",
            narrative: [
                "The 1.3L 1NR-FKE VVT-iE engine pairs high thermal efficiency with effortless CVT gearing.",
                "With 99,250 km on the odometer, this Pearl White Vitz is inspected and ready at our Mombasa showroom."
            ],
            specs: [
                { label: "Engine", value: "1.3L 1NR-FKE VVT-iE Petrol" },
                { label: "Mileage", value: "99,250 KM" },
                { label: "Price", value: "KES 1,650,000" }
            ],
            slides: [
                {
                    id: "vitz-engine-slide",
                    title: "Clean 1NR-FKE Engine Bay",
                    subtitle: "Factory Labels Intact",
                    description: "Clean radiator support, VVT-iE cover, and Panasonic battery ready for inspection.",
                    imageUrl: "/vehicles/toyota-vitz-2019/vitz-12-engine-bay.jpg"
                }
            ]
        },
        {
            id: "interior",
            badge: "CLEAN CABIN",
            title: "Touchscreen, Dashcam & Charcoal Trim",
            lead: "Spotless 5-seat interior with reverse camera and cold A/C.",
            narrative: [
                "Equipped with a touchscreen display, reverse camera, dashcam, and clean charcoal fabric seats.",
                "All 12 photos show the exact car parked at our Mombasa showroom."
            ],
            specs: [
                { label: "Seating", value: "5 Seats" },
                { label: "Color", value: "Pearl White" },
                { label: "Location", value: "Mombasa Showroom" }
            ],
            slides: [
                {
                    id: "vitz-cockpit-slide",
                    title: "Driver Cockpit & Infotainment",
                    subtitle: "Clean & Functional",
                    description: "Touchscreen head unit, intuitive climate dials, and clean steering wheel.",
                    imageUrl: "/vehicles/toyota-vitz-2019/vitz-08-cockpit-dash.jpg"
                }
            ]
        }
    ],
    chapters: [
        {
            id: "overview",
            tabLabel: "Overview",
            eyebrow: "2019 Toyota Vitz",
            title: "Pearl White Efficiency Meets Everyday Style",
            narrative: [
                "Finished in Pearl White with 99,250 km, priced at KES 1,650,000.",
                "Available for immediate viewing at Alberka Enterprises showroom next to Ganjoni Primary School, Mombasa."
            ],
            imageUrl: "/vehicles/toyota-vitz-2019/vitz-01-front-right-34.jpg",
            highlights: [
                { label: "Price", value: "KES 1.65M" },
                { label: "Mileage", value: "99,250 KM" },
                { label: "Color", value: "Pearl White" }
            ]
        }
    ],
    specifications: [
        {
            category: "Key Details",
            items: [
                { label: "Model", value: "Toyota Vitz (NSP130)" },
                { label: "Mileage", value: "99,250 KM" },
                { label: "Price", value: "KES 1,650,000" },
                { label: "Engine", value: "1.3L 1NR-FKE VVT-iE Petrol" },
                { label: "Transmission", value: "Automatic (CVT)" },
                { label: "Color", value: "Pearl White" }
            ]
        }
    ],
    workshopProtocol: [
        "Physical yard inspection completed at Alberka Enterprises Mombasa",
        "Engine bay, fluids, and transmission checked",
        "Ready for viewing next to Ganjoni Primary School"
    ]
}
];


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
