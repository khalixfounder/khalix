// Cora: noutbuk ochiladi, kamera ekranga kiradi va qaytadi
import * as THREE from "three";
import { track, span, picture, studioEnv, canvasTexture } from "./kit";
import { laptop } from "./device";

export default async function build(ctx) {
  const { scene, camera, renderer } = ctx, book = laptop(await picture("/screens/cora.webp"));
  renderer.toneMappingExposure = 1;
  scene.environment = studioEnv(renderer, [[0, 7, 1, 9, 5, 3.2], [-7, 2, 3, 3, 7, 2.6], [7, 3, 2, 3, 7, 2.2], [0, 2, 9, 9, 3, 1.1]], "#c9ccd4");
  scene.add(book);
  const soft = canvasTexture(256, 256, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w / 2); q.addColorStop(0, "rgba(14,20,40,.38)"); q.addColorStop(0.45, "rgba(14,20,40,.13)"); q.addColorStop(1, "rgba(14,20,40,0)"); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = -0.01; scene.add(shade);
  const look = new THREE.Vector3();
  return {
    frame(p, t, m) {
      book.userData.open(0.015 + 0.985 * span(p, 0.1, 0.38));
      const far = ctx.wide ? 1 : 2.35, near = Math.max(1, 1.52 / (ctx.w / ctx.h));
      // kamera x, y, z va qarash nuqtasi x, y, z
      const v = track(p, [
        [0, [0.6, 3.6 * far, 6.6 * far, 0, ctx.wide ? 0.95 : 1.3, 0]], [0.38, [0, 1.75 * far, 6.6 * far, 0, ctx.wide ? 1.06 : 1.1, 0]],
        [0.56, [0, 1.3, 1.15 + 3.2 * near, 0, 1.13, -1.2]], [0.72, [0, 1.3, 1.1 + 3.1 * near, 0, 1.13, -1.2]],
        [0.94, ctx.wide ? [-3.1, 2.2, 7.9, -1.12, 0.98, -0.3] : [-2.4, 4.6, 16.4, 0, 2.9, 0]],
      ]);
      camera.position.set(v[0] + m.x * 0.12, v[1] - m.y * 0.08, v[2]); camera.lookAt(look.set(v[3], v[4], v[5]));
    },
  };
}
