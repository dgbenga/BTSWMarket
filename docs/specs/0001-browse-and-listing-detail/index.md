# Spec 0001: Browse Marketplace (`/listings`), Listing Detail + Booking Modal (`/listings/[slug]`), & Interim Cart (`/cart`)

- **Status:** `Proposed — Cross-Model Hardened` (Awaiting Builder `"Proceed"` Gate)
- **Sprint:** Sprint 3.2
- **Cross-Model Audit:** Independent `Pro` Critic Pass Completed — 5 P0 Blockers & 6 P1 Edge Cases Resolved
- **External Credentials Needed:** None (100% local SQLite + Vercel serverless-safe seed fallback)

---

## 1. Requirement Ingestion & Traceability Matrix

| Detail ID | User / Reference Requirement | Implementation Target | Linked Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **D-3.2.1** | Browse page `/listings` synced to URL query params (`type`, `category`, `sub`, `city`, `q`, `minPrice`, `maxPrice`, `priceCurrency`, `page`) with safe `.safeParse()` & `firstParam()` normalization | `src/app/listings/page.tsx`, `src/lib/validations/listings.ts`, `searchListings()` in `listings.repo.ts` | `AC-1`, `AC-2`, `AC-3` |
| **D-3.2.2** | GearUp-style top cascading breadcrumb filter bar (`Location / Category / Sub-category`) sourcing facets from `getFilterFacets()`; changing `category` clears stale `sub`, and all filter edits reset `page=1` | `src/components/molecules/breadcrumb-filter-bar.tsx`, `getFilterFacets()` | `AC-2` |
| **D-3.2.3** | Left sidebar `Filters` card (`Clear all`, keyword input, collapsible `PRICE` dual-handle slider + `Min`/`Max` inputs) dynamically bounded to catalog ceiling and tagged with `priceCurrency` so switching `NGN`/`GBP`/`USD` never wipes results | `src/components/ui/slider.tsx`, `src/components/organisms/listings-filter-sidebar.tsx` | `AC-3` |
| **D-3.2.4** | Prominent segmented mode switcher above grid (`All \| Rent \| Buy`) + deterministic pagination (`ORDER BY l.is_featured DESC, l.created_at DESC, l.id ASC`, 9 kits/page across 14 idempotently synced kits) | `src/app/listings/page.tsx`, `src/components/molecules/listing-pagination.tsx`, `src/lib/db/sqlite.ts` | `AC-1`, `AC-4` |
| **D-3.2.5** | Purposeful Empty State when filters match 0 kits, offering 1-click `Reset All Filters` | `src/app/listings/page.tsx` | `AC-5` |
| **D-3.2.6** | Single Listing Detail `/listings/[slug]` (`pt-28` clearance below fixed `HeaderNav`, requires `status='active' AND is_hidden=0` or `notFound()`): image gallery (hides thumbnails when `images.length <= 1`), `SPECIFICATIONS` table, `DESCRIPTION`, privacy-safe `LOCATION` neighborhood card + external map link, and `SUPPLIER'S PROFILE` (`Send a message` working Inquiry Modal) | `src/app/listings/[slug]/page.tsx`, `src/components/molecules/listing-gallery.tsx`, `src/components/molecules/supplier-inquiry-modal.tsx` | `AC-6`, `AC-10` |
| **D-3.2.7** | Sticky right-hand `BookingPanel` (`lg:sticky lg:top-24`): multi-currency price, `BTSW Equipment Protection` window (`17:00 the day before` to `10:00 the day after`), **Pickup / Return Date-Range Modal** (`react-day-picker` v9.14 API, `z-[60]`, timezone-safe `src/lib/dates.ts`), quantity selector, working `Ask for availability` Inquiry Modal, `Add to Booking Cart`, and Urgent STEM Concierge WhatsApp/Phone banner | `src/lib/dates.ts`, `src/components/molecules/date-range-modal.tsx`, `src/components/organisms/booking-panel.tsx` | `AC-7`, `AC-8`, `AC-9`, `AC-10` |
| **D-3.2.8** | Dual-layer cart persistence (`btsw_cart_v1` compact tuple cookie + SQLite `cart_items` keyed by `sid`) + working `/cart` review & item-removal page so `HeaderNav` cart icon and `Go to Cart` CTA have zero 404s | `src/lib/repositories/cart.repo.ts`, `src/lib/actions/cart.ts`, `src/app/cart/page.tsx`, `src/app/layout.tsx` | `AC-9`, `AC-10` |

