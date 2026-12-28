"use client";
import Picture from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { beats, hasGL, progressOf, reduced } from "./useFilm";
import { ease, track } from "./scenes/kit";

type Office = ReturnType<typeof import("./office/office")["createOffice"]>;
const DAY = "#f2f3f7", NIGHT = "#07020d";
// vaqt, [qarash markazi x y z, kamera x y z]
const PATH: [number, number[]][] = [
  [0, [0, 3.6, 0, 10, 62, 92]], [0.1, [0, 2.6, 0, 6, 58, 84]], [0.2, [-6, 1.4, -1, 1, 20, 30]], [0.29, [-9.7, 1.05, -3.3, -6.9, 2.25, 2.3]], [0.44, [-9.9, 1.05, -3.4, -8.6, 2.05, 2.1]],
  [0.5, [-16, 1.2, -8, -12, 11, 4]], [0.56, [-22.2, 1.05, -14.9, -19.2, 2.25, -9.9]], [0.67, [-22.4, 1.05, -15, -20.9, 2.05, -10.1]],
  [0.73, [-10, 1.2, -14, -6, 11, -2]], [0.8, [2.3, 1.2, -15, 6.4, 2.2, -9.9]], [0.91, [2.2, 1.2, -15, 4.9, 2.1, -9.8]], [1, [0, -2, 0, -14, 60, 86]],
];
const FRAMES = 56, unit = (x: number) => Math.min(1, Math.max(0, x));

// Telefonda butun 3D ofis o'rniga oldindan olingan kadrlar: scroll bilan aylanadi, batareyani tejaydi
function playFrames(box: HTMLElement, at: () => number, dress: (p: number, w: number, h: number) => void, low: () => number) {
  const cv = document.createElement("canvas"), g = cv.getContext("2d")!, shots: HTMLImageElement[] = []; let raf = 0, p = at(), was = 0, dead = false, key = "";
  const load = (i: number) => new Promise<void>((ok) => { const m = new Image(); m.onload = () => { shots[i] = m; key = ""; ok(); }; m.onerror = () => ok(); m.src = `/kadr/${String(i).padStart(2, "0")}.webp`; });
  const nearest = (i: number) => { for (let d = 0; d < FRAMES; d++) { if (shots[i - d]) return shots[i - d]; if (shots[i + d]) return shots[i + d]; } };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop); const to = at(), dt = Math.min(0.1, (now - was) / 1000); was = now; p += (to - p) * (1 - Math.exp(-dt * 12)); if (Math.abs(to - p) < 1e-4) p = to;
    const w = box.clientWidth, h = box.clientHeight, k = `${p.toFixed(4)} ${w} ${h}`; if (k === key || !shots.length) return; key = k; dress(p, w, h);
    const r = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * r), H = Math.round(h * r); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const m = nearest(Math.round(p * (FRAMES - 1))); if (!m) return; const s = Math.max(W / m.width, H / m.height), dw = m.width * s, dh = m.height * s; const y = (H - dh) * 0.62, push = Math.max(0, (low() + 14) * r - y - dh * 0.43) * (1 - ease(unit((p - 0.07) / 0.09))); g.clearRect(0, 0, W, H); g.drawImage(m, (W - dw) / 2, y + push, dw, dh);
  };
  const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); raf = 0; if (e.isIntersecting) { p = at(); raf = requestAnimationFrame(loop); } });
  (async () => {
    await load(0); if (dead) return; box.append(cv); box.classList.add("live"); io.observe(box);
    // Avval siyrak, keyin oraliq kadrlar
    for (const step of [8, 4, 2, 1]) { const list = []; for (let i = 0; i < FRAMES; i += step) if (!shots[i]) list.push(i); for (let i = 0; i < list.length; i += 6) { await Promise.all(list.slice(i, i + 6).map(load)); if (dead) return; } }
  })();
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); cv.remove(); box.classList.remove("live"); };
}
const TALK: [number, number, string][] = [[0.28, 0.45, "cto"], [0.52, 0.68, "coo"], [0.77, 0.92, "main"]];

