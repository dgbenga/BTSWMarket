import { z } from "zod";
import {
  calculateRentalDays,
  earliestGlobalTodayUtcMs,
  parseIsoDateToUtcMs,
} from "@/lib/dates";

export const AddToCartSchema = z
  .object({
    listingId: z.string().trim().min(1).max(64),
    mode: z.enum(["rent", "buy"]),
    quantity: z.number().int().min(1, "Quantity must be at least 1.").max(100),
    pickupDate: z.string().trim().optional(),
    returnDate: z.string().trim().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.mode === "rent") {
      if (!val.pickupDate || !val.returnDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["pickupDate"],
          message: "Please choose pickup and return dates before booking.",
        });
        return;
      }

      const pickupMs = parseIsoDateToUtcMs(val.pickupDate);
      const returnMs = parseIsoDateToUtcMs(val.returnDate);
      if (pickupMs === null || returnMs === null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["pickupDate"],
          message: "Please select valid calendar dates.",
        });
        return;
      }

      if (pickupMs < earliestGlobalTodayUtcMs()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["pickupDate"],
          message: "Pickup date cannot be in the past.",
        });
        return;
      }

      const days = calculateRentalDays(val.pickupDate, val.returnDate);
      if (days === null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["returnDate"],
          message:
            "Return date must be between 1 and 365 days after your pickup date.",
        });
      }
    }
  });

export type AddToCartInput = z.infer<typeof AddToCartSchema>;

export const SupplierInquirySchema = z.object({
  listingTitle: z.string().trim().min(1).max(160),
  senderName: z.string().trim().min(2, "Please enter your name.").max(80),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your school or organization.")
    .max(120),
  contactEmailOrPhone: z
    .string()
    .trim()
    .min(5, "Please share an email or phone number so we can reply.")
    .max(120),
  message: z
    .string()
    .trim()
    .min(8, "Please include a brief note about the dates or quantity you need.")
    .max(800),
});
