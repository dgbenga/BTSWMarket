import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { StarRating } from "@/components/atoms/star-rating";
import { ListingGallery } from "@/components/molecules/listing-gallery";
import { SupplierMessageTrigger } from "@/components/molecules/supplier-message-trigger";
import { BookingPanel } from "@/components/organisms/booking-panel";
import { SITE_CONFIG } from "@/config/site";
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import { getListingBySlug } from "@/lib/repositories/listings.repo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) {
    return { title: `Kit Not Found — ${SITE_CONFIG.name}` };
  }
  return {
    title: `${listing.title} — ${SITE_CONFIG.name}`,
    description: listing.description,
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) {
    notFound();
  }

  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const displayCurrency: CurrencyCode = isValidCurrency(cookieVal)
    ? cookieVal
    : DEFAULT_CURRENCY;

  const specEntries = Object.entries({
    Brand: listing.brand,
    "Grade Level": listing.gradeLevel,
    Condition: listing.condition,
    ...listing.specs,
  });

  const mapsQuery = encodeURIComponent(
    `${listing.locationAddress}, ${listing.locationCity}, ${listing.locationCountry}`
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-24 sm:px-8 lg:px-16">
      {/* Top Back Bar (GearUp Circular Back Button) */}
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/listings"
          aria-label="Back to all STEM listings"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-surface-subtle"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground sm:text-sm">
          <Link href="/listings" className="hover:text-primary-text">
            Marketplace
          </Link>{" "}
          <span className="mx-1.5">/</span>
          <Link
            href={`/listings?category=${listing.categorySlug}`}
            className="hover:text-primary-text"
          >
            {listing.categoryName}
          </Link>{" "}
          <span className="mx-1.5">/</span>
          <span className="font-semibold text-foreground">{listing.subCategoryName}</span>
        </nav>
      </div>

      {/* 2-Column GearUp Detail Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Gallery, Specs, Description, Location, Supplier Profile */}
        <div className="space-y-10 lg:col-span-7">
          <ListingGallery
            images={listing.images}
            title={listing.title}
            listingType={listing.listingType}
          />

          {/* SPECIFICATIONS */}
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Specifications
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {specEntries.map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-border-subtle pb-3"
                >
                  <dt className="text-xs font-semibold text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* DESCRIPTION */}
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Description
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground sm:text-base">
              {listing.description}
            </p>
          </section>

          {/* LOCATION (Privacy-Safe Neighborhood Card + Map Link) */}
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Location
            </h2>
            <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface-subtle p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-foreground">
                    {listing.locationCity}, {listing.locationCountry}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {listing.locationAddress}
                  </p>
                  <p className="mt-1 text-xs text-subtle-foreground">
                    Exact lab pickup or school courier handoff shared upon booking
                    confirmation.
                  </p>
                </div>
              </div>

              <a
                href={`https://www.openstreetmap.org/search?query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-4 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary-text"
              >
                <span>View Area Map</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          {/* SUPPLIER'S PROFILE (GearUp Lender's Profile Parity) */}
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
              Supplier&apos;s Profile
            </h2>
            <div className="mt-5 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-dark text-base font-bold text-on-dark">
                  {listing.vendorAvatar ? (
                    <img
                      src={listing.vendorAvatar}
                      alt={listing.vendorName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    listing.vendorUsername.slice(0, 2).toUpperCase()
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {listing.vendorName}
                    </h3>
                    {listing.vendorVerified ? (
                      <BadgeCheck
                        className="h-5 w-5 text-primary"
                        aria-label="Verified STEM Supplier"
                      />
                    ) : null}
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground">
                    @{listing.vendorUsername} &bull; {listing.vendorCity},{" "}
                    {listing.vendorCountry}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <StarRating rating={listing.averageRating} />
                    <span className="text-xs font-semibold text-muted-foreground">
                      ({listing.reviewCount}{" "}
                      {listing.reviewCount === 1 ? "review" : "reviews"}) &bull; Verified
                      Lab Partner
                    </span>
                  </div>
                </div>
              </div>

              <SupplierMessageTrigger
                listingTitle={listing.title}
                vendorName={listing.vendorName}
              />
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Booking Panel */}
        <div className="lg:col-span-5">
          <BookingPanel listing={listing} displayCurrency={displayCurrency} />
        </div>
      </div>
    </div>
  );
}
