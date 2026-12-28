// Ofis rejasi: xonalar, mebel, dam olish joylari. x: -28..28, z: -19..19 metr.
import * as THREE from "three";
import { ZONES, AGENTS, SEATS, HALL } from "./data.js";
import { builder, canvasTex } from "./build3d.js";

// Bo'sh agentlar boradigan joylar. ry - qaragan tomoni
const R = Math.PI / 2;
export const BREAKS = [
  { mode: "play", pos: [23.75, 7.75], ry: R }, { mode: "play", pos: [23.75, 8.65], ry: R }, { mode: "play", pos: [23.75, 13.35], ry: R },
  { mode: "coffee", pos: [-24.2, 9.2], ry: -R + 0.5 }, { mode: "coffee", pos: [-24.1, 12.6], ry: -R - 0.4 }, { mode: "sip", pos: [-20.5, 8.12], ry: 0 }, { mode: "sip", pos: [-17.3, 12.98], ry: Math.PI },
  { mode: "eat", pos: [-6.95, 9.5], ry: R }, { mode: "eat", pos: [-5.05, 11.1], ry: -R }, { mode: "eat", pos: [-2.45, 12.7], ry: R },
  { mode: "relax", pos: [6.3, 8.12], ry: 0 }, { mode: "relax", pos: [8.0, 8.12], ry: 0 },
];
export const VISIT = [[0.2, -12.75], [1.75, -12.75], [-1.2, -12.5], [3.1, -12.4]].map(pos => ({ mode: "here", pos, ry: Math.atan2(1 - pos[0], -15.6 - pos[1]) }));

// Majlisdagi joylar
export const MEET = { ceo: SEATS, dir: HALL.map(q => ({ mode: "meet", pos: q, ry: q[1] > -2 ? Math.PI : 0 })), svo: { mode: "meet", pos: [-3.05, -1.9], ry: R }, main: { mode: "meet", pos: [6.25, -1.9], ry: -R } };

