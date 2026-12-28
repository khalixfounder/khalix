import { NextResponse, type NextRequest } from "next/server";
import { LANGS } from "./content/langs";

// Tilsiz manzil brauzer tiliga qarab /uz, /ru yoki /en ga yo'naltiriladi
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LANGS.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const wanted = (request.headers.get("accept-language") || "").toLowerCase().split(",").map((v) => v.trim().slice(0, 2));
  const lang = wanted.find((v) => (LANGS as readonly string[]).includes(v)) || "uz";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
