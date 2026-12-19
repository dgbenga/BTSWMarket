"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MarketplaceStatsDTO } from "@/lib/db/types";
import { cn } from "@/lib/utils";

const ROTATING_WORDS = ["STEM Kits", "Lab Equipment", "Science Labs"];

interface HeroSectionProps {
  stats: MarketplaceStatsDTO;
}

export function HeroSection({ stats }: HeroSectionProps) {
  const router = useRouter();
  const [wordIndex, setWordIndex] = React.useState(0);
  const [mode, setMode] = React.useState<"rent" | "buy">("rent");
  const [query, setQuery] = React.useState("");
  const [city, setCity] = React.useState("");

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("type", mode);
    if (query.trim()) params.set("q", query.trim());
    if (city.trim()) params.set("city", city.trim());
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-surface-obsidian pt-36 pb-20 text-on-dark sm:pt-36 lg:pt-40 lg:pb-28">
      {/* Right-aligned dark STEM lab backdrop with smooth gradient blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat opacity-45"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1600&q=80')",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface-obsidian via-surface-obsidian/92 to-surface-obsidian/55"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-[1.14] tracking-tight sm:text-5xl lg:text-[56px]">
            The Marketplace For Schools to Rent, Buy &amp; Share{" "}
            <span
              key={wordIndex}
              className="inline-block text-primary animate-hero-word"
            >
              {ROTATING_WORDS[wordIndex]}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
            Rent or buy verified STEM equipment and science kits for your school,
            classroom, or home. Reserve online with zero upfront payment and coordinate
            directly with trusted suppliers.
          </p>

          {/* GearUp Signature Dual-Mode Tabbed Search Bar */}
          <div className="mt-10 max-w-2xl">
            <div className="inline-flex overflow-hidden rounded-t-2xl">
              <button
                type="button"
                onClick={() => setMode("rent")}
                className={cn(
                  "px-7 py-3 text-sm font-bold transition-colors cursor-pointer",
                  mode === "rent"
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-dark-elevated text-on-dark-muted hover:text-on-dark"
                )}
              >
                Rent
              </button>
              <button
                type="button"
                onClick={() => setMode("buy")}
                className={cn(
                  "px-7 py-3 text-sm font-bold transition-colors cursor-pointer",
                  mode === "buy"
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-dark-elevated text-on-dark-muted hover:text-on-dark"
                )}
              >
                Buy
              </button>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-2 rounded-b-2xl rounded-tr-2xl bg-background p-2.5 text-foreground shadow-dropdown sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
                <Search className="h-4 w-4 shrink-0 text-subtle-foreground" />
                <input
                  id="hero-search-query"
                  name="q"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try e.g. Microscope, Robotics Kit..."
                  aria-label="Search STEM equipment"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle-foreground focus:outline-none"
                />
              </div>

              <div className="hidden h-7 w-px bg-border sm:block" />

              <div className="flex flex-1 items-center gap-2.5 border-t border-border-subtle px-3 py-2 sm:border-t-0">
                <MapPin className="h-4 w-4 shrink-0 text-subtle-foreground" />
                <input
                  id="hero-search-city"
                  name="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Choose a city"
                  aria-label="Filter by city"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle-foreground focus:outline-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Search
              </Button>
            </form>
          </div>

          {/* 3-Column Social Proof Stats Row */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-display text-2xl font-bold text-on-dark sm:text-3xl">
                {stats.verifiedMembers}+
              </p>
              <p className="mt-1 text-xs text-on-dark-muted sm:text-sm">
                Verified schools &amp; suppliers
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-on-dark sm:text-3xl">
                {stats.activeListings}+
              </p>
              <p className="mt-1 text-xs text-on-dark-muted sm:text-sm">
                STEM kits to choose from
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-on-dark sm:text-3xl">
                {stats.averageRating}
              </p>
              <p className="mt-1 text-xs text-on-dark-muted sm:text-sm">
                Educator ratings
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
