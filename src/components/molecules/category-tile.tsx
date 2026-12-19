import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryDTO } from "@/lib/db/types";

interface CategoryTileProps {
  category: CategoryDTO;
}

export function CategoryTile({ category }: CategoryTileProps) {
  return (
    <Link
      href={`/listings?category=${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        <img
          src={category.imageUrl}
          alt={category.name}
          className="bento-zoom-img h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-extrabold text-foreground sm:text-lg">
            {category.name}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {category.listingCount ?? 0} verified kits
          </p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-foreground transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowRight className="h-4 w-4 -rotate-30 transition-transform duration-200 group-hover:rotate-0" />
        </span>
      </div>
    </Link>
  );
}
