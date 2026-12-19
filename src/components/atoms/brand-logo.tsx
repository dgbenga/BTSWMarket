import * as React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Swappable Brand Logo Atom.
 * Replace this component when the final official logo asset is supplied.
 */
export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9 3H15M10 3V8.4L5.2 16.4C4.4 17.7 5.3 19.5 6.9 19.5H17.1C18.7 19.5 19.6 17.7 18.8 16.4L14 8.4V3"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="14.5" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-extrabold tracking-tight",
            variant === "light" ? "text-on-dark" : "text-foreground"
          )}
        >
          BTSW<span className="text-primary">.</span>
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold tracking-wide",
            variant === "light" ? "text-on-dark-muted" : "text-muted-foreground"
          )}
        >
          STEM Marketplace
        </span>
      </span>
    </span>
  );
}
