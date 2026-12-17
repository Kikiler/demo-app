import {
  addAdvert,
  deleteAdvert,
  modifyAdvert,
} from "@/app/api/listings/actions";

export interface SerializedAd {
  id: number;
  title: string;
  description: string;
  price: number;
  createdAt: string;
}

export function AdBoard() {
  return (
    <section className="rounded-[10px] border border-slate-300 bg-white p-5">
      <form className="mb-5 flex gap-2.5" action={addAdvert}>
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
    </section>
  );
}
