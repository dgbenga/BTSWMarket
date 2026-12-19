"use server";

import { revalidatePath } from "next/cache";
import {
  addItemToCartRepo,
  clearCartRepo,
  removeCartLineRepo,
} from "@/lib/repositories/cart.repo";
import {
  AddToCartSchema,
  type AddToCartInput,
} from "@/lib/validations/cart";

export async function addToCartAction(rawInput: AddToCartInput): Promise<
  | { ok: true; lineCount: number }
  | { ok: false; error: string }
> {
  const parsed = AddToCartSchema.safeParse(rawInput);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Please check your booking details.";
    return { ok: false, error: firstIssue };
  }

  const result = await addItemToCartRepo(parsed.data);
  if (!result.ok) {
    return result;
  }

  revalidatePath("/", "layout");
  return { ok: true, lineCount: result.lineCount };
}

export async function removeFromCartAction(lineKey: string): Promise<{ ok: true }> {
  if (typeof lineKey === "string" && lineKey.length > 0 && lineKey.length <= 160) {
    await removeCartLineRepo(lineKey);
    revalidatePath("/", "layout");
  }
  return { ok: true };
}

export async function clearCartAction(): Promise<{ ok: true }> {
  await clearCartRepo();
  revalidatePath("/", "layout");
  return { ok: true };
}
