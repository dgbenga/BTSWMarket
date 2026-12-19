# BTSW Marketplace — Project Overview & UX Research

> **Working Name:** BTSW Marketplace (placeholder until final brand name & logo are supplied)
> **Domain:** Two-Sided Global Marketplace for Schools, Teachers, Parents & STEM Vendors to **Rent and Buy STEM Equipment & Science Kits**
> **Reference Parity:** `https://gearup.market/` + 23 authenticated portal screenshots in `sample pictures/`

---

## 1. Product Mission & Core Value Proposition

Schools, STEM coordinators, teachers, and parents frequently struggle to source specialized, expensive STEM instruments (microscopes, robotics kits, 3D printers, chemistry & physics apparatus) for short-term science fairs, term labs, or permanent lab upgrades—while STEM vendors and well-equipped institutions hold underutilized kits.

**BTSW Marketplace** solves this with a trusted, two-sided **Rent & Buy** marketplace:
- **Open Discovery:** Anyone can search and filter verified STEM kits by location, subject category, sub-category, acquisition mode (`All | Rent | Buy`), and budget across **NGN (₦)**, **GBP (£)**, and **USD ($)**.
- **Frictionless Request-to-Book:** Schools and parents submit a booking request (selecting pickup/return dates for rentals or quantity for purchases) **without mandatory upfront payment**—then chat directly with the verified vendor or platform coordinator to confirm availability, delivery, and invoicing.
- **Verified Two-Sided Supply:** Approved STEM vendors and lending institutions list kits, manage availability, respond to booking requests, and track deals through a clean dashboard—architected to seamlessly turn on online escrow payouts (Paystack/Stripe) in Stage 2.

---

## 2. Target Audience, Demographic & Tech Literacy Audit

| Persona | Role | Age / Tech Literacy | Core Goals (JTBD) | Key Friction Points |
| :--- | :--- | :--- | :--- | :--- |
| **Mrs. Adeola (School Principal / Bursar)** | `buyer` | 38–60 / Moderate (desktop + WhatsApp) | Equip a science lab for WAEC/IGCSE/STEM week without blowing annual capex; get clear paperwork & trusted suppliers | Fear of unverified sellers, upfront online card limits, confusing checkout jargon |
| **Mr. Tunde (STEM / Science Teacher)** | `buyer` | 25–45 / Moderate–High (mobile + laptop) | Rent 15 robotics or microscope kits for a 2-week class unit; verify exact kit specs & age suitability | Hard to compare kit contents, unclear pickup/return dates, slow supplier replies |
| **Sarah (STEM Parent / Homeschooler)** | `buyer` | 30–48 / Moderate (mobile-first) | Rent or buy safe, age-appropriate coding/chemistry kits for home learning | High retail cost of kits kids outgrow in 1 month; safety & completeness concerns |
| **EduTech Labs Ltd. (STEM Vendor / Lending School)** | `vendor` | 25–55 / Moderate–High | Monetize idle lab inventory, list kits for rent or sale, track incoming booking requests cleanly | Fear of damaged/unreturned kits, disorganized WhatsApp inquiries, no deal status tracking |
| **BTSW Operations Admin** | `admin` | 25–45 / High | Verify school/vendor IDs, moderate listings, follow up on new booking requests to close deals | Lack of centralized verification & booking queue |

**Cognitive Load Policy:**
- Maximum **1 primary CTA per viewport**.
- Plain-English labels everywhere (12-year-old & School Principal litmus test).
- **Jakob's Law Pattern Mapping:**
  - **Airbnb / GearUp** dual-mode tabbed search bar (`Rent | Buy`) + date-range booking modal.
  - **GearUp** cascading breadcrumb filters (`Location / Category / Sub-category`) + segmented `All | Rent | Buy` toggle.
  - **Linear / Stripe** clean left-rail dashboard navigation (`Dashboard`, `Transactions`, `Messages`, `Listings`, `Categories`, `Wallet`, `Settings`).

---

## 3. Verbatim Human Copy Vault (Anti-Slop Standard)

- **Hero H1:** `The Marketplace For Schools to Rent, Buy & Share [STEM Kits | Lab Equipment | Science Labs]`
- **Hero Subheadline:** `Rent or buy verified STEM equipment and science kits for your school, classroom, or home—with zero upfront payment required to request a booking.`
- **Search Placeholders:** Keyword: `Try e.g. Compound Microscope, Arduino Kit...` | Location: `Choose a city`
- **Trust Strip:**
  1. `Verified Suppliers Only` — Every vendor and lending school completes ID & institution checks before listing.
  2. `Zero-Pressure Booking` — Reserve dates or request a purchase online; a coordinator reaches out to confirm.
  3. `Equipment Protection` — Clear condition checklists and rental coverage windows protect every lab kit.
  4. `Quality Inspection` — Optional pre-delivery check ensures every kit arrives complete and classroom-ready.
- **Urgent Concierge Banner:** `Need STEM Kits Urgently for a Science Fair or Exam? Reach out and our team will source it for you.`

---

