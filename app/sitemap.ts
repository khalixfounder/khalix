import type { MetadataRoute } from "next";
import { LANGS, SITE } from "@/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [l, `${SITE}/${l}`]));
  return LANGS.map((l) => ({ url: `${SITE}/${l}`, alternates: { languages } }));
}
