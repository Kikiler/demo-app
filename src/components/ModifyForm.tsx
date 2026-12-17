import { deleteAdvert, modifyAdvert } from "@/app/api/listings/actions";
import { SerializedAd } from "./AdBoard";
import { RoundedButton } from "./RoundedButton";

export function ModifyForm() {
  return (
    <form className="flex flex-col gap-2.5" action={deleteAdvert}>
      <input
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
        type="text"
        name="title"
        id="title"
        placeholder="Title of the product"
        maxLength={200}
        required
      />
      <input
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
        type="text"
        name="description"
        id="description"
        placeholder="Description of the product"
        maxLength={200}
        required
      />
      <input
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
        type="number"
        name="price"
        id="price"
        placeholder="Price"
        maxLength={200}
        required
        min="0"
      />
      <RoundedButton content="Modify it" src="/edit" />
      <button
        className="cursor-pointer rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
        type="submit"
      >
        Supprimer
      </button>
    </form>
  );
}
