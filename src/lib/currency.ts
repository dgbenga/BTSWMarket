export type CurrencyCode = "NGN" | "GBP" | "USD";

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  /** Exchange rate relative to 1 USD for clean display conversion */
  ratePerUsd: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  NGN: {
    code: "NGN",
    symbol: "₦",
    label: "NGN (₦)",
    locale: "en-NG",
    ratePerUsd: 1550,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    label: "GBP (£)",
    locale: "en-GB",
    ratePerUsd: 0.79,
  },
  USD: {
    code: "USD",
    symbol: "$",
    label: "USD ($)",
    locale: "en-US",
    ratePerUsd: 1,
  },
};

export const CURRENCY_COOKIE_NAME = "btsw_currency";
export const DEFAULT_CURRENCY: CurrencyCode = "NGN";

export function isValidCurrency(value: string | undefined | null): value is CurrencyCode {
  return value === "NGN" || value === "GBP" || value === "USD";
}

/**
 * Convert minor units (kobo/pence/cents) from baseCurrency into displayCurrency major units.
 */
export function convertMinorToMajor(
  priceMinor: number,
  baseCurrency: CurrencyCode,
  displayCurrency: CurrencyCode
): number {
  const baseMajor = priceMinor / 100;
  if (baseCurrency === displayCurrency) {
    return baseMajor;
  }
  const usdAmount = baseMajor / CURRENCIES[baseCurrency].ratePerUsd;
  return usdAmount * CURRENCIES[displayCurrency].ratePerUsd;
}

export function formatMoney(
  priceMinor: number,
  baseCurrency: CurrencyCode,
  displayCurrency: CurrencyCode = DEFAULT_CURRENCY
): string {
  const converted = convertMinorToMajor(priceMinor, baseCurrency, displayCurrency);
  const meta = CURRENCIES[displayCurrency];
  const rounded = displayCurrency === "NGN" ? Math.round(converted / 100) * 100 : Math.round(converted * 100) / 100;

  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: meta.code,
    minimumFractionDigits: displayCurrency === "NGN" ? 0 : 2,
    maximumFractionDigits: displayCurrency === "NGN" ? 0 : 2,
  }).format(rounded);
}
