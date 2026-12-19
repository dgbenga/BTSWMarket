import crypto from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  CURRENCIES,
  convertMinorToMajor,
  formatMoney,
  type CurrencyCode,
} from "@/lib/currency";
import { calculateRentalDays, parseIsoDateToUtcMs } from "@/lib/dates";
import { getDb } from "@/lib/db/sqlite";
import type { CartLineItemDTO, CartSummaryDTO, ListingType } from "@/lib/db/types";
import { getListingById } from "@/lib/repositories/listings.repo";

export const CART_COOKIE_NAME = "btsw_cart_v1";
const MAX_CART_LINES = 15;

type CompactCartTuple = [
  listingId: string,
  mode: ListingType,
  quantity: number,
  pickupDate?: string,
  returnDate?: string,
];

interface CompactCartPayload {
  sid: string;
  items: CompactCartTuple[];
}

const CompactTupleSchema = z.tuple([
  z.string().min(1).max(64),
  z.enum(["rent", "buy"]),
  z.number().int().min(1).max(100),
  z.string().max(16).optional(),
  z.string().max(16).optional(),
]);

const CompactCartPayloadSchema = z.object({
  sid: z.string().min(8).max(64),
  items: z.array(CompactTupleSchema).max(MAX_CART_LINES),
});

export function buildCartLineKey(
  listingId: string,
  mode: ListingType,
  pickupDate?: string,
  returnDate?: string
): string {
  if (mode === "rent") {
    return `${listingId}::rent::${pickupDate ?? ""}::${returnDate ?? ""}`;
  }
  return `${listingId}::buy`;
}

export async function readCompactCartCookie(): Promise<CompactCartPayload> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(CART_COOKIE_NAME)?.value;
  if (!raw) {
    return { sid: crypto.randomUUID(), items: [] };
  }
  try {
    const parsed = JSON.parse(raw);
    const validated = CompactCartPayloadSchema.safeParse(parsed);
    if (validated.success) {
      return validated.data;
    }
  } catch {
    // Reset malformed cookie gracefully
  }
  return { sid: crypto.randomUUID(), items: [] };
}

export async function writeCompactCartCookie(
  payload: CompactCartPayload
): Promise<void> {
  const trimmed: CompactCartPayload = {
    sid: payload.sid,
    items: payload.items.slice(0, MAX_CART_LINES),
  };

  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE_NAME, JSON.stringify(trimmed), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: Boolean(process.env.VERCEL),
    maxAge: 60 * 60 * 24 * 30,
  });

  syncCartToSqlite(trimmed);
}

function syncCartToSqlite(payload: CompactCartPayload): void {
  const db = getDb();
  if (!db) return;
  try {
    const now = new Date().toISOString();
    db.prepare("DELETE FROM cart_items WHERE session_key = ?").run(payload.sid);
    const insert = db.prepare(`
      INSERT INTO cart_items (
        id, session_key, user_id, listing_id, mode, quantity, pickup_date, return_date, notes, created_at
      ) VALUES (?, ?, NULL, ?, ?, ?, ?, ?, NULL, ?)
    `);
    for (const [listingId, mode, qty, pickupDate, returnDate] of payload.items) {
      insert.run(
        crypto.randomUUID(),
        payload.sid,
        listingId,
        mode,
        qty,
        pickupDate ?? null,
        returnDate ?? null,
        now
      );
    }
  } catch {
    // Non-fatal if serverless SQLite /tmp resets mid-request; cookie remains authoritative
  }
}

function datesOverlap(
  aStart?: string,
  aEnd?: string,
  bStart?: string,
  bEnd?: string
): boolean {
  const as = parseIsoDateToUtcMs(aStart);
  const ae = parseIsoDateToUtcMs(aEnd);
  const bs = parseIsoDateToUtcMs(bStart);
  const be = parseIsoDateToUtcMs(bEnd);
  if (as === null || ae === null || bs === null || be === null) return false;
  return as < be && bs < ae;
}

