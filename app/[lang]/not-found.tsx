import Link from "next/link";
import { getContent } from "@/content";

export default function NotFound() {
  const c = getContent("uz").notFound, e = getContent("en").notFound;
  return <main className="lost"><h1>{c.title}</h1><p>{e.title}</p><Link className="btn" href="/">{c.back}</Link></main>;
}
