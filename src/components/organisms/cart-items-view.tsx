"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarDays, CheckCircle2, ShoppingBag, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";
import { clearCartAction, removeFromCartAction } from "@/lib/actions/cart";
import { formatShortIsoDate } from "@/lib/dates";
import type { CartSummaryDTO } from "@/lib/db/types";

interface CartItemsViewProps {
  summary: CartSummaryDTO;
}

export function CartItemsView({ summary }: CartItemsViewProps) {
  const [isPending, startTransition] = React.useTransition();
  const [requestPreviewSent, setRequestPreviewSent] = React.useState(false);

  const handleRemove = (lineKey: string) => {
    startTransition(async () => {
      await removeFromCartAction(lineKey);
    });
  };

  const handleClear = () => {
    startTransition(async () => {
      await clearCartAction();
    });
  };

  if (summary.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-subtle px-6 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
          No Item In Your Cart
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Explore verified microscopes, robotics packs, chemistry bundles, and lab
          apparatus ready for your school or classroom.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/listings">Browse STEM Kits</Link>
          </Button>
        </div>
      </div>
    );
  }

  const whatsappSummary = encodeURIComponent(
    `Hello BTSW Marketplace, I would like to submit a Booking Request for:\n` +
      summary.items
        .map(
          (line, idx) =>
            `${idx + 1}. ${line.listing.title} (${line.mode.toUpperCase()} × ${line.quantity}${
              line.mode === "rent" && line.pickupDate && line.returnDate
                ? `, ${formatShortIsoDate(line.pickupDate)} to ${formatShortIsoDate(line.returnDate)}`
                : ""
            }) — ${line.lineTotalFormatted}`
        )
        .join("\n") +
      `\nEstimated Total: ${summary.grandTotalFormatted}`
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Cart Line Items */}
      <div className="space-y-4 lg:col-span-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-muted-foreground">
            {summary.lineCount} {summary.lineCount === 1 ? "item" : "items"} selected
          </p>
          <button
            type="button"
            disabled={isPending}
            onClick={handleClear}
            className="text-xs font-bold text-muted-foreground hover:text-destructive cursor-pointer"
          >
            Clear cart
          </button>
        </div>

        {summary.items.map((line) => (
          <div
            key={line.lineKey}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:p-5"
          >
            <Link
              href={`/listings/${line.listing.slug}`}
              className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-surface-subtle sm:w-40"
            >
              {line.listing.images[0] ? (
                <img
                  src={line.listing.images[0]}
                  alt={line.listing.title}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </Link>

            <div className="flex flex-1 flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={line.mode === "rent" ? "rent" : "buy"}>
                    {line.mode === "rent" ? "Rent" : "Buy"}
                  </Badge>
                  <span className="text-xs font-semibold text-muted-foreground">
                    Qty: {line.quantity}
                  </span>
                </div>

                <Link
                  href={`/listings/${line.listing.slug}`}
                  className="mt-2 block font-display text-lg font-bold text-foreground hover:text-primary-text"
                >
                  {line.listing.title}
                </Link>

                {line.mode === "rent" && line.pickupDate && line.returnDate ? (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                    {formatShortIsoDate(line.pickupDate)} &rarr;{" "}
                    {formatShortIsoDate(line.returnDate)} ({line.rentalDays}{" "}
                    {line.rentalDays === 1 ? "day" : "days"})
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle pt-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {line.unitDisplayFormatted}
                    {line.mode === "rent" ? "/day" : " each"}
                  </p>
                  <p className="font-display text-lg font-extrabold text-foreground">
                    {line.lineTotalFormatted}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleRemove(line.lineKey)}
                  aria-label={`Remove ${line.listing.title} from cart`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-3.5 text-xs font-bold text-muted-foreground transition-colors hover:border-destructive hover:text-destructive cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Rail */}
      <div className="lg:col-span-4">
        <div className="rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-foreground">
            Booking Summary
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Zero upfront payment required — submit your request and our coordinator reaches
            out to confirm availability &amp; school delivery.
          </p>

          <div className="mt-5 space-y-3 border-t border-border-subtle pt-4 text-sm">
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Selected lines</span>
              <span className="font-semibold text-foreground">{summary.lineCount}</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Total classroom sets</span>
              <span className="font-semibold text-foreground">
                {summary.totalQuantity}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle pt-3">
              <span className="font-bold text-foreground">Estimated Total</span>
              <span className="font-display text-2xl font-extrabold text-foreground">
                {summary.grandTotalFormatted}
              </span>
            </div>
          </div>

          {requestPreviewSent ? (
            <div className="mt-5 rounded-xl border border-success/30 bg-success-soft p-4 text-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Ready for Coordinator Confirmation
              </div>
              <p className="mt-1.5 text-muted-foreground">
                Send your itemized booking summary directly to our school sourcing desk on
                WhatsApp or email while full portal order tracking arrives in the next
                sprint.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Button asChild variant="primary" size="md" className="w-full">
                  <a
                    href={`https://wa.me/2348002879522?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send Summary via WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <a
                    href={`mailto:${SITE_CONFIG.legal.supportEmail}?subject=STEM%20Booking%20Request&body=${whatsappSummary}`}
                  >
                    Send via Email
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-2.5">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => setRequestPreviewSent(true)}
                className="w-full"
              >
                Request Booking (No Upfront Payment)
              </Button>
              <Button asChild variant="outline" size="md" className="w-full">
                <Link href="/listings">Continue Browsing</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
