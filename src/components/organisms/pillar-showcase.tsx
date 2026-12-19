"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    id: "rent",
    title: "Renting STEM Kits",
    description:
      "Equip your entire class for science fairs, term labs, or national exams without buying expensive apparatus that sits idle all year.",
    ctaLabel: "Browse available rentals",
    ctaHref: "/listings?type=rent",
    imageUrl:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1200&q=80",
    caption: "Flexible daily, weekly, and term-long school rental schedules",
  },
  {
    id: "buy",
    title: "Buying Lab Equipment",
    description:
      "Source permanent microscopes, glassware bundles, and robotics kits directly from verified suppliers in NGN, GBP, or USD.",
    ctaLabel: "Explore kits for sale",
    ctaHref: "/listings?type=buy",
    imageUrl:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
    caption: "Verified new & lab-tested STEM apparatus ready for school delivery",
  },
  {
    id: "sell",
    title: "Listing Your Equipment",
    description:
      "Own a STEM supply company or school lab with spare inventory? List your kits in minutes to rent out or sell to verified schools.",
    ctaLabel: "Start listing as a vendor",
    ctaHref: "/signup?role=vendor",
    imageUrl:
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=1200&q=80",
    caption: "Manage incoming school requests and messages from one dashboard",
  },
  {
    id: "workshops",
    title: "STEM Lab Guides & Workshops",
    description:
      "Empower teachers and lab technicians with practical curriculum guides and live workshops led by experienced STEM educators.",
    ctaLabel: "Explore workshops",
    ctaHref: "/#workshops",
    imageUrl:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80",
    caption: "Hands-on teacher training for robotics, chemistry, and makerspaces",
  },
];

export function PillarShowcase() {
  const [activeId, setActiveId] = React.useState(PILLARS[0].id);
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <section
      id="all-in-one"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          All-in-One platform for STEM Equipment and Science Mastery
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Everything principals, science teachers, parents, and STEM suppliers need in one
          trusted marketplace.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Vertical Interactive Tab Rail */}
        <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Platform capabilities">
          {PILLARS.map((pillar) => {
            const isSelected = pillar.id === active.id;
            return (
              <div
                key={pillar.id}
                role="tab"
                tabIndex={0}
                aria-selected={isSelected}
                onClick={() => setActiveId(pillar.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(pillar.id);
                  }
                }}
                className={cn(
                  "cursor-pointer border-l-4 py-4 pl-5 pr-4 transition-all duration-300",
                  isSelected
                    ? "border-primary bg-primary-soft/50"
                    : "border-border-subtle hover:border-border hover:bg-surface-subtle"
                )}
              >
                <h3
                  className={cn(
                    "font-display text-xl font-bold transition-colors",
                    isSelected ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {pillar.title}
                </h3>
                {isSelected ? (
                  <div className="mt-2.5 space-y-3">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                    <Link
                      href={pillar.ctaHref}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-text hover:underline"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Right Dynamic Visual Showcase */}
        <div className="lg:col-span-7">
          <div
            key={active.id}
            className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-dark animate-hero-word"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={active.imageUrl}
                alt={active.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-obsidian/90 via-surface-obsidian/50 to-transparent p-6 text-on-dark">
              <p className="font-display text-lg font-bold">{active.title}</p>
              <p className="mt-1 text-sm text-on-dark-muted">{active.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