export default function OfficeFilm({ c }: { c: Content }) {
  const film = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), office = useRef<Office | null>(null), walking = useRef(false), enterBtn = useRef<HTMLButtonElement>(null), exitBtn = useRef<HTMLButtonElement>(null);
  const [walk, setWalk] = useState(false), [note, setNote] = useState("");

  useEffect(() => {
    const el = film.current!, box = host.current!, pin = box.parentElement!, hero = pin.querySelector<HTMLElement>(".hero")!; if (reduced()) return;
    const stopBeats = beats(el), phone = Math.min(innerWidth, innerHeight) < 700; let gone = false, spoke = "", p = 0, was = 0, io: IntersectionObserver | undefined;
    // Ofis oynasi: keng ekranda o'ngda, tik ekranda pastda. Tunda sahifa foni ham qorayadi
    const dress = (tall: boolean, w: number, h: number) => {
      const side = ease(unit((p - 0.14) / 0.14)) * (1 - ease(unit((p - 0.92) / 0.08))), n = ease(unit((p - 0.69) / 0.1));
      box.style.clipPath = side < 0.002 ? "" : tall ? `inset(${side * h * 0.36}px ${side * 14}px ${side * 14}px ${side * 14}px round ${side * 28}px)` : `inset(${side * 84}px ${side * 0.024 * w}px ${side * 26}px ${side * 0.47 * w}px round ${side * 34}px)`;
      pin.style.background = n > 0 ? `color-mix(in srgb, ${NIGHT} ${n * 100}%, ${DAY})` : ""; return { side, n };
    };
    if (phone) { const stop = innerHeight > innerWidth ? playFrames(box, progressOf(el), (v, w, h) => { p = v; dress(true, w, h); }, () => hero.offsetTop + hero.offsetHeight) : undefined; return () => { stopBeats(); stop?.(); }; }
    if (!hasGL()) return stopBeats;
    (async () => {
      const { createOffice } = await import("./office/office"); if (gone) return;
      const at = progressOf(el), t = { plan: "", doing: "", waits: "", done: "", failed: "", open: "" };
      const o = createOffice(box, {
        text: t, maket: () => (box.clientHeight > box.clientWidth ? box.clientHeight * 0.36 + 20 : 104), onPick() {}, onRoom() {}, onSlow() { if (!walking.current) { o.stop(); box.classList.remove("live"); pin.style.background = ""; } },
        onWalk(on: boolean) { if (!on && walking.current) leave(); },
        onLoad(n: number) { if (n === -1) { box.classList.add("live"); setNote(""); } else setNote(n < 0 ? "" : `${c.office.loading}: ${Math.round(n * 100)}%`); },
        onFrame(t: number) {
          if (walking.current) return;
          const to = at(), dt = Math.min(0.15, t - was); was = t; p += (to - p) * (1 - Math.exp(-dt * 7)); const v = track(p, PATH), w = box.clientWidth, h = box.clientHeight, tall = h > w, { side, n } = dress(tall, w, h);
          const low = hero.offsetTop + hero.offsetHeight, room = h - low, top = 1 - ease(unit((p - 0.06) / 0.14)), wide = Math.max(1, (tall ? 1.05 : 1.7) / (w / h)), open = wide + (Math.max(wide, (0.6 * h) / room) - wide) * top, far = open + ((tall ? 0.98 : 1) - open) * side;
          o.controls.target.set(v[0], v[1], v[2]); o.camera.position.set(v[0] + (v[3] - v[0]) * far, v[1] + (v[4] - v[1]) * far, v[2] + (v[5] - v[2]) * far);
          const lift = ((low + room * 0.5) / h - 0.56) * top + 0.1 * (1 - top) * (1 - side) + (tall ? 0.17 * side : 0);
          o.camera.setViewOffset(w, h, tall ? 0 : -w * 0.225 * side, -h * lift, w, h); o.studio(DAY, NIGHT, n);
          const s = TALK.findIndex((q) => p > q[0] && p < q[1]), id = s < 0 ? "" : TALK[s][2];
          if (id !== spoke) { if (spoke) o.speak(spoke, null); spoke = id; if (id) o.speak(id, c.office.say[s]); }
        },
      });
      office.current = o; o.controls.enabled = false; o.controls.enableDamping = false; o.controls.maxDistance = 400;
      const info: Record<string, object> = { svo: { human: true, name: "" } };
      for (const id of ["main", "coo", "cco", "rop", "cmo", "cfo", "cto", "chro"]) info[id] = { state: "working", name: "", title: "", label: "" };
      o.setAgents(info); o.studio(DAY, NIGHT, 0);
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) o.start(); else o.stop(); }); io.observe(box);
    })().catch((e) => { console.warn("office", e); setNote(""); });
    return () => { gone = true; stopBeats(); io?.disconnect(); office.current?.dispose(); office.current = null; box.classList.remove("live"); };
  }, [c]);

  useEffect(() => { document.documentElement.classList.toggle("walking", walk); if (walk) exitBtn.current?.focus(); }, [walk]);

  function begin() { walking.current = true; setWalk(true); film.current!.scrollIntoView({ behavior: "instant" }); }
  function enter() {
    const o = office.current; if (!o || !host.current!.classList.contains("live")) { setNote(c.office.unavailable); setTimeout(() => setNote(""), 4000); return; }
    begin(); host.current!.style.clipPath = ""; o.speak("cto", null); o.camera.clearViewOffset(); o.studio("#dfe6f0", NIGHT, 0); o.walk(true);
  }
  function leave() { if (!walking.current) return; walking.current = false; setWalk(false); office.current?.walk(false); if (office.current) office.current.controls.enabled = false; enterBtn.current?.focus(); }
  function go(id: string) {
    const o = office.current; if (!o || !id) return;
    walking.current = false; o.walk(false); walking.current = true; o.camera.clearViewOffset(); o.controls.enabled = true; o.room(id);
  }

  return (
    <section id="office" className="film office" data-film ref={film}>
      <div className="pin">
        <div className="stills" aria-hidden="true">{["-1,0.2", "0.2,0.485", "0.485,0.73", "0.73,1.1"].map((at, i) => <Picture key={at} src={`/stills/ofis-${i}.webp`} alt="" fill sizes="(max-width: 860px) 100vw, 60vw" data-at={at} loading={i ? "lazy" : "eager"} />)}</div>
        <div className="stage stage-office" ref={host}><div id="labels" /></div>
        <div className="hero" data-at="-1,0.14">
          <h1>{c.hero.title}</h1>
          <p>{c.hero.lead}</p>
          <div className="acts"><a className="btn" href="#contact">{c.hero.talk}</a><button ref={enterBtn} className="btn ghost" type="button" onClick={enter}>{c.hero.enter}</button></div>
        </div>
        {c.office.beats.map((b, i) => <div className={`beat side${i === 2 ? " light" : ""}`} data-at={["0.26,0.46", "0.51,0.69", "0.77,0.93"][i]} key={b.title}><h2>{b.title}</h2><p>{b.text}</p></div>)}
        <p className="note" role="status">{note}</p>
        {walk && <div className="walkbar"><button ref={exitBtn} type="button" className="btn" onClick={leave}>{c.office.exit}</button><select aria-label={c.office.room} defaultValue="" onChange={(e) => go(e.target.value)}><option value="" disabled>{c.office.room}</option>{Object.entries(c.office.rooms).map(([k, v]) => <option value={k} key={k}>{v}</option>)}</select><p className="keys">{c.office.help}</p><p className="touch">{c.office.touch}</p></div>}
      </div>
    </section>
  );
}
