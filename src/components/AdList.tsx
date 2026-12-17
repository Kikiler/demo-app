import { deleteAdvert, modifyAdvert } from "@/app/api/listings/actions";
import { SerializedAd } from "./AdBoard";

export function AdList(props: { list: SerializedAd[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {props.list.map((ad) => (
        <li
          key={ad.id}
          className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
        >
          <form
            className="flex flex-1 items-center gap-3"
            action={modifyAdvert}
          >
            <button
              className="cursor-pointer rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700"
              type="submit"
            >
              Modify
            </button>
          </form>
          <form action={deleteAdvert}>
            <input type="hidden" name="id" value={ad.id} />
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
  );
}
