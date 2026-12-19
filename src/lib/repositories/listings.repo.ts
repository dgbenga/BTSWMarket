import { getDb } from "@/lib/db/sqlite";
import {
  SEED_CATEGORIES,
  SEED_LISTINGS,
  SEED_REVIEWS,
  SEED_USERS,
  SEED_WORKSHOPS,
} from "@/lib/db/seed-data";
import type { CurrencyCode } from "@/lib/currency";
import type {
  ListingDTO,
  ListingType,
  MarketplaceStatsDTO,
  WorkshopDTO,
} from "@/lib/db/types";

interface ListingRow {
  id: string;
  slug: string;
  vendor_id: string;
  vendor_name: string;
  vendor_username: string;
  vendor_avatar: string | null;
  vendor_city: string;
  vendor_country: string;
  vendor_verified: number;
  review_count: number;
  avg_rating: number | null;
  title: string;
  description: string;
  listing_type: ListingType;
  category_id: string;
  category_name: string;
  category_slug: string;
  sub_category_name: string;
  price_minor: number;
  base_currency: CurrencyCode;
  quantity_available: number;
  brand: string;
  grade_level: string;
  condition: string;
  location_city: string;
  location_country: string;
  location_address: string;
  images_json: string;
  specs_json: string;
  is_hidden: number;
  is_featured: number;
  status: string;
  created_at: string;
}

