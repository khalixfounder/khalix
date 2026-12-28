// Telefon va noutbuk modellari. Tashqi fayl yo'q, hammasi shu yerda quriladi
import * as THREE from "three";
import { slab, roundPlane, canvasTexture } from "./kit";

export const PHONE = { w: 1.46, h: 3.04, d: 0.155, r: 0.25 };
export function phone(screen, { frame = "#b9b4bd", back = "#4a1a7c" } = {}) {
  const { w, h, d, r } = PHONE, g = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({ color: frame, metalness: 1, roughness: 0.24, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: "#050506", metalness: 0, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03 });
  const matte = new THREE.MeshPhysicalMaterial({ color: back, metalness: 0.55, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.28 });
  g.add(new THREE.Mesh(slab(w, h, d, r, 0.035, 8), metal));
  const front = new THREE.Mesh(roundPlane(w - 0.045, h - 0.045, r - 0.022), glass); front.position.z = d / 2 + 0.001; g.add(front);
  const face = new THREE.Mesh(roundPlane(w - 0.11, h - 0.11, r - 0.055), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false })); face.position.z = d / 2 + 0.003; g.add(face);
  const rear = new THREE.Mesh(roundPlane(w - 0.045, h - 0.045, r - 0.022), matte); rear.position.z = -d / 2 - 0.001; rear.rotation.y = Math.PI; g.add(rear);
  // Kamera bloki
  const bump = new THREE.Mesh(slab(0.72, 0.74, 0.05, 0.19, 0.018), matte); bump.position.set(0.31, 1.07, -d / 2 - 0.02); g.add(bump);
  const lens = new THREE.MeshPhysicalMaterial({ color: "#07070c", roughness: 0.05, metalness: 0.2, clearcoat: 1, iridescence: 0.7, iridescenceIOR: 1.8 });
  for (const [x, y] of [[0.47, 1.24], [0.47, 0.9], [0.15, 1.07]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.15, 0.07, 48), metal), eye = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.074, 48), lens), pupil = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.076, 32), new THREE.MeshPhysicalMaterial({ color: "#1b2350", roughness: 0, clearcoat: 1 }));
    for (const m of [ring, eye, pupil]) { m.rotation.x = Math.PI / 2; m.position.set(x, y, -d / 2 - 0.06); g.add(m); }
  }
  const btn = (x, y, len) => { const m = new THREE.Mesh(slab(0.022, len, 0.05, 0.01, 0.006, 2), metal); m.position.set(x, y, 0); g.add(m); };
  btn(-w / 2 - 0.004, 0.86, 0.13); btn(-w / 2 - 0.004, 0.58, 0.24); btn(-w / 2 - 0.004, 0.27, 0.24); btn(w / 2 + 0.004, 0.5, 0.4);
  g.userData.face = face;
  return g;
}

