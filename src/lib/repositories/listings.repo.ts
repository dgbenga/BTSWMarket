import { getDb } from "@/lib/db/sqlite";
import {
  SEED_CATEGORIES,
  SEED_LISTINGS,
  SEED_REVIEWS,
  SEED_USERS,
  SEED_WORKSHOPS,
} from "@/lib/db/seed-data";
import {
  CURRENCIES,
  convertMinorToMajor,
  type CurrencyCode,
} from "@/lib/currency";
import type {
  CategoryListingGroupDTO,
  FilterFacetsDTO,
  ListingDTO,
  ListingType,
  MarketplaceStatsDTO,
  PaginatedListingsDTO,
  WorkshopDTO,
} from "@/lib/db/types";
import type { ListingsFilterInput } from "@/lib/validations/listings";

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

const BASE_LISTING_SELECT = `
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
`;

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

function getAllSeedListingDTOs(): ListingDTO[] {
  return [...SEED_LISTINGS]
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
        createdAt: item.createdAt ?? "2026-12-18T00:00:00.000Z",
      };
    })
    .sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (a.createdAt !== b.createdAt) return b.createdAt.localeCompare(a.createdAt);
      return a.id.localeCompare(b.id);
    });
}

function getAllActiveListingsFromSource(): ListingDTO[] {
  const db = getDb();
  if (!db) {
    return getAllSeedListingDTOs();
  }
  const rows = db
    .prepare(
      `
      ${BASE_LISTING_SELECT}
      WHERE l.status = 'active' AND l.is_hidden = 0
      ORDER BY l.is_featured DESC, l.created_at DESC, l.id ASC
    `
    )
    .all() as unknown as ListingRow[];

  return rows.map(mapListing);
}

function getRoundedDisplayMajor(
  priceMinor: number,
  baseCurrency: CurrencyCode,
  displayCurrency: CurrencyCode
): number {
  const converted = convertMinorToMajor(priceMinor, baseCurrency, displayCurrency);
  return displayCurrency === "NGN"
    ? Math.round(converted / 100) * 100
    : Math.round(converted * 100) / 100;
}

function convertMajorBetweenCurrencies(
  amountMajor: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode
): number {
  if (fromCurrency === toCurrency) return amountMajor;
  const usd = amountMajor / CURRENCIES[fromCurrency].ratePerUsd;
  const target = usd * CURRENCIES[toCurrency].ratePerUsd;
  return toCurrency === "NGN"
    ? Math.round(target / 100) * 100
    : Math.round(target);
}

function computeCeilingMax(
  items: ListingDTO[],
  displayCurrency: CurrencyCode
): number {
  const step = displayCurrency === "NGN" ? 50_000 : 50;
  const minFloor = displayCurrency === "NGN" ? 500_000 : 500;
  let maxSeen = 0;
  for (const item of items) {
    const val = getRoundedDisplayMajor(
      item.priceMinor,
      item.baseCurrency,
      displayCurrency
    );
    if (val > maxSeen) maxSeen = val;
  }
  const ceiled = Math.ceil(maxSeen / step) * step;
  return Math.max(minFloor, ceiled);
}

export function getFeaturedListings(limit = 6): ListingDTO[] {
  return getAllActiveListingsFromSource().slice(0, limit);
}

export function getListingBySlug(slug: string): ListingDTO | null {
  const cleanSlug = slug.trim();
  if (!cleanSlug) return null;

  const db = getDb();
  if (!db) {
    return (
      getAllSeedListingDTOs().find(
        (item) => item.slug.toLowerCase() === cleanSlug.toLowerCase()
      ) ?? null
    );
  }

  const row = db
    .prepare(
      `
      ${BASE_LISTING_SELECT}
      WHERE LOWER(l.slug) = LOWER(?) AND l.status = 'active' AND l.is_hidden = 0
      LIMIT 1
    `
    )
    .get(cleanSlug) as ListingRow | undefined;

  return row ? mapListing(row) : null;
}

export function getListingById(id: string): ListingDTO | null {
  const cleanId = id.trim();
  if (!cleanId) return null;

  const db = getDb();
  if (!db) {
    return getAllSeedListingDTOs().find((item) => item.id === cleanId) ?? null;
  }

  const row = db
    .prepare(
      `
      ${BASE_LISTING_SELECT}
      WHERE l.id = ? AND l.status = 'active' AND l.is_hidden = 0
      LIMIT 1
    `
    )
    .get(cleanId) as ListingRow | undefined;

  return row ? mapListing(row) : null;
}

