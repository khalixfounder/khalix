// Cora: noutbuk ochiladi, kamera ekranga kiradi va qaytadi
import * as THREE from "three";
import { track, span, picture, studioEnv, canvasTexture } from "./kit";
import { laptop, pose, TAN } from "./device";

export default async function build(ctx) {
  const { scene, camera, renderer } = ctx, book = laptop(await picture("/screens/coradesk.webp")); ctx.framed = true;
  renderer.toneMappingExposure = 1;
  scene.environment = studioEnv(renderer, [[0, 7, 1, 9, 5, 3.2], [-7, 2, 3, 3, 7, 2.6], [7, 3, 2, 3, 7, 2.2], [0, 2, 9, 9, 3, 1.1]], "#c9ccd4");
  scene.add(book);
  const soft = canvasTexture(256, 256, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w / 2); q.addColorStop(0, "rgba(14,20,40,.38)"); q.addColorStop(0.45, "rgba(14,20,40,.13)"); q.addColorStop(1, "rgba(14,20,40,0)"); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = -0.01; scene.add(shade);
  const look = new THREE.Vector3();
  return {
    frame(p, t, m) {
      book.userData.open(0.015 + 0.985 * span(p, 0.1, 0.38));
      const slim = 1 - 0.16 * Math.abs(Math.sin(m.spin)); book.scale.setScalar(slim); book.rotation.y = m.spin; const a = ctx.w / ctx.h;
      if (ctx.wide) {
        // Tor yotiq ekranda (planshet) kamera uzoqlashadi, keng ekranda noutbuk matndan uzoqroq turadi
        const near = Math.max(1, 1.52 / a), k = Math.max(1, 1.6 / a), x = -0.365 * TAN * 8.4 * k * a / 2;
        const v = track(p, [
          [0, [0.6, 3.6, 6.6, 0, 0.95, 0]], [0.38, [0, 1.75, 6.6, 0, 1.06, 0]],
          [0.56, [0, 1.3, 1.15 + 3.2 * near, 0, 1.13, -1.2]], [0.72, [0, 1.3, 1.1 + 3.1 * near, 0, 1.13, -1.2]],
          [0.94, [x - 1.98 * k, 0.98 + 1.22 * k, -0.3 + 8.2 * k, x, 0.98, -0.3]],
        ]);
        camera.clearViewOffset(); camera.position.set(v[0] + m.x * 0.12, v[1] - m.y * 0.08, v[2]); camera.lookAt(look.set(v[3], v[4], v[5])); return;
      }
      // Tik ekran: noutbuk eni bo'yicha to'liq sig'adi, keyin ekran yaqindan chapdan o'ngga o'qiladi
      const fit = 3.12 / (0.88 * TAN * a) + 1, close = 1.86 / (0.6 * TAN), pan = Math.max(0, (2.98 - TAN * close * a) / 2), room = 1 - ctx.low;
      pose(ctx, track(p, [
        [0, [fit + 0.6, 0.56, 0.1, 0.5, (ctx.top + 1) / 2, 0, 0.05, 0]], [0.38, [fit, 0.2, 0, 0.5, 0.52, 0, 0.98, 0]],
        [0.52, [close, 0.03, 0, 0.5, 0.52, -pan, 1.13, -1.2]], [0.76, [close, 0.03, 0, 0.5, 0.52, pan, 1.13, -1.2]],
        [0.94, [Math.max(fit + 0.9, 2.5 / (TAN * room * 0.86)), 0.2, -0.22, 0.5, ctx.low + room * 0.5, 0, 0.95, 0]],
      ]), m);
    },
  };
}
