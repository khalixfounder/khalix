"use client";
import { useEffect, useRef } from "react";
import type { Content } from "@/content";

// Yon chiziq: sichqonchali ekranda brauzer scrollbar o'rnida. Bosiladi, sudraladi, bo'lim nomini ko'rsatadi
export default function Rail({ c }: { c: Content }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, line = el.querySelector<HTMLElement>(".line")!, thumb = el.querySelector<HTMLElement>(".thumb")!, out = el.querySelector("output")!, root = document.documentElement, gone = new AbortController(), on = { signal: gone.signal, passive: true };
    const list = ([["top", "KHALIX Solutions"], ["taskflow", "Task Flow"], ["joyspace", "JoySpace"], ["kovex", "KoveX Go"], ["cora", "Cora"], ["myestro", "MyEstro"], ["process", c.nav.process], ["contact", c.nav.contact]] as const).map(([id, name]) => ({ id, name, y: 0, mark: document.createElement("i") }));
    list.slice(1).forEach((s) => line.append(s.mark));
    let H = 1, size = 40, grab = -1;
    const max = () => root.scrollHeight - innerHeight, nameAt = (y: number) => list.findLast((s) => s.y <= y + innerHeight * 0.5)!.name;
    const move = () => { const y = (scrollY / Math.max(1, max())) * (H - size); thumb.style.transform = `translateY(${y}px)`; if (grab >= 0 || !el.matches(":hover")) { out.value = nameAt(scrollY); out.style.transform = `translateY(${Math.min(innerHeight - 40, y + 10 + size / 2 - 16)}px)`; } };
    const fit = () => { H = line.clientHeight; size = Math.max(44, (innerHeight / root.scrollHeight) * H); thumb.style.height = `${size}px`; list.forEach((s, i) => { if (!i) return; s.y = document.getElementById(s.id)!.getBoundingClientRect().top + scrollY; s.mark.style.top = `${(s.y / Math.max(1, max())) * (H - size)}px`; }); move(); };
    const to = (cy: number) => scrollTo({ top: ((cy - 10 - grab) / (H - size)) * max(), behavior: "instant" });
    el.addEventListener("pointerdown", (e) => { const t = thumb.getBoundingClientRect(); grab = e.clientY >= t.top && e.clientY <= t.bottom ? e.clientY - t.top : size / 2; el.setPointerCapture(e.pointerId); el.dataset.drag = ""; e.preventDefault(); to(e.clientY); }, { signal: gone.signal });
    el.addEventListener("pointermove", (e) => { if (grab >= 0) return to(e.clientY); out.value = nameAt(((e.clientY - 10 - size / 2) / (H - size)) * max()); out.style.transform = `translateY(${Math.min(innerHeight - 40, Math.max(6, e.clientY - 16))}px)`; }, on);
    for (const k of ["pointerup", "pointercancel"] as const) el.addEventListener(k, () => { grab = -1; delete el.dataset.drag; }, on);
    const ro = new ResizeObserver(fit); ro.observe(document.body); addEventListener("scroll", move, on); addEventListener("resize", fit, on); fit();
    return () => { gone.abort(); ro.disconnect(); list.forEach((s) => s.mark.remove()); };
  }, [c]);
  return <div className="rail" ref={box} aria-hidden="true"><div className="line"><div className="thumb" /></div><output /></div>;
}
