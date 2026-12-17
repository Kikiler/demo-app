import { addTask, deleteTask, modifyTask } from "@/app/actions";

export interface SerializedTask {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export function TaskBoard({ initialTasks }: { initialTasks: SerializedTask[] }) {
  return (
    <section className="rounded-[10px] border border-slate-300 bg-white p-5">
      <form className="mb-5 flex gap-2.5" action={addTask}>
        <input
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
          type="text"
          name="title"
          placeholder="Ajouter une tâche (persistée dans PostgreSQL)..."
          maxLength={200}
          required
        />
        <button
          className="cursor-pointer rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
          type="submit"
        >
          Ajouter
        </button>
      </form>

      {initialTasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          Aucune tâche pour l&apos;instant. Ajoutez-en une pour tester la persistance
          PostgreSQL + Drizzle ORM !
        </p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {initialTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
            >
              <form className="flex flex-1 items-center gap-3" action={modifyTask}>
                <input type="hidden" name="id" value={task.id} />
                <input
                  className="h-4 w-4 cursor-pointer accent-sky-600"
                  type="checkbox"
                  name="completed"
                  defaultChecked={task.completed}
                />
                <span
                  className={`flex-1 text-sm ${
                    task.completed ? "text-slate-400 line-through" : "text-slate-800"
                  }`}
                >
                  {task.title}
                </span>
                <button
                  className="cursor-pointer rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700"
                  type="submit"
                >
                  Modify
                </button>
              </form>
              <form action={deleteTask}>
                <input type="hidden" name="id" value={task.id} />
                <button
                  className="cursor-pointer rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                  type="submit"
                >
                  Supprimer
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
