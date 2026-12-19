# BTSW Marketplace — Verified Library Documentation Notes

> Verified against latest stable documentation during Kickoff (Stage 3 RAG & Docs Research Gate).

## 1. Next.js 16 (App Router) + React 19
- **Bundler:** Turbopack is default for dev and builds.
- **Async Request APIs:** `cookies()`, `headers()`, `params`, and `searchParams` are asynchronous (`await params`, `await searchParams`, `await cookies()`).
- **Server Actions:** Use `'use server'` actions paired with React 19 `useActionState` and `useFormStatus` for zero-boilerplate form validation and pending states.
- **Fonts:** Load `Outfit` and `Inter` via `next/font/google` in `src/app/layout.tsx`, attaching CSS variables `--font-outfit` and `--font-inter` to `<html>`.

## 2. Tailwind CSS v4 + shadcn/ui (Radix UI)
- **CSS-First Configuration:** No `tailwind.config.js` needed; define theme mappings directly inside `src/app/globals.css` using `@import "tailwindcss";` and `@theme inline { ... }`.
- **shadcn/ui:** Latest CLI (`npx shadcn@latest init`) generates React 19 + Tailwind v4 components using `data-slot` attributes and native Radix UI primitives (`Dialog`, `DropdownMenu`, `Accordion`, `Slider`, `Switch`, `Tabs`, `Select`, `Popover`).

## 3. Drizzle ORM + `better-sqlite3` (Local SQLite)
- Use `drizzle-orm/better-sqlite3` with `better-sqlite3` in `src/lib/db/index.ts`.
- Keep DB file at `data/btsw.db` (git-ignored) with WAL mode enabled (`sqlite.pragma('journal_mode = WAL')`) for concurrent reads during testing.
- Provide an idempotent seed script (`src/lib/db/seed.ts`) that populates 8 STEM categories, 18+ rich STEM equipment listings (Rent & Buy across NGN/GBP/USD), demo Buyer/School, Vendor/Lender, and Admin accounts, sample STEM workshops, and sample reviews.

## 4. Motion, Carousels & Date Range Picker
- **Swiper (`swiper/react`):** Powers the Testimonials carousel, Listing image thumbnail slider, and mobile spotlight carousels (exact parity with `gearup.market`).
- **Date Range Selection (`react-day-picker` v9 + `date-fns`):** Styled with our `--primary` (`#f76039`) circular range highlights inside a Radix `Dialog` modal (375px–400px centered modal with Cancel/Apply pills), gating `Add to Cart` / `Request Booking` on rental listings.
- **Icons (`lucide-react`):** Clean, consistent stroke icons across navigation, trust cards, dashboard sidebar, and status badges.
- **Route Progress (`nextjs-toploader` or CSS top bar):** Coral `#f76039` progress bar on route transitions matching GearUp's NProgress feel.

## 5. Observability
- **Sentry (`@sentry/nextjs`):** Configured with optional DSN (gracefully no-ops in local SQLite dev if `NEXT_PUBLIC_SENTRY_DSN` is unset) + strict `beforeSend` PII scrubber.
- **Datadog RUM (`@datadog/browser-rum`):** Lazy-loaded only when `NEXT_PUBLIC_DD_APPLICATION_ID` is set AND user has consented to analytics cookies.
