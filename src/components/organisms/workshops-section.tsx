import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/atoms/star-rating";
import { CurrencyDisplay } from "@/components/atoms/currency-display";
import type { CurrencyCode } from "@/lib/currency";
import type { WorkshopDTO } from "@/lib/db/types";

interface WorkshopsSectionProps {
  workshops: WorkshopDTO[];
  displayCurrency: CurrencyCode;
}

export function WorkshopsSection({
  workshops,
  displayCurrency,
}: WorkshopsSectionProps) {
  return (
    <section id="workshops" className="bg-surface-muted py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Elevate your lab with STEM guides &amp; workshops
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Practical curriculum handbooks and live training sessions for science teachers
              and lab coordinators.
            </p>
          </div>
          <Button asChild variant="outlinePrimary" size="md">
            <Link href="/signup?role=buyer">Request School Access</Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workshops.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-card transition-colors hover:border-primary/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-subtle">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="bento-zoom-img h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3">
                  <Badge variant={item.format === "Live Workshop" ? "rent" : "buy"}>
                    {item.format}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="line-clamp-2 font-display text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-2">
                    <StarRating rating={item.rating} />
                    <span className="text-xs font-bold text-foreground">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-foreground">
                      {item.instructorName}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {item.instructorRole}
                    </p>
                  </div>
                  <CurrencyDisplay
                    priceMinor={item.priceMinor}
                    baseCurrency={item.baseCurrency}
                    displayCurrency={displayCurrency}
                    className="shrink-0 font-display text-sm font-extrabold text-primary-text"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