## 4. Core STEM Category Taxonomy (8 Primary Categories)

1. **Robotics & Coding** (LEGO Spike, Arduino, Raspberry Pi, Micro:bit, Rover Kits)
2. **Microscopes & Optics** (Compound Microscopes, Digital Microscopes, Prepared Slides, Optical Benches)
3. **Chemistry Lab Kits** (Titration Sets, Molecular Models, Glassware Bundles, pH & Sensor Kits)
4. **Physics Apparatus** (Optics & Prisms, Electricity & Magnetism Boards, Mechanics & Pulleys, Oscilloscopes)
5. **3D Printers & Makerspace** (FDM 3D Printers, Filament Bundles, Laser Cutters, Soldering Stations)
6. **Biology & Anatomy Models** (Human Skeletons, Torso Models, Dissection Kits, Plant & Cell Models)
7. **Electronics & Engineering** (Breadboard Kits, Multimeters, Drone STEM Kits, IoT Sensor Packs)
8. **Renewable Energy Kits** (Solar Car Kits, Wind Turbine Models, Fuel Cell & Hydro Demos)

*(Plus optional **STEM Lab Guides & Workshops** section adapted from GearUp's Courses strip.)*

---

## 5. 100% Requirement Ingestion & Traceability Matrix

| ID | User Requirement / Constraint | Implementation Target | Acceptance Criterion |
| :--- | :--- | :--- | :--- |
| **D-1** | Website for schools to buy and rent STEM equipment & science kits | Public storefront (`/`, `/listings`, `/listings/[slug]`) + Buyer/Vendor portals | Both `Rent` and `Buy` modes work end-to-end across search, filters, detail, cart, and bookings |
| **D-2** | Visual, layout, and animation parity with `https://gearup.market/` and `sample pictures/` | `src/app/globals.css`, `HeaderNav`, Hero, Trust Strip, Pillar Tabs, Category Grid, Bento Grids, Swiper Testimonials, Dark 3-Slide Spotlight, FAQ Accordion, Split Auth, Sidebar Portal | All sections, transitions (`0.3s` header, `scale(1.2)` hover zoom, rotating hero word, rotating FAQ chevrons, Swiper) match reference |
| **D-3** | Working name **BTSW Marketplace**; placeholder beautiful logo (swappable later) | `src/components/atoms/brand-logo.tsx`, `src/config/site.ts` | Clean geometric mark + wordmark; single file swap replaces logo globally |
| **D-4** | Exact GearUp color palette (`#F76039` Coral, `#1B1E21` Carbon, `#FFFFFF` Light) via single-knob CSS variables | `src/app/globals.css` (`@theme` + `:root`) | Changing `--primary` in `globals.css` re-themes every button, tab, and link |
| **D-5** | Two-sided marketplace (people/vendors list kits for rent or sale) | Vendor portal (`/dashboard/listings`, `/dashboard/listings/new`) | Verified vendors can create, edit, hide/unhide, and manage Rent & Buy listings |
| **D-6** | Separate roles: **Buyers/Schools**, **Vendors/Lenders**, **Platform Admins** | Auth role selection at `/signup`, RBAC guards in repositories & middleware | Role-scoped dashboards, navigation, and Server Action authorization |
| **D-7** | Email + Password (with email verification) + Continue with Google sign-in | `/login`, `/signup`, `/verify`, `src/lib/auth/` | Local SQLite auth works immediately + Google OAuth button wired for Supabase/OAuth hookup |
| **D-8** | Open browsing; sign-in to chat/book; verification checklist before listing/finalizing rentals | `/dashboard` verification card + `/dashboard/settings/verification` | Unverified users see progress bar (ID, Phone, Institution check) and clear gating prompts |
| **D-9** | Request-to-Book journey (book online without upfront payment; coordinator/seller reaches out to confirm) + in-app messaging | `/listings/[slug]` booking modal, `/cart` booking request submission, `/dashboard/messages`, `/dashboard/transactions` | Booking saves to SQLite as `requested`, notifies vendor/admin, opens chat thread—no payment wall |
| **D-10** | Global multi-currency (`₦ NGN`, `£ GBP`, `$ USD`) | `src/lib/currency.ts` + Header currency switcher | All prices convert cleanly and persist selected currency |
| **D-11** | Cookie Consent Banner (YES) with equal-weight Accept All / Reject All & granular settings | `src/components/organisms/cookie-consent-banner.tsx` + `/legal/cookies` | Persists preference in cookie/storage; blocks analytics until opted in |
| **D-12** | Registered business legal imprint + DSAR self-serve data export/account deletion | `src/config/site.ts`, Footer, `/legal/*`, `/dashboard/settings/account` | Legal imprint rendered in footer & booking summaries; users can export JSON or delete account |
| **D-13** | Front end + local **SQLite** for testing now; architecture ready for **Supabase** & **Paystack/Stripe** later | `src/lib/db/` (Drizzle + SQLite) + `src/lib/repositories/` | Zero external keys needed to run & test every CRUD flow locally; clean adapter seam for Supabase |
