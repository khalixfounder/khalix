// 3D ofis: xonalar, avatarlar va holatlar. Holat faqat serverdagi bazadan keladi (TZ 8.2).
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ZONES, AGENTS, HUMAN, SEATS, FREE } from "./data.js";
import { buildOffice, BREAKS, VISIT, MEET } from "./plan.js";
import { canvasTex } from "./build3d.js";
import { pathGrid } from "./path.js";
import { loadPeople } from "./people.js";
import { STATUS } from "./status";

const SIT = { desk: 0.53, meet: 0.53, play: 0.52, eat: 0.53, sip: 0.53, relax: 0.52 };

export function createOffice(host, { text, onPick, onSlow, onLoad, onRoom, onWalk, onFrame, maket }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
  const gone = new AbortController(), on = { signal: gone.signal };
  host.prepend(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.3, 420);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = 1.53;
  controls.minDistance = 1.4;
  controls.maxDistance = 130;
  controls.zoomSpeed = 0.8;

  scene.fog = new THREE.Fog("#cfe0ee", 95, 300);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  const hemi = new THREE.HemisphereLight("#ffffff", "#b9a58e", 0.75);
  const sun = new THREE.DirectionalLight("#fff0d8", 2.6);
  sun.position.set(-26, 42, 24); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 30, bottom: -30, near: 5, far: 110 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(hemi, sun);

  const F = 0.016, built = buildOffice(scene, () => { dirty = true; }, maket), grid = pathGrid(built.solids);
  // ---- Haqiqiy vazifalar ko'rsatiladigan ekranlar
  const screen = (w, h, x, y, z, ry = 0) => {
    const cv = document.createElement("canvas"); cv.width = 640; cv.height = Math.round(640 * h / w);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    m.position.set(x, y, z); m.rotation.y = ry; scene.add(m);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.05), new THREE.MeshStandardMaterial({ color: "#0c0e13", roughness: 0.3 })); back.position.set(x - Math.sin(ry) * 0.03, y, z - Math.cos(ry) * 0.03); back.rotation.y = ry; scene.add(back);
    return { cv, tex, g: cv.getContext("2d") };
  };
  const chart = screen(4.6, 1.72, 23.65, 1.55, -7.05), board = screen(4.6, 1.72, 14.9, 1.55, -7.05), hall = screen(3.6, 1.5, -4.66, 1.55, -1.9, Math.PI / 2);
  // PlayStation ekranlari: futbol o'yini
  const tvs = [8.2, 13].map(z => screen(2.2, 1.24, 27.44, 1.38, z, -Math.PI / 2));
  function playTv(t) {
    tvs.forEach((s, n) => {
      const g = s.g, w = 640, h = s.cv.height, k = t * 0.9 + n * 7; for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#2f8f45" : "#36a04e"; g.fillRect(i * 64, 0, 64, h); }
      g.strokeStyle = "#ffffffcc"; g.lineWidth = 3; g.strokeRect(24, 40, w - 48, h - 64); g.beginPath(); g.moveTo(320, 40); g.lineTo(320, h - 24); g.stroke(); g.beginPath(); g.arc(320, h / 2 + 8, 48, 0, 7); g.stroke(); g.strokeRect(24, h / 2 - 62, 80, 140); g.strokeRect(w - 104, h / 2 - 62, 80, 140);
      const bx = 320 + Math.sin(k * 0.8) * 230, by = h / 2 + 8 + Math.sin(k * 1.7) * 100;
      for (let i = 0; i < 14; i++) { const a = i * 2.4, r = i % 7, X = (i < 7 ? 110 + r * 62 : 530 - r * 62) + Math.sin(k + a) * 46 + (bx - 320) * 0.25, Y = 70 + ((i * 97) % (h - 130)) + Math.cos(k * 1.2 + a) * 26; g.fillStyle = "#0004"; g.beginPath(); g.ellipse(X + 5, Y + 10, 10, 5, 0, 0, 7); g.fill(); g.fillStyle = i < 7 ? "#e4322b" : "#f5f7ff"; g.beginPath(); g.arc(X, Y, 9, 0, 7); g.fill(); g.fillStyle = "#4a2f1f"; g.beginPath(); g.arc(X, Y - 3, 4, 0, 7); g.fill(); }
      g.fillStyle = "#fff"; g.beginPath(); g.arc(bx, by, 6, 0, 7); g.fill(); g.fillStyle = "#0b1230e0"; g.fillRect(24, 8, 190, 30); g.fillStyle = "#fff"; g.font = "600 19px Onest, sans-serif"; g.textAlign = "left"; g.fillText(`KHA 2 : 1 SOL   ${String(Math.floor(k / 2) % 90).padStart(2, "0")}'`, 34, 30); s.tex.needsUpdate = true;
    });
  }
  playTv(3);
  // Bino ustidagi yozuv va zaldagi ekran
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(15, 1.7), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, map: canvasTex(1536, 174, (g, w, h) => { g.fillStyle = "#ffffff"; g.font = "700 118px Onest, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#0b1f66"; g.shadowBlur = 14; g.fillText("Khalix Solutions Office", w / 2, h / 2 + 6); }, false) })); sign.position.set(1, 4.6, -18.95); scene.add(sign);

  function setTasks(tasks) {
    const cols = [[text.plan, ["new", "planned"], "#7c93b5"], [text.doing, ["in_progress", "review"], "#2fbf8f"], [text.waits, ["waiting", "approval_required", "needs_human"], "#ff4f3a"], [text.done, ["completed"], "#3f6df0"], [text.failed, ["failed", "cancelled"], "#2b3244"]];
    const n = cols.map(c => tasks.filter(t => c[1].includes(t.status)).length), max = Math.max(4, ...n);
    for (const s of [chart, board, hall]) { s.g.fillStyle = s === board ? "#fffdf8" : "#141a2c"; s.g.fillRect(0, 0, 640, s.cv.height); s.g.textAlign = "center"; }
    const H = chart.cv.height;
    cols.forEach((c, i) => {
      const x = 64 + i * 128, g = chart.g, h = n[i] / max * (H - 100);
      g.fillStyle = c[2] === "#2b3244" ? "#9aa5ba" : c[2]; g.fillRect(x - 36, H - 44 - h, 72, Math.max(h, 3));
      g.fillStyle = "#ffffff"; g.font = "600 30px Onest, sans-serif"; g.fillText(n[i], x, H - 54 - h);
      g.font = "500 21px Onest, sans-serif"; g.fillText(c[0], x, H - 14);
      const b = board.g; b.fillStyle = "#2b3244"; b.font = "600 21px Onest, sans-serif"; b.fillText(c[0], x, 32);
      b.fillStyle = "#e9e5dc"; b.fillRect(x - 56, 44, 112, H - 58);
      b.fillStyle = c[2]; for (let k = 0; k < Math.min(n[i], 8); k++) b.fillRect(x - 48 + (k % 2) * 50, 54 + Math.floor(k / 2) * 38, 46, 30);
    });
    const q = hall.g, hh = hall.cv.height, open = tasks.filter(t => !["completed", "failed", "cancelled"].includes(t.status)); q.textAlign = "left"; q.fillStyle = "#ffffff"; q.font = "700 34px Onest, sans-serif"; q.fillText("Khalix Solutions", 34, 56); q.fillStyle = "#9fb0d8"; q.font = "500 22px Onest, sans-serif"; q.fillText(`${text.open}: ${open.length}. ${text.done}: ${n[3]}`, 34, 92);
    open.slice(-4).forEach((t, i) => { q.fillStyle = "#26304f"; q.fillRect(34, 112 + i * 36, 572, 30); q.fillStyle = "#e9eeff"; q.font = "500 18px Onest, sans-serif"; q.fillText(String(t.title).slice(0, 58), 44, 133 + i * 36); }); void hh;
    chart.tex.needsUpdate = board.tex.needsUpdate = hall.tex.needsUpdate = true;
  }

  // ---- Odamlar: skeletli modellar, holatga qarab harakat qiladi
  const people = {}, hits = [], S = 1, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const flat = (geo, c, x, y, z, p) => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); m.position.set(x, y, z); m.castShadow = true; p.add(m); return m; };
  const mm0 = new THREE.MeshBasicMaterial({ visible: false });
  let kit = null;

  // Joy: odam, uning halqasi, belgisi va noutbuki. Model yuklangach body ga qo'yiladi.
  function place3d(a, model) {
    const g = new THREE.Group(), home = { mode: a.stand ? "stand" : "desk", pos: a.pos, ry: a.stand ? -0.3 : 0 };
    g.position.set(a.pos[0], F, a.pos[1]); g.rotation.y = home.ry; scene.add(g);
    const body = new THREE.Group(); g.add(body);
    const hitBox = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.75, 10), mm0); hitBox.position.y = 0.87; hitBox.userData.agent = a.id; g.add(hitBox); hits.push(hitBox);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.58, 48), new THREE.MeshBasicMaterial({ color: STATUS.idle.color, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.045; g.add(ring);
    const mm = new THREE.MeshBasicMaterial({ color: "#ffffff" }), mark = new THREE.Group(); mark.scale.setScalar(0.69); g.add(mark);
    const dots = [-1, 0, 1].map(i => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), mm); d.position.x = i * 0.22; mark.add(d); return d; });
    const bang = new THREE.Group(); bang.add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.06, 0.36, 14), mm)); const bd = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), mm); bd.position.y = -0.3; bang.add(bd); mark.add(bang);
    let glow = null;
    if (!a.stand && !a.monitor && a.zone !== "board") { // noutbuk stolda qoladi
      const lap = new THREE.Group(); lap.position.set(a.pos[0], 0.76, a.pos[1] + 0.68); scene.add(lap);
      flat(new THREE.BoxGeometry(0.36, 0.016, 0.25), "#c4cad6", 0, 0.01, 0, lap);
      const lid = flat(new THREE.BoxGeometry(0.36, 0.24, 0.012), "#c4cad6", 0, 0.125, 0.155, lap); lid.rotation.x = 0.28;
      glow = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.21), new THREE.MeshBasicMaterial({ color: "#39415a", side: THREE.DoubleSide })); glow.position.set(0, 0.125, 0.146); glow.rotation.x = 0.28; lap.add(glow);
    }
    const p = { id: a.id, a, g, body, ring, mark, dots, bang, mm, glow, home, at: home, mode: home.mode, ry: home.ry, path: [], since: Math.random() * 14, called: false, top: 1.45, status: "idle", phase: Math.random() * 6, model, q: {}, hitBox };
    people[a.id] = p; dress(p); return p;
  }
  function dress(p) {
    if (!kit || p.fig) return;
    const f = kit.make(p.model); p.fig = f; p.body.add(f.group);
    p.rest = {}; for (const s of "LR") for (const [b, c] of [["arm", "fore"], ["fore", "hand"], ["thigh", "shin"], ["shin", "foot"]]) p.rest[b + "." + s] = V(...f.joints[c + "." + s]).sub(V(...f.joints[b + "." + s])).normalize();
    p.hip = f.joints["thigh.L"][1];
    if (p.a.stand) { const t = flat(new THREE.BoxGeometry(0.2, 0.012, 0.28), "#1b2236", 0.02, -0.1, 0.1, f.bones["hand.L"]); t.rotation.set(-0.5, 0, 0); p.tab = t; }
    const R = f.bones["hand.R"], cup = new THREE.Group(); flat(new THREE.CylinderGeometry(0.04, 0.032, 0.1, 18), "#f6f3ec", 0, 0, 0, cup); flat(new THREE.CylinderGeometry(0.0405, 0.037, 0.045, 18), "#2f5a48", 0, 0, 0, cup); cup.position.set(-0.02, -0.09, 0.05); R.add(cup); p.cup = cup;
    const pad = flat(new THREE.BoxGeometry(0.15, 0.03, 0.085), "#f7f8fb", 0.07, -0.09, 0.05, R); p.pad = pad;
    grey(p, p.status === "disabled"); snap(p);
  }
  function drop(id) { const p = people[id]; if (!p) return; scene.remove(p.g); if (follow === id) follow = null; speak(id, null); hits.splice(hits.indexOf(p.hitBox), 1); labels[id]?.remove(); delete people[id]; delete labels[id]; }

  // Suyakni dunyo yo'nalishiga qaratish (tana o'qlarida); u - ota suyakning burilishi
  const qa = new THREE.Quaternion(), ONE = new THREE.Quaternion(), dv = V(0, 0, 0);
  const aim = (p, name, d, up, f) => {
    dv.set(...d).normalize(); const w = new THREE.Quaternion().setFromUnitVectors(p.rest[name], dv);
    const cur = p.q[name] ||= w.clone(); cur.slerp(w, f); p.fig.bones[name].quaternion.copy(qa.copy(up).invert().multiply(cur)); return cur;
  };
  function turn(p, name, x, y, z, f) { const r = p.fig.bones[name].rotation; r.x += (x - r.x) * f; r.y += (y - r.y) * f; r.z += (z - r.z) * f; }
  const snap = p => { for (let i = 0; i < 2; i++) pose(p, 0, 1); };

  for (const a of AGENTS) place3d(a, a.id);
  place3d(HUMAN, "svo");
  loadPeople("/ofis3d/people/", onLoad).then(async k => { await k.ready(); if (gone.signal.aborted) return; kit = k; for (const id in people) dress(people[id]); dirty = true; onLoad?.(-1); }, e => { console.warn("people", e); onLoad?.(-2); });

  // Kompaniya AI CEO'si faqat o'sha kompaniya tanlanganda ko'rinadi (TZ 8.1)
  let seats = [];
  function setCeos(list) { // [{id, code, model}]
    if (seats.map(s => s.id).join() === list.map(s => s.id).join()) return;
    for (const s of seats) drop(s.id);
    seats = list.slice(0, SEATS.length); seats.forEach((c, i) => { place3d({ id: c.id, code: c.code, zone: "board", pos: SEATS[i] }, c.model).lift = i * 1.3; addLabel(c.id).classList.add("co"); });
    dirty = true;
  }

  // CVO qo'shgan xodimlar: bo'limidagi bo'sh stolga, joy bo'lmasa tahlil markaziga. Ko'pi bilan 6 ta avatar, qolgani ro'yxatda
  let staff = "";
  function setStaff(list) { // [{id, code, zone, model}]
    const key = list.map(s => s.id + s.zone).join(); if (key === staff) return; staff = key;
    const left = Object.fromEntries(Object.entries(FREE).map(([z, d]) => [z, [...d]])), want = {};
    for (const s of list) { if (Object.keys(want).length >= 6) break; const z = left[s.zone]?.length ? s.zone : Object.keys(left).reverse().find(q => left[q].length); if (z) want[s.id] = { id: s.id, code: s.code, zone: z, pos: left[z].shift(), model: s.model, monitor: true }; }
    for (const id in people) if (people[id].a.monitor && (!want[id] || String(want[id].pos) !== String(people[id].a.pos))) drop(id);
    for (const id in want) if (!people[id]) { place3d(want[id], want[id].model); addLabel(id); }
    dirty = true;
  }

  // ---- Topshiriq uzatish chiziqlari
  const links = new THREE.Group(); scene.add(links);
  let flows = [];
  function setLinks(list) {
    const key = list.map(l => l.from + l.to + l.kind).join();
    if (links.userData.key === key) return;
    links.userData.key = key;
    links.children.slice().forEach(o => { o.geometry.dispose(); links.remove(o); });
    flows = list.filter(l => people[l.from] && people[l.to] && l.from !== l.to).map((l, i) => {
      const m = new THREE.MeshBasicMaterial({ color: l.kind === "review" ? STATUS.talking.color : "#2f6bff", toneMapped: false }), line = new THREE.Mesh(new THREE.BufferGeometry(), m), b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), m); links.add(line, b);
      return { l, line, b, off: i * 0.3, p: V(1e3, 0, 0), q: V(1e3, 0, 0) };
    });
    dirty = true;
  }

  function flowTick(t) {
    for (const f of flows) {
      const a = people[f.l.from], b = people[f.l.to]; if (!a || !b) { f.line.visible = f.b.visible = false; continue; }
      if (a.g.position.distanceTo(f.p) + b.g.position.distanceTo(f.q) > 0.25) {
        f.p.copy(a.g.position); f.q.copy(b.g.position); const p = f.p.clone().setY(2.1), q = f.q.clone().setY(2.1);
        f.curve = new THREE.QuadraticBezierCurve3(p, p.clone().lerp(q, 0.5).setY(3 + p.distanceTo(q) * 0.2), q); f.line.geometry.dispose(); f.line.geometry = new THREE.TubeGeometry(f.curve, 32, 0.045, 7);
      }
      f.b.position.copy(f.curve.getPoint((t * 0.5 + f.off) % 1));
    }
  }

  // ---- Yorliqlar (HTML, shuning uchun klaviatura va ekran o'quvchi bilan ishlaydi)
  const layer = host.querySelector("#labels"), labels = {};
  function addLabel(id) {
    const b = document.createElement("button"); b.className = "tag"; b.type = "button";
    b.innerHTML = "<b></b><span class=who></span><span class=st></span>";
    b.onclick = () => onPick(id); layer.append(b); return labels[id] = b;
  }
  for (const a of [HUMAN, ...AGENTS]) addLabel(a.id);
  const rooms = ZONES.map(z => {
    const e = document.createElement("button"); e.type = "button"; e.className = "room"; e.textContent = z.name; e.onclick = () => room(z.id); layer.append(e);
    return { e, v: new THREE.Vector3(z.x - z.w / 2 + 0.4, 2.7, z.z - z.d / 2 + 0.2) };
  });

  function setAgents(info) { // {id: {state, name, title, label, count}}
    for (const id in info) {
      const p = people[id], b = labels[id], x = info[id]; if (!p || !b) continue;
      if (x.human) { p.human = true; p.ring.visible = p.mark.visible = false; b.classList.add("me"); b.children[0].textContent = "CVO"; b.children[1].textContent = x.name; b.setAttribute("aria-label", "CVO " + x.name); continue; }
      const s = STATUS[x.state] || STATUS.idle;
      if (p.status !== x.state) p.still = false;
      p.status = x.state; p.ring.material.color.set(s.color); p.mm.color.set(s.color); grey(p, x.state === "disabled");
      p.dots.forEach(d => d.visible = p.status === "thinking");
      p.bang.visible = p.status === "approval_required" || p.status === "needs_attention";
      p.glow?.material.color.set({ working: "#dff5ff", thinking: "#fff0c2" }[p.status] || "#39415a");
      b.children[0].textContent = p.a.code; b.children[1].textContent = x.name; b.children[2].textContent = x.label;
      b.style.setProperty("--s", s.color); b.dataset.status = p.status;
      b.setAttribute("aria-label", `${p.a.code}, ${x.name}, ${x.title}. ${x.label}`);
    }
    dirty = true;
  }
  // O'chirilgan agent kulrang ko'rinadi. Material umumiy, shuning uchun kulrang nusxasi olinadi
  const greys = new Map();
  function grey(p, on) {
    if (!p.fig || !!p.grey === on) return; p.grey = on;
    p.fig.group.traverse(o => {
      if (!o.isSkinnedMesh) return;
      if (!on) { o.material = o.userData.mat; return; }
      const m = o.userData.mat = o.material; if (!greys.has(m)) { const g = m.clone(); g.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))) * .8 + .08;"); }; greys.set(m, g); } o.material = greys.get(m);
    });
  }

  // ---- Kamera
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let goal = null, W = 1, H = 1, dirty = true, selected = null, follow = null, fp = null;
  const home = () => {
    const t = new THREE.Vector3(0, 0, W < H ? 0 : 1.6), asp = W / H, half = Math.tan(THREE.MathUtils.degToRad(15));
    const dist = Math.max(32 / (half * asp), 18.6 / half);
    return { t, p: t.clone().add(new THREE.Vector3(0, 0.8, 0.66).normalize().multiplyScalar(Math.min(dist, 190))) };
  };
  const fly = (t, p) => { if (still.matches) { controls.target.copy(t); camera.position.copy(p); goal = null; } else goal = { t, p }; dirty = true; };
  const mark = id => { selected = id; for (const k in labels) labels[k].classList.toggle("on", k === id); };
  const frame = p => { // odamni old tomondan ko'rsatadi
    const sit = SIT[p.mode], t = p.g.position.clone().setY(F + (sit ? 1.08 : 1.35)), k = W < 520 ? 1.12 : 1, o = new THREE.Vector3(0.7, sit ? 0.75 : 0.35, 2.75).multiplyScalar(k).applyAxisAngle(V(0, 1, 0), p.path.length ? p.ry + 0.5 : p.ry);
    fly(t, t.clone().add(o));
  };
  function focus(id) {
    walk(false); mark(id); follow = null;
    if (!id) { const h = home(); return fly(h.t, h.p); }
    const p = people[id]; if (!p) return; follow = id; frame(p);
  }
  function room(id) {
    const z = ZONES.find(q => q.id === id); if (!z) return; walk(false); mark(null); follow = null;
    const t = V(z.x, 0.6, z.z + 0.4), d = Math.max(z.w / (W / H), z.d * 0.62) / (2 * Math.tan(THREE.MathUtils.degToRad(15))) * 0.86 + 2; fly(t, t.clone().add(V(0.12, 0.62, 0.8).normalize().multiplyScalar(d))); onRoom?.(id);
  }

  // ---- Ofis ichida yurish: ko'z balandligidagi ko'rinish
  const keys = new Set(), MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  function walk(on) {
    if (!!fp === !!on) return; keys.clear(); controls.enabled = !on; camera.fov = on ? 58 : 30; camera.updateProjectionMatrix(); host.classList.toggle("fp", !!on);
    if (on) { goal = null; follow = null; mark(null); fp = { yaw: Math.PI, pitch: -0.05, to: null, bob: 0 }; camera.position.set(-1.5, 1.65, 4.4); fp.yaw = -Math.PI / 2; } else fp = null;
    dirty = true; onWalk?.(!!on);
  }
  addEventListener("keydown", e => { if (!fp || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return; if (e.key === "Escape") { walk(false); focus(null); return; } if (MOVE[e.code]) { keys.add(e.code); e.preventDefault(); } }, on);
  addEventListener("keyup", e => keys.delete(e.code), on); addEventListener("blur", () => keys.clear(), on);
  function walkTick(dt) {
    let x = 0, y = 0; for (const k of keys) { x += MOVE[k][0]; y += MOVE[k][1]; }
    const P = camera.position; let vx = 0, vz = 0;
    if (x || y) { fp.to = null; const n = Math.hypot(x, y), s = Math.sin(fp.yaw), c = Math.cos(fp.yaw); vx = (x * c - y * s) / n; vz = (-x * s - y * c) / n; }
    else if (fp.to?.length) { const q = fp.to[0], d = Math.hypot(q[0] - P.x, q[1] - P.z); if (d < 0.15) fp.to.shift(); else { vx = (q[0] - P.x) / d; vz = (q[1] - P.z) / d; } }
    if (vx || vz) { const v = 3.1 * dt; if (grid.free(P.x + vx * v, P.z)) P.x += vx * v; if (grid.free(P.x, P.z + vz * v)) P.z += vz * v; fp.bob += dt * 9; dirty = true; }
    P.y = 1.65 + (still.matches ? 0 : Math.sin(fp.bob) * 0.018); camera.rotation.set(fp.pitch, fp.yaw, 0, "YXZ");
  }

  controls.addEventListener("start", () => { goal = null; follow = null; });
  controls.addEventListener("change", () => {
    controls.target.set(THREE.MathUtils.clamp(controls.target.x, -28, 28), THREE.MathUtils.clamp(controls.target.y, 0, 3), THREE.MathUtils.clamp(controls.target.z, -19, 19)); dirty = true;
  });

  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  let down = null;
  const hit = e => {
    const r = renderer.domElement.getBoundingClientRect();
    pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, camera);
    return ray.intersectObjects(hits, true)[0]?.object.userData.agent;
  };
  renderer.domElement.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; if (fp) { fp.drag = [e.clientX, e.clientY]; renderer.domElement.setPointerCapture(e.pointerId); } });
  renderer.domElement.addEventListener("pointermove", e => { if (!fp?.drag) return; fp.yaw += (e.clientX - fp.drag[0]) * 0.0042; fp.pitch = THREE.MathUtils.clamp(fp.pitch + (e.clientY - fp.drag[1]) * 0.0035, -1.1, 0.9); fp.drag = [e.clientX, e.clientY]; dirty = true; });
  renderer.domElement.addEventListener("pointerup", e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7) { const id = hit(e); if (id) onPick(id); else if (fp) { const g = V(0, 0, 0); if (ray.ray.intersectPlane(new THREE.Plane(V(0, 1, 0), 0), g) && Math.hypot(g.x - camera.position.x, g.z - camera.position.z) < 30) fp.to = grid.path([camera.position.x, camera.position.z], [g.x, g.z]); } } down = null; if (fp) fp.drag = null; });
  renderer.domElement.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && !e.buttons) renderer.domElement.style.cursor = hit(e) ? "pointer" : "grab"; });

  let first = true;
  const size = new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    W = w; H = h; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (fp) { dirty = true; return; }
    if (first || !selected) { const q = home(); controls.target.copy(q.t); camera.position.copy(q.p); goal = null; first = false; } else focus(selected);
    dirty = true;
  });
  size.observe(host);

  function theme(dark) {
    const sky = canvasTex(8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); (dark ? ["#070b1c", "#101a3c", "#26345f"] : ["#7fb2e2", "#b9d6ec", "#e6eff4"]).forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); }, false);
    scene.background?.dispose?.(); scene.background = sky; scene.fog.color.set(dark ? "#1b2648" : "#d3e2ec");
    hemi.intensity = dark ? 0.6 : 0.75; hemi.color.set(dark ? "#ffe9cf" : "#ffffff"); scene.environmentIntensity = dark ? 0.36 : 0.42;
    sun.intensity = dark ? 0.55 : 2.6; sun.color.set(dark ? "#a9bfff" : "#fff0d8"); if (built.light) built.light.material.opacity = dark ? 1 : 0.4; built.mats.city.color.set(dark ? "#3b4870" : "#ffffff"); built.mats.grass.color.set(dark ? "#33415a" : "#ffffff"); dirty = true;
  }

  // Studiya: maket ko'rinishi. Fon sahifa rangida, tashqi muhit yo'q. n: 0 kunduz, 1 tun
  const lerp = THREE.MathUtils.lerp, mix2 = (c, a, b, n) => c.set(a).lerp(new THREE.Color(b), n), backdrop = new THREE.Color();
  function studio(day, night, n) {
    scene.background = mix2(backdrop, day, night, n); scene.fog.near = 900; scene.fog.far = 1000;
    built.mats.city.visible = built.mats.grass.visible = false; sign.material.visible = false;
    hemi.intensity = lerp(1.05, 0.62, n); mix2(hemi.color, "#ffffff", "#ffd9ae", n); scene.environmentIntensity = lerp(0.5, 0.3, n);
    sun.intensity = lerp(2.5, 0.6, n); mix2(sun.color, "#fff3e2", "#8fa8ff", n); if (built.light) built.light.material.opacity = lerp(0.25, 1, n); dirty = true;
  }

  // ---- Kim qayerda: chaqirilsa yoki tasdiq kerak bo'lsa stolingizga keladi, ish bo'lsa o'z joyida, bo'sh bo'lsa dam oladi
  const free = list => list.find(s => !Object.values(people).some(p => p.at === s));
  function send(p, spot, brisk) {
    if (p.at === spot) return; p.at = spot; p.since = 0; p.brisk = brisk;
    if (still.matches || !kit) { p.path = []; settle(p); return; }
    p.path = grid.path([p.g.position.x, p.g.position.z], spot.pos); if (!p.path.length) return settle(p); p.mode = "walk"; if (follow === p.id && !goal) frame(p); dirty = true;
  }
  function settle(p) { p.path = []; p.mode = p.at.mode; p.turn = p.at.ry; p.g.position.x = p.at.pos[0]; p.g.position.z = p.at.pos[1]; if (still.matches) p.ry = p.turn; if (follow === p.id) { const r = p.ry; p.ry = p.turn; frame(p); p.ry = r; } dirty = true; p.arrived?.(); p.arrived = null; }
  // Gap: odam ustidagi pufak
  const says = {};
  function speak(id, text, ms = 0) {
    const p = people[id]; if (!p) return; says[id]?.remove(); delete says[id]; p.talk = !!text; dirty = true; if (!text) return;
    const e = document.createElement("span"); e.className = "say"; e.style.visibility = "hidden"; e.textContent = text.length > 130 ? text.slice(0, 127).trim() + "…" : text; layer.append(e); says[id] = e;
    if (ms) setTimeout(() => { if (says[id] === e) speak(id, null); }, ms);
  }
  // Topshiriq: biri ikkinchisining oldiga boradi, gaplashadi, joyiga qaytadi
  function errand(from, to, text, reply, done) {
    const p = people[from], q = people[to]; if (!p || !q || from === to || meeting || still.matches || !kit || !running || p.jobs?.length > 3) { done?.(); return; }
    (p.jobs ||= []).push({ to, text, reply, done, wait: 0 }); direct();
  }
  const beside = q => { const [x, z] = q.home.pos, s = q.a.stand ? [x + 0.75, z + 1.15] : q.a.zone === "board" ? [x + 0.1, z - 0.95] : [x + 0.35, z + 1.75]; return { mode: "here", pos: s, ry: Math.atan2(x - s[0], z - s[1]) }; };
  function job(p) { // true: odam band
    const j = p.jobs?.[0]; if (!j) return false; const q = people[j.to], end = () => { p.jobs.shift(); if (q) q.host = 0; j.done?.(); };
    if (!q) { end(); return false; }
    if (!j.spot) { j.spot = beside(q); send(p, j.spot, true); }
    q.host = performance.now();
    if (p.path.length || p.at !== j.spot) { if (p.at !== j.spot) send(p, j.spot, true); return true; }
    if (!j.t) { if ((q.at !== q.home || q.path.length) && ++j.wait < 28) return true; j.t = performance.now(); speak(p.id, j.text, 3400); if (q.at === q.home) setTimeout(() => speak(j.to, j.reply, 2600), 3000); return true; }
    if (performance.now() - j.t > 5800) { end(); return !!p.jobs.length && job(p); }
    return true;
  }
  // Majlis: tanlanganlar zalga yig'iladi
  let meeting = null;
  function meet(ids) {
    if (!ids) { meeting = null; for (const id in says) speak(id, null); direct(); return Promise.resolve(); }
    const m = {}; let n = 0; for (const id of ids) { const p = people[id]; if (!p) continue; p.jobs = []; p.called = false; m[id] = id === "main" ? MEET.main : id === "svo" ? MEET.svo : p.a.zone === "board" ? p.home : MEET.dir[n++]; }
    meeting = m; follow = null; direct();
    return new Promise(ok => { const t0 = Date.now(), f = setInterval(() => { if (meeting !== m || !running || document.hidden || Date.now() - t0 > 45000 || Object.keys(m).every(id => !people[id] || !people[id].path.length)) { clearInterval(f); if (meeting === m && (!running || document.hidden)) for (const id in m) if (people[id]) settle(people[id]); ok(); } }, 200); });
  }
  function direct() {
    let away = 0; for (const id in people) if (BREAKS.includes(people[id].at)) away++;
    for (const id in people) {
      const p = people[id];
      if (meeting?.[id]) { if (p.at !== meeting[id]) send(p, meeting[id], true); continue; }
      if (p.human || id === "svo") { if (p.at !== p.home) send(p, p.home); continue; }
      if (p.host && performance.now() - p.host < 2500 && !p.jobs?.length) { if (p.at !== p.home) send(p, p.home, true); continue; }
      if (!p.called && job(p)) continue;
      const wants = p.called || p.status === "approval_required" || p.status === "needs_attention", here = VISIT.includes(p.at);
      if (wants) { if (!here) { const s = free(VISIT); if (s) send(p, s, true); else if (p.at !== p.home && !BREAKS.includes(p.at)) send(p, p.home); } }
      else if (p.status !== "idle") { if (p.at !== p.home) send(p, p.home, true); }
      else if (p.at !== p.home && !BREAKS.includes(p.at)) send(p, p.home);
      else if (p.a.stand || follow === id) continue;
      else if (p.at !== p.home) { if (p.since > 75 && Math.random() < 0.04) send(p, p.home); }
      else if (away < 5 && p.since > 22 && Math.random() < 0.05 && !still.matches) { const l = BREAKS.filter(s => !Object.values(people).some(q => q.at === s)); if (l.length) { send(p, l[Math.floor(Math.random() * l.length)]); away++; } }
    }
  }
  // Eshiklar
  function doorTick(dt) {
    for (const d of built.doors) {
      let near = fp && Math.hypot(camera.position.x - d.x, camera.position.z - d.z) < 1.7; if (!near) for (const id in people) { const P = people[id].g.position; if (people[id].path.length && Math.abs(P.x - d.x) < 1.5 && Math.abs(P.z - d.z) < 1.5) { near = true; break; } }
      const a = d.a + ((near ? d.to : 0) - d.a) * Math.min(1, dt * (near ? 7 : 3)); if (Math.abs(a - d.a) > 1e-4) { d.a = a; d.g.rotation.y = a; dirty = true; }
    }
  }
  function call(id, done) { const p = people[id]; if (!p || p.human) return false; p.called = true; p.arrived = done; direct(); shorten(p, 11.5); if (VISIT.includes(p.at) && !p.path.length) { p.arrived?.(); p.arrived = null; } return VISIT.includes(p.at); }
  // Yo'l uzoq bo'lsa agent yaqinroq joydan chiqib keladi: yurish 5 soniyadan oshmaydi (TZ 8.1)
  function shorten(p, max) {
    let left = 0; const P = p.g.position;
    for (let i = p.path.length - 1; i >= 0; i--) { const q = p.path[i], w = i ? p.path[i - 1] : [P.x, P.z], d = Math.hypot(q[0] - w[0], q[1] - w[1]); if (left + d > max) { const k = (max - left) / d; P.x = q[0] + (w[0] - q[0]) * k; P.z = q[1] + (w[1] - q[1]) * k; p.path = p.path.slice(i); if (follow === p.id) frame(p); return; } left += d; }
  }
  const dismiss = id => { const p = people[id]; if (p) { p.called = false; p.arrived = null; direct(); } };
  function step(p, dt) {
    p.since += dt;
    if (p.path.length) {
      const q = p.path[0], P = p.g.position, dx = q[0] - P.x, dz = q[1] - P.z, d = Math.hypot(dx, dz), v = (p.brisk ? 2.5 : 1.35) * dt; p.turn = Math.atan2(dx, dz); p.stride = (p.stride || 0) + v * (p.brisk ? 3.5 : 4.3);
      const mx = d <= v ? dx : dx / d * v, mz = d <= v ? dz : dz / d * v; P.x += mx; P.z += mz; if (d <= v) p.path.shift();
      if (follow === p.id) { const m = V(mx, 0, mz); controls.target.add(m); camera.position.add(m); if (goal) { goal.t.add(m); goal.p.add(m); } }
      if (!p.path.length) settle(p); dirty = true;
    }
    if (p.turn !== undefined) { let a = p.turn - p.ry; a = Math.atan2(Math.sin(a), Math.cos(a)); p.ry += a * Math.min(1, dt * 9); }
    p.g.rotation.y = p.ry;
  }

  // ---- Pozalar
  function pose(p, t, k) {
    if (p.status === "disabled" && !p.path.length && !k) { if (p.still) return; p.still = true; k = 1; }
    const s = p.status, q = still.matches ? 0 : 1, go = p.mode === "walk", f = k || (q ? go ? 0.5 : 0.16 : 1), w = s === "working" && (p.mode === "desk" || p.mode === "stand"), h = p.phase, act = s !== "idle", sit = SIT[p.mode], up_ = !sit;
    const T = up_ ? 1.86 : 1.44; p.top += (T - p.top) * f; p.mark.position.y = p.top + 0.17; p.mark.rotation.y = -p.ry;
    p.dots.forEach((d, i) => { d.position.y = q * Math.max(0, Math.sin(t * 4 - i * 0.7)) * 0.14; });
    p.bang.position.y = 0.28 + q * Math.abs(Math.sin(t * 2.6)) * 0.12;
    p.ring.material.opacity = act ? 0.75 + q * Math.sin(t * 3.4) * 0.25 : 0.45;
    if (!p.fig) return;
    p.cup.visible = ["coffee", "sip"].includes(p.mode); p.pad.visible = p.mode === "play"; if (p.tab) p.tab.visible = p.mode === "stand";
    const br = q * Math.sin(t * 1.6 + h), B = p.fig.bones, G = p.stride || 0, amp = p.brisk ? 0.58 : 0.42;
    const ry = p.fig.joints.root[1] - (up_ ? 0 : p.hip - sit) + br * 0.0015 + (go ? Math.abs(Math.cos(G)) * 0.03 - 0.03 : 0); B.root.position.y = k ? ry : B.root.position.y + (ry - B.root.position.y) * Math.max(f, 0.2); B.root.position.z = p.fig.joints.root[2] - (up_ ? 0 : 0.02);
    const sip = ["coffee", "sip"].includes(p.mode) && q * Math.sin(t * 0.55 + h) > 0.72, lean = go ? 0.05 : up_ ? 0 : p.mode === "relax" ? -0.16 : p.mode === "play" ? 0.12 : w ? 0.13 : s === "thinking" ? 0.1 : 0.02;
    turn(p, "spine", lean * 0.6, go ? Math.sin(G) * 0.07 : 0, 0, f); turn(p, "chest", lean * 0.4 + br * 0.012, go ? Math.sin(G) * 0.07 : 0, 0, f);
    const look = go || p.mode === "play" ? 0 : s === "idle" || s === "waiting" ? q * Math.sin(t * 0.42 + h) * 0.32 : s === "thinking" ? 0.22 : 0;
    turn(p, "neck", w ? 0.12 : 0.03, look * 0.4, 0, f * 0.5 + (k ? 0.5 : 0)); turn(p, "head", w ? 0.16 + q * Math.sin(t * 0.8 + h) * 0.03 : sip ? -0.14 : s === "thinking" ? -0.08 : 0, look * 0.6, s === "thinking" ? 0.08 : p.talk ? q * Math.sin(t * 2.1) * 0.05 : 0, f * 0.5 + (k ? 0.5 : 0));
    const up = new THREE.Quaternion().setFromEuler(new THREE.Euler(lean, 0, 0));
    for (const S of "LR") {
      const m = S === "L" ? 1 : -1, ph = G + (m > 0 ? 0 : Math.PI), ty = w ? q * Math.sin(t * 12 + (m > 0 ? 0 : 1.9)) * 0.035 : p.mode === "play" ? q * Math.sin(t * 7 + m) * 0.03 : 0;
      let A, E;
      if (go) { const a = -Math.sin(ph) * amp; A = [m * 0.14, -1, a]; E = [m * 0.04, -1, a + 0.28 + Math.max(0, a) * 0.6]; }
      else if (p.mode === "stand") { A = [m * 0.2, -1, 0.02]; E = [m * 0.08, -1, 0.22]; if (S === "L") { A = [0.16, -1, 0.1]; E = [-0.35, 0.05 + ty, 1]; } else if (w) { A = [-0.16, -1, 0.12]; E = [0.42, 0.12 + ty * 2, 1]; } }
      else if (p.talk) { const g = q * Math.sin(t * 2.6 + m * 1.3), g2 = q * Math.sin(t * 1.7 + m); A = [m * 0.26, -1, up_ ? 0.14 : 0.36]; E = [m * (0.12 + g2 * 0.22), 0.25 + g * 0.22, 1]; }
      else if (p.mode === "here") { A = [m * 0.17, -1, 0.03]; E = [-m * 0.5, -0.55, 0.75]; }
      else if (p.mode === "play") { A = [m * 0.2, -1, 0.3]; E = [-m * 0.42, 0.1 + ty, 1]; }
      else if (p.mode === "relax") { A = [m * 0.42, -0.9, 0.25]; E = [m * 0.12, -0.5, 1]; }
      else if (p.mode === "coffee" && S === "L") { A = [0.18, -1, 0.02]; E = [0.06, -1, 0.2]; }
      else if (S === "R" && (p.mode === "coffee" || p.mode === "sip")) { A = sip ? [-0.3, -0.75, 0.6] : [-0.2, -1, 0.18]; E = sip ? [0.42, 0.95, 0.35] : [0.28, 0.12, 1]; }
      else { A = [m * 0.24, -0.92, 0.42]; E = w ? [-m * 0.18, -0.1 + ty, 1] : [-m * 0.62, -0.12, 0.85]; }
      if (!go && S === "R" && s === "thinking") { A = [-0.02, -0.8, 0.62]; E = [0.28, 0.95, -0.02]; }
      if (!go && S === "R" && s === "needs_attention") { A = [-0.55, 0.35, 0.6]; E = [q * Math.sin(t * 3.4) * 0.12, 1, 0.12]; }
      const a = aim(p, "arm." + S, A, up, f), e = aim(p, "fore." + S, E, a, f);
      turn(p, "hand." + S, w && p.mode === "desk" ? -0.12 : 0, 0, 0, f); turn(p, "fing." + S, w ? 0.1 + ty * 3 : p.mode === "play" || (S === "R" && p.cup.visible) ? 0.75 : 0.35, 0, m * -0.18, f);
      const sw = Math.sin(ph) * amp, bend = Math.max(0, Math.cos(ph)) * (p.brisk ? 1.05 : 0.8) + 0.06;
      const th = aim(p, "thigh." + S, go ? [m * 0.03, -1, sw + bend * 0.16] : up_ ? [m * 0.05, -1, 0] : [m * 0.16, -0.08, 1], ONE, f), sh = aim(p, "shin." + S, go ? [m * 0.02, -1, sw - bend] : up_ ? [m * 0.02, -1, -0.03] : [m * 0.02, -1, p.mode === "relax" ? 0.34 : 0.06], th, f);
      B["foot." + S].quaternion.copy(qa.copy(sh).invert()); if (go) B["foot." + S].rotateX(bend * 0.45 - Math.max(0, sw) * 0.35);
    }
  }
  const v = new THREE.Vector3(), P3 = new THREE.Vector3();
  function place() {
    const far = fp ? 0 : camera.position.distanceTo(controls.target);
    const project = (el, x, y, z, dy, dx = "-50%", min = -1e9) => {
      v.set(x, y, z).project(camera); const X = (v.x + 1) / 2 * W, Y = Math.max(min, (1 - v.y) / 2 * H), on = v.z < 1 && (far > 14 || camera.position.distanceTo(P3.set(x, y, z)) < 13) && X > -20 && X < W + 20 && Y > 10 && Y < H + 10;
      el.style.visibility = on ? "" : "hidden"; if (on) el.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(${dx},${dy})`;
    };
    const me = people.svo;
    built.ceiling.visible = camera.position.y < 2.9; sign.visible = far > 34; if (me) me.body.visible = Math.hypot(camera.position.x - me.g.position.x, camera.position.z - me.g.position.z) > 1.5;
    layer.dataset.far = far > 34 ? W < 620 ? "2" : "1" : "";
    for (const id in people) { if (!labels[id]) continue; const p = people[id], up = p.top + (["thinking", "approval_required", "needs_attention"].includes(p.status) ? 0.62 : 0.14) + (far > 34 && p.lift || 0); project(labels[id], p.g.position.x, F + up, p.g.position.z, "-100%"); }
    for (const id in says) { const p = people[id]; project(says[id], p.g.position.x, F + p.top + (far > 34 ? 1.7 : 0.42), p.g.position.z, "-100%", "-50%", maket && !fp ? maket() + says[id].offsetHeight : undefined); }
    for (const r of rooms) project(r.e, r.v.x, r.v.y, r.v.z, "-100%", "0");
  }

  const tvPos = V(26, 1, 10.5); let thought = 0; let running = false, last = 0, since = 0, frames = 0, raf = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (now - last < 30 || document.hidden) return;
    const gap = now - last; last = now; const t = now / 1000;
    if (still.matches && !dirty && !goal) { frames = 0; since = now; return; }
    onFrame?.(t);
    if (goal) { controls.target.lerp(goal.t, 0.13); camera.position.lerp(goal.p, 0.13); if (camera.position.distanceTo(goal.p) < 0.03) goal = null; }
    if (fp) walkTick(Math.min(gap, 100) / 1000); else controls.update();
    const dt = Math.min(gap, 100) / 1000; for (const id in people) { step(people[id], dt); pose(people[id], t); } doorTick(dt); if (now - thought > 700) { thought = now; direct(); } if (Math.floor(now / 160) !== Math.floor((now - gap) / 160) && camera.position.distanceTo(tvPos) < 34) playTv(t);
    flowTick(t);
    place(); renderer.render(scene, camera); dirty = false;
    // 5 soniya davomida 20 kadrdan past bo'lsa 2D taklif qilinadi (TZ 8.5)
    if (gap > 1500 || !kit) { frames = 0; since = now; } else if (++frames && now - since > 5000) { const fps = frames * 1000 / (now - since); api.fps = fps; frames = 0; since = now; if (fps < 20) onSlow(fps); }
  }
  const start = () => { if (!running) { running = true; last = since = performance.now(); frames = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  setTasks([]);
  const zoneAt = (x, z) => ZONES.find(q => Math.abs(x - q.x) <= q.w / 2 && Math.abs(z - q.z) <= q.d / 2)?.id;
  function dispose() {
    stop(); gone.abort(); size.disconnect(); controls.dispose(); layer.replaceChildren(); renderer.domElement.remove();
    scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { for (const k in m) m[k]?.isTexture && m[k].dispose(); m.dispose(); } });
    renderer.dispose(); renderer.forceContextLoss();
  }
  const api = { dispose, zoneAt, setCeos, setStaff, setAgents, setTasks, setLinks, focus, room, walk, call, errand, meet, speak, direct, doors: built.doors, tick, dismiss, theme, studio, start, stop, people, camera, controls, grid, BREAKS, VISIT, send, settle, near: id => !!people[id]?.called, render: () => { const t = performance.now() / 1000; for (let i = 0; i < 2; i++) for (const id in people) pose(people[id], t, 1); if (goal) { controls.target.copy(goal.t); camera.position.copy(goal.p); goal = null; } if (!fp) controls.update(); else walkTick(0); flowTick(t); place(); renderer.render(scene, camera); } };
  return api;
}
