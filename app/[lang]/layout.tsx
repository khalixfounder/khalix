import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getContent, hasLang, LANGS, SITE } from "@/content";
import "../globals.css";

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
// Ochilish pardasi bir tashrifda bir marta: til almashganda qaytarilmaydi
const SEEN = `try{if(sessionStorage.kx)document.documentElement.classList.add("seen");sessionStorage.kx=1}catch(e){}`;
export const viewport: Viewport = { themeColor: "#f2f3f7" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params; if (!hasLang(lang)) return {};
  const { title, description } = getContent(lang).meta;
  return {
    metadataBase: new URL(SITE), title, description,
    alternates: { canonical: `/${lang}`, languages: { ...Object.fromEntries(LANGS.map((l) => [l, `/${l}`])), "x-default": "/uz" } },
    openGraph: { title, description, url: `/${lang}`, siteName: "KHALIX Solutions", type: "website", images: [{ url: "/stills/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/stills/og.jpg"] },
  };
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params; if (!hasLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head><link rel="preload" href="/ofis3d/font/onest-latin.woff2" as="font" type="font/woff2" crossOrigin="" />{lang === "ru" && <link rel="preload" href="/ofis3d/font/onest-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="" />}<script dangerouslySetInnerHTML={{ __html: SEEN }} /></head>
      <body><div className="curtain" aria-hidden="true"><i /><i /><span /></div>{children}</body>
    </html>
  );
}
