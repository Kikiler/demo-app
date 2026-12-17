import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const AdId = Number(id);
  const db = getDb();
  const [deleted] = await db
    .delete(advertisements)
    .where(eq(advertisements.id, AdId))
    .returning();

  if (!deleted) {
    return NextResponse.json({ error: "Ad not found" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id: AdId });
}
