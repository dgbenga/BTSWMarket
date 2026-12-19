import Link from "next/link";
import { BrandLogo } from "@/components/atoms/brand-logo";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-on-dark-muted">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="BTSW Marketplace Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-dark-muted/85">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-6 space-y-1 text-xs text-on-dark-muted/70">
              <p className="font-semibold text-on-dark">
                {SITE_CONFIG.legal.registeredName}
              </p>
              <p>{SITE_CONFIG.legal.registrationNumber}</p>
              <p>{SITE_CONFIG.legal.address}</p>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {SITE_CONFIG.footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-bold text-on-dark">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-on-dark-muted/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-on-dark-muted/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/#faq" className="hover:text-on-dark">
              FAQ
            </Link>
            <Link href="/legal/privacy" className="hover:text-on-dark">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="hover:text-on-dark">
              Terms of Service
            </Link>
            <Link href="/legal/cookies" className="hover:text-on-dark">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
