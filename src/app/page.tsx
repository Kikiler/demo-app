import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";
import { AdBoard, type SerializedAd } from "@/components/AdBoard";
import { AdList } from "@/components/AdList";
import Link from "next/link";
import { RoundedButton } from "@/components/RoundedButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const version = process.env.APP_VERSION ?? "local-dev";
  let initialAds: SerializedAd[] = [];
  let dbConnected = true;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(advertisements)
      .orderBy(desc(advertisements.createdAt));

    initialAds = rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch (err) {
    console.error("Failed to fetch tasks:", err);
    dbConnected = false;
  }

  return (
    <main className="mx-auto max-w-[780px] flex flex-col items-center gap-5 px-5 py-10">
      <AdList list={initialAds} />
      <RoundedButton src="/listings/new" content="Publish Yours" />
    </main>
  );
}
