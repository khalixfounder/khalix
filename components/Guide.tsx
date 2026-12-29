"use client";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { reduced } from "./useFilm";

const START = 1900, REST = 10000; // ms: parda ochilgach boshlanadi, tegilgandan keyin shuncha tinch turilsa davom etadi

// Pastdagi yo'lboshchi. Hech narsa bosilmasa sahifa o'zi sekin suriladi, foydalanuvchi tekkan zahoti to'xtaydi
export default function Guide({ c }: { c: Content }) {
  const [auto, setAuto] = useState(false), [mini, setMini] = useState(false), [busy, setBusy] = useState(false), [next, setNext] = useState<{ id: string; name: string } | null>(null), box = useRef<HTMLDivElement>(null), off = useRef(false), rest = useRef(() => {});
  useEffect(() => {
    const list = [["taskflow", "Task Flow"], ["joyspace", "JoySpace"], ["kovex", "KoveX Go"], ["cora", "Cora"], ["myestro", "MyEstro"], ["process", c.nav.process], ["contact", c.nav.contact]];
    let key = "";
    const films = [...document.querySelectorAll(".film")], mock = document.querySelector(".mock")!;
    const run = () => { const q = mock.getBoundingClientRect(); setBusy(q.top < innerHeight - 20 && q.bottom > innerHeight - 90 && q.right > innerWidth - 124); /* test tugmalarini yopib qo'ymaslik uchun */ setMini(!films.some((f) => { const r = f.getBoundingClientRect(); return r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.8; })); const n = list.find(([id]) => document.getElementById(id)!.getBoundingClientRect().top > innerHeight * 0.5), k = n?.[0] ?? ""; if (k !== key || !k) { key = k; setNext(n ? { id: n[0], name: n[1] } : null); } };
    run(); addEventListener("scroll", run, { passive: true }); addEventListener("resize", run);
    return () => { removeEventListener("scroll", run); removeEventListener("resize", run); };
  }, [c]);

  // Kirilgach o'zi boshlanadi. Qo'l tekkanda to'xtaydi, tinch turilsa davom etadi. Tugma bilan yoki test va tanlovda to'xtatilsa, qayta boshlanmaydi
  useEffect(() => {
    if (reduced()) return; let t = 0, held = false; const root = document.documentElement, last = document.getElementById("contact")!;
    const arm = (ms: number) => { clearTimeout(t); t = window.setTimeout(() => {
      if (off.current || last.getBoundingClientRect().top <= 1) return;
      if (held || document.hidden || root.classList.contains("walking") || root.classList.contains("menu")) return arm(REST);
      setAuto(true);
    }, ms); };
    rest.current = () => arm(REST);
    const again = () => arm(REST); addEventListener("popstate", again); // "Orqaga" ham tegish hisoblanadi
    const hit = (e: Event) => {
      if (e.type === "pointerdown" || e.type === "touchstart") held = true; else if (e.type === "touchend" || e.type === "touchcancel") held = (e as TouchEvent).touches.length > 0;
      const el = e.target instanceof Element ? e.target : null; if (el && box.current?.contains(el) && el.closest("button")) return;
      setAuto(false); if (el?.closest(".mock,.choose,.tabs,.board") && e.type !== "wheel" && !e.type.startsWith("touch")) off.current = true; arm(REST);
    };
    // Bosib turilganda boshlanmaydi. Barmoq surishga o'tsa pointercancel keladi, tugashini touchend bildiradi.
    // Brauzerning o'z scroll chizig'ida pointerup kelmaydi, shuning uchun tugmasiz harakat ham qo'yib yuborish hisoblanadi
    const free = (e: PointerEvent) => {
      if (!held || (e.type === "pointercancel" && e.pointerType === "touch") || (e.type === "pointermove" && (e.pointerType !== "mouse" || e.buttons))) return;
      held = false; arm(REST);
    };
    arm(START); const evs = ["wheel", "touchstart", "touchend", "touchcancel", "keydown", "pointerdown"] as const; evs.forEach((e) => addEventListener(e, hit, { passive: true }));
    const ups = ["pointerup", "pointercancel", "pointermove"] as const; ups.forEach((e) => addEventListener(e, free, { passive: true }));
    return () => { clearTimeout(t); removeEventListener("popstate", again); evs.forEach((e) => removeEventListener(e, hit)); ups.forEach((e) => removeEventListener(e, free)); };
  }, []);

  useEffect(() => {
    if (!auto) return;
    let raf = 0, was = performance.now(), y = scrollY, v = 0; const films = [...document.querySelectorAll<HTMLElement>(".film")], last = document.getElementById("contact")!;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - was) / 1000), H = innerHeight; was = now;
      if (last.getBoundingClientRect().top <= 1 || document.documentElement.classList.contains("walking")) return setAuto(false);
      // Sahifani boshqa narsa siljitdi (orqaga, qidiruv, scroll chizig'i): eski joyga qaytarmaymiz
      if (Math.abs(scrollY - y) > 4) { setAuto(false); return rest.current(); }
      // Sahnada tezroq, matnli bo'limda o'qishga ulguradigan sekinlikda
      const film = films.some((f) => { const r = f.getBoundingClientRect(); return r.top < H * 0.5 && r.bottom > H * 0.9; });
      v += ((film ? 0.2 : 0.1) * H - v) * (1 - Math.exp(-dt * 2)); y += v * dt; scrollTo({ top: y, behavior: "instant" }); raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // "Orqaga" bosilganda brauzer joyni tiklaydi, shu zahoti surilish to'xtamasa tiklay olmaydi
    const back = () => { cancelAnimationFrame(raf); setAuto(false); rest.current(); }; addEventListener("popstate", back);
    return () => { cancelAnimationFrame(raf); removeEventListener("popstate", back); };
  }, [auto]);

  return (
    <div className="guide" ref={box} data-off={next && !busy ? undefined : ""} data-mini={mini ? "" : undefined}>
      <a href={`#${next?.id ?? "contact"}`} onClick={() => setAuto(false)}><span>{c.guide.next}:</span> <b>{next?.name ?? c.nav.contact}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" /></svg></a>
      <button type="button" aria-label={auto ? c.guide.stop : c.guide.play} title={auto ? c.guide.stop : c.guide.play} onClick={() => { off.current = auto; setAuto(!auto); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto ? "M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" : "M8 5v14l11-7z"} /></svg></button>
    </div>
  );
}
