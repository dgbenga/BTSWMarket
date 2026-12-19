# BTSW Marketplace — Living Atomic UI Registry

> Updated via `/imprint` immediately after building each component. All components consume CSS variables from `src/app/globals.css`.

## `[ATOM]` Primitives
| Component | Path | Base Primitive | Status |
| :--- | :--- | :--- | :--- |
| `BrandLogo` | `src/components/atoms/brand-logo.tsx` | Custom SVG Flask Mark + Outfit Wordmark (Swappable) | `IMPRINTED` (Phase 2) |
| `Button` | `src/components/ui/button.tsx` | shadcn/ui + Radix Slot (`primary`, `outlinePrimary`, `dark`, `light`, `outline`, `ghost`, `destructive`) | `IMPRINTED` (Phase 2) |
| `Input` | `src/components/ui/input.tsx` | shadcn/ui Input | `IMPRINTED` (Phase 2) |
| `Badge` | `src/components/ui/badge.tsx` | Functional status/mode tags (`rent`, `buy`, `neutral`, `success`, `warning`, `destructive`) | `IMPRINTED` (Phase 2) |
| `CurrencyDisplay` | `src/components/atoms/currency-display.tsx` | Multi-currency NGN/GBP/USD formatter | `IMPRINTED` (Phase 2) |
| `RouteProgressBar` | `src/components/atoms/route-progress-bar.tsx` | Top coral route transition progress bar | `IMPRINTED` (Phase 2) |
| `StarRating` | `src/components/atoms/star-rating.tsx` | Lucide Star (`#FEC84B` / `#D9D9D9`) | `IMPRINTED` (Sprint 3.1) |
| `Slider` | `src/components/ui/slider.tsx` | Radix `@radix-ui/react-slider` dual-handle price range slider | `IMPRINTED` (Sprint 3.2) |

## `[MOLECULE]` Compositions
| Component | Path | Composed Of | Status |
| :--- | :--- | :--- | :--- |
| `CurrencySwitcher` | `src/components/molecules/currency-switcher.tsx` | Radix DropdownMenu + `setDisplayCurrencyAction` cookie | `IMPRINTED` (Phase 2) |
| `ListingCard` | `src/components/molecules/listing-card.tsx` | Thumbnail + Mode Tag + Favorite Star + Title `↗` + Multi-Currency Price + Vendor Avatar | `IMPRINTED` (Sprint 3.1) |
| `CategoryTile` | `src/components/molecules/category-tile.tsx` | Photo + Outfit H3 + Live Kit Count + Rotated Arrow | `IMPRINTED` (Sprint 3.1) |
| `BreadcrumbFilterBar` | `src/components/molecules/breadcrumb-filter-bar.tsx` | Cascading `Location / Category / Sub-category` filter bar | `IMPRINTED` (Sprint 3.2) |
| `ListingPagination` | `src/components/molecules/listing-pagination.tsx` | `Previous` + numbered page pills + `Next` preserving query params | `IMPRINTED` (Sprint 3.2) |
| `ListingGallery` | `src/components/molecules/listing-gallery.tsx` | 16:10 hero frame + mode badge + conditional thumbnail switcher | `IMPRINTED` (Sprint 3.2) |
| `DateRangeModal` | `src/components/molecules/date-range-modal.tsx` | `z-[60]` Radix Dialog + `react-day-picker` v9 range calendar + timezone-safe date math | `IMPRINTED` (Sprint 3.2) |
| `SupplierInquiryModal` | `src/components/molecules/supplier-inquiry-modal.tsx` | `z-[60]` Radix Dialog + Zod inquiry form + WhatsApp/email handoff | `IMPRINTED` (Sprint 3.2) |
| `SupplierMessageTrigger` | `src/components/molecules/supplier-message-trigger.tsx` | `Send a Message` trigger wrapping `SupplierInquiryModal` | `IMPRINTED` (Sprint 3.2) |
| `StatMetricCard` | `src/components/molecules/stat-metric-card.tsx` | Icon Circle + Label + Count + Delta | Planned (Sprint 3.3) |

## `[ORGANISM]` Sections & Workspaces
| Component | Path | Purpose | Status |
| :--- | :--- | :--- | :--- |
| `HeaderNav` | `src/components/organisms/header-nav.tsx` | Sticky transparent-to-white navbar + Hover-Safe 4 Mega-Menus + Currency + Live Cart Badge + Account | `IMPRINTED` (Sprint 3.1) |
| `HeroSection` | `src/components/organisms/hero-section.tsx` | Dark full-bleed hero + rotating coral keyword + `Rent \| Buy` tabbed search + 3 stats | `IMPRINTED` (Phase 2) |
| `TrustStrip` | `src/components/organisms/trust-strip.tsx` | 4-column school protection & verification cards | `IMPRINTED` (Sprint 3.1) |
| `PillarShowcase` | `src/components/organisms/pillar-showcase.tsx` | Interactive Rent/Buy/List/Workshops vertical tabs + cross-fade visual | `IMPRINTED` (Sprint 3.1) |
| `UseCaseBento` | `src/components/organisms/use-case-bento.tsx` | Asymmetric STEM use-case bento grid with `scale(1.2)` hover zoom | `IMPRINTED` (Sprint 3.1) |
| `SpotlightBento` | `src/components/organisms/spotlight-bento.tsx` | Tall-left + 2-stacked-right category spotlight bento | `IMPRINTED` (Sprint 3.1) |
| `WorkshopsSection` | `src/components/organisms/workshops-section.tsx` | 4-column STEM Lab Guides & Workshops strip from SQLite | `IMPRINTED` (Sprint 3.1) |
| `TestimonialCarousel` | `src/components/organisms/testimonial-carousel.tsx` | Dark Swiper carousel with coral pill pagination bullets | `IMPRINTED` (Sprint 3.1) |
| `DarkValueSpotlight` | `src/components/organisms/dark-value-spotlight.tsx` | 3-slide dark feature card with top-left progress bars + 4-panel photos | `IMPRINTED` (Sprint 3.1) |
| `FaqAccordion` | `src/components/organisms/faq-accordion.tsx` | 2-col Radix Accordion FAQ with smooth `rotate-180` chevrons | `IMPRINTED` (Sprint 3.1) |
| `ListingsFilterSidebar` | `src/components/organisms/listings-filter-sidebar.tsx` | Keyword + Currency-aware dual-handle Price Slider + mobile collapsible filter card | `IMPRINTED` (Sprint 3.2) |
| `BookingPanel` | `src/components/organisms/booking-panel.tsx` | Sticky detail booking card + Protection callout + DateRangeModal + Quantity + Urgent Concierge | `IMPRINTED` (Sprint 3.2) |
| `CartItemsView` | `src/components/organisms/cart-items-view.tsx` | Hydrated booking cart items list, remove/clear handlers & Request-to-Book summary rail | `IMPRINTED` (Sprint 3.2) |
| `Footer` | `src/components/organisms/footer.tsx` | Dark `#1B1E21` 5-col directory + Legal Imprint + Bottom links | `IMPRINTED` (Phase 2) |
| `CookieConsentBanner` | `src/components/organisms/cookie-consent-banner.tsx` | Equal-weight Accept All / Reject All + Radix Dialog granular Switch preferences | `IMPRINTED` (Phase 2) |
| `PortalSidebar` | `src/components/organisms/portal-sidebar.tsx` | Role-scoped left rail | Planned (Sprint 3.3) |
| `MessageThread` | `src/components/organisms/message-thread.tsx` | Split inbox + live SQLite messaging | Planned (Sprint 3.5) |