---

## 2. Hardened Data Contracts & Edge-Case Eliminations (From Cross-Model Audit)

### 2.1 Idempotent Catalog Seed Sync (`P0-1` Fix)
- Replace `seedIfEmpty()`'s early return on `categories.count > 0` with `syncSeedCatalog(db)` executing `INSERT OR IGNORE INTO users / categories / listings / workshops / reviews` for all 14 canonical `SEED_LISTINGS` (each carrying an explicit ISO `createdAt` timestamp).
- Existing `data/btsw.db` automatically upgrades from 8 → 14 listings on first load without dropping user/cart data, and errors are logged cleanly in non-production rather than silently disabling SQLite.
- Symmetric fallback implementations in `listings.repo.ts` for `searchListings()`, `getListingBySlug()`, `getListingById()`, and `getFilterFacets()` guarantee 1:1 behavior on Vercel Node 20.

### 2.2 Multi-Currency Price Filter Normalization (`P0-2` Fix)
- `ListingsFilterSchema` includes `priceCurrency: z.enum(["NGN", "GBP", "USD"]).optional()`.
- When evaluating `minPrice` / `maxPrice`, bounds are converted from `filter.priceCurrency ?? displayCurrency` into `displayCurrency` (comparing against rounded display major units matching `formatMoney()`). If `minPrice > maxPrice`, values are swapped gracefully.
- Slider maximum is computed dynamically from the highest active catalog price in `displayCurrency` rounded up to a clean step (so `$340` = `₦527,000` is never clipped).

### 2.3 Timezone-Immune Date Math (`P0-3` Fix — `src/lib/dates.ts`)
- Never call `.toISOString().slice(0, 10)` on `react-day-picker` local-midnight `Date` objects (which shifts Lagos `UTC+1` dates back 1 day). Always serialize via `date-fns` `format(date, "yyyy-MM-dd")`.
- `parseIsoDateToUtcMs(iso)`: strict `YYYY-MM-DD` split + `Date.UTC(y, m - 1, d)` round-trip verification (rejecting impossible calendar dates like `2026-02-31`).
- `calculateRentalDays(pickupIso, returnIso)`: `(returnUtcMs - pickupUtcMs) / 86_400_000` (exact night-based integer days, e.g. `Dec 20 → Dec 21 = 1 day`, bounded `1 <= days <= 365`, zero DST drift).
- Past-date check: client calendar disables `{ before: startOfToday() }`; server enforces `pickupUtcMs >= earliestGlobalTodayUtcMs()` (`UTC now - 14h`) so buyers in Lagos, London, and Austin never hit false timezone rejections while past dates are strictly rejected.

### 2.4 Compact Dual-Layer Cart & Single Source of Truth (`P0-4` Fix)
- Cookie `btsw_cart_v1` (`HttpOnly`, `SameSite=Lax`, `secure: Boolean(process.env.VERCEL)`, path `/`) stores compact JSON `{ sid: string, items: Array<[id, mode, qty, pickup?, return?]> }` capped at 15 distinct lines (`< 2.5KB` URL-encoded, safely under the 4KB browser limit).
- **Single Source of Truth:** `getCartSummary(displayCurrency)` reads `btsw_cart_v1` (falling back to SQLite `cart_items` by `sid` if present), writes changes through to SQLite `cart_items` when `db !== null`, filters out any inactive/hidden listing IDs, hydrates prices strictly on the server, and sets `HeaderNav` `cartCount = validItems.length`.
- **Merge & Stock Rules:**
  - `buy`: merges matching `listingId` (`newQty <= listing.quantityAvailable`).
  - `rent`: merges matching `(listingId, pickupDate, returnDate)`; validates combined quantity across overlapping dates `<= listing.quantityAvailable`.
- Calls `revalidatePath("/", "layout")` after add/remove/clear.

