// Task Flow: noutbuk aylanib ochiladi, ekranda dastur bo'limlari almashadi
import * as THREE from "three";
import { track, span, clamp, picture, studioEnv, canvasTexture } from "./kit";
import { laptop, pose, TAN } from "./device";

const SCREENS = ["taskflow", "tfw-sales", "tfw-pos", "tfw-inventory", "tfw-production"], CUT = [0.25, 0.43, 0.61, 0.79];

export default async function build(ctx) {
  const maps = await Promise.all(SCREENS.map(s => picture(`/screens/${s}.webp`))), { scene, renderer } = ctx, book = laptop(maps[0], "#7d8596"), { face } = book.userData; ctx.framed = true;
  renderer.toneMappingExposure = 1.05;
  scene.environment = studioEnv(renderer, [[0, 7, 1, 9, 4, 4, "#dce8ff"], [-7, 2, 2, 2, 8, 6, "#7fa8ff"], [7, 3, 1, 2, 8, 6, "#ffffff"], [0, 2, -9, 9, 2, 4, "#4f86ff"], [0, 3, 9, 8, 2, 1.4]], "#101a3c");
  scene.add(book);
  const next = new THREE.Mesh(face.geometry, new THREE.MeshBasicMaterial({ map: maps[1], transparent: true, opacity: 0, toneMapped: false })); next.position.copy(face.position); next.position.z += 0.002; face.parent.add(next);
  const glow = canvasTexture(256, 256, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 8, w / 2, w / 2, w / 2); q.addColorStop(0, "rgba(0,6,30,.75)"); q.addColorStop(0.5, "rgba(0,6,30,.3)"); q.addColorStop(1, "rgba(0,6,30,0)"); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 4), new THREE.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = -0.01; scene.add(shade);
  return {
    frame(p, t, m) {
      book.userData.open(0.12 + 0.88 * span(p, -0.02, 0.15));
      const slim = 1 - 0.16 * Math.abs(Math.sin(m.spin)); book.scale.setScalar(slim); book.rotation.y = m.spin; let i = 0; while (i < 3 && p > CUT[i] + 0.03) i++; const k = clamp((p - CUT[i] + 0.03) / 0.06), done = k >= 1;
      face.material.map = maps[done ? i + 1 : i]; next.material.map = maps[i + 1]; next.material.opacity = done ? 0 : k;
      const a = ctx.w / ctx.h, wide = ctx.wide, room = 1 - ctx.low, top = 1 - ctx.top;
      const size = (w, h) => Math.max(3.12 / (w * TAN * a) + 0.9, 2.35 / (h * TAN)), intro = size(wide ? 0.6 : 0.82, top * 0.74), main = wide ? size(0.5, ctx.h < 541 ? 0.66 : 0.74) : size(0.8, room * 0.86), fx = wide ? 0.71 : 0.5, fy = wide ? 0.54 : ctx.low + room * 0.43;
      pose(ctx, track(p, [
        [0, [intro, 0.3, 2.5, 0.5, ctx.top + top * 0.44, 0, 0.75, 0]], [0.13, [intro, 0.22, 0.25, 0.5, ctx.top + top * 0.5, 0, 0.95, 0]],
        [0.26, [main, 0.16, wide ? -0.42 : -0.2, fx, fy, 0, 0.98, 0]], [0.62, [main, 0.2, wide ? -0.16 : 0.12, fx, fy, 0, 0.98, 0]], [1, [main, 0.14, wide ? -0.36 : -0.12, fx, fy, 0, 0.98, 0]],
      ]), m);
    },
  };
}
