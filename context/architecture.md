# BTSW Marketplace — System Architecture & Data Model

> **Stage 1 Runtime:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + **Local SQLite (Drizzle ORM + `better-sqlite3`)**
> **Stage 2 Cloud Target:** **Supabase** (PostgreSQL + RLS + Auth + Storage + Realtime) + **Paystack (NGN)** + **Stripe (GBP/USD)** + **Upstash Redis**

---

## 1. System Topology (SQLite-First, Supabase-Ready)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       Next.js 16 App Router (BFF)                       │
│  Public Storefront (/, /listings, /listings/[slug], /cart, /legal/*)    │
│  Split Auth (/login, /signup, /verify)                                  │
│  Role-Scoped Portal (/dashboard, /transactions, /messages, /listings,   │
│                      /categories, /wallet, /settings, /admin)           │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ Server Components & Server Actions
                                │ (Zod Input Validation + BFF Session Guard)
┌───────────────────────────────▼─────────────────────────────────────────┐
│                 Repository & Service Abstraction Layer                  │
│  src/lib/repositories/                                                  │
│   ├── auth.repo.ts        (Email/Password + Google OAuth adapter seam)  │
│   ├── listings.repo.ts    (Search, filters, CRUD, multi-currency)       │
│   ├── bookings.repo.ts    (Request-to-Book lifecycle + future escrow)   │
│   ├── messages.repo.ts    (Buyer–Vendor–Admin conversation threads)     │
│   ├── verification.repo.ts(ID, Phone, Institution KYC checklist)        │
│   └── wallet.repo.ts      (Fiat balance & future Paystack/Stripe hooks) │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
          ┌─────────────────────┴─────────────────────┐
          ▼ (Phase 1–3 Local Testing)                 ▼ (Stage 2 Production Swap)
┌───────────────────────────┐               ┌───────────────────────────────────┐
│  SQLite (data/btsw.db)    │               │  Supabase (Postgres + RLS +       │
│  Drizzle ORM + Seed Data  │               │  Supabase Auth + Storage +        │
│  HTTP-only Signed Cookie  │               │  Realtime) + Paystack / Stripe    │
└───────────────────────────┘               └───────────────────────────────────┘
```

### Why This Architecture Prevents Rewrites
- **Zero SQL in UI Components:** React components only call Server Actions or typed repository functions.
- **Postgres-Compatible Schema:** All primary keys are `UUIDv4` strings (`crypto.randomUUID()`), monetary amounts are stored as integers in minor units (`price_minor`, `base_currency`), and every user-owned table carries explicit `owner_id` / `buyer_id` / `vendor_id` columns matching future Supabase RLS policies.
- **Swappable Auth Seam:** Local SQLite testing uses signed HTTP-only BFF session cookies (`scrypt` password hashing) plus quick demo-role credentials for testing `buyer`, `vendor`, and `admin` flows. When connecting Supabase later, only `src/lib/auth/session.ts` swaps to `@supabase/ssr`.

---

## 2. Database Schema (Drizzle SQLite → Supabase Postgres Parity)

### Core Tables
1. **`users`**
   - `id` (TEXT PK UUIDv4), `email` (UNIQUE), `username` (UNIQUE), `full_name`, `institution_name` (nullable for parents), `password_hash`, `role` (`'buyer' | 'vendor' | 'admin'`), `avatar_url`, `phone`, `city`, `country`, `email_verified` (BOOLEAN), `preferred_currency` (`'NGN' | 'GBP' | 'USD'`), `created_at`, `updated_at`.
2. **`verifications`**
   - `id` (UUIDv4), `user_id` (FK → `users.id`), `id_doc_status` (`'pending' | 'submitted' | 'verified' | 'rejected'`), `phone_status`, `institution_face_status`, `id_doc_ref`, `notes`, `reviewed_by` (FK → `users.id`), `updated_at`.
   - *Derived progress:* `0%`, `33%`, `66%`, `100%` (matches GearUp's dashboard checklist).
3. **`categories`**
   - `id` (UUIDv4), `slug` (UNIQUE), `name`, `parent_id` (nullable FK → `categories.id` for sub-categories), `image_url`, `description`, `sort_order`.
4. **`listings`**
   - `id` (UUIDv4), `slug` (UNIQUE), `vendor_id` (FK → `users.id`), `title`, `description`, `listing_type` (`'rent' | 'buy'`), `category_id` (FK → `categories.id`), `sub_category_id` (nullable FK), `price_minor` (INTEGER — per day for rent, unit price for buy), `base_currency` (`'NGN' | 'GBP' | 'USD'`), `quantity_available` (INTEGER), `brand`, `grade_level` (e.g., `Primary`, `Secondary / High School`, `University`), `subject_area`, `condition` (`'New' | 'Like New' | 'Lab Tested'`), `location_city`, `location_country`, `location_address`, `latitude`, `longitude`, `images_json` (TEXT JSON array), `specs_json` (TEXT JSON key-value map), `is_hidden` (BOOLEAN), `is_featured` (BOOLEAN), `status` (`'active' | 'paused' | 'archived'`), `created_at`, `updated_at`.
5. **`favorites`**
   - `id` (UUIDv4), `user_id` (FK), `listing_id` (FK), `created_at` (UNIQUE on `user_id, listing_id`).
6. **`cart_items`**
   - `id` (UUIDv4), `user_id` (FK — or guest session token before login), `listing_id` (FK), `mode` (`'rent' | 'buy'`), `quantity` (INTEGER), `pickup_date` (ISO date, nullable for buy), `return_date` (ISO date, nullable for buy), `notes`, `created_at`.
7. **`bookings`** (Transactions — Request-to-Book now, Payment-Ready)
   - `id` (UUIDv4), `reference_code` (UNIQUE, e.g., `BTSW-2026-0041`), `buyer_id` (FK → `users.id`), `vendor_id` (FK → `users.id`), `listing_id` (FK → `listings.id`), `mode` (`'rent' | 'buy'`), `quantity`, `pickup_date`, `return_date`, `rental_days`, `total_minor` (INTEGER), `currency` (`'NGN' | 'GBP' | 'USD'`), `status` (`'requested' | 'accepted' | 'ongoing' | 'completed' | 'cancelled' | 'declined'`), `payment_status` (`'unpaid_request' | 'pending_escrow' | 'held_in_escrow' | 'released' | 'refunded'`), `payment_provider` (nullable: `'paystack' | 'stripe' | 'offline_invoice'`), `buyer_notes`, `contact_phone`, `school_name`, `created_at`, `updated_at`.
8. **`conversations` & `messages`**
   - `conversations`: `id` (UUIDv4), `listing_id` (nullable FK), `booking_id` (nullable FK), `buyer_id` (FK), `vendor_id` (FK), `last_message_at`, `created_at`.
   - `messages`: `id` (UUIDv4), `conversation_id` (FK), `sender_id` (FK), `body` (TEXT), `read_at` (nullable ISO timestamp), `created_at`.
9. **`wallet_accounts` & `escrow_ledger`** (Fiat-Only, Stage-2 Payment-Ready)
   - `wallet_accounts`: `id`, `user_id` (UNIQUE FK), `currency`, `available_minor` (INTEGER, default 0), `escrow_minor` (INTEGER, default 0), `payout_bank_name`, `payout_account_number`, `payout_account_name`, `updated_at`.
   - `escrow_ledger`: `id`, `wallet_id`, `booking_id`, `entry_type` (`'deposit' | 'escrow_hold' | 'escrow_release' | 'withdrawal'`), `amount_minor`, `currency`, `status`, `created_at`.
10. **`courses_guides`** (Optional STEM Lab Guides / Teacher Workshops)
    - `id`, `slug`, `title`, `format` (`'Lab Guide' | 'Live Workshop'`), `instructor_name`, `instructor_avatar`, `rating`, `price_minor`, `base_currency`, `thumbnail_url`, `created_at`.
11. **`reviews`**
    - `id`, `booking_id`, `listing_id`, `reviewer_id`, `reviewee_id`, `rating` (1–5), `comment`, `created_at`.
12. **`audit_logs`**
    - `id`, `actor_id`, `action`, `target_type`, `target_id`, `metadata_json`, `created_at`.

### Future Supabase Row-Level Security (RLS) Policy Blueprint
When migrating to Supabase, enable RLS on every table with:
- `listings`: Public `SELECT` where `status = 'active' AND is_hidden = false`; `INSERT/UPDATE/DELETE` where `auth.uid() = vendor_id OR jwt_role() = 'admin'`.
- `bookings`: `SELECT/UPDATE` where `auth.uid() IN (buyer_id, vendor_id) OR jwt_role() = 'admin'`.
- `messages`: `SELECT/INSERT` only for conversation participants (`buyer_id`, `vendor_id`) or `admin`.
- `wallet_accounts`: `SELECT/UPDATE` where `auth.uid() = user_id OR jwt_role() = 'admin'`.

---

## 3. Global Multi-Currency Engine (`src/lib/currency.ts`)

- Supported currencies: **`NGN` (`₦`)**, **`GBP` (`£`)**, **`USD` (`$`)**.
- Stored in minor units (kobo / pence / cents) to prevent floating-point rounding bugs.
- Reference conversion rates stored in a centralized config (`src/config/currencies.ts`), swappable to a live FX endpoint in Stage 2.
- Selected currency persisted via cookie (`btsw_currency`) so Server Components render the exact chosen currency on first paint with zero hydration mismatch.

---

## 4. Observability, Security & Evergreen Auto-Updates

- **Error Tracking (Sentry):** Root `src/app/error.tsx` and `src/app/global-error.tsx` + Sentry SDK hook points with `beforeSend` scrubbing `password`, `email`, `phone`, `authorization`, and `cookie` headers.
- **APM / RUM (Datadog):** Lightweight RUM initializer gated behind user Cookie Consent (`analytics: true`) so zero tracking scripts fire before opt-in.
- **Evergreen Auto-Updates:** `.github/dependabot.yml` configured for weekly npm dependency & security patch PRs with lockfile integrity.

---

## 5. Two-Stage Evolution Roadmap

| Capability | Stage 1: Local SQLite & MVP Launch | Stage 2: Cloud Scale & Online Payments |
| :--- | :--- | :--- |
| **Database** | Local SQLite (`data/btsw.db`) via Drizzle ORM | Supabase PostgreSQL with RLS + Read Replicas |
| **Authentication** | BFF signed HTTP-only cookies + Email/Password + Google seam | Supabase Auth (Email + Google OAuth + MFA for Admins) |
| **File Storage** | Local `/public/uploads` & curated STEM seed assets | Supabase Storage buckets with signed URLs |
| **Messaging** | SQLite threads with fast polling / optimistic updates | Supabase Realtime WebSocket channels |
| **Payments** | Request-to-Book (`unpaid_request`) + offline invoice/coordination | Paystack (NGN) + Stripe (GBP/USD) Escrow Checkout & Payouts |
| **Caching** | Next.js 16 `'use cache'` & revalidation tags | Upstash Redis for high-volume search & FX rates |
