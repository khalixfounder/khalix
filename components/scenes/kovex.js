// KoveX Go: shom payti, trassa va yuk mashinasi. Mashina joyida, yo'l harakatlanadi. Oldi +x tomonda
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { track, span, picture, studioEnv, canvasTexture, slab } from "./kit";
import { phone, PHONE, FOOT } from "./device";

const PI = Math.PI;
function truck() {
  const g = new THREE.Group(), M = (o, C = THREE.MeshStandardMaterial) => new C(o), add = (geo, mat, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; g.add(m); return m; };
  const paint = M({ color: "#1556ff", metalness: 0.55, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.22 }, THREE.MeshPhysicalMaterial), chrome = M({ color: "#dfe5ee", metalness: 1, roughness: 0.12 }), black = M({ color: "#0c0e13", roughness: 0.6 }), glass = M({ color: "#05070c", roughness: 0.04, clearcoat: 1, metalness: 0.3 }, THREE.MeshPhysicalMaterial), rubber = M({ color: "#0d0d0f", roughness: 0.92 });
  const lamp = M({ color: "#ffffff", emissive: "#fff2d6", emissiveIntensity: 0 }), amber = M({ color: "#ff8a1f", emissive: "#ff7a10", emissiveIntensity: 2.4 }), red = M({ color: "#ff2418", emissive: "#ff1d10", emissiveIntensity: 2.2 });
  // Kabina: yon ko'rinish profili cho'ziladi
  const prof = (pts, w, b, mat, x = 0, y = 0) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const q of pts.slice(1)) if (q.length === 2) s.lineTo(...q); else s.quadraticCurveTo(...q); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: w - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 6, curveSegments: 20 }); e.translate(0, 0, -(w - b * 2) / 2); return add(e, mat, x, y, 0); };
  prof([[1.9, 0.95], [6.55, 0.95], [6.75, 1.0, 6.75, 1.25], [6.68, 1.95], [6.62, 2.2, 6.3, 2.24], [4.72, 2.42], [4.08, 3.3], [3.95, 3.46, 3.7, 3.5], [2.35, 3.98, 1.95, 3.98], [1.9, 3.98]], 2.36, 0.09, paint);
  // Oynalar
  const ws = new THREE.Shape(); ws.moveTo(-1.0, -0.42); ws.lineTo(1.0, -0.42); ws.lineTo(0.92, 0.42); ws.lineTo(-0.92, 0.42); ws.closePath();
  const w1 = add(new THREE.ShapeGeometry(ws), glass, 4.49, 2.87, 0); w1.rotation.set(0, PI / 2, 0); w1.rotateX(-0.63); w1.translateZ(0.085);
  for (const s of [-1, 1]) {
    const q = new THREE.Shape(); q.moveTo(3.1, 2.44); q.lineTo(4.5, 2.44); q.lineTo(3.98, 3.16); q.lineTo(3.1, 3.2); q.closePath(); const m = add(new THREE.ShapeGeometry(q), glass, 0, 0, s * 1.184); if (s < 0) m.material = M({ color: "#05070c", roughness: 0.05, side: THREE.BackSide });
    const u = add(new THREE.PlaneGeometry(0.62, 0.52), glass, 2.42, 2.82, s * 1.184, s < 0 ? PI : 0); u.castShadow = false;
    add(new THREE.BoxGeometry(0.02, 1.9, 0.012), black, 3.02, 2.15, s * 1.18); add(new THREE.BoxGeometry(0.02, 1.3, 0.012), black, 4.62, 1.75, s * 1.18); add(new THREE.BoxGeometry(0.2, 0.035, 0.03), chrome, 3.22, 2.2, s * 1.2);
    // Ko'zgu, mo'ri, bak, zina
    add(slab(0.1, 0.62, 0.24, 0.04, 0.02, 2), chrome, 4.45, 2.86, s * 1.5); add(new THREE.CylinderGeometry(0.02, 0.02, 0.4), chrome, 4.38, 3.12, s * 1.34, 0, PI / 2); add(new THREE.CylinderGeometry(0.02, 0.02, 0.4), chrome, 4.38, 2.6, s * 1.34, 0, PI / 2);
    add(new THREE.CylinderGeometry(0.085, 0.085, 2.9, 24), chrome, 1.72, 2.75, s * 1.02); add(new THREE.CylinderGeometry(0.13, 0.13, 1.1, 24), chrome, 1.72, 2.2, s * 1.02);
    add(new THREE.CylinderGeometry(0.33, 0.33, 1.5, 32), chrome, 3.1, 0.72, s * 0.98, 0, 0, PI / 2); add(new THREE.BoxGeometry(0.9, 0.05, 0.3), chrome, 4.25, 0.62, s * 1.08);
    // Qanot
    const f = new THREE.Shape(); f.absarc(0, 0, 0.74, 0.02, PI - 0.02, false); f.absarc(0, 0, 0.62, PI - 0.02, 0.02, true); const fe = new THREE.ExtrudeGeometry(f, { depth: 0.42, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 32 }); add(fe, paint, 5.65, 0.56, s > 0 ? 0.8 : -1.22);
    // Faralar
    add(slab(0.5, 0.3, 0.14, 0.09, 0.03, 4), chrome, 6.72, 1.42, s * 0.92, PI / 2); add(slab(0.42, 0.22, 0.16, 0.07, 0.03, 4), lamp, 6.735, 1.42, s * 0.92, PI / 2); add(slab(0.1, 0.18, 0.1, 0.03, 0.01, 2), amber, 6.7, 1.42, s * 1.2, PI / 2);
    add(slab(0.2, 0.1, 0.06, 0.03, 0.01, 2), lamp, 6.93, 0.74, s * 0.78, PI / 2);
  }
  // Panjara va bamper
  add(slab(1.24, 1.02, 0.1, 0.12, 0.03, 4), chrome, 6.74, 1.55, 0, PI / 2); add(slab(1.12, 0.9, 0.11, 0.08, 0.02, 3), black, 6.75, 1.55, 0, PI / 2); for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(0.03, 0.035, 1.08), chrome, 6.81, 1.2 + i * 0.117, 0);
  add(slab(2.44, 0.42, 0.26, 0.12, 0.05, 5), chrome, 6.78, 0.72, 0, PI / 2); add(new THREE.BoxGeometry(0.5, 0.06, 2.0), paint, 4.2, 3.46, 0, 0, 0, -0.35); for (let i = -2; i <= 2; i++) add(slab(0.14, 0.06, 0.08, 0.02, 0.01, 2), amber, 3.72, 3.6, i * 0.42, PI / 2);
  // Rama, tirkama
  add(new THREE.BoxGeometry(17.4, 0.22, 0.9), black, -2, 0.92, 0); const L = 12.6, TX = 1.15 - L / 2;
  add(slab(L, 2.95, 2.5, 0.08, 0.04, 3), M({ color: "#1753f5", metalness: 0.35, roughness: 0.34, clearcoat: 0.7 }, THREE.MeshPhysicalMaterial), TX, 2.66, 0);
  const art = dir => canvasTexture(2520, 580, (c, w, h) => {
    c.fillStyle = "#1753f5"; c.fillRect(0, 0, w, h); const X = x => dir > 0 ? x : w - x;
    const q = c.createLinearGradient(X(0), 0, X(w), 0); q.addColorStop(0, "#ff6400"); q.addColorStop(1, "#ffa22e"); c.fillStyle = q; c.beginPath(); c.moveTo(X(0), h); c.bezierCurveTo(X(900), h - 10, X(1650), h - 120, X(2230), 120); c.lineTo(X(2160), 78); c.lineTo(X(2440), 34); c.lineTo(X(2430), 300); c.lineTo(X(2360), 208); c.bezierCurveTo(X(1900), 500, X(1300), h, X(760), h); c.closePath(); c.fill();
    c.font = "800 250px Onest, sans-serif"; c.textBaseline = "middle"; c.fillStyle = "#fff"; const x = dir > 0 ? 150 : w - 150 - c.measureText("KoveX Go").width; c.fillText("KoveX", x, 220); const k = c.measureText("KoveX ").width; c.fillText("Go", x + k, 220);
  });
  for (const s of [-1, 1]) { const m = add(new THREE.PlaneGeometry(L - 0.24, 2.7), M({ map: art(s), roughness: 0.36, metalness: 0.2, clearcoat: 0.6 }, THREE.MeshPhysicalMaterial), TX, 2.68, s * 1.254, s < 0 ? PI : 0); m.castShadow = false; for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.09, 0.05, 0.03), amber, 0.8 - i * 1.5, 1.24, s * 1.26); add(new THREE.BoxGeometry(5.2, 0.5, 0.05), black, -3.6, 0.85, s * 1.18); }
  const B = 1.15 - L; for (const s of [-1, 1]) { add(new THREE.PlaneGeometry(1.14, 2.72), M({ color: "#0d3ec9", roughness: 0.35, metalness: 0.4 }), B - 0.005, 2.66, s * 0.59, -PI / 2); add(slab(0.4, 0.16, 0.06, 0.04, 0.01, 2), red, B - 0.02, 1.02, s * 0.95, PI / 2); add(new THREE.CylinderGeometry(0.02, 0.02, 2.6), chrome, B - 0.04, 2.66, s * 0.2); add(new THREE.BoxGeometry(0.02, 0.62, 0.62), rubber, B + 0.15, 0.5, s * 0.92); } add(new THREE.BoxGeometry(0.1, 0.14, 2.3), chrome, B, 0.62, 0);
  // G'ildiraklar
  const wheels = [], tyre = new THREE.CylinderGeometry(0.54, 0.54, 0.34, 48), hub = new THREE.CylinderGeometry(0.31, 0.27, 0.36, 10), cap = new THREE.CylinderGeometry(0.11, 0.13, 0.42, 20);
  for (const x of [5.65, 2.1, 0.92, -9.0, -10.25]) for (const s of [-1, 1]) { const w = new THREE.Group(); for (const [q, m] of [[tyre, rubber], [hub, chrome], [cap, chrome]]) { const k = new THREE.Mesh(q, m); k.rotation.x = PI / 2 * s; k.castShadow = true; w.add(k); } w.position.set(x, 0.54, s * 1.03); g.add(w); wheels.push(w); }
  // Fara nuri
  const beam = canvasTexture(256, 64, (c, w, h) => { const q = c.createLinearGradient(0, 0, w, 0); q.addColorStop(0, "rgba(255,236,200,.75)"); q.addColorStop(0.3, "rgba(255,232,190,.2)"); q.addColorStop(1, "rgba(255,232,190,0)"); c.fillStyle = q; c.beginPath(); c.moveTo(0, h * 0.42); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(0, h * 0.58); c.fill(); }), beams = [];
  for (const s of [-1, 1]) for (const r of [0, PI / 2]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.6), new THREE.MeshBasicMaterial({ map: beam, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.set(13.2, 1.2, s * 0.92); m.rotation.x = r; g.add(m); beams.push(m); }
  const spots = [-1, 1].map(s => { const l = new THREE.SpotLight("#ffe9c4", 0, 60, 0.42, 0.7, 1.2); l.position.set(6.9, 1.45, s * 0.92); l.target.position.set(26, -1.2, s * 1.5); g.add(l, l.target); return l; });
  return { g, wheels, lights(k) { lamp.emissiveIntensity = 7 * k; beams.forEach(b => b.material.opacity = 0.13 * k); spots.forEach(s => s.intensity = 300 * k); } };
}

