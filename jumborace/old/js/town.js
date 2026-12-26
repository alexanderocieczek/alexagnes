var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
const bushes = [], people = [], BZ = { a0: 22, a1: 33, a2: 74, l0: -25.4, l1: -15.2, h: 6.9 }, ROUTES = [];
const SPC = ["#e8a010", "#c81e1e", "#e05a10", "#7a8a1a", "#8a3a14", "#f0c020"], FAB = ["#e0245e", "#ff8a1a", "#0f8f8a", "#7a2fa8", "#f2b81f", "#c8142d", "#1f5fb8", "#2c8a4a"];
function stall(k, x, z, r, kind) {
  const c = kPos(k, x, 0, z), y = gy(c.x, c.z) - k.m.elements[13], ry = kYaw(k), g = { id: ++gid, p: [], f: 1, kind: "stall" }, at3 = (a, b, d) => {
    const p = kPos(k, x + a, y + b, z + d);
    return [p.x, p.y, p.z];
  }, add = (n, a, b, d, o = {}) => piece(n, at3(a, b, d), o.r ? [o.r[0], o.r[1] + ry, o.r[2]] : ry, __spreadValues({ g }, o));
  for (const s of [-1, 1]) {
    add("post", s * 1.65, 1.35, -0.95);
    add("post", s * 1.65, 1.05, 1.05, { s: 0.86 });
  }
  add("awning", 0, 2.72, 0.15, { c: r.pick(FAB) });
  kind != null ? kind : kind = r.pick(["spice", "fruit", "pots", "cloth", "brass", "mix"]);
  if (kind != "cloth") add("plank", 0, 0.82, 0);
  if (kind == "spice") for (let i = 0; i < 8; i++) add("spice", -1.2 + i % 4 * 0.8, 1.02, i > 3 ? 0.25 : -0.28, { c: r.pick(SPC) });
  if (kind == "fruit") {
    for (let i = 0; i < 15; i++) add("orange", -1.3 + i % 7 * 0.29, 1 + (i > 10 ? 0.2 : 0), i > 6 && i < 11 ? 0.2 : -0.15 + r() * 0.06, { c: i % 4 ? "#ff8d1a" : "#f2c21a" });
    for (let i = 0; i < 3; i++) add("melon", 0.95 + i % 2 * 0.4, 1.1 + (i > 1 ? 0.4 : 0), -0.1 + i % 2 * 0.1);
    for (let i = 0; i < 2; i++) add("crate", -0.8 + i * 1.5, 0.35, 0.95, { s: 0.8 });
  }
  if (kind == "pots") {
    for (let i = 0; i < 4; i++) add("pot", -1.1 + i * 0.75, 0.87, 0, { s: 0.55 });
    for (let i = 0; i < 3; i++) add("pot", -1.1 + i * 1.1, 0, 1.1, { s: 0.85 });
  }
  if (kind == "cloth") {
    for (let i = 0; i < 4; i++) add("drape", -1.2 + i * 0.8, 1.65, -0.75, { c: r.pick(FAB) });
    for (let i = 0; i < 9; i++) add("bale", -1.05 + i % 3 * 1.05, 0.12 + floor(i / 3) * 0.2, 0.35, { c: r.pick(FAB) });
  }
  if (kind == "brass") for (let i = 0; i < 7; i++) add("brass", -1.2 + i % 4 * 0.8, 0.87, i > 3 ? 0.28 : -0.25, { s: 0.75 + r() * 0.4 });
  if (kind == "mix") {
    for (let i = 0; i < 3; i++) add("sack", -1.1 + i * 0.75, 1.17, 0);
    add("drumP", 1, 1.24, 0, { c: "#c8142d" });
    add("barrel", -1.2, 0.5, 1.15);
    add("crate", 0.9, 0.36, 1.1);
  }
  if (r() < 0.45) add("stool", 2.05, 0.22, 0.7, { c: r.pick(FAB) });
  return g;
}
const SETS = {
  pots: (a, g, r) => {
    for (const [x, y, z] of [[-0.62, 0, -0.3], [0.62, 0, -0.3], [0, 0, 0.55], [-0.31, 1, 0.05], [0.33, 1, 0.05], [0, 1.95, 0.05]]) a("pot", x, y, z, { s: 0.95 });
  },
  hay: (a, g, r) => {
    a("hay", -0.7, 0.45, 0);
    a("hay", 0.7, 0.45, 0.05, { r: [0, 0.15, 0] });
    a("hay", 0, 1.35, 0, { r: [0, -0.1, 0] });
  },
  cart: (a, g, r) => {
    const c = r.pick(FAB);
    a("cart", 0, 1, 0, { c });
    a("wheel", -0.55, 0.52, 0.86);
    a("wheel", -0.55, 0.52, -0.86);
    a("post", 1.1, 0.35, 0, { s: 0.3 });
    for (let i = 0; i < 16; i++) a("orange", -1 + i % 6 * 0.38, 1.24 + (i > 11 ? 0.2 : 0), -0.4 + floor(i / 6) % 2 * 0.6, { c: i % 3 ? "#ff8d1a" : "#d8c020" });
    for (let i = 0; i < 3; i++) a("melon", 0.85, 1.35, -0.4 + i * 0.42);
  },
  gulal: (a, g, r) => {
    g.kind = "gulal";
    a("plank", 0, 0.82, 0);
    ["#ff1f7a", "#ffc414", "#15a84a", "#2a5ae0", "#ff6a14", "#a020c0"].forEach((c, i) => a("tray", (i % 3 - 1) * 0.85, 0.95, (i > 2 ? 1 : -1) * 0.25, { c }));
  },
  crates: (a, g, r) => {
    a("crate", -0.5, 0.35, 0);
    a("crate", 0.5, 0.35, 0.1, { r: [0, 0.2, 0] });
    a("crate", 0, 1.06, 0, { r: [0, 0.5, 0] });
    a("barrel", 1.35, 0.5, 0);
    a("sack", -1.3, 0.3, 0.2);
  },
  shade: (a, g, r) => {
    a("parasol", 0, 2.2, 0, { c: r.pick(FAB) });
    a("cot", 0.2, 0.45, 0.9);
    a("stool", -1.1, 0.22, 0.3, { c: r.pick(FAB) });
  }
};
function setOut(kind, p, ry, r, tag) {
  const g = { id: ++gid, p: [], f: 1, kind }, c = cos(ry), s = sin(ry);
  SETS[kind]((n, x, y, z, o = {}) => piece(n, [p[0] + x * c + z * s, p[1] + y, p[2] - x * s + z * c], o.r ? [o.r[0], o.r[1] + ry, o.r[2]] : ry, __spreadValues({ g, tag }, o)), g, r);
  return g;
}
function structures(r, MT) {
  {
    const { a0, a1, a2, l0, l1, h } = BZ, mid = (l0 + l1) / 2, wd = l1 - l0, L = (a1 - a0) * DS, y0 = Y[a0] - 0.05, y1 = Y[a1] + h, n = 22;
    TPL.push({ a: a0, len: L, l0, l1, f: (s) => lerp(y0, y1, s / L), k: "stairs" });
    const RL = (a2 - a1) * DS, lip = (s) => s > RL - 5 ? 1.1 * ((s - RL + 5) / 5) ** 1.4 : 0;
    TPL.push({ a: a1, len: RL, l0, l1, f: (s, q2) => Y[q2.i] + SL[q2.i] * q2.t + h + lip(s), u: 0.5, k: "roof" });
    for (let k = 0; k < n; k++) {
      const i = a0 + (k + 0.5) / n * (a1 - a0), j = floor(i), p = P3(j, mid), t = (i - j) * DS, top = lerp(y0, y1, (k + 1) / n), bot = y0 - 1.2;
      put("stone", BOX, MX([p[0] + DX[j] * t, (top + bot) / 2, p[2] + DZ[j] * t], [0, yaw(j), 0], [wd, top - bot, L / n + 0.03]), k % 2 ? "#fff" : "#f0dcc4");
    }
    for (const l of [l0 - 0.4, l1 + 0.4]) for (let k = 0; k < 4; k++) {
      const i = round(a0 + (k + 0.5) / 4 * (a1 - a0)), p = P3(i, l), top = lerp(y0, y1, (k + 1) / 4) + 0.9;
      put("plas", BOX, MX([p[0], (top + y0 - 1) / 2, p[2]], [0, yaw(i), 0], [0.8, top - y0 + 1, L / 4 + 0.05]), PINK);
      put("plas", BOX, MX([p[0], top + 0.06, p[2]], [0, yaw(i), 0], [1.05, 0.16, L / 4 + 0.1]), WHITE);
      solB(p[0], p[2], 0.4, L / 8, yaw(i), y0 - 3, top);
    }
    for (let i = a1; i < a2; i += 4) {
      const m = i + 2, p = P3(m, l1), b = P3(m, l0), c = P3(m, mid), ry = yaw(m) - PI / 2, y = Y[m], k = new K([p[0], y - 0.25, p[2]], ry);
      k.put("plas", archWall(6.06, h - 0.2, 4.7, 2.7, 0.7), [0, 0, 0], PINK);
      k.put("plas", archRing(4.7, 2.7, 0.34, 0.2), [0, 0, 0.42], WHITE);
      k.put("plas", BOX, [0, h - 0.05, 0.35], WHITE, [0.35, 0, 0], [6.1, 0.14, 1.2]);
      put("facP", facBox(6, h - 0.3, 0.5), MX([b[0], y + h / 2 - 0.3, b[2]], [0, ry, 0]));
      solB(b[0], b[2], 3.05, 0.5, ry, y - 4, y + h - 0.6);
      put("pave", BOX, MX([c[0], y + h - 0.27, c[2]], [-SL[m], yaw(m), 0], [wd + 0.9, 0.5, 6.12]), "#d8c8ba");
      for (const j of [i, i + 4]) {
        if (j == i + 4 && j < a2) continue;
        for (const l of [l1]) {
          const e3 = P3(j, l);
          solC(e3[0], e3[2], 0.72, y - 4, y + h - 0.6);
          put("plas", COL, MX([e3[0] + DZ[j] * -0.45, y - 0.2, e3[2] + DX[j] * 0.45], [0, 0, 0], [2.4, 2.9, 2.4]), WHITE);
        }
      }
      const kk = new K([P3(m, l0 + 1.9)[0], y, P3(m, l0 + 1.9)[2]], ry);
      if (i > a1) stall(kk, 0, 0, r);
      if (i % 8 == 3 || r() < 0.3) {
        const e3 = P3(m, l1 - 1.6 - r() * 2);
        setOut(r.pick(["pots", "crates", "gulal"]), [e3[0], gy(e3[0], e3[2]), e3[2]], r() * 6, r);
      }
      const e = P3(m, l1 - 0.7, h), e2 = P3(m, l0 + 0.9, h);
      piece("plant", [e[0], e[1] + 0.45, e[2]], r() * 6, { c: r.pick(["#e0205c", "#ff8a1a", "#f7f0e0", "#d040a0"]) });
      piece("plant", [e2[0], e2[1] + 0.45, e2[2]], r() * 6, { c: "#e0205c" });
      if ((i - a1) % 12 == 4) {
        const u = P3(m, mid + r.r(-2.6, 2.6), h);
        setOut(r.pick(["pots", "shade", "crates", "hay"]), u, r() * 6, r);
      }
    }
    {
      const j = a2 - 2, p = P3(j, mid, h + 0.55), b = brocade("#0d6f78", "#b0123c", 512, 384);
      const c = new T.Mesh(new T.PlaneGeometry(4.6, 5.4).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: b.map, roughnessMap: b.pbr, metalnessMap: b.pbr, metalness: 0.6, roughness: 1 }));
      c.position.set(p[0] + DX[j] * 0.4, p[1] + 0.07, p[2] + DZ[j] * 0.4);
      c.rotation.set(-0.2, yaw(j), 0, "YXZ");
      c.receiveShadow = true;
      scene.add(c);
      put("stone", BOX, MX([p[0] + DX[j] * 0.4, p[1] - 0.18, p[2] + DZ[j] * 0.4], [-0.2, yaw(j), 0], [wd, 0.5, 5.6]), "#f2dcc6");
    }
    for (const l of [l1, l0]) {
      const e = P3(a2, l), y = Y[a2];
      put("plas", CY(1.1, 1.25, h + 1.6, 8), MX([e[0], y + h / 2 + 0.4, e[2]]), PINK);
      solC(e[0], e[2], 1.2, y - 4, y + h - 0.2);
      chhatri(new K([e[0], y + h + 1.1, e[2]]), 0.9, PINK);
    }
    ROUTES.push({ n: "roof", a: 2, pts: [P3(10, -9.5), P3(a0 - 1, mid + 1), P3(a1, mid), P3(54, mid), P3(a2 - 1, mid), P3(a2 + 15, -13)] });
  }
  {
    const ry = atan2(8, 91), kz = (z) => new K([S1.x(z), 0, z], ry), A = kz(-133);
    A.m.setPosition(S1.x(-133), S1.lo - 0.2, -133);
    A.put("plas", archWall(18.6, 13, 11.4, 4.6, 3), [0, 0, 0], PINK);
    for (const s of [-1, 1]) {
      A.put("plas", archRing(11.4, 4.6, 0.6, 0.3), [0, 0, s * 1.6], WHITE);
      kB(A, s * 7.55, 0, 1.75, 1.6, -6, 13);
      A.put("facP", facBox(16, 2.6, 0.4), [0, 11.4, s * 1.5]);
      chhatri(A.sub([s * 7.4, 13.3, 0]), 1.3, PINK);
    }
    merlons(A, 18, [0, 13.1, 0], 0, PINK);
    chhatri(A.sub([0, 13.3, 0]), 1.9, PINK, 8, WHITE);
    const f = kz(-116.5);
    f.put("pave", BOX, [0, S1.lo - 0.45, 0], "#fff", [0, 0, 0], [12.5, 1, 50]);
    plat(f, 0, 0, 6.2, 25, () => S1.lo + 0.05);
    for (let j = 0; j < 5; j++) for (const s of [-1, 1]) {
      const z = -118 + j * 5.6, k = new K([S1.x(z) + s * 6.1, S1.lo, z], ry - s * PI / 2);
      if (!(j == 2 && s > 0)) stall(k, 0, 0, r);
    }
    [["pots", -1.6, -127], ["crates", 2.2, -121], ["gulal", -0.4, -113], ["cart", 1.9, -104], ["pots", -2.6, -98], ["shade", 3, -94]].forEach(([n2, x, z]) => setOut(n2, [S1.x(z) + x, S1.lo + 0.05, z], r() * 6, r));
    for (let j = 0; j < 5; j++) {
      const z = -120 + j * 6.4, g = new T.PlaneGeometry(12.5, 3.6, 8, 4).rotateX(-PI / 2), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, -0.9 * (1 - (p.getX(i) / 6.25) ** 2) * 0.9 + 0.25 * sin(p.getZ(i) * 2));
      g.computeVertexNormals();
      put("cloth", g, MX([S1.x(z), S1.lo + 10.4, z], [0, ry, 0]), FAB[j * 3 % 8]);
      for (const s of [-1, 1]) {
        put("wood", CY(0.09, 0.12, 10.6, 7), MX([S1.x(z) + s * 6.3, S1.lo + 5.2, z]), W0);
        solC(S1.x(z) + s * 6.3, z, 0.12, 0, 12, "pole");
      }
    }
    const n = 38, zl = S1.z2 - S1.z1, st = kz((S1.z1 + S1.z2) / 2);
    for (let k = 0; k < n; k++) {
      const z = S1.z1 + (k + 0.5) / n * zl, top = s1h(S1.z1 + (k + 1) / n * zl);
      kz(z).put("stone", BOX, [0, top - 1.6, 0], k % 2 ? "#fff" : "#f0dcc4", [0, 0, 0], [10.4, 3.2, zl / n + 0.04]);
    }
    plat(st, 0, 0, 5.2, zl / 2, (x, z) => s1h((S1.z1 + S1.z2) / 2 + z * cos(ry)), { k: "stairs" });
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) {
      const z = S1.z1 + (k + 0.5) / 6 * zl, t = s1h(S1.z1 + (k + 1) / 6 * zl) + 1.2, q_ = kz(z);
      q_.put("stone", BOX, [s * 5.7, t - 3.4, 0], "#f3dec2", [0, 0, 0], [1.1, 6.8, zl / 6 + 0.05]);
      q_.put("stone", BOX, [s * 5.7, t + 0.1, 0], "#fff", [0, 0, 0], [1.4, 0.25, zl / 6 + 0.1]);
      kB(q_, s * 5.7, 0, 0.55, zl / 12, t - 9, t);
    }
    const T1 = kz(-51.5), len = 13;
    T1.put("stone", BOX, [0, S1.hi - 10.3, 0], "#fff", [0, 0, 0], [13, 20, len]);
    T1.put("pave", BOX, [0, S1.hi - 0.2, 0], "#fff", [0, 0, 0], [13.2, 0.5, len + 0.2]);
    const lp = (z) => z > 2 ? 1.3 * ((z - 2) / 4.5) ** 1.35 : 0;
    plat(T1, 0, 0, 6.5, len / 2, (x, z) => S1.hi + 0.05 + lp(z), { k: "stone" });
    T1.put("stone", BOX, [0, S1.hi + 0.42, 4.2], "#f3dec2", [-0.28, 0, 0], [8, 0.8, 5.2]);
    {
      const b = brocade("#b0123c", "#0d6f78", 512, 384), c = new T.Mesh(new T.PlaneGeometry(5.6, 5.1).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: b.map, roughnessMap: b.pbr, metalnessMap: b.pbr, metalness: 0.6, roughness: 1 }));
      const p = kPos(T1, 0, S1.hi + 0.86, 4.1);
      c.position.copy(p);
      c.rotation.set(-0.28, ry, 0, "YXZ");
      c.receiveShadow = true;
      scene.add(c);
    }
    for (const s of [-1, 1]) {
      const p = kPos(T1, s * 8.6, 0, 0);
      bastion(p.x, p.z, 6, S1.hi - 1, 3.4, 1);
      const e = kPos(T1, s * 4.6, S1.hi + 0.1, -3);
      setOut(s > 0 ? "pots" : "crates", [e.x, e.y, e.z], r() * 6, r);
    }
    ROUTES.push({ n: "fort", a: 8, pts: [P3(17, -6.5), P3(27, -3), [43.8, 0, -139], [45, 0, -118], [48.2, 0, -94], [49.7, 0, -75], [51.3, 0, -55], [52.4, 0, -44], [56.5, 0, -4], P3(274, -1)] });
  }
  {
    const k = new K([CS.x, 0, CS.z], CS.ry), by = (z) => lerp(5.4, 1.9, (z + 24) / 48), c = "#fff";
    for (const s of [-1, 1]) {
      for (let j = -2; j <= 2; j++) {
        const z2 = j * 7.6, y = by(z2);
        k.put("stone", BOX, [s * CS.hw, y + 2.4, z2], c, [0, 0, 0], [1.6, 10, 7.7]);
        merlons(k, 7.6, [s * CS.hw, y + 7.3, z2], PI / 2, "#fff", 1.1, "stone");
        kB(k, s * CS.hw, z2, 0.8, 3.85, y - 6, y + 7.5);
      }
      const z = s * CS.hl, g = k.sub([0, by(z) - 0.3, z]);
      g.put("stone", archWall(30, 10.5, 10, 4.4, 3), [0, 0, 0], c);
      for (const e of [-1, 1]) {
        g.put("plas", archRing(10, 4.4, 0.6, 0.3), [0, 0, e * 1.6], WHITE);
        kB(g, e * 10, 0, 5, 1.5, -6, 10.5);
        const p = kPos(g, e * 15, 0, 0);
        bastion(p.x, p.z, by(z) - 1, 12.5, 2.9, 1);
      }
      merlons(g, 28, [0, 10.5, 0], 0, "#fff", 1.1, "stone");
      chhatri(g.sub([0, 10.6, 0]), 2.2, GOLDS, 8, WHITE);
    }
    for (const s of [-1, 1]) for (let j = -1; j <= 1; j++) stall(new K([kPos(k, s * 10.6, 0, j * 8.5).x, by(j * 8.5), kPos(k, s * 10.6, 0, j * 8.5).z], CS.ry - s * PI / 2), 0, 0, r);
    [["hay", -3, -13], ["shade", 4.5, -7], ["pots", -2.5, 2], ["gulal", 2, 9], ["hay", 4.5, 14], ["cart", -5, 11]].forEach(([n, x, z]) => {
      const p = kPos(k, x, 0, z);
      setOut(n, [p.x, terrain(p.x, p.z), p.z], r() * 6, r);
    });
    const w = kPos(k, -6.4, 0, -4);
    {
      const o = new K([w.x, terrain(w.x, w.z) - 0.2, w.z]);
      o.put("stone", CY(2, 2.2, 1.4, 8), [0, 0.4, 0], "#f0dcc0");
      chhatri(o.sub([0, 1, 0]), 1.25, GOLDS);
      kC(o, 0, 0, 2.1, -3, 6);
    }
    const pt = (x, z) => {
      const p = kPos(k, x, 0, z);
      return [p.x, 0, p.z];
    };
    ROUTES.push({ n: "sarai", a: 526, pts: [P3(536, 4), pt(0, -26), pt(1, -14), pt(0.5, 0), pt(0, 14), pt(0, 26), P3(612, 3)] });
  }
  for (const [i, l, n] of [[86, -13, "shade"], [90, 13.6, "crates"], [104, -14, "cart"], [118, 13.4, "pots"], [128, -13.6, "hay"], [852, 13.2, "cart"], [866, -13.6, "crates"], [880, 13.4, "shade"], [846, -13.4, "pots"], [258, 13, "hay"], [286, -13.5, "crates"], [640, 14, "shade"], [655, -15, "hay"], [205, 15, "shade"]]) {
    const p = P3(i, l);
    p[1] = gy(p[0], p[2]);
    setOut(n, p, yaw(i) + r() * 6, r);
  }
}
function signs() {
  const a = (i, l, x, d) => {
    const p = P3(i, l);
    p[1] = gy(p[0], p[2]);
    sign(p, yaw(i) + PI, x, d);
  };
  a(15, -13.6, "Rooftops", -1);
  a(20, 13.6, "Fort stairs", 1);
  a(527, 13.5 * -1 * Math.sign(-1) * SAR, "Caravanserai", SAR);
}
const SAR = (near(CS.x, CS.z), q.l > 0 ? 1 : -1);
function palaceSteps(k) {
  const n = 13;
  for (let j = 0; j < n; j++) {
    const top = 3 - (j + 1) * 4.4 / n;
    k.put("stone", BOX, [0, top - 1.5, 17 + (j + 0.5) * 0.8], j % 2 ? "#fff" : "#f0dcc0", [0, 0, 0], [15, 3, 0.82]);
  }
  plat(k, 0, 0, 24, 17, () => 3);
  plat(k, 0, 22.2, 7.5, 5.2, (x, z) => lerp(3, -1.4, (z + 5.2) / 10.4), { k: "stairs" });
  kB(k, 0, 0, 20, 12, 2.4, 17);
  for (const s of [-1, 1]) for (const e of [-1, 1]) kC(k, s * 20, e * 12, 3.4, 2.4, 20);
  const r = rng(9);
  for (const [n_, x] of [["pots", -9], ["shade", 10], ["gulal", -16], ["crates", 16]]) {
    const p = kPos(k, x, 3.02, 14.6);
    setOut(n_, [p.x, p.y, p.z], r() * 6, r);
  }
}
const trunks = [];
function trunk(e, r, k) {
  const p = e[0];
  const o = solC(p[0], p[2], r, p[1] - 2, p[1] + 7 * e[2], k);
  o.s = e[2];
  o.top = p[1] + (k == "palm" ? 10 : 6.4) * e[2];
  trunks.push(o);
}
function rocks(l, r) {
  const o = [];
  for (const e of l) {
    const [p, , s] = e;
    if (s < 0.95) piece("rock", [p[0], terrain(p[0], p[2]) - 0.02, p[2]], r() * 6, { s: s * 1.9, c: r.pick(["#fff", "#e8d0bc", "#d8b8a0"]) });
    else {
      solC(p[0], p[2], s * 0.98, p[1] - 3, p[1] + s * 0.7, "rock");
      o.push(e);
    }
  }
  return o;
}
const RIP = Array.from({ length: 14 }, () => new T.Vector4(0, 0, -99, 0));
let ripI = 0;
function ripple(x, z, a) {
  RIP[ripI].set(x, z, tNow, a);
  ripI = (ripI + 1) % 14;
}
function splash(x, z, a = 1) {
  ripple(x, z, a);
  const n = round((isPhone ? 7 : 16) * a);
  for (let k = 0; k < n; k++) {
    const t = random() * 6.28, s = 1 + random() * 5 * a;
    FX.emit(DROP, x + cos(t) * 0.4, WY + 0.1, z + sin(t) * 0.4, cos(t) * s, 3 + random() * 6 * a, sin(t) * s, 0.09 + random() * 0.11, 0, 0.9, "#e4f6f6", 0.9, 16, 0.4);
  }
  for (let k = 0; k < 4 * a; k++) FX.emit(SMOKE, x + rd(0.8), WY + 0.4, z + rd(0.8), rd(2.5), 2 + random() * 2.5 * a, rd(2.5), 0.9 * a, 1.8, 0.8, "#eef8f8", 0.45);
}
let lakeM;
function lake() {
  const m = lakeM = new T.ShaderMaterial({
    uniforms: { tG: { value: null }, tL: { value: null }, tR: { value: null }, tN: { value: TX_.water_n }, t: G.time, on: { value: 0 }, M: { value: MR.m }, rp: { value: RIP }, fogC: { value: scene.fog.color }, fogD: { value: 0 }, sI: { value: 1 } },
    toneMapped: false,
    vertexShader: "varying vec3 W;varying float z;varying vec4 c,r;uniform mat4 M;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;vec4 v=viewMatrix*w;z=-v.z;gl_Position=projectionMatrix*v;c=gl_Position;r=M*w;}",
    fragmentShader: `varying vec3 W;varying float z;varying vec4 c,r;uniform sampler2D tG,tL,tR,tN;uniform float t,on,fogD,sI;uniform vec3 fogC;uniform vec4 rp[14];
 float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 S=vec3(${SUND.x.toFixed(4)},${SUND.y.toFixed(4)},${SUND.z.toFixed(4)}),V=cameraPosition-W;float D=length(V);V/=D;vec2 s=c.xy/c.w*.5+.5;float z0=texture2D(tL,s).x,th0=max(0.,(z0-z)/z*D);
 vec2 n=(texture2D(tN,W.xz*.041+t*vec2(.010,.017)).xy+texture2D(tN,W.zx*.097-t*vec2(.019,.011)).xy+texture2D(tN,W.xz*.27+t*vec2(-.03,.04)).xy*.7-1.35)*(1.15/(1.+D*.010));float ring=0.;
 for(int i=0;i<14;i++){float a=t-rp[i].z;if(a>4.)continue;vec2 d=W.xz-rp[i].xy;float l=length(d),q=l-a*3.4-.4,w=exp(-q*q*.9)*exp(-a*.95)*rp[i].w;n+=d/max(l,.1)*sin(q*4.2)*w*.75;ring+=w*(.5+.5*cos(q*4.2));}
 float sh=clamp(th0*V.y*1.6,0.,1.);n*=.35+.65*sh;vec3 N=normalize(vec3(n.x*.62,1.,n.y*.62));vec2 s2=s+N.xz*vec2(.05,.07)*sh/(1.+D*.03);float z1=texture2D(tL,s2).x;if(z1<z){s2=s;z1=z0;}float th=max(0.,(z1-z)/z*D),dep=th*max(V.y,.12);
 vec3 ab=exp(-(th*.55+dep*.5)*vec3(.46,.135,.12)),col=texture2D(tG,s2).rgb*ab+vec3(.018,.115,.105)*sI*(1.-ab);
 float fr=.045+.955*pow(1.-max(dot(N,V),0.),4.6);vec2 ru=r.xy/r.w+N.xz*vec2(.075,-.13);vec3 rf=on>.5?texture2D(tR,clamp(ru,.002,.998)).rgb:mix(fogC*1.1,vec3(.30,.48,.72),clamp(reflect(-V,N).y*1.6,0.,1.));col=mix(col,rf,clamp(fr,0.,.96));
 vec2 fn=(texture2D(tN,W.xz*.6+t*vec2(.05,.03)).xy+texture2D(tN,W.zx*.9-t*vec2(.04,.06)).xy-1.);vec3 N2=normalize(vec3(n.x*.62+fn.x*.7,1.,n.y*.62+fn.y*.7)),Hh=normalize(V+S);col+=vec3(1.,.74,.42)*sI*(pow(max(dot(N2,Hh),0.),1400.)*38.+pow(max(dot(N,Hh),0.),160.)*1.1);
 float fo=vn(W.xz*2.6+t*.25)*.6+vn(W.xz*6.7-t*.4)*.4;float edge=smoothstep(.055,.0,dep+.022*sin(t*1.3+W.x*.35+W.z*.2)-.008)*smoothstep(.46,.72,fo)*.6+smoothstep(.45,1.1,ring)*smoothstep(.45,.7,fo)*.8;col=mix(col,vec3(1.,.93,.82)*1.15*sI,clamp(edge,0.,.85));
 float k=1.-exp(-pow(D*fogD,1.25));vec3 fc=fogC*(1.+vec3(.75,.42,.08)*pow(max(dot(-V,S),0.),5.));gl_FragColor=vec4(mix(col,fc,k),1.);}`
  });
  const w = new T.Mesh(new T.CircleGeometry(LK.r + 42, 72).rotateX(-PI / 2), m);
  w.position.set(LK.x, WY, LK.z);
  w.layers.set(WET);
  w.renderOrder = -1;
  w.frustumCulled = true;
  w.onBeforeRender = () => {
    G.sea = 6;
    const u = m.uniforms;
    u.tG.value = post.grab.texture;
    u.tL.value = post.linT.texture;
    u.tR.value = post.refl.texture;
    u.on.value = MR.on ? 1 : 0;
    u.fogC.value = scene.fog.color;
    u.fogD.value = scene.fog.density;
    u.sI.value = sun.intensity / 6;
    m.uniformsNeedUpdate = true;
  };
  scene.add(w);
  MR.y = WY;
  const fr = new T.Frustum(), pm = new T.Matrix4(), sp = new T.Sphere(V(LK.x, WY, LK.z), LK.r + 38);
  MR.near = () => {
    if (hypot(cam.position.x - LK.x, cam.position.z - LK.z) > LK.r + (isPhone ? 90 : 210) || cam.position.y < WY) return false;
    fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    return fr.intersectsSphere(sp);
  };
  MR.pre = (c) => world.sky.position.copy(c.position);
  MR.post = () => world.sky.position.copy(cam.position);
}
function crowdUp(r) {
  var _a, _b;
  const cm = tintMat({ roughness: 0.88 });
  {
    const f = cm.onBeforeCompile;
    cm.onBeforeCompile = (s) => {
      f(s);
      s.uniforms.uTm = G.time;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTm;varying vec3 vOP;varying float vMk;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP=position;vMk=aM;float ph=float(gl_InstanceID)*2.39;transformed.y+=pow(abs(sin(uTm*3.4+ph)),2.)*.13*step(0.,sin(uTm*.35+ph*1.7)+.55);transformed.x+=.04*transformed.y*sin(uTm*2.6+ph);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOP;varying float vMk;").replace("#include <map_fragment>", `{float a=atan(vOP.x,vOP.z)*5.;vec2 g=vec2(a*1.6,vOP.y*15.);vec2 c=fract(g+vec2(.5*mod(floor(g.y),2.),0.))-.5;float m=smoothstep(.26,.18,length(c)*(1.+.35*sin(atan(c.x,c.y)*5.)))*step(.5,vMk);float bd=(smoothstep(.02,.0,abs(vOP.y-.07)-.035)+smoothstep(.01,.0,abs(vOP.y-.15)-.008))*step(.5,vMk);diffuseColor.rgb*=1.+m*.85;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.3,.85,.3),bd*.8);float fold=.86+.14*sin(atan(vOP.x,vOP.z)*13.+vOP.y*4.);diffuseColor.rgb*=mix(1.,fold,smoothstep(1.25,.9,vOP.y));}`);
    };
    cm.customProgramCacheKey = () => "crowd2";
  }
  const TN = ["#ff8a14", "#e0205c", "#ffd02a", "#18a89a", "#c8142d", "#8a35b8", "#ff5a2a", "#f7f0e0", "#2a6fd0", "#e84a9a", "#2c9a4a"];
  const add = (p, ry, w = r() < 0.5 ? 1 : 0, far = 0) => {
    people.push({ x: p[0], y: p[1], z: p[2], ry, s: r.r(1, 1.2), w, far, c: r.pick(TN), h: [p[0], p[1], p[2], ry], m: 0, t: 0, vx: 0, vz: 0, vy: 0, dy: 0 });
  }, who = (i, l, far) => {
    const p = P3(i, l);
    p[1] = gy(p[0], p[2]) - 0.02;
    const k = q.i;
    add(p, atan2(X[k] - p[0], Z[k] - p[2]) + r.r(-0.5, 0.5), void 0, far);
  };
  for (const s of [-1, 1]) for (let i = round(0.94 * N); i < N * 1.15; i += isPhone ? 2.4 : 1.35) {
    if (abs(i - N) < 9 || s > 0 && i > N + 22 && i < N + 37) continue;
    who(round(i), s * (HW + 3.3 + r() * 0.6), 0);
    if (r() < 0.5 && !(s < 0 && i > N + BZ.a0 - 1 && i < N + BZ.a2)) who(round(i), s * (HW + 4.3 + r() * 0.5), 1);
  }
  for (const [u, s, n] of [[0.29, 1, 8], [0.315, -1, 9], [0.45, -1, 10], [0.545, 1, 14], [0.57, -1, 10], [0.72, 1, 9], [0.78, 1, 10], [0.86, -1, 12], [0.89, 1, 8]]) for (let j = 0; j < n; j++) who(round(u * N) + floor(j * 0.9), s * (HW + 5 + r() * 3), 1);
  for (let j = 0; j < 16; j++) {
    const z = -128 + j * 2.2, x = S1.x(z) + (j % 2 ? 1 : -1) * (3 + r() * 0.8);
    add([x, S1.lo + 0.05, z], r() * 6);
  }
  for (let j = 0; j < 12; j++) {
    const a = r() * 6.28, x = CS.x + cos(a) * 8, z = CS.z + sin(a) * 8;
    add([x, terrain(x, z), z], r() * 6);
  }
  for (let j = 0; j < 12; j++) {
    const i = BZ.a1 + 3 + j * 3, p = P3(i, BZ.l0 + 4.2 + r(), BZ.h);
    add([p[0], p[1] + 0.02, p[2]], yaw(i) - PI / 2 + r.r(-1, 1));
    const e = P3(i, BZ.l0 + 4 + r() * 1.2);
    add([e[0], Y[i], e[2]], r() * 6);
  }
  arenaCrowd(add, r);
  const B = {};
  for (const p of people) ((_b = B[_a = p.w + "|" + p.far + "|" + floor(p.x / 110) + "|" + floor(p.z / 110)]) != null ? _b : B[_a] = []).push(p);
  for (const k in B) {
    const [w, f] = k.split("|"), l = B[k], I = new T.InstancedMesh(geo(+w ? "woman" : "man", +f), cm, l.length);
    l.forEach((p, i) => {
      p.I = I;
      p.i = i;
      pWho(p);
      I.setColorAt(i, _col.set(p.c));
    });
    I.castShadow = I.receiveShadow = true;
    I.computeBoundingSphere();
    I.boundingSphere.radius += 14;
    SMALL.push(I);
    scene.add(I);
    CROWD.push({ I, w: +w ? "woman" : "man", f: +f, l: +f });
  }
}
const CROWD = [];
let crT = 0;
function crowdLod(dt) {
  if ((crT -= dt) > 0) return;
  crT = 0.25;
  for (const c of CROWD) {
    const s = c.I.boundingSphere, d = hypot(s.center.x - cam.position.x, s.center.z - cam.position.z) - (s.radius - 14) * 0.6, l = VIEW || PADS.split ? 1 : d > 95 ? 2 : d > 38 || isPhone && d > 20 ? 1 : c.f;
    if (l != c.l) {
      c.l = l;
      c.I.geometry = geo(c.w, l);
    }
  }
}
const pWho = (p) => {
  p.I.setMatrixAt(p.i, _m4.compose(PV.set(p.x, p.y + p.dy, p.z), PQ.setFromEuler(_e.set(p.m == 1 ? 0.35 : 0, p.ry, 0)), PS.set(p.s, p.s, p.s)));
  p.I.instanceMatrix.needsUpdate = true;
};
let shT = 0;
function stepPeople(dt, walk) {
  for (const p of people) {
    let act = p.m > 0;
    for (const e of walk) {
      const dx = p.x - e.x, dz = p.z - e.z, d2 = dx * dx + dz * dz;
      if (d2 > 300 || abs(p.y - e.y) > 3.4) continue;
      const s = sin(e.ph), c = cos(e.ph), f = dx * s + dz * c, l = -dx * c + dz * s, rch = 3 + e.v * 0.52;
      if (f > -2.5 && f < rch && abs(l) < 3.5 && e.v > 2) {
        const g2 = l > 0 ? 1 : -1;
        if (p.m != 1) {
          p.m = 1;
          p.vy = 3.2 + random() * 2;
          if (e == me && tNow - shT > 0.25) {
            shT = tNow;
            tone(700 + random() * 500, 1100 + random() * 500, 0.16, 0.05, "triangle");
          }
        }
        p.t = 1.6 + random() * 2.4;
        const k = 8.5 + e.v * 0.12;
        p.vx = -c * g2 * k;
        p.vz = s * g2 * k;
        act = true;
      }
      const d = sqrt(d2);
      if (d < 2.5) {
        const n = d || 1;
        p.x = e.x + dx / n * 2.5;
        p.z = e.z + dz / n * 2.5;
        if (p.m == 0) {
          p.m = 1;
          p.t = 2;
          p.vx = dx / n * 5;
          p.vz = dz / n * 5;
          p.vy = 2.5;
        }
        act = true;
      }
    }
    if (!act) continue;
    if (p.m == 1) {
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.vy -= 16 * dt;
      p.dy = max(0, p.dy + p.vy * dt);
      const f = exp(-2.4 * dt);
      p.vx *= f;
      p.vz *= f;
      if (hypot(p.vx, p.vz) > 0.8) p.ry = atan2(p.vx, p.vz);
      if (p.dy == 0 && hypot(p.vx, p.vz) < 1) {
        p.m = 2;
        p.ry += PI * (random() < 0.5 ? 0.6 : -0.6);
      }
    } else if (p.m == 2) {
      if ((p.t -= dt) < 0) p.m = 3;
    } else if (p.m == 3) {
      const dx = p.h[0] - p.x, dz = p.h[2] - p.z, d = hypot(dx, dz), k = min(d, 2.3 * dt);
      if (d < 0.12) {
        p.x = p.h[0];
        p.z = p.h[2];
        p.ry = p.h[3];
        p.m = 0;
      } else {
        p.x += dx / d * k;
        p.z += dz / d * k;
        p.ry = atan2(dx, dz);
        p.dy = 0.06 * abs(sin(tNow * 9 + p.i));
      }
    }
    const h = resolve(p.x, p.z, p.y, 0.3, 1.7);
    if (h.n) {
      p.x = h.px;
      p.z = h.pz;
    }
    const g = floorAt(p.x, p.z, p.y + 0.3);
    p.y = g.h > p.y + 1.2 ? p.y : max(g.h, p.y - 9 * dt);
    if (p.y < WY - 0.6) p.y = WY - 0.6;
    pWho(p);
  }
}
function resetPeople() {
  for (const p of people) if (p.m || p.x != p.h[0]) {
    [p.x, p.y, p.z, p.ry] = p.h;
    p.m = 0;
    p.dy = 0;
    pWho(p);
  }
}
const PRN = isPhone ? 160 : 620;
let prints, prI = 0;
function printsUp() {
  const t = canvasTex(128, 128, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 128, 128);
    const g = c.createRadialGradient(64, 64, 6, 64, 64, 60);
    g.addColorStop(0, "#8f7a68");
    g.addColorStop(0.62, "#8a7462");
    g.addColorStop(0.78, "#b8a594");
    g.addColorStop(0.86, "#fff");
    g.addColorStop(1, "#fff");
    c.fillStyle = g;
    c.beginPath();
    c.arc(64, 64, 60, 0, 7);
    c.fill();
    c.fillStyle = "#77604f";
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.ellipse(64 + sin(i * 0.42) * 47, 64 - cos(i * 0.42) * 47, 8, 6, i * 0.42, 0, 7);
      c.fill();
    }
  });
  prints = new T.InstancedMesh(new T.PlaneGeometry(0.78, 0.78).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: t, blending: T.MultiplyBlending, transparent: true, depthWrite: false, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), PRN);
  prints.frustumCulled = false;
  prints.layers.set(FINE);
  prints.renderOrder = 1;
  for (let i = 0; i < PRN; i++) prints.setMatrixAt(i, _m4.makeScale(0, 0, 0));
  scene.add(prints);
}
const _up = V(0, 1, 0), _nv = V();
function footprint(x, z, ry) {
  const h = terrain(x, z), y = max(h, floorAt(x, z, h + 0.8).h);
  _nv.set(terrain(x - 0.4, z) - terrain(x + 0.4, z), 0.8, terrain(x, z - 0.4) - terrain(x, z + 0.4)).normalize();
  PQ.setFromUnitVectors(_up, _nv);
  prints.setMatrixAt(prI, _m4.compose(PV.set(x, y + 0.04, z), PQ.multiply(_qq.setFromAxisAngle(_up, ry)), PS.set(1, 1, 1)));
  prI = (prI + 1) % PRN;
  prints.instanceMatrix.needsUpdate = true;
}
function sign(p, ry, text, dir) {
  const t = canvasTex(512, 200, (c, w, h) => {
    c.fillStyle = "#8a5a34";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(50,25,10,${random() * 0.16})`;
      c.fillRect(0, random() * h, w, 1 + random() * 3);
    }
    c.strokeStyle = "#ffc53a";
    c.lineWidth = 9;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#ffe9bd";
    c.font = '66px "Rozha One",Georgia,serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, w / 2 + (dir > 0 ? -32 : 32), h / 2 + 4, 340);
    const x = dir > 0 ? w - 66 : 66;
    c.beginPath();
    c.moveTo(x - 26 * dir, h / 2 - 44);
    c.lineTo(x + 30 * dir, h / 2);
    c.lineTo(x - 26 * dir, h / 2 + 44);
    c.closePath();
    c.fillStyle = "#ff4f7d";
    c.fill();
  }), g = new T.Group(), b = new T.Mesh(new T.BoxGeometry(3.6, 1.4, 0.12), [0, 1, 2, 3].map(() => new T.MeshStandardMaterial({ color: "#7a4c2a" })).concat([new T.MeshStandardMaterial({ map: t, roughness: 0.8, emissive: "#fff", emissiveMap: t, emissiveIntensity: 0.1 }), new T.MeshStandardMaterial({ color: "#7a4c2a" })]));
  b.position.y = 4.3;
  b.castShadow = true;
  g.add(b);
  for (const s of [-1, 1]) {
    const o = new T.Mesh(CY(0.08, 0.1, 5, 7), new T.MeshStandardMaterial({ color: "#6d4022" }));
    o.position.set(s * 1.5, 2.4, -0.1);
    o.castShadow = true;
    g.add(o);
  }
  g.position.set(...p);
  g.rotation.y = ry;
  scene.add(g);
}
