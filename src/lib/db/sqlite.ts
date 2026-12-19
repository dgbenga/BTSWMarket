import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const globalForSqlite = globalThis as unknown as {
  btswSqlite?: DatabaseSync;
  btswSeeded?: boolean;
};

function hashSeedPassword(plain: string): string {
  const salt = "btsw_seed_salt_v1";
  const derived = crypto.scryptSync(plain, salt, 32).toString("hex");
  return `${salt}:${derived}`;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      username TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      institution_name TEXT,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('buyer', 'vendor', 'admin')),
      avatar_url TEXT,
      phone TEXT,
      city TEXT NOT NULL DEFAULT 'Lagos',
      country TEXT NOT NULL DEFAULT 'Nigeria',
      email_verified INTEGER NOT NULL DEFAULT 1,
      preferred_currency TEXT NOT NULL DEFAULT 'NGN',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS verifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      id_doc_status TEXT NOT NULL DEFAULT 'pending',
      phone_status TEXT NOT NULL DEFAULT 'pending',
      institution_face_status TEXT NOT NULL DEFAULT 'pending',
      id_doc_ref TEXT,
      notes TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      parent_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
      image_url TEXT NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS listings (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      vendor_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      listing_type TEXT NOT NULL CHECK(listing_type IN ('rent', 'buy')),
      category_id TEXT NOT NULL REFERENCES categories(id),
      sub_category_name TEXT NOT NULL DEFAULT 'General STEM',
      price_minor INTEGER NOT NULL,
      base_currency TEXT NOT NULL DEFAULT 'NGN',
      quantity_available INTEGER NOT NULL DEFAULT 1,
      brand TEXT NOT NULL DEFAULT 'BTSW Verified',
      grade_level TEXT NOT NULL DEFAULT 'Secondary / High School',
      condition TEXT NOT NULL DEFAULT 'Lab Tested',
      location_city TEXT NOT NULL,
      location_country TEXT NOT NULL,
      location_address TEXT NOT NULL,
      images_json TEXT NOT NULL DEFAULT '[]',
      specs_json TEXT NOT NULL DEFAULT '{}',
      is_hidden INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      UNIQUE(user_id, listing_id)
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id TEXT PRIMARY KEY,
      session_key TEXT NOT NULL,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
      mode TEXT NOT NULL CHECK(mode IN ('rent', 'buy')),
      quantity INTEGER NOT NULL DEFAULT 1,
      pickup_date TEXT,
      return_date TEXT,
      notes TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      buyer_id TEXT NOT NULL REFERENCES users(id),
      vendor_id TEXT NOT NULL REFERENCES users(id),
      listing_id TEXT NOT NULL REFERENCES listings(id),
      mode TEXT NOT NULL CHECK(mode IN ('rent', 'buy')),
      quantity INTEGER NOT NULL DEFAULT 1,
      pickup_date TEXT,
      return_date TEXT,
      rental_days INTEGER NOT NULL DEFAULT 1,
      total_minor INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'NGN',
      status TEXT NOT NULL DEFAULT 'requested',
      payment_status TEXT NOT NULL DEFAULT 'unpaid_request',
      payment_provider TEXT,
      buyer_notes TEXT,
      contact_phone TEXT,
      school_name TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS conversations (
      id TEXT PRIMARY KEY,
      listing_id TEXT REFERENCES listings(id) ON DELETE SET NULL,
      booking_id TEXT REFERENCES bookings(id) ON DELETE SET NULL,
      buyer_id TEXT NOT NULL REFERENCES users(id),
      vendor_id TEXT NOT NULL REFERENCES users(id),
      last_message_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
      sender_id TEXT NOT NULL REFERENCES users(id),
      body TEXT NOT NULL,
      read_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS wallet_accounts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      currency TEXT NOT NULL DEFAULT 'NGN',
      available_minor INTEGER NOT NULL DEFAULT 0,
      escrow_minor INTEGER NOT NULL DEFAULT 0,
      payout_bank_name TEXT,
      payout_account_number TEXT,
      payout_account_name TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS workshops (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      format TEXT NOT NULL,
      instructor_name TEXT NOT NULL,
      instructor_role TEXT NOT NULL,
      rating REAL NOT NULL DEFAULT 4.9,
      price_minor INTEGER NOT NULL,
      base_currency TEXT NOT NULL DEFAULT 'NGN',
      thumbnail_url TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
      reviewer_id TEXT NOT NULL REFERENCES users(id),
      rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

function seedIfEmpty(db: DatabaseSync) {
  const existing = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
  if (existing && existing.count > 0) return;

  const now = new Date().toISOString();
  const pwHash = hashSeedPassword("DemoPass123!");

  const buyerId = "usr-buyer-greensprings-001";
  const vendor1Id = "usr-vendor-edutechlabs-001";
  const vendor2Id = "usr-vendor-stemhubuk-002";
  const adminId = "usr-admin-btsw-001";

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, email, username, full_name, institution_name, password_hash, role, avatar_url, phone, city, country, email_verified, preferred_currency, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
  `);

  insertUser.run(
    buyerId,
    "buyer@school.edu",
    "greensprings_stem",
    "Adeola Ogunleye",
    "Greensprings STEM Academy",
    pwHash,
    "buyer",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    "+234 803 111 2200",
    "Lagos",
    "Nigeria",
    "NGN",
    now,
    now
  );
  insertUser.run(
    vendor1Id,
    "vendor@edutechlabs.com",
    "EDUTECHLABS_NG",
    "Chinedu Okafor",
    "EduTech Science & Robotics Labs",
    pwHash,
    "vendor",
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    "+234 809 444 5511",
    "Lagos",
    "Nigeria",
    "NGN",
    now,
    now
  );
  insertUser.run(
    vendor2Id,
    "labs@stemhubglobal.co.uk",
    "STEMHUB_GLOBAL",
    "Dr. Claire Bennett",
    "STEMHub Equipment Supply UK",
    pwHash,
    "vendor",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    "+44 20 7946 0821",
    "London",
    "United Kingdom",
    "GBP",
    now,
    now
  );
  insertUser.run(
    adminId,
    "admin@btsw.com",
    "btsw_admin",
    "BTSW Operations Team",
    "BTSW Marketplace HQ",
    pwHash,
    "admin",
    null,
    "+234 800 287 9522",
    "Lagos",
    "Nigeria",
    "NGN",
    now,
    now
  );

  const insertVerification = db.prepare(`
    INSERT OR IGNORE INTO verifications (id, user_id, id_doc_status, phone_status, institution_face_status, notes, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertVerification.run("ver-1", buyerId, "verified", "verified", "pending", "School ID verified", now);
  insertVerification.run("ver-2", vendor1Id, "verified", "verified", "verified", "Approved STEM Vendor", now);
  insertVerification.run("ver-3", vendor2Id, "verified", "verified", "verified", "Approved UK STEM Supplier", now);

  const insertWallet = db.prepare(`
    INSERT OR IGNORE INTO wallet_accounts (id, user_id, currency, available_minor, escrow_minor, updated_at)
    VALUES (?, ?, ?, 0, 0, ?)
  `);
  insertWallet.run("wal-1", buyerId, "NGN", now);
  insertWallet.run("wal-2", vendor1Id, "NGN", now);
  insertWallet.run("wal-3", vendor2Id, "GBP", now);

  const categories = [
    {
      id: "cat-robotics",
      slug: "robotics-coding",
      name: "Robotics & Coding",
      imageUrl: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&q=80",
      description: "Programmable classroom robots, Arduino kits, Micro:bit bundles, and STEM coding sets.",
      sortOrder: 1,
    },
    {
      id: "cat-microscopes",
      slug: "microscopes-optics",
      name: "Microscopes & Optics",
      imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80",
      description: "Binocular compound microscopes, digital lab cameras, optical benches, and prepared slide sets.",
      sortOrder: 2,
    },
    {
      id: "cat-chemistry",
      slug: "chemistry-lab-kits",
      name: "Chemistry Lab Kits",
      imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
      description: "Titration apparatus, borosilicate glassware sets, molecular models, and pH meters.",
      sortOrder: 3,
    },
    {
      id: "cat-physics",
      slug: "physics-apparatus",
      name: "Physics Apparatus",
      imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
      description: "Electricity & magnetism boards, mechanics pulleys, wave generators, and lab oscilloscopes.",
      sortOrder: 4,
    },
    {
      id: "cat-3d-printers",
      slug: "3d-printers-makerspace",
      name: "3D Printers & Makerspace",
      imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80",
      description: "Classroom-safe FDM 3D printers, PLA filament packs, and prototyping toolboxes.",
      sortOrder: 5,
    },
    {
      id: "cat-biology",
      slug: "biology-anatomy",
      name: "Biology & Anatomy",
      imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
      description: "3D anatomical torso models, plant cell models, and classroom biology study kits.",
      sortOrder: 6,
    },
    {
      id: "cat-electronics",
      slug: "electronics-engineering",
      name: "Electronics & Engineering",
      imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
      description: "Breadboard circuit labs, digital multimeters, Raspberry Pi kits, and IoT sensor packs.",
      sortOrder: 7,
    },
    {
      id: "cat-renewable",
      slug: "renewable-energy",
      name: "Renewable Energy Kits",
      imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
      description: "Solar classroom kits, wind turbine demonstrators, and clean-energy science fair bundles.",
      sortOrder: 8,
    },
  ];

  const insertCat = db.prepare(`
    INSERT INTO categories (id, slug, name, parent_id, image_url, description, sort_order)
    VALUES (?, ?, ?, NULL, ?, ?, ?)
  `);
  for (const c of categories) {
    insertCat.run(c.id, c.slug, c.name, c.imageUrl, c.description, c.sortOrder);
  }

  const listings = [
    {
      id: "lst-001",
      slug: "olympus-binocular-compound-microscope-set-lst001",
      vendorId: vendor1Id,
      title: "Binocular Compound Microscope Lab Set (40x–2000x)",
      description:
        "Classroom-tested binocular compound microscope with LED illumination, mechanical stage, and 50 prepared biology slides. Ideal for WAEC, IGCSE, and A-Level practical sessions.",
      listingType: "rent",
      categoryId: "cat-microscopes",
      subCategoryName: "Compound Microscopes",
      priceMinor: 1200000, // ₦12,000 / day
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
      vendorId: vendor1Id,
      title: "Classroom Robotics & Coding Starter Pack (6-Student Set)",
      description:
        "Complete programmable robotics pack with ultrasonic sensors, servo motors, hub controllers, and Scratch/Python curriculum cards for STEM clubs and competitions.",
      listingType: "rent",
      categoryId: "cat-robotics",
      subCategoryName: "Programmable Robots",
      priceMinor: 2500000, // ₦25,000 / day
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
      vendorId: vendor2Id,
      title: "Complete Titration & Analytical Chemistry Glassware Kit",
      description:
        "Heat-resistant borosilicate burettes, conical flasks, pipettes, retort stands, digital pH meter, and safety goggles packed in a shock-proof laboratory crate.",
      listingType: "buy",
      categoryId: "cat-chemistry",
      subCategoryName: "Titration & Glassware",
      priceMinor: 18500, // £185.00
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
      vendorId: vendor1Id,
      title: "Arduino & IoT Electronics Engineering Kit (37 Sensors)",
      description:
        "Hands-on electronics bench kit featuring microcontroller board, solderless breadboard, OLED display, ultrasonic & temperature sensors, and 25 guided project lessons.",
      listingType: "buy",
      categoryId: "cat-electronics",
      subCategoryName: "Microcontroller & Circuits",
      priceMinor: 6800000, // ₦68,000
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
      vendorId: vendor2Id,
      title: "Enclosed Classroom 3D Printer + 4kg PLA Filament Bundle",
      description:
        "Whisper-quiet, fully enclosed HEPA-filtered 3D printer built specifically for schools. Includes auto bed leveling, safety door pause, and 4 spools of non-toxic PLA.",
      listingType: "rent",
      categoryId: "cat-3d-printers",
      subCategoryName: "FDM 3D Printers",
      priceMinor: 4500, // $45 / day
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
      vendorId: vendor1Id,
      title: "Solar & Wind Renewable Energy Demonstration Station",
      description:
        "Measure real voltage and wattage outputs using modular solar panels, a 3-blade classroom wind turbine, LED load board, and digital multimeter.",
      listingType: "rent",
      categoryId: "cat-renewable",
      subCategoryName: "Solar & Wind Demos",
      priceMinor: 1500000, // ₦15,000 / day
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
      vendorId: vendor2Id,
      title: "Dual-Channel Digital Physics Oscilloscope & Wave Kit",
      description:
        "100MHz dual-channel classroom oscilloscope paired with signal generator probes for AC circuits, sound wave resonance, and senior physics experiments.",
      listingType: "buy",
      categoryId: "cat-physics",
      subCategoryName: "Oscilloscopes & Waves",
      priceMinor: 34000, // $340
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
      vendorId: vendor1Id,
      title: "Life-Size 24-Part Human Anatomy Torso Model",
      description:
        "Hand-painted removable organ model on sturdy lab base—heart, lungs, digestive tract, and brain sections for interactive biology instruction.",
      listingType: "buy",
      categoryId: "cat-biology",
      subCategoryName: "Anatomy Models",
      priceMinor: 14500000, // ₦145,000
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
  ];

  const insertListing = db.prepare(`
    INSERT INTO listings (
      id, slug, vendor_id, title, description, listing_type, category_id, sub_category_name,
      price_minor, base_currency, quantity_available, brand, grade_level, condition,
      location_city, location_country, location_address, images_json, specs_json,
      is_hidden, is_featured, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'active', ?, ?)
  `);

  for (const item of listings) {
    insertListing.run(
      item.id,
      item.slug,
      item.vendorId,
      item.title,
      item.description,
      item.listingType,
      item.categoryId,
      item.subCategoryName,
      item.priceMinor,
      item.baseCurrency,
      item.quantityAvailable,
      item.brand,
      item.gradeLevel,
      item.condition,
      item.locationCity,
      item.locationCountry,
      item.locationAddress,
      JSON.stringify(item.images),
      JSON.stringify(item.specs),
      item.isFeatured,
      now,
      now
    );
  }

  const workshops = [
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

  const insertWorkshop = db.prepare(`
    INSERT INTO workshops (id, slug, title, format, instructor_name, instructor_role, rating, price_minor, base_currency, thumbnail_url, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const w of workshops) {
    insertWorkshop.run(
      w.id,
      w.slug,
      w.title,
      w.format,
      w.instructorName,
      w.instructorRole,
      w.rating,
      w.priceMinor,
      w.baseCurrency,
      w.thumbnailUrl,
      now
    );
  }

  const insertReview = db.prepare(`
    INSERT INTO reviews (id, listing_id, reviewer_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insertReview.run("rev-1", "lst-001", buyerId, 5, "Microscopes arrived calibrated and spotless for our senior biology practicals.", now);
  insertReview.run("rev-2", "lst-002", buyerId, 5, "Our students built line-following robots on day one. Super responsive vendor!", now);
}

export function getDb(): DatabaseSync {
  if (!globalForSqlite.btswSqlite) {
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const dbPath = path.join(dataDir, "btsw.db");
    const db = new DatabaseSync(dbPath);
    initSchema(db);
    seedIfEmpty(db);
    globalForSqlite.btswSqlite = db;
    globalForSqlite.btswSeeded = true;
  }
  return globalForSqlite.btswSqlite;
}
