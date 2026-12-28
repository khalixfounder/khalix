"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content";
import { INSIDE, pick, PRODUCT, type InsideId } from "@/content/inside";
import ChartView from "./Charts";

// Dastur ichi: bo'limlar o'zi almashib turadi. Bo'lim bosilsa almashish to'xtaydi
export default function Inside({ id, lang, note }: { id: InsideId; lang: Lang; note: string }) {
  const p = INSIDE[id], t = pick(lang), [on, setOn] = useState(0), [auto, setAuto] = useState(true), [back, setBack] = useState(false), start = useRef({ x: 0, y: 0 }), box = useRef<HTMLElement>(null), bar = useRef<HTMLDivElement>(null), tab = p.tabs[on], n = p.tabs.length;
  useEffect(() => { const el = box.current!.querySelector(".board")!, io = new IntersectionObserver(([e]) => { box.current?.classList.toggle("live", e.isIntersecting); if (e.isIntersecting) box.current?.classList.add("seen"); }, { threshold: 0.35 }); io.observe(el); return () => io.disconnect(); }, []);
  useEffect(() => { const l = bar.current!, b = l.children[on] as HTMLElement; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: b.offsetLeft - l.offsetLeft - (l.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }, [on]);
  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const to = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: n - 1 }[e.key]; if (to === undefined) return;
    e.preventDefault(); const k = (to + n) % n; setAuto(false); setOn(k); (e.currentTarget.children[k] as HTMLElement).focus({ preventScroll: true });
  };
  // Barmoq bilan yon tomonga surish bo'limni almashtiradi
  const swipe = (e: React.PointerEvent) => { const dx = e.clientX - start.current.x; if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(e.clientY - start.current.y) * 1.4) return; setAuto(false); setBack(dx > 0); setOn((on + (dx > 0 ? n - 1 : 1)) % n); };
  return (
    <section className={`inside of-${id}`} data-tone="light" ref={box} aria-labelledby={`in-${id}`}>
      <h2 id={`in-${id}`}>{t(p.title)}</h2>
      <div className="tabs" role="tablist" aria-label={t(p.title)} onKeyDown={key} ref={bar}>{p.tabs.map((x, i) => <button key={i} type="button" role="tab" id={`${id}-t${i}`} aria-selected={i === on} aria-controls={`${id}-p`} tabIndex={i === on ? 0 : -1} onClick={() => { setAuto(false); setBack(i < on); setOn(i); }}>{i === on && auto && <i onAnimationEnd={() => { setBack(false); setOn((on + 1) % n); }} />}<span>{t(x.name)}</span></button>)}</div>
      <div className="pane" role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${on}`}>
        <div className="board" onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerUp={swipe} onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const b = e.currentTarget, r = b.getBoundingClientRect(); b.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5)); b.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5)); }} onPointerLeave={(e) => { e.currentTarget.style.setProperty("--mx", "0"); e.currentTarget.style.setProperty("--my", "0"); }}><div className="act" data-back={back ? "" : undefined} key={on}>
          {tab.shot ? <div className="shot"><i aria-hidden="true" /><div><Image src={`/screens/${tab.shot}.webp`} alt={`${PRODUCT[id]}: ${t(tab.name)}`} width={1782} height={1211} sizes="(max-width: 860px) 190vw, 88vw" /></div></div>
            : tab.phones ? <div className="phones" data-n={tab.phones.length}>{tab.phones.map((f) => <Image key={f} src={`/screens/${f}.webp`} alt={`${PRODUCT[id]}: ${t(tab.name)}`} width={460} height={995} sizes="(max-width: 860px) 60vw, 26vw" />)}</div>
            : <div className="views">{tab.charts?.map((d, i) => <ChartView d={d} t={t} key={i} />)}</div>}
        </div></div>
        <ul className="can" key={on}>{tab.items.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
      </div>
      <p className="demo">{note}</p>
    </section>
  );
}
