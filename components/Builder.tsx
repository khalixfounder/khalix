"use client";
import { useEffect, useRef, useState } from "react";
import { LINKS, type Content } from "@/content";
import { reduced } from "./useFilm";
import { useScene } from "./useScene";

type State = { on: Set<number>; names: string[]; spin: number; calm: boolean; pick?: (x: number, y: number) => number };

// Mijoz kerakli tizimlarni tanlaydi, tanlov 3D minorada yonadi va Telegram xabariga aylanadi
export default function Builder({ c }: { c: Content["contact"] }) {
  const [on, setOn] = useState<number[]>([]), [who, setWho] = useState(-1), host = useRef<HTMLDivElement>(null), state = useRef<State>({ on: new Set(), names: c.options, spin: 0, calm: false }), drag = useRef({ x: 0, y: 0, spin: 0, down: false });
  const flip = (i: number) => { navigator.vibrate?.(10); setOn((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i].sort((a, b) => a - b))); };
  useEffect(() => { state.current.on = new Set(on); }, [on]);
  useEffect(() => { state.current.names = c.options; state.current.calm = reduced(); }, [c]);
  useScene(host, async () => (await import("./scenes/tower")).tower(state.current), c);
  const names = on.map((i) => c.options[i]), text = names.length || who >= 0 ? `${c.hello} ${who < 0 ? c.c : c.who[who][1]} ${names.join(", ") || c.any}.` : c.hello;
  return (
    <div className="build">
      <div className="stage tower" ref={host} aria-hidden="true"
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, spin: state.current.spin, down: true }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current.down) state.current.spin = drag.current.spin + (e.clientX - drag.current.x) * 0.009; }}
        onPointerCancel={() => { drag.current.down = false; }}
        onPointerUp={(e) => { const d = drag.current; d.down = false; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) return; const r = e.currentTarget.getBoundingClientRect(), i = state.current.pick?.(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2) ?? -1; if (i >= 0) flip(i); }} />
      <div className="choose">
        <h2>{c.title}</h2>
        <p className="offer">{c.lead}</p>
        <div className="who" role="group" aria-label={c.whom} data-on={who < 0 ? undefined : who}>{c.who.map(([label], i) => <button key={label} type="button" aria-pressed={who === i} onClick={() => setWho(who === i ? -1 : i)}>{label}</button>)}</div>
        <div className="chips" role="group" aria-label={c.c}>{c.options.map((o, i) => <button key={o} type="button" aria-pressed={on.includes(i)} onClick={() => flip(i)}>{o}</button>)}</div>
        <a className="btn white" href={`${LINKS.telegram}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 3.2 2.7 10.500c-1 .400-1 1.700.100 2l4.700 1.500 1.800 5.600c.300.900 1.400 1.100 2 .400l2.600-2.600 4.700 3.500c.700.500 1.700.100 1.900-.700L23.500 4.700c.200-1.100-.900-2-1.900-1.500zM9.900 14.600l8.300-7.500-6.700 8.500-.200 3z" /></svg>{c.send}</a>
      </div>
    </div>
  );
}
