// Task Flow va MyEstro belgilari: tekis logotip o'rniga haqiqiy hajm
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { studioEnv } from "./kit";

const run = (ctx, g, tilt) => {
  ctx.scene.add(g); ctx.camera.position.set(0, 0, 11);
  return { frame(p, t, m) { const s = ctx.wide ? 1 : 0.86; g.scale.setScalar(s); g.rotation.set(tilt + m.y * 0.22, (p - 0.5) * 0.9 - 0.3 + m.x * 0.35 + (ctx.still ? -0.4 : Math.sin(t * 0.5) * 0.08), 0); } };
};
export async function taskflow(ctx) {
  ctx.scene.environment = studioEnv(ctx.renderer, [[-4, 5, 4, 5, 3, 7], [5, 1, 3, 1.5, 8, 6], [0, -5, 3, 8, 2, 2, "#7fb0ff"], [0, 3, -6, 8, 3, 4]], "#6f8fd8");
  const data = await new SVGLoader().loadAsync("/brand/task-flow-mark.svg"), g = new THREE.Group(), inner = new THREE.Group(), mat = new THREE.MeshPhysicalMaterial({ color: "#0f5bff", roughness: 0.16, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
  for (const path of data.paths) for (const s of path.toShapes()) inner.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 7, bevelEnabled: true, bevelSize: 0.7, bevelThickness: 0.9, bevelSegments: 6, curveSegments: 20 }), mat));
  inner.scale.set(0.062, -0.062, 0.062); const c = new THREE.Box3().setFromObject(inner).getCenter(new THREE.Vector3()); inner.position.sub(c); g.add(inner);
  return run(ctx, g, 0.12);
}
export async function myestro(ctx) {
  ctx.scene.environment = studioEnv(ctx.renderer, [[-4, 5, 4, 5, 3, 7], [5, 1, 3, 1.5, 8, 6], [0, -5, 3, 8, 2, 3, "#ffd2a8"], [0, 3, -6, 8, 3, 4]], "#7a3310");
  const g = new THREE.Group(), mat = new THREE.MeshPhysicalMaterial({ color: "#ff5a0a", roughness: 0.2, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 }), V = (r, a, z = 0) => new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z);
  const ball = (r, v) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat); m.position.copy(v); g.add(m); }, pipe = (a, b, c) => g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, b, c), 24, 0.052, 14), mat));
  ball(0.42, V(0, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = (i + 1) / 12 * Math.PI * 2, z = i % 2 ? 0.34 : -0.34, y = -z; pipe(V(0, 0), V(1, a, z), V(1.8, a, z)); ball(0.22, V(1.8, a, z)); pipe(V(1.12, a, z * 0.75), V(0.86, (a + b) / 2), V(1.12, b, y * 0.75)); }
  return run(ctx, g, -0.12);
}
