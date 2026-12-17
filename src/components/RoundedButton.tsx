import Link from "next/link";

export function RoundedButton(props: { src: string; content: string }) {
  return (
    <Link className="border-solid border-2 p-5 rounded-full" href={props.src}>
      {props.content}
    </Link>
  );
}
