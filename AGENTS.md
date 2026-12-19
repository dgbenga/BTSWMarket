# BTSW Marketplace — Governing Engineering & Design Standards (`AGENTS.md`)

> **Project:** BTSW Marketplace (Working Name) — Two-Sided Global STEM Equipment & Science Kit Rental/Purchase Marketplace for Schools, Teachers, Parents & Vendors.
> **Tier:** Tier 3 — Advanced Production Marketplace
> **Reference Aesthetic & Motion Parity:** `https://gearup.market/` + `sample pictures/`

---

## 1. Mandatory Pre-Flight Grounding (Before Any Code Edit)

Before calling ANY code-modifying tool (`write_file`, `edit_file`, etc.), you MUST read the active files in `context/` and output the **Pre-Flight Grounding Card**:
1. **3 Governing Invariants Cited** from this `AGENTS.md`.
2. **Target Blast Radius** (exact files, functions, and lines to create/modify).
3. **Protected Working Surface ("DO NOT TOUCH")** (existing working routes/features that must remain untouched).
4. **Dev Quarantine Verification** (confirming zero test harnesses, token inspectors, or dev launchers leak into `HeaderNav` or `/`).

---

## 2. Core Design & Copy Invariants (Non-Negotiable)

1. **Single-Knob Global CSS Cascade:** All theme tokens (`--primary: #f76039`, `--background: #ffffff`, `--surface-dark: #1b1e21`, etc.) MUST live in `src/app/globals.css` under Tailwind CSS v4 `@theme` / `:root`. Hardcoded hex values or unmapped Tailwind utility colors (`bg-orange-500`) are strictly banned in components.
2. **Atomic Design & shadcn/ui Lock:** Build every interactive control on **shadcn/ui** + **Radix UI** primitives. Register every built component as `[ATOM]`, `[MOLECULE]`, or `[ORGANISM]` in `context/ui-registry.md` via `/imprint`.
3. **The Anti-Pill / Anti-Badge Law:** Never place decorative rounded pill chips or emoji tags above section headings (e.g., `[✨ OUR CATEGORIES]`). Headings rely on pure **Outfit** typographic hierarchy. Status/mode pills (`Rent`, `Buy`, `Requested`, `Ongoing`, `Completed`) are permitted strictly as functional data indicators on cards/filters.
4. **Typography & Monospace Quarantine:** Primary display font is **Outfit** (`700–900`); primary UI/body font is **Inter** (`400–700`). `font-mono` is strictly quarantined to literal code blocks or developer CLI views—never used on cards, headings, prices, buttons, or navigation.
5. **Human Copywriting & Copy Domain Isolation:** Every public label, CTA, and error message must pass the 12-Year-Old & School Principal Litmus Test. Ban internal engineering jargon (`BOLA`, `RLS`, `mutation`, `dispatch gate`, `SQLite`) and placeholder text (`Lorem ipsum`) from all user-facing UI.
6. **GearUp Animation & Motion Parity:** Replicate the exact lightweight CSS transitions and interactive feel of `gearup.market`:
   - Transparent-to-solid white sticky header (`transition: all 0.3s ease-out`)
   - Hero rotating highlight keyword (`STEM Kits` → `Lab Equipment` → `Science Labs`)
   - Use-case & category photo hover zoom (`scale(1.2)`, `0.3s ease-out` inside `overflow-hidden`)
   - Subtle button tactile lift (`scale(1.01)`)
   - Smooth rotating chevron FAQ accordions (`rotate-180`, `0.5s ease-in-out`)
   - Swiper carousels for testimonials & mobile spotlights
   - Route transition progress bar (`NProgress` / lightweight top bar)
7. **Dev Harness Quarantine:** Developer tools or token previews must live strictly under `src/app/(dev)/_workbench/` and NEVER appear in public navigation, footer, or `/`.

---

## 3. Architecture & Data Invariants

1. **SQLite-First, Supabase-Ready Repository Pattern:**
   - All database access MUST go through `src/lib/repositories/*` using **Drizzle ORM** backed by local **SQLite** (`data/btsw.db`) during local development and testing.
   - Schema uses UUIDv4 primary keys, ISO timestamps, and explicit `owner_id`, `buyer_id`, `vendor_id`, and `role` columns so migrating to **Supabase PostgreSQL + RLS + Auth + Storage** requires swapping only the repository/auth adapter—zero UI rewrites.
2. **Strict Role Separation (Zero-Trust BOLA/IDOR):**
   - Roles: `buyer` (Schools, Principals, Teachers, Parents, Procurement Officers), `vendor` (STEM Suppliers, Labs, Lending Schools), and `admin` (Platform Governance).
   - Every Server Action and API Route MUST verify session identity and resource ownership (`user.id === resource.ownerId || user.role === 'admin'`). Never trust client-supplied `userId` or `role`.
3. **Request-to-Book First, Payment-Ready Ledger:**
   - Bookings submit with `status = 'requested'` and zero mandatory upfront payment; a coordinator/vendor reaches out via Messages or contact details to confirm.
   - `transactions` and `escrow_ledger` tables are pre-modeled for future **Paystack (NGN)** and **Stripe (GBP/USD)** integration.
4. **Global Multi-Currency (`NGN`, `GBP`, `USD`):**
   - Store base prices in minor units (integer cents/kobo) + `base_currency`, and render via a centralized currency formatter supporting live switching between `₦ NGN`, `£ GBP`, and `$ USD`.
5. **Privacy, Cookies & Compliance:**
   - Include a Cookie Preference Center with granular categories and equal-weight **Accept All** / **Reject All** buttons gating analytics scripts.
   - Include self-serve **Download My Data** and **Delete Account** controls in Account Settings.
   - Keep Legal Imprint (registered company name, registration number, address) centralized in `src/config/site.ts`.
6. **Observability & PII Scrubbing:**
   - Wrap root layout and portal layouts in Error Boundaries wired to **Sentry** (`beforeSend` scrubbing passwords, emails, tokens, and phone numbers) and **Datadog RUM** hook points.

---

## 4. Workflow & Testing Gates

- **Vertical Slices:** Build one complete user-story slice at a time (UI + working interactive handlers + SQLite persistence + all 5 states: Default, Loading, Empty, Error, Edge).
- **Mandatory Stop & Test Gate:** After each feature slice (`tsc --noEmit` + build passing + `/imprint` updated), STOP COLD and output the **Feature Verification & Testing Handoff Card**. Never advance until the user confirms tests pass.
- **Circuit Breaker (`/recover`):** If a fix fails once, STOP and diagnose root cause before editing again.
- **Surgical Edits Only:** Declare Target Blast Radius and Protected Working Surface before every edit. Never rewrite working files wholesale.

---

## 5. Context File Index

Read before coding:
1. `context/project-overview.md`
2. `context/architecture.md`
3. `context/design.md`
4. `context/ui-tokens.md`
5. `context/ui-rules.md`
6. `context/ui-registry.md`
7. `context/code-standards.md`
8. `context/library-docs.md`
9. `context/build-plan.md`
10. `context/progress-tracker.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
