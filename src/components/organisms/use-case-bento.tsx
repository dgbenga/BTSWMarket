import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TOP_USE_CASES = [
  {
    title: "Science Fairs & STEM Weeks",
    subtitle: "Robotics, renewable energy & exhibition kits",
    href: "/listings?type=rent&category=robotics-coding",
    imageUrl:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80",
    large: true,
  },
  {
    title: "WAEC & IGCSE Practicals",
    subtitle: "Microscopes, titration & physics benches",
    href: "/listings?type=rent&category=microscopes-optics",
    imageUrl:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=900&q=80",
    large: false,
  },
  {
    title: "After-School Robotics Clubs",
    subtitle: "Coding bots & microcontroller packs",
    href: "/listings?type=rent&category=electronics-engineering",
    imageUrl:
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=900&q=80",
    large: false,
  },
];

const BOTTOM_USE_CASES = [
  {
    title: "Chemistry Lab Upgrades",
    subtitle: "Borosilicate glassware & sensors",
    href: "/listings?type=buy&category=chemistry-lab-kits",
    imageUrl:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=900&q=80",
  },
  {
    title: "Homeschool STEM Kits",
    subtitle: "Safe guided experiments at home",
    href: "/listings?category=renewable-energy",
    imageUrl:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80",
  },
  {
    title: "School Makerspaces",
    subtitle: "3D printers & engineering tools",
    href: "/listings?category=3d-printers-makerspace",
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80",
  },
];

export function UseCaseBento() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Built For All The Kits You Need To Power Hands-On STEM Learning
        </h2>
      </div>

      {/* Top Asymmetric Bento (Large Left + 2 Stacked Right) */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Link
          href={TOP_USE_CASES[0].href}
          className="group relative min-h-[320px] overflow-hidden rounded-2xl lg:col-span-7 lg:min-h-[460px]"
        >
          <img
            src={TOP_USE_CASES[0].imageUrl}
            alt={TOP_USE_CASES[0].title}
            className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" />
          <div className="relative flex h-full flex-col justify-end p-7 text-on-dark">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                  {TOP_USE_CASES[0].title}
                </h3>
                <p className="mt-1 text-sm text-on-dark-muted">
                  {TOP_USE_CASES[0].subtitle}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:col-span-5">
          {TOP_USE_CASES.slice(1).map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative min-h-[218px] overflow-hidden rounded-2xl"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" />
              <div className="relative flex h-full flex-col justify-end p-6 text-on-dark">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-1 text-xs text-on-dark-muted sm:text-sm">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom 3-Column Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {BOTTOM_USE_CASES.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group relative min-h-[240px] overflow-hidden rounded-2xl"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" />
            <div className="relative flex h-full flex-col justify-end p-6 text-on-dark">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-1 text-xs text-on-dark-muted sm:text-sm">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
