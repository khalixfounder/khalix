import uz from "./uz";
import en from "./en";
import ru from "./ru";
import type { Lang } from "./langs";

export type { Content } from "./uz";
export { LANGS, hasLang, type Lang } from "./langs";
const all = { uz, en, ru };
export const getContent = (l: Lang) => all[l];

export const LINKS = { telegram: "https://t.me/khalix_ceo", instagram: "https://instagram.com/khalixfounder", whatsapp: "https://wa.me/998889304030", tel: "tel:+998889304030", phone: "+998 88 930 40 30" };
// Boshqa domen kerak bo'lsa NEXT_PUBLIC_SITE_URL ga yoziladi
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://khalix.uz";
