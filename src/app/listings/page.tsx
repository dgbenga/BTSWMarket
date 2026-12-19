import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, FlaskConical, RotateCcw } from "lucide-react";
import { BreadcrumbFilterBar } from "@/components/molecules/breadcrumb-filter-bar";
import { ListingCard } from "@/components/molecules/listing-card";
import { ListingPagination } from "@/components/molecules/listing-pagination";
import { ListingsFilterSidebar } from "@/components/organisms/listings-filter-sidebar";
import { Button } from "@/components/ui/button";
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import {
  getFilterFacets,
  searchListings,
} from "@/lib/repositories/listings.repo";
import { cn } from "@/lib/utils";
import { parseListingsSearchParams } from "@/lib/validations/listings";

export const dynamic = "force-dynamic";

function buildModeTabHref(
  rawSearchParams: Record<string, string | string[] | undefined>,
  targetMode: "all" | "rent" | "buy"
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(rawSearchParams)) {
    if (k === "type" || k === "page" || v === undefined) continue;
    const val = Array.isArray(v) ? v[0] : v;
    if (val) params.set(k, val);
  }
  if (targetMode !== "all") {
    params.set("type", targetMode);
  }
  const qs = params.toString();
  return qs ? `/listings?${qs}` : "/listings";
}

function buildCategoryFocusHref(
  rawSearchParams: Record<string, string | string[] | undefined>,
  categorySlug: string
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(rawSearchParams)) {
    if (k === "category" || k === "sub" || k === "page" || v === undefined) continue;
    const val = Array.isArray(v) ? v[0] : v;
    if (val) params.set(k, val);
  }
  params.set("category", categorySlug);
  return `/listings?${params.toString()}`;
}

export default async function ListingsBrowsePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const filters = parseListingsSearchParams(resolvedParams);

  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const displayCurrency: CurrencyCode = isValidCurrency(cookieVal)
    ? cookieVal
    : DEFAULT_CURRENCY;

  const facets = getFilterFacets(displayCurrency);
  const results = searchListings(filters, displayCurrency, 9);
  const isGroupedByAllCategories = !filters.category;

  const hasActiveFilters = Boolean(
    filters.type !== "all" ||
      filters.category ||
      filters.sub ||
      filters.city ||
      filters.q ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 lg:px-16">
      {/* GearUp Cascading Location / Category / Sub-category Bar */}
      <BreadcrumbFilterBar
        facets={facets}
        selectedCity={filters.city}
        selectedCategory={filters.category}
        selectedSub={filters.sub}
      />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Filter Rail */}
        <div className="lg:col-span-3">
          <ListingsFilterSidebar
            displayCurrency={displayCurrency}
            catalogMaxPrice={results.catalogMaxDisplayPrice}
            appliedMinPrice={results.appliedMinDisplayPrice}
            appliedMaxPrice={results.appliedMaxDisplayPrice}
            initialQuery={filters.q}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Right Catalog Workspace */}
        <div className="lg:col-span-9">
          {/* Top Toolbar: Segmented All | Rent | Buy Switcher + Result Count */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div
              role="navigation"
              aria-label="Filter by acquisition mode"
              className="inline-flex rounded-full border border-border bg-surface-subtle p-1"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "rent", label: "Rent" },
                  { id: "buy", label: "Buy" },
                ] as const
              ).map((tab) => {
                const isActive = filters.type === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={buildModeTabHref(resolvedParams, tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-10 items-center justify-center rounded-full px-6 text-sm font-bold transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            <p className="text-sm font-medium text-muted-foreground">
              {isGroupedByAllCategories ? (
                <>
                  Showing all{" "}
                  <span className="font-bold text-foreground">
                    {results.totalCount}
                  </span>{" "}
                  verified STEM {results.totalCount === 1 ? "kit" : "kits"} across{" "}
                  <span className="font-bold text-foreground">
                    {results.categoryGroups.length}
                  </span>{" "}
                  {results.categoryGroups.length === 1 ? "category" : "categories"}
                </>
              ) : (
                <>
                  Showing{" "}
                  <span className="font-bold text-foreground">
                    {results.items.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-foreground">
                    {results.totalCount}
                  </span>{" "}
                  verified STEM {results.totalCount === 1 ? "kit" : "kits"}
                </>
              )}
            </p>
          </div>

          {/* Quick Jump Category Anchor Strip (when viewing All Categories) */}
          {isGroupedByAllCategories && results.categoryGroups.length > 1 ? (
            <nav
              aria-label="Jump to STEM category section"
              className="mt-5 flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5"
            >
              {results.categoryGroups.map((group) => (
                <a
                  key={group.categorySlug}
                  href={`#section-${group.categorySlug}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-primary-soft hover:text-primary-text"
                >
                  <span>{group.categoryName}</span>
                  <span className="rounded-full bg-surface-subtle px-1.5 py-0.5 text-[11px] text-muted-foreground">
                    {group.items.length}
                  </span>
                </a>
              ))}
            </nav>
          ) : null}

          {/* Main Results Area */}
          {results.totalCount > 0 ? (
            isGroupedByAllCategories ? (
              <div className="mt-8 space-y-14">
                {results.categoryGroups.map((group, idx) => (
                  <section
                    key={group.categoryId}
                    id={`section-${group.categorySlug}`}
                    className={cn(
                      "scroll-mt-28",
                      idx > 0 && "border-t border-border-subtle pt-12"
                    )}
                  >
                    <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                          {group.categoryName}
                        </h2>
                        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                          {group.categoryDescription}
                        </p>
                      </div>

                      <Link
                        href={buildCategoryFocusHref(
                          resolvedParams,
                          group.categorySlug
                        )}
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary-text hover:underline"
                      >
                        <span>
                          Only {group.categoryName} ({group.items.length})
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                      {group.items.map((item) => (
                        <ListingCard
                          key={item.id}
                          listing={item}
                          displayCurrency={displayCurrency}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {results.items.map((item) => (
                    <ListingCard
                      key={item.id}
                      listing={item}
                      displayCurrency={displayCurrency}
                    />
                  ))}
                </div>

                <ListingPagination
                  currentPage={results.page}
                  totalPages={results.totalPages}
                  rawSearchParams={resolvedParams}
                />
              </>
            )
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-subtle px-6 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
                <FlaskConical className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
                No matching STEM kits found
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Try broadening your price range, switching between Rent and Buy, or
                clearing your active location and category filters.
              </p>
              <div className="mt-6">
                <Button asChild variant="primary" size="md">
                  <Link href="/listings">
                    <RotateCcw className="h-4 w-4" />
                    Reset All Filters
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
