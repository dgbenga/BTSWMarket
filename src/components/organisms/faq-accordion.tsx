"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do schools need to pay online before requesting a STEM kit?",
    a: "No. BTSW Marketplace uses a zero-pressure Request-to-Book flow. Simply select your kit, choose your rental dates or purchase quantity, and submit your request. Our verified supplier or coordinator will reach out directly via Messages or phone to confirm availability and arrange delivery or invoicing.",
  },
  {
    q: "Who can rent or buy STEM equipment on BTSW Marketplace?",
    a: "School principals, science and STEM teachers, lab technicians, procurement officers, and parents or homeschool educators can browse freely and create a Buyer account to request rentals or purchases.",
  },
  {
    q: "Can our school or STEM supply business list equipment to rent out?",
    a: "Yes. Sign up with a Vendor / Lender account, complete the quick 3-step verification checklist (ID, phone number, and institution check), and list your microscopes, robotics kits, or lab apparatus for rent or sale.",
  },
  {
    q: "Which currencies are supported?",
    a: "You can switch prices live between Nigerian Naira (₦ NGN), British Pounds (£ GBP), and US Dollars ($ USD) using the currency selector in the top navigation bar.",
  },
  {
    q: "How are high-value lab instruments protected during rentals?",
    a: "Every rental includes a clear pickup and return window, pre-delivery completeness checks, and verified user accounts on both sides so schools and lenders transact with confidence.",
  },
  {
    q: "What if we need STEM kits urgently for an upcoming science fair or exam?",
    a: "Every listing page includes a direct urgent-sourcing concierge option via WhatsApp and phone so our team can quickly match your school with available local kits.",
  },
];

export function FaqAccordion() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Quick answers for schools, teachers, parents, and STEM equipment suppliers.
          </p>
        </div>

        <div className="lg:col-span-8">
          <Accordion.Root type="single" collapsible className="space-y-3">
            {FAQS.map((item, idx) => (
              <Accordion.Item
                key={item.q}
                value={`faq-${idx}`}
                className="overflow-hidden rounded-xl border border-border bg-card transition-colors data-[state=open]:border-primary/40"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-foreground transition-colors hover:bg-surface-subtle cursor-pointer sm:px-6 sm:py-5 sm:text-lg">
                    <span>{item.q}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-500 ease-in-out group-data-[state=open]:rotate-180 group-data-[state=open]:text-primary" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                  {item.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
