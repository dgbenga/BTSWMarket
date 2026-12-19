"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { cn } from "@/lib/utils";

interface ListingsFilterSidebarProps {
  displayCurrency: CurrencyCode;
  catalogMaxPrice: number;
  appliedMinPrice: number;
  appliedMaxPrice: number;
  initialQuery?: string;
  hasActiveFilters: boolean;
}

export function ListingsFilterSidebar({
  displayCurrency,
  catalogMaxPrice,
  appliedMinPrice,
  appliedMaxPrice,
  initialQuery = "",
  hasActiveFilters,
}: ListingsFilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currencyMeta = CURRENCIES[displayCurrency];
  const step = displayCurrency === "NGN" ? 1000 : 5;

  const [mobileExpanded, setMobileExpanded] = React.useState(false);
  const [priceOpen, setPriceOpen] = React.useState(true);
  const [keyword, setKeyword] = React.useState(initialQuery);
  const [range, setRange] = React.useState<[number, number]>([
    appliedMinPrice,
    appliedMaxPrice,
  ]);

  React.useEffect(() => {
    setKeyword(initialQuery);
  }, [initialQuery]);

  React.useEffect(() => {
    setRange([
      Math.min(appliedMinPrice, catalogMaxPrice),
      Math.min(Math.max(appliedMaxPrice, appliedMinPrice), catalogMaxPrice),
    ]);
  }, [appliedMinPrice, appliedMaxPrice, catalogMaxPrice, displayCurrency]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams.toString());

    if (keyword.trim()) {
      next.set("q", keyword.trim());
    } else {
      next.delete("q");
    }

    const isDefaultRange = range[0] <= 0 && range[1] >= catalogMaxPrice;
    if (isDefaultRange) {
      next.delete("minPrice");
      next.delete("maxPrice");
      next.delete("priceCurrency");
    } else {
      next.set("minPrice", String(Math.max(0, Math.round(range[0]))));
      next.set("maxPrice", String(Math.max(range[0], Math.round(range[1]))));
      next.set("priceCurrency", displayCurrency);
    }

    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
    setMobileExpanded(false);
  };

  const handleClearAll = () => {
    setKeyword("");
    setRange([0, catalogMaxPrice]);
    router.push("/listings");
    setMobileExpanded(false);
  };

  return (
    <aside aria-label="Marketplace filters" className="w-full">
      {/* Mobile Collapsible Filter Trigger (<1024px) */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-bold text-foreground hover:bg-surface-subtle cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <span>{mobileExpanded ? "Hide Filters" : "Filters & Price Range"}</span>
        </button>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleClearAll}
            className="min-h-11 px-2 text-sm font-bold text-primary-text hover:underline cursor-pointer"
          >
            Clear all
          </button>
        ) : null}
      </div>

      {/* Filter Card */}
      <form
        onSubmit={handleApplyFilters}
        className={cn(
          "rounded-2xl border border-border bg-card p-5 sm:p-6",
          mobileExpanded ? "block" : "hidden lg:block"
        )}
      >
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <h2 className="font-display text-lg font-bold text-foreground">Filters</h2>
          <button
            type="button"
            onClick={handleClearAll}
            className="text-xs font-bold text-primary-text hover:underline cursor-pointer"
          >
            Clear all
          </button>
        </div>

        {/* Keyword Search */}
        <div className="mt-5">
          <label
            htmlFor="sidebar-keyword"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Keyword
          </label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle-foreground" />
            <Input
              id="sidebar-keyword"
              name="q"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Microscope, Arduino..."
              className="pl-9"
            />
          </div>
        </div>

        {/* Collapsible Price Range Section (GearUp Parity) */}
        <div className="mt-6 border-t border-border-subtle pt-5">
          <button
            type="button"
            onClick={() => setPriceOpen((v) => !v)}
            aria-expanded={priceOpen}
            className="flex w-full items-center justify-between text-left cursor-pointer"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              Price ({currencyMeta.symbol} {currencyMeta.code})
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform duration-200",
                priceOpen && "rotate-180"
              )}
            />
          </button>

          {priceOpen ? (
            <div className="mt-4 space-y-4">
              <Slider
                min={0}
                max={catalogMaxPrice}
                step={step}
                value={range}
                onValueChange={(vals) => {
                  if (vals.length === 2) {
                    setRange([vals[0], vals[1]]);
                  }
                }}
                thumbLabels={[
                  `Minimum price in ${currencyMeta.code}`,
                  `Maximum price in ${currencyMeta.code}`,
                ]}
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="filter-min-price"
                    className="block text-xs font-semibold text-muted-foreground"
                  >
                    Min ({currencyMeta.symbol})
                  </label>
                  <Input
                    id="filter-min-price"
                    name="minPrice"
                    type="number"
                    min={0}
                    max={range[1]}
                    step={step}
                    value={range[0]}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      setRange([Math.min(val, range[1]), range[1]]);
                    }}
                    className="mt-1 h-10 px-2.5 text-xs"
                  />
                </div>
                <div>
                  <label
                    htmlFor="filter-max-price"
                    className="block text-xs font-semibold text-muted-foreground"
                  >
                    Max ({currencyMeta.symbol})
                  </label>
                  <Input
                    id="filter-max-price"
                    name="maxPrice"
                    type="number"
                    min={range[0]}
                    max={catalogMaxPrice * 10}
                    step={step}
                    value={range[1]}
                    onChange={(e) => {
                      const val = Math.max(range[0], Number(e.target.value) || 0);
                      setRange([range[0], val]);
                    }}
                    className="mt-1 h-10 px-2.5 text-xs"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <Button type="submit" size="md" className="mt-6 w-full">
          Apply Filters
        </Button>
      </form>
    </aside>
  );
}
