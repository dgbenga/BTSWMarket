"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  ShoppingCart,
  X,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/atoms/brand-logo";
import { Button } from "@/components/ui/button";
import { CurrencySwitcher } from "@/components/molecules/currency-switcher";
import { SITE_CONFIG } from "@/config/site";
import type { CurrencyCode } from "@/lib/currency";
import { cn } from "@/lib/utils";

interface HeaderNavProps {
  currentCurrency: CurrencyCode;
  cartCount?: number;
}

export function HeaderNav({ currentCurrency, cartCount = 0 }: HeaderNavProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = React.useState(false);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);
  const closeTimeoutRef = React.useRef<number | null>(null);

  const clearCloseTimer = React.useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const openMenu = React.useCallback(
    (id: string) => {
      clearCloseTimer();
      setOpenMenuId(id);
    },
    [clearCloseTimer]
  );

  const scheduleCloseMenu = React.useCallback(() => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 150);
  }, [clearCloseTimer]);

  React.useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  React.useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !openMenuId && !mobileOpen;
  const activeMega = SITE_CONFIG.megaMenus.find((m) => m.id === openMenuId);

  return (
    <header
      ref={navRef}
      data-scroll={isTransparent ? "initial" : "final"}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out",
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-background border-b border-border"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-16">
        <Link href="/" aria-label="BTSW Marketplace Home">
          <BrandLogo variant={isTransparent ? "light" : "dark"} />
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={scheduleCloseMenu}
        >
          {SITE_CONFIG.megaMenus.map((menu) => {
            const isOpen = openMenuId === menu.id;
            return (
              <button
                key={menu.id}
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => openMenu(menu.id)}
                onFocus={() => openMenu(menu.id)}
                onClick={() => setOpenMenuId(isOpen ? null : menu.id)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                  isTransparent
                    ? "text-on-dark hover:bg-white/10"
                    : "text-foreground hover:bg-surface-subtle",
                  isOpen && "text-primary"
                )}
              >
                <span>{menu.label}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    isOpen && "rotate-180 text-primary"
                  )}
                />
              </button>
            );
          })}
          <Link
            href="/listings"
            onMouseEnter={scheduleCloseMenu}
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
              isTransparent
                ? "text-on-dark hover:bg-white/10"
                : "text-foreground hover:bg-surface-subtle"
            )}
          >
            Marketplace
          </Link>
          <Link
            href="/#workshops"
            onMouseEnter={scheduleCloseMenu}
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
              isTransparent
                ? "text-on-dark hover:bg-white/10"
                : "text-foreground hover:bg-surface-subtle"
            )}
          >
            Workshops
          </Link>
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:block">
            <CurrencySwitcher
              currentCurrency={currentCurrency}
              isLightText={isTransparent}
            />
          </div>

          <Link
            href="/cart"
            aria-label="Open booking cart"
            className={cn(
              "relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
              isTransparent
                ? "border-white/25 text-on-dark hover:bg-white/10"
                : "border-border text-foreground hover:bg-surface-subtle"
            )}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-badge-count px-1 text-[11px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            ) : null}
          </Link>

          <Button asChild size="md" className="hidden sm:inline-flex">
            <Link href="/login">My Account</Link>
          </Button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden cursor-pointer",
              isTransparent
                ? "border-white/25 text-on-dark"
                : "border-border text-foreground"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop 3-Column Mega-Menu Panel (Hover-safe) */}
      {activeMega ? (
        <div
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleCloseMenu}
          className="hidden border-t border-border bg-background shadow-dropdown lg:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-16 py-8">
            <div className="col-span-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-subtle-foreground">
                STEM Categories
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                <li>
                  <Link
                    href={`/listings?type=${activeMega.mode}`}
                    className="text-sm font-bold text-primary-text hover:underline"
                  >
                    All STEM Kits
                  </Link>
                </li>
                {SITE_CONFIG.stemCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/listings?type=${activeMega.mode}&category=${cat.slug}`}
                      className="text-sm font-medium text-foreground transition-colors hover:text-primary-text"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4 border-l border-border-subtle pl-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-subtle-foreground">
                Get Started
              </p>
              <ul className="space-y-2.5">
                {activeMega.getStarted.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary-text"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-subtle-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-surface-dark p-6 text-on-dark">
                <div>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">
                    Zero Upfront Payment Required
                  </h3>
                  <p className="mt-1.5 text-sm text-on-dark-muted">
                    Reserve STEM kits or submit a school purchase request online. Our
                    verified suppliers and coordinators reach out directly to finalize
                    delivery.
                  </p>
                </div>
                <div className="mt-5">
                  <Button asChild size="sm">
                    <Link href={`/listings?type=${activeMega.mode}`}>
                      Explore {activeMega.label}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen ? (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 shadow-dropdown lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <CurrencySwitcher currentCurrency={currentCurrency} />
            <Button asChild size="sm">
              <Link href="/login">My Account</Link>
            </Button>
          </div>
          <nav className="flex flex-col space-y-1">
            <Link
              href="/listings"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              Marketplace
            </Link>
            <Link
              href="/listings?type=rent"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              Rent STEM Kits
            </Link>
            <Link
              href="/listings?type=buy"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              Buy STEM Kits
            </Link>
            <Link
              href="/signup?role=vendor"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              Sell or Rent Out Equipment
            </Link>
            <Link
              href="/#workshops"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              Lab Guides & Workshops
            </Link>
            <Link
              href="/#faq"
              className="rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-surface-subtle"
            >
              FAQ
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
