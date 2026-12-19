import type { CurrencyCode } from "@/lib/currency";

export type UserRole = "buyer" | "vendor" | "admin";
export type ListingType = "rent" | "buy";
export type BookingStatus =
  | "requested"
  | "accepted"
  | "ongoing"
  | "completed"
  | "cancelled"
  | "declined";

export interface CategoryDTO {
  id: string;
  slug: string;
  name: string;
  parentId: string | null;
  imageUrl: string;
  description: string;
  sortOrder: number;
  listingCount?: number;
}

export interface ListingDTO {
  id: string;
  slug: string;
  vendorId: string;
  vendorName: string;
  vendorUsername: string;
  vendorAvatar: string | null;
  vendorCity: string;
  vendorCountry: string;
  vendorVerified: boolean;
  reviewCount: number;
  averageRating: number;
  title: string;
  description: string;
  listingType: ListingType;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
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
  isHidden: boolean;
  isFeatured: boolean;
  status: string;
  createdAt: string;
}

export interface WorkshopDTO {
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
}

export interface MarketplaceStatsDTO {
  verifiedMembers: number;
  activeListings: number;
  averageRating: string;
}