// Ko'rish burchagi 26 daraja: d masofada ekran balandligi TAN * d ga teng
export const TAN = 2 * Math.tan(Math.PI * 13 / 180);
// Kamera nishon atrofida: masofa, balandlik va yon burchak; fx, fy nishonning ekrandagi o'rni (0..1)
export function pose(ctx, [d, el, az, fx, fy, tx, ty, tz], m) {
  const { camera, w, h } = ctx, a = az - m.x * 0.03, e = el + m.y * 0.02;
  camera.position.set(tx + d * Math.sin(a) * Math.cos(e), ty + d * Math.sin(e), tz + d * Math.cos(a) * Math.cos(e)); camera.lookAt(tx, ty, tz);
  camera.setViewOffset(w, h, -w * (fx - 0.5), -h * (fy - 0.5), w, h);
}
export function laptop(screen, body = "#eceef2") {
  const W = 3.12, D = 2.16, H = 0.07, g = new THREE.Group();
  const alu = new THREE.MeshPhysicalMaterial({ color: body, metalness: 0.92, roughness: 0.36 }), dark = new THREE.MeshStandardMaterial({ color: "#0b0c10", roughness: 0.55, metalness: 0.1 }), glass = new THREE.MeshPhysicalMaterial({ color: "#030305", roughness: 0.08, clearcoat: 1 });
  const base = new THREE.Mesh(slab(W, D, H, 0.12, 0.018), alu); base.rotation.x = -Math.PI / 2; base.position.y = H / 2; base.castShadow = true; g.add(base);
  const well = new THREE.Mesh(roundPlane(2.72, 1.02, 0.05), dark); well.rotation.x = -Math.PI / 2; well.position.set(0, H + 0.001, -0.36); g.add(well);
  const pad = new THREE.Mesh(roundPlane(1.16, 0.72, 0.05), new THREE.MeshPhysicalMaterial({ color: body, metalness: 0.9, roughness: 0.42 })); pad.rotation.x = -Math.PI / 2; pad.position.set(0, H + 0.0012, 0.62); g.add(pad);
  // Klavishlar
  const rows = [[14, 0.13], [14, 0.17], [14, 0.17], [13, 0.17], [12, 0.17], [8, 0.17]], keys = []; let z = -0.82;
  for (const [n, kh] of rows) { const kw = 2.66 / n; for (let i = 0; i < n; i++) keys.push([-1.33 + kw * (i + 0.5), z + kh / 2, kw - 0.022, kh - 0.022]); z += kh; }
  const km = new THREE.InstancedMesh(slab(1, 1, 0.012, 0.12, 0.004, 1), new THREE.MeshStandardMaterial({ color: "#17181d", roughness: 0.6 }), keys.length), o = new THREE.Object3D();
  keys.forEach(([x, y, w, h], i) => { o.position.set(x, H + 0.007, y); o.rotation.x = -Math.PI / 2; o.scale.set(w, h, 1); o.updateMatrix(); km.setMatrixAt(i, o.matrix); }); g.add(km);
  // Qopqoq: orqa qirradan ochiladi
  const lid = new THREE.Group(); lid.position.set(0, H + 0.012, -D / 2 + 0.03); g.add(lid);
  const shell = new THREE.Mesh(slab(W, D - 0.06, 0.045, 0.12, 0.014), alu); shell.position.set(0, D / 2 - 0.03, 0); shell.castShadow = true; lid.add(shell);
  const bez = new THREE.Mesh(roundPlane(W - 0.03, D - 0.09, 0.105), glass); bez.position.set(0, D / 2 - 0.03, 0.0235); lid.add(bez);
  const face = new THREE.Mesh(roundPlane(2.98, 2.98 * 0.625, 0.05), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false })); face.position.set(0, D / 2 - 0.01, 0.025); lid.add(face);
  const mark = canvasTexture(256, 256, c => { c.fillStyle = "#fff"; c.font = "700 190px Onest, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("K", 128, 138); });
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ map: mark, transparent: true, metalness: 1, roughness: 0.12, color: "#eef0f5" })); logo.position.set(0, D / 2, -0.0235); logo.rotation.y = Math.PI; lid.add(logo);
  g.userData = { lid, face, open(k) { lid.rotation.x = Math.PI / 2 - k * (Math.PI / 2 + 0.24); } };
  return g;
}

// Nuqtalar to'plamini ekranning berilgan to'rtburchagiga sig'diradi: [x0, y0, x1, y1], 0..1. Masofani o'zi topadi
const _v = new THREE.Vector3(), _c = new THREE.Vector3();
export function frameBox(ctx, [el, az], pts, [x0, y0, x1, y1]) {
  const { camera, w, h } = ctx; _c.set(0, 0, 0); for (const q of pts) _c.add(_v.set(...q)); _c.divideScalar(pts.length); camera.clearViewOffset();
  let d = 12, box; for (let i = 0; i < 6; i++) {
    camera.position.set(_c.x + d * Math.sin(az) * Math.cos(el), _c.y + d * Math.sin(el), _c.z + d * Math.cos(az) * Math.cos(el)); camera.lookAt(_c); camera.updateMatrixWorld(); box = [9, 9, -9, -9];
    for (const q of pts) { _v.set(...q).project(camera); const x = (_v.x + 1) / 2, y = (1 - _v.y) / 2; box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; }
    d *= Math.max((box[2] - box[0]) / (x1 - x0), (box[3] - box[1]) / (y1 - y0));
  }
  camera.setViewOffset(w, h, w * ((box[0] + box[2]) / 2 - (x0 + x1) / 2), h * ((box[1] + box[3]) / 2 - (y0 + y1) / 2), w, h);
}
// Telefon uchun bo'sh joy: tepada menyu yoki matn, pastda "Pastda" tugmasi
export const FOOT = ctx => 1 - 90 / ctx.h;
