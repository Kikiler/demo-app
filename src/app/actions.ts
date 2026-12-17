"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";

export async function addAdvert(formData: FormData) {
  const rawTitle = formData.get("title");
  const rawDescr = formData.get("description");
  const rawPrice = formData.get("price");
  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const description = typeof rawDescr === "string" ? rawDescr.trim() : "";
  const Price = typeof rawPrice === "string" ? rawPrice.trim() : "";
  if (!title || !rawPrice || !rawDescr) return;
  const price = Number(Price);

  const db = getDb();
  await db
    .insert(advertisements)
    .values({ title: title, description: description, price: price });
  revalidatePath("/");
}

export async function modifyAdvert(formData: FormData) {
  const rawTitle = formData.get("title");
  const rawDescr = formData.get("description");
  const rawPrice = formData.get("price");
  const rawId = formData.get("rawId");
  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const description = typeof rawDescr === "string" ? rawDescr.trim() : "";
  const Price = typeof rawPrice === "string" ? rawPrice.trim() : "";
  if (!title || !rawPrice || !rawDescr) return;
  const price = Number(Price);
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return;

  const db = getDb();
  await db
    .update(advertisements)
    .set({ title: title, description: description, price: price })
    .where(eq(advertisements.id, id));
  revalidatePath("/");
}

export async function deleteAdvert(formData: FormData) {
  const rawId = formData.get("id");
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return;

  const db = getDb();
  await db.delete(advertisements).where(eq(advertisements.id, id));
  revalidatePath("/");
}
