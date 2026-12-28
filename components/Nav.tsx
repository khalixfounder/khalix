"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LANGS, type Content, type Lang } from "@/content";

// Telefon brauzerining yuqori paneli ham bo'lim rangida
const BAR: Record<string, string> = { taskflow: "#061240", joyspace: "#07020d", kovex: "#05070f", myestro: "#f57628", process: "#050a1c", contact: "#050a1c" };

export default function Nav({ c, lang }: { c: Content; lang: Lang }) {
  const [dark, setDark] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    // Menyu rangi ostidagi bo'limga moslashadi
    const run = () => {
      const s = document.elementsFromPoint(innerWidth / 2, 60).find((e) => e.closest("[data-film],[data-tone]"))?.closest<HTMLElement>("[data-film],[data-tone]"); if (!s) return;
      setDark(s.dataset.tone === "dark"); document.querySelector<HTMLMetaElement>("meta[name=theme-color]")?.setAttribute("content", BAR[s.id] ?? "#f2f3f7");
    };
    run(); addEventListener("scroll", run, { passive: true }); return () => removeEventListener("scroll", run);
  }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  // Kichik ekranda menyu har dasturning rangi va haqiqiy ekrani bilan ochiladi
  useEffect(() => { document.documentElement.classList.toggle("menu", open); }, [open]);
  const links: [string, string, string?][] = [["taskflow", "Task Flow", "taskflow"], ["joyspace", "JoySpace", "joy-home"], ["kovex", "KoveX Go", "kovex-list"], ["cora", "Cora", "coradesk"], ["myestro", "MyEstro", "estro-home"], ["process", c.nav.process], ["contact", c.nav.contact]];
  return (
    <header className={`nav${dark ? " dark" : ""}${open ? " open" : ""}`}>
      <a className="brand" href="#office" aria-label="KHALIX Solutions"><Image src="/ofis3d/brand/mark.webp" alt="" width={34} height={34} priority /><span>KHALIX <i>Solutions</i></span></a>
      <nav id="menu" aria-label={c.nav.menu}>{links.map(([id, name, shot]) => <a href={`#${id}`} key={id} className={`to-${id}`} onClick={() => setOpen(false)}><span>{name}</span>{shot && <Image src={`/screens/${shot}.webp`} alt="" width={shot.includes("-") ? 460 : 1080} height={shot.includes("-") ? 995 : 675} sizes="50vw" />}</a>)}</nav>
      <div className="langs" role="group" aria-label={c.nav.lang}>{LANGS.map((l) => <a key={l} href={`/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{{ uz: "O‘z", ru: "Рус", en: "Eng" }[l]}</a>)}</div>
      <a className="btn small" href="#contact" onClick={() => setOpen(false)}>{c.nav.contact}</a>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? c.nav.close : c.nav.menu} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}