### 2.5 Zero Dead Buttons (`P0-5` Fix)
- **Working `/cart` Route (`src/app/cart/page.tsx`):** Displays hydrated booking cart items (kit photo, title, mode badge, rental dates & day count or buy quantity, server-calculated line subtotal & grand total, remove-item button, empty-cart state matching GearUp, and a clear banner/CTA leading into Sprint 3.4's Request-to-Book submission).
- **Working `SupplierInquiryModal` (`src/components/molecules/supplier-inquiry-modal.tsx`):** Triggered by both `Send a message` and `Ask for availability` (`z-[60]` Radix `Dialog` with `<Dialog.Title>` & `<Dialog.Description>`), validating sender name, school/organization, and question via Zod and offering instant pre-filled WhatsApp / email dispatch + confirmation state (ready to wire into `/dashboard/messages` in Sprint 3.5).

### 2.6 `react-day-picker` v9.14, Z-Index & 375px Mobile Safeguards (`P1-1..P1-6` Fixes)
- Override `.rdp-root` CSS variables in `src/app/globals.css` (`--rdp-accent-color: var(--primary); --rdp-accent-background-color: var(--primary-soft);`) so zero default blue styles leak.
- Use `p-4 sm:p-6` and responsive `--rdp-day-width: min(42px, calc((100vw - 64px) / 7))` inside `DateRangeModal` so all 7 weekday columns fit cleanly at `375px` mobile width with `44px` row touch height.
- Render all modal overlays/contents at `z-[60]` so an undismissed `CookieConsentBanner` (`z-50`) never covers active booking dialogs.
- Escape `%`, `_`, and `\` in SQLite `LIKE` search queries (`ESCAPE '\'`).

---

## 3. Numbered Acceptance Criteria (Hardened)

- **`AC-1` (Mode Switcher & URL Sync):** Navigating to `/listings` renders the 14-kit STEM catalog (`9` on Page 1, `5` on Page 2); clicking `All`, `Rent`, or `Buy` updates `?type=` and resets `page=1`.
- **`AC-2` (Cascading Filters & Hero/Mega-Menu Handshake):** Hero search (`q`, `city`, `type`) and Mega-Menu links pre-filter `/listings`; changing `Category` clears stale `Sub-category` and updates matching kits cleanly.
- **`AC-3` (Currency-Safe Price Filter):** Adjusting the `PRICE` slider or `Min`/`Max` inputs filters kits in the active currency (`NGN`, `GBP`, `USD`), includes `$340` / `₦527,000` kits within dynamic bounds, and switching navbar currency preserves the equivalent economic filter range instead of wiping results.
- **`AC-4` (Existing SQLite Upgrade & Deterministic Pagination):** Existing local `data/btsw.db` upgrades idempotently from 8 → 14 listings and paginates deterministically across `?page=1` and `?page=2` with zero duplicate or skipped kits.
- **`AC-5` (Empty State):** Filtering to 0 matches renders a clean empty state with a 1-click `Reset All Filters` button.
- **`AC-6` (Listing Detail Anatomy & 404 Guard):** Clicking any kit opens `/listings/[slug]` with `pt-28` header clearance, image gallery, `SPECIFICATIONS`, `DESCRIPTION`, privacy-safe `LOCATION` card, and verified `SUPPLIER'S PROFILE`; invalid or hidden slugs render `not-found.tsx`.
- **`AC-7` (Timezone-Safe Rental Date Modal):** On `Rent` kits, `Add to Booking Cart` stays disabled until a valid date range (`returnDate > pickupDate`, `1..365` days, no past dates) is applied in `DateRangeModal`, displaying exact selected dates (zero `UTC+1` off-by-one shift) and multi-day estimated total.
- **`AC-8` (Add to Cart, Dedup/Stock Guard & Working `/cart`):** Clicking `Add to Booking Cart` validates on the server, merges duplicates within stock limits, increments `HeaderNav` `cartCount`, and navigating to `/cart` displays the added items with working remove controls.
- **`AC-9` (Zero Dead CTAs):** Clicking `Send a message` or `Ask for availability` opens the accessible `SupplierInquiryModal` with validated inquiry submission & WhatsApp/email handoff.
- **`AC-10` (375px Mobile & Production Build):** At `375×812`, `/listings`, `/listings/[slug]` (including `DateRangeModal` 7-column calendar), and `/cart` have zero horizontal overflow, modals stack above the cookie banner (`z-[60]`), and `npx tsc --noEmit` + `npm run build` pass with 0 errors.
