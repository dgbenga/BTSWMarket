"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CurrencyDisplay } from "@/components/atoms/currency-display";
import { DateRangeModal } from "@/components/molecules/date-range-modal";
import { SupplierInquiryModal } from "@/components/molecules/supplier-inquiry-modal";
import { SITE_CONFIG } from "@/config/site";
import {
  CURRENCIES,
  convertMinorToMajor,
  type CurrencyCode,
} from "@/lib/currency";
import { calculateRentalDays, formatShortIsoDate } from "@/lib/dates";
import { addToCartAction } from "@/lib/actions/cart";
import type { ListingDTO } from "@/lib/db/types";

interface BookingPanelProps {
  listing: ListingDTO;
  displayCurrency: CurrencyCode;
}

function formatEstimatedTotal(
  priceMinor: number,
  baseCurrency: CurrencyCode,
  displayCurrency: CurrencyCode,
  multiplier: number
): string {
  const rawUnit = convertMinorToMajor(priceMinor, baseCurrency, displayCurrency);
  const roundedUnit =
    displayCurrency === "NGN"
      ? Math.round(rawUnit / 100) * 100
      : Math.round(rawUnit * 100) / 100;
  const total = roundedUnit * multiplier;
  const meta = CURRENCIES[displayCurrency];
  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: meta.code,
    minimumFractionDigits: displayCurrency === "NGN" ? 0 : 2,
    maximumFractionDigits: displayCurrency === "NGN" ? 0 : 2,
  }).format(total);
}

