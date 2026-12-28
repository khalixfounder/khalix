export const LANGS = ["uz", "ru", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const hasLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
