"use client";
import { useEffect, useRef, useState } from "react";
import { SCENES } from "./scenes";
import { beats, hasGL, progressOf, reduced } from "./useFilm";

type Props = { scene: keyof typeof SCENES; label: string; still?: number };

// 3D sahna joyi. Yaqinlashganda yuklanadi, ekrandan chiqsa to'xtaydi. WebGL bo'lmasa matn tagida rasm turadi
export default function Stage({ scene, label, still = 0.36 }: Props) {
  const ref = useRef<HTMLDivElement>(null), [turn, setTurn] = useState(0);
  // Rasm matnga tegmasligi uchun matn tugagan joy o'lchanadi
  useEffect(() => {
    const host = ref.current!, low = (q: string) => Math.max(0, ...[...host.parentElement!.querySelectorAll<HTMLElement>(q)].map((e) => e.offsetTop + e.offsetHeight));
    const fit = () => { host.style.setProperty("--intro", `${low(".intro")}px`); host.style.setProperty("--low", `${low(".beat,.steps")}px`); host.style.setProperty("--head", `${low(".beat.top")}px`); };
    const ro = new ResizeObserver(fit); ro.observe(host); document.fonts.ready.then(fit); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const host = ref.current!, film = host.closest<HTMLElement>("[data-film]")!, calm = reduced(), stopBeats = calm ? undefined : beats(film);
    let end: (() => void) | undefined, gone = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect(); if (turn > 2 || !hasGL()) { host.classList.add("flat"); return; }
      try {
        const [{ mount }, build] = await Promise.all([import("./scenes/kit"), SCENES[scene]()]); if (gone) return;
        const stop = await mount(host, build, { progress: calm ? () => still : progressOf(film), still: calm, lost: () => setTurn((n) => n + 1) });
        if (gone) stop(); else { end = stop; host.classList.add("live"); }
      } catch (err) { console.warn(scene, err); host.classList.add("flat"); }
    }, { rootMargin: "120% 0px" });
    io.observe(host);
    return () => { gone = true; io.disconnect(); stopBeats?.(); end?.(); host.classList.remove("live"); };
  }, [scene, still, turn]);
  return <div ref={ref} className={`stage stage-${scene}`} role="img" aria-label={label}><svg className="turn" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0 2.200-4 4-9 4s-9-1.800-9-4 4-4 9-4c2.300 0 4.400.400 6 1M18.500 5.500l.500 3.700-3.600.800" /></svg></div>;
}
