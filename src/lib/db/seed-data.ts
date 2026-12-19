import type { CurrencyCode } from "@/lib/currency";
import type { ListingType, UserRole } from "@/lib/db/types";

export interface SeedUser {
  id: string;
  email: string;
  username: string;
  fullName: string;
  institutionName: string;
  role: UserRole;
  avatarUrl: string | null;
  phone: string;
  city: string;
  country: string;
  preferredCurrency: CurrencyCode;
  verified: boolean;
}

export const SEED_USERS: SeedUser[] = [
  {
    id: "usr-buyer-greensprings-001",
    email: "buyer@school.edu",
    username: "greensprings_stem",
    fullName: "Adeola Ogunleye",
    institutionName: "Greensprings STEM Academy",
    role: "buyer",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    phone: "+234 803 111 2200",
    city: "Lagos",
    country: "Nigeria",
    preferredCurrency: "NGN",
    verified: true,
  },
  {
    id: "usr-vendor-edutechlabs-001",
    email: "vendor@edutechlabs.com",
    username: "EDUTECHLABS_NG",
    fullName: "Chinedu Okafor",
    institutionName: "EduTech Science & Robotics Labs",
    role: "vendor",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    phone: "+234 809 444 5511",
    city: "Lagos",
    country: "Nigeria",
    preferredCurrency: "NGN",
    verified: true,
  },
  {
    id: "usr-vendor-stemhubuk-002",
    email: "labs@stemhubglobal.co.uk",
    username: "STEMHUB_GLOBAL",
    fullName: "Dr. Claire Bennett",
    institutionName: "STEMHub Equipment Supply UK",
    role: "vendor",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    phone: "+44 20 7946 0821",
    city: "London",
    country: "United Kingdom",
    preferredCurrency: "GBP",
    verified: true,
  },
  {
    id: "usr-admin-btsw-001",
    email: "admin@btsw.com",
    username: "btsw_admin",
    fullName: "BTSW Operations Team",
    institutionName: "BTSW Marketplace HQ",
    role: "admin",
    avatarUrl: null,
    phone: "+234 800 287 9522",
    city: "Lagos",
    country: "Nigeria",
    preferredCurrency: "NGN",
    verified: true,
  },
];

export const SEED_CATEGORIES = [
  {
    id: "cat-robotics",
    slug: "robotics-coding",
    name: "Robotics & Coding",
    imageUrl: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&q=80",
    description:
      "Programmable classroom robots, Arduino kits, Micro:bit bundles, and STEM coding sets.",
    sortOrder: 1,
  },
  {
    id: "cat-microscopes",
    slug: "microscopes-optics",
    name: "Microscopes & Optics",
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80",
    description:
      "Binocular compound microscopes, digital lab cameras, optical benches, and prepared slide sets.",
    sortOrder: 2,
  },
  {
    id: "cat-chemistry",
    slug: "chemistry-lab-kits",
    name: "Chemistry Lab Kits",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    description:
      "Titration apparatus, borosilicate glassware sets, molecular models, and pH meters.",
    sortOrder: 3,
  },
  {
    id: "cat-physics",
    slug: "physics-apparatus",
    name: "Physics Apparatus",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    description:
      "Electricity & magnetism boards, mechanics pulleys, wave generators, and lab oscilloscopes.",
    sortOrder: 4,
  },
  {
    id: "cat-3d-printers",
    slug: "3d-printers-makerspace",
    name: "3D Printers & Makerspace",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80",
    description:
      "Classroom-safe FDM 3D printers, PLA filament packs, and prototyping toolboxes.",
    sortOrder: 5,
  },
  {
    id: "cat-biology",
    slug: "biology-anatomy",
    name: "Biology & Anatomy",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
    description:
      "3D anatomical torso models, plant cell models, and classroom biology study kits.",
    sortOrder: 6,
  },
  {
    id: "cat-electronics",
    slug: "electronics-engineering",
    name: "Electronics & Engineering",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    description:
      "Breadboard circuit labs, digital multimeters, Raspberry Pi kits, and IoT sensor packs.",
    sortOrder: 7,
  },
  {
    id: "cat-renewable",
    slug: "renewable-energy",
    name: "Renewable Energy Kits",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    description:
      "Solar classroom kits, wind turbine demonstrators, and clean-energy science fair bundles.",
    sortOrder: 8,
  },
];

