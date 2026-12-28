// Loyiha minorasi: har qatlam bitta tizim. Tanlangani yonadi, bosib yoki aylantirib boshqariladi
import * as THREE from "three";
import { clamp, ease, slab, roundRect, studioEnv, canvasTexture } from "./kit";

const COLORS = ["#2f6bff", "#7a5af0", "#0fb5a6", "#a13fe0", "#27a7e7", "#ff7a2f", "#ff4f79", "#f0b429"], W = 2.7, H = 0.36, STEP = 0.53;

// state: { on: Set, names, spin, calm } shu yerdan o'qiladi, state.pick bosilgan qatlamni topadi
export const tower = state => async ctx => {
  const { scene, camera, renderer } = ctx, n = state.names.length, root = new THREE.Group(), mid = (n - 1) * STEP / 2; ctx.framed = true; scene.add(root);
  await document.fonts.load("600 90px Onest", state.names.join("")).catch(() => {});
  renderer.toneMappingExposure = 1.1;
  scene.environment = studioEnv(renderer, [[0, 8, 0, 8, 8, 4], [-7, 2, 4, 3, 7, 4, "#8fb0ff"], [7, 2, 3, 2, 8, 5], [0, 1, -8, 9, 3, 4, "#4f7dff"]], "#0c1533");
  const geo = slab(W, W, H, 0.34, 0.03, 6), ring = new THREE.BufferGeometry().setFromPoints(roundRect(W, W, 0.34).getPoints(14)), face = new THREE.PlaneGeometry(W * 0.86, H * 0.94);
  const layers = state.names.map((name, i) => {
    const g = new THREE.Group(), body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: COLORS[i], emissive: COLORS[i], emissiveIntensity: 0, metalness: 0.25, roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.12, depthWrite: false })); body.rotation.x = -Math.PI / 2; body.userData.i = i; g.add(body);
    const lines = [-1, 1].map(s => { const l = new THREE.LineLoop(ring, new THREE.LineBasicMaterial({ color: "#9db8ff", transparent: true, opacity: 0.4 })); l.rotation.x = -Math.PI / 2; l.position.y = s * H * 0.5; g.add(l); return l; });
    const map = canvasTexture(1024, 150, (c, w, h) => { let s = 112; do { c.font = `600 ${s}px Onest, sans-serif`; s -= 4; } while (c.measureText(name).width > w * 0.94); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, w / 2, h / 2 + 4); });
    const ink = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false });
    for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(face, ink), a = k * Math.PI / 2; f.position.set(Math.sin(a) * (W / 2 + 0.035), 0, Math.cos(a) * (W / 2 + 0.035)); f.rotation.y = a; f.renderOrder = 2; g.add(f); }
    root.add(g); return { g, body, lines, ink, k: 0 };
  });
  const lamp = new THREE.PointLight("#6f97ff", 30, 14); lamp.position.set(0, -2.6, 0); scene.add(lamp);
  const ray = new THREE.Raycaster(), at = new THREE.Vector2();
  state.pick = (x, y) => { ray.setFromCamera(at.set(x, y), camera); return ray.intersectObjects(layers.map(l => l.body))[0]?.object.userData.i ?? -1; };
  let was = 0, born = 0, turn = 0.62;
  return {
    frame(p, t, m) {
      const dt = Math.min(0.05, Math.max(0, t - was)), calm = state.calm; was = t; if (!born && t) born = t;
      turn += (0.62 + state.spin - turn) * (calm ? 1 : 1 - Math.exp(-dt * 8)); root.rotation.y = turn + (calm ? 0 : Math.sin(t * 0.32) * 0.2) + m.x * 0.12;
      layers.forEach((l, i) => {
        const on = state.on.has(i) ? 1 : 0; l.k = calm ? on : l.k + (on - l.k) * (1 - Math.exp(-dt * 7)); const k = l.k, age = calm ? 1 : ease(clamp((t - born - i * 0.11) / 0.9));
        l.g.position.y = i * STEP - mid + (1 - age) * 3.4 + (calm ? 0 : Math.sin(t * 1.1 + i * 0.7) * 0.018); l.g.rotation.y = (1 - age) * 1.6 + k * (i % 2 ? -0.1 : 0.1); l.g.scale.setScalar((0.94 + k * 0.1) * (0.6 + 0.4 * age));
        l.body.material.opacity = (0.12 + k * 0.88) * age; l.body.material.depthWrite = k > 0.6; l.body.material.emissiveIntensity = k * 0.34; l.ink.opacity = (0.55 + 0.45 * k) * age; for (const q of l.lines) q.material.opacity = (0.42 - 0.3 * k) * age;
      });
      const a = ctx.w / ctx.h, d = Math.max((n * STEP + 1.7) / 0.4617, 4.35 / (0.4617 * a)); camera.position.set(0, d * 0.36 - m.y * 0.2, d * 0.93); camera.lookAt(0, -0.05, 0);
    },
  };
};