export function getFilterFacets(displayCurrency: CurrencyCode): FilterFacetsDTO {
  const allListings = getAllActiveListingsFromSource();
  const citySet = new Set<string>();
  const subByCat: Record<string, Set<string>> = {};
  const allSubs = new Set<string>();

  for (const item of allListings) {
    if (item.locationCity) citySet.add(item.locationCity);
    if (item.subCategoryName) {
      allSubs.add(item.subCategoryName);
      if (!subByCat[item.categorySlug]) {
        subByCat[item.categorySlug] = new Set();
      }
      subByCat[item.categorySlug].add(item.subCategoryName);
    }
  }

  const db = getDb();
  const categories = db
    ? (
        (db
          .prepare("SELECT id, slug, name FROM categories ORDER BY sort_order ASC")
          .all() as unknown as Array<{ id: string; slug: string; name: string }>) ?? []
      ).map((c) => ({
        id: String(c.id),
        slug: String(c.slug),
        name: String(c.name),
      }))
    : SEED_CATEGORIES.map((c) => ({ id: c.id, slug: c.slug, name: c.name }));

  const subCategoriesByCategorySlug: Record<string, string[]> = {};
  for (const [catSlug, set] of Object.entries(subByCat)) {
    subCategoriesByCategorySlug[catSlug] = Array.from(set).sort((a, b) =>
      a.localeCompare(b)
    );
  }

  return {
    cities: Array.from(citySet).sort((a, b) => a.localeCompare(b)),
    categories,
    subCategoriesByCategorySlug,
    allSubCategories: Array.from(allSubs).sort((a, b) => a.localeCompare(b)),
    catalogMaxDisplayPrice: computeCeilingMax(allListings, displayCurrency),
  };
}

export function searchListings(
  filters: ListingsFilterInput,
  displayCurrency: CurrencyCode,
  pageSize = 9
): PaginatedListingsDTO {
  const allListings = getAllActiveListingsFromSource();
  const catalogMax = computeCeilingMax(allListings, displayCurrency);

  const sourcePriceCurrency = filters.priceCurrency ?? displayCurrency;
  const effectiveMin =
    filters.minPrice !== undefined
      ? convertMajorBetweenCurrencies(
          filters.minPrice,
          sourcePriceCurrency,
          displayCurrency
        )
      : 0;
  const effectiveMax =
    filters.maxPrice !== undefined
      ? convertMajorBetweenCurrencies(
          filters.maxPrice,
          sourcePriceCurrency,
          displayCurrency
        )
      : catalogMax;

  const qLower = filters.q?.toLowerCase();
  const cityLower = filters.city?.toLowerCase();
  const catLower = filters.category?.toLowerCase();
  const subLower = filters.sub?.toLowerCase();

  const matched = allListings.filter((item) => {
    if (filters.type !== "all" && item.listingType !== filters.type) {
      return false;
    }
    if (catLower && item.categorySlug.toLowerCase() !== catLower) {
      return false;
    }
    if (subLower && item.subCategoryName.toLowerCase() !== subLower) {
      return false;
    }
    if (
      cityLower &&
      !item.locationCity.toLowerCase().includes(cityLower) &&
      !item.locationCountry.toLowerCase().includes(cityLower)
    ) {
      return false;
    }
    if (qLower) {
      const haystack =
        `${item.title} ${item.description} ${item.brand} ${item.categoryName} ${item.subCategoryName} ${item.gradeLevel}`.toLowerCase();
      if (!haystack.includes(qLower)) return false;
    }

    const displayMajor = getRoundedDisplayMajor(
      item.priceMinor,
      item.baseCurrency,
      displayCurrency
    );
    if (filters.minPrice !== undefined && displayMajor < effectiveMin) {
      return false;
    }
    if (filters.maxPrice !== undefined && displayMajor > effectiveMax) {
      return false;
    }
    return true;
  });

  const totalCount = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(Math.max(1, filters.page), totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = matched.slice(start, start + pageSize);

  const db = getDb();
  const orderedCategories = db
    ? (
        (db
          .prepare(
            "SELECT id, slug, name, description FROM categories ORDER BY sort_order ASC"
          )
          .all() as unknown as Array<{
          id: string;
          slug: string;
          name: string;
          description: string;
        }>) ?? []
      ).map((c) => ({
        id: String(c.id),
        slug: String(c.slug),
        name: String(c.name),
        description: String(c.description),
      }))
    : SEED_CATEGORIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description,
      }));

  const categoryGroups: CategoryListingGroupDTO[] = orderedCategories
    .map((cat) => ({
      categoryId: cat.id,
      categorySlug: cat.slug,
      categoryName: cat.name,
      categoryDescription: cat.description,
      items: matched.filter((item) => item.categorySlug === cat.slug),
    }))
    .filter((group) => group.items.length > 0);

  return {
    items: pageItems,
    categoryGroups,
    totalCount,
    page: safePage,
    pageSize,
    totalPages,
    appliedMinDisplayPrice: effectiveMin,
    appliedMaxDisplayPrice: Math.max(effectiveMin, effectiveMax),
    catalogMaxDisplayPrice: catalogMax,
  };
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