export interface SeedListing {
  id: string;
  slug: string;
  vendorId: string;
  title: string;
  description: string;
  listingType: ListingType;
  categoryId: string;
  subCategoryName: string;
  priceMinor: number;
  baseCurrency: CurrencyCode;
  quantityAvailable: number;
  brand: string;
  gradeLevel: string;
  condition: string;
  locationCity: string;
  locationCountry: string;
  locationAddress: string;
  images: string[];
  specs: Record<string, string>;
  isFeatured: number;
  createdAt?: string;
}

export const SEED_LISTINGS: SeedListing[] = [
  {
    id: "lst-001",
    slug: "olympus-binocular-compound-microscope-set-lst001",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Binocular Compound Microscope Lab Set (40x–2000x)",
    description:
      "Classroom-tested binocular compound microscope with LED illumination, mechanical stage, and 50 prepared biology slides. Ideal for WAEC, IGCSE, and A-Level practical sessions.",
    listingType: "rent",
    categoryId: "cat-microscopes",
    subCategoryName: "Compound Microscopes",
    priceMinor: 1200000,
    baseCurrency: "NGN",
    quantityAvailable: 12,
    brand: "AmScope ProLab",
    gradeLevel: "Secondary / High School",
    condition: "Lab Tested",
    locationCity: "Lagos",
    locationCountry: "Nigeria",
    locationAddress: "Lekki Phase 1, Lagos, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1000&q=80",
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1000&q=80",
    ],
    specs: {
      Category: "Microscopes & Optics",
      "Sub Category": "Compound Microscopes",
      Magnification: "40x – 2000x",
      "Grade Level": "Secondary & University",
      "Kit Contents": "Microscope, 50 Prepared Slides, Carry Case",
    },
    isFeatured: 1,
  },
  {
    id: "lst-002",
    slug: "lego-spike-prime-robotics-classroom-pack-lst002",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Classroom Robotics & Coding Starter Pack (6-Student Set)",
    description:
      "Complete programmable robotics pack with ultrasonic sensors, servo motors, hub controllers, and Scratch/Python curriculum cards for STEM clubs and competitions.",
    listingType: "rent",
    categoryId: "cat-robotics",
    subCategoryName: "Programmable Robots",
    priceMinor: 2500000,
    baseCurrency: "NGN",
    quantityAvailable: 8,
    brand: "EduBotics",
    gradeLevel: "Primary & Secondary",
    condition: "Like New",
    locationCity: "Abuja",
    locationCountry: "Nigeria",
    locationAddress: "Wuse II, Abuja, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=1000&q=80",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&q=80",
    ],
    specs: {
      Category: "Robotics & Coding",
      "Sub Category": "Programmable Robots",
      "Coding Languages": "Scratch & Python",
      "Students Per Kit": "Up to 6 Students",
      "Power Supply": "Rechargeable USB-C Battery",
    },
    isFeatured: 1,
  },
  {
    id: "lst-003",
    slug: "borosilicate-titration-chemistry-lab-bundle-lst003",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "Complete Titration & Analytical Chemistry Glassware Kit",
    description:
      "Heat-resistant borosilicate burettes, conical flasks, pipettes, retort stands, digital pH meter, and safety goggles packed in a shock-proof laboratory crate.",
    listingType: "buy",
    categoryId: "cat-chemistry",
    subCategoryName: "Titration & Glassware",
    priceMinor: 18500,
    baseCurrency: "GBP",
    quantityAvailable: 20,
    brand: "PyroLab UK",
    gradeLevel: "Secondary / IGCSE",
    condition: "New",
    locationCity: "London",
    locationCountry: "United Kingdom",
    locationAddress: "Stratford Science Park, London, UK",
    images: [
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1000&q=80",
      "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=1000&q=80",
    ],
    specs: {
      Category: "Chemistry Lab Kits",
      "Sub Category": "Titration & Glassware",
      Material: "3.3 Borosilicate Glass",
      "Pieces Included": "42 Lab Pieces + 4 Goggles",
      "Safety Standard": "ISO Classroom Certified",
    },
    isFeatured: 1,
  },
  {
    id: "lst-004",
    slug: "arduino-uno-electronics-sensor-lab-kit-lst004",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Arduino & IoT Electronics Engineering Kit (37 Sensors)",
    description:
      "Hands-on electronics bench kit featuring microcontroller board, solderless breadboard, OLED display, ultrasonic & temperature sensors, and 25 guided project lessons.",
    listingType: "buy",
    categoryId: "cat-electronics",
    subCategoryName: "Microcontroller & Circuits",
    priceMinor: 6800000,
    baseCurrency: "NGN",
    quantityAvailable: 35,
    brand: "SparkEdu",
    gradeLevel: "Secondary & Makerspace",
    condition: "New",
    locationCity: "Lagos",
    locationCountry: "Nigeria",
    locationAddress: "Yaba Tech Corridor, Lagos, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80",
      "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=1000&q=80",
    ],
    specs: {
      Category: "Electronics & Engineering",
      "Sub Category": "Microcontroller & Circuits",
      "Sensor Modules": "37 Plug-and-Play Modules",
      "Guidebook Included": "Yes (25 Classroom Projects)",
      "Soldering Required": "No (Solderless Breadboard)",
    },
    isFeatured: 1,
  },
  {
    id: "lst-005",
    slug: "classroom-fdm-3d-printer-enclosed-makerspace-lst005",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "Enclosed Classroom 3D Printer + 4kg PLA Filament Bundle",
    description:
      "Whisper-quiet, fully enclosed HEPA-filtered 3D printer built specifically for schools. Includes auto bed leveling, safety door pause, and 4 spools of non-toxic PLA.",
    listingType: "rent",
    categoryId: "cat-3d-printers",
    subCategoryName: "FDM 3D Printers",
    priceMinor: 4500,
    baseCurrency: "USD",
    quantityAvailable: 5,
    brand: "MakerEdu Pro",
    gradeLevel: "Primary, Secondary & University",
    condition: "Lab Tested",
    locationCity: "London",
    locationCountry: "United Kingdom",
    locationAddress: "Canary Wharf EduHub, London, UK",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=80",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80",
    ],
    specs: {
      Category: "3D Printers & Makerspace",
      "Sub Category": "FDM 3D Printers",
      "Build Volume": "250 × 250 × 250 mm",
      "Air Filtration": "HEPA + Activated Carbon",
      "Filament Included": "4 × 1kg Non-Toxic PLA",
    },
    isFeatured: 1,
  },
  {
    id: "lst-006",
    slug: "solar-wind-renewable-energy-science-fair-kit-lst006",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Solar & Wind Renewable Energy Demonstration Station",
    description:
      "Measure real voltage and wattage outputs using modular solar panels, a 3-blade classroom wind turbine, LED load board, and digital multimeter.",
    listingType: "rent",
    categoryId: "cat-renewable",
    subCategoryName: "Solar & Wind Demos",
    priceMinor: 1500000,
    baseCurrency: "NGN",
    quantityAvailable: 10,
    brand: "Horizon STEM",
    gradeLevel: "Primary & Secondary",
    condition: "Like New",
    locationCity: "Lagos",
    locationCountry: "Nigeria",
    locationAddress: "Ikeja GRA, Lagos, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000&q=80",
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1000&q=80",
    ],
    specs: {
      Category: "Renewable Energy Kits",
      "Sub Category": "Solar & Wind Demos",
      "Energy Sources": "Photovoltaic Solar + Wind Turbine",
      "Metering Included": "Digital Volt/Amp Display",
      "Setup Time": "Under 10 Minutes",
    },
    isFeatured: 1,
  },
  {
    id: "lst-007",
    slug: "digital-storage-oscilloscope-physics-bench-lst007",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "Dual-Channel Digital Physics Oscilloscope & Wave Kit",
    description:
      "100MHz dual-channel classroom oscilloscope paired with signal generator probes for AC circuits, sound wave resonance, and senior physics experiments.",
    listingType: "buy",
    categoryId: "cat-physics",
    subCategoryName: "Oscilloscopes & Waves",
    priceMinor: 34000,
    baseCurrency: "USD",
    quantityAvailable: 9,
    brand: "Rigol Edu",
    gradeLevel: "Senior Secondary & University",
    condition: "New",
    locationCity: "Austin",
    locationCountry: "United States",
    locationAddress: "North Lamar EduPark, Austin, TX",
    images: [
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1000&q=80",
    ],
    specs: {
      Category: "Physics Apparatus",
      "Sub Category": "Oscilloscopes & Waves",
      Bandwidth: "100 MHz Dual Channel",
      Display: "7-inch Color LCD",
    },
    isFeatured: 0,
  },
  {
    id: "lst-008",
    slug: "life-size-human-anatomy-torso-model-lst008",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Life-Size 24-Part Human Anatomy Torso Model",
    description:
      "Hand-painted removable organ model on sturdy lab base—heart, lungs, digestive tract, and brain sections for interactive biology instruction.",
    listingType: "buy",
    categoryId: "cat-biology",
    subCategoryName: "Anatomy Models",
    priceMinor: 14500000,
    baseCurrency: "NGN",
    quantityAvailable: 6,
    brand: "BioForm Medical",
    gradeLevel: "Secondary & Pre-Med",
    condition: "New",
    locationCity: "Lagos",
    locationCountry: "Nigeria",
    locationAddress: "Victoria Island, Lagos, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1000&q=80",
    ],
    specs: {
      Category: "Biology & Anatomy",
      "Sub Category": "Anatomy Models",
      Height: "85 cm (Life-Size)",
      "Removable Parts": "24 Numbered Parts + Key Card",
    },
    isFeatured: 0,
  },
  {
    id: "lst-009",
    slug: "microbit-v2-classroom-coding-bundle-10pack-lst009",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "BBC Micro:bit V2 Classroom Coding Bundle (10-Student Club Pack)",
    description:
      "Ten BBC Micro:bit V2 boards with built-in speakers, microphones, USB cables, battery holders, and teacher lesson cards for upper primary and junior secondary coding classes.",
    listingType: "rent",
    categoryId: "cat-robotics",
    subCategoryName: "Microcontroller & Coding Packs",
    priceMinor: 2200,
    baseCurrency: "GBP",
    quantityAvailable: 14,
    brand: "Micro:bit Educational",
    gradeLevel: "Primary & Junior Secondary",
    condition: "Like New",
    locationCity: "Manchester",
    locationCountry: "United Kingdom",
    locationAddress: "Oxford Road Corridor, Manchester, UK",
    images: [
      "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=1000&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80",
    ],
    specs: {
      Category: "Robotics & Coding",
      "Sub Category": "Microcontroller & Coding Packs",
      "Boards Per Case": "10 Micro:bit V2 Boards",
      "Coding Platforms": "MakeCode Blocks, Scratch & MicroPython",
      "Accessories Included": "10 USB Cables + 10 AAA Battery Packs",
    },
    isFeatured: 0,
    createdAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: "lst-010",
    slug: "digital-usb-trinocular-microscope-hd-camera-lst010",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Trinocular Digital Microscope with 1080p Classroom Projector Camera",
    description:
      "Project live cell division and pond-water specimens directly onto your classroom smartboard via HDMI or USB. Includes 40x–2500x optics and calibration slide.",
    listingType: "rent",
    categoryId: "cat-microscopes",
    subCategoryName: "Digital Lab Microscopes",
    priceMinor: 1800000,
    baseCurrency: "NGN",
    quantityAvailable: 6,
    brand: "Swift Optical",
    gradeLevel: "Secondary & University",
    condition: "Lab Tested",
    locationCity: "Port Harcourt",
    locationCountry: "Nigeria",
    locationAddress: "GRA Phase 2, Port Harcourt, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1000&q=80",
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1000&q=80",
    ],
    specs: {
      Category: "Microscopes & Optics",
      "Sub Category": "Digital Lab Microscopes",
      "Camera Output": "1080p HDMI & USB 3.0",
      Magnification: "40x – 2500x Oil Immersion",
      "Carrying Case": "Padded Aluminum Flight Case",
    },
    isFeatured: 0,
    createdAt: "2026-12-09T10:00:00.000Z",
  },
  {
    id: "lst-011",
    slug: "organic-inorganic-molecular-model-teacher-set-lst011",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "444-Piece Organic & Inorganic Chemistry Molecular Model Set",
    description:
      "Color-coded 3D atom centers and flexible covalent/ionic bond links enabling students to build hydrocarbons, polymers, amino acids, and crystal lattices.",
    listingType: "buy",
    categoryId: "cat-chemistry",
    subCategoryName: "Molecular Models",
    priceMinor: 4200000,
    baseCurrency: "NGN",
    quantityAvailable: 25,
    brand: "Molymod Edu",
    gradeLevel: "Secondary & University",
    condition: "New",
    locationCity: "Abuja",
    locationCountry: "Nigeria",
    locationAddress: "Garki Area 11, Abuja, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=1000&q=80",
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1000&q=80",
    ],
    specs: {
      Category: "Chemistry Lab Kits",
      "Sub Category": "Molecular Models",
      "Total Pieces": "444 Atoms & Flexible Bonds",
      "Storage Box": "4-Compartment Snap Lab Case",
    },
    isFeatured: 0,
    createdAt: "2026-12-08T10:00:00.000Z",
  },
  {
    id: "lst-012",
    slug: "electricity-magnetism-optics-bench-master-kit-lst012",
    vendorId: "usr-vendor-edutechlabs-001",
    title: "Senior Physics Electricity, Magnetism & Laser Optics Bench",
    description:
      "All-in-one WAEC & IGCSE physics practical bench including DC power supply, ammeters, voltmeters, rheostats, solenoids, prisms, lenses, and dual-beam ray box.",
    listingType: "rent",
    categoryId: "cat-physics",
    subCategoryName: "Electricity & Optics Benches",
    priceMinor: 1650000,
    baseCurrency: "NGN",
    quantityAvailable: 10,
    brand: "PASCO Classroom",
    gradeLevel: "Senior Secondary",
    condition: "Lab Tested",
    locationCity: "Lagos",
    locationCountry: "Nigeria",
    locationAddress: "Surulere Education District, Lagos, Nigeria",
    images: [
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1000&q=80",
    ],
    specs: {
      Category: "Physics Apparatus",
      "Sub Category": "Electricity & Optics Benches",
      "Experiments Covered": "32 Mechanics, Optics & Circuit Practicals",
      "Power Input": "Low-Voltage Safe 0–12V Regulated Bench Unit",
    },
    isFeatured: 0,
    createdAt: "2026-12-07T10:00:00.000Z",
  },
  {
    id: "lst-013",
    slug: "raspberry-pi-5-ai-vision-makerspace-station-lst013",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "Raspberry Pi 5 AI & Computer Vision Makerspace Kit (8GB)",
    description:
      "Complete edge-computing STEM station with Raspberry Pi 5 (8GB), wide-angle camera module, 7-inch touchscreen, GPIO breakout board, and Python machine-learning labs.",
    listingType: "buy",
    categoryId: "cat-electronics",
    subCategoryName: "Single-Board Computers",
    priceMinor: 16500,
    baseCurrency: "USD",
    quantityAvailable: 15,
    brand: "Raspberry Pi",
    gradeLevel: "Secondary, Coding Clubs & University",
    condition: "New",
    locationCity: "Austin",
    locationCountry: "United States",
    locationAddress: "Domain Tech Campus, Austin, TX",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80",
    ],
    specs: {
      Category: "Electronics & Engineering",
      "Sub Category": "Single-Board Computers",
      Memory: "8GB LPDDR4X + 64GB Preloaded MicroSD",
      Peripherals: "7-inch IPS Touchscreen + HD Camera Module",
    },
    isFeatured: 0,
    createdAt: "2026-12-06T10:00:00.000Z",
  },
  {
    id: "lst-014",
    slug: "hydrogen-fuel-cell-clean-energy-car-classroom-kit-lst014",
    vendorId: "usr-vendor-stemhubuk-002",
    title: "Reversible Hydrogen Fuel Cell & Solar Car Engineering Kit",
    description:
      "Demonstrate water electrolysis and zero-emission hydrogen propulsion right on a classroom desk using a reversible PEM fuel cell and solar charging panel.",
    listingType: "rent",
    categoryId: "cat-renewable",
    subCategoryName: "Hydrogen & Fuel Cell Kits",
    priceMinor: 1900,
    baseCurrency: "GBP",
    quantityAvailable: 7,
    brand: "Horizon CleanTech",
    gradeLevel: "Secondary / High School",
    condition: "Like New",
    locationCity: "London",
    locationCountry: "United Kingdom",
    locationAddress: "Greenwich Innovation Quarter, London, UK",
    images: [
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1000&q=80",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000&q=80",
    ],
    specs: {
      Category: "Renewable Energy Kits",
      "Sub Category": "Hydrogen & Fuel Cell Kits",
      "Fuel Cell Type": "Reversible PEM Water Electrolyzer",
      "Consumables Required": "Distilled Water Only",
    },
    isFeatured: 0,
    createdAt: "2026-12-05T10:00:00.000Z",
  },
];

