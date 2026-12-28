// Yo'l topish: 0.2 metrli katak, to'siqlar plan.js dagi mebel va devorlardan
export function pathGrid(solids, X = 27.7, Z = 18.7, C = 0.2, PAD = 0.24) {
  const W = Math.ceil(X * 2 / C), H = Math.ceil(Z * 2 / C), bad = new Uint8Array(W * H), cx = x => Math.floor((x + X) / C), cz = z => Math.floor((z + Z) / C), wx = i => (i + 0.5) * C - X, wz = j => (j + 0.5) * C - Z;
  for (const [a, b, c, d] of solids) for (let j = Math.max(0, cz(b - PAD)); j <= Math.min(H - 1, cz(d + PAD)); j++) for (let i = Math.max(0, cx(a - PAD)); i <= Math.min(W - 1, cx(c + PAD)); i++) bad[j * W + i] = 1;
  const free = (x, z) => { const i = cx(x), j = cz(z); return i >= 0 && j >= 0 && i < W && j < H && !bad[j * W + i]; };
  const main = new Uint8Array(W * H); { const q = [cz(4.3) * W + cx(0)]; main[q[0]] = 1; for (let n = 0; n < q.length; n++) for (const d of [1, -1, W, -W]) { const k = q[n] + d; if (k >= 0 && k < W * H && !bad[k] && !main[k] && Math.abs(k % W - q[n] % W) < 2) { main[k] = 1; q.push(k); } } }
  const near = (x, z) => { let best = -1, bd = 1e9; const I = cx(x), J = cz(z); for (let j = Math.max(0, J - 11); j <= Math.min(H - 1, J + 11); j++) for (let i = Math.max(0, I - 11); i <= Math.min(W - 1, I + 11); i++) if (main[j * W + i]) { const d = (i - I) ** 2 + (j - J) ** 2; if (d < bd) { bd = d; best = j * W + i; } } return best; };
  const clear = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1); for (let i = 0; i <= n; i++) if (!free(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
  function path(a, b) {
    const s = near(...a), g = near(...b); if (s < 0 || g < 0) return [];
    // A*, narxi 0.1 katak aniqlikda chelaklarga bo'linadi
    const cost = new Float32Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), gx = g % W, gz = Math.floor(g / W), est = k => Math.hypot(k % W - gx, Math.floor(k / W) - gz), B = []; const push = (k, f) => (B[Math.floor(f * 10)] ||= []).push(k);
    cost[s] = 0; push(s, est(s)); const done = new Uint8Array(W * H);
    for (let f = 0; f < B.length; f++) while (B[f]?.length) {
      const k = B[f].pop(); if (done[k]) continue; done[k] = 1; if (k === g) { f = B.length; break; }
      for (let dz = -1; dz < 2; dz++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dz) continue; const i = k % W + dx, j = Math.floor(k / W) + dz, n = j * W + i; if (i < 0 || j < 0 || i >= W || j >= H || bad[n] || (dx && dz && (bad[n - dx] || bad[n - dz * W]))) continue; const c = cost[k] + (dx && dz ? 1.4142 : 1); if (c < cost[n] - 1e-4) { cost[n] = c; from[n] = k; push(n, Math.max(c + est(n), f / 10)); } }
    }
    if (from[g] < 0 && g !== s) return [];
    const r = []; for (let k = g; k >= 0; k = from[k]) r.push([wx(k % W), wz(Math.floor(k / W))]); r.reverse();
    const out = [r[0]]; for (let i = 0; i < r.length - 1;) { let j = r.length - 1; while (j > i + 1 && !clear(r[i], r[j])) j--; out.push(r[j]); i = j; }
    out.push(b.slice()); return out;
  }
  return { free, path };
}
