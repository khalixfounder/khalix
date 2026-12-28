// Odam modellarini yuklash: people.json (tavsif) + people.bin (geometriya) + tex/*.webp
import * as THREE from "three";
export async function loadPeople(base, onProgress = () => {}) {
  const man = await (await fetch(base + "people.json")).json();
  const res = await fetch(base + "people.bin"); if (!res.ok) throw new Error("people " + res.status);
  const total = +res.headers.get("content-length") || 6.9e6, rd = res.body.getReader(), chunks = []; let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); got += value.length; onProgress(Math.min(0.99, got / total)); }
  const all = new Uint8Array(got); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
  const buf = all.buffer, tl = new THREE.TextureLoader(), texs = new Map(), wait = [], geos = new Map();
  const tex = (f, srgb) => {
    if (!texs.has(f)) { let ok; wait.push(new Promise(r => ok = r)); const t = tl.load(base + "tex/" + f, ok, undefined, ok); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; texs.set(f, t); }
    return texs.get(f);
  };
  const geo = d => {
    const g = new THREE.BufferGeometry(), raw = new Uint16Array(buf, d.p, d.n * 4), p = new Float32Array(d.n * 3);
    for (let i = 0; i < d.n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = d.lo[k] + raw[i * 4 + k] * d.s[k];
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const nr = new Int8Array(buf, d.nr, d.n * 4), nn = new Int8Array(d.n * 4); nn.set(nr);
    g.setAttribute("normal", new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nn, 4), 3, 0, true));
    const h = new Uint16Array(buf, d.uv, d.n * 2), uv = new Float32Array(d.n * 2); for (let i = 0; i < h.length; i++) uv[i] = THREE.DataUtils.fromHalfFloat(h[i]);
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    g.setAttribute("skinIndex", new THREE.BufferAttribute(new Uint8Array(buf, d.j, d.n * 4), 4)); g.setAttribute("skinWeight", new THREE.BufferAttribute(new Uint8Array(buf, d.w, d.n * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, d.i, d.c), 1)); return g;
  };
  const mats = new Map();
  const mat = d => {
    const key = [d.map, d.nm, d.color, d.alpha, d.ds].join();
    if (!mats.has(key)) {
      const hair = d.k === "hair" || d.k === "eyebrows" || d.k === "eyelashes";
      const m = new THREE.MeshStandardMaterial({ map: tex(d.map, true), color: d.color, roughness: d.k === "skin" ? 0.62 : d.k === "eyes" ? 0.15 : d.r, side: d.ds || hair ? THREE.DoubleSide : THREE.FrontSide });
      if (d.nm) m.normalMap = tex(d.nm, false);
      if (d.k === "eyes") m.alphaTest = 0.5;
      if (d.alpha !== "opaque") { m.alphaTest = d.k === "hair" ? 0.35 : 0.3; if (d.k === "eyebrows" || d.k === "eyelashes") { m.transparent = true; m.alphaTest = 0.05; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -2; } }
      mats.set(key, m);
    }
    return mats.get(key);
  };
  const make = id => { // yangi odam: suyaklar nomi bo'yicha .bones da
    const d = man.people[id], group = new THREE.Group(), list = man.bones.map(n => { const b = new THREE.Bone(); b.name = n; return b; });
    list.forEach((b, i) => { const q = d.joints[i], pr = man.parents[i], r = pr < 0 ? [0, 0, 0] : d.joints[pr]; b.position.set(q[0] - r[0], q[1] - r[1], q[2] - r[2]); (pr < 0 ? group : list[pr]).add(b); });
    group.updateMatrixWorld(true);
    const sk = new THREE.Skeleton(list);
    if (!geos.has(id)) geos.set(id, d.parts.map(geo));
    d.parts.forEach((q, i) => { const m = new THREE.SkinnedMesh(geos.get(id)[i], mat(q)); m.bind(sk, new THREE.Matrix4()); m.castShadow = !["eyes", "eyebrows", "eyelashes"].includes(q.k); m.receiveShadow = true; m.frustumCulled = false; group.add(m); });
    return { group, bones: Object.fromEntries(man.bones.map((n, i) => [n, list[i]])), joints: Object.fromEntries(man.bones.map((n, i) => [n, d.joints[i]])) };
  };
  return { ids: Object.keys(man.people), make, ready: () => { for (const p of Object.values(man.people)) for (const d of p.parts) mat(d); return Promise.all(wait); } };
}
