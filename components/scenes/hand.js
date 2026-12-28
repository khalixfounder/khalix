// Qo'l bilan aylantirish. Gorizontal surish burchakni o'zgartiradi, qo'yib yuborilsa tezligi bilan aylanib joyiga qaytadi
const TURN = Math.PI * 2;
/**
 * @param {HTMLElement} el
 * @param {AbortSignal} signal
 * @param {{ whole?: boolean, free?: () => boolean }} [opt]
 */
export function hand(el, signal, { whole = true, free = () => true } = {}) {
  const s = { spin: 0, v: 0, down: false, step: /** @type {(dt: number) => number} */ (() => 0) }, on = { signal }; let x = 0, at = 0;
  el.addEventListener("pointerdown", e => { if (e.button || !free()) return; s.down = true; x = e.clientX; s.v = 0; at = e.timeStamp; el.setPointerCapture(e.pointerId); }, on);
  el.addEventListener("pointermove", e => {
    if (!s.down) return; const d = (e.clientX - x) * 0.011, dt = Math.max(8, e.timeStamp - at) / 1000; x = e.clientX; at = e.timeStamp;
    s.spin += d; s.v = Math.min(14, Math.max(-14, s.v * 0.6 + d / dt * 0.4)); if (Math.abs(s.spin) > 0.4) document.documentElement.classList.add("spun");
  }, on);
  for (const k of ["pointerup", "pointercancel"]) el.addEventListener(k, e => { s.down = false; if (e.timeStamp - at > 90) s.v = 0; }, on);
  s.step = dt => {
    if (s.down || !(s.spin || s.v)) return s.spin;
    const home = whole ? Math.round((s.spin + s.v * 0.35) / TURN) * TURN : 0; s.v = (s.v + (home - s.spin) * 20 * dt) * Math.exp(-dt * 5.5); s.spin += s.v * dt;
    if (Math.abs(home - s.spin) < 0.002 && Math.abs(s.v) < 0.01) s.spin = s.v = 0; return s.spin;
  };
  return s;
}
