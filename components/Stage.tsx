"use client";
import { useEffect, useRef } from "react";
import { SCENES } from "./scenes";
import { beats, hasGL, progressOf, reduced } from "./useFilm";

type Props = { scene: keyof typeof SCENES; label: string; still?: number };

// 3D sahna joyi. Yaqinlashganda yuklanadi, ekrandan chiqsa to'xtaydi. WebGL bo'lmasa orqadagi rasm qoladi
export default function Stage({ scene, label, still = 0.36 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!, film = host.closest<HTMLElement>("[data-film]")!, calm = reduced(), stopBeats = calm ? undefined : beats(film);
    let end: (() => void) | undefined, gone = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect(); if (!hasGL()) { host.classList.add("flat"); return; }
      try {
        const [{ mount }, build] = await Promise.all([import("./scenes/kit"), SCENES[scene]()]); if (gone) return;
        const stop = await mount(host, build, { progress: calm ? () => still : progressOf(film), still: calm });
        if (gone) stop(); else { end = stop; host.classList.add("live"); }
      } catch (err) { console.warn(scene, err); host.classList.add("flat"); }
    }, { rootMargin: "120% 0px" });
    io.observe(host);
    return () => { gone = true; io.disconnect(); stopBeats?.(); end?.(); host.classList.remove("live"); };
  }, [scene, still]);
  return <div ref={ref} className={`stage stage-${scene}`} role="img" aria-label={label} />;
}
