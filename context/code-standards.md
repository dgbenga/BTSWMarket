# BTSW Marketplace — Code & Security Standards

## 1. Zero-Trust Authorization (Anti-BOLA / Anti-IDOR)
- Every Server Action and Route Handler MUST begin by resolving the authenticated user via `getCurrentSession()` from the server-side signed HTTP-only cookie.
- NEVER trust `userId`, `vendorId`, `buyerId`, or `role` passed in request bodies or query parameters.
- Enforce explicit ownership checks on every mutation:
  - Listing edit/delete/hide: `session.user.id === listing.vendorId || session.user.role === 'admin'`.
  - Booking status transition: Buyer may `cancel` their own `requested` booking; Vendor may `accept`, `decline`, `mark ongoing`, or `complete` bookings on their own listings; Admin may moderate any booking.
  - Messages: Only participants (`conversation.buyerId` or `conversation.vendorId`) or `admin` may read/post.
  - Wallet & Payout Settings: Strictly `session.user.id === wallet.userId`.

## 2. Input Validation (Zod Everywhere)
- Validate 100% of form submissions, URL search params, and API payloads with **Zod** schemas in `src/lib/validations/`.
- Return typed, plain-English field error messages (never raw SQL or stack traces) to the UI.
- Enforce date integrity on rentals: `pickupDate >= today`, `returnDate > pickupDate`, `quantity >= 1 && quantity <= listing.quantityAvailable`.

## 3. Clean Data-Access Boundaries (SQLite → Supabase Seam)
- UI components (`src/components/`, `src/app/**/page.tsx`) MUST NEVER import Drizzle or SQLite directly.
- All queries and mutations flow through `src/lib/repositories/*.repo.ts` returning plain serializable DTOs.
- All prices are stored and calculated in integer minor units (`priceMinor`) and formatted only at the presentation layer via `formatCurrency()`.

## 4. Privacy, Cookies & PII Scrubbing
- Analytics / Datadog RUM scripts MUST NOT initialize unless `cookieConsent.analytics === true`.
- Sentry `beforeSend` MUST strip `email`, `phone`, `password`, `accountNumber`, and auth cookies from error payloads and breadcrumbs.
- Never log passwords, session secrets, or bank account numbers in `console.log` or server logs.
- Implement DSAR endpoints in Account Settings:
  - `Export My Data` → downloads a clean JSON bundle of the user's profile, listings, bookings, and messages.
  - `Delete Account` → requires explicit confirmation, anonymizes/removes PII, and clears session cookies.

## 5. TypeScript & Zero-Placeholder Discipline
- `strict: true` in `tsconfig.json`. Zero `any` in application logic.
- Zero `// TODO` comments, zero empty `catch {}` blocks, zero dead buttons.
- Every vertical slice must pass `npx tsc --noEmit` and `npm run build` before entering the Stop & Test Gate.

## 6. Non-Destructive Surgical Modification Law
- Before any edit, declare **Target Blast Radius** and **Protected Working Surface ("DO NOT TOUCH")**.
- Never rewrite a working file wholesale when a localized edit suffices.
- If a bug fix fails once, STOP immediately and run `/recover`.
