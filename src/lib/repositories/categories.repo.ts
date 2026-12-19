import { getDb } from "@/lib/db/sqlite";
import { SEED_CATEGORIES, SEED_LISTINGS } from "@/lib/db/seed-data";
import type { CategoryDTO } from "@/lib/db/types";

interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  parent_id: string | null;
  image_url: string;
  description: string;
  sort_order: number;
  listing_count: number;
}

export function getAllCategories(): CategoryDTO[] {
  const db = getDb();
  if (!db) {
    return SEED_CATEGORIES.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      parentId: null,
      imageUrl: c.imageUrl,
      description: c.description,
      sortOrder: c.sortOrder,
      listingCount: SEED_LISTINGS.filter((l) => l.categoryId === c.id).length,
    }));
  }

  const rows = db
    .prepare(
      `
      SELECT c.*, COUNT(l.id) as listing_count
      FROM categories c
      LEFT JOIN listings l ON l.category_id = c.id AND l.status = 'active' AND l.is_hidden = 0
      GROUP BY c.id
      ORDER BY c.sort_order ASC
    `
    )
    .all() as unknown as CategoryRow[];

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    parentId: row.parent_id,
    imageUrl: row.image_url,
    description: row.description,
    sortOrder: row.sort_order,
    listingCount: Number(row.listing_count ?? 0),
  }));
}
