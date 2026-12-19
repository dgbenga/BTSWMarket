export const SITE_CONFIG = {
  name: "BTSW Marketplace",
  shortName: "BTSW",
  tagline: "Rent & buy verified STEM equipment and science kits for schools, labs, and classrooms.",
  legal: {
    registeredName: "BTSW Educational Technologies Ltd.",
    registrationNumber: "RC-Pending (Registered Entity)",
    address: "14 Innovation Way, Victoria Island, Lagos & Global Partner Network",
    supportEmail: "hello@btswmarketplace.com",
    conciergePhone: "+234 800 287 9522",
    whatsappUrl: "https://wa.me/2348002879522?text=Hello%20BTSW%20Marketplace%2C%20I%20need%20help%20sourcing%20STEM%20kits%20for%20our%20school.",
  },
  stemCategories: [
    { slug: "robotics-coding", name: "Robotics & Coding" },
    { slug: "microscopes-optics", name: "Microscopes & Optics" },
    { slug: "chemistry-lab-kits", name: "Chemistry Lab Kits" },
    { slug: "physics-apparatus", name: "Physics Apparatus" },
    { slug: "3d-printers-makerspace", name: "3D Printers & Makerspace" },
    { slug: "biology-anatomy", name: "Biology & Anatomy" },
    { slug: "electronics-engineering", name: "Electronics & Engineering" },
    { slug: "renewable-energy", name: "Renewable Energy Kits" },
  ],
  megaMenus: [
    {
      id: "rent",
      label: "Rent Kits",
      mode: "rent" as const,
      getStarted: [
        { label: "How Request-to-Book Works", href: "/#how-it-works" },
        { label: "Lab Equipment Protection", href: "/#trust-protection" },
        { label: "Term & Science Fair Rentals", href: "/listings?type=rent" },
        { label: "How School Verification Works", href: "/signup" },
        { label: "Request Urgent STEM Sourcing", href: "/#faq" },
      ],
    },
    {
      id: "buy",
      label: "Buy Kits",
      mode: "buy" as const,
      getStarted: [
        { label: "Explore Verified Lab Kits", href: "/listings?type=buy" },
        { label: "Bulk Classroom Orders", href: "/listings?type=buy" },
        { label: "Pre-Delivery Quality Inspection", href: "/#trust-protection" },
        { label: "Multi-Currency School Quotes", href: "/#faq" },
        { label: "Create a School Buyer Account", href: "/signup?role=buyer" },
      ],
    },
    {
      id: "sell",
      label: "Sell Kits",
      mode: "buy" as const,
      getStarted: [
        { label: "List Your STEM Equipment", href: "/signup?role=vendor" },
        { label: "Vendor Verification Guide", href: "/signup?role=vendor" },
        { label: "Reach Schools Globally", href: "/#all-in-one" },
        { label: "Seller Protection & Standards", href: "/#trust-protection" },
      ],
    },
    {
      id: "rent-out",
      label: "Rent Out",
      mode: "rent" as const,
      getStarted: [
        { label: "Earn From Idle Lab Kits", href: "/signup?role=vendor" },
        { label: "Set Daily or Term Rates", href: "/signup?role=vendor" },
        { label: "Lender Verification Checklist", href: "/signup?role=vendor" },
        { label: "Damage & Return Guidelines", href: "/#faq" },
      ],
    },
  ],
  footerColumns: [
    {
      title: "Rent Kits",
      links: [
        { label: "All STEM Rentals", href: "/listings?type=rent" },
        { label: "Robotics & Coding", href: "/listings?type=rent&category=robotics-coding" },
        { label: "Microscopes & Optics", href: "/listings?type=rent&category=microscopes-optics" },
        { label: "Chemistry Lab Kits", href: "/listings?type=rent&category=chemistry-lab-kits" },
      ],
    },
    {
      title: "Buy Kits",
      links: [
        { label: "All Kits for Sale", href: "/listings?type=buy" },
        { label: "Physics Apparatus", href: "/listings?type=buy&category=physics-apparatus" },
        { label: "3D Printers & Makerspace", href: "/listings?type=buy&category=3d-printers-makerspace" },
        { label: "Renewable Energy", href: "/listings?type=buy&category=renewable-energy" },
      ],
    },
    {
      title: "Sell & Lend",
      links: [
        { label: "Become a STEM Vendor", href: "/signup?role=vendor" },
        { label: "List a Lab Kit", href: "/dashboard/listings/new" },
        { label: "Lender Verification", href: "/dashboard/settings" },
        { label: "Equipment Protection", href: "/#trust-protection" },
      ],
    },
    {
      title: "For Schools",
      links: [
        { label: "School Buyer Account", href: "/signup?role=buyer" },
        { label: "How Booking Works", href: "/#all-in-one" },
        { label: "Lab Guides & Workshops", href: "/#workshops" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Legal & Trust",
      links: [
        { label: "Privacy Policy", href: "/legal/privacy" },
        { label: "Terms of Service", href: "/legal/terms" },
        { label: "Cookie Preferences", href: "/legal/cookies" },
      ],
    },
  ],
};
