"use client";
import { useRef, useState, type FormEvent } from "react";
import { LINKS, type Content } from "@/content";

// Forma jumla ko'rinishida: to'ldirilgan jumla Telegram xabarining o'zi
export default function ContactForm({ c }: { c: Content["contact"] }) {
  const [name, setName] = useState(""), [business, setBusiness] = useState(""), [need, setNeed] = useState<string[]>([]), [more, setMore] = useState(""), [tried, setTried] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null), pickRef = useRef<HTMLButtonElement>(null);
  const noName = tried && !name.trim(), noNeed = tried && !need.length && !more.trim();
  function send(e: FormEvent) {
    e.preventDefault(); setTried(true);
    if (!name.trim()) return nameRef.current?.focus(); if (!need.length && !more.trim()) return pickRef.current?.focus();
    const end = (t: string) => (/[.!?]$/.test(t) ? t : `${t}.`), wants = need.length ? end(`${c.c} ${need.join(", ")} ${c.d}`.replace(/\s+\.?$/, "")) : "";
    const text = [c.hello, end(`${c.a} ${name.trim()}`), business.trim() && end(`${c.b} ${business.trim()}`), wants, more.trim()].filter(Boolean).join(" ");
    window.open(`${LINKS.telegram}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  const blank = (id: string, label: string, hint: string, v: string, set: (v: string) => void, auto: string, bad?: boolean) => (
    <span className="line"><label htmlFor={id}>{label}</label> <span className="blank" data-v={v || hint}><input id={id} ref={id === "f-name" ? nameRef : undefined} value={v} onChange={(e) => set(e.target.value)} placeholder={hint} autoComplete={auto} maxLength={60} size={1} aria-invalid={bad || undefined} aria-describedby={bad ? "e-name" : undefined} /></span></span>
  );
  return (
    <form className="say-it" onSubmit={send} noValidate>
      {blank("f-name", c.a, c.name, name, setName, "given-name", noName)}
      {blank("f-biz", c.b, c.business, business, setBusiness, "organization")}
      <div className="line" role="group" aria-label={c.pick} aria-describedby={noNeed ? "e-need" : undefined}><span>{c.c}</span> {c.options.map((o, i) => <button key={o} ref={i ? undefined : pickRef} type="button" aria-pressed={need.includes(o)} onClick={() => setNeed(need.includes(o) ? need.filter((x) => x !== o) : [...need, o])}>{o}</button>)} {c.d && <span>{c.d}</span>}</div>
      <div className="last"><label className="sr" htmlFor="f-more">{c.more}</label><textarea id="f-more" rows={1} value={more} onChange={(e) => { setMore(e.target.value); e.target.style.height = "auto"; e.target.style.height = `${e.target.scrollHeight}px`; }} placeholder={c.moreHint} maxLength={600} /><button className="btn white" type="submit">{c.send}</button></div>
      <p className="errs" role="alert">{noName && <span id="e-name">{c.errName}</span>} {noNeed && <span id="e-need">{c.errNeed}</span>}</p>
    </form>
  );
}
