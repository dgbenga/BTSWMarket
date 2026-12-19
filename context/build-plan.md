# BTSW Marketplace — Complete 6-Phase Build Plan & Wireframe Spec

---

## Hierarchical Sitemap

- **Public Storefront (`(public)`):**
  - `/` — Landing Page (13 GearUp-parity sections adapted for STEM)
  - `/listings` — Browse & Filter Marketplace (`All | Rent | Buy`)
  - `/listings/[slug]` — Listing Detail, Specs, Protection Window, Date-Range Modal & Request-to-Book
  - `/cart` — Booking Cart & Request Submission (Zero Upfront Payment)
  - `/workshops` — STEM Lab Guides & Teacher Workshops (optional adapted Courses section)
  - `/legal/privacy`, `/legal/terms`, `/legal/cookies` — Trust, Privacy & Cookie Center
- **Split-Screen Auth (`(auth)`):**
  - `/login` — Email/Password + Google OAuth + Quick Demo Role Switcher (Local SQLite dev)
  - `/signup` — Separate Role Signup (`School / Buyer` vs `STEM Vendor / Lender`)
  - `/verify` — Email Verification Confirmation Screen
- **Authenticated Portal (`(portal)`):**
  - `/dashboard` — Role-scoped Overview (Verification Checklist + 4 Deal KPIs + `+ Create a Listing` for Vendors)
  - `/dashboard/transactions` — Rent/Buy Booking Requests with Status Filters (`All`, `Requested`, `Accepted`, `Ongoing`, `Completed`, `Cancelled`, `Declined`) + CSV Export
  - `/dashboard/messages` — Live Buyer–Vendor–Admin Chat Inbox
  - `/dashboard/listings` & `/dashboard/listings/new` — Vendor Inventory Manager (`Rent | Sell`, `Hide All`, List/Grid view, Create/Edit Listing)
  - `/dashboard/categories` — Visual STEM Categories Explorer with Live Counts
  - `/dashboard/wallet` — Fiat Wallet & Escrow Balance (Stage-2 Paystack/Stripe ready, zero crypto)
  - `/dashboard/settings` — Sub-tabs: `Payments`, `Profile`, `Verification`, `Account` (Export Data / Delete Account), `Help Center`
- **Admin Governance (`/admin`):**
  - Verification approval queue, Booking coordination queue, Listing moderation, Audit logs.

---

## Complete 6-Phase Production & Delivery Lifecycle

### Phase 1: Discovery & Context Architecture — `COMPLETED`
- Forensic audit of `https://gearup.market/` and 23 screenshots in `sample pictures/`.
- All 4 Discovery Pillars + Tech Stack approved (Next.js 16 + Tailwind v4 + shadcn/ui + SQLite-first → Supabase-ready).
- Full Tier 3 Context Suite & multi-IDE shims locked.

### Phase 2: Upfront Foundation (The Shell & SQLite Engine) — `MILESTONE 1`
- Initialize Next.js 16 (App Router, TypeScript, Tailwind v4) + shadcn/ui (Radix UI) + `lucide-react` + `swiper` + `react-day-picker` + `zod` + `drizzle-orm` + `better-sqlite3`.
- Configure `src/app/globals.css` with exact GearUp single-knob CSS variables (`#F76039`, `#1B1E21`, `#FFFFFF`) and `Outfit` + `Inter` fonts via `next/font/google`.
- Build Drizzle SQLite schema (`src/lib/db/schema.ts`), repository layer (`src/lib/repositories/*`), and rich idempotent STEM seed script (`src/lib/db/seed.ts` — 8 categories, 18+ STEM kits, 3 demo roles).
- Build Master Public App Shell: `HeaderNav` (sticky transparent-to-white + 3-column Mega-Menus + Currency Switcher `NGN/GBP/USD` + Cart badge + Account CTA), `Footer` (dark 7-col directory + Legal Imprint), `CookieConsentBanner` (equal-weight Accept/Reject), Root Error Boundary (`error.tsx`, `not-found.tsx`), and Route Progress Bar.
- **Dev Quarantine Enforced:** Zero dev harnesses in `HeaderNav` or `/`.
- **Stop & Test Gate** before starting Phase 3.

