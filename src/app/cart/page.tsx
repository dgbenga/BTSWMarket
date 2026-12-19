import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { CartItemsView } from "@/components/organisms/cart-items-view";
import { SITE_CONFIG } from "@/config/site";
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import { getCartSummary } from "@/lib/repositories/cart.repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Booking Cart — ${SITE_CONFIG.name}`,
};

export default async function CartPage() {
  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(CURRENCY_COOKIE_NAME)?.value;
  const displayCurrency: CurrencyCode = isValidCurrency(cookieVal)
    ? cookieVal
    : DEFAULT_CURRENCY;

  const summary = await getCartSummary(displayCurrency);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-24 sm:px-8 lg:px-16">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground sm:text-sm">
        <Link href="/" className="hover:text-primary-text">
          Home
        </Link>{" "}
        <span className="mx-1.5">&gt;</span>
        <span className="font-semibold text-foreground">Cart</span>
      </nav>

      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        My cart overview
      </h1>

      <div className="mt-8">
        <CartItemsView summary={summary} />
      </div>
    </div>
  );
}