export function BookingPanel({ listing, displayCurrency }: BookingPanelProps) {
  const isRent = listing.listingType === "rent";
  const [dateModalOpen, setDateModalOpen] = React.useState(false);
  const [inquiryOpen, setInquiryOpen] = React.useState(false);
  const [pickupDate, setPickupDate] = React.useState<string | undefined>();
  const [returnDate, setReturnDate] = React.useState<string | undefined>();
  const [quantity, setQuantity] = React.useState(1);
  const [feedbackError, setFeedbackError] = React.useState<string | null>(null);
  const [addedSuccess, setAddedSuccess] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const rentalDays = isRent ? calculateRentalDays(pickupDate, returnDate) : 1;
  const canAddToCart =
    listing.quantityAvailable > 0 && (!isRent || rentalDays !== null);

  const multiplier = isRent ? (rentalDays ?? 1) * quantity : quantity;
  const estimatedTotalFormatted = formatEstimatedTotal(
    listing.priceMinor,
    listing.baseCurrency,
    displayCurrency,
    multiplier
  );

  const handleAddToCart = () => {
    setFeedbackError(null);
    setAddedSuccess(false);
    startTransition(async () => {
      const res = await addToCartAction({
        listingId: listing.id,
        mode: listing.listingType,
        quantity,
        pickupDate: isRent ? pickupDate : undefined,
        returnDate: isRent ? returnDate : undefined,
      });
      if (!res.ok) {
        setFeedbackError(res.error);
        return;
      }
      setAddedSuccess(true);
    });
  };

  return (
    <div className="space-y-5 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-wider text-primary-text">
          {listing.categoryName} &bull; {listing.condition}
        </p>

        <h1 className="mt-2 font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          {listing.title}
        </h1>

        <div className="mt-4 flex items-baseline justify-between border-b border-border-subtle pb-5">
          <CurrencyDisplay
            priceMinor={listing.priceMinor}
            baseCurrency={listing.baseCurrency}
            displayCurrency={displayCurrency}
            suffix={isRent ? "/day" : ""}
            className="font-display text-3xl font-extrabold text-foreground"
          />
          <span className="text-xs font-semibold text-muted-foreground">
            {listing.quantityAvailable} available
          </span>
        </div>

        {/* GearUp Parity Protection Coverage Window Callout */}
        <div className="mt-5 flex items-start gap-3.5 rounded-xl border border-border-subtle bg-surface-subtle p-4">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-foreground">
              BTSW Equipment Protection Coverage
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {isRent
                ? "Coverage window runs from 17:00 the day before pickup through 10:00 the day after return, with verified pre-delivery checks."
                : "Every purchased kit includes pre-delivery completeness verification and zero upfront payment until availability is confirmed."}
            </p>
          </div>
        </div>

        {/* Rental Date Range Selector Trigger */}
        {isRent ? (
          <div className="mt-5">
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Rental Schedule
            </label>
            <button
              type="button"
              onClick={() => {
                setAddedSuccess(false);
                setDateModalOpen(true);
              }}
              className="mt-2 flex min-h-12 w-full items-center justify-between rounded-xl border border-input bg-background px-4 py-3 text-left text-sm transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 text-primary" />
                {pickupDate && returnDate && rentalDays ? (
                  <span className="font-semibold text-foreground">
                    {formatShortIsoDate(pickupDate)} &rarr;{" "}
                    {formatShortIsoDate(returnDate)}
                  </span>
                ) : (
                  <span className="text-subtle-foreground">
                    Choose pickup / return dates
                  </span>
                )}
              </span>
              {rentalDays ? (
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary-text">
                  {rentalDays}d
                </span>
              ) : null}
            </button>
          </div>
        ) : null}

        {/* Quantity Picker */}
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Classroom Quantity
            </p>
            <p className="text-xs text-subtle-foreground">
              Max {listing.quantityAvailable} sets
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-subtle p-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => {
                setAddedSuccess(false);
                setQuantity((q) => Math.max(1, q - 1));
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary-soft disabled:opacity-40 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center font-display text-sm font-bold text-foreground">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= listing.quantityAvailable}
              onClick={() => {
                setAddedSuccess(false);
                setQuantity((q) => Math.min(listing.quantityAvailable, q + 1));
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary-soft disabled:opacity-40 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Estimated Booking Total Summary */}
        {(!isRent || rentalDays !== null) ? (
          <div className="mt-5 flex items-center justify-between rounded-xl bg-surface-subtle px-4 py-3">
            <span className="text-xs font-semibold text-muted-foreground">
              Estimated total{" "}
              {isRent && rentalDays
                ? `(${rentalDays} ${rentalDays === 1 ? "day" : "days"} × ${quantity})`
                : `(× ${quantity})`}
            </span>
            <span className="font-display text-lg font-extrabold text-foreground">
              {estimatedTotalFormatted}
            </span>
          </div>
        ) : null}

        {feedbackError ? (
          <p role="alert" className="mt-3 text-xs font-semibold text-destructive">
            {feedbackError}
          </p>
        ) : null}

        {addedSuccess ? (
          <div
            role="status"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-xs font-semibold text-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              Added to your booking cart!
            </span>
            <Link
              href="/cart"
              className="shrink-0 font-bold text-primary-text underline"
            >
              View Cart &rarr;
            </Link>
          </div>
        ) : null}

        {/* Action CTAs (GearUp Parity: Outlined Availability + Primary Add to Cart) */}
        <div className="mt-6 space-y-3">
          <Button
            type="button"
            variant="primary"
            size="lg"
            disabled={!canAddToCart || isPending}
            onClick={handleAddToCart}
            className="w-full"
          >
            <ShoppingCart className="h-4 w-4" />
            {isPending
              ? "Adding..."
              : isRent && !rentalDays
                ? "Select Dates to Add to Cart"
                : "Add to Booking Cart"}
          </Button>

          <Button
            type="button"
            variant="outlinePrimary"
            size="lg"
            onClick={() => setInquiryOpen(true)}
            className="w-full"
          >
            Ask for Availability
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          Zero upfront payment required — submit your request and our coordinator reaches
          out to confirm.
        </p>
      </div>

      {/* GearUp Urgent Equipment Concierge Banner */}
      <div className="rounded-2xl bg-surface-dark p-6 text-on-dark">
        <h2 className="font-display text-base font-bold">
          Need STEM Equipment Urgently?
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-on-dark-muted">
          Preparing for a science fair or practical exam? Reach our school sourcing desk
          and we&apos;ll secure it for you.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Button asChild variant="primary" size="sm">
            <a
              href={SITE_CONFIG.legal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild variant="light" size="sm">
            <a href={`tel:${SITE_CONFIG.legal.conciergePhone.replace(/\s+/g, "")}`}>
              <Phone className="h-4 w-4" />
              Call Desk
            </a>
          </Button>
        </div>
      </div>

      <DateRangeModal
        open={dateModalOpen}
        onOpenChange={setDateModalOpen}
        pickupDate={pickupDate}
        returnDate={returnDate}
        onApply={(p, r) => {
          setPickupDate(p);
          setReturnDate(r);
          setFeedbackError(null);
        }}
      />

      <SupplierInquiryModal
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        listingTitle={listing.title}
        vendorName={listing.vendorName}
        defaultTopic={
          pickupDate && returnDate
            ? `Hi, is "${listing.title}" available from ${formatShortIsoDate(pickupDate)} to ${formatShortIsoDate(returnDate)} for ${quantity} classroom set(s)?`
            : `Hi, I would like to confirm availability for "${listing.title}" (${quantity} set(s)).`
        }
      />
    </div>
  );
}
