"use client";
import { useEffect, useState, type RefObject } from "react";
import { hasGL } from "./useFilm";

type Build = (ctx: unknown) => unknown;

// Scroll bilan bog'lanmagan 3D sahna: yaqinlashganda yuklanadi, WebGL bo'lmasa "flat" holatida qoladi
export function useScene(host: RefObject<HTMLDivElement | null>, load: () => Promise<Build>, key: unknown) {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    const el = host.current!; let end: (() => void) | undefined, gone = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); if (turn > 2 || !hasGL()) { el.classList.add("flat"); return; }
      try {
        const [{ mount }, build] = await Promise.all([import("./scenes/kit"), load()]); if (gone) return;
        const stop = await mount(el, build, { progress: () => 0, still: false, lost: () => setTurn((n) => n + 1) }); if (gone) stop(); else { end = stop; el.classList.add("live"); }
      } catch (err) { console.warn("sahna", err); el.classList.add("flat"); }
    }, { rootMargin: "20% 0px" });
    io.observe(el); return () => { gone = true; io.disconnect(); end?.(); el.classList.remove("live"); };
    // load har renderda yangi, qayta yuklash faqat key bilan
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [host, key, turn]);
}