export const SEED_WORKSHOPS: Array<{
  id: string;
  slug: string;
  title: string;
  format: "Lab Guide" | "Live Workshop";
  instructorName: string;
  instructorRole: string;
  rating: number;
  priceMinor: number;
  baseCurrency: CurrencyCode;
  thumbnailUrl: string;
}> = [
  {
    id: "wrk-001",
    slug: "running-a-safe-high-school-chemistry-lab",
    title: "Running Safe & Practical Chemistry Labs on Any Budget",
    format: "Lab Guide",
    instructorName: "Dr. Folake Adeyemi",
    instructorRole: "Curriculum Chemist",
    rating: 4.9,
    priceMinor: 1500000,
    baseCurrency: "NGN",
    thumbnailUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
  },
  {
    id: "wrk-002",
    slug: "classroom-robotics-zero-to-competition",
    title: "Launching a School Robotics Club: Zero to Competition",
    format: "Live Workshop",
    instructorName: "Chinedu Okafor",
    instructorRole: "Lead Robotics Coach",
    rating: 4.8,
    priceMinor: 2500000,
    baseCurrency: "NGN",
    thumbnailUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
  },
  {
    id: "wrk-003",
    slug: "microscopy-mastery-for-biology-teachers",
    title: "Microscopy & Slide Preparation Mastery for Teachers",
    format: "Lab Guide",
    instructorName: "Dr. Claire Bennett",
    instructorRole: "Biology Educator",
    rating: 5.0,
    priceMinor: 1800,
    baseCurrency: "GBP",
    thumbnailUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
  },
  {
    id: "wrk-004",
    slug: "3d-printing-curriculum-for-stem-schools",
    title: "Integrating 3D Printing Across Physics & Engineering",
    format: "Live Workshop",
    instructorName: "Samuel Boateng",
    instructorRole: "Makerspace Director",
    rating: 4.9,
    priceMinor: 2200,
    baseCurrency: "USD",
    thumbnailUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80",
  },
];

export const SEED_REVIEWS = [
  {
    id: "rev-1",
    listingId: "lst-001",
    reviewerId: "usr-buyer-greensprings-001",
    rating: 5,
    comment:
      "Microscopes arrived calibrated and spotless for our senior biology practicals.",
  },
  {
    id: "rev-2",
    listingId: "lst-002",
    reviewerId: "usr-buyer-greensprings-001",
    rating: 5,
    comment:
      "Our students built line-following robots on day one. Super responsive vendor!",
  },
];