const LOGOS = [[1, 1.98, -18.72, 0, 2.3], [8.4, 1.74, -2, -R, 2], [2.4, 1.45, 14.83, 0, 2.7], [2.4, 1.45, 14.57, Math.PI, 2.7], [12.67, 1.6, 15.6, -R, 1.9], [-15.08, 1.6, -4, -R, 0], [27.4, 1.5, -8.35, -R, 0]].filter(q => q[4]);
export function buildOffice(scene, ready, maket) {
  const b = builder(scene), { at, add, box, soft, cyl, ball, tube, shade, pool, block, base, F, mix, rnd, C } = b, { BLACK, STEEL, WALNUT, OAK, BRASS } = C, Z = Object.fromEntries(ZONES.map(z => [z.id, z])), H = 3;
  const X0 = -28, X1 = 28, Z0 = -19, Z1 = 19, WHITE = "#eef1f7";

  // Tashqi muhit: maysa, terassa, daraxtlar, shahar
  box("grass", "#7fa35c", 260, 0.1, 200, 0, -0.42, 0); soft("terrazzo", "#cfd5df", 66, 0.3, 48, 0, -0.32, 0, 0.1); box("terrazzo", "#ffffff", 56.3, 0.06, 38.3, 0, -0.06, 0);
  for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const z = -20 + i * 5; if (rnd() > 0.15) F.tree(s * (31 + rnd()), z, 4 + rnd() * 2); if (!maket) F.tree(s * (39 + rnd() * 14), z + rnd() * 4, 6 + rnd() * 4); } }
  for (let i = 0; i < 13; i++) { F.tree(-32 + i * 5.4, -23 - rnd() * 1.5, 4.5 + rnd() * 2); if (!maket) F.tree(-60 + i * 10, -34 - rnd() * 9, 7 + rnd() * 4); }
  for (let i = 0; i < 24; i++) soft("leaf", mix("#3d7440", rnd() * 0.14), 2.2, 0.55, 0.8, -28.4 + i * 2.47, -0.05, 22.3, 0.2);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.02 + i / 45 * 0.96), r = 88 + rnd() * 50, h = 12 + rnd() * 42, w = 9 + rnd() * 9; box("city", mix(["#dfe6ee", "#c9d6e4", "#efe9df", "#b8c8da"][i % 4], -rnd() * 0.12), w, h, w * (0.7 + rnd() * 0.5), Math.cos(a) * r, -1, -Math.sin(a) * r * 0.95 - 4); }

  // Pollar
  const floor = { ceo: ["oak", "#565f76"], cafe: ["oak", "#a7a29f"], lounge: ["oak", "#8f93a3"], food: ["terrazzo", "#e6eaf2"], game: ["carpet", "#1b2240"], board: ["carpet", "#2b3a68"] };
  for (const z of ZONES) { const f = floor[z.id] || ["carpet", z.floor]; box(f[0], f[1], z.w, 0.016, z.d, z.x, 0, z.z); }

  // Shisha va devorlar. Shisha oldinni to'smaydi
  const pane = (x0, x1, z, h = H) => { const w = x1 - x0, n = Math.max(1, Math.round(w / 1.5)); if (w < 0.05) return; box("glass", "#dff1f5", w, h - 0.08, 0.02, (x0 + x1) / 2, 0.04, z); for (let i = 0; i <= n; i++) box("metal", "#141a2b", 0.035, h, 0.05, x0 + i * w / n, 0, z); for (const y of [0, h - 0.04]) box("metal", "#141a2b", w, 0.045, 0.055, (x0 + x1) / 2, y, z); block((x0 + x1) / 2, z, w, 0.06); };
  const paneZ = (z0, z1, x, h = H) => at(x, 0, -R, () => pane(z0, z1, 0, h));
  // Eshik: odam yaqinlashsa ochiladi. Tepasida xona nomi
  const doors = [], heads = [], doorMat = new THREE.MeshStandardMaterial({ map: b.mats.wood.map, color: "#2c3a63", roughness: 0.45 }), paneMat = new THREE.MeshStandardMaterial({ color: "#dff1f5", roughness: 0.05, transparent: true, opacity: 0.35 }), brass = new THREE.MeshStandardMaterial({ color: BRASS, roughness: 0.25, metalness: 1 });
  const leafDoor = (x, z, w, inward, flip = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); const M = (geo, m, X, Y, Z_) => { const q = new THREE.Mesh(geo, m); q.position.set(X, Y, Z_); q.castShadow = m !== paneMat; q.receiveShadow = true; g.add(q); };
    for (const [W, H_, X, Y] of [[0.16, 2.42, 0.08, 1.24], [0.16, 2.42, w - 0.08, 1.24], [w - 0.32, 0.16, w / 2, 2.37], [w - 0.32, 0.95, w / 2, 0.5]]) M(new THREE.BoxGeometry(W, H_, 0.045), doorMat, X * flip, Y, 0); M(new THREE.BoxGeometry(w - 0.32, 1.34, 0.015), paneMat, w / 2 * flip, 1.63, 0); for (const s of [-1, 1]) M(new THREE.CylinderGeometry(0.014, 0.014, 0.6, 10), brass, (w - 0.09) * flip, 1.15, s * 0.055);
    scene.add(g); doors.push({ g, x: x + w / 2 * flip, z, to: inward * flip * 1.5, a: 0 });
  };
  const plate = (x, z, text, w = 1.5) => { const t = canvasTex(512, 80, (g, W, H_) => { g.fillStyle = "#0b1228"; g.fillRect(0, 0, W, H_); g.fillStyle = "#2a6bff"; g.fillRect(0, H_ - 6, W, 6); g.fillStyle = "#ffffff"; g.font = "600 38px Onest, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, H_ / 2, W - 24); }, false), m = new THREE.MeshBasicMaterial({ map: t }); for (const s of [0, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.156), m); q.position.set(x, 2.74, z + (s ? -0.04 : 0.04)); q.rotation.y = s * Math.PI; scene.add(q); } };
  const head = (x0, x1, z) => heads.push([(x0 + x1) / 2, z, x1 - x0, 0.08]);
  const door = (z, line, dx, inward = 1) => { const L = z.x - z.w / 2, Q = z.x + z.w / 2; pane(L, dx - 0.6, line, 2.6); pane(dx + 0.6, Q, line, 2.6); leafDoor(dx - 0.58, line, 1.16, inward); for (const s of [-1, 1]) box("wood", "#232f52", 0.06, 2.6, 0.12, dx + s * 0.6, 0, line); box("wood", "#232f52", 1.26, 0.12, 0.12, dx, 2.48, line); plate(dx, line, z.name); head(L, Q, line); };
  const gate = (z, line, dx, w) => { const L = z.x - z.w / 2, Q = z.x + z.w / 2; pane(L, dx - w / 2, line, 2.6); pane(dx + w / 2, Q, line, 2.6); for (const s of [-1, 1]) box("wood", "#232f52", 0.12, 2.6, 0.16, dx + s * w / 2, 0, line); box("wood", "#232f52", w + 0.12, 0.12, 0.16, dx, 2.48, line); plate(dx, line, z.name, 2.1); head(L, Q, line); };
  const wall = (x, z0, z1, c = WHITE, m = "plain") => { box(m, c, 0.12, 2.6, z1 - z0, x, 0, (z0 + z1) / 2); block(x, (z0 + z1) / 2, 0.12, z1 - z0); heads.push([x, (z0 + z1) / 2, 0.12, z1 - z0]); };
  for (const [q, dx, w] of [[Z.cafe, -20.6, 3], [Z.food, -8.6, 3], [Z.lounge, 4.6, 2.6]]) gate(q, 5.5, dx, w); door(Z.game, 5.5, 18.5, -1);
  door(Z.ops, -9.5, -21, 1); door(Z.fin, -9.5, -10, 1); door(Z.ceo, -9.5, 3.4, 1); door(Z.sales, -9.5, 14, 1); door(Z.hr, -9.5, 25.5, 1);
  for (const [id, dx, back] of [["mkt", -21, 0], ["tech", -8.5, 0], ["board", 2, 1], ["pm", 14.75, 0], ["bi", 23.75, 0]]) { const z = Z[id]; door(z, 3.2, id === "board" ? 6.5 : dx, -1); if (back) door(z, -7.2, dx, 1); else pane(z.x - z.w / 2, z.x + z.w / 2, -7.2, 2.6); }
  for (const x of [-16.75, -6.25, 8.25, 19.75]) wall(x, Z0, -9.5, x === -6.25 || x === 8.25 ? "#16203f" : WHITE, x === -6.25 || x === 8.25 ? "wood" : "plain");
  for (const x of [-17, -15, 8.5, 10.5]) wall(x, -7.2, 3.2); paneZ(-7.2, 3.2, -4.75, 2.6); wall(19.25, -7.2, 3.2);
  wall(-14.75, 7.2, 19, "#e6eaf3"); wall(12.75, 8.2, 19, "#10172f");
  // Fasad: orqa va chap tomonda ustunli derazalar, old va o'ngda toza shisha
  pane(X0, X1, Z0, H + 0.4); pane(X0, -1.5, Z1); pane(1.5, X1, Z1); paneZ(Z0, Z1, X0, H + 0.4); paneZ(Z0, Z1, X1);
  for (let i = 0; i <= 8; i++) soft("plain", WHITE, 0.34, H + 0.6, 0.34, X0 + i * 7, 0, Z0 - 0.05, 0.03); box("plain", WHITE, 56.6, 0.24, 0.4, 0, H + 0.4, Z0 - 0.02); box("plain", WHITE, 0.4, 0.24, 38.4, X0, H + 0.4, 0);

  // Bosh kirish va yo'laklar: gilam yo'lak, devor chiroqlari, o'rindiqlar
  leafDoor(-1.46, Z1, 1.44, 1); leafDoor(1.46, Z1, 1.44, 1, -1); plate(0, Z1, "Khalix Solutions Office", 2.6);
  const run = (x, z, w, d) => { box("carpet", "#131d42", w, 0.012, d, x, 0, z); for (const s of [-1, 1]) if (w > d) box("glow", "#2a6bff", w, 0.004, 0.03, x, 0.011, z + s * (d / 2 - 0.1)); else box("glow", "#2a6bff", 0.03, 0.004, d, x + s * (w / 2 - 0.1), 0.011, z); };
  run(0, -8.35, 55.4, 1.3); run(0, 4.35, 55.4, 1.3); run(-16, -2, 1.1, 11.2); run(9.5, -2, 1.1, 11.2);
  for (const x of [-16.93, -15.07, 8.57, 10.43]) for (const z of [-5.6, -2, 1.6]) { const s = [-15.07, 10.43].includes(x) ? -1 : 1; box("metal", BRASS, 0.03, 0.34, 0.1, x + s * 0.02, 1.65, z); box("glow", "#cfe2ff", 0.05, 0.26, 0.06, x + s * 0.05, 1.69, z); pool(x + s * 0.5, z, 0.9, 0.3); }
  for (const [x, z] of [[-18.8, -7.55], [-3, -7.5], [12.4, -7.5], [22, -7.5]]) { base(x, z, 1.7, 0.4, 0.5); soft("wood", OAK, 1.7, 0.07, 0.42, x, 0.36, z, 0.02); soft("fabric", "#27345f", 1.6, 0.06, 0.38, x, 0.43, z, 0.025); for (const s of [-1, 1]) box("metal", BLACK, 0.04, 0.36, 0.36, x + s * 0.7, 0, z); }

  // Bosh kabinet
  F.rug(1, -13.9, 6.6, 4.2, "#1a2550", "#5d8dff"); at(1, -14.75, 0, () => { base(0, 0, 2.7, 0.95, 0.6); soft("wood", WALNUT, 2.7, 0.06, 0.98, 0, 0.69, 0, 0.02); for (const m of [-1, 1]) soft("wood", mix(WALNUT, -0.15), 0.5, 0.68, 0.85, m * 1.02, 0.01, 0, 0.015); box("metal", BRASS, 1.5, 0.02, 0.02, 0, 0.6, 0.36); box("wood", mix(WALNUT, -0.1), 1.6, 0.5, 0.03, 0, 0.18, 0.33); F.mug(0.8, 0.75, -0.1); box("fabric", "#1f2229", 0.9, 0.008, 0.42, 0, 0.75, -0.2); ball("gloss", "#2d5bd0", 0.09, -1.05, 0.86, 0.1); cyl("metal", BRASS, 0.06, 0.08, 0.04, -1.05, 0.75, 0.1); });
  F.chair(1, -15.6, 0, "#141a2b"); for (const x of [-3.9, 5.9]) F.shelf(x, -18.6, 0, 2.5, 2.5); box("wood", "#232f52", 5.4, 1, 0.42, 1, 0, -18.6); block(1, -18.6, 5.4, 0.42); shade(1, -18.6, 5.4, 0.5);
  box("gloss", "#0a1024", 5.2, 2.5, 0.1, 1, 1, -18.82); for (const s of [-1, 1]) box("glow", "#2a6bff", 0.03, 2.5, 0.03, 1 + s * 2.6, 1, -18.76); box("glow", "#2a6bff", 5.2, 0.03, 0.03, 1, 3.5, -18.76); pool(1, -17.8, 2.6, 0.16);
  F.sofa(-4.4, -12.4, R, 2.4, "#27345f"); F.arm(-2.4, -11.1, Math.PI + 0.5, "#2b3863"); F.table(-2.9, -12.6, 0.5, WALNUT, 0.38); F.plant(7.4, -10.3, 1.5, 1); F.plant(-5.6, -10.2, 1.3); F.plant(7.4, -17, 1.2); F.pendant(0.1, -14.7, 2.2, BRASS); F.pendant(1.9, -14.7, 2.2, BRASS);

  // Direktorlar: stol, kreslo, xona bezagi
  for (const a of AGENTS) if (!a.stand) { F.desk(a.pos[0], a.pos[1] + 0.79, 1.9, a.zone === "fin" || a.zone === "hr" ? OAK : WALNUT); F.chair(a.pos[0], a.pos[1], 0); }
  const desks = (x, z, n, c) => { for (let i = 0; i < n; i++) at(x + i * 1.75, z, 0, () => { F.desk(0, 0, 1.6, "#d9dde8"); F.chair(0.05, -0.72, (i % 3 - 1) * 0.25, c); soft("gloss", BLACK, 0.66, 0.38, 0.025, 0.05, 0.9, 0.16, 0.01); box("gloss", BLACK, 0.05, 0.18, 0.04, 0.05, 0.74, 0.19); box("glow", ["#2a4f8f", "#25635a", "#4a3f86"][i % 3], 0.62, 0.34, 0.004, 0.05, 0.92, 0.146); }); };
  desks(-26.2, -11.7, 2, "#2b4ec4"); F.shelf(-25.8, -18.6, 0, 3, 2.1, OAK); F.plant(-17.6, -18, 1.4, 1); F.plant(-27.3, -10.2, 1.1); F.sofa(-18.2, -12.2, -R, 2, "#2f62e8"); F.table(-19.4, -12.2, 0.4, OAK, 0.4);
  F.shelf(-13.6, -18.6, 0, 3.6, 2.4, WALNUT); F.plant(-7.2, -18, 1.4, 1); F.sofa(-15.9, -12.6, R, 2.1, "#27408a"); F.table(-14.5, -12.6, 0.42, WALNUT, 0.4); at(-8, -18.3, 0, () => { base(0, 0, 0.9, 0.8, 0.6); soft("metal", "#4a525c", 0.9, 1.15, 0.8, 0, 0, 0, 0.03); add("metal", new THREE.TorusGeometry(0.13, 0.02, 8, 24), BRASS, 0.05, 0.65, 0.42); for (let i = 0; i < 3; i++) box("metal", BRASS, 0.3, 0.018, 0.018, 0.05, 0.64, 0.42, 0, 0, i * 1.05); }); F.plant(-15.9, -10.2, 1.1);
  desks(10.2, -11.9, 1, "#2f62e8"); desks(17.4, -11.9, 1, "#2f62e8"); F.shelf(14.1, -18.6, 0, 2.7, 2.1, OAK); F.plant(9, -18, 1.4, 1); F.plant(19.1, -18, 1.3);
  F.sofa(20.8, -12.4, R, 2, "#4f8fe0"); F.table(22.1, -12.4, 0.42, OAK, 0.4); F.arm(22.3, -10.8, Math.PI, "#d5dcea"); F.shelf(22.2, -18.6, 0, 2.6, 1.7, OAK); F.plant(27.2, -18, 1.4, 1); F.plant(27.2, -10.3, 1.1);
  desks(-26.6, -0.1, 2, "#2f62e8"); F.sofa(-18, -0.4, -R, 2.2, "#3b6fe6"); F.table(-19.3, -0.4, 0.42, OAK, 0.4); F.floorLamp(-17.7, 1.4); F.plant(-27.3, -6.5, 1.4, 1); F.plant(-17.7, -6.4, 1.2);
  at(-24.4, -6.95, 0, () => { box("plain", "#ffffff", 3.4, 1.5, 0.05, 0, 0.8, 0); for (let i = 0; i < 12; i++) box("plain", ["#e8799b", "#ffd27a", "#8fc7e8", "#f6f3ee", "#a63058", "#9cc7a2"][i % 6], 0.42, 0.55, 0.012, -1.35 + (i % 6) * 0.54, 0.95 + Math.floor(i / 6) * 0.66, 0.035); });
  desks(-14.1, 0.2, 3, "#2448c0"); for (let i = 0; i < 3; i++) at(-14.2 + i * 0.75, -6.6, 0, () => { base(0, 0, 0.7, 0.8, 0.6); soft("gloss", "#14171e", 0.7, 2.1, 0.8, 0, 0, 0, 0.02); box("glass", "#9fc4ff", 0.6, 1.9, 0.02, 0, 0.1, 0.42); for (let j = 0; j < 9; j++) { box("metal", "#565d69", 0.56, 0.13, 0.02, 0, 0.18 + j * 0.2, 0.4); for (let k = 0; k < 4; k++) box("glow", (j + k) % 3 ? "#38e0a0" : "#4f8dff", 0.018, 0.018, 0.01, -0.2 + k * 0.05, 0.23 + j * 0.2, 0.415); } }); F.plant(-5.4, -6.5, 1.3, 1);

  // Majlislar zali
  F.rug(1.6, -1.9, 10.6, 5.2, "#1d2850", "#5d8dff"); at(1.6, -1.9, 0, () => { base(0, 0, 7.7, 1.5, 0.6); soft("wood", WALNUT, 8, 0.055, 1.6, 0, 0.69, 0, 0.026); for (const m of [-2.6, 0, 2.6]) soft("gloss", BLACK, 0.5, 0.68, 0.9, m, 0.01, 0, 0.05); box("metal", BLACK, 5.2, 0.004, 0.2, 0, 0.745, 0); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const X = -3 + i * 1.2; box("plain", "#ffffff", 0.21, 0.006, 0.29, X, 0.746, s * 0.5, s * 0.08); cyl("glass", "#e8f6ff", 0.035, 0.03, 0.12, X + 0.26, 0.746, s * 0.42, 14); } soft("gloss", BLACK, 0.3, 0.05, 0.3, 0, 0.75, 0, 0.02); });
  for (const s of [...SEATS, ...HALL]) F.chair(s[0], s[1], s[1] > -2 ? Math.PI : 0, "#dfe4ee"); F.chair(MEET.svo.pos[0], -1.9, R, "#232f52"); F.chair(MEET.main.pos[0], -1.9, -R, "#232f52"); for (const x of [-0.8, 1.6, 4]) F.pendant(x, -1.9, 2.1, BLACK, 0.26);
  F.plant(-4, -6.4, 1.5, 1); F.plant(7.8, -6.4, 1.3); F.plant(-4, 2.4, 1.2); at(8.1, -2, -R, () => { base(0, 0, 3, 0.45, 0.5); soft("wood", WALNUT, 3, 0.75, 0.45, 0, 0.05, 0, 0.02); for (let i = 0; i < 4; i++) cyl("glass", "#e8f6ff", 0.035, 0.03, 0.13, -0.4 + i * 0.12, 0.8, 0); F.mug(0.5, 0.8, 0); F.mug(0.7, 0.8, 0.05); });

  box("gloss", "#0a1024", 0.04, 1.72, 5.6, 8.43, 0.85, -2); box("glow", "#2a6bff", 0.02, 0.02, 5.6, 8.41, 2.56, -2); box("glow", "#2a6bff", 0.02, 0.02, 5.6, 8.41, 0.86, -2);
  // Kirishdagi logotip devori va qabul stoli
  at(2.4, 14.7, 0, () => { base(0, 0, 3.8, 0.24, 0.6); soft("gloss", "#0a1024", 3.8, 2.6, 0.22, 0, 0, 0, 0.03); for (const s of [-1, 1]) { box("glow", "#2a6bff", 0.03, 2.6, 0.03, s * 1.9, 0, 0.1); box("glow", "#2a6bff", 0.03, 2.6, 0.03, s * 1.9, 0, -0.1); } pool(0, 0.9, 2, 0.22); });

  // Loyihalar va tahlil
  F.rug(14.8, -1.2, 5.6, 4.2, "#aab6d2", "#4f7df0"); at(14.8, -1.3, 0, () => { base(0, 0, 2.6, 1.2, 0.55); soft("wood", OAK, 2.7, 0.05, 1.25, 0, 0.7, 0, 0.02); for (const i of [-1, 1]) for (const j of [-1, 1]) cyl("metal", BLACK, 0.025, 0.02, 0.7, i * 1.15, 0, j * 0.45, 10); box("plain", "#f6d667", 0.3, 0.01, 0.3, -0.5, 0.75, 0.1, 0.3); box("plain", "#8fc7e8", 0.3, 0.01, 0.3, 0.2, 0.75, -0.1, -0.2); });
  for (const i of [-1, 0, 1]) { F.seat(14.8 + i * 0.85, -2.3, 0, "#3b5fc0"); F.seat(14.8 + i * 0.85, -0.3, Math.PI, "#3b5fc0"); } F.plant(11.2, -6.4, 1.3, 1); F.plant(18.5, 2.4, 1.1); F.pendant(14.2, -1.3); F.pendant(15.4, -1.3);
  desks(21.6, -1.6, 3, "#2a49b0"); F.plant(27.2, -6.4, 1.4, 1); F.plant(20, 2.4, 1.1); F.sofa(26.9, 1.2, -R, 2, "#3d62d0");

  // Kofe-breyk: bar, vitrina, stolchalar
  at(-26.9, 11.6, R, () => {
    box("wood", "#131b38", 9, 2.6, 0.1, 0, 0, -0.78); block(0, -0.6, 9, 0.5); for (let i = 0; i < 45; i++) box("wood", "#1c284f", 0.07, 2.6, 0.04, -4.4 + i * 0.2, 0, -0.71);
    soft("marble", "#ffffff", 7.6, 0.04, 0.6, 0, 0.88, -0.42, 0.01); box("wood", "#101730", 7.5, 0.88, 0.55, 0, 0, -0.44);
    for (const y of [1.45, 1.85]) { box("wood", OAK, 4, 0.035, 0.24, -1.6, y, -0.58); box("glow", "#ffdca0", 3.9, 0.012, 0.012, -1.6, y - 0.014, -0.48); for (let i = 0; i < 22; i++) cyl(i % 3 ? "glass" : "gloss", ["#e8f6ff", "#6b3d22", "#f4f1ea", "#1a2a5c"][i % 4], 0.04, 0.045, 0.12 + (i % 5) * 0.035, -3.45 + i * 0.175, y + 0.035, -0.58, 14); }
    // espresso mashinasi
    soft("metal", STEEL, 0.95, 0.42, 0.48, 1.9, 0.98, -0.42, 0.03); soft("gloss", "#b3261e", 0.97, 0.1, 0.5, 1.9, 1.36, -0.42, 0.02); for (let i = 0; i < 2; i++) { cyl("metal", BLACK, 0.035, 0.035, 0.05, 1.68 + i * 0.44, 1.12, -0.14); box("wood", WALNUT, 0.025, 0.025, 0.16, 1.68 + i * 0.44, 1.12, -0.05); } for (let i = 0; i < 8; i++) cyl("gloss", "#f6f3ec", 0.035, 0.028, 0.055, 1.6 + (i % 4) * 0.19, 1.47 + Math.floor(i / 4) * 0.055, -0.42); cyl("gloss", BLACK, 0.09, 0.07, 0.3, 2.75, 0.92, -0.4); cyl("glass", "#7a4a2a", 0.05, 0.1, 0.2, 2.75, 1.22, -0.4);
    // peshtaxta
    base(0, 0.85, 7, 0.75, 0.65); soft("marble", "#ffffff", 7.1, 0.05, 0.8, 0, 1.03, 0.85, 0.015); box("wood", "#2b3863", 6.9, 1.03, 0.62, 0, 0, 0.82); for (let i = 0; i < 46; i++) box("wood", "#35457a", 0.05, 0.98, 0.03, -3.4 + i * 0.151, 0.03, 1.14); box("glow", "#ffdca0", 6.8, 0.015, 0.015, 0, 1, 1.18);
    box("glass", "#e8f6ff", 1.7, 0.42, 0.55, -2.3, 1.08, 0.82); for (let i = 0; i < 12; i++) { const X = -3 + (i % 6) * 0.27, Y = 1.09 + Math.floor(i / 6) * 0.19; if (i % 2) add("plain", new THREE.TorusGeometry(0.055, 0.03, 8, 16), "#c98646", X, Y + 0.035, 0.82, R); else { cyl("plain", ["#e9b872", "#7b4326", "#f2dcc0"][i % 3], 0.07, 0.055, 0.08, X, Y, 0.82, 16); ball("plain", "#c8374a", 0.018, X, Y + 0.09, 0.82); } } box("glass", "#ffffff", 1.6, 0.012, 0.5, -2.3, 1.27, 0.82);
    for (const x of [0.4, 0.75, 2.6]) F.mug(x, 1.08, 0.9); soft("gloss", BLACK, 0.3, 0.22, 0.02, 1.5, 1.1, 0.75, 0.01, 0, -0.3);
    for (const x of [-2.7, -0.9, 0.9, 2.7]) F.pendant(x, 0.85, 2.1, BRASS, 0.17); for (const x of [-0.8, 0.2, 2.6, 3.3]) F.stool(x, 1.65, "#27408a");
  });
  for (const [x, z] of [[-20.5, 8.9], [-17.3, 12.2], [-20.6, 16.4], [-17.2, 8.4], [-23.4, 17.2]]) { F.table(x, z, 0.42, OAK); F.seat(x, z - 0.78, 0, "#2f62e8"); F.seat(x, z + 0.78, Math.PI, "#1f2c55"); F.mug(x + 0.15, 0.74, z - 0.12); cyl("gloss", "#ffffff", 0.09, 0.07, 0.015, x - 0.15, 0.74, z + 0.1); ball("plain", "#c98646", 0.04, x - 0.15, 0.775, z + 0.1); F.pendant(x, z, 2.1, "#1a2a5c", 0.2); }
  F.rug(-20.9, 12.6, 4.4, 3.4, "#1b2750", "#5d8dff"); at(-20.9, 12.6, 0, () => { base(0, 0, 2.6, 0.95, 0.55); soft("wood", WALNUT, 2.7, 0.05, 1, 0, 0.7, 0, 0.02); for (const i of [-1, 1]) box("metal", BLACK, 0.05, 0.7, 0.8, i * 1.1, 0, 0); for (const i of [-1, 0, 1]) { F.seat(i * 0.82, -0.88, 0, "#1f2c55"); F.seat(i * 0.82, 0.88, Math.PI, "#2f62e8"); F.mug(i * 0.8 + 0.1, 0.75, -0.25); } for (let i = 0; i < 5; i++) ball("plain", ["#f0c94a", "#ffffff"][i % 2], 0.04, Math.cos(i * 1.3) * 0.08, 0.98, Math.sin(i * 1.3) * 0.08); cyl("gloss", "#f4f1ea", 0.05, 0.07, 0.2, 0, 0.75, 0); F.pendant(-0.6, 0, 2.05, "#1a2a5c", 0.24); F.pendant(0.6, 0, 2.05, "#1a2a5c", 0.24); });
  F.sofa(-15.5, 16.6, -R, 2.4, "#1f2c55"); F.plant(-15.6, 14.6, 1.4, 1); F.plant(-27.2, 17.9, 1.6, 1); F.plant(-22.6, 18.2, 1.2); F.plant(-27.2, 6.3, 1.4);

  // Oshxona va ovqatlanish
  at(-14.3, 12.6, R, () => {
    base(0, 0, 9, 0.62, 0.6); box("gloss", "#f2f0ea", 6.4, 0.86, 0.6, 0.9, 0.05, 0); soft("marble", "#ffffff", 6.5, 0.04, 0.64, 0.9, 0.91, 0, 0.01); box("marble", "#ffffff", 6.4, 0.6, 0.02, 0.9, 0.95, -0.3); for (let i = 0; i < 9; i++) { box("plain", "#c9c4b9", 0.008, 0.84, 0.01, -2.3 + i * 0.8, 0.06, 0.302); box("metal", BRASS, 0.22, 0.014, 0.02, -1.9 + i * 0.8 - 0.0, 0.82, 0.31); }
    box("wood", OAK, 6.4, 0.62, 0.36, 0.9, 1.6, -0.12); for (let i = 1; i < 8; i++) box("plain", "#a07c58", 0.008, 0.62, 0.005, -2.3 + i * 0.8, 1.6, 0.062); box("glow", "#cfe2ff", 6.2, 0.012, 0.03, 0.9, 1.585, -0.1);
    soft("metal", "#b9bec7", 1.1, 2.1, 0.72, -3.2, 0, 0.03, 0.02); box("metal", "#7b818b", 0.01, 2, 0.01, -3.2, 0.05, 0.395); for (const m of [-1, 1]) box("metal", STEEL, 0.02, 0.7, 0.03, -3.2 + m * 0.06, 0.9, 0.42);
    soft("gloss", BLACK, 0.75, 0.01, 0.5, 0.2, 0.95, 0.02, 0.004); for (let i = 0; i < 4; i++) add("metal", new THREE.TorusGeometry(0.08, 0.004, 5, 24), "#8a8f98", 0.02 + (i % 2) * 0.36, 0.963, -0.1 + Math.floor(i / 2) * 0.24, R); cyl("metal", STEEL, 0.12, 0.11, 0.14, 0.02, 0.965, -0.1, 24); box("gloss", BLACK, 0.6, 0.5, 0.01, 0.2, 0.25, 0.305);
    box("metal", "#7f858f", 0.7, 0.01, 0.42, 2.4, 0.945, 0.02); tube("metal", BRASS, [[2.4, 0.95, -0.2], [2.4, 1.3, -0.2], [2.4, 1.32, -0.02], [2.4, 1.2, 0.02]], 0.013); for (let i = 0; i < 5; i++) ball("plain", ["#d8442f", "#e6a12c", "#7fae3f"][i % 3], 0.045, 3.5 + (i % 3) * 0.08, 1, -0.05 + (i > 2 ? 0.08 : 0));
  });
  at(-11, 12.4, R, () => { base(0, 0, 4.8, 1.05, 0.65); soft("marble", "#ffffff", 5, 0.06, 1.15, 0, 0.88, 0, 0.015); box("wood", "#17224a", 4.7, 0.88, 0.8, 0, 0, -0.1); cyl("wood", OAK, 0.2, 0.13, 0.09, -0.9, 0.94, 0, 28); for (let i = 0; i < 9; i++) ball("plain", ["#d8442f", "#e6a12c", "#7fae3f", "#f0c94a"][i % 4], 0.05, -0.9 + Math.cos(i * 2.2) * 0.1, 1.04 + (i > 5 ? 0.06 : 0), Math.sin(i * 2.2) * 0.1); soft("wood", WALNUT, 0.5, 0.03, 0.3, 0.6, 0.94, 0.1, 0.01); soft("plain", "#d9a05a", 0.26, 0.09, 0.12, 0.6, 0.97, 0.1, 0.04); cyl("glass", "#e8f6ff", 0.06, 0.06, 0.26, 1.5, 0.94, 0); for (const x of [-1.5, -0.5, 0.5, 1.5]) F.stool(x, 0.95, "#c9d2e6"); for (const x of [-1.4, 0, 1.4]) F.pendant(x, 0, 2.05, "#f3efe6", 0.22); });
  for (const x of [-6, -1.5]) at(x, 12, R, () => {
    base(0, 0, 5.2, 1, 0.6); soft("wood", OAK, 5.3, 0.055, 1.05, 0, 0.69, 0, 0.02); for (const m of [-1, 1]) { box("metal", BLACK, 0.05, 0.69, 0.8, m * 2.2, 0, 0); } for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const X = -2.1 + i * 0.8 + 0.1; F.seat(X, s * 0.95, s > 0 ? Math.PI : 0, ["#2f8df0", "#1f3f9c", "#dfe4ee"][(i + (s > 0)) % 3]); if ((i + s) % 3) { cyl("gloss", "#ffffff", 0.13, 0.09, 0.02, X, 0.745, s * 0.32, 28); ball("plain", ["#7fae3f", "#d8442f", "#e6a12c"][i % 3], 0.045, X, 0.775, s * 0.32); ball("plain", "#e9d9b0", 0.04, X + 0.05, 0.77, s * 0.34); cyl("glass", "#dff1ff", 0.035, 0.03, 0.12, X + 0.2, 0.745, s * 0.24, 14); } }
    for (const X of [-1.2, 1.2]) { cyl("gloss", "#f4f1ea", 0.05, 0.07, 0.2, X, 0.745, 0, 18); for (let i = 0; i < 5; i++) ball("plain", ["#f0c94a", "#ffffff", "#e8799b"][i % 3], 0.035, X + Math.cos(i * 1.3) * 0.07, 1.02 + (i % 2) * 0.04, Math.sin(i * 1.3) * 0.07); } for (const X of [-1.7, 0, 1.7]) F.pendant(X, 0, 2.05, ["#2f62e8", "#1a2a5c", BLACK][Math.round(X + 2) % 3], 0.27);
  }); F.plant(-13.9, 18.2, 1.3); F.plant(0.9, 6.4, 1.3); F.plant(-8.2, 17.8, 1.4, 1);

  // Lounge
  F.rug(7.15, 9.6, 6, 5, "#c5cde0", "#4f7df0"); F.sofa(7.15, 8, 0, 3.4, "#2a3a6c"); F.sofa(4.3, 10.1, R, 2.4, "#2a3a6c"); F.arm(10, 9.4, -R, "#2f62e8"); F.arm(10, 10.9, -R - 0.2, "#2f62e8"); F.table(7.2, 10, 0.62, WALNUT, 0.38); F.table(8.1, 10.7, 0.38, OAK, 0.3); F.floorLamp(3.9, 7.9); F.mug(7.4, 0.38, 9.9); box("plain", "#27406e", 0.22, 0.03, 0.3, 7, 0.38, 10.2, 0.4);
  F.shelf(12.5, 11.4, -R, 4.4, 2.4, WALNUT); F.plant(12.2, 8.7, 1.4, 1); for (const [x, z, c] of [[10, 14.7, "#2f8df0"], [5.6, 15.7, "#4f8fe0"], [7.1, 14.9, "#3b6fe6"], [8.6, 15.8, "#1f3f9c"]]) F.beanbag(x, z, c); F.plant(11.9, 17.8, 1.7, 1); F.plant(3.6, 17.9, 1.2);

  // PlayStation xonasi
  const pad = (x, y, z, c) => { soft("gloss", c, 0.1, 0.03, 0.06, x, y, z, 0.014); for (const m of [-1, 1]) soft("gloss", c, 0.028, 0.03, 0.07, x + m * 0.045, y - 0.005, z + 0.03, 0.013, m * 0.3); };
  for (const [z, w] of [[8.2, 2.6], [13, 2.6]]) {
    F.rug(24.9, z, 4.6, 3.2, "#23283b", "#4b5bd6", 0); F.sofa(23.55, z, R, w, "#2448c0");
    at(27.35, z, -R, () => { base(0, 0, 2.6, 0.45, 0.6); soft("wood", "#2a2f42", 2.6, 0.4, 0.42, 0, 0.06, 0, 0.02); soft("gloss", "#f7f8fb", 0.1, 0.39, 0.26, 0.95, 0.47, 0, 0.03); box("gloss", BLACK, 0.045, 0.37, 0.27, 0.95, 0.48, 0.005); box("glow", "#4f8dff", 0.055, 0.35, 0.004, 0.95, 0.49, 0.142); soft("gloss", BLACK, 2.1, 0.02, 0.3, 0, 0.462, -0.02, 0.01); soft("gloss", "#0c0e13", 2.3, 1.32, 0.05, 0, 0.72, -0.16, 0.015); pad(-0.6, 0.48, 0.05, "#f7f8fb"); pad(-0.85, 0.48, 0.08, "#b3261e"); });
    F.table(25.6, z, 0.36, "#2a2f42", 0.36); cyl("gloss", "#b3261e", 0.033, 0.033, 0.12, 25.5, 0.36, z + 0.1); cyl("gloss", "#f0c94a", 0.12, 0.08, 0.07, 25.7, 0.36, z - 0.1); box("glow", "#6f7cff", 0.03, 0.03, 3.4, 27.8, 2.35, z); pool(26, z, 1.8, 0.16);
  }
  F.beanbag(25, 10.6, "#2f8df0"); F.beanbag(24, 10.7, "#c9d2e6");
  at(17.2, 15.9, 0, () => { base(0, 0, 2.74, 1.52, 0.6); box("gloss", "#1f6f8f", 2.74, 0.03, 1.52, 0, 0.74, 0); for (const z of [-0.75, 0, 0.75]) box("plain", "#ffffff", 2.74, 0.003, 0.02, 0, 0.771, z); for (const x of [-1.36, 1.36]) box("plain", "#ffffff", 0.02, 0.003, 1.52, x, 0.771, 0); box("plain", "#ffffff", 0.015, 0.15, 1.7, 0, 0.77, 0); for (const i of [-1, 1]) for (const j of [-1, 1]) box("metal", BLACK, 0.05, 0.74, 0.05, i * 1.1, 0, j * 0.6); for (const m of [-1, 1]) { cyl("gloss", m > 0 ? "#b3261e" : BLACK, 0.08, 0.08, 0.012, m * 0.95, 0.775, m * 0.3, 24); box("wood", OAK, 0.1, 0.02, 0.03, m * 1.07, 0.772, m * 0.3); } ball("gloss", "#ffffff", 0.02, 0.4, 0.795, 0.2); });
  at(17.6, 11.4, 0, () => { base(0, 0, 1.45, 0.78, 0.6); box("wood", WALNUT, 1.45, 0.24, 0.78, 0, 0.66, 0); box("plain", "#3f8f4c", 1.28, 0.01, 0.6, 0, 0.895, 0); for (const i of [-1, 1]) for (const j of [-1, 1]) box("wood", BLACK, 0.09, 0.66, 0.09, i * 0.6, 0, j * 0.3); for (let i = 0; i < 6; i++) { const X = -0.5 + i * 0.2; add("metal", new THREE.CylinderGeometry(0.009, 0.009, 1.25, 8), STEEL, X, 0.97, 0, R); for (const z of [-0.16, 0, 0.16]) box("gloss", i % 2 ? "#d8442f" : "#2d5bd0", 0.025, 0.1, 0.035, X, 0.905, z); } });
  for (let i = 0; i < 3; i++) at(13.35, 10 + i * 1.05, R, () => { base(0, 0, 0.72, 0.8, 0.65); const c = ["#d8442f", "#2d5bd0", "#17a9e8"][i]; box("gloss", c, 0.72, 0.95, 0.7, 0, 0, 0); box("gloss", c, 0.72, 0.85, 0.42, 0, 0.95, -0.14); box("glow", "#7fe3ff", 0.55, 0.42, 0.01, 0, 1.12, 0.09, 0, -0.2); box("glow", "#ffe07a", 0.62, 0.14, 0.01, 0, 1.62, 0.075); soft("gloss", BLACK, 0.7, 0.05, 0.28, 0, 0.94, 0.24, 0.01); ball("gloss", "#ff4f3a", 0.03, -0.15, 1.08, 0.26); });
  box("glow", "#2a6bff", 0.03, 0.03, 9.6, 12.83, 2.45, 13.8); box("glow", "#46d5ff", 0.03, 0.03, 9.6, 12.83, 2.3, 13.8); F.plant(27.2, 17.9, 1.5, 1); F.plant(21.3, 18.2, 1.2); F.plant(27.2, 6.2, 1.1); F.beanbag(21.4, 14.6, "#2f8df0");

  // Yo'laklar: o'simlik va kutish o'rindiqlari
  for (const x of [-24.6, -13.4, -0.6, 7.4, 17.6, 27.3]) F.plant(x, -9.15, 0.8); for (const x of [-16, 9.5]) for (const z of [-6.6, 2.7]) pool(x, z, 1.4, 0.2);
  const res = b.finish();

  // Logotip: kirish, yo'lak, rahbar orqasi va majlislar zali devorida
  const brand = new THREE.TextureLoader().load("/ofis3d/brand/logo.webp", () => ready?.()); brand.colorSpace = THREE.SRGBColorSpace; brand.anisotropy = 8;
  const logoMat = new THREE.MeshBasicMaterial({ map: brand, transparent: true, toneMapped: false, depthWrite: false });
  for (const [x, y, z, ry, w] of LOGOS) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 752 / 1036), logoMat); q.position.set(x, y, z); q.rotation.y = ry; scene.add(q); }

  // Shift: faqat kamera ichkarida bo'lganda ko'rinadi
  const ceiling = new THREE.Group(); const lid = new THREE.Mesh(new THREE.PlaneGeometry(56, 38), new THREE.MeshStandardMaterial({ color: "#e9e7e2", roughness: 0.95, emissive: "#8f8c86" })); lid.rotation.x = R; lid.position.y = 3.05; ceiling.add(lid);
  const strip = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4, 0.03, 0.14), new THREE.MeshBasicMaterial({ color: "#fffaf0", toneMapped: false }), 11 * 12), m4 = new THREE.Matrix4(); let n = 0; for (let i = 0; i < 11; i++) for (let j = 0; j < 12; j++) strip.setMatrixAt(n++, m4.makeTranslation(-25 + i * 5, 3.03, -17.4 + j * 3.15)); ceiling.add(strip);
  const beam = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.46, 1), lid.material, heads.length); heads.forEach(([x, z, w, d], i) => beam.setMatrixAt(i, m4.makeScale(w, 1, d).setPosition(x, 2.83, z))); ceiling.add(beam); scene.add(ceiling);
  return { ...res, ceiling, doors };
}
