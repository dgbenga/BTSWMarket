# BTSW Marketplace — UI Composition & Accessibility Rules

## 1. Atomic Design Hierarchy
Every UI file in `src/components/` MUST live in one of three strict tiers and be cataloged in `context/ui-registry.md`:
- **`src/components/atoms/`**: Indivisible shadcn/Radix primitives (`Button`, `Input`, `Label`, `Badge`, `Avatar`, `Switch`, `BrandLogo`, `CurrencyDisplay`, `StarRating`).
- **`src/components/molecules/`**: Focused compositions (`SearchBarDualMode`, `ListingCard`, `CategoryTile`, `TrustCard`, `StatMetricCard`, `DateRangeModal`, `BreadcrumbFilterBar`, `CurrencySwitcher`, `VerificationStepRow`).
- **`src/components/organisms/`**: Full page sections and interactive workspaces (`HeaderNav`, `MegaMenu`, `HeroSection`, `PillarShowcase`, `UseCaseBento`, `TestimonialCarousel`, `DarkValueSpotlight`, `FaqAccordion`, `Footer`, `PortalSidebar`, `BookingPanel`, `MessageThread`, `CookieConsentBanner`).

## 2. Hard Invariants
1. **No Raw Styled Div Buttons:** Never build clickable `<div onClick={...}>` for actions, dropdowns, modals, or switches. Always use `<button>` or Radix UI primitives (`Dialog`, `DropdownMenu`, `Accordion`, `Switch`, `Slider`).
2. **The Anti-Pill Law:** Zero decorative pill badges or emoji chips above section titles (`[✨ EXPLORE]`). Only use functional status pills (`Rent`, `Buy`, `Requested`, `Ongoing`, `Completed`, `Declined`).
3. **5-State Screen Contract:** Every data-driven screen MUST handle:
   - **Default** (populated live SQLite data)
   - **Loading** (clean skeleton shimmer matching layout geometry)
   - **Empty** (friendly STEM illustration + clear next-step CTA, matching GearUp's empty states)
   - **Error** (human-readable recovery message + Retry button)
   - **Edge Cases** (long equipment titles truncated cleanly with `line-clamp-2`, 0 reviews, out-of-stock / unavailable dates, unverified vendor banner).
4. **375px Mobile Responsiveness Floor:**
   - Zero horizontal overflow (`overflow-x-clip`).
   - Touch targets ≥ `44px × 44px` on mobile buttons, drawer triggers, and filter pills.
   - Desktop 4-col grids collapse to 2-col on mobile; 3-col listing grids collapse to 1-col; portal sidebar collapses into a slide-over drawer.
5. **Plain-English Human Copy:**
   - Replace technical terms with school-friendly language (e.g., `"Request Booking"` instead of `"Create Transaction Mutation"`, `"Account Verification"` instead of `"KYC Pipeline"`).
