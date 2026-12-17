import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { advertisements } from "@/db/schema";
import { SerializedAd } from "@/components/AdBoard";

export const dynamic = "force-dynamic";
export default async function ListingsPage() {
  const version = process.env.APP_VERSION ?? "local-dev";
  let initialAds: SerializedAd[] = [];
  let dbConnected = true;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(advertisements)
      .where(
        eq(
          advertisements.id,
          Number(location.href.charAt(location.href.length - 1)),
        ),
      );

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
    <main className="mx-auto max-w-[780px] flex flex-col gap-5 px-5 py-10">
      <h2>{initialAds[0].title}</h2>
      <p>{initialAds[0].description}</p>
      <p>{initialAds[0].price}</p>
    </main>
  );
}
