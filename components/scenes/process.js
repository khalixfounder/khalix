// Ish tartibi: tarqoq bo'laklar -> chizma -> to'lgan qatlamlar -> bitta tayyor ekran
import * as THREE from "three";
import { track, span, picture, studioEnv, roundPlane, roundRect, slab } from "./kit";

// Ekran bo'laklari, rasm pikselida: x, y, eni, bo'yi, qatlam
const PX = [[0, 0, 378, 1350, 0.5], [378, 0, 1782, 94, 0.35], [426, 137, 1686, 158, 1.5], [427, 327, 399, 174, 2.3], [856, 327, 399, 174, 2.6], [1284, 327, 399, 174, 2.3], [1713, 327, 398, 174, 2.6], [427, 531, 542, 163, 1.8], [998, 531, 541, 163, 2.1], [1568, 531, 543, 163, 1.8], [427, 724, 1684, 466, 1.0], [427, 1219, 1684, 131, 0.7]];
const K = 6 / 2160;

export default async function build(ctx) {
  const { scene, camera, renderer } = ctx, shot = await picture("/screens/coradesk.webp"), g = new THREE.Group(); scene.add(g);
  renderer.toneMappingExposure = 1.05; camera.position.set(0, 0, 13);
  scene.environment = studioEnv(renderer, [[-5, 5, 5, 5, 3, 7, "#cfe0ff"], [6, 1, 4, 1.2, 9, 8], [0, -6, 4, 9, 1.5, 5, "#2f6bff"], [-7, -1, 2, 1, 7, 6, "#4d86ff"], [0, 2, 9, 5, 0.6, 3]], "#060c20");
  const sun = new THREE.DirectionalLight("#ffffff", 1.2); sun.position.set(-4, 7, 9); scene.add(sun);
  const seed = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
  const tiles = PX.map(([x, y, w, h, layer], i) => {
    const W = w * K, H = h * K, r = Math.min(0.07, H * 0.3), t = new THREE.Group();
    const body = new THREE.Mesh(slab(W, H, 0.05, r, 0.012, 3), new THREE.MeshPhysicalMaterial({ color: "#1d4fe0", metalness: 0.62, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true }));
    const geo = roundPlane(W, H, r), uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (x + uv.getX(k) * w) / 2160, 1 - (y + (1 - uv.getY(k)) * h) / 1350);
    const face = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: shot, transparent: true, toneMapped: false })); face.position.z = 0.027;
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(roundRect(W, H, r).getPoints(10)), new THREE.LineBasicMaterial({ color: "#8fb4ff", transparent: true })); line.position.z = 0.03;
    t.add(body, face, line); g.add(t);
    const a = i / PX.length * Math.PI * 2 + 0.5, R = 1.9 + seed(i) * 1.5;
    return { t, body, face, line, home: [(x + w / 2 - 1080) * K, (675 - y - h / 2) * K], layer, wild: [Math.cos(a) * R * 1.25, Math.sin(a) * R * 0.72, (seed(i + 40) - 0.5) * 3], turn: [(seed(i + 9) - 0.5) * 1.5, (seed(i + 21) - 0.5) * 1.8, (seed(i + 33) - 0.5) * 1.3], s: i ? 1 : 0.62 };
  });
  // Tayyor ekran: ramka va to'liq rasm
  const frame = new THREE.Mesh(slab(6.2, 3.95, 0.1, 0.14, 0.02, 4), new THREE.MeshPhysicalMaterial({ color: "#0b0c10", roughness: 0.2, metalness: 0.5, clearcoat: 1, transparent: true })); frame.position.z = -0.09; g.add(frame);
  const whole = new THREE.Mesh(roundPlane(6, 3.75, 0.06), new THREE.MeshBasicMaterial({ map: shot, transparent: true, toneMapped: false })); whole.position.z = -0.03; g.add(whole);
  return {
    frame(p, t, m) {
      const wide = ctx.wide, aspect = ctx.w / ctx.h, x = wide ? Math.min(2.15, aspect * 1.32) : 0, big = wide ? Math.min(0.78, aspect * 0.485) : Math.min(0.72, aspect * 0.86);
      const v = track(p, [
        [0, [0, wide ? -0.95 : -0.6, wide ? 0.55 : big * 0.54, 0.1, -0.25, 0]], [0.12, [0, wide ? -0.85 : -0.6, wide ? 0.58 : big * 0.58, 0.12, -0.1, 0]], [0.2, [x, wide ? 0 : -0.7, big * 0.7, 0.12, -0.3, 0]],
        [0.38, [x, wide ? 0 : -0.65, big * 0.94, -0.55, 0.42, 0.2]], [0.62, [x, wide ? -0.35 : -0.85, big * 0.88, -0.74, 0.46, 0.3]], [0.74, [x, wide ? -0.35 : -0.85, big * 0.9, -0.68, 0.34, 0.26]], [0.9, [x, wide ? 0 : -0.6, big, 0, -0.2, 0]], [1, [x, wide ? 0 : -0.6, big, 0, -0.08, 0]],
      ]);
      g.position.set(v[0], v[1], 0); g.scale.setScalar(v[2]); g.rotation.set(v[3] + m.y * 0.05, v[4] + m.x * 0.08 + m.spin, v[5]);
      const order = span(p, 0.22, 0.38), depth = span(p, 0.44, 0.62) * (1 - span(p, 0.78, 0.9)), end = span(p, 0.82, 0.92), air = ctx.still ? 0 : 1 - order;
      tiles.forEach((q, i) => {
        const o = span(order, i * 0.02, 0.76 + i * 0.02), w = q.wild, gap = 1 + 0.05 * order * (1 - end), bob = Math.sin(t * 0.8 + i * 1.7) * 0.07 * air;
        q.t.position.set(w[0] + (q.home[0] * gap - w[0]) * o, w[1] + bob + (q.home[1] * gap - w[1]) * o, w[2] * (1 - o) + depth * q.layer * 0.62);
        q.t.rotation.set(q.turn[0] * (1 - o) + bob * 0.5, q.turn[1] * (1 - o) + bob, q.turn[2] * (1 - o)); q.t.scale.setScalar(q.s + (1 - q.s) * o);
        const fill = span(p, 0.5 + i * 0.014, 0.57 + i * 0.014), plan = o * (1 - fill);
        q.body.material.opacity = 1 - plan * 0.93; q.face.material.opacity = fill; q.line.material.opacity = Math.max(0.35 * (1 - o), o * (1 - fill)); q.face.visible = fill > 0.01; q.body.visible = end < 0.5; q.line.visible = end < 0.5;
      });
      frame.material.opacity = end; whole.material.opacity = end; frame.visible = whole.visible = end > 0.01;
    },
  };
}