export default async function build(ctx) {
  const { scene, camera, renderer } = ctx; await document.fonts.load("800 40px Onest").catch(() => {});
  const shot = await picture("/screens/kovex-list.webp");
  renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; camera.far = 700; camera.fov = 30;
  const sky = canvasTexture(16, 512, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); [[0, "#040817"], [0.24, "#0b1638"], [0.38, "#2b2f63"], [0.45, "#8a4a60"], [0.485, "#f07a35"], [0.505, "#ffb45e"], [0.53, "#2a1b2c"], [1, "#05070f"]].forEach(([a, b]) => q.addColorStop(a, b)); c.fillStyle = q; c.fillRect(0, 0, w, h); });
  sky.mapping = THREE.EquirectangularReflectionMapping; scene.background = sky; scene.backgroundRotation.y = 0;
  scene.environment = studioEnv(renderer, [[-9, 1.2, -3, 14, 1.6, 5, "#ff8a3c"], [0, 9, 0, 16, 5, 1.8, "#7f9cff"], [4, 3, 9, 14, 1, 5, "#dfe8ff"], [9, 2, 2, 2, 5, 3, "#ffd2a0"]], "#0a1128");
  scene.fog = new THREE.Fog("#2a2038", 60, 330);
  const sun = new THREE.DirectionalLight("#ff9a55", 1.5); sun.position.set(-24, 9, -20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -8, far: 70 }); const fill = new THREE.DirectionalLight("#cfdaff", 2.7); fill.position.set(8, 12, 18); scene.add(sun, fill, new THREE.HemisphereLight("#5a6cb8", "#2a2230", 1.5));
  // Yo'l
  const noise = (c, w, h, a, b, n) => { for (let i = 0; i < n; i++) { const v = a + Math.random() * b; c.fillStyle = `rgba(${v},${v},${v + 6},.35)`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); } };
  const asphalt = canvasTexture(1024, 512, (c, w, h) => { c.fillStyle = "#1b1d24"; c.fillRect(0, 0, w, h); noise(c, w, h, 20, 60, 16000); c.fillStyle = "#e9e6dc"; c.fillRect(0, 22, w, 9); c.fillRect(0, h - 31, w, 9); c.fillRect(0, h / 2 - 5, w * 0.42, 10); }); asphalt.wrapS = THREE.RepeatWrapping; asphalt.repeat.set(48, 1);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(700, 11), new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.86, metalness: 0 })); road.rotation.x = -PI / 2; road.position.z = -2.4; road.receiveShadow = true; scene.add(road);
  const land = new THREE.Mesh(new THREE.PlaneGeometry(900, 700), new THREE.MeshStandardMaterial({ color: "#1c1a22", roughness: 1 })); land.rotation.x = -PI / 2; land.position.y = -0.06; scene.add(land);
  // Tog'lar: uzoq siluetlar
  [[-170, 34, "#1d1b36", 3], [-120, 19, "#14132a", 8]].forEach(([z, hh, col, seed]) => { const s = new THREE.Shape(); s.moveTo(-420, -4); for (let i = 0; i <= 90; i++) { const x = -420 + i * 9.4; s.lineTo(x, hh * (0.32 + 0.3 * Math.abs(Math.sin(i * 0.31 + seed)) + 0.24 * Math.abs(Math.sin(i * 0.83 + seed * 2)) + 0.12 * Math.sin(i * 2.1))); } s.lineTo(420, -4); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: col, fog: false })); m.position.z = z; scene.add(m); });
  // To'siq ustunlari va yo'l chiroqlari harakatda
  const N = 60, post = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.8, 0.1), new THREE.MeshStandardMaterial({ color: "#8a8fa0", metalness: 0.7, roughness: 0.4 }), N), o = new THREE.Object3D(); post.frustumCulled = false; scene.add(post);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(700, 0.26, 0.06), new THREE.MeshStandardMaterial({ color: "#aab0c2", metalness: 0.85, roughness: 0.32 })); rail.position.set(0, 0.68, -8.6); scene.add(rail);
  const PN = 9, poles = Array.from({ length: PN }, () => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: "#2a2d3a", roughness: 0.5, metalness: 0.6 }), a = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 9, 10), m), b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.4), m), c = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.8), new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#ffd9a0", emissiveIntensity: 5 })); a.position.y = 4.5; b.position.set(0, 9, 1.1); c.position.set(0, 8.93, 2.2); g.add(a, b, c); g.position.z = -9.4; scene.add(g); return g; });
  const T = truck(); scene.add(T.g); T.g.position.x = 2.6; T.g.updateMatrixWorld(true); const long = new THREE.Box3(); T.g.traverse(o => { if (o.isMesh && !o.material.transparent) long.expandByObject(o); }); /* faralar nuri hisobga kirmaydi */ const half = (long.max.x - long.min.x) / 2, mid = (long.max.x + long.min.x) / 2;
  const ph = phone(shot, { frame: "#c9ced8", back: "#0a3fd8" });
  // Telefon alohida qatlamda: trassa xiralashadi, ekran esa tiniq qoladi
  const front = new THREE.Scene(), lens = new THREE.PerspectiveCamera(30, 1, 0.1, 20), veil = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: "#04060f", transparent: true, opacity: 0 })); veil.position.z = -12; front.environment = scene.environment; front.add(ph, veil);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.42, 0.5, 0.92); composer.addPass(new RenderPass(scene, camera)); composer.addPass(bloom); composer.addPass(new OutputPass()); ctx.render = () => { composer.render(); if (ph.visible) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(front, lens); renderer.autoClear = true; } };
  const look = new THREE.Vector3(); let last = 0, way = 0;
  return {
    size(w, h) { lens.aspect = w / h; lens.updateProjectionMatrix(); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); },
    dispose() { composer.dispose(); front.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); shot.dispose(); },
    frame(p, t, m) {
      const dt = Math.min(0.1, Math.max(0, t - last)); last = t; way += dt * 17; asphalt.offset.x = way * 48 / 700 % 1;
      T.wheels.forEach(w => { w.rotation.z = -way / 0.54; }); T.g.position.y = ctx.still ? 0 : Math.sin(t * 9) * 0.006; T.lights(span(p, 0.02, 0.1));
      for (let i = 0; i < N; i++) { o.position.set(150 - (i * 5 + way) % 300, 0.4, -8.6); o.updateMatrix(); post.setMatrixAt(i, o.matrix); } post.instanceMatrix.needsUpdate = true;
      poles.forEach((g, i) => { g.position.x = 170 - (i * 38 + way) % (PN * 38); });
      // Yondan ko'rinishda mashina ekran eniga to'liq sig'adigan masofa
      const far = half / (0.86 * Math.tan(PI / 12) * ctx.w / ctx.h) + 1.5;
      const back = Math.max(31, far * 1.06);
      const v = track(p, ctx.wide ? [
        [0, [23, 1, 8.5, 3.2, 4.9, 0]], [0.17, [21.5, 1.3, 10.5, 2.6, 4.7, 0]], [0.36, [mid + 3, 2.8, back, mid + 0.3, 4.4, 0]], [0.5, [mid - 1.5, 2.8, back, mid - 0.3, 4.4, 0]],
        [0.68, [-20, 8.4, 19, 2.6, 3.4, 0]], [0.78, [-18, 8.8, 20, 2.6, 3.5, 0]], [0.95, [15, 3.2, 17, 5.6, 2.4, 0]],
      ] : [
        [0, [24, 1.1, 8, 4, 4.4, 0]], [0.16, [22, 1.4, 11, 3, 4.2, 0]], [0.36, [mid + far * 0.5, 3.4, far * 0.8, mid + 0.9, far * 0.12, 0]], [0.5, [mid + far * 0.24, 3.4, far * 0.97, mid + 0.4, far * 0.13, 0]],
        [0.68, [-26, 14, 24, 2, 3.4, 0]], [0.78, [-24, 14, 25, 2, 3.4, 0]], [0.95, [26, 5, 22, 3, 5, 0]],
      ]);
      // Qo'l bilan surilganda kamera mashina atrofida buriladi
      const turn = -Math.sin(m.spin) * 0.5, dx = v[0] - v[3], dz = v[2] - v[5];
      camera.position.set(v[3] + dx * Math.cos(turn) + dz * Math.sin(turn) + m.x * 0.25, v[1] - m.y * 0.12, v[5] - dx * Math.sin(turn) + dz * Math.cos(turn)); camera.lookAt(look.set(v[3], v[4], v[5]));
      const q = span(p, 0.82, 0.97); ph.visible = q > 0.005; veil.material.opacity = (ctx.wide ? 0.9 : 0.72) * q; 
      // Telefon o'ng chetdan aylanib kiradi va bo'sh joyga to'liq sig'adi
      const { wide } = ctx, A = ctx.w / ctx.h, H = 7.2 * 2 * Math.tan(PI / 12), low = wide && ctx.h < 541, a = wide ? 78 / ctx.h : ctx.low + 0.025, b = wide ? 0.955 : FOOT(ctx), S = Math.min((b - a) * H * 0.93 / PHONE.h, 0.6 * A * H / PHONE.w), X = wide ? ((low ? 0.6 : 0.7) - 0.5) * A * H : 0; ph.scale.setScalar(S);
      ph.position.set(X + (1 - q) * (A * H * 0.5 + 1.6), (0.5 - (a + b) / 2) * H, -7.2); ph.rotation.set(0.03 + m.y * 0.04, -0.3 + (1 - q) * 2.6 + m.x * 0.08 + m.spin * q, 0.03);
    },
  };
}
