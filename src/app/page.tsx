import Link from "next/link";
import { cookies } from "next/headers";
import { HeroSection } from "@/components/organisms/hero-section";
import { TrustStrip } from "@/components/organisms/trust-strip";
import { PillarShowcase } from "@/components/organisms/pillar-showcase";
import { UseCaseBento } from "@/components/organisms/use-case-bento";
import { SpotlightBento } from "@/components/organisms/spotlight-bento";
import { WorkshopsSection } from "@/components/organisms/workshops-section";
import { TestimonialCarousel } from "@/components/organisms/testimonial-carousel";
import { DarkValueSpotlight } from "@/components/organisms/dark-value-spotlight";
import { FaqAccordion } from "@/components/organisms/faq-accordion";
import { CategoryTile } from "@/components/molecules/category-tile";
import { ListingCard } from "@/components/molecules/listing-card";
import { Button } from "@/components/ui/button";
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import { getAllCategories } from "@/lib/repositories/categories.repo";
import {
  getFeaturedListings,
  getMarketplaceStats,
  getWorkshops,
} from "@/lib/repositories/listings.repo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const displayCurrency: CurrencyCode = isValidCurrency(cookieVal)
    ? cookieVal
    : DEFAULT_CURRENCY;

  const stats = getMarketplaceStats();
  const categories = getAllCategories();
  const featuredListings = getFeaturedListings(6);
  const workshops = getWorkshops(4);

  return (
    <>
      {/* 1. Dark Full-Bleed Hero with Rotating Word & Dual-Mode Search */}
      <HeroSection stats={stats} />

      {/* 2. 4-Column Trust & Protection Strip */}
      <TrustStrip />

      {/* 3. All-in-One Interactive Pillar Showcase */}
      <PillarShowcase />

      {/* 4. Explore Our STEM Categories (4x2 Visual Grid) */}
      <section className="bg-surface-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Explore Our STEM Categories
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Browse classroom-ready instruments across every science and engineering
                discipline.
              </p>
            </div>
            <Button asChild variant="outlinePrimary" size="md">
              <Link href="/listings">Browse All Categories</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {categories.map((cat) => (
              <CategoryTile key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newly Listed STEM Kits (3x2 Live SQLite Grid) */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Newly Listed STEM Kits
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Verified science kits and lab instruments ready for school rental or purchase.
            </p>
          </div>
          <Button asChild variant="outlinePrimary" size="md">
            <Link href="/listings">See All Listings</Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              displayCurrency={displayCurrency}
            />
          ))}
        </div>
      </section>

      {/* 6. Use-Case / Purpose Bento Grid */}
      <UseCaseBento />

      {/* 7. Category Spotlight Bento (Tall Left + 2 Stacked Right) */}
      <SpotlightBento />

      {/* 8. STEM Lab Guides & Teacher Workshops */}
      <WorkshopsSection workshops={workshops} displayCurrency={displayCurrency} />

      {/* 9. Dark Testimonials Swiper Carousel */}
      <TestimonialCarousel />

      {/* 10. Dark 3-Slide Value-Prop Spotlight Card */}
      <DarkValueSpotlight />

      {/* 11. Frequently Asked Questions (2-Column Split Accordion) */}
      <FaqAccordion />
    </>
  );
}
