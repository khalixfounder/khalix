// JoySpace: telefon aylanadi, orqasi ko'ringanda ekran almashadi, oxirida uchtasi yonma-yon
import * as THREE from "three";
import { track, span, picture, studioEnv } from "./kit";
import { phone, PHONE, TAN, FOOT } from "./device";

const PI = Math.PI, CAM = 9.4;
export default async function build(ctx) {
  ctx.framed = true; const { scene, camera, renderer } = ctx, shots = await Promise.all(["joy-home", "joy-map", "joy-pay"].map(n => picture(`/screens/${n}.webp`)));
  renderer.toneMappingExposure = 1.05;
  scene.environment = studioEnv(renderer, [[-5, 1, 2, 1.4, 9, 9, "#f3e4ff"], [5, 2, 1, 1, 9, 7, "#ffffff"], [0, 7, 0, 8, 2.5, 4, "#ffffff"], [3, -2, -6, 5, 5, 3, "#b04bd8"], [-4, 3, -6, 4, 4, 2.5, "#6b2bd0"], [0, -6, 2, 8, 2, 1.2, "#e7c26b"]], "#1c1026");
  const main = phone(shots[0]), left = phone(shots[0]), right = phone(shots[1]), all = [main, left, right]; scene.add(...all);
  const glow = new THREE.PointLight("#a63ad6", 30, 14); glow.position.set(0, 0, -3); scene.add(glow);
  camera.position.set(0, 0, CAM);
  return {
    frame(p, t, m) {
      // Hamma o'lcham bo'sh joydan hisoblanadi: H ekran balandligi, a..b telefon turadigan oraliq
      const { wide } = ctx, A = ctx.w / ctx.h, H = CAM * TAN, b = FOOT(ctx), low = wide && ctx.h < 541, y = (a, z) => (0.5 - (a + z) / 2) * H;
      const top = wide ? 78 / ctx.h : ctx.low + 0.025, end = wide && !low ? 0.95 : low ? 0.96 : b, S = Math.min((end - top) * H * 0.93 / PHONE.h, 0.6 * A * H / PHONE.w), X = wide ? ((low ? 0.6 : 0.7) - 0.5) * A * H : 0, Y = y(top, end);
      const lie = low ? 0.95 : 0.8, i1 = low ? 0.97 : b, S0 = Math.min((i1 - ctx.top) * H * 0.84 / (PHONE.h * Math.cos(lie) + 0.35), 0.56 * A * H / PHONE.w), Y0 = y(ctx.top + 0.015, i1);
      const h1 = ctx.head + 0.03, e1 = low ? 0.97 : b, S1 = Math.min((e1 - h1) * H * 0.93 / PHONE.h, 0.88 * A * H / (wide ? 5 : 3.75)), Y1 = y(h1, e1), out = A * H * 0.5 + S;
      // x, y, z, rx, ry, rz, o'lcham
      const v = track(p, [
        [0, [0, Y0, 0, -lie, -0.28, 0.12, S0]], [0.12, [0, Y0, 0, -lie + 0.12, 0.16, 0.02, S0]],
        [0.2, [-out * 0.3, (Y0 + Y) / 2, -1, -0.2, -1.3, 0.05, (S0 + S) / 2]], [0.27, [X, Y, 0, 0.04, -0.36, 0.02, S]], [0.37, [X, Y, 0, 0.02, -0.22, 0.02, S]],
        [0.5, [X, Y, 0, 0.04, -0.36 + PI * 2, 0.02, S]], [0.6, [X, Y, 0, 0.02, -0.22 + PI * 2, 0.02, S]],
        [0.72, [X, Y, 0, 0.04, -0.36 + PI * 4, 0.02, S]], [0.82, [X, Y, 0, 0.02, -0.22 + PI * 4, 0.02, S]],
        [0.95, [0, Y1, 0, 0, PI * 4, 0, S1]],
      ]);
      // Ekran almashganda telefon bir chetga, keyin boshqa chetga uchib boradi
      const go = (a, z) => Math.sin(PI * span(p, a, z)), side = (go(0.37, 0.5) - go(0.6, 0.72)) * out * (wide ? 0.32 : 0.42), sway = ctx.still ? 0 : Math.sin(t * 0.7) * 0.02 * S;
      main.position.set(v[0] + side, v[1] + sway, v[2] - Math.abs(side) * 1.1); main.rotation.set(v[3] + m.y * 0.05, v[4] + m.x * 0.09 + m.spin, v[5] - side * 0.1); main.scale.setScalar(v[6]);
      const turns = v[4] / PI, k = turns > 2.6 ? 2 : turns > 0.8 ? 1 : 0; main.userData.face.material.map = shots[k];
      // Yon telefonlar ekranning ikki chetidan kiradi
      const q = span(p, 0.84, 0.97), gap = S1 * (wide ? 1.75 : 1.14);
      [left, right].forEach((f, i) => {
        const s = i ? 1 : -1; f.visible = q > 0.01; f.scale.setScalar(S1);
        f.position.set(s * (gap + (1 - q) * (out + S1)), Y1 - 0.08 * S1 + sway, -0.6); f.rotation.set(m.y * 0.05, -s * (0.3 + (1 - q) * 1.4) + m.x * 0.09 + m.spin, 0);
      });
    },
  };
}
