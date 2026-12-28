// Quruvchi: materiallar (rasmlari shu yerda chiziladi) va mebellar. O'lchovlar metrda.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = (hex, k) => "#" + new THREE.Color(hex).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#0f1218"), Math.abs(k)).getHexString();
export const canvasTex = (w, h, draw, repeat = true) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
const noise = (g, w, h, lo, hi) => { const d = g.createImageData(w, h); for (let i = 0; i < d.data.length; i += 4) { const v = lo + rnd() * (hi - lo); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); };
const grain = (g, x, y, w, h, base) => {
  g.fillStyle = `rgb(${base},${base - 5},${base - 12})`; g.fillRect(x, y, w, h);
  for (let i = 0; i < h / 1.6; i++) { const yy = y + rnd() * h, a = rnd() * 0.13; g.strokeStyle = `rgba(70,40,15,${a})`; g.lineWidth = 0.5 + rnd() * 1.3; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + rnd() * 5 - 2.5, x + w * 0.7, yy + rnd() * 5 - 2.5, x + w, yy); g.stroke(); }
};
const TEX = {
  oak: [2.4, g => { for (let r = 0; r < 8; r++) { const off = (r * 197) % 512; for (let k = -1; k < 2; k++) grain(g, k * 512 + off - 256, r * 64, 511, 63, 214 + rnd() * 34); g.fillStyle = "rgba(40,24,10,.55)"; g.fillRect(0, r * 64 + 63, 512, 1); g.fillRect((off + 256) % 512, r * 64, 1, 64); } }],
  wood: [1.6, g => { grain(g, 0, 0, 512, 512, 240); grain(g, 0, 0, 512, 0, 240); }],
  carpet: [1.2, (g, w, h) => { noise(g, w, h, 196, 255); g.globalAlpha = 0.12; for (let i = 0; i < 900; i++) { g.fillStyle = rnd() > 0.5 ? "#000" : "#fff"; g.fillRect(rnd() * w, rnd() * h, 6, 2); } }],
  fabric: [0.5, (g, w, h) => { noise(g, w, h, 222, 255); g.globalAlpha = 0.1; g.fillStyle = "#000"; for (let i = 0; i < w; i += 8) { g.fillRect(i, 0, 3, h); g.fillRect(0, i, w, 3); } }],
  marble: [2.6, (g, w, h) => { g.fillStyle = "#fbfaf8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(96,100,112,${0.05 + rnd() * 0.24})`; g.lineWidth = 0.6 + rnd() * 3; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += 20 + rnd() * 50; y += rnd() * 60 - 18; g.lineTo(x, y); } g.stroke(); } }],
  terrazzo: [2.2, (g, w, h) => { g.fillStyle = "#f4f2ee"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.fillStyle = ["#cfc8bd", "#b9b4ac", "#e2d6c4", "#a7a9ad", "#d9c3ab", "#fff"][i % 6]; g.globalAlpha = 0.75; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 5, 1 + rnd() * 3.4, rnd() * 3, 0, 7); g.fill(); } }],
  city: [14, (g, w, h) => { g.fillStyle = "#c3ccd6"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ["#8fa6bd", "#7f97b0", "#a5b9cb", "#6f88a3"][Math.floor(rnd() * 4)]; g.fillRect(x * 64 + 5, y * 64 + 12, 54, 44); } }],
  grass: [5, (g, w, h) => { noise(g, w, h, 190, 250); g.globalAlpha = 0.16; for (let i = 0; i < 4000; i++) { g.fillStyle = rnd() > 0.5 ? "#0a2a08" : "#fdffd0"; g.fillRect(rnd() * w, rnd() * h, 1.5, 6); } }],
};

