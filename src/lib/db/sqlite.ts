import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import {
  SEED_CATEGORIES,
  SEED_LISTINGS,
  SEED_REVIEWS,
  SEED_USERS,
  SEED_WORKSHOPS,
} from "@/lib/db/seed-data";

export interface SqliteStatementLike {
  run: (...params: unknown[]) => unknown;
  get: (...params: unknown[]) => unknown;
  all: (...params: unknown[]) => unknown[];
}

export interface SqliteDbLike {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatementLike;
}

type DatabaseSyncConstructor = new (dbPath: string) => SqliteDbLike;

const SEED_CATALOG_VERSION = 2;

const globalForSqlite = globalThis as unknown as {
  btswSqlite?: SqliteDbLike | null;
  btswInitialized?: boolean;
  btswSeedVersion?: number;
};

function hashSeedPassword(plain: string): string {
  const salt = "btsw_seed_salt_v1";
  const derived = crypto.scryptSync(plain, salt, 32).toString("hex");
  return `${salt}:${derived}`;
}

function loadNodeSqliteConstructor(): DatabaseSyncConstructor | null {
  try {
    const getBuiltin = (
      process as unknown as { getBuiltinModule?: (id: string) => unknown }
    ).getBuiltinModule;
    if (typeof getBuiltin !== "function") {
      return null;
    }
    const mod = getBuiltin("node:sqlite") as
      | { DatabaseSync?: DatabaseSyncConstructor }
      | undefined;
    return mod?.DatabaseSync ?? null;
  } catch {
    return null;
  }
}

function resolveWritableDbPath(): string {
  const isServerless =
    Boolean(process.env.VERCEL) ||
    Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME) ||
    Boolean(process.env.NETLIFY);

  if (isServerless) {
    return path.join(os.tmpdir(), "btsw.db");
  }

  try {
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.accessSync(dataDir, fs.constants.W_OK);
    return path.join(dataDir, "btsw.db");
  } catch {
    return path.join(os.tmpdir(), "btsw.db");
  }
}

function initSchema(db: SqliteDbLike) {
  try {
    db.exec("PRAGMA journal_mode = WAL;");
  } catch {
    // Ignore if /tmp filesystem prefers default journal mode
  }

  db.exec(`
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

function syncSeedCatalog(db: SqliteDbLike) {
  const defaultNow = "2026-12-18T00:00:00.000Z";
  const pwHash = hashSeedPassword("DemoPass123!");

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, email, username, full_name, institution_name, password_hash, role, avatar_url, phone, city, country, email_verified, preferred_currency, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
  `);
  const insertVerification = db.prepare(`
    INSERT OR IGNORE INTO verifications (id, user_id, id_doc_status, phone_status, institution_face_status, notes, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const insertWallet = db.prepare(`
    INSERT OR IGNORE INTO wallet_accounts (id, user_id, currency, available_minor, escrow_minor, updated_at)
    VALUES (?, ?, ?, 0, 0, ?)
  `);

  for (const u of SEED_USERS) {
    insertUser.run(
      u.id,
      u.email,
      u.username,
      u.fullName,
      u.institutionName,
      pwHash,
      u.role,
      u.avatarUrl,
      u.phone,
      u.city,
      u.country,
      u.preferredCurrency,
      defaultNow,
      defaultNow
    );
    if (u.role !== "admin") {
      insertVerification.run(
        `ver-${u.id}`,
        u.id,
        "verified",
        "verified",
        u.role === "vendor" ? "verified" : "pending",
        "Seeded account",
        defaultNow
      );
      insertWallet.run(`wal-${u.id}`, u.id, u.preferredCurrency, defaultNow);
    }
  }

  const insertCat = db.prepare(`
    INSERT OR IGNORE INTO categories (id, slug, name, parent_id, image_url, description, sort_order)
    VALUES (?, ?, ?, NULL, ?, ?, ?)
  `);
  for (const c of SEED_CATEGORIES) {
    insertCat.run(c.id, c.slug, c.name, c.imageUrl, c.description, c.sortOrder);
  }

  const insertListing = db.prepare(`
    INSERT OR IGNORE INTO listings (
      id, slug, vendor_id, title, description, listing_type, category_id, sub_category_name,
      price_minor, base_currency, quantity_available, brand, grade_level, condition,
      location_city, location_country, location_address, images_json, specs_json,
      is_hidden, is_featured, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'active', ?, ?)
  `);
  for (const item of SEED_LISTINGS) {
    const ts = item.createdAt ?? defaultNow;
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
      ts,
      ts
    );
  }

  const insertWorkshop = db.prepare(`
    INSERT OR IGNORE INTO workshops (id, slug, title, format, instructor_name, instructor_role, rating, price_minor, base_currency, thumbnail_url, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const w of SEED_WORKSHOPS) {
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
      defaultNow
    );
  }

  const insertReview = db.prepare(`
    INSERT OR IGNORE INTO reviews (id, listing_id, reviewer_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const r of SEED_REVIEWS) {
    insertReview.run(r.id, r.listingId, r.reviewerId, r.rating, r.comment, defaultNow);
  }
}

/**
 * Returns a ready SQLite database connection (`data/btsw.db` locally, `/tmp/btsw.db` on serverless),
 * or `null` when running on a serverless Node runtime without `node:sqlite` (e.g. Vercel Node 20),
 * allowing repositories to fall back seamlessly to the in-memory seed store.
 */
export function getDb(): SqliteDbLike | null {
  if (!globalForSqlite.btswInitialized) {
    globalForSqlite.btswInitialized = true;
    try {
      const DatabaseSync = loadNodeSqliteConstructor();
      if (!DatabaseSync) {
        globalForSqlite.btswSqlite = null;
        return null;
      }
      const dbPath = resolveWritableDbPath();
      const db = new DatabaseSync(dbPath);
      initSchema(db);
      syncSeedCatalog(db);
      globalForSqlite.btswSqlite = db;
      globalForSqlite.btswSeedVersion = SEED_CATALOG_VERSION;
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[BTSW SQLite Init Error]", err);
      }
      globalForSqlite.btswSqlite = null;
    }
  } else if (
    globalForSqlite.btswSqlite &&
    globalForSqlite.btswSeedVersion !== SEED_CATALOG_VERSION
  ) {
    try {
      syncSeedCatalog(globalForSqlite.btswSqlite);
      globalForSqlite.btswSeedVersion = SEED_CATALOG_VERSION;
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[BTSW SQLite Seed Sync Error]", err);
      }
    }
  }
  return globalForSqlite.btswSqlite ?? null;
}