### Phase 3: Methodical Layered Sprints (Working Vertical Slices)
Each slice delivers full UI + interactive handlers + SQLite persistence + all 5 states + **Stop & Test Gate**:
- **Sprint 3.1 — Public Landing Page (`/`):** All 13 GearUp-parity sections adapted for STEM with exact animations: Dark Hero + Rotating Coral Keyword + `Rent | Buy` Tabbed Search + 3 Stats, 4-Card Trust Strip, Interactive All-in-One Pillar Tabs, 4×2 STEM Categories Grid, Newly Listed STEM Kits Grid (live SQLite + multi-currency + favorite toggle), Asymmetric Use-Case Bento (`scale(1.2)` hover zoom), Spotlight Category Bento, STEM Workshops/Guides Row, Dark Swiper Testimonial Carousel, 3-Slide Dark Value-Prop Spotlight, 2-Col FAQ Accordion, and Footer.
- **Sprint 3.2 — Browse Marketplace (`/listings`) & Listing Detail (`/listings/[slug]`):** URL-synced cascading `Location / Category / Sub-category` dropdowns, left Price Range Slider, segmented `All | Rent | Buy` toggle, pagination; Detail page with Swiper image gallery, Specs Grid, Description, Location card, Vendor Profile + `Send a message`, Sticky Booking Panel with Protection Window, **Pickup/Return Date-Range Modal** gating `Add to Cart` / `Request Booking`, and Urgent STEM Concierge banner.
- **Sprint 3.3 — Split-Screen Auth (`/login`, `/signup`, `/verify`) & Role-Scoped Portal Shell:** 50/50 Black/White auth with separate **Buyer / School** vs **Vendor / Lender** signup, Email/Password + Google OAuth seam, signed HTTP-only BFF sessions, and Portal Sidebar (`Dashboard`, `Transactions`, `Messages`, `Listings`, `Categories`, `Wallet`, `Settings`).
- **Sprint 3.4 — Booking Cart (`/cart`), Request-to-Book Flow & Transactions (`/dashboard/transactions`):** Full cart review, Request-to-Book submission (zero upfront payment, saves to SQLite as `requested`, auto-creates conversation thread with vendor), Transactions manager with `Rent | Buy` toggle, status pills, search, CSV export, and Vendor Accept/Decline/Ongoing/Complete actions.
- **Sprint 3.5 — Vendor Listings Manager (`/dashboard/listings` + `/new`) & Direct Messaging (`/dashboard/messages`):** Create/edit/hide STEM equipment listings (gated by verification status with clear checklist prompt), list/grid view toggle, and live Buyer–Vendor messaging inbox.
- **Sprint 3.6 — Verification Checklist, Fiat Wallet, Settings (DSAR) & Admin Console (`/admin`):** 3-step verification flow (ID/School ID, Phone, Institution check), Fiat Wallet + Escrow ledger display (Stage-2 Paystack/Stripe ready), Payout Preferences, Account Export/Delete (DSAR), and Admin approval/coordination console.

### Phase 4: Production Hardening & Supabase Migration Prep
- Core Web Vitals audit (LCP < 2.5s, 0 CLS), 375px mobile audit, zero-trust BOLA/IDOR audit, Sentry PII scrubbing verification, `.github/dependabot.yml`, and Supabase Postgres/Auth adapter guide (`docs/runbooks/supabase-migration.md`).

### Phase 5: Brand Launch & Live Cutover
- Swap in final official logo & registered company RC details, connect Supabase & Paystack/Stripe keys, verify `npm run build`, DNS/SSL, OpenGraph cards.

### Phase 6: Formal Handover & Post-Launch Ops
- Repo handover, environment vault checklist, admin walkthrough guide, live Sentry/Datadog monitoring verification.
