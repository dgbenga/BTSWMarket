# Rationale 0001: Architectural Decisions for Browse, Listing Detail & Interim Cart

## 1. URL Search Params With Explicit `priceCurrency` Tagging
- **Decision:** Keep all `/listings` filter criteria (`type`, `category`, `sub`, `city`, `q`, `minPrice`, `maxPrice`, `priceCurrency`, `page`) in URL query parameters, normalized via `firstParam()` and `.safeParse()`.
- **Why:** Prevents tampered URLs from crashing SSR, and tagging `priceCurrency` prevents a user switching `NGN → GBP` in `HeaderNav` from having `minPrice=10000` misinterpreted as `£10,000` (wiping all results). Dynamic catalog-ceiling slider bounds also ensure higher-ticket apparatus (`$340` / `₦527,000`) are never clipped.

## 2. Idempotent `INSERT OR IGNORE` Seed Sync Over `seedIfEmpty()`
- **Decision:** Sync canonical `SEED_LISTINGS` via `INSERT OR IGNORE` with explicit `createdAt` timestamps and `ORDER BY l.is_featured DESC, l.created_at DESC, l.id ASC`.
- **Why:** Ensures existing local `data/btsw.db` files automatically receive new seed listings (8 → 14) without wiping local bookings/carts, and guarantees deterministic pagination across SQLite and Vercel serverless fallback.

## 3. Pure UTC-Day Calendar Arithmetic (`src/lib/dates.ts`)
- **Decision:** Format `react-day-picker` dates strictly with local `format(date, "yyyy-MM-dd")` and compute night-based rental duration using `(Date.UTC(y2,m2,d2) - Date.UTC(y1,m1,d1)) / 86_400_000`.
- **Why:** Calling `.toISOString()` on local-midnight dates shifts `UTC+1` (Lagos) backward by 1 calendar day, and naive local-millisecond division drifts by 1 hour across UK/US DST transitions.

## 4. Compact Tuple Cookie (`btsw_cart_v1`) + Working `/cart` & Inquiry Modal
- **Decision:** Store compact `[listingId, mode, qty, pickup?, return?]` tuples + `sid` in `btsw_cart_v1` (`< 2.5KB` encoded), reconcile with SQLite `cart_items` by `sid`, hydrate prices strictly on the server, and ship a working `/cart` review page + `SupplierInquiryModal` right inside Sprint 3.2.
- **Why:** Eliminates 4KB cookie truncation, keeps Vercel serverless and local SQLite 100% consistent, and ensures zero buttons (`Cart`, `Go to Cart`, `Send a message`, `Ask for availability`) lead to 404s before Sprints 3.4–3.5 are built.