export async function addItemToCartRepo(input: {
  listingId: string;
  mode: ListingType;
  quantity: number;
  pickupDate?: string;
  returnDate?: string;
}): Promise<{ ok: true; lineCount: number } | { ok: false; error: string }> {
  const listing = getListingById(input.listingId);
  if (!listing) {
    return {
      ok: false,
      error: "This STEM kit is no longer available.",
    };
  }
  if (listing.listingType !== input.mode) {
    return {
      ok: false,
      error: `This kit is listed for ${listing.listingType === "rent" ? "rental" : "purchase"} only.`,
    };
  }

  const current = await readCompactCartCookie();
  const targetKey = buildCartLineKey(
    input.listingId,
    input.mode,
    input.pickupDate,
    input.returnDate
  );

  // Check available stock across duplicate or overlapping lines
  let overlappingQty = input.quantity;
  for (const [id, mode, qty, pDate, rDate] of current.items) {
    if (id !== input.listingId) continue;
    if (input.mode === "buy" && mode === "buy") {
      overlappingQty += qty;
    } else if (
      input.mode === "rent" &&
      mode === "rent" &&
      datesOverlap(input.pickupDate, input.returnDate, pDate, rDate)
    ) {
      overlappingQty += qty;
    }
  }

  if (overlappingQty > listing.quantityAvailable) {
    return {
      ok: false,
      error: `Only ${listing.quantityAvailable} ${
        listing.quantityAvailable === 1 ? "unit is" : "units are"
      } available for those dates.`,
    };
  }

  let merged = false;
  const nextItems: CompactCartTuple[] = current.items.map((tuple) => {
    const existingKey = buildCartLineKey(tuple[0], tuple[1], tuple[3], tuple[4]);
    if (existingKey === targetKey) {
      merged = true;
      return [tuple[0], tuple[1], tuple[2] + input.quantity, tuple[3], tuple[4]];
    }
    return tuple;
  });

  if (!merged) {
    if (nextItems.length >= MAX_CART_LINES) {
      return {
        ok: false,
        error: `Your booking cart can hold up to ${MAX_CART_LINES} items at once. Please submit or remove an item first.`,
      };
    }
    nextItems.push(
      input.mode === "rent"
        ? [
            input.listingId,
            input.mode,
            input.quantity,
            input.pickupDate,
            input.returnDate,
          ]
        : [input.listingId, input.mode, input.quantity]
    );
  }

  await writeCompactCartCookie({ sid: current.sid, items: nextItems });
  return { ok: true, lineCount: nextItems.length };
}

export async function removeCartLineRepo(lineKey: string): Promise<void> {
  const current = await readCompactCartCookie();
  const filtered = current.items.filter(
    (t) => buildCartLineKey(t[0], t[1], t[3], t[4]) !== lineKey
  );
  await writeCompactCartCookie({ sid: current.sid, items: filtered });
}

export async function clearCartRepo(): Promise<void> {
  const current = await readCompactCartCookie();
  await writeCompactCartCookie({ sid: current.sid, items: [] });
}

function formatMajorDirect(amountMajor: number, currency: CurrencyCode): string {
  const meta = CURRENCIES[currency];
  const rounded =
    currency === "NGN"
      ? Math.round(amountMajor / 100) * 100
      : Math.round(amountMajor * 100) / 100;

  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: meta.code,
    minimumFractionDigits: currency === "NGN" ? 0 : 2,
    maximumFractionDigits: currency === "NGN" ? 0 : 2,
  }).format(rounded);
}

export async function getCartSummary(
  displayCurrency: CurrencyCode
): Promise<CartSummaryDTO> {
  const payload = await readCompactCartCookie();
  const hydrated: CartLineItemDTO[] = [];
  let grandTotalMajor = 0;
  let totalQty = 0;

  for (const [listingId, mode, qty, pickupDate, returnDate] of payload.items) {
    const listing = getListingById(listingId);
    if (!listing || listing.listingType !== mode) continue;

    const rentalDays =
      mode === "rent" ? (calculateRentalDays(pickupDate, returnDate) ?? 1) : 1;

    const rawUnitMajor = convertMinorToMajor(
      listing.priceMinor,
      listing.baseCurrency,
      displayCurrency
    );
    const unitRounded =
      displayCurrency === "NGN"
        ? Math.round(rawUnitMajor / 100) * 100
        : Math.round(rawUnitMajor * 100) / 100;

    const lineTotalMajor =
      mode === "rent" ? unitRounded * rentalDays * qty : unitRounded * qty;

    grandTotalMajor += lineTotalMajor;
    totalQty += qty;

    hydrated.push({
      lineKey: buildCartLineKey(listingId, mode, pickupDate, returnDate),
      listing,
      mode,
      quantity: qty,
      pickupDate,
      returnDate,
      rentalDays,
      unitDisplayFormatted: formatMoney(
        listing.priceMinor,
        listing.baseCurrency,
        displayCurrency
      ),
      lineTotalDisplayMajor: lineTotalMajor,
      lineTotalFormatted: formatMajorDirect(lineTotalMajor, displayCurrency),
    });
  }

  return {
    sessionId: payload.sid,
    items: hydrated,
    lineCount: hydrated.length,
    totalQuantity: totalQty,
    grandTotalDisplayMajor: grandTotalMajor,
    grandTotalFormatted: formatMajorDirect(grandTotalMajor, displayCurrency),
    displayCurrency,
  };
}
