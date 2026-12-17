"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { tasks } from "@/db/schema";

export async function addTask(formData: FormData) {
  const rawTitle = formData.get("title");
  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  if (!title) return;

  const db = getDb();
  await db.insert(tasks).values({ title });
  revalidatePath("/");
}

export async function modifyTask(formData: FormData) {
  const rawId = formData.get("id");
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return;

  const completed = formData.get("completed") === "on";

  const db = getDb();
  await db.update(tasks).set({ completed }).where(eq(tasks.id, id));
  revalidatePath("/");
}

export async function deleteTask(formData: FormData) {
  const rawId = formData.get("id");
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return;

  const db = getDb();
  await db.delete(tasks).where(eq(tasks.id, id));
  revalidatePath("/");
}
