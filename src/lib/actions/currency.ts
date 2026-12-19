"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { CURRENCY_COOKIE_NAME, isValidCurrency, type CurrencyCode } from "@/lib/currency";

export async function setDisplayCurrencyAction(nextCurrency: CurrencyCode) {
  if (!isValidCurrency(nextCurrency)) {
    return { ok: false, error: "Unsupported currency" };
  }
  const cookieStore = await cookies();
  cookieStore.set(CURRENCY_COOKIE_NAME, nextCurrency, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: false,
  });
  revalidatePath("/", "layout");
  return { ok: true, currency: nextCurrency };
}
