// Scroll o'lchovi: bo'lim ichida 0 dan 1 gacha. data-at="boshi,oxiri" bo'lgan matnlar o'z vaqtida ko'rinadi
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasGL = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };

export function progressOf(el: HTMLElement) {
  return () => {
    const r = el.getBoundingClientRect(), run = r.height - innerHeight;
    // Qisqa bo'limda: ekranga kirishidan chiqishigacha
    const p = run > 40 ? -r.top / run : (innerHeight - r.top) / (innerHeight + r.height);
    return Math.min(1, Math.max(0, p));
  };
}
export function beats(film: HTMLElement) {
  const items = [...film.querySelectorAll<HTMLElement>("[data-at]")].map((el) => ({ el, at: el.dataset.at!.split(",").map(Number) })), p = progressOf(film);
  const steps = [...film.querySelectorAll<HTMLElement>("[data-step]")].map((el) => ({ el, at: el.dataset.step!.split(",").map(Number) }));
  const run = () => { const v = p(); for (const { el, at } of steps) { const on = v >= at[0] && v < at[1]; el.classList.toggle("now", on); } for (const { el, at } of items) { const on = v >= at[0] && v <= at[1]; el.classList.toggle("on", on); el.classList.toggle("past", v > at[1]); } };
  run(); addEventListener("scroll", run, { passive: true }); addEventListener("resize", run);
  return () => { removeEventListener("scroll", run); removeEventListener("resize", run); };
}
