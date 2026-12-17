import { addTask, deleteTask, modifyTask } from "@/app/actions";

export interface SerializedTask {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export function TaskBoard({ initialTasks }: { initialTasks: SerializedTask[] }) {
  return (
    <section className="card">
      <form className="form" action={addTask}>
        <input
          className="input"
          type="text"
          name="title"
          placeholder="Ajouter une tâche (persistée dans PostgreSQL)..."
          maxLength={200}
          required
        />
        <button className="btn btn-primary" type="submit">
          Ajouter
        </button>
      </form>

      {initialTasks.length === 0 ? (
        <p className="empty">
          Aucune tâche pour l&apos;instant. Ajoutez-en une pour tester la persistance
          PostgreSQL + Drizzle ORM !
        </p>
      ) : (
        <ul className="task-list">
          {initialTasks.map((task) => (
            <li key={task.id} className="task-item">
              <form className="task-left" action={modifyTask}>
                <input type="hidden" name="id" value={task.id} />
                <input
                  type="checkbox"
                  name="completed"
                  defaultChecked={task.completed}
                />
                <span className={`task-title ${task.completed ? "done" : ""}`}>
                  {task.title}
                </span>
                <button className="btn btn-primary" type="submit">
                  Modify
                </button>
              </form>
              <form action={deleteTask}>
                <input type="hidden" name="id" value={task.id} />
                <button className="btn btn-danger" type="submit">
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
