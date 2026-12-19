# BTSW Marketplace — Design System & Animation Spec

> **Visual Reference:** Exact aesthetic, layout rhythm, and animation parity with `https://gearup.market/` and `sample pictures/` — adapted for STEM Equipment & Science Kits.
> **Color Lock:** Approved GearUp Coral Ember + Carbon (`#F76039` / `#1B1E21` / `#FFFFFF`), wired to single-knob CSS variables so the brand can re-theme instantaneously later.

---

## 1. Visual Atmosphere & Spatial Architecture
- **High-Contrast Editorial Rhythm:** Full-bleed dark hero (`#0A0A0A` / `#1B1E21`) transitioning cleanly into crisp white marketplace surfaces (`#FFFFFF`) and subtle neutral bands (`#FBFBFB`, `#FAFAFA`), anchored by dark spotlight/testimonial/footer sections (`#1B1E21`).
- **Flat, Border-Driven Precision:** Clean `1px` structural borders (`#DEDFE0`, `#E4E7EC`) rather than heavy drop shadows; soft ambient shadow (`0 2px 30px 0 rgba(18, 14, 6, 0.08)`) reserved exclusively for floating mega-menus, modals, and dropdown popovers.
- **Container & Section Rhythm:** Max content width `1440px` (`max-w-[1440px] mx-auto`), desktop section padding `96px 80px` (`py-24 px-20`), mobile section padding `56px 16px` (`py-14 px-4`).

---

## 2. Typography Hierarchy (Strict Monospace Quarantine)
- **Display / Headings:** `Outfit` (weights `700`, `800`, `900`).
  - Hero H1: `clamp(2.25rem, 4vw, 3.5rem)` (`56px` desktop), `line-height: 1.18`, `font-weight: 700`.
  - Section H2: `clamp(1.75rem, 2.5vw, 2.5rem)` (`40px` desktop), `font-weight: 700`.
  - Category / Card H3: `1.25rem` (`20px`), `font-weight: 800`.
- **Body / UI / Buttons:** `Inter` (weights `400`, `500`, `600`, `700`).
  - Base body: `1rem` (`16px`), `line-height: 1.5`.
  - Buttons & Pill Tabs: `0.875rem` (`14px`), `font-weight: 700`.
  - Metadata / Captions: `0.875rem` (`14px`), `--muted-foreground` (`#4B525A`).
- **Monospace Quarantine:** `font-mono` is strictly forbidden on all public UI, cards, prices, headings, and navigation.

---

## 3. Exact GearUp Animation & Micro-Interaction Spec

| Element | Animation Behavior | Timing & Easing |
| :--- | :--- | :--- |
| **Sticky Header** | Transparent over dark hero → solid `#FFFFFF` + `1px solid #DEDFE0` bottom border on scroll (`> 24px`) | `transition: background-color 300ms ease-out, border-color 300ms ease-out` |
| **Hero Rotating Word** | Cycles coral `#F76039` keyword: `STEM Kits` → `Lab Equipment` → `Science Labs` every `2.8s` with vertical fade-slide | `350ms cubic-bezier(0.22, 1, 0.36, 1)` |
| **Mega-Menu Dropdowns** | Smooth opacity + slight `translateY(6px → 0)` panel reveal on click/hover | `200ms ease-out` |
| **Primary / Pill Buttons** | Tactile hover lift `scale(1.01)` + slight brightness shift; disabled `opacity: 0.5` | `200ms ease-out` |
| **Use-Case & Category Bento Images** | Image scales `1.0 → 1.2` on parent card hover inside `overflow-hidden` container | `300ms ease-out` |
| **Listing Card Diagonal Arrow** | Diagonal `↗` arrow nudges `translate(2px, -2px)` on card hover | `200ms ease-out` |
| **All-in-One Pillar Tabs** | Active tab slides coral left accent bar + cross-fades right-side showcase visual | `300ms ease-out` |
| **Testimonials Carousel** | **Swiper** slide transition + coral pill pagination bullet expanding from `8px` circle to `28px` pill | `400ms ease-out` |
| **3-Slide Dark Value Spotlight** | Top-left progress bar indicators + cross-fade 4-panel visual & copy slides (auto-advance + click control) | `400ms ease-out` |
| **FAQ Accordions** | Smooth height expand/collapse + `+` / chevron `rotate-180` | `400ms ease-in-out` |
| **Mobile Navigation Drawer** | Slide-down / slide-out drawer (`translateX(100% → 0)`) | `350ms ease-out` |
| **Route Transitions** | Top `#F76039` slim progress indicator bar | Instant start → `250ms` settle |