function mapListing(row: ListingRow): ListingDTO {
  let images: string[] = [];
  let specs: Record<string, string> = {};
  try {
    images = JSON.parse(row.images_json);
  } catch {
    images = [];
  }
  try {
    specs = JSON.parse(row.specs_json);
  } catch {
    specs = {};
  }

  return {
    id: row.id,
    slug: row.slug,
    vendorId: row.vendor_id,
    vendorName: row.vendor_name,
    vendorUsername: row.vendor_username,
    vendorAvatar: row.vendor_avatar,
    vendorCity: row.vendor_city,
    vendorCountry: row.vendor_country,
    vendorVerified: Boolean(row.vendor_verified),
    reviewCount: Number(row.review_count ?? 0),
    averageRating: row.avg_rating ? Number(row.avg_rating) : 4.9,
    title: row.title,
    description: row.description,
    listingType: row.listing_type,
    categoryId: row.category_id,
    categoryName: row.category_name,
    categorySlug: row.category_slug,
    subCategoryName: row.sub_category_name,
    priceMinor: Number(row.price_minor),
    baseCurrency: row.base_currency,
    quantityAvailable: Number(row.quantity_available),
    brand: row.brand,
    gradeLevel: row.grade_level,
    condition: row.condition,
    locationCity: row.location_city,
    locationCountry: row.location_country,
    locationAddress: row.location_address,
    images,
    specs,
    isHidden: Boolean(row.is_hidden),
    isFeatured: Boolean(row.is_featured),
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapSeedListingFallback(limit: number): ListingDTO[] {
  return [...SEED_LISTINGS]
    .sort((a, b) => b.isFeatured - a.isFeatured)
    .slice(0, limit)
    .map((item) => {
      const vendor = SEED_USERS.find((u) => u.id === item.vendorId);
      const cat = SEED_CATEGORIES.find((c) => c.id === item.categoryId);
      const revs = SEED_REVIEWS.filter((r) => r.listingId === item.id);
      return {
        id: item.id,
        slug: item.slug,
        vendorId: item.vendorId,
        vendorName: vendor?.fullName ?? "Verified STEM Vendor",
        vendorUsername: vendor?.username ?? "STEM_SUPPLIER",
        vendorAvatar: vendor?.avatarUrl ?? null,
        vendorCity: vendor?.city ?? item.locationCity,
        vendorCountry: vendor?.country ?? item.locationCountry,
        vendorVerified: vendor?.verified ?? true,
        reviewCount: revs.length,
        averageRating: 5.0,
        title: item.title,
        description: item.description,
        listingType: item.listingType,
        categoryId: item.categoryId,
        categoryName: cat?.name ?? "STEM Equipment",
        categorySlug: cat?.slug ?? "robotics-coding",
        subCategoryName: item.subCategoryName,
        priceMinor: item.priceMinor,
        baseCurrency: item.baseCurrency,
        quantityAvailable: item.quantityAvailable,
        brand: item.brand,
        gradeLevel: item.gradeLevel,
        condition: item.condition,
        locationCity: item.locationCity,
        locationCountry: item.locationCountry,
        locationAddress: item.locationAddress,
        images: item.images,
        specs: item.specs,
        isHidden: false,
        isFeatured: Boolean(item.isFeatured),
        status: "active",
        createdAt: "2026-12-18T00:00:00.000Z",
      };
    });
}

export function getFeaturedListings(limit = 6): ListingDTO[] {
  const db = getDb();
  if (!db) {
    return mapSeedListingFallback(limit);
  }

  const rows = db
    .prepare(
      `
      SELECT
        l.*,
        u.full_name as vendor_name,
        u.username as vendor_username,
        u.avatar_url as vendor_avatar,
        u.city as vendor_city,
        u.country as vendor_country,
        CASE WHEN v.id_doc_status = 'verified' AND v.phone_status = 'verified' THEN 1 ELSE 0 END as vendor_verified,
        c.name as category_name,
        c.slug as category_slug,
        (SELECT COUNT(*) FROM reviews r WHERE r.listing_id = l.id) as review_count,
        (SELECT AVG(r.rating) FROM reviews r WHERE r.listing_id = l.id) as avg_rating
      FROM listings l
      JOIN users u ON u.id = l.vendor_id
      LEFT JOIN verifications v ON v.user_id = u.id
      JOIN categories c ON c.id = l.category_id
      WHERE l.status = 'active' AND l.is_hidden = 0
      ORDER BY l.is_featured DESC, l.created_at DESC
      LIMIT ?
    `
    )
    .all(limit) as unknown as ListingRow[];

  return rows.map(mapListing);
}

export function getWorkshops(limit = 4): WorkshopDTO[] {
  const db = getDb();
  if (!db) {
    return SEED_WORKSHOPS.slice(0, limit);
  }

  const rows = db
    .prepare(`SELECT * FROM workshops ORDER BY created_at DESC LIMIT ?`)
    .all(limit) as unknown as Array<{
    id: string;
    slug: string;
    title: string;
    format: "Lab Guide" | "Live Workshop";
    instructor_name: string;
    instructor_role: string;
    rating: number;
    price_minor: number;
    base_currency: CurrencyCode;
    thumbnail_url: string;
  }>;

  return rows.map((w) => ({
    id: w.id,
    slug: w.slug,
    title: w.title,
    format: w.format,
    instructorName: w.instructor_name,
    instructorRole: w.instructor_role,
    rating: Number(w.rating),
    priceMinor: Number(w.price_minor),
    baseCurrency: w.base_currency,
    thumbnailUrl: w.thumbnail_url,
  }));
}

export function getMarketplaceStats(): MarketplaceStatsDTO {
  const db = getDb();
  if (!db) {
    return {
      verifiedMembers: 120 + SEED_USERS.filter((u) => u.role !== "admin").length,
      activeListings: 500 + SEED_LISTINGS.length,
      averageRating: "4.92/5",
    };
  }

  const users = db
    .prepare("SELECT COUNT(*) as count FROM users WHERE role != 'admin'")
    .get() as { count: number };
  const listings = db
    .prepare(
      "SELECT COUNT(*) as count FROM listings WHERE status = 'active' AND is_hidden = 0"
    )
    .get() as { count: number };
  return {
    verifiedMembers: 120 + Number(users?.count ?? 0),
    activeListings: 500 + Number(listings?.count ?? 0),
    averageRating: "4.92/5",
  };
}
