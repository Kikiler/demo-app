import { deleteAdvert, modifyAdvert } from "@/app/api/listings/actions";
import { SerializedAd } from "./AdBoard";
import Link from "next/link";

export function AdList(props: { list: SerializedAd[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {props.list.map((ad) => (
        <li
          key={ad.id}
          className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
        >
          <div className="flex flex-col gap-5">
            <p>{ad.title}</p>
            <p>{ad.createdAt}</p>
            <p>{ad.description}</p>
            <p>{ad.price}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
