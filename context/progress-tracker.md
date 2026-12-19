# BTSW Marketplace — Progress Tracker & Decisions Log

## Phase & Milestone Status

| Phase / Sprint | Deliverable | Status |
| :--- | :--- | :--- |
| **Phase 1** | Forensic Reference Audit, 4-Pillar Discovery, Stack Approval & Tier 3 Context Suite | `COMPLETED` |
| **Phase 2 (Milestone 1)** | Next.js 16 + Tailwind v4 + shadcn/ui + SQLite/Drizzle Schema & Seed + Master App Shell (`HeaderNav`, `Footer`, `CookieConsentBanner`, Multi-Currency) | `COMPLETED` |
| **Sprint 3.1** | Public Landing Page (`/`) — All 13 GearUp-parity STEM sections & animations | `COMPLETED` |
| **Sprint 3.2** | Browse Marketplace (`/listings`) & Listing Detail + Date-Range Booking Modal (`/listings/[slug]`) | `ARCHITECTED` |
| **Sprint 3.3** | Split-Screen Auth (`/login`, `/signup`, `/verify`) + Role-Scoped Portal Shell & Dashboard (`/dashboard`) | `PENDING` |
| **Sprint 3.4** | Booking Cart (`/cart`), Request-to-Book Submission & Transactions Manager (`/dashboard/transactions`) | `PENDING` |
| **Sprint 3.5** | Vendor Listings Manager (`/dashboard/listings`, `/new`) & Direct Messaging (`/dashboard/messages`) | `PENDING` |
| **Sprint 3.6** | Verification Flow, Fiat Wallet, Settings (DSAR) & Admin Console (`/admin`) | `PENDING` |
| **Phase 4** | Production Hardening, CWV/Mobile/Security Audit & Supabase Migration Runbook | `PENDING` |
| **Phase 5** | Brand Logo/RC Cutover, Supabase + Paystack/Stripe Live Connection & Launch | `PENDING` |
| **Phase 6** | Formal Handover & Post-Launch Ops | `PENDING` |

---

## Architectural Decisions Log

| Date | Decision | Rationale |
| :--- | :--- | :--- |
| 2026-12-18 | **Working Name & Swappable Logo:** Use `BTSW Marketplace` with a clean geometric `<BrandLogo />` Atom | User will supply final brand name & logo later; single component swap updates entire app |
| 2026-12-18 | **Exact GearUp Palette via Single-Knob CSS:** Lock `#F76039` / `#1B1E21` / `#FFFFFF` in `globals.css` | Matches reference 1:1 while allowing 1-line re-theming later |
| 2026-12-18 | **Separate Roles (`buyer`, `vendor`, `admin`)** | Cleaner institutional separation between Schools/Parents and STEM Suppliers |
| 2026-12-18 | **Request-to-Book First, Payment-Ready Schema** | Schools/parents book without upfront payment and coordinate via chat/outreach; `bookings` & `escrow_ledger` ready for Stage-2 Paystack/Stripe |
| 2026-12-18 | **SQLite-First (Drizzle ORM), Supabase-Ready Repository Pattern** | Enables instant local frontend + full-stack testing with zero external keys; clean adapter seam for Supabase Postgres/Auth later |
| 2026-12-18 | **Global Multi-Currency (`NGN`, `GBP`, `USD`) + Cookie Consent (`YES`)** | Supports global school procurement and regional privacy compliance (NDPC/GDPR/CCPA) |
