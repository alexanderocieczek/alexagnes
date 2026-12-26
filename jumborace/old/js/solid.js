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
const SOL = [], SG = /* @__PURE__ */ new Map(), PLAT = [], PLG = /* @__PURE__ */ new Map(), SC = 12, STEP = 1.3;
const gk = (i, j) => i * 4096 + j, cells = (M_, o, x0, z0, x1, z1, c) => {
  for (let i = floor(x0 / c); i <= floor(x1 / c); i++) for (let j = floor(z0 / c); j <= floor(z1 / c); j++) {
    const k = gk(i, j);
    let a = M_.get(k);
    if (!a) M_.set(k, a = []);
    a.push(o);
  }
};
function solC(x, z, r, y0 = -99, y1 = 99, k = "stone") {
  const o = { x, z, r, y0, y1, k };
  SOL.push(o);
  cells(SG, o, x - r - 2, z - r - 2, x + r + 2, z + r + 2, SC);
  return o;
}
function solB(x, z, hw, hd, ry, y0 = -99, y1 = 99, k = "stone") {
  const c = cos(ry), s = sin(ry), ex = abs(c) * hw + abs(s) * hd + 2, ez = abs(s) * hw + abs(c) * hd + 2, o = { x, z, hw, hd, c, s, y0, y1, k };
  SOL.push(o);
  cells(SG, o, x - ex, z - ez, x + ex, z + ez, SC);
  return o;
}
const kPos = (k, x, y, z) => V(x, y, z).applyMatrix4(k.m), kYaw = (k) => atan2(k.m.elements[8], k.m.elements[10]);
const kB = (k, x, z, hw, hd, y0, y1, t) => {
  const p = kPos(k, x, 0, z);
  return solB(p.x, p.z, hw, hd, kYaw(k), p.y + y0, p.y + y1, t);
}, kC = (k, x, z, r, y0, y1, t) => {
  const p = kPos(k, x, 0, z);
  return solC(p.x, p.z, r, p.y + y0, p.y + y1, t);
};
function plat(k, x, z, hw, hd, f, o = {}) {
  const p = kPos(k, x, 0, z), ry = kYaw(k), c = cos(ry), s = sin(ry), ex = abs(c) * hw + abs(s) * hd, ez = abs(s) * hw + abs(c) * hd, q_ = __spreadValues({ x: p.x, z: p.z, hw, hd, c, s, f: (a, b) => p.y + f(a, b), u: -99 }, o);
  if (o.u != null) q_.u = p.y + o.u;
  PLAT.push(q_);
  cells(PLG, q_, p.x - ex, p.z - ez, p.x + ex, p.z + ez, SC);
  return q_;
}
const TPL = [];
const hit_ = { n: 0, x: 0, z: 0, k: "" };
function resolve(x, z, y, r, h) {
  hit_.n = 0;
  const a = SG.get(gk(floor(x / SC), floor(z / SC)));
  hit_.px = x;
  hit_.pz = z;
  if (!a) return hit_;
  for (const o of a) {
    if (y + h < o.y0 || y + STEP > o.y1) continue;
    let nx, nz, d;
    if (o.r) {
      const dx = x - o.x, dz = z - o.z, l = hypot(dx, dz);
      d = o.r + r - l;
      if (d <= 0) continue;
      nx = l ? dx / l : 1;
      nz = l ? dz / l : 0;
    } else {
      const dx = x - o.x, dz = z - o.z, lx = dx * o.c - dz * o.s, lz = dx * o.s + dz * o.c, cx = clamp(lx, -o.hw, o.hw), cz = clamp(lz, -o.hd, o.hd);
      let ax = lx - cx, az = lz - cz, l = hypot(ax, az);
      if (l >= r) continue;
      if (l < 1e-5) {
        const px = o.hw - abs(lx), pz = o.hd - abs(lz);
        if (px < pz) {
          ax = lx < 0 ? -1 : 1;
          az = 0;
          d = px + r;
        } else {
          ax = 0;
          az = lz < 0 ? -1 : 1;
          d = pz + r;
        }
      } else {
        ax /= l;
        az /= l;
        d = r - l;
      }
      nx = ax * o.c + az * o.s;
      nz = -ax * o.s + az * o.c;
    }
    x += nx * d;
    z += nz * d;
    hit_.n++;
    hit_.x = nx;
    hit_.z = nz;
    hit_.k = o.k;
    hit_.o = o;
  }
  hit_.px = x;
  hit_.pz = z;
  return hit_;
}
const fl_ = { h: 0, k: "", roof: 99, blk: false };
function floorAt(x, z, y) {
  near(x, z);
  let h = terrain(x, z);
  const al = abs(q.l);
  if (al < HW + 3) {
    const y0 = Y[q.i] + SL[q.i] * q.t + (al < HW + 0.6 ? 0.1 * (1 - al / (HW + 0.6)) ** 0.6 : -1.2 * (al - HW - 0.6) / 2.4);
    if (y0 > h) h = y0;
  }
  h = max(h, Y[q.i] + SL[q.i] * q.t + rampY(q) - (al < HW ? 0 : 99));
  fl_.k = al < HW + 1 ? "road" : "land";
  fl_.roof = 99;
  fl_.blk = false;
  const t = (v, u, k) => {
    if (v <= y + STEP) {
      if (v > h) {
        h = v;
        fl_.k = k;
      }
    } else if (u < y + 4.7) fl_.blk = true;
    else if (u < fl_.roof) fl_.roof = u;
  };
  for (const p of TPL) {
    const s = (at(q.i - p.a + 20) - 20) * DS + q.t;
    if (s >= 0 && s <= p.len && q.l >= p.l0 && q.l <= p.l1) t(p.f(s, q), p.u ? p.f(s, q) - p.u : -99, p.k);
  }
  const a = PLG.get(gk(floor(x / SC), floor(z / SC)));
  if (a) for (const p of a) {
    const dx = x - p.x, dz = z - p.z, lx = dx * p.c - dz * p.s, lz = dx * p.s + dz * p.c;
    if (abs(lx) <= p.hw && abs(lz) <= p.hd) t(p.f(lx, lz), p.u, p.k || "stone");
  }
  fl_.h = h;
  return fl_;
}
const SMALL = [], PT = {}, PC = [], PG = /* @__PURE__ */ new Map(), PGC = 5, LIVE = [];
let gid = 0;
function pg(parts) {
  const P = [], N_ = [], C = [], M_ = [];
  for (const [g0, p, c, r = [0, 0, 0], s = 1, m = 0] of parts) {
    const g = (g0.index ? g0.toNonIndexed() : g0.clone()).applyMatrix4(MX(p, r, s)), a = g.attributes;
    _col.set(c);
    P.push(...a.position.array);
    N_.push(...a.normal.array);
    const vc = a.color;
    for (let i = 0; i < a.position.count; i++) {
      C.push(_col.r * (vc ? vc.getX(i) : 1), _col.g * (vc ? vc.getY(i) : 1), _col.b * (vc ? vc.getZ(i) : 1), 1);
      M_.push(m);
    }
  }
  const o = new T.BufferGeometry();
  o.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  o.setAttribute("normal", new T.Float32BufferAttribute(N_, 3));
  o.setAttribute("color", new T.Float32BufferAttribute(C, 4));
  o.setAttribute("aM", new T.Float32BufferAttribute(M_, 1));
  o.computeBoundingBox();
  return o;
}
function pType(n, geo, o = {}) {
  var _a2, _b, _c, _d, _e;
  const b = geo.boundingBox, c = b.getCenter(V());
  geo.translate(-c.x, -c.y, -c.z);
  const e = b.getSize(V()).multiplyScalar(0.5);
  PT[n] = { n, geo, c, e: [max(0.04, e.x), max(0.04, e.y), max(0.04, e.z)], r: o.ball ? max(e.x, e.y, e.z) : 0, br: e.length(), m: (_a2 = o.m) != null ? _a2 : 1, drag: (_b = o.drag) != null ? _b : 0.1, flap: o.flap || 0, float: (_c = o.float) != null ? _c : 1, rough: (_d = o.rough) != null ? _d : 0.85, metal: o.metal || 0, bump: (_e = o.bump) != null ? _e : 0.28, snd: o.snd || "wood", list: [], free: [], cast: o.cast !== false };
}
const W0 = "#8a5a34", W1 = "#6d4022";
function pieceTypes() {
  const b = (w, h, d) => new T.BoxGeometry(w, h, d), cy = (a, c, h, n = 9) => new T.CylinderGeometry(a, c, h, n), sp = (r, a = 10, c = 7) => new T.SphereGeometry(r, a, c), W = "#fff", iv = "#fbeed2";
  pType("post", pg([[cy(0.05, 0.065, 2.7), [0, 0, 0], W0], [sp(0.09), [0, 1.38, 0], "#e8ad42"]]), { m: 0.6 });
  {
    const g = new T.PlaneGeometry(1, 1, 3, 7).rotateX(-PI / 2), st = [];
    for (let i = 0; i < 8; i++) {
      const h = g.clone(), p = h.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const u = p.getX(j), v = p.getZ(j), x = -1.85 + (i + 0.5 + u) * 3.7 / 8;
        p.setXYZ(j, x, 0.55 * (0.5 - v) - 0.28 - 0.16 * sin((v + 0.5) * PI) * (1 - 0.3 * cos(x * 1.7)) - (v > 0.49 ? 0 : 0), v * 2.7);
      }
      h.computeVertexNormals();
      st.push([h, [0, 0, 0], i % 2 ? iv : W, void 0, 1, i % 2 ? 0 : 1]);
      const s = new T.Shape();
      s.moveTo(-0.23, 0);
      s.lineTo(0.23, 0);
      s.quadraticCurveTo(0.23, -0.32, 0, -0.34);
      s.quadraticCurveTo(-0.23, -0.32, -0.23, 0);
      st.push([new T.ShapeGeometry(s, 5), [-1.85 + (i + 0.5) * 3.7 / 8, -0.28, 1.35], i % 2 ? W : iv, void 0, 1, i % 2 ? 1 : 0]);
    }
    pType("awning", pg(st), { m: 0.35, drag: 2.6, flap: 1, snd: "cloth" });
  }
  pType("plank", pg([[b(3.1, 0.09, 1), [0, 0, 0], W0], [b(0.1, 0.75, 0.9), [-1.35, -0.4, 0], W1], [b(0.1, 0.75, 0.9), [1.35, -0.4, 0], W1]]), { m: 1.6 });
  pType("spice", pg([[cy(0.31, 0.24, 0.3, 12), [0, 0, 0], "#a87a48"], [new T.TorusGeometry(0.31, 0.03, 5, 14).rotateX(PI / 2), [0, 0.15, 0], "#8a5a30"], [new T.ConeGeometry(0.29, 0.4, 14), [0, 0.33, 0], W, void 0, 1, 1]]), { m: 0.8, snd: "soft" });
  pType("orange", pg([[sp(0.13, 9, 7), [0, 0, 0], W, void 0, 1, 1]]), { m: 0.25, ball: 1, bump: 0.45, snd: "soft" });
  pType("melon", pg([[sp(0.24, 12, 8), [0, 0, 0], "#3f7a34", void 0, [1, 1, 1.25]], [sp(0.243, 12, 3), [0, 0, 0], "#a8c860", [0, 0, 0.3], [0.98, 1, 1.22]]]), { m: 0.7, ball: 1, snd: "soft" });
  pType("pot", pg([[potG([[0.42, 0.5, "#f3e2c4"], [0.7, 0.76, "#f3e2c4"]], 10), [0, 0, 0], W]]), { m: 0.9, snd: "pot", float: 0.3 });
  pType("brass", pg([[lathe([[0, 0], [0.2, 0.02], [0.34, 0.16], [0.36, 0.34], [0.24, 0.5], [0.13, 0.58], [0.13, 0.7], [0.22, 0.8], [0.19, 0.81], [0.08, 0.7], [0, 0.7]], 14), [0, 0, 0], "#f0b850"]]), { m: 0.9, rough: 0.24, metal: 0.95, snd: "metal", float: 0 });
  pType("drape", pg([[(() => {
    const g = new T.PlaneGeometry(0.62, 1.9, 6, 8), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.05 * sin(p.getX(i) * 22 + p.getY(i)));
    g.computeVertexNormals();
    return g;
  })(), [0, 0, 0], W, void 0, 1, 1], [b(0.62, 0.1, 0.02), [0, -0.86, 0.02], "#e8b34a"], [b(0.62, 0.05, 0.02), [0, -0.7, 0.02], "#e8b34a"]]), { m: 0.2, drag: 3, flap: 1, snd: "cloth" });
  pType("bale", pg([[b(0.75, 0.2, 0.5), [0, 0, 0], W, void 0, 1, 1], [b(0.76, 0.03, 0.51), [0, 0.03, 0], "#f0d8a0"]]), { m: 0.5, snd: "cloth" });
  pType("crate", pg([[b(0.8, 0.7, 0.8), [0, 0, 0], W1], ...[-1, 1].flatMap((s) => [[b(0.86, 0.12, 0.05), [0, 0.27 * s, 0.42], W0], [b(0.86, 0.12, 0.05), [0, 0.27 * s, -0.42], W0], [b(0.05, 0.12, 0.86), [0.42, 0.27 * s, 0], W0], [b(0.05, 0.12, 0.86), [-0.42, 0.27 * s, 0], W0]])]), { m: 1.4 });
  pType("barrel", pg([[lathe([[0, -0.5], [0.3, -0.5], [0.38, -0.2], [0.4, 0], [0.38, 0.2], [0.3, 0.5], [0, 0.5]], 14), [0, 0, 0], W0], [new T.TorusGeometry(0.385, 0.025, 5, 18).rotateX(PI / 2), [0, 0.2, 0], "#4a4a4a"], [new T.TorusGeometry(0.385, 0.025, 5, 18).rotateX(PI / 2), [0, -0.2, 0], "#4a4a4a"]]), { m: 1.5 });
  pType("hay", pg([[b(1.35, 0.9, 1), [0, 0, 0], "#dcb055"], [b(1.37, 0.05, 1.02), [0, 0.2, 0], "#a8763a"], [b(1.37, 0.05, 1.02), [0, -0.2, 0], "#a8763a"]]), { m: 1.6, snd: "soft" });
  pType("sack", pg([[(() => {
    const g = sp(0.36, 12, 9), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, max(-0.28, p.getY(i) * 1.15));
    g.computeVertexNormals();
    return g;
  })(), [0, 0, 0], "#c8a878"], [cy(0.07, 0.14, 0.16, 8), [0, 0.42, 0], "#b08a58"]]), { m: 1.3, snd: "soft" });
  pType("cart", pg([[b(2.7, 0.14, 1.5), [0, 0, 0], W0], [b(2.7, 0.32, 0.07), [0, 0.2, 0.74], W, void 0, 1, 1], [b(2.7, 0.32, 0.07), [0, 0.2, -0.74], W, void 0, 1, 1], [b(0.07, 0.32, 1.5), [1.33, 0.2, 0], W, void 0, 1, 1], [b(0.07, 0.32, 1.5), [-1.33, 0.2, 0], W, void 0, 1, 1], [b(1.2, 0.08, 0.08), [1.9, 0, 0.5], W1], [b(1.2, 0.08, 0.08), [1.9, 0, -0.5], W1]]), { m: 3 });
  pType("wheel", pg([[new T.TorusGeometry(0.5, 0.065, 7, 22), [0, 0, 0], W1], ...[0, 1, 2, 3].map((i) => [b(0.05, 0.98, 0.05), [0, 0, 0], W0, [0, 0, i * PI / 4]]), [cy(0.1, 0.1, 0.16, 8).rotateX(PI / 2), [0, 0, 0], "#e0205c"]]), { m: 0.9 });
  pType("tray", pg([[cy(0.36, 0.28, 0.1, 14), [0, 0, 0], "#e8b34a"], [new T.ConeGeometry(0.33, 0.5, 14), [0, 0.28, 0], W, void 0, 1, 1]]), { m: 0.6, snd: "metal" });
  pType("parasol", pg([[cy(0.045, 0.055, 3.3), [0, -0.6, 0], W0], ...[...Array(12)].flatMap((_, i) => [[new T.CylinderGeometry(0.06, 1.9, 0.75, 1, 1, true, i * PI / 6, PI / 6 + 0.01), [0, 0.85, 0], i % 2 ? iv : W, void 0, 1, i % 2 ? 0 : 1], [new T.CylinderGeometry(1.9, 1.92, 0.28, 1, 1, true, i * PI / 6, PI / 6 + 0.01), [0, 0.34, 0], i % 2 ? "#e8b34a" : iv]]), [sp(0.1), [0, 1.28, 0], "#e8ad42"]]), { m: 0.9, drag: 1.2, snd: "cloth" });
  pType("cot", pg([[b(2, 0.05, 0.95), [0, 0.02, 0], "#e8d4a8"], [b(2.1, 0.09, 0.09), [0, 0, 0.5], W1], [b(2.1, 0.09, 0.09), [0, 0, -0.5], W1], ...[-1, 1].flatMap((s) => [-1, 1].map((e) => [cy(0.06, 0.05, 0.55, 7), [s * 1, -0.18, e * 0.5], W1]))]), { m: 1.3 });
  pType("stool", pg([[cy(0.3, 0.3, 0.07, 14), [0, 0.2, 0], W, void 0, 1, 1], [cy(0.24, 0.3, 0.4, 9), [0, -0.03, 0], "#b08a58"]]), { m: 0.5 });
  pType("fence", pg([[cy(0.06, 0.08, 1.5, 7), [0, 0, 0], W, void 0, 1, 1], [sp(0.1, 8, 6), [0, 0.8, 0], "#e8ad42"]]), { m: 0.7 });
  {
    const l = [];
    for (let j = 0; j < 18; j++) {
      const t = j / 17 - 0.5;
      l.push([new T.IcosahedronGeometry(0.115, 0), [0, -0.33 + 1.3 * t * t, t * 4.4], j % 9 < 6 ? "#ff8409" : "#ffc820"]);
    }
    pType("rope", pg(l), { m: 0.25, drag: 0.9, snd: "none", cast: false });
  }
  pType("kerb", pg([[(() => {
    const g = b(0.42, 0.52, 1.62);
    return g;
  })(), [0, 0, 0], W, void 0, 1, 1]]), { m: 2.6, snd: "stone", float: 0 });
  {
    const g = new T.IcosahedronGeometry(0.42, 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = V().fromBufferAttribute(p, i), n = 0.75 + 0.5 * fbm(v.x * 4 + 9, v.y * 4 + v.z * 3 + 4, 3);
      p.setXYZ(i, v.x * n * 1.25, v.y * n * 0.85, v.z * n);
    }
    g.computeVertexNormals();
    pType("rock", pg([[g, [0, 0, 0], "#a97b57"]]), { m: 2.4, snd: "stone", float: 0, rough: 0.95 });
  }
  pType("bomb", pg([[b(0.95, 0.7, 0.95), [0, 0, 0], "#c8102e"], [b(0.99, 0.1, 0.99), [0, 0.22, 0], "#ffc531"], [b(0.99, 0.1, 0.99), [0, -0.22, 0], "#ffc531"], ...[-0.26, 0, 0.26].flatMap((x, i) => [-0.2, 0.2].map((z, j) => [cy(0.09, 0.09, 0.6, 8), [x, 0.6, z], ["#1f5fb8", "#ffc531", "#12a06a"][(i + j) % 3]])), ...[-0.26, 0, 0.26].flatMap((x) => [-0.2, 0.2].map((z) => [new T.ConeGeometry(0.13, 0.22, 8), [x, 1, z], "#ff3d6e"]))]), { m: 1.2 });
  pType("coconut", pg([[sp(0.17, 9, 7), [0, 0, 0], "#6a7a2a"]]), { m: 0.5, ball: 1, snd: "soft" });
  pType("plant", pg([[cy(0.3, 0.2, 0.45, 12), [0, -0.2, 0], "#b5532c"], [new T.TorusGeometry(0.3, 0.035, 5, 14).rotateX(PI / 2), [0, 0.02, 0], "#c76a3c"], ...[...Array(16)].map((_, i) => {
    const a = i * 2.4, r = 0.12 + 0.02 * i;
    return [sp(0.13, 6, 5), [cos(a) * r, 0.2 + 0.3 * (1 - i / 18), sin(a) * r], i % 3 ? "#4a7a2c" : W, void 0, 1, i % 3 ? 0 : 1];
  })]), { m: 0.9, snd: "pot" });
  pType("drumP", pg([[lathe([[0, -0.5], [0.27, -0.5], [0.38, -0.15], [0.38, 0.15], [0.27, 0.5], [0, 0.5]], 14).rotateZ(PI / 2), [0, 0, 0], W, void 0, 1, 1], [cy(0.27, 0.27, 0.02, 14).rotateZ(PI / 2), [0.5, 0, 0], iv], [cy(0.27, 0.27, 0.02, 14).rotateZ(PI / 2), [-0.5, 0, 0], iv]]), { m: 0.8, snd: "drum" });
  pType("tent", pg([...Array(12)].flatMap((_, i) => [[new T.CylinderGeometry(3, 3.2, 2.2, 2, 1, true, i * PI / 6, PI / 6 + 0.02), [0, 1.1, 0], i % 2 ? iv : W, void 0, 1, i % 2 ? 0 : 1], [new T.CylinderGeometry(0.12, 3.7, 1.9, 2, 2, true, i * PI / 6, PI / 6 + 0.02), [0, 3.15, 0], i % 2 ? W : iv, void 0, 1, i % 2 ? 1 : 0]]).concat([[sp(0.2), [0, 4.25, 0], "#e8ad42"]])), { m: 0.5, drag: 2, snd: "cloth" });
}
const PQ = new T.Quaternion(), PV = V(), PS = V();
function piece(n, p, ry = 0, o = {}) {
  const t = PT[n], s = o.s || 1, rq = o.q || new T.Quaternion().setFromEuler(new T.Euler(...typeof ry == "number" ? [0, ry, 0] : ry)), c = t.c.clone().multiplyScalar(s).applyQuaternion(rq), e = { t, s, g: o.g || { id: ++gid, p: [], f: 1 }, x: p[0] + c.x, y: p[1] + c.y, z: p[2] + c.z, q: rq, st: 0, tint: o.c || "#fff", tag: o.tag, age: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, fix: o.fix };
  e.h = [e.x, e.y, e.z, rq.clone()];
  e.g.p.push(e);
  e.g0 = e.g;
  e.slot = -1;
  t.list.push(e);
  PC.push(e);
  pIn(e);
  swD = true;
  return e;
}
function pIn(e) {
  e.ck = gk(floor(e.x / PGC), floor(e.z / PGC));
  let a = PG.get(e.ck);
  if (!a) PG.set(e.ck, a = []);
  a.push(e);
}
function pOut(e) {
  const a = PG.get(e.ck), i = a == null ? void 0 : a.indexOf(e);
  if (i >= 0) {
    a[i] = a[a.length - 1];
    a.pop();
  }
}
let swD = true, swX = 1e9, swZ = 0;
function pWrite(e) {
  var _a2;
  const m = e.t.mesh;
  if (!m || e.slot < 0) return;
  PS.set(e.s, e.s * ((_a2 = e.flat) != null ? _a2 : 1), e.s);
  m.setMatrixAt(e.slot, _m4.compose(PV.set(e.x, e.y, e.z), e.q, PS));
  m.instanceMatrix.needsUpdate = true;
}
function sweep(x, z, fx, fz) {
  var _a2;
  const x0 = x, z0 = z;
  x += fx * 45;
  z += fz * 45;
  if (!swD && hypot(x - swX, z - swZ) < 14) return;
  swD = false;
  swX = x;
  swZ = z;
  for (const n in PT) {
    const t = PT[n], m = t.mesh;
    if (!m) continue;
    const R2 = (n == "kerb" || n == "tent" || n == "awning" ? isPhone ? 120 : 190 : t.br < 0.3 ? isPhone ? 55 : 80 : isPhone ? 85 : 125) ** 2;
    let c = 0;
    t.nc = 0;
    for (let near_ = 1; near_ >= 0; near_--) {
      for (const e of t.list) {
        if (!e) continue;
        const D2 = (e.x - x0) ** 2 + (e.z - z0) ** 2;
        if (near_ ? D2 >= 3600 : D2 < 3600) continue;
        if ((near_ || (e.x - x) ** 2 + (e.z - z) ** 2 < R2) && c < t.cap) {
          e.slot = c++;
          PS.set(e.s, e.s * ((_a2 = e.flat) != null ? _a2 : 1), e.s);
          m.setMatrixAt(e.slot, _m4.compose(PV.set(e.x, e.y, e.z), e.q, PS));
          m.setColorAt(e.slot, _col.set(e.tint));
        } else e.slot = -1;
      }
      if (near_) t.nc = c;
    }
    m.count = c;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
}
function buildPieces(extra = 520) {
  var _a2, _b;
  for (const n in PT) {
    const t = PT[n], cap = t.list.length + ((_b = (_a2 = { kerb: 4, rope: 4, fence: 4, tent: 2, rock: 4 }[n]) != null ? _a2 : { pot: 160, orange: 220, hay: 60, crate: 40, barrel: 40 }[n]) != null ? _b : 70), m = tintMat({ roughness: t.rough, metalness: t.metal, side: T.DoubleSide });
    m.shadowSide = T.DoubleSide;
    if (t.flap) {
      const f = m.onBeforeCompile;
      m.onBeforeCompile = (s) => {
        f(s);
        s.uniforms.uTm = G.time;
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTm;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.y+=.035*sin(uTm*2.3+position.x*2.+instanceMatrix[3].x)*(1.+position.z);transformed.z+=.03*sin(uTm*3.1+position.y*3.+instanceMatrix[3].z);");
      };
      m.customProgramCacheKey = () => "flap";
    }
    const I = t.mesh = new T.InstancedMesh(t.geo, m, cap);
    I.userData.big = n == "tent" || n == "awning";
    I.count = 0;
    I.setColorAt(0, _col.set("#fff"));
    SMALL.push(I);
    I.frustumCulled = false;
    I.castShadow = t.cast;
    I.receiveShadow = true;
    t.cap = cap;
    scene.add(I);
  }
}
function dropTag(tag) {
  for (let i = PC.length - 1; i >= 0; i--) {
    const e = PC[i];
    if (e.tag != tag) continue;
    if (e.st != 1) pOut(e);
    PC.splice(i, 1);
    const l = LIVE.indexOf(e);
    if (l >= 0) LIVE.splice(l, 1);
    const k = e.t.list.indexOf(e);
    e.t.list.splice(k, 1);
  }
  swD = true;
}
function restorePieces() {
  clothClear();
  DEB.clear();
  dropTag("x");
  for (const e of PC) {
    e.g = e.g0;
    e.g.done = 0;
    e.paid = 0;
    e.by = null;
    e.fuse = 0;
    if (e.st == 0 && !e.moved) continue;
    if (e.st != 1) pOut(e);
    [e.x, e.y, e.z] = e.h;
    e.q.copy(e.h[3]);
    e.st = 0;
    e.moved = 0;
    e.flat = 1;
    e.vx = e.vy = e.vz = e.wx = e.wy = e.wz = 0;
    pIn(e);
    pWrite(e);
  }
  LIVE.length = 0;
}
function rebuild(g) {
  g.done = 0;
  clothOf(g);
  for (const e of g.p) {
    const l = LIVE.indexOf(e);
    if (l >= 0) LIVE.splice(l, 1);
    if (e.st != 1) pOut(e);
    [e.x, e.y, e.z] = e.h;
    e.q.copy(e.h[3]);
    e.g = g;
    e.st = 0;
    e.moved = 0;
    e.flat = 1;
    e.paid = 0;
    e.fuse = 0;
    e.by = null;
    e.vx = e.vy = e.vz = e.wx = e.wy = e.wz = 0;
    pIn(e);
    pWrite(e);
  }
}
const BOMBS = [];
let hopP = 0;
function wake(e, vx, vy, vz, w = 4) {
  if (e.st == 1 || e.y < -40) return;
  if (e.t.n == "bomb" && !e.fuse) {
    e.fuse = 0.5;
    BOMBS.push(e);
  }
  if (LIVE.length > (isPhone ? 90 : 230)) {
    const o = LIVE.shift();
    o.st = 2;
    pIn(o);
  }
  pOut(e);
  e.st = 1;
  e.moved = 1;
  e.age = 0;
  e.vx = vx;
  e.vy = vy;
  e.vz = vz;
  if (clothTry(e, vx, vy, vz)) {
    e.y = -60;
    pWrite(e);
    return;
  }
  if (e.t.n == "hay") strawFx(e.x, e.y, e.z, vx, vz, e.y - e.t.e[1] * e.s, 5 + min(12, hypot(vx, vz) * 0.6));
  const k = w / (1 + e.t.m * 0.4);
  e.wx = rd(k);
  e.wy = rd(k);
  e.wz = rd(k);
  LIVE.push(e);
}
const NEARP = [];
function touching(x, z, y, r) {
  NEARP.length = 0;
  for (let i = floor((x - r - 1.5) / PGC); i <= floor((x + r + 1.5) / PGC); i++) for (let j = floor((z - r - 1.5) / PGC); j <= floor((z + r + 1.5) / PGC); j++) {
    const a = PG.get(gk(i, j));
    if (a) for (const e of a) {
      const dx = e.x - x, dz = e.z - z, k = r + (e.t.r || max(e.t.e[0], e.t.e[2]) * 0.82) * e.s;
      if (dx * dx + dz * dz < k * k && e.y - e.t.e[1] * e.s < y + 4.4 && e.y + e.t.e[1] * e.s > y + 0.12) NEARP.push(e);
    }
  }
  return NEARP;
}
const COR = [[-1, -1, -1], [1, -1, -1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, 1, 1], [1, 1, 1]], _a = V(), _dq = new T.Quaternion();
function stepPieces(dt, walkers) {
  var _a2;
  hopP++;
  for (let n = LIVE.length - 1; n >= 0; n--) {
    const e = LIVE[n], t = e.t, m = t.m, ex = t.e[0] * e.s, ey = t.e[1] * e.s, ez = t.e[2] * e.s, I_ = m * (ex * ex + ey * ey + ez * ez) * 0.42 + 0.01;
    e.age += dt;
    const wd = WY - (e.y - ey);
    let g = 20;
    if (wd > 0 && hypot(e.x - LK.x, e.z - LK.z) < LK.r + 42) {
      const k = min(1, wd / (2 * ey));
      g -= 20 * k * (t.float ? 1.35 : 0.6);
      const d = exp(-2.6 * k * dt);
      e.vx *= d;
      e.vz *= d;
      e.vy *= exp(-4 * k * dt);
      e.wx *= d;
      e.wy *= d;
      e.wz *= d;
      if (!e.wetS && e.vy < -3) {
        e.wetS = 1;
        splash(e.x, e.z, 0.6);
      }
    }
    e.vy -= g * dt * tw.g;
    const dr = exp(-t.drag * dt);
    e.vx *= dr;
    e.vy *= t.drag > 1 ? dr : 1;
    e.vz *= dr;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.z += e.vz * dt;
    const wl = hypot(e.wx, e.wy, e.wz);
    if (wl > 1e-4) {
      _dq.setFromAxisAngle(_a.set(e.wx / wl, e.wy / wl, e.wz / wl), min(wl, 22) * dt);
      e.q.premultiply(_dq).normalize();
    }
    const F_ = floorAt(e.x, e.z, e.y - min(ey, ex) * 0.5 + 0.2).h;
    let touch = 0;
    if (t.r) {
      const p = F_ - (e.y - t.r * e.s);
      if (p > 0) {
        e.y += p;
        touch = 1;
        if (e.vy < 0) {
          if (FRAG[t.n] && -e.vy > FRAG[t.n]) {
            shatter1(e);
            continue;
          }
          if (e.vy < -3) knock(e, -e.vy);
          e.vy *= -t.bump;
          if (e.vy < 0.6) e.vy = 0;
        }
        const f = exp(-1.1 * dt);
        e.vx *= f;
        e.vz *= f;
        e.wz = -e.vx / (t.r * e.s);
        e.wx = e.vz / (t.r * e.s);
        e.wy *= 0.95;
      }
    } else {
      let mp = 0, imp = 0;
      for (const c of COR) {
        _a.set(c[0] * ex, c[1] * ey, c[2] * ez).applyQuaternion(e.q);
        const p = F_ - (e.y + _a.y);
        if (p <= 0) continue;
        touch = 1;
        if (p > mp) mp = p;
        const rx = _a.x, ry = _a.y, rz = _a.z, vx = e.vx + e.wy * rz - e.wz * ry, vy = e.vy + e.wz * rx - e.wx * rz, vz = e.vz + e.wx * ry - e.wy * rx;
        if (vy >= 0) continue;
        const j = -(1 + (vy < -2 ? t.bump : 0)) * vy / (1 / m + (rx * rx + rz * rz) / I_) * 0.55, vt = hypot(vx, vz) || 1, jf = min(0.62 * j, vt / (1 / m + (ry * ry + rx * rx) / I_) * 0.5), jx = -vx / vt * jf, jz = -vz / vt * jf;
        imp = max(imp, -vy);
        e.vx += jx / m;
        e.vy += j / m;
        e.vz += jz / m;
        e.wx += (ry * jz - rz * j) / I_;
        e.wy += (rz * jx - rx * jz) / I_;
        e.wz += (rx * j - ry * jx) / I_;
      }
      if (mp > 0) e.y += mp * 0.7;
      if (imp > 3) knock(e, imp);
      const fr = FRAG[t.n];
      if (fr && imp > fr * (e.s < 0.7 ? 0.8 : 1)) {
        shatter1(e);
        continue;
      }
      if (t.n == "hay" && imp > 5 && random() < 0.5) strawFx(e.x, e.y, e.z, e.vx, e.vz, F_, 5);
      if (touch) {
        const d = exp(-2.2 * dt);
        e.wx *= d;
        e.wy *= d;
        e.wz *= d;
      }
    }
    if (e.age > 0.12) {
      const h = resolve(e.x, e.z, e.y - 1, min(0.5, max(ex, ez)), 1.4);
      if (h.n) {
        e.x = h.px;
        e.z = h.pz;
        const d = e.vx * h.x + e.vz * h.z;
        if (d < 0) {
          e.vx -= 1.4 * d * h.x;
          e.vz -= 1.4 * d * h.z;
        }
      }
    }
    for (const w of walkers) {
      const dx = e.x - w.x, dz = e.z - w.z, r = 1.45 * tw.sc + min(0.8, max(ex, ez) * 0.7), d2 = dx * dx + dz * dz;
      if (d2 < r * r && e.y > w.y - 0.3 && e.y < w.y + 4.2 && (e.last != w || e.age > 0.25)) {
        const d = sqrt(d2) || 1, nx = dx / d, nz = dz / d, wx = sin(w.ph) * w.v, wz = cos(w.ph) * w.v, rv = (e.vx - wx) * nx + (e.vz - wz) * nz;
        e.x += nx * (r - d);
        e.z += nz * (r - d);
        if (rv < 0) {
          e.vx -= 1.5 * rv * nx;
          e.vz -= 1.5 * rv * nz;
          e.vy += min(4, -rv * 0.22);
          e.wx += rd(3);
          e.wz += rd(3);
          e.last = w;
        }
      }
    }
    if (e.age < 1.8 && e.age > 0.04 && (n + hopP) % 3 == 0 && e.vx * e.vx + e.vz * e.vz + e.vy * e.vy > 24) for (const o of [...touching(e.x, e.z, e.y - 2.2, 0.2)]) {
      if (o == e || o.st == 1 || o.t.n == "kerb") continue;
      const k = 0.62 / (1 + o.t.m * 0.3);
      wake(o, e.vx * k + rd(1.5), 1.5 + random() * 2.5, e.vz * k + rd(1.5), 6);
      credit(o, e.by);
      e.vx *= 0.8;
      e.vz *= 0.8;
      const g2 = o.g;
      if (g2.f && g2.p.length > 3) {
        for (const u of g2.p) if (u.st != 1 && random() < 0.5 && abs(u.y - o.y) < 1.4) {
          wake(u, e.vx * k * 0.4 + rd(1.5), random() * 2, e.vz * k * 0.4 + rd(1.5), 3);
          credit(u, e.by);
        }
      }
    }
    if (t.n == "tent" || t.n == "awning" && e.flat < 1) {
      e.flat = max(0.14, ((_a2 = e.flat) != null ? _a2 : 1) - dt * 1.9);
      e.wx = e.wz = 0;
      e.q.setFromAxisAngle(_a.set(0, 1, 0), 0);
    }
    pWrite(e);
    const sp = e.vx * e.vx + e.vy * e.vy + e.vz * e.vz;
    if (touch && sp < 0.14 && e.wx * e.wx + e.wz * e.wz < 0.5) e.cal = (e.cal || 0) + dt;
    else e.cal = 0;
    if (e.cal > 0.5 || e.age > 11) {
      e.st = 2;
      e.cal = 0;
      e.vx = e.vy = e.vz = 0;
      e.g = { id: ++gid, p: [e], f: 1, done: 1 };
      LIVE.splice(n, 1);
      pIn(e);
    }
  }
}
let kT = 0;
function knock(e, v) {
  if (tNow - kT < 0.035 || (e.x - me.x) ** 2 + (e.z - me.z) ** 2 > 1600) return;
  kT = tNow;
  const a = min(1, v / 14), s = e.t.snd;
  if (s == "wood") {
    tone(210 + random() * 120, 120, 0.07, 0.2 * a, "triangle");
    hiss(0.04, 0.16 * a, 900);
  } else if (s == "pot") {
    tone(700 + random() * 500, 420, 0.08, 0.14 * a, "triangle");
    hiss(0.05, 0.14 * a, 2600);
  } else if (s == "metal") {
    for (const k of [1, 2.41, 3.9]) tone(620 * k + random() * 40, 600 * k, 0.35, 0.05 * a, "sine");
  } else if (s == "stone") {
    tone(130, 70, 0.08, 0.24 * a);
    hiss(0.05, 0.2 * a, 500);
  } else if (s == "drum") dha(0, a);
  else if (s == "soft") tone(110, 60, 0.06, 0.14 * a);
}
