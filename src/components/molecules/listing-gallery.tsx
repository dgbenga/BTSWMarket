"use client";

import * as React from "react";
import { FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ListingType } from "@/lib/db/types";
import { cn } from "@/lib/utils";

interface ListingGalleryProps {
  images: string[];
  title: string;
  listingType: ListingType;
}

export function ListingGallery({
  images,
  title,
  listingType,
}: ListingGalleryProps) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const safeImages = images.filter(Boolean);
  const currentSrc = safeImages[activeIdx] ?? safeImages[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-subtle">
        {currentSrc ? (
          <img
            src={currentSrc}
            alt={title}
            className="h-full w-full object-cover transition-opacity duration-200"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center text-muted-foreground">
            <FlaskConical className="h-10 w-10 text-primary" />
            <p className="mt-2 text-sm font-medium">STEM Equipment Preview</p>
          </div>
        )}

        <div className="absolute bottom-4 left-4">
          <Badge variant={listingType === "rent" ? "rent" : "buy"}>
            {listingType === "rent" ? "Rent" : "Buy"}
          </Badge>
        </div>
      </div>

      {/* Conditional Thumbnail Strip (hidden when <= 1 image) */}
      {safeImages.length > 1 ? (
        <div
          className="flex items-center gap-3 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Product gallery thumbnails"
        >
          {safeImages.map((src, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View image ${idx + 1} of ${safeImages.length}`}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                  isSelected
                    ? "border-primary ring-2 ring-primary/25"
                    : "border-border-subtle opacity-75 hover:opacity-100"
                )}
              >
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