export function builder(scene) {
  const S = (o, k) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o }); if (k) { m.map = canvasTex(512, 512, TEX[k][1]); m.userData.tile = TEX[k][0]; } return m; };
  const mats = {
    oak: S({ roughness: 0.42 }, "oak"), wood: S({ roughness: 0.48 }, "wood"), carpet: S({ roughness: 1 }, "carpet"), fabric: S({ roughness: 0.95 }, "fabric"),
    marble: S({ roughness: 0.16 }, "marble"), terrazzo: S({ roughness: 0.3 }, "terrazzo"), city: S({ roughness: 0.5 }, "city"), grass: S({ roughness: 1 }, "grass"),
    plain: S({ roughness: 0.85 }), gloss: S({ roughness: 0.28 }), metal: S({ roughness: 0.28, metalness: 1 }), leaf: S({ roughness: 0.9, side: THREE.DoubleSide }),
    glass: S({ roughness: 0.04, transparent: true, opacity: 0.17, depthWrite: false, envMapIntensity: 1.6, side: THREE.DoubleSide }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
  const parts = {}, blobs = [], pools = [], solids = [];
  let top = new THREE.Matrix4();
  const at = (x, z, ry, fn, y = 0) => { const keep = top; top = keep.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)); fn(); top = keep; };
  const e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  function add(mat, geo, tint, x, y, z, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), one).premultiply(top));
    const n = g.attributes.position.count, P = g.attributes.position.array, N = g.attributes.normal.array, c = new THREE.Color(tint), a = new Float32Array(n * 3), uv = new Float32Array(n * 2), t = 1 / (mats[mat].userData.tile || 1);
    for (let i = 0; i < n; i++) {
      a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b;
      const nx = Math.abs(N[i * 3]), ny = Math.abs(N[i * 3 + 1]), nz = Math.abs(N[i * 3 + 2]), X = P[i * 3], Y = P[i * 3 + 1], Z = P[i * 3 + 2];
      uv[i * 2] = (nx > ny && nx > nz ? Z : X) * t; uv[i * 2 + 1] = (ny >= nx && ny >= nz ? Z : Y) * t;
    }
    for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal") g.deleteAttribute(k);
    g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    (parts[mat] ||= []).push(g);
  }
  // y - pastki sath
  const box = (m, c, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) => add(m, new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz);
  const soft = (m, c, w, h, d, x, y, z, r = 0.05, ry = 0, rx = 0, rz = 0) => add(m, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), c, x, y + h / 2, z, rx, ry, rz);
  const cyl = (m, c, r1, r2, h, x, y, z, s = 20) => add(m, new THREE.CylinderGeometry(r1, r2, h, s), c, x, y + h / 2, z);
  const ball = (m, c, r, x, y, z) => add(m, new THREE.SphereGeometry(r, 18, 12), c, x, y, z);
  const tube = (m, c, pts, r) => add(m, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 14, r, 7), c, 0, 0, 0);
  const decal = (list, x, z, w, d, k, y) => { const g = new THREE.PlaneGeometry(w, d).toNonIndexed(); g.rotateX(-Math.PI / 2); g.translate(x, y, z); g.applyMatrix4(top); const n = 6, a = new Float32Array(n * 4).fill(1); for (let i = 0; i < n; i++) a[i * 4 + 3] = k; g.setAttribute("color", new THREE.BufferAttribute(a, 4)); list.push(g); };
  const shade = (x, z, w, d, k = 0.5) => decal(blobs, x, z, w * 1.35 + 0.15, d * 1.35 + 0.15, k, 0.03);
  const pool = (x, z, r, k = 0.35) => decal(pools, x, z, r * 2, r * 2, k, 0.034);
  const block = (x, z, w, d) => { const b = new THREE.Box3(new THREE.Vector3(x - w / 2, 0, z - d / 2), new THREE.Vector3(x + w / 2, 1, z + d / 2)).applyMatrix4(top); solids.push([b.min.x, b.min.z, b.max.x, b.max.z]); };
  const base = (x, z, w, d, k) => { shade(x, z, w, d, k); block(x, z, w, d); };

  const BLACK = "#16181d", STEEL = "#c9ced6", WALNUT = "#5a4338", OAK = "#c6b8a8", BRASS = "#cdd6e6";
  const F = {
    plant(x, z, s = 1, kind = 0) {
      at(x, z, rnd() * 6, () => {
        base(0, 0, 0.42 * s, 0.42 * s, 0.55); cyl("plain", ["#ecebe7", "#2c3036", "#c08a63"][Math.floor(rnd() * 3)], 0.23 * s, 0.17 * s, 0.42 * s, 0, 0, 0, 24); cyl("plain", "#3c2c20", 0.2 * s, 0.2 * s, 0.02, 0, 0.41 * s, 0);
        const n = kind ? 46 : 20;
        if (kind) { cyl("wood", "#7a5b40", 0.02 * s, 0.03 * s, 0.9 * s, 0, 0.4 * s, 0, 7); }
        for (let i = 0; i < n; i++) {
          const a = i * 2.4, c = mix(["#2f6b3a", "#3f7f45", "#27592f", "#5b9a53"][i % 4], rnd() * 0.12);
          if (kind) { const y = 0.95 + rnd() * 0.75, r = (0.1 + rnd() * 0.42) * Math.sin((y - 0.75) * 2.7); leaf(c, 0.17 * s, 0.075 * s, Math.cos(a) * r * s, y * s, Math.sin(a) * r * s, a, rnd() * 0.9 - 0.2); }
          else { const len = (0.5 + rnd() * 0.45) * s, up = 0.55 + rnd() * 0.65; leaf(c, len, (0.09 + rnd() * 0.05) * s, 0, 0.42 * s, 0, a, up, 1); }
        }
      });
    },
    tree(x, z, h) {
      at(x, z, rnd() * 6, () => { cyl("wood", "#6b4d37", 0.09, 0.17, h * 0.5, 0, -0.2, 0, 9); for (let i = 0; i < 6; i++) crown(mix(["#39703a", "#4a8745", "#2f6133"][i % 3], rnd() * 0.08), h * (0.15 + rnd() * 0.08), Math.cos(i * 1.4) * h * 0.14, h * (0.5 + i * 0.07), Math.sin(i * 1.4) * h * 0.14); });
    },
    chair(x, z, ry, c = "#2b2f38") { // ish kreslosi
      at(x, z, ry, () => {
        shade(0, 0, 0.6, 0.6, 0.5); soft("fabric", c, 0.5, 0.08, 0.5, 0, 0.42, 0, 0.04); soft("fabric", c, 0.47, 0.6, 0.06, 0, 0.56, -0.27, 0.03, 0, -0.13); soft("fabric", c, 0.3, 0.15, 0.06, 0, 1.17, -0.35, 0.03, 0, -0.1);
        cyl("metal", STEEL, 0.03, 0.03, 0.34, 0, 0.09, 0, 12); for (let i = 0; i < 5; i++) { const a = i * 1.2566; box("metal", STEEL, 0.32, 0.03, 0.045, Math.cos(a) * 0.16, 0.065, -Math.sin(a) * 0.16, a); cyl("gloss", BLACK, 0.03, 0.03, 0.05, Math.cos(a) * 0.3, 0, -Math.sin(a) * 0.3, 10); }
        for (const m of [-1, 1]) { box("gloss", BLACK, 0.03, 0.2, 0.05, m * 0.29, 0.44, -0.04); soft("gloss", BLACK, 0.07, 0.03, 0.28, m * 0.29, 0.64, -0.02, 0.012); }
      });
    },
    seat(x, z, ry, c, leg = OAK) { // oshxona, kafe stuli
      at(x, z, ry, () => {
        shade(0, 0, 0.45, 0.45, 0.42); soft("fabric", c, 0.45, 0.06, 0.44, 0, 0.42, 0, 0.03); soft("fabric", c, 0.43, 0.32, 0.045, 0, 0.55, -0.22, 0.022, 0, -0.14);
        for (const i of [-1, 1]) for (const j of [-1, 1]) add("wood", new THREE.CylinderGeometry(0.017, 0.012, 0.44, 8), leg, i * 0.19, 0.22, j * 0.18, j * 0.09, 0, -i * 0.09);
      });
    },
    stool(x, z, c) { shade(x, z, 0.4, 0.4, 0.45); block(x, z, 0.36, 0.36); cyl("fabric", c, 0.18, 0.17, 0.07, x, 0.7, z, 24); cyl("metal", BRASS, 0.02, 0.02, 0.7, x, 0, z, 10); cyl("metal", BRASS, 0.19, 0.2, 0.02, x, 0, z, 24); add("metal", new THREE.TorusGeometry(0.13, 0.01, 6, 20), BRASS, x, 0.28, z, Math.PI / 2); },
    sofa(x, z, ry, w, c) {
      at(x, z, ry, () => {
        base(0, 0, w, 0.95, 0.65); const n = Math.max(2, Math.round((w - 0.4) / 0.72)), s = (w - 0.4) / n;
        soft("fabric", mix(c, -0.12), w, 0.22, 0.92, 0, 0.1, 0, 0.05); soft("fabric", c, w, 0.62, 0.2, 0, 0.14, -0.38, 0.08);
        for (const m of [-1, 1]) soft("fabric", c, 0.2, 0.44, 0.92, m * (w / 2 - 0.1), 0.14, 0, 0.08);
        for (let i = 0; i < n; i++) { const X = -w / 2 + 0.2 + s * (i + 0.5); soft("fabric", mix(c, 0.06), s - 0.015, 0.17, 0.68, X, 0.29, 0.1, 0.06); soft("fabric", mix(c, 0.04), s - 0.03, 0.4, 0.17, X, 0.43, -0.2, 0.08, 0, -0.16); }
        soft("fabric", BRASS, 0.4, 0.38, 0.13, -w / 2 + 0.42, 0.47, -0.03, 0.06, 0.3, -0.3); for (const i of [-1, 1]) for (const j of [-1, 1]) cyl("wood", WALNUT, 0.022, 0.016, 0.11, i * (w / 2 - 0.12), 0, j * 0.36, 8);
      });
    },
    arm(x, z, ry, c) { at(x, z, ry, () => { base(0, 0, 0.78, 0.78, 0.55); soft("fabric", c, 0.78, 0.26, 0.76, 0, 0.17, 0, 0.09); soft("fabric", mix(c, 0.07), 0.54, 0.14, 0.58, 0, 0.36, 0.05, 0.06); soft("fabric", c, 0.76, 0.52, 0.18, 0, 0.35, -0.29, 0.09, 0, -0.14); for (const m of [-1, 1]) { soft("fabric", c, 0.13, 0.3, 0.62, m * 0.33, 0.32, 0, 0.06); for (const j of [-1, 1]) cyl("wood", OAK, 0.02, 0.014, 0.18, m * 0.3, 0, j * 0.28, 8); } }); },
    desk(x, z, w, top_ = WALNUT) { // egasi -z tomonda o'tiradi
      at(x, z, 0, () => {
        base(0, 0, w, 0.8, 0.5); soft("wood", top_, w, 0.04, 0.82, 0, 0.7, 0, 0.015);
        for (const m of [-1, 1]) { box("metal", "#3a3d44", 0.05, 0.7, 0.05, m * (w / 2 - 0.12), 0, -0.3); box("metal", "#3a3d44", 0.05, 0.7, 0.05, m * (w / 2 - 0.12), 0, 0.3); box("metal", "#3a3d44", 0.05, 0.04, 0.6, m * (w / 2 - 0.12), 0.66, 0); }
        box("fabric", "#40464f", w - 0.3, 0.36, 0.025, 0, 0.32, 0.34); soft("plain", "#f1efea", 0.42, 0.52, 0.55, -w / 2 + 0.36, 0.05, -0.02, 0.02);
        box("fabric", "#23262d", 0.8, 0.006, 0.36, 0, 0.74, -0.16); F.mug(w / 2 - 0.42, 0.74, -0.12, "#f4f1ea"); box("plain", "#ffffff", 0.21, 0.012, 0.29, w / 2 - 0.68, 0.74, -0.1, 0.2); box("plain", "#2d5bd0", 0.16, 0.02, 0.22, -w / 2 + 0.55, 0.74, -0.05, -0.2);
        cyl("metal", BLACK, 0.09, 0.1, 0.02, -w / 2 + 0.26, 0.74, 0.12); tube("metal", BLACK, [[-w / 2 + 0.26, 0.75, 0.12], [-w / 2 + 0.2, 1.05, 0.14], [-w / 2 + 0.42, 1.2, 0.05]], 0.009); add("glow", new THREE.CylinderGeometry(0.03, 0.075, 0.07, 20), "#ffe7bd", -w / 2 + 0.44, 1.18, 0.04);
      });
    },
    mug(x, y, z, c = "#f4f1ea") { cyl("gloss", c, 0.038, 0.032, 0.09, x, y, z, 16); cyl("plain", "#4a2d1b", 0.033, 0.033, 0.004, x, y + 0.086, z, 16); add("gloss", new THREE.TorusGeometry(0.026, 0.006, 6, 14), c, x + 0.042, y + 0.045, z); },
    table(x, z, r, topc = OAK, h = 0.74) { base(x, z, r * 1.7, r * 1.7, 0.45); cyl("wood", topc, r, r, 0.035, x, h - 0.035, z, 40); cyl("metal", BLACK, 0.035, 0.035, h - 0.05, x, 0.02, z, 12); cyl("metal", BLACK, r * 0.55, r * 0.58, 0.02, x, 0, z, 32); },
    shelf(x, z, ry, w, h, back = WALNUT) {
      at(x, z, ry, () => {
        base(0, 0, w, 0.36, 0.6); const n = Math.round(h / 0.38), k = (h - 0.05) / n; box("wood", back, w, h, 0.03, 0, 0, -0.16);
        for (let r = 0; r <= n; r++) box("wood", mix(back, 0.06), w, 0.03, 0.34, 0, r * k, 0);
        const c = Math.max(1, Math.round(w / 0.9)); for (let i = 0; i <= c; i++) box("wood", mix(back, 0.06), 0.03, h, 0.34, -w / 2 + 0.015 + i * (w - 0.03) / c, 0, 0);
        const B = ["#e9e4da", "#27406e", "#b6472f", "#d9a441", "#4d6b57", "#1f232b", "#c9c2b4", "#7d9cb8"];
        for (let r = 0; r < n; r++) for (let i = 0; i < c; i++) {
          const L = -w / 2 + 0.05 + i * (w - 0.03) / c, W = (w - 0.03) / c - 0.08, kind = (r * 3 + i * 2) % 5;
          if (kind === 4) { ball("gloss", B[(r + i) % 8], 0.09, L + W * 0.3, r * k + 0.12, 0.02); cyl("gloss", "#efece6", 0.05, 0.07, 0.22, L + W * 0.7, r * k + 0.03, 0, 16); }
          else for (let p = L + 0.02; p < L + W * (kind === 3 ? 0.55 : 0.9);) { const t = 0.022 + rnd() * 0.03, H = k * (0.55 + rnd() * 0.25); box("plain", B[Math.floor(rnd() * 8)], t, H, 0.2, p + t / 2, r * k + 0.03, 0.02); p += t + 0.002; }
        }
        box("glow", "#ffe2b0", w - 0.1, 0.012, 0.012, 0, h - 0.05, 0.14);
      });
    },
    rug(x, z, w, d, c, c2, ry = 0) { at(x, z, ry, () => { soft("carpet", c, w, 0.022, d, 0, 0.012, 0, 0.01); box("carpet", c2, w - 0.5, 0.004, d - 0.5, 0, 0.033, 0); box("carpet", c, w - 0.62, 0.004, d - 0.62, 0, 0.0355, 0); }); },
    pendant(x, z, y = 2.15, c = BLACK, r = 0.2) { cyl("metal", BLACK, 0.006, 0.006, 3 - y, x, y, z, 6); add("metal", new THREE.CylinderGeometry(0.03, r, r * 0.85, 28, 1, true), c, x, y, z); ball("glow", "#fff0d0", r * 0.42, x, y - r * 0.3, z); pool(x, z, 1.5, 0.32); },
    floorLamp(x, z) { shade(x, z, 0.3, 0.3); cyl("metal", BRASS, 0.15, 0.16, 0.025, x, 0, z, 28); cyl("metal", BRASS, 0.012, 0.012, 1.5, x, 0, z, 8); add("glow", new THREE.CylinderGeometry(0.15, 0.21, 0.27, 28, 1, true), "#ffeecb", x, 1.58, z); pool(x, z, 1.4, 0.4); block(x, z, 0.25, 0.25); },
  };
  F.beanbag = (x, z, c) => { base(x, z, 0.78, 0.78, 0.6); const g = new THREE.SphereGeometry(0.46, 22, 16); g.scale(1, 0.56, 1); add("fabric", g, c, x, 0.25, z); const h = new THREE.SphereGeometry(0.3, 18, 12); h.scale(1.1, 0.95, 0.7); add("fabric", h, mix(c, 0.05), x, 0.45, z - 0.2); };
  function crown(c, r, x, y, z) { // barglar to'dasi: normallar tashqariga qaragan
    const n = 75, p = [], N = [], v = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3();
    for (let i = 0; i < n; i++) { v.set(rnd() - 0.5, rnd() - 0.42, rnd() - 0.5).normalize(); u.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(); w.crossVectors(u, v).normalize(); const k = r * (0.72 + rnd() * 0.38), s = 0.16 + rnd() * 0.16, q = [[-s, 0], [0, -s * 0.55], [s, 0], [0, s * 0.55]].map(([a, b]) => [v.x * k + u.x * a + w.x * b, v.y * k + u.y * a + w.y * b, v.z * k + u.z * a + w.z * b]); for (const j of [0, 1, 2, 0, 2, 3]) { p.push(...q[j]); N.push(v.x, v.y, v.z); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); add("leaf", g, c, x, y, z); add("leaf", new THREE.IcosahedronGeometry(r * 0.72, 1), mix(c, -0.35), x, y, z);
  }
  function leaf(c, len, w, x, y, z, a, up, droop = 0) { // bitta egilgan barg
    const g = new THREE.PlaneGeometry(1, 1, 2, 5), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const t = P.getY(i) + 0.5, s = P.getX(i) * 2; P.setXYZ(i, s * w * Math.sin(Math.PI * Math.min(0.97, t * 0.9 + 0.08)), Math.abs(s) * w * 0.35 - droop * t * t * len * 0.55, t * len); }
    g.computeVertexNormals(); add("leaf", g, c, x, y, z, 0, 0, 0); const last = parts.leaf[parts.leaf.length - 1], keep = top.clone(); last.dispose(); parts.leaf.pop();
    at(x, z, a, () => add("leaf", g, c, 0, 0, 0, -up, 0, 0), y); top = keep;
  }
  function finish() {
    const out = [];
    for (const k in parts) { const m = new THREE.Mesh(mergeGeometries(parts[k]), mats[k]); m.name = k; m.castShadow = !["glass", "glow", "grass", "city"].includes(k); m.receiveShadow = !["glow", "glass"].includes(k); if (k === "glass") m.renderOrder = 3; scene.add(m); out.push(m); parts[k].forEach(g => g.dispose()); }
    const soft_ = (inner, col) => canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, `rgba(${col},1)`); r.addColorStop(inner, `rgba(${col},.62)`); r.addColorStop(1, `rgba(${col},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }, false);
    const deco = (list, { order, ...o }) => { if (!list.length) return null; const m = new THREE.Mesh(mergeGeometries(list), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, ...o })); m.renderOrder = order; scene.add(m); return m; };
    deco(blobs, { map: soft_(0.55, "14,16,24"), order: 1 }); const light = deco(pools, { map: soft_(0.35, "255,214,150"), blending: THREE.AdditiveBlending, order: 2 });
    return { mats, light, solids };
  }
  return { mats, at, add, box, soft, cyl, ball, tube, shade, pool, block, base, F, mix, rnd, finish, C: { BLACK, STEEL, WALNUT, OAK, BRASS } };
}
