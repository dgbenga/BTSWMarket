"use client";

import * as React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, Globe } from "lucide-react";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { setDisplayCurrencyAction } from "@/lib/actions/currency";
import { cn } from "@/lib/utils";

interface CurrencySwitcherProps {
  currentCurrency: CurrencyCode;
  isLightText?: boolean;
}

export function CurrencySwitcher({
  currentCurrency,
  isLightText = false,
}: CurrencySwitcherProps) {
  const [selected, setSelected] = React.useState<CurrencyCode>(currentCurrency);
  const [isPending, startTransition] = React.useTransition();

  React.useEffect(() => {
    setSelected(currentCurrency);
  }, [currentCurrency]);

  const handleSelect = (code: CurrencyCode) => {
    setSelected(code);
    startTransition(async () => {
      await setDisplayCurrencyAction(code);
    });
  };

  const active = CURRENCIES[selected];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          disabled={isPending}
          aria-label="Select display currency"
          className={cn(
            "inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors cursor-pointer",
            isLightText
              ? "border-white/25 bg-white/10 text-on-dark hover:bg-white/20"
              : "border-border bg-background text-foreground hover:bg-surface-subtle"
          )}
        >
          <Globe className="h-3.5 w-3.5" />
          <span>
            {active.symbol} {active.code}
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-80" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-36 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-dropdown"
        >
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
            const item = CURRENCIES[code];
            const isActive = code === selected;
            return (
              <DropdownMenu.Item
                key={code}
                onSelect={() => handleSelect(code)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors",
                  isActive
                    ? "bg-primary-soft text-primary-text font-bold"
                    : "hover:bg-surface-subtle text-foreground"
                )}
              >
                <span>{item.label}</span>
                {isActive ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
