"use client";
import { useState } from "react";
import type { Chart, T } from "@/content/inside";

type P<K extends Chart["kind"]> = { d: Extract<Chart, { kind: K }>; t: (x: T) => string; f: (n: number) => string };
const nice = (m: number) => { const p = 10 ** Math.floor(Math.log10(m)); return [1, 2, 2.5, 5, 10].map((k) => k * p).find((k) => k >= m)!; };

function Head({ title, read }: { title: string; read?: string }) { return <figcaption><b>{title}</b><span aria-hidden="true">{read}</span></figcaption>; }
const Key = ({ names }: { names: string[] }) => <ul className="key">{names.map((n, i) => <li key={n} data-c={i}>{n}</li>)}</ul>;

function Area({ d, t, f }: P<"area">) {
  const [at, setAt] = useState<number | null>(null), n = d.x.length, top = nice(Math.max(...d.series.flatMap((s) => s.data))), i = at ?? n - 1;
  const px = (k: number) => (k / (n - 1)) * 100, py = (v: number) => 100 - (v / top) * 100, u = d.unit ? ` ${t(d.unit)}` : "";
  const line = (s: readonly number[]) => s.map((v, k) => `${k ? "L" : "M"}${px(k)} ${py(v)}`).join("");
  return <figure className="chart area"><Head title={t(d.title)} read={`${d.x[i]}: ${d.series.map((s) => f(s.data[i])).join(" / ")}${u}`} />
    {d.series.length > 1 && <Key names={d.series.map((s) => t(s.name))} />}
    <div className="plot" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.min(n - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (n - 1))))); }} onPointerLeave={() => setAt(null)}>
      {[1, 0.5, 0].map((g) => <i className="grid" key={g} style={{ top: `${100 - g * 100}%` }}><span>{f(top * g)}</span></i>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{d.series.map((s, k) => <g key={k} data-c={k}><path className="wash" d={`${line(s.data)}L100 100L0 100Z`} /><path className="stroke" pathLength={1} d={line(s.data)} /></g>)}</svg>
      {at !== null && <i className="cross" style={{ left: `${px(at)}%` }} />}
      {d.series.map((s, k) => <i className="dot" data-c={k} key={k} style={{ left: `${px(i)}%`, top: `${py(s.data[i])}%` }} />)}
    </div>
    <div className="xs">{d.x.map((x, k) => <span key={k} data-thin={n > 7 && k % 2 ? "" : undefined}>{x}</span>)}</div>
    <table className="sr"><caption>{t(d.title)}{u}</caption><thead><tr><td />{d.series.map((s, k) => <th key={k}>{t(s.name)}</th>)}</tr></thead><tbody>{d.x.map((x, k) => <tr key={k}><th>{x}</th>{d.series.map((s, j) => <td key={j}>{f(s.data[k])}</td>)}</tr>)}</tbody></table>
  </figure>;
}
function Cols({ d, t, f }: P<"cols">) {
  const big = d.data.indexOf(Math.max(...d.data)), [at, setAt] = useState<number | null>(null), i = at ?? big, top = d.data[big], u = d.unit ? ` ${t(d.unit)}` : "";
  return <figure className="chart cols"><Head title={t(d.title)} read={`${d.x[i]}: ${f(d.data[i])}${u}`} />
    <div className="bars" onPointerLeave={() => setAt(null)}>{d.data.map((v, k) => <div key={k} onPointerEnter={() => setAt(k)} data-on={k === i ? "" : undefined}><i style={{ height: `${(v / top) * 100}%`, animationDelay: `${k * 25}ms` }} /></div>)}</div>
    <div className="xs">{d.x.map((x, k) => <span key={k}>{x}</span>)}</div>
    <table className="sr"><caption>{t(d.title)}{u}</caption><tbody>{d.x.map((x, k) => <tr key={k}><th>{x}</th><td>{f(d.data[k])}</td></tr>)}</tbody></table></figure>;
}
function Rows({ d, t, f }: P<"rows" | "funnel">) {
  const top = ("max" in d && d.max) || Math.max(...d.rows.map((r) => r[1])), fun = d.kind === "funnel";
  return <figure className={`chart rows ${d.kind}`}><Head title={t(d.title)} />
    <dl>{d.rows.map(([n, v], k) => <div key={k}><dt>{t(n)}</dt><dd><i style={{ width: `${(v / top) * 100}%`, animationDelay: `${k * 70}ms` }} /><b>{f(v)}{d.unit ? (d.unit[0] === "%" ? "%" : ` ${t(d.unit)}`) : ""}{fun && k ? <small> {Math.round((v / top) * 100)}%</small> : null}</b></dd></div>)}</dl></figure>;
}
function Parts({ d, t, f }: P<"parts">) {
  const all = d.rows.reduce((a, r) => a + r[1], 0), u = d.unit ? (d.unit[0] === "%" ? "%" : ` ${t(d.unit)}`) : "";
  return <figure className="chart parts"><Head title={t(d.title)} />
    <div className="seg" aria-hidden="true">{d.rows.map(([, v], k) => <i key={k} data-c={k} style={{ flexGrow: v / all }} />)}</div>
    <dl className="key">{d.rows.map(([n, v], k) => <div key={k} data-c={k}><dt>{t(n)}</dt><dd>{f(v)}{u}</dd></div>)}</dl></figure>;
}
function Heat({ d, t }: P<"heat">) {
  const [at, setAt] = useState<[number, number]>([1, 3]), days = t(d.y).split(" ");
  return <figure className="chart heat"><Head title={t(d.title)} read={`${days[at[0]]} ${d.x[at[1]]}:00: ${d.data[at[0]][at[1]] * 10}%`} />
    <table style={{ "--n": d.x.length } as React.CSSProperties}><thead><tr><td />{d.x.map((x) => <th key={x}>{x}</th>)}</tr></thead><tbody>{d.data.map((r, y) => <tr key={y}><th>{days[y]}</th>{r.map((v, x) => <td key={x} onPointerEnter={() => setAt([y, x])}><i style={{ "--v": `${8 + v * 10}%`, animationDelay: `${(x + y) * 22}ms` } as React.CSSProperties} /><span className="sr">{v * 10}%</span></td>)}</tr>)}</tbody></table></figure>;
}
function Slots({ d, t }: P<"slots">) {
  return <figure className="chart slots"><Head title={t(d.title)} /><ul>{Array.from({ length: 12 }, (_, k) => d.from + k).map((h, k) => { const b = d.busy.includes(h); return <li key={h} data-busy={b ? "" : undefined} style={{ animationDelay: `${k * 30}ms` }}><b>{String(h).padStart(2, "0")}:00</b><span>{t(b ? d.taken : d.free)}</span></li>; })}</ul></figure>;
}
function Chat({ d, t }: P<"chat">) { return <figure className="chart chat"><Head title={t(d.title)} /><ol>{d.lines.map(([who, s], k) => <li key={k} data-who={who} style={{ animationDelay: `${k * 260}ms` }}>{t(s)}</li>)}</ol></figure>; }
function Receipt({ d, t, f }: P<"receipt">) {
  return <figure className="chart receipt"><Head title={t(d.title)} /><dl>{d.rows.map(([n, v], k) => <div key={k}><dt>{t(n)}</dt><dd>{f(v)}</dd></div>)}<div className="sum"><dt>{t(d.total)}</dt><dd>{f(d.rows.reduce((a, r) => a + r[1], 0))} {t(d.unit)}</dd></div></dl></figure>;
}
export default function ChartView({ d, t }: { d: Chart; t: (x: T) => string }) {
  // Server va brauzerda bir xil chiqishi uchun raqam shu yerda bo'linadi
  const f = (n: number) => { const [a, b] = String(n).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? `,${b}` : ""); };
  switch (d.kind) {
    case "area": return <Area d={d} t={t} f={f} />;
    case "cols": return <Cols d={d} t={t} f={f} />;
    case "rows": case "funnel": return <Rows d={d} t={t} f={f} />;
    case "parts": return <Parts d={d} t={t} f={f} />;
    case "heat": return <Heat d={d} t={t} f={f} />;
    case "slots": return <Slots d={d} t={t} f={f} />;
    case "chat": return <Chat d={d} t={t} f={f} />;
    case "receipt": return <Receipt d={d} t={t} f={f} />;
  }
}
