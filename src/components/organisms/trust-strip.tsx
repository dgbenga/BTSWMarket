import { CalendarCheck2, ClipboardCheck, ShieldCheck, UserCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: CalendarCheck2,
    title: "Zero-Pressure Booking",
    description:
      "Reserve rental dates or submit a school purchase request online with no upfront payment. A coordinator reaches out to confirm.",
  },
  {
    icon: UserCheck,
    title: "Verified Suppliers Only",
    description:
      "Every STEM vendor and lending institution completes identity and organization verification before listing equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Equipment Protection",
    description:
      "Clear pickup and return windows, condition checklists, and coverage guidelines protect every classroom kit.",
  },
  {
    icon: ClipboardCheck,
    title: "Pre-Delivery Inspection",
    description:
      "Optional third-party quality checks confirm microscopes, sensors, and lab bundles arrive complete and classroom-ready.",
  },
];

export function TrustStrip() {
  return (
    <section
      id="trust-protection"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-border-subtle bg-surface-subtle p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-foreground">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
