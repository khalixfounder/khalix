// 3D sahnalar uchun umumiy qism: renderer, studiya yorug'ligi, scroll o'lchovi
import * as THREE from "three";
import { hand } from "./hand";

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = t => t * t * (3 - 2 * t);
export const span = (p, a, b) => ease(clamp((p - a) / (b - a)));

// Kalit kadrlar: [[vaqt, [qiymatlar]], ...] orasida silliq o'tish
export function track(p, keys) {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (p <= keys[i][0]) {
    const [a, A] = keys[i - 1], [b, B] = keys[i], f = ease((p - a) / (b - a));
    return A.map((v, k) => v + (B[k] - v) * f);
  }
  return keys[keys.length - 1][1];
}

// Yorug'lik qutilari: metall va shishada chiroyli chiziqli aks beradi. [x, y, z, eni, bo'yi, kuchi, rang]
export function studioEnv(renderer, boxes, ambient = "#000000") {
  const s = new THREE.Scene(); s.background = new THREE.Color(ambient);
  for (const [x, y, z, w, h, power, color = "#ffffff"] of boxes) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  }
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.02).texture; pm.dispose();
  return t;
}

export function roundRect(w, h, r) {
  const x = -w / 2, y = -h / 2, s = new THREE.Shape();
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
// Burchaklari yumaloq tekislik, rasm to'liq yoyiladi
export function roundPlane(w, h, r) {
  const g = new THREE.ShapeGeometry(roundRect(w, h, r), 24), P = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < P.count; i++) uv.setXY(i, P.getX(i) / w + 0.5, P.getY(i) / h + 0.5);
  return g;
}
export function slab(w, h, d, r, bevel, seg = 5) {
  const g = new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, h - bevel * 2, Math.max(0.001, r - bevel)), { depth: d - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 24 });
  g.translate(0, 0, -(d - bevel * 2) / 2); return g;
}
export function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export async function picture(url) {
  const t = await new THREE.TextureLoader().loadAsync(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}

// Sahnani ishga tushiradi. build(ctx) -> { frame(p, t, pointer), size?(w, h) }
export async function mount(host, build, { progress, still, lost }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  let dpr = Math.min(devicePixelRatio || 1, Math.min(innerWidth, innerHeight) < 700 ? 1.8 : 2); renderer.setPixelRatio(dpr); renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 400), ctx = { renderer, scene, camera, wide: true, w: 1, h: 1, still };
  let raf = 0, was = 0, slow = 0, dead = false, p = progress(), seen = false, act = null;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, spin: 0 }, gone = new AbortController(), held = still ? null : hand(host, gone.signal);
  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    ctx.w = w; ctx.h = h; ctx.wide = w >= h; const intro = host.parentElement.querySelector(".intro"); ctx.top = intro ? (intro.offsetTop + intro.offsetHeight) / h : 0.4; ctx.low = Math.max(0, ...[...host.parentElement.querySelectorAll(".beat")].map(e => e.offsetTop + e.offsetHeight)) / h; ctx.head = Math.max(0, ...[...host.parentElement.querySelectorAll(".beat.top")].map(e => e.offsetTop + e.offsetHeight)) / h; // matnlar tugagan joy
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // Past telefonda matn ko'proq joy oladi, sahna pastga suriladi
    const drop = !ctx.framed && w < 700 && h > w ? clamp((2.16 - h / w) * 0.24, 0, 0.11) : 0; if (drop) camera.setViewOffset(w, h, 0, -h * drop, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); act?.size?.(w, h); if (act && !raf) draw(0);
  };
  const draw = t => { act.frame(p, t, mouse); if (ctx.render) ctx.render(); else renderer.render(scene, camera); };
  const loop = now => {
    raf = requestAnimationFrame(loop); if (document.hidden) return;
    const dt = Math.min(0.1, (now - was) / 1000), to = progress(); was = now;
    // Kuchsiz qurilmada tiniqlik bosqichma-bosqich kamayadi, harakat silliq qoladi
    slow = dt > 0.034 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45 && dpr > 1) { slow = 0; dpr = Math.max(1, dpr - 0.4); renderer.setPixelRatio(dpr); fit(); }
    p += (to - p) * (1 - Math.exp(-dt * 9)); if (Math.abs(to - p) < 1e-4) p = to;
    if (held) mouse.spin = held.step(dt);
    mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06; draw(now / 1000);
  };
  const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting; if (still || !act) return;
    if (seen && !raf) { p = progress(); raf = requestAnimationFrame(loop); } else if (!seen) { cancelAnimationFrame(raf); raf = 0; }
  });
  function dispose() {
    dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); gone.abort(); renderer.domElement.remove(); act?.dispose?.();
    scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { for (const k in m) if (m[k]?.isTexture) m[k].dispose(); m.dispose(); } });
    renderer.dispose(); renderer.forceContextLoss();
  }
  act = await build(ctx); if (dead) return dispose;
  // Telefon xotirani bo'shatganda 3D uziladi: sahna qaytadan quriladi
  renderer.domElement.addEventListener("webglcontextlost", () => { if (!dead) lost?.(); }, { signal: gone.signal });
  renderer.domElement.setAttribute("aria-hidden", "true"); host.append(renderer.domElement); fit(); await renderer.compileAsync(scene, camera); draw(0); ro.observe(host); io.observe(host);
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; } }, { signal: gone.signal, passive: true });
  return dispose;
}
