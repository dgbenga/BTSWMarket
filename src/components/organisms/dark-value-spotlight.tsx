"use client";

import * as React from "react";
import Link from "next/link";
import { FlaskConical, PiggyBank, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    id: "save",
    label: "Save Cost Renting STEM Kits",
    headline: "Save Up to 60% On Lab Equipment Rentals",
    copy: "Equip your classrooms for science fairs, practical exams, and robotics clubs without tying up your entire annual school budget.",
    ctaLabel: "Browse available rentals",
    ctaHref: "/listings?type=rent",
    icon: PiggyBank,
    photos: [
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&q=80",
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=500&q=80",
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=500&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80",
    ],
  },
  {
    id: "teach",
    label: "Empower Every Science Teacher",
    headline: "Bring Hands-On Practicals to Every Classroom",
    copy: "Pair verified hardware with step-by-step teacher lab guides so every student learns through real experiments, not just textbooks.",
    ctaLabel: "Explore lab guides",
    ctaHref: "/#workshops",
    icon: FlaskConical,
    photos: [
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80",
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&q=80",
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&q=80",
    ],
  },
  {
    id: "join",
    label: "Grow Your STEM Supply Network",
    headline: "Join Verified Schools & STEM Suppliers Globally",
    copy: "List idle lab kits to earn recurring rental income or reach procurement officers looking for certified science apparatus.",
    ctaLabel: "Create your account",
    ctaHref: "/signup",
    icon: Users,
    photos: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&q=80",
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&q=80",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=500&q=80",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&q=80",
    ],
  },
];

export function DarkValueSpotlight() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[activeIdx];
  const Icon = current.icon;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="overflow-hidden rounded-3xl bg-surface-dark p-6 text-on-dark sm:p-10 lg:p-14">
        {/* 3 Top-Left Slide Progress Indicators */}
        <div className="mb-8 flex items-center gap-2.5" role="tablist" aria-label="Value highlights">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={slide.label}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === activeIdx
                  ? "w-14 bg-primary"
                  : "w-8 bg-white/25 hover:bg-white/45"
              )}
            />
          ))}
        </div>

        <div
          key={current.id}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 animate-hero-word"
        >
          {/* Left 4-Panel Split Photo Frame */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6">
            {current.photos.map((src, i) => (
              <div
                key={src}
                className={cn(
                  "overflow-hidden rounded-xl bg-surface-dark-elevated",
                  i % 2 === 0 ? "aspect-[3/5]" : "aspect-[3/5] sm:translate-y-4"
                )}
              >
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right Copy & White Pill CTA */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <p className="mt-5 text-sm font-bold text-primary">{current.label}</p>
            <div className="mt-2 h-0.5 w-14 bg-primary" />
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
              {current.headline}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-on-dark-muted">
              {current.copy}
            </p>
            <div className="mt-8">
              <Button asChild variant="light" size="lg">
                <Link href={current.ctaHref}>{current.ctaLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