---

## 4. Swappable Brand Logo Spec
- Component: `src/components/atoms/brand-logo.tsx`.
- Renders a bespoke, clean geometric interlocking STEM hex/flask mark in `--primary` (`#F76039`) alongside bold **BTSW** wordmark (`Outfit 800`), supporting `variant="light" | "dark"`.
- Designed for 10-second replacement when the user uploads their official SVG/PNG logo.

---

## 5. 111-System Screen Inventory (Mapped to GearUp Parity)

- `SCR-01: Public Landing & Conversion` (`/`) — Full GearUp 13-section storefront adapted for STEM.
- `SCR-02: Identity, Auth & Verification` (`/login`, `/signup`, `/verify`) — 50/50 split-screen black/white auth with role selector (`Buyer / School` vs `Vendor / Lender`) + Email/Password + Google OAuth + Email verification screen.
- `SCR-03: Browse Marketplace & Filters` (`/listings`) — Cascading `Location / Category / Sub-category` dropdown bar, left price-range slider, `All | Rent | Buy` pill switcher, 3-col grid, pagination.
- `SCR-04: Listing Detail & Request-to-Book` (`/listings/[slug]`) — Image gallery + Swiper thumbnails, Specs grid, Description, Location map preview, Lender profile + `Send a message`, sticky booking panel with Protection Window callout, **Pickup/Return Date-Range Modal** gating `Request Booking` / `Add to Cart`, and urgent STEM concierge banner.
- `SCR-05: Booking Cart & Request Summary` (`/cart`) — Review selected kits, rental dates/quantities, school contact note, and submit Booking Request (zero upfront payment).
- `SCR-06: Role-Scoped Portal Dashboard` (`/dashboard`) — Sidebar layout (`Dashboard`, `Transactions`, `Messages`, `Listings` [Vendor], `Categories`, `Wallet`, `Settings`, `Logout`), Verification Checklist progress card (0%→100%), 4 deal KPI cards.
- `SCR-07: Transactions / Bookings Manager` (`/dashboard/transactions`) — `Rent | Buy` toggle, status filter pills (`All`, `Requested`, `Accepted`, `Ongoing`, `Completed`, `Cancelled`, `Declined`), search, CSV export, status action buttons.
- `SCR-08: Vendor Listings & Creation` (`/dashboard/listings`, `/dashboard/listings/new`) — `Rent | Sell` tabs, `Hide All Listings` switch, list/grid toggle, full Create/Edit STEM Listing form.
- `SCR-09: Direct Messaging Inbox` (`/dashboard/messages`) — Split conversation list + live message thread linked to listings and booking requests.
- `SCR-10: Fiat Wallet & Payout Settings` (`/dashboard/wallet`, `/dashboard/settings/*`) — Fiat Balance + Escrow Balance (Stage-2 Paystack/Stripe ready, zero crypto), Bank Payout Preferences, Profile, Verification Docs, Account (Data Export & Delete Account), Help Center.
- `SCR-11: Admin Governance Console` (`/admin`) — Verification approval queue, booking request coordination queue, listing moderation, audit log.
- `SCR-12: Resilience, Privacy & Legal Hub` (`/legal/privacy`, `/legal/terms`, `/legal/cookies`, `error.tsx`, `not-found.tsx`).
