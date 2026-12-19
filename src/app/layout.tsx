import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { cookies } from "next/headers";
import * as React from "react";
import "./globals.css";
import { HeaderNav } from "@/components/organisms/header-nav";
import { Footer } from "@/components/organisms/footer";
import { CookieConsentBanner } from "@/components/organisms/cookie-consent-banner";
import { RouteProgressBar } from "@/components/atoms/route-progress-bar";
import { SITE_CONFIG } from "@/config/site";
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import { getCartSummary } from "@/lib/repositories/cart.repo";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Rent & Buy STEM Equipment and Science Kits`,
  description: SITE_CONFIG.tagline,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const currentCurrency: CurrencyCode = isValidCurrency(cookieVal)
    ? cookieVal
    : DEFAULT_CURRENCY;
  const cartSummary = await getCartSummary(currentCurrency);

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <React.Suspense fallback={null}>
          <RouteProgressBar />
        </React.Suspense>
        <HeaderNav
          currentCurrency={currentCurrency}
          cartCount={cartSummary.lineCount}
        />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
