import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { tasks } from "@/db/schema";
import { TaskBoard, type SerializedTask } from "@/components/TaskBoard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const version = process.env.APP_VERSION ?? "local-dev";
  let initialTasks: SerializedTask[] = [];
  let dbConnected = true;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(tasks)
      .orderBy(desc(tasks.createdAt));

    initialTasks = rows.map((row) => ({
      id: row.id,
      title: row.title,
      completed: row.completed,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch (err) {
    console.error("Failed to fetch tasks:", err);
    dbConnected = false;
  }

  return (
    <main className="mx-auto max-w-[780px] px-5 py-10">
      <header className="mb-6 rounded-[10px] border border-slate-300 border-l-[5px] border-l-sky-600 bg-white p-6">
        <h1 className="mb-1.5 text-[1.65rem] font-bold text-slate-900">
          ECAM CI/CD Demo — TaskBoard
        </h1>
        <p className="text-[0.92rem] text-slate-500">
          Next.js App Router + PostgreSQL 16 + Drizzle ORM + Docker + GitHub Actions
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-600">
            Version : <code>{version}</code>
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
              dbConnected
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            PostgreSQL : {dbConnected ? "Connecté" : "Indisponible"}
          </span>
        </div>
      </header>

      <TaskBoard initialTasks={initialTasks} />

      <footer className="mt-6 text-center text-xs text-slate-500">
        Endpoint de santé : <code>GET /api/health</code> — Stockage persistant via
        volume Docker <code>pgdata</code>
      </footer>
    </main>
  );
}
