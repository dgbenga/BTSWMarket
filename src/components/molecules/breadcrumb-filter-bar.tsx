"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { FilterFacetsDTO } from "@/lib/db/types";

interface BreadcrumbFilterBarProps {
  facets: FilterFacetsDTO;
  selectedCity?: string;
  selectedCategory?: string;
  selectedSub?: string;
}

export function BreadcrumbFilterBar({
  facets,
  selectedCity,
  selectedCategory,
  selectedSub,
}: BreadcrumbFilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const availableSubs = selectedCategory
    ? (facets.subCategoriesByCategorySlug[selectedCategory] ?? [])
    : facets.allSubCategories;

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (!val) {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  };

  // Preserve custom typed city from Hero search even if not an exact dropdown city
  const cityOptions = React.useMemo(() => {
    if (
      selectedCity &&
      !facets.cities.some((c) => c.toLowerCase() === selectedCity.toLowerCase())
    ) {
      return [selectedCity, ...facets.cities];
    }
    return facets.cities;
  }, [facets.cities, selectedCity]);

  return (
    <div
      aria-label="Cascading catalog filters"
      className="flex flex-wrap items-center gap-y-3 rounded-2xl border border-border-subtle bg-surface-subtle px-4 py-3.5 sm:px-6"
    >
      {/* 1. Location Dropdown */}
      <div className="flex items-center">
        <label htmlFor="breadcrumb-city" className="sr-only">
          Filter by location
        </label>
        <div className="relative inline-flex items-center">
          <select
            id="breadcrumb-city"
            value={
              cityOptions.find(
                (c) => c.toLowerCase() === selectedCity?.toLowerCase()
              ) ?? ""
            }
            onChange={(e) => updateParams({ city: e.target.value || undefined })}
            className="min-h-11 appearance-none border-b-2 border-foreground/80 bg-transparent py-1.5 pr-7 pl-1 font-display text-sm font-bold text-foreground transition-colors hover:border-primary focus:border-primary focus:outline-none cursor-pointer sm:text-base"
          >
            <option value="">All Locations</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-1 h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="mx-3 select-none text-lg font-light text-subtle-foreground sm:mx-4"
      >
        /
      </span>

      {/* 2. Category Dropdown */}
      <div className="flex items-center">
        <label htmlFor="breadcrumb-category" className="sr-only">
          Filter by STEM category
        </label>
        <div className="relative inline-flex items-center">
          <select
            id="breadcrumb-category"
            value={selectedCategory ?? ""}
            onChange={(e) =>
              updateParams({
                category: e.target.value || undefined,
                sub: undefined, // Clear stale sub-category when parent category changes
              })
            }
            className="min-h-11 appearance-none border-b-2 border-foreground/80 bg-transparent py-1.5 pr-7 pl-1 font-display text-sm font-bold text-foreground transition-colors hover:border-primary focus:border-primary focus:outline-none cursor-pointer sm:text-base"
          >
            <option value="">All STEM Categories</option>
            {facets.categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-1 h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="mx-3 select-none text-lg font-light text-subtle-foreground sm:mx-4"
      >
        /
      </span>

      {/* 3. Sub-Category Dropdown */}
      <div className="flex items-center">
        <label htmlFor="breadcrumb-sub" className="sr-only">
          Filter by sub-category
        </label>
        <div className="relative inline-flex items-center">
          <select
            id="breadcrumb-sub"
            value={selectedSub ?? ""}
            onChange={(e) => updateParams({ sub: e.target.value || undefined })}
            className="min-h-11 appearance-none border-b-2 border-foreground/80 bg-transparent py-1.5 pr-7 pl-1 font-display text-sm font-bold text-foreground transition-colors hover:border-primary focus:border-primary focus:outline-none cursor-pointer sm:text-base"
          >
            <option value="">
              {selectedCategory ? "All Sub-categories" : "Select Sub-category"}
            </option>
            {availableSubs.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-1 h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
