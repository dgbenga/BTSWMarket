"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { DayPicker, type DateRange } from "react-day-picker";
import { addMonths, startOfToday } from "date-fns";
import { CalendarDays, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calculateRentalDays,
  formatShortIsoDate,
  isoToLocalDate,
  toIsoDateLocal,
} from "@/lib/dates";
import "react-day-picker/style.css";

interface DateRangeModalProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  pickupDate?: string;
  returnDate?: string;
  onApply: (pickupIso: string, returnIso: string) => void;
}

export function DateRangeModal({
  open,
  onOpenChange,
  pickupDate,
  returnDate,
  onApply,
}: DateRangeModalProps) {
  const today = React.useMemo(() => startOfToday(), []);
  const endMonth = React.useMemo(() => addMonths(today, 18), [today]);

  const [draftRange, setDraftRange] = React.useState<DateRange | undefined>(() => {
    const from = isoToLocalDate(pickupDate);
    const to = isoToLocalDate(returnDate);
    return from ? { from, to } : undefined;
  });

  React.useEffect(() => {
    if (open) {
      const from = isoToLocalDate(pickupDate);
      const to = isoToLocalDate(returnDate);
      setDraftRange(from ? { from, to } : undefined);
    }
  }, [open, pickupDate, returnDate]);

  const draftPickupIso = draftRange?.from
    ? toIsoDateLocal(draftRange.from)
    : undefined;
  const draftReturnIso = draftRange?.to
    ? toIsoDateLocal(draftRange.to)
    : undefined;

  const isSameDaySelection = Boolean(
    draftPickupIso && draftReturnIso && draftPickupIso === draftReturnIso
  );
  const validDays = calculateRentalDays(draftPickupIso, draftReturnIso);

  const handleConfirm = () => {
    if (draftPickupIso && draftReturnIso && validDays !== null) {
      onApply(draftPickupIso, draftReturnIso);
      onOpenChange(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-surface-dark/55 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-[390px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-background p-4 shadow-dropdown sm:p-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-primary" />
              <Dialog.Title className="font-display text-lg font-bold text-foreground">
                Pickup &amp; Return Dates
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close calendar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="mt-2.5 text-xs text-muted-foreground">
            Select your school&apos;s pickup date and return date (minimum 1-day rental).
          </Dialog.Description>

          <div className="mt-3 flex justify-center">
            <DayPicker
              mode="range"
              selected={draftRange}
              onSelect={setDraftRange}
              startMonth={today}
              endMonth={endMonth}
              disabled={{ before: today }}
              showOutsideDays
            />
          </div>

          {/* Selection Summary & Edge-Case Feedback */}
          <div className="mt-3 rounded-xl bg-surface-subtle p-3 text-xs">
            {validDays !== null && draftPickupIso && draftReturnIso ? (
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>
                  {formatShortIsoDate(draftPickupIso)} &rarr;{" "}
                  {formatShortIsoDate(draftReturnIso)}
                </span>
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-primary-text font-bold">
                  {validDays} {validDays === 1 ? "day" : "days"}
                </span>
              </div>
            ) : isSameDaySelection ? (
              <p className="font-medium text-primary-text">
                Choose a return date at least 1 day after your pickup date.
              </p>
            ) : draftPickupIso ? (
              <p className="text-muted-foreground">
                Pickup: <strong className="text-foreground">{formatShortIsoDate(draftPickupIso)}</strong>{" "}
                — now tap your return date.
              </p>
            ) : (
              <p className="text-muted-foreground">
                Tap a start date and an end date on the calendar above.
              </p>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={validDays === null}
              onClick={handleConfirm}
            >
              Apply Dates
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
