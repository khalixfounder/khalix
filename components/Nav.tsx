"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LANGS, type Content, type Lang } from "@/content";

export default function Nav({ c, lang }: { c: Content; lang: Lang }) {
  const [dark, setDark] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    // Menyu rangi ostidagi bo'limga moslashadi
    const run = () => {
      const s = document.elementsFromPoint(innerWidth / 2, 60).find((e) => e.closest("[data-film],[data-tone]"))?.closest<HTMLElement>("[data-film],[data-tone]"); if (!s) return;
      setDark(s.id === "office" ? (scrollY - s.offsetTop) / (s.offsetHeight - innerHeight) > 0.74 && !!s.querySelector(".stage.live") : s.dataset.tone === "dark");
    };
    run(); addEventListener("scroll", run, { passive: true }); return () => removeEventListener("scroll", run);
  }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  const links = [["#joyspace", "JoySpace"], ["#kovex", "KoveX Go"], ["#cora", "Cora"], ["#taskflow", "Task Flow"], ["#myestro", "MyEstro"], ["#process", c.nav.process]];
  return (
    <header className={`nav${dark ? " dark" : ""}${open ? " open" : ""}`}>
      <a className="brand" href="#office" aria-label="KHALIX Solutions"><Image src="/ofis3d/brand/mark.webp" alt="" width={34} height={34} priority />KHALIX</a>
      <nav id="menu" aria-label={c.nav.menu}>{links.map(([h, t]) => <a href={h} key={h} onClick={() => setOpen(false)}>{t}</a>)}</nav>
      <div className="langs" role="group" aria-label={c.nav.lang}>{LANGS.map((l) => <a key={l} href={`/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{{ uz: "O‘z", ru: "Рус", en: "Eng" }[l]}</a>)}</div>
      <a className="btn small" href="#contact" onClick={() => setOpen(false)}>{c.nav.contact}</a>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? c.nav.close : c.nav.menu} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}
