"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Star, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CurrencyDisplay } from "@/components/atoms/currency-display";
import type { CurrencyCode } from "@/lib/currency";
import type { ListingDTO } from "@/lib/db/types";
import { cn } from "@/lib/utils";

interface ListingCardProps {
  listing: ListingDTO;
  displayCurrency: CurrencyCode;
}

export function ListingCard({ listing, displayCurrency }: ListingCardProps) {
  const [favorited, setFavorited] = React.useState(false);

  const handleFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorited((prev) => !prev);
  };

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-subtle">
        {listing.images[0] ? (
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="bento-zoom-img h-full w-full object-cover"
          />
        ) : null}

        <div className="absolute bottom-3 left-3">
          <Badge variant={listing.listingType === "rent" ? "rent" : "buy"}>
            {listing.listingType === "rent" ? "Rent" : "Buy"}
          </Badge>
        </div>

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={favorited ? "Remove from saved kits" : "Save STEM kit"}
          aria-pressed={favorited}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer"
        >
          <Star
            className={cn(
              "h-4 w-4 transition-colors",
              favorited ? "fill-primary text-primary" : "text-muted-foreground"
            )}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 font-display text-lg font-bold text-foreground">
              {listing.title}
            </h3>
            <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <CurrencyDisplay
              priceMinor={listing.priceMinor}
              baseCurrency={listing.baseCurrency}
              displayCurrency={displayCurrency}
              suffix={listing.listingType === "rent" ? "/day" : ""}
              className="inline-flex items-baseline rounded-full bg-surface-subtle px-3 py-1 font-display text-base font-extrabold text-foreground"
            />
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {listing.locationCity}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-dark text-[11px] font-bold text-on-dark">
              {listing.vendorAvatar ? (
                <img
                  src={listing.vendorAvatar}
                  alt={listing.vendorUsername}
                  className="h-full w-full object-cover"
                />
              ) : (
                listing.vendorUsername.slice(0, 2).toUpperCase()
              )}
            </span>
            <span className="truncate text-xs font-bold text-foreground">
              {listing.vendorUsername}
            </span>
            {listing.vendorVerified ? (
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-primary"
                aria-label="Verified supplier"
              />
            ) : null}
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            ({listing.reviewCount} {listing.reviewCount === 1 ? "review" : "reviews"})
          </span>
        </div>
      </div>
    </Link>
  );
}
