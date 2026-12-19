import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SpotlightBento() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Rent robotics &amp; lab electronics from local suppliers
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Classroom-tested hardware ready for workshops, competitions, and weekly lab sessions.
          </p>
        </div>
        <Button asChild variant="outlinePrimary" size="md">
          <Link href="/listings?type=rent">See All Rentals</Link>
        </Button>
      </div>

      {/* GearUp Tall Left (2-row span) + 2 Stacked Right */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Link
          href="/listings?category=robotics-coding"
          className="group relative min-h-[340px] overflow-hidden rounded-2xl lg:col-span-6 lg:min-h-[520px]"
        >
          <img
            src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80"
            alt="Classroom Robotics Packs"
            className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7 text-on-dark">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                  Programmable Robotics Packs
                </h3>
                <p className="mt-1 text-sm text-on-dark-muted">
                  6-student bundles with sensors &amp; Python/Scratch guides
                </p>
              </div>
              <ArrowUpRight className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:col-span-6">
          <Link
            href="/listings?category=electronics-engineering"
            className="group relative min-h-[248px] overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80"
              alt="Arduino and IoT Sensor Labs"
              className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-6 text-on-dark">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display text-xl font-extrabold sm:text-2xl">
                    Arduino &amp; IoT Sensor Labs
                  </h3>
                  <p className="mt-1 text-sm text-on-dark-muted">
                    Solderless breadboards &amp; 37 modular sensors
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-primary" />
              </div>
            </div>
          </Link>

          <Link
            href="/listings?category=physics-apparatus"
            className="group relative min-h-[248px] overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1000&q=80"
              alt="Physics Oscilloscopes and Wave Benches"
              className="bento-zoom-img absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-6 text-on-dark">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display text-xl font-extrabold sm:text-2xl">
                    Physics &amp; Optics Benches
                  </h3>
                  <p className="mt-1 text-sm text-on-dark-muted">
                    Oscilloscopes, prisms &amp; electricity experiment boards
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-primary" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
