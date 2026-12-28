// MyEstro zinasi: A1 dan C2 gacha. To'g'ri javobda pog'ona ko'tarilib oqaradi, shar keyingisiga sakraydi
import * as THREE from "three";
import { clamp, ease, slab, studioEnv, canvasTexture } from "./kit";
import { frameBox } from "./device";

const NAMES = ["A1", "A2", "B1", "B2", "C1", "C2"], W = 0.92, D = 1.5, STEP = 0.43, R = 0.31, X = i => (i - 2.5) * 0.99, TOP = i => 0.55 + i * STEP;
const IDLE = new THREE.Color("#ff9d5f"), NOW = new THREE.Color("#ffd2b0"), OK = new THREE.Color("#ffffff"), NO = new THREE.Color("#6b2a0b"), INK = new THREE.Color("#2b0f00"), PALE = new THREE.Color("#ffc9a3");

// state: { n, got: (true|false)[], calm }
export const stairs = state => async ctx => {
  const { scene, renderer } = ctx; ctx.framed = true; await document.fonts.load("600 90px Onest", "ABC").catch(() => {});
  renderer.toneMappingExposure = 1.08; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  scene.environment = studioEnv(renderer, [[-6, 4, 5, 6, 6, 2.2, "#fff1e6"], [0, 8, 0, 9, 7, 2.4], [7, 3, 2, 3, 8, 2.6, "#ffd9bd"], [0, 2, -8, 9, 3, 2, "#ffb27d"]], "#a8501c");
  const sun = new THREE.DirectionalLight("#fff3e6", 2.4); sun.position.set(-5, 8, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, far: 24 }); scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.ShadowMaterial({ color: "#5a1c00", opacity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const steps = NAMES.map((name, i) => {
    const g = new THREE.Group(), h = TOP(i), body = new THREE.Mesh(slab(W, h, D, 0.1, 0.045, 5), new THREE.MeshPhysicalMaterial({ color: IDLE, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 })); body.position.y = h / 2; body.castShadow = body.receiveShadow = true;
    const map = canvasTexture(256, 160, (c, w, hh) => { c.fillStyle = "#fff"; c.font = "600 132px Onest, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, w / 2, hh / 2 + 6); });
    const ink = new THREE.MeshBasicMaterial({ map, transparent: true, color: INK, toneMapped: false }), tag = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.3875), ink); tag.position.set(0, h - 0.29, D / 2 + 0.004); g.add(body, tag); g.position.x = X(i); scene.add(g);
    return { g, body, ink, lift: 0 };
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshPhysicalMaterial({ color: "#1d0a02", roughness: 0.12, clearcoat: 1 })); ball.castShadow = true; scene.add(ball);
  const pts = []; for (const x of [X(0) - W / 2, X(5) + W / 2]) for (const y of [0, x < 0 ? 1.7 : TOP(5) + 0.35]) for (const z of [-D / 2, D / 2]) pts.push([x, y, z]); pts.push([X(4), TOP(4) + 1.2, 0]);
  let was = 0, born = 0, from = 0, to = 0, k = 1, joy = 0;
  return {
    frame(p, t, m) {
      const dt = Math.min(0.05, Math.max(0, t - was)), calm = state.calm, last = state.got.length === 5 && state.n >= 5, at = Math.min(4, state.n); was = t; if (!born && t) born = t;
      steps.forEach((s, i) => {
        const r = state.got[i], want = r === true ? OK : r === false ? NO : i === at ? NOW : IDLE, f = calm ? 1 : 1 - Math.exp(-dt * 7), age = calm ? 1 : ease(clamp((t - born - i * 0.09) / 0.8));
        s.body.material.color.lerp(want, f); s.ink.color.lerp(r === false ? PALE : INK, f); s.lift += ((r === true ? 0.13 : r === false ? -0.1 : 0) - s.lift) * f; s.g.position.y = s.lift - (1 - age) * (TOP(i) + 0.3); s.g.visible = age > 0.01;
      });
      if (at !== to) { from = to; to = at; k = calm ? 1 : 0; } k = Math.min(1, k + dt / 0.62);
      const e = ease(k), a = TOP(from) + steps[from].g.position.y, b = TOP(to) + steps[to].g.position.y, back = Math.abs(to - from) > 1 ? 0.5 : 1; if (last && state.got.every(Boolean)) joy += dt; else joy = 0;
      const idle = calm || k < 1 ? 0 : Math.abs(Math.sin(t * (joy ? 5 : 2.6))) * (joy ? 0.5 : 0.11), drop = calm ? 0 : (1 - ease(clamp((t - born - 0.7) / 0.6))) * 3;
      const squash = k < 1 || calm ? 0 : 0.13 * Math.max(0, 1 - idle / 0.05);
      ball.position.set(X(from) + (X(to) - X(from)) * e, a + (b - a) * e + R * (1 - squash) + Math.sin(Math.PI * k) * 0.75 * back + idle + drop, 0); ball.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5); ball.visible = calm || t - born > 0.7;
      frameBox(ctx, [0.3, -0.5 + (calm ? 0 : Math.sin(t * 0.35) * 0.07) + m.x * 0.14 - Math.sin(m.spin) * 0.55], pts, [0.05, 0.04, 0.95, 0.95]);
    },
  };
};
