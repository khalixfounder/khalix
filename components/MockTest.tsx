"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Content, Lang } from "@/content";
import { pick, type T } from "@/content/inside";
import { reduced } from "./useFilm";
import { useScene } from "./useScene";

// Kichik namuna sinov: savollar A1 dan C1 gacha qiyinlashadi
const QS: readonly { level: string; q: string; a: readonly string[]; ok: number; why: T }[] = [
  { level: "A1", q: "She ___ to work every day.", a: ["go", "goes", "going"], ok: 1, why: ["He, she, it bilan fe’lga -s yoki -es qo‘shiladi.", "С he, she, it к глаголу добавляется -s или -es.", "With he, she and it, the verb takes -s or -es."] },
  { level: "A2", q: "I ___ my keys. I can’t find them.", a: ["have lost", "lose", "am losing"], ok: 0, why: ["Natijasi hozir ham bor: Present Perfect.", "Результат важен сейчас: Present Perfect.", "The result matters now, so use the Present Perfect."] },
  { level: "B1", q: "If it rains tomorrow, we ___ at home.", a: ["stayed", "would stay", "will stay"], ok: 2, why: ["Kelajakdagi real shart: if + Present Simple, will.", "Реальное условие в будущем: if + Present Simple, will.", "A real future condition: if + Present Simple, then will."] },
  { level: "B2", q: "“The shop no longer accepts cash.” This means:", a: ["You can’t pay with cash.", "You can only pay with cash.", "The shop has closed."], ok: 0, why: ["No longer: avval bor edi, endi yo‘q.", "No longer: раньше было, теперь нет.", "“No longer” means it was true before, but not now."] },
  { level: "C1", q: "Hardly ___ the station when the train left.", a: ["I had reached", "I reached", "had I reached"], ok: 2, why: ["Hardly gap boshida kelsa, fe’l egadan oldin turadi.", "После hardly в начале предложения нужна инверсия.", "Starting with “hardly” puts the auxiliary before the subject."] },
];

const said = (q: (typeof QS)[number]) => (q.q.includes("___") ? q.q.replace("___", q.a[q.ok]) : q.q.split("”")[0].slice(1));
const english = () => speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
const watch = (run: () => void) => { if (!("speechSynthesis" in window)) return () => {}; speechSynthesis.addEventListener("voiceschanged", run); return () => speechSynthesis.removeEventListener("voiceschanged", run); };
function speak(text: string) { const u = new SpeechSynthesisUtterance(text), v = english(); if (v) u.voice = v; u.lang = "en-US"; u.rate = 0.92; speechSynthesis.cancel(); speechSynthesis.speak(u); }

const EAR = "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 8.500a5 5 0 0 1 0 7M18 6a8.500 8.500 0 0 1 0 12";

// Har javob 3D zinada ko'rinadi: pog'ona yonadi, shar keyingisiga sakraydi
export default function MockTest({ c, lang }: { c: Content["myestro"]["mock"]; lang: Lang }) {
  const [n, setN] = useState(0), [got, setGot] = useState<number[]>([]), host = useRef<HTMLDivElement>(null), state = useRef({ n: 0, got: [] as boolean[], calm: false });
  const t = pick(lang), q = QS[n], mine = got[n], end = n === QS.length, voice = useSyncExternalStore(watch, () => "speechSynthesis" in window && !!english(), () => false), right = got.filter((g, i) => g === QS[i].ok).length;
  useEffect(() => { Object.assign(state.current, { n, got: got.map((g, i) => g === QS[i].ok), calm: reduced() }); }, [n, got]);
  useScene(host, async () => (await import("./scenes/stairs")).stairs(state.current), lang);
  const done = mine !== undefined, [a, b] = end ? [] : q.q.split("___");
  return (
    <>
      <div className="stage stairs" ref={host} aria-hidden="true" />
      <div className="mock" aria-live="polite">
        <div className="mock-top"><h3>{c.title}</h3><span>{end ? c.done : `${n + 1} / ${QS.length}`}</span></div>
        {end ? <div className="mock-pane" key="end"><p className="score"><b>{right}</b> / {QS.length}</p><p className="why">{c.result[right === 5 ? 2 : right > 2 ? 1 : 0]}</p><p className="fine">{c.note}</p><div className="go"><button className="btn sun" type="button" onClick={() => { setN(0); setGot([]); }}>{c.again}</button></div></div>
          : <div className="mock-pane" key={n}>
            <p className="level">{q.level}</p>
            <p className="q" lang="en">{a}{b !== undefined && <><span className="gap" data-s={done ? (mine === q.ok ? "ok" : "no") : undefined}>{done ? q.a[q.ok] : <span className="sr">___</span>}</span>{b}</>}</p>
            {!done ? <div className="opts" role="group" aria-label={c.pick}>{q.a.map((x, i) => <button key={x} type="button" lang="en" onClick={() => { navigator.vibrate?.(i === q.ok ? 14 : [10, 60, 10]); setGot([...got, i]); }}>{x}</button>)}</div>
              : <div className="after">
                <p className="said" lang="en">{mine !== q.ok && <s>{q.a[mine]}</s>}<b>{q.a[q.ok]}</b></p>
                <p className="why"><b>{mine === q.ok ? c.right : c.wrong}</b> {t(q.why)}</p>
                <div className="go"><button className="btn sun" type="button" onClick={() => setN(n + 1)}>{n === QS.length - 1 ? c.see : c.next}</button>{voice && <button className="ear" type="button" aria-label={c.listen} title={c.listen} onClick={() => speak(said(q))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={EAR} /></svg></button>}</div>
              </div>}
          </div>}
      </div>
    </>
  );
}
