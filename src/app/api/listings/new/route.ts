import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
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
    const [created] = await db
      .insert(advertisements)
      .values({ title, description, price })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/tasks error:", err);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 },
    );
  }
}
