import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ListingPaginationProps {
  currentPage: number;
  totalPages: number;
  rawSearchParams: Record<string, string | string[] | undefined>;
}

function buildPageHref(
  rawSearchParams: Record<string, string | string[] | undefined>,
  targetPage: number
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(rawSearchParams)) {
    if (k === "page" || v === undefined) continue;
    const val = Array.isArray(v) ? v[0] : v;
    if (val) params.set(k, val);
  }
  if (targetPage > 1) {
    params.set("page", String(targetPage));
  }
  const qs = params.toString();
  return qs ? `/listings?${qs}` : "/listings";
}

export function ListingPagination({
  currentPage,
  totalPages,
  rawSearchParams,
}: ListingPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Catalog pagination"
      className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row"
    >
      <p className="text-sm font-medium text-muted-foreground">
        Page <span className="font-bold text-foreground">{currentPage}</span> of{" "}
        <span className="font-bold text-foreground">{totalPages}</span>
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={buildPageHref(rawSearchParams, currentPage - 1)}
            className="inline-flex h-11 items-center gap-1 rounded-full border border-border bg-background px-4 text-sm font-bold text-foreground transition-colors hover:bg-surface-subtle"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </Link>
        ) : (
          <span className="inline-flex h-11 items-center gap-1 rounded-full border border-border-subtle bg-surface-subtle px-4 text-sm font-bold text-subtle-foreground opacity-60">
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </span>
        )}

        {pages.map((p) => {
          const isActive = p === currentPage;
          return (
            <Link
              key={p}
              href={buildPageHref(rawSearchParams, p)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3.5 text-sm font-bold transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-surface-subtle"
              )}
            >
              {p}
            </Link>
          );
        })}

        {currentPage < totalPages ? (
          <Link
            href={buildPageHref(rawSearchParams, currentPage + 1)}
            className="inline-flex h-11 items-center gap-1 rounded-full border border-border bg-background px-4 text-sm font-bold text-foreground transition-colors hover:bg-surface-subtle"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <span className="inline-flex h-11 items-center gap-1 rounded-full border border-border-subtle bg-surface-subtle px-4 text-sm font-bold text-subtle-foreground opacity-60">
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </nav>
  );
}
