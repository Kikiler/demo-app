import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const AdId = Number(id);
  const body = (await request.json()) as {
    title?: unknown;
    description?: unknown;
    price?: unknown;
  };
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description : "";
  const Price = typeof body.price === "string" ? body.price.trim() : "";
  const price = Number(Price);

  const db = getDb();
  const [updated] = await db
    .update(advertisements)
    .set({ title, description, price })
    .where(eq(advertisements.id, AdId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "ad not found" }, { status: 404 });
  }

  return NextResponse.json(updated);
}
