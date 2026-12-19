import { format } from "date-fns";

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

/**
 * Formats a local Date object (such as from react-day-picker) to YYYY-MM-DD
 * without calling .toISOString() (which shifts UTC+1 local midnight back 1 day).
 */
export function toIsoDateLocal(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

/**
 * Strictly validates a calendar YYYY-MM-DD string (rejecting impossible dates like 2026-02-31)
 * and returns its exact UTC midnight timestamp in ms, or null if invalid.
 */
export function parseIsoDateToUtcMs(iso: string | undefined | null): number | null {
  if (!iso) return null;
  const match = ISO_DATE_RE.exec(iso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utcMs;
}

/**
 * Converts a validated YYYY-MM-DD string back to a local-midnight Date for calendar UI binding.
 */
export function isoToLocalDate(iso: string | undefined | null): Date | undefined {
  const utcMs = parseIsoDateToUtcMs(iso);
  if (utcMs === null) return undefined;
  const d = new Date(utcMs);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

/**
 * Returns the earliest valid "today" UTC-midnight timestamp across global timezones (UTC-14h buffer)
 * so buyers in Austin (UTC-6), London (UTC), and Lagos (UTC+1) never get false past-date rejections.
 */
export function earliestGlobalTodayUtcMs(): number {
  const buffered = new Date(Date.now() - 14 * 60 * 60 * 1000);
  return Date.UTC(
    buffered.getUTCFullYear(),
    buffered.getUTCMonth(),
    buffered.getUTCDate()
  );
}

/**
 * Night-based integer rental day difference (e.g. Dec 20 -> Dec 21 = 1 day), immune to DST shifts.
 * Returns null if dates are invalid or returnDate <= pickupDate.
 */
export function calculateRentalDays(
  pickupIso: string | undefined | null,
  returnIso: string | undefined | null
): number | null {
  const startMs = parseIsoDateToUtcMs(pickupIso);
  const endMs = parseIsoDateToUtcMs(returnIso);
  if (startMs === null || endMs === null || endMs <= startMs) return null;
  const days = Math.round((endMs - startMs) / MS_PER_DAY);
  if (days < 1 || days > 365) return null;
  return days;
}

export function formatShortIsoDate(iso: string | undefined | null): string {
  const local = isoToLocalDate(iso);
  if (!local) return "";
  return format(local, "dd MMM yyyy");
}
