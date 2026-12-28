// JoySpace: telefon aylanadi, orqasi ko'ringanda ekran almashadi, oxirida uchtasi yonma-yon
import * as THREE from "three";
import { track, span, picture, studioEnv } from "./kit";
import { phone } from "./device";

const PI = Math.PI;
export default async function build(ctx) {
  const { scene, camera, renderer } = ctx, shots = await Promise.all(["joy-home", "joy-map", "joy-pay"].map(n => picture(`/screens/${n}.webp`)));
  renderer.toneMappingExposure = 1.05;
  scene.environment = studioEnv(renderer, [[-5, 1, 2, 1.4, 9, 9, "#f3e4ff"], [5, 2, 1, 1, 9, 7, "#ffffff"], [0, 7, 0, 8, 2.5, 4, "#ffffff"], [3, -2, -6, 5, 5, 3, "#b04bd8"], [-4, 3, -6, 4, 4, 2.5, "#6b2bd0"], [0, -6, 2, 8, 2, 1.2, "#e7c26b"]], "#1c1026");
  const main = phone(shots[0]), left = phone(shots[0]), right = phone(shots[1]), all = [main, left, right]; scene.add(...all);
  const glow = new THREE.PointLight("#a63ad6", 30, 14); glow.position.set(0, 0, -3); scene.add(glow);
  camera.position.set(0, 0, 9.4);
  return {
    frame(p, t, m) {
      const wide = ctx.wide, X = wide ? 1.35 : 0, Y = wide ? -0.1 : -0.62, S = wide ? 1.13 : 0.78;
      const y0 = (0.5 - ctx.top - (wide ? 0.05 : 0.07)) * 3.78 - 1.42 * S;
      // x, y, z, rx, ry, rz
      const v = track(p, [
        [0, [0, y0, 1.2, -0.62, -0.28, 0.12]], [0.13, [0, y0 + 0.04, 1.1, -0.42, 0.18, 0.02]],
        [0.25, [X, Y, 0, 0.04, -0.42, 0.03]], [0.37, [X, Y, 0, 0.02, -0.26, 0.02]],
        [0.5, [X, Y, 0, 0.04, -0.42 + PI * 2, 0.03]], [0.6, [X, Y, 0, 0.02, -0.26 + PI * 2, 0.02]],
        [0.72, [X, Y, 0, 0.04, -0.42 + PI * 4, 0.03]], [0.82, [X, Y, 0, 0.02, -0.24 + PI * 4, 0.02]],
        [0.95, [0, wide ? -0.72 : -0.7, wide ? -1.5 : -4.5, 0, PI * 4, 0]],
      ]);
      const sway = ctx.still ? 0 : Math.sin(t * 0.7) * 0.025;
      main.position.set(v[0], v[1] + sway, v[2]); main.rotation.set(v[3] + m.y * 0.05, v[4] + m.x * 0.09, v[5]); main.scale.setScalar(S);
      const turns = v[4] / PI, k = turns > 2.6 ? 2 : turns > 0.8 ? 1 : 0; main.userData.face.material.map = shots[k];
      const q = span(p, 0.84, 0.97), gap = wide ? 2.05 : 0.86;
      [left, right].forEach((f, i) => {
        const s = i ? 1 : -1; f.visible = q > 0.01; f.scale.setScalar(S);
        f.position.set(s * gap * q, v[1] - 0.12 * q + sway, v[2] - 0.7 - (1 - q) * 2); f.rotation.set(m.y * 0.05, -s * 0.34 * q + m.x * 0.09, 0);
      });
    },
  };
}
