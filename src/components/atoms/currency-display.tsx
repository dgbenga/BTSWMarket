import { formatMoney, type CurrencyCode } from "@/lib/currency";

interface CurrencyDisplayProps {
  priceMinor: number;
  baseCurrency: CurrencyCode;
  displayCurrency: CurrencyCode;
  suffix?: string;
  className?: string;
}

export function CurrencyDisplay({
  priceMinor,
  baseCurrency,
  displayCurrency,
  suffix,
  className,
}: CurrencyDisplayProps) {
  return (
    <span className={className}>
      {formatMoney(priceMinor, baseCurrency, displayCurrency)}
      {suffix ? <span className="font-normal text-muted-foreground">{suffix}</span> : null}
    </span>
  );
}
