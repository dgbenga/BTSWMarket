import { z } from "zod";
import type { CurrencyCode } from "@/lib/currency";

export function firstParam(
  value: string | string[] | undefined
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function escapeLikePattern(raw: string): string {
  return raw.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

export const ListingsFilterSchema = z.object({
  type: z.enum(["all", "rent", "buy"]).catch("all"),
  category: z.string().trim().max(80).optional(),
  sub: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  minPrice: z.coerce.number().min(0).max(1_000_000_000).optional(),
  maxPrice: z.coerce.number().min(0).max(1_000_000_000).optional(),
  priceCurrency: z.enum(["NGN", "GBP", "USD"]).optional(),
  page: z.coerce.number().int().min(1).max(1000).catch(1),
});

export type ListingsFilterInput = {
  type: "all" | "rent" | "buy";
  category?: string;
  sub?: string;
  city?: string;
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  priceCurrency?: CurrencyCode;
  page: number;
};

export function parseListingsSearchParams(
  raw: Record<string, string | string[] | undefined>
): ListingsFilterInput {
  const normalized = {
    type: firstParam(raw.type) || "all",
    category: firstParam(raw.category) || undefined,
    sub: firstParam(raw.sub) || undefined,
    city: firstParam(raw.city) || undefined,
    q: firstParam(raw.q) || undefined,
    minPrice:
      firstParam(raw.minPrice) !== undefined && firstParam(raw.minPrice) !== ""
        ? firstParam(raw.minPrice)
        : undefined,
    maxPrice:
      firstParam(raw.maxPrice) !== undefined && firstParam(raw.maxPrice) !== ""
        ? firstParam(raw.maxPrice)
        : undefined,
    priceCurrency: firstParam(raw.priceCurrency) || undefined,
    page: firstParam(raw.page) || "1",
  };

  const parsed = ListingsFilterSchema.safeParse(normalized);
  if (!parsed.success) {
    return { type: "all", page: 1 };
  }

  const data = { ...parsed.data };
  if (
    data.minPrice !== undefined &&
    data.maxPrice !== undefined &&
    data.minPrice > data.maxPrice
  ) {
    const tmp = data.minPrice;
    data.minPrice = data.maxPrice;
    data.maxPrice = tmp;
  }
  return data;
}
