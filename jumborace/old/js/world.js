const HW = 10, curve = new T.CatmullRomCurve3([[0, -150], [85, -152], [160, -125], [185, -60], [138, -14], [76, -2], [62, 46], [118, 78], [172, 112], [148, 172], [62, 184], [-14, 148], [-54, 94], [-112, 104], [-176, 72], [-190, 0], [-138, -42], [-126, -98], [-78, -144]].map((p) => V(p[0], 0, p[1])), true, "centripetal");
curve.arcLengthDivisions = 3e3;
const N = 900, LEN = curve.getLength(), DS = LEN / N, F = () => new Float32Array(N), X = F(), Z = F(), Y = F(), DX = F(), DZ = F(), CV = F(), SL = F(), CT = F(), NR = F(), DES = F();
curve.getSpacedPoints(N).slice(0, N).forEach((p, i) => {
  X[i] = p.x;
  Z[i] = p.z;
  const u = i / N * 2 * PI;
  Y[i] = 4.4 * sin(u * 2 + 0.9) + 2.4 * sin(u * 3 + 2.4);
});
const at = (i) => (i % N + N) % N;
for (let i = 0; i < N; i++) {
  const a = at(i - 1), b = at(i + 1), h = hypot(X[b] - X[a], Z[b] - Z[a]);
  DX[i] = (X[b] - X[a]) / h;
  DZ[i] = (Z[b] - Z[a]) / h;
  SL[i] = (Y[b] - Y[a]) / h;
  const u = i / N;
  CT[i] = max(smooth(0.165, 0.135, u), smooth(0.925, 0.95, u));
  NR[i] = max(CT[i], smooth(20, 9, abs(i - 272)));
  DES[i] = smooth(0.38, 0.44, u) * smooth(0.69, 0.64, u);
}
for (let i = 0; i < N; i++) {
  const a = at(i - 5), b = at(i + 5);
  CV[i] = wrap(atan2(DX[b], DZ[b]) - atan2(DX[a], DZ[a])) / (10 * DS);
}
let I0 = 0;
for (let i = 0; i < N; i++) if (Y[i] < Y[I0]) I0 = i;
const PX = X[I0], PZ = Z[I0], WY = Y[I0] + 0.26, LK = { x: PX - DZ[I0] * -62, z: PZ + DX[I0] * -62, r: 88 };
if (hypot(LK.x, LK.z) < hypot(PX, PZ)) {
  LK.x = 2 * PX - LK.x;
  LK.z = 2 * PZ - LK.z;
}
const FOX = -14, FOZ = -44;
const RAMPS = [{ len: 15, h: 2.8, w: 4.6, u: 0.545 }, { len: 15, h: 2.8, w: 4.6, u: 0.07 }];
for (const r of RAMPS) {
  let b = 1e9;
  for (let k = -25; k < 25; k++) {
    const i = at(floor(r.u * N) + k);
    let c = 0;
    for (let j = -4; j < 30; j++) c += abs(CV[at(i + j)]);
    if (c < b) {
      b = c;
      r.i = i;
    }
  }
}
const q = { i: 0, l: 0, t: 0, d: 0 };
let NG = null;
function near(x, z) {
  let b = 1e12, bi = 0, h = 0;
  if (NG) h = NG[clamp(floor((z + 500) / 5), 0, 199) * 200 + clamp(floor((x + 500) / 5), 0, 199)];
  else {
    for (let i = 0; i < N; i += 3) {
      const d = (x - X[i]) ** 2 + (z - Z[i]) ** 2;
      if (d < b) {
        b = d;
        h = i;
      }
    }
    b = 1e12;
  }
  for (let k = -9; k <= 9; k++) {
    const i = at(h + k), d = (x - X[i]) ** 2 + (z - Z[i]) ** 2;
    if (d < b) {
      b = d;
      bi = i;
    }
  }
  const dx = x - X[bi], dz = z - Z[bi];
  q.i = bi;
  q.t = dx * DX[bi] + dz * DZ[bi];
  q.l = -dx * DZ[bi] + dz * DX[bi];
  q.d = sqrt(b);
  return q;
}
{
  const g = new Int16Array(4e4);
  for (let j = 0; j < 200; j++) for (let i = 0; i < 200; i++) g[j * 200 + i] = near(i * 5 - 497.5, j * 5 - 497.5).i;
  NG = g;
}
const vn = (() => {
  const r = rng(5), P = Array.from({ length: 4096 }, () => r());
  return (x, z) => {
    const i = floor(x), j = floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => P[(a & 63) * 64 + (b & 63)];
    return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v);
  };
})();
const fbm = (x, z, o = 4) => {
  let a = 0.5, s = 0;
  for (let i = 0; i < o; i++) {
    s += a * vn(x, z);
    x = x * 2.03 + 17;
    z = z * 2.03 + 9;
    a *= 0.5;
  }
  return s;
};
const ridge = (x, z) => {
  let a = 0.5, s = 0, w = 1;
  for (let i = 0; i < 5; i++) {
    let n = 1 - abs(2 * vn(x, z) - 1);
    n *= n * w;
    w = clamp(n * 1.8, 0, 1);
    s += a * n;
    x = x * 2.07 + 31;
    z = z * 2.07 + 7;
    a *= 0.5;
  }
  return s;
};
function wild(x, z) {
  const r = hypot(x, z);
  let h = 3 * sin(x * 0.013 + 1) * cos(z * 0.012) + 2 * sin(x * 0.026 + z * 0.021);
  const de = smooth(40, 130, z) * smooth(-120, 40, x);
  if (de > 0) {
    const a = (x * 0.8 + z * 0.5 + 22 * fbm(x * 0.012, z * 0.012, 2)) * 0.052, s = 1 - abs(sin(a));
    h += de * (9 * s ** 1.5 + 5 * fbm(x * 0.01 + 9, z * 0.01) - 3);
  }
  h += smooth(250, 420, r) * 18;
  const fr = hypot(x - FOX, z - FOZ);
  if (fr < 105) h += 30 * smooth(90, 40, fr + 10 * (fbm(x * 0.05, z * 0.05, 3) - 0.5) * 2) + 2.5 * smooth(95, 60, fr) * fbm(x * 0.12, z * 0.12, 3);
  if (r > 380) h += smooth(400, 900, r) * (150 * pow(fbm(x * 36e-4 + 3, z * 36e-4, 5), 1.5) + 95 * ridge(x * 62e-4 + 8, z * 62e-4) * fbm(x * 2e-3 + 5, z * 2e-3, 2) * 1.4);
  return h;
}
const S1 = { x: (z) => lerp(43.5, 51.5, (z + 141) / 91), z0: -141, z1: -92, z2: -58, z3: -45, lo: 4.55, hi: 18.4 }, CS = { x: -60, z: 131, ry: atan2(-0.902, -0.431), hw: 14.5, hl: 20 };
const RF = { x: -226, z: -77, h: 9.4, R: 2.35, on: 0 };
const PO = { x: 36, z: 108, hl: 38, hw: 24, y: 2.2 };
const s1h = (z) => z < S1.z1 ? S1.lo : z < S1.z2 ? lerp(S1.lo, S1.hi, (z - S1.z1) / (S1.z2 - S1.z1)) : S1.hi;
function carve(x, z, h) {
  if (z > -142 && z < -6 && abs(x - S1.x(z)) < 16) {
    const d = abs(x - S1.x(z)), t = z < S1.z1 ? S1.lo - 0.05 : z < S1.z2 ? s1h(z) - 1.1 : z < S1.z3 - 1 ? S1.hi - 1.5 : lerp(5.5, 0.6, smooth(S1.z3 - 1, -18, z));
    h = lerp(h, z < S1.z1 ? t : min(h, t), smooth(15, 8.5, d) * smooth(-6, -18, z) * smooth(-142, -136, z));
  }
  const dx = x - CS.x, dz = z - CS.z, c = cos(CS.ry), s = sin(CS.ry), lx = dx * c - dz * s, lz = dx * s + dz * c;
  if (abs(lx) < 26 && abs(lz) < 34) h = lerp(h, lerp(5.4, 1.9, (lz + 24) / 48), smooth(25, CS.hw + 1.5, abs(lx)) * smooth(33, CS.hl + 3, abs(lz)));
  return h;
}
function ground(x, z, k) {
  const lx = abs(x - PO.x), lz = abs(z - PO.z);
  let g = ground0(x, z, k);
  const rd_ = hypot(x - RF.x, z - RF.z);
  if (rd_ < 46) g = min(g, lerp(WY - 7, g, smooth(25, 45, rd_)));
  return lx < 64 && lz < 50 ? lerp(g, PO.y, smooth(62, PO.hl + 9, lx) * smooth(48, PO.hw + 13, lz)) : g;
}
function ground0(x, z, k) {
  const y0 = Y[k.i] + SL[k.i] * k.t, ld = hypot(x - LK.x, z - LK.z), pd = hypot(x - PX, z - PZ);
  let h = wild(x, z);
  h = lerp(max(h, WY + 1.8), h, smooth(LK.r + 4, LK.r + 70, ld));
  h = carve(x, z, h);
  const c = CT[k.i];
  return lerp(y0, h, smooth(lerp(HW + 4, 46, c), lerp(HW + 46, 95, c), k.d)) - 4.2 * max(1 - smooth(LK.r - 26, LK.r, ld), (1 - smooth(16, 38, pd)) * 0.6) * smooth(HW + 1.4, HW + 9, k.d);
}
function rampY(k) {
  for (const r of RAMPS) {
    const s = at(k.i - r.i) * DS + k.t;
    if (s >= 0 && s <= r.len && abs(k.l) < r.w) return r.h * (s / r.len) ** 1.5;
  }
  return 0;
}
const LAND = [], TG = { S: 900, n: isPhone ? 260 : 400, h: null };
TG.h = new Float32Array((TG.n + 1) ** 2);
function terrain(x, z) {
  const { S, n, h } = TG, c = S / n, u = (x + S / 2) / c, v = (z + S / 2) / c;
  if (u < 0 || v < 0 || u >= n || v >= n) return wild(x, z);
  const i = floor(u), j = floor(v), f = u - i, g = v - j, W = n + 1, a = h[j * W + i], b = h[(j + 1) * W + i], d = h[j * W + i + 1], e = h[(j + 1) * W + i + 1];
  return f + g < 1 ? a + f * (d - a) + g * (b - a) : e + (1 - f) * (b - e) + (1 - g) * (d - e);
}
const gy = (x, z) => {
  near(x, z);
  return floorAt(x, z, max(terrain(x, z), Y[q.i]) + 0.9).h;
};
const P3 = (i, l, dy = 0) => {
  i = at(i);
  return [X[i] - DZ[i] * l, Y[i] + dy, Z[i] + DX[i] * l];
}, yaw = (i) => atan2(DX[at(i)], DZ[at(i)]);
const BT = {}, _m4 = new T.Matrix4(), _e = new T.Euler(), _qq = new T.Quaternion(), _col = new T.Color(), _nm = new T.Matrix3();
function put(k, g, mx, col = "#fff") {
  var _a, _b;
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, vc = g.attributes.color, e = mx.elements, cx = floor((e[12] + 600) / 85), cz = floor((e[14] + 600) / 85), b = (_b = BT[_a = k + "|" + cx + "|" + cz]) != null ? _b : BT[_a] = { k, P: [], N: [], U: [], C: [], I: [] }, o0 = b.P.length / 3, ix = g.index;
  if (ix) for (let i = 0; i < ix.count; i++) b.I.push(o0 + ix.getX(i));
  else for (let i = 0; i < p.count; i++) b.I.push(o0 + i);
  _nm.getNormalMatrix(mx);
  _col.set(col);
  const v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(mx);
    b.P.push(v.x, v.y, v.z);
    v.fromBufferAttribute(n, i).applyMatrix3(_nm).normalize();
    b.N.push(v.x, v.y, v.z);
    uv ? b.U.push(uv.getX(i), uv.getY(i)) : b.U.push(0, 0);
    vc ? b.C.push(_col.r * vc.getX(i), _col.g * vc.getY(i), _col.b * vc.getZ(i)) : b.C.push(_col.r, _col.g, _col.b);
  }
}
const MX = (p, r = [0, 0, 0], s = 1) => new T.Matrix4().compose(V(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), typeof s == "number" ? V(s, s, s) : V(...s));
class K {
  constructor(p, ry = 0, s = 1) {
    this.m = MX(p, [0, ry, 0], s);
  }
  put(k, g, p, c, r, s) {
    put(k, g, this.m.clone().multiply(MX(p, r, s)), c);
  }
  sub(p, ry = 0, s = 1) {
    const o = new K([0, 0, 0]);
    o.m = this.m.clone().multiply(MX(p, [0, ry, 0], s));
    return o;
  }
}
const BOX = new T.BoxGeometry(1, 1, 1), SPH = new T.SphereGeometry(1, 14, 10), SPL = new T.SphereGeometry(1, 8, 6), ICO = new T.IcosahedronGeometry(1, 0), cylG = {}, CY = (a, b, h, n = 12) => {
  var _a, _b;
  return (_b = cylG[_a = [a, b, h, n]]) != null ? _b : cylG[_a] = new T.CylinderGeometry(a, b, h, n);
};
const facG = {}, facBox = (w, h, d, ub = 1) => {
  var _a, _b;
  return (_b = facG[_a = [w, h, d, ub]]) != null ? _b : facG[_a] = (() => {
    const g = new T.BoxGeometry(w, h, d).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const a = abs(n.getX(i)) > 0.5 ? p.getZ(i) * -n.getX(i) + d / 2 : p.getX(i) * (n.getZ(i) || 1) + w / 2;
      ub == 1 ? u.setXY(i, a / 8, (p.getY(i) + h / 2) / 8) : u.setXY(i, abs(n.getX(i)) > 0.5 ? 0.01 + a / d * 0.06 : a / w * 0.5, (p.getY(i) + h / 2) / h * 0.5);
    }
    return g;
  })();
};
const lathe = (p, n = 20) => new T.LatheGeometry(p.map((a) => new T.Vector2(a[0], a[1])), n), DOME = lathe([[1.02, 0], [1.09, 0.1], [1.12, 0.3], [1.05, 0.55], [0.86, 0.82], [0.56, 1.04], [0.27, 1.18], [0.1, 1.27]], 20), FIN = lathe([[0.1, 1.25], [0.06, 1.36], [0.14, 1.45], [0.05, 1.54], [0.09, 1.62], [0.02, 1.7], [0, 1.95]], 10), RIBS = new T.TorusGeometry(1.03, 0.06, 4, 16).rotateX(PI / 2), COL = lathe([[0.16, 0], [0.15, 0.14], [0.1, 0.22], [0.1, 1.32], [0.2, 1.6]], 6);
const MER = (() => {
  const s = new T.Shape();
  s.moveTo(-0.45, 0);
  s.lineTo(-0.45, 0.7);
  s.quadraticCurveTo(-0.42, 1.1, 0, 1.38);
  s.quadraticCurveTo(0.42, 1.1, 0.45, 0.7);
  s.lineTo(0.45, 0);
  return new T.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.21);
})();
function archPts(R2, y0, y1, cus = 9, f = 0.075) {
  const o = [[R2, y0]];
  for (let i = 0; i <= 54; i++) {
    const a = i / 54 * PI, c = 1 - f + f * 2 * abs(sin(a * cus / 2 + (cus % 2 ? PI / 2 : 0))) ** 0.8 * 0.9;
    o.push([R2 * cos(a) * min(1, c + (i < 2 || i > 52 ? f : 0)), y1 + R2 * 0.95 * sin(a) * c + R2 * 0.2 * exp(-((cos(a) / 0.13) ** 2))]);
  }
  o.push([-R2, y0]);
  return o;
}
const archG = {};
function archWall(w, h, aw, y1, d, cus = 9) {
  var _a, _b;
  return (_b = archG[_a = [w, h, aw, y1, d]]) != null ? _b : archG[_a] = (() => {
    const s = new T.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(-w / 2, h);
    s.lineTo(w / 2, h);
    s.lineTo(w / 2, 0);
    archPts(aw / 2, 0, y1, cus).forEach((p) => s.lineTo(...p));
    return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
  })();
}
const archRing = (aw, y1, t, d, cus = 9) => {
  const s = new T.Shape(), o = archPts(aw / 2 + t, 0, y1, cus), i = archPts(aw / 2, 0, y1, cus).reverse();
  s.moveTo(...o[0]);
  o.slice(1).forEach((p) => s.lineTo(...p));
  i.forEach((p) => s.lineTo(...p));
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
};
const PINK = "#d9775c", WHITE = "#f4e6d0", GOLDS = "#e3b878", CLOTHS = ["#e0245e", "#ff8a1a", "#0f8f8a", "#7a2fa8", "#f2b81f", "#c8142d", "#1f5fb8"];
function chhatri(k, s, c, n = 8, dc = WHITE, solid = 0) {
  if (solid) kC(k, 0, 0, 1.3 * s, -2, s * 3);
  k = k.sub([0, 0, 0], 0, s);
  k.put("plas", CY(1.35, 1.4, 0.22, n), [0, 0.11, 0], c);
  for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * 2 * PI;
    k.put("plas", COL, [cos(a) * 1.08, 0.2, sin(a) * 1.08], WHITE);
  }
  k.put("plas", CY(1.28, 1.28, 0.2, n), [0, 1.88, 0], c);
  k.put("plas", CY(1.2, 1.78, 0.26, n), [0, 2.06, 0], WHITE);
  k.put("plas", CY(1.06, 1.12, 0.22, n), [0, 2.28, 0], c);
  k.put("plas", DOME, [0, 2.38, 0], dc);
  k.put("plas", RIBS, [0, 2.42, 0], c);
  k.put("gold", FIN, [0, 2.38, 0]);
}
function merlons(k, w, p, ry = 0, c = PINK, s = 1, mt = "plas") {
  const n = max(1, round(w / (1.05 * s))), o = k.sub(p, ry);
  for (let i = 0; i < n; i++) o.put(mt, MER, [(i - (n - 1) / 2) * w / n, 0, 0], c, [0, 0, 0], s);
}
function haveli(k, w, fl, d, st, r, shop = 0) {
  const f = st ? "facG" : "facP", c = st ? GOLDS : PINK, h = fl * 4;
  k.put(f, facBox(w, h, d), [0, h / 2 + 0.5, -d / 2]);
  k.put("stone", BOX, [0, 0.25, -d / 2 + 0.15], "#caa88a", [0, 0, 0], [w + 0.7, 0.55, d + 0.7]);
  k.put("plas", BOX, [0, h + 0.5, -d / 2], c, [0, 0, 0], [w - 0.1, 0.1, d - 0.1]);
  for (let i = 1; i <= fl; i++) {
    k.put("plas", BOX, [0, i * 4 + 0.42, 0.38], i == fl ? WHITE : c, [0.42, 0, 0], [w + 1, 0.13, 1.15]);
    for (const s of [-1, 1]) k.put("plas", BOX, [s * (w / 2 + 0.38), i * 4 + 0.42, -d / 2], c, [0, 0, -s * 0.42], [1.15, 0.13, d + 0.4]);
  }
  k.put("plas", BOX, [0, h + 0.75, -d / 2], c, [0, 0, 0], [w + 0.3, 0.5, d + 0.3]);
  merlons(k, w, [0, h + 1, 0], 0, c, 0.86);
  for (const s of [-1, 1]) merlons(k, d, [s * w / 2, h + 1, -d / 2], PI / 2, c, 0.86);
  const bays = round(w / 4);
  for (let b = 0; b < bays; b++) for (let i = 1; i < fl; i++) if (r() < 0.36) {
    const x = (b + 0.5) * 4 - w / 2, y = i * 4 + 0.9;
    k.put(f, facBox(2.7, 2.7, 1.15, 2), [x, y + 1.35, 0.57]);
    k.put("plas", CY(1.55, 0.35, 1, 4), [x, y - 0.5, 0.5], c, [0, PI / 4, 0], [1.22, 1, 0.5]);
    k.put("plas", BOX, [x, y + 2.78, 0.7], WHITE, [0.3, 0, 0], [3.3, 0.12, 1.7]);
    k.put("plas", SPH, [x, y + 2.82, 0.5], r() < 0.5 ? WHITE : c, [0, 0, 0], [1.4, 0.95, 0.7]);
    k.put("gold", FIN, [x, y + 2.9, 0.5], "#fff", [0, 0, 0], 0.55);
  }
  if (r() < 0.75) {
    const s = 1.05 + r() * 0.35;
    for (const e of [-1, 1]) chhatri(k.sub([e * (w / 2 - 1.7), h + 0.9, -1.8]), s, c, 8, r() < 0.5 ? WHITE : c);
  }
  if (w > 14 && r() < 0.7) chhatri(k.sub([0, h + 0.9, -d * 0.45]), 2 + r() * 0.6, c, 8, WHITE);
  kB(k, 0, -d / 2, w / 2, d / 2, -12, h + 2.2, "house");
  if (shop) {
    for (let b = 0; b < bays; b++) if (r() < 0.82) stall(k, (b + 0.5) * 4 - w / 2, 2.45, r);
  }
}
function gate(k, st) {
  const c = st ? GOLDS : PINK, m = st ? "stone" : "plas", cc = st ? "#fff" : PINK, W = 37, H = 20, A = 2 * (HW + 2.8);
  k.put(m, archWall(W, H, A, 6.2, 6), [0, 0, 0], cc);
  for (const s of [-1, 1]) k.put("plas", archRing(A, 6.2, 0.8, 0.5), [0, 0, s * 3.1], WHITE);
  for (const z of [-1, 1]) {
    k.put(st ? "facG" : "facP", facBox(28, 4, 0.5), [0, H - 0.6, z * 3.05]);
    k.put("plas", BOX, [0, H + 1.5, z * 3.3], WHITE, [z * 0.4, 0, 0], [W - 6, 0.16, 1.5]);
    merlons(k, W - 7, [0, H + 1.9, z * 2.6], 0, c);
  }
  for (const s of [-1, 1]) kB(k, s * (A / 2 + W / 2) / 2, 0, (W - A) / 4, 3, -9, H);
  k.put("plas", BOX, [0, H + 0.5, 0], c, [0, 0, 0], [W - 7, 2.8, 5.6]);
  for (let i = -2; i <= 2; i++) chhatri(k.sub([i * 5.6, H + 1.9, 0]), i ? 1.35 : 2.3, c, 8, i % 2 ? c : WHITE);
  for (const s of [-1, 1]) {
    const t = k.sub([s * (W / 2 - 1), 0, 0]);
    t.put(m, CY(4, 4.9, 22, 8), [0, 11, 0], cc, [0, PI / 8, 0]);
    for (const y of [7, 14.5, 21.6]) t.put("plas", CY(4.55, 4.75, 0.5, 8), [0, y, 0], WHITE, [0, PI / 8, 0]);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 2 * PI;
      t.put(st ? "facG" : "facP", facBox(2.7, 4.2, 0.6, 2), [sin(a) * 3.95, 17.8, cos(a) * 3.95], "#fff", [0, a, 0]);
      merlons(t, 3.4, [sin(a) * 4.1, 22, cos(a) * 4.1], a, c, 0.95);
    }
    kC(t, 0, 0, 4.7, -9, 24);
    t.put("plas", CY(4.2, 4.2, 0.4, 8), [0, 21.9, 0], c, [0, PI / 8, 0]);
    chhatri(t.sub([0, 22, 0]), 2.5, c, 8, WHITE);
  }
}
function fortWall(a, b, y0, y1, h, th = 3) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = hypot(dx, dz), k = new K([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], -atan2(dz, dx)), y = (y0 + y1) / 2;
  kB(k, 0, 0, L / 2 + 0.4, th / 2, y - 9, y + h + 1);
  k.put("stone", BOX, [0, y + h / 2 - 7, 0], "#fff", [0, 0, 0], [L + 1, h + 14, th]);
  k.put("stone", BOX, [0, y + h - 0.6, 0], "#e8c9a0", [0, 0, 0], [L + 1, 0.5, th + 0.7]);
  merlons(k, L, [0, y + h, th / 2 - 0.2], 0, "#fff", 1.25, "stone");
  merlons(k, L, [0, y + h, -th / 2 + 0.2], 0, "#fff", 1.25, "stone");
}
function bastion(x, z, y, h, r, top) {
  solC(x, z, r * 1.12, y - 9, y + h + 1);
  const k = new K([x, y, z]);
  k.put("stone", CY(r, r * 1.22, h + 14, 18), [0, h / 2 - 7, 0]);
  k.put("stone", CY(r * 1.08, r * 1.03, 0.7, 18), [0, h - 1, 0], "#e8c9a0");
  const n = round(2 * PI * r / 1.5);
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * PI;
    k.put("stone", MER, [sin(a) * r * 0.96, h - 0.65, cos(a) * r * 0.96], "#fff", [0, a, 0], 1.25);
  }
  if (top) chhatri(k.sub([0, h - 0.65, 0]), r * 0.55, GOLDS, 8, WHITE);
}
function cards(list, quad) {
  const P = [], Nn = [], U = [], I = [], [qx, qy] = quad;
  for (const { p, x, y, n } of list) {
    const o = P.length / 3;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      P.push(p.x + x.x * a + y.x * b, p.y + x.y * a + y.y * b, p.z + x.z * a + y.z * b);
      Nn.push(n.x, n.y, n.z);
      U.push((qx + (a + 1) / 2 * 0.98 + 0.01) / 2, (qy + (b + 1) / 2 * 0.98 + 0.01) / 2);
    }
    I.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  return g;
}
function limb(P, Nn, I, a, b, ra, rb, n = 6) {
  const d = b.clone().sub(a).normalize(), x = V(d.y, -d.x, 0.3).cross(d).normalize(), y = d.clone().cross(x), o = P.length / 3;
  for (const [c, r] of [[a, ra], [b, rb]]) for (let i = 0; i < n; i++) {
    const t = i / n * 2 * PI, v = x.clone().multiplyScalar(cos(t)).addScaledVector(y, sin(t));
    P.push(c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
    Nn.push(v.x, v.y, v.z);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    I.push(o + i, o + j, o + n + i, o + j, o + n + j, o + n + i);
  }
}
const mk3 = (P, Nn, I) => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(P.length).fill(1), 3));
  g.setIndex(I);
  return g;
};
function treeGeo(seed) {
  const r = rng(seed), P = [], Nn = [], I = [], L = [], c = V(0, 5.2, 0);
  (function gr(a, d, len, rad, k) {
    const b = a.clone().addScaledVector(d, len);
    limb(P, Nn, I, a, b, rad, rad * 0.68);
    if (k == 0) {
      for (let j = 0; j < 3; j++) {
        const p = b.clone().add(V(r.r(-0.7, 0.7), r.r(-0.4, 0.5), r.r(-0.7, 0.7))), n = p.clone().sub(c).multiply(V(1, 1.5, 1)).normalize(), s = r.r(0.85, 1.35), x = V(r() - 0.5, r() * 0.3 - 0.15, r() - 0.5).normalize(), y = V(r() - 0.5, 0.6, r() - 0.5).cross(x).normalize();
        L.push({ p, x: x.multiplyScalar(s), y: y.multiplyScalar(s), n });
      }
      return;
    }
    for (let j = 0, n = k > 2 ? 3 : r() < 0.5 ? 3 : 2; j < n; j++) {
      const a2 = j / n * 2 * PI + r.r(-0.5, 0.5) + k, dd = d.clone().multiplyScalar(0.75).add(V(cos(a2) * r.r(0.5, 0.85), r.r(0.05, 0.4), sin(a2) * r.r(0.5, 0.85))).normalize();
      gr(b, dd, len * r.r(0.62, 0.82), rad * 0.62, k - 1);
    }
  })(V(0, -0.4, 0), V(r.r(-0.12, 0.12), 1, r.r(-0.12, 0.12)).normalize(), 2.5, 0.36, 4);
  return [mk3(P, Nn, I), cards(L, [0, 1])];
}
function palmGeo(seed) {
  const r = rng(seed), P = [], Nn = [], I = [], L = [];
  let a = V(0, -0.5, 0), d = V(r.r(-0.12, 0.12), 1, r.r(-0.12, 0.12)).normalize();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const b = a.clone().addScaledVector(d, 1.15);
    limb(P, Nn, I, a, b, 0.3 - 0.012 * i, 0.24 - 0.012 * i, 8);
    a = b;
    d.add(V(-d.x * 0.12, 0.05, -d.z * 0.12)).normalize();
  }
  for (let i = 0; i < 30; i++) {
    const t = i * 2.4, el = i / 30, o = V(cos(t), 0, sin(t)), up = V(0, 1, 0), s = r.r(1.7, 2.1), tl = lerp(0.75, -0.75, el);
    const x = o.clone().multiplyScalar(cos(tl)).addScaledVector(up, sin(tl)), y = up.clone().multiplyScalar(cos(tl)).addScaledVector(o, -sin(tl));
    const sd = V(-o.z, 0, o.x);
    y.multiplyScalar(0.86).addScaledVector(sd, r.r(-0.5, 0.5));
    L.push({ p: a.clone().addScaledVector(x, s * 0.96).addScaledVector(y, s * 0.86), x: x.multiplyScalar(s), y: y.multiplyScalar(s), n: o.clone().multiplyScalar(0.5).add(V(0, 0.9, 0)).normalize() });
  }
  return [mk3(P, Nn, I), cards(L, [1, 1])];
}
function bushGeo(seed, quad, n, s, h) {
  const r = rng(seed), L = [];
  for (let i = 0; i < n; i++) {
    const a = r() * 6.28, e = r() * 1.4, o = V(cos(a) * cos(e), sin(e), sin(a) * cos(e)), p = V(o.x * s * 0.7, h * 0.35 + o.y * h * 0.55, o.z * s * 0.7), x = V(-sin(a), r.r(-0.3, 0.3), cos(a)).normalize(), y = o.clone().cross(x).normalize();
    L.push({ p, x: x.multiplyScalar(s * 0.62), y: y.multiplyScalar(s * 0.62), n: o });
  }
  return cards(L, quad);
}
const grassGeo = () => cards([0, 1, 2].map((i) => {
  const a = i * 1.05, x = V(cos(a) * 0.75, 0, sin(a) * 0.75);
  return { p: V(0, 0.62, 0), x, y: V(0, 0.75, 0), n: V(0, 1, 0) };
}), [0, 0]);
function leafMat(k, c = "#fff", bend = 0) {
  const m = new T.MeshStandardMaterial({ map: TX_.leaf, alphaTest: 0.42, alphaToCoverage: Q.v > 0, side: T.DoubleSide, roughness: 0.85, color: c });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTm = G.time;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTm;").replace("#include <begin_vertex>", `#include <begin_vertex>
 {vec3 o=vec3(0.);
 #ifdef USE_INSTANCING
 o=instanceMatrix[3].xyz;
 #endif
 float w=${k.toFixed(3)}*max(transformed.y,0.);transformed.x+=w*sin(uTm*1.7+o.x+transformed.z*.8);transformed.z+=w*.7*sin(uTm*2.1+o.z+transformed.x*.9);}`);
    s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", "diffuseColor.a=clamp((diffuseColor.a-.45)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(diffuseColor.a<.02)discard;").replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);").replace("#include <emissivemap_fragment>", `totalEmissiveRadiance+=diffuseColor.rgb*pow(max(dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(${SUND.x.toFixed(3)},${SUND.y.toFixed(3)},${SUND.z.toFixed(3)},0.)).xyz)),0.),3.)*vec3(.9,.8,.4);`);
  };
  if (bend) {
    const f = m.onBeforeCompile;
    m.onBeforeCompile = (s) => {
      f(s);
      s.uniforms.uF = G.feet;
      s.vertexShader = s.vertexShader.replace("uniform float uTm;", "uniform float uTm;uniform vec4 uF[7];").replace("#include <project_vertex>", `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;float bh=max(transformed.y,0.)*length(instanceMatrix[1].xyz);for(int i=0;i<7;i++){vec2 d=mvPosition.xz-uF[i].xz;float l=length(d),w=smoothstep(uF[i].w,uF[i].w*.35,l)*step(abs(uF[i].y-mvPosition.y),5.);mvPosition.xz+=d/max(l,.05)*w*bh*.75;mvPosition.y-=w*bh*.72;}
#endif
mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
    };
  }
  m.customProgramCacheKey = () => "leaf" + k + bend;
  return m;
}
const world = { up: [] };
function inst(g, m, list, o = {}) {
  if (!list.length) return;
  const I = new T.InstancedMesh(g, m, list.length);
  list.forEach(([p, r = 0, s = 1, c], i) => {
    I.setMatrixAt(i, MX(p, typeof r == "number" ? [0, r, 0] : r, s));
    if (c) I.setColorAt(i, _col.set(c));
  });
  I.castShadow = o.cast !== false;
  I.receiveShadow = !!o.recv;
  if (o.layer) I.layers.set(o.layer);
  I.computeBoundingSphere();
  scene.add(I);
  return I;
}
function patches(g, m, list, o, size = 190) {
  var _a, _b;
  const B = {};
  for (const e of list) ((_b = B[_a = floor(e[0][0] / size) + "," + floor(e[0][2] / size)]) != null ? _b : B[_a] = []).push(e);
  return Object.values(B).map((l) => inst(g, m, l, o));
}
const CAUS = `if(vWP.y<${(WY + 0.02).toFixed(2)}){vec2 k1=texture2D(tK,vWP.xz*.16+uTm*.025).xy,k2=texture2D(tK,vWP.zx*.21-uTm*.03).xy;float cs=1.-abs(k1.x+k2.y-1.)*9.;float cd=(${WY.toFixed(2)})-vWP.y;cs=pow(max(cs,0.),3.)*exp(-cd*.28)*smoothstep(.12,.9,cd)/(1.+.02*length(vWP-cameraPosition));diffuseColor.rgb*=.86+1.3*cs;}`;
function buildWorld() {
  const r = rng(42);
  const MT = {
    plas: tri("plas_c", "plas_n", 0.22, { roughness: 0.88 }),
    stone: tri("wall_c", "wall_n", 0.155, { roughness: 0.93 }),
    pave: tri("pave_c", "pave_n", 0.125, { roughness: 0.85 }),
    wood: tri("plas_c", "plas_n", 0.6, { roughness: 0.8 }),
    cloth: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.DoubleSide }),
    gold: new T.MeshStandardMaterial({ color: "#e9ae43", metalness: 0.95, roughness: 0.28, vertexColors: true }),
    facP: new T.MeshStandardMaterial({ map: TX_.fac_pink, normalMap: TX_.fac_n, normalScale: new T.Vector2(1.1, 1.1), roughness: 0.86, vertexColors: true }),
    facG: new T.MeshStandardMaterial({ map: TX_.fac_gold, normalMap: TX_.fac_n, normalScale: new T.Vector2(1.1, 1.1), roughness: 0.86, vertexColors: true })
  };
  const sk = TX_.sky;
  sk.wrapT = T.ClampToEdgeWrapping;
  sk.repeat.set(1, 2 / 1.12);
  sk.offset.set(0, 1 - 2 / 1.12);
  const skM = new T.MeshBasicMaterial({ map: sk, side: T.BackSide, fog: false, depthWrite: false }), sky = new T.Mesh(new T.SphereGeometry(2e3, 48, 32), skM);
  skM.onBeforeCompile = (s) => {
    s.uniforms.uS = G.storm;
    s.uniforms.uN = G.night;
    s.uniforms.uR = G.rain;
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uS,uN,uR;").replace("#include <opaque_fragment>", `#include <opaque_fragment>
  {vec3 c=gl_FragColor.rgb;float l=max(c.r,c.g);c*=1.05+1.9*smoothstep(.75,1.,l);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.50,.54,.60)*.8+vec3(.03,.035,.045),uR*.93);float up=clamp(vMapUv.y,0.,1.);vec2 su=vMapUv*vec2(420.,150.);vec2 sc=floor(su);float sh=fract(sin(dot(sc,vec2(127.1,311.7)))*43758.5);float st=smoothstep(.985,1.,sh)*smoothstep(.32,.0,length(fract(su)-.5))*(.5+2.*fract(sh*91.));vec3 nt=mix(vec3(.052,.036,.075),vec3(.006,.012,.045),smoothstep(.0,.55,1.-pow(1.-max((vMapUv.y-.45)*1.8,0.),2.)))+c*vec3(.012,.016,.036)+st*vec3(.9,.95,1.1);c=mix(c,nt,uN);gl_FragColor.rgb=mix(c,vec3(.80,.47,.21)*.9*(1.-.9*uN),uS*.94);}`);
  };
  sky.renderOrder = -9;
  sky.frustumCulled = false;
  const es = new T.Scene();
  es.add(new T.Mesh(sky.geometry, skM));
  es.add(new T.Mesh(new T.CircleGeometry(1900, 30).rotateX(-PI / 2).translate(0, -60, 0), new T.MeshBasicMaterial({ color: "#a9703c", side: T.DoubleSide })));
  for (const f of [MT.facP, MT.facG]) {
    f.onBeforeCompile = (s) => {
      s.uniforms.tH = { value: TX_.fac_h };
      s.uniforms.uN = G.night;
      s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "{float dp=textureGrad(tH,pU,gx_,gy_).r;vec2 by=floor(pU*2.);float on=step(.35,fract(sin(dot(by+floor(vViewPosition.x*0.),vec2(12.98,78.23)))*43758.5+.31));vec2 wc=abs(fract(pU*2.)-vec2(.5,.52));float win=smoothstep(.27,.2,wc.x)*smoothstep(.34,.25,wc.y);totalEmissiveRadiance+=vec3(.95,.40,.10)*uN*win*(smoothstep(.36,.06,dp)*.95+.04)*(.12+.88*on);}");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tH;uniform float uN;vec2 pU;vec2 gx_,gy_;").replace("#include <map_fragment>", `pU=vMapUv;gx_=dFdx(vMapUv);gy_=dFdy(vMapUv);{float vd=length(vViewPosition);if(vd<75.&&length(gx_)>1e-6){mat3 tb=getTangentFrame(-vViewPosition,normalize(vNormal)*(gl_FrontFacing?1.:-1.),vMapUv);vec3 vt=normalize(normalize(vViewPosition)*tb);vec2 st=-vt.xy/max(vt.z,.22)*.062*smoothstep(75.,40.,vd);const float NS=14.;float h=1.,ph=1.;vec2 u0=pU;float d=0.;for(int i=0;i<14;i++){ph=h;h=1.-textureGrad(tH,u0+st*d,gx_,gy_).r;if(h<=d)break;d+=1./NS;}float dd=1./NS,a=h-d,b=ph-(d-dd);float w=clamp(a/(a-b+1e-5),0.,1.);pU=u0+st*(d-dd*w-.47);}}
vec4 sampledDiffuseColor=textureGrad(map,pU,gx_,gy_);diffuseColor*=sampledDiffuseColor;`).replace("#include <normal_fragment_maps>", T.ShaderChunk.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv )", "textureGrad( normalMap, pU, gx_, gy_ )"));
    };
    f.customProgramCacheKey = () => "pom";
  }
  const pm = new T.PMREMGenerator(R);
  world.envD = pm.fromScene(es, 0, 0.1, 3e3).texture;
  G.night.value = 1;
  world.envN = pm.fromScene(es, 0, 0.1, 3e3).texture;
  G.night.value = 0;
  scene.environment = world.envD;
  scene.add(sky);
  world.sky = sky;
  const tm = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  tm.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTm: G.time, uR: G.rain, tK: { value: TX_.water_n }, tA: { value: TX_.sand_c }, tN: { value: TX_.sand_n }, tB: { value: TX_.dirt_c }, tC: { value: TX_.plas_c }, tW: { value: TX_.wall_n } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP,vWN;").replace("#include <project_vertex>", "#include <project_vertex>\nvWP=transformed;vWN=normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP,vWN;uniform sampler2D tA,tN,tB,tC,tW,tK;uniform float uTm,uR;float rk;").replace("#include <color_fragment>", `vec2 w=vWP.xz;float dist=length(vWP-cameraPosition);vec3 a=texture2D(tA,w*.11).rgb*.6+texture2D(tA,w.yx*.023).rgb*.4;float n=texture2D(tC,w*.013).r;vec3 b=texture2D(tB,w*.09).rgb;
   rk=smoothstep(.80,.62,normalize(vWN).y+(n-.84)*.6);vec3 rc=(texture2D(tC,vWP.xy*.06).r*.5+texture2D(tC,vWP.zy*.05+.4).r*.5)*vec3(.50,.35,.25)*(.6+.6*texture2D(tC,vWP.yy*.03+w*.01).r);
   vec3 c=mix(a,b,vColor.a);c=mix(c,rc,rk);diffuseColor.rgb=c*vColor.rgb*(.72+.36*n)*(1.-.38*uR);${CAUS}`).replace("#include <normal_fragment_maps>", `{float f=smoothstep(150.,20.,dist)*(1.-rk)*(1.-vColor.a*.7);vec3 m=texture2D(tN,vWP.xz*.11).xyz*2.-1.;float kx=step(abs(vWN.x),abs(vWN.z));vec3 m2=texture2D(tC,mix(vWP.zy,vWP.xy,kx)*.07).rgb;m2=vec3(dFdx(m2.r),dFdy(m2.r),0.)*0.+vec3((texture2D(tC,mix(vWP.zy,vWP.xy,kx)*.05+.01).r-texture2D(tC,mix(vWP.zy,vWP.xy,kx)*.05-.01).r)*5.);vec3 wn=normalize(vWN);wn=normalize(wn+vec3(m.x,0.,m.y)*f*.9+vec3(m2.x,m2.y*.4,m2.y)*rk*.8);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`);
  };
  const tcol = (x, z, h, d, o) => {
    const lk = hypot(x - LK.x, z - LK.z), g = smooth(LK.r + 55, LK.r - 10, lk) * smooth(WY + 7, WY + 0.6, h), dn = smooth(60, 140, z) * smooth(-100, 60, x);
    _col.setRGB(1.02, 0.97, 0.9).lerp(new T.Color(0.62, 0.8, 0.38), g * 0.75).lerp(new T.Color(1.16, 0.98, 0.72), dn * 0.7);
    if (h < WY + 0.35) _col.multiplyScalar(0.55);
    const r2 = hypot(x, z);
    if (r2 > 400) _col.lerp(new T.Color(0.86, 0.72, 0.62), smooth(400, 700, r2));
    o.push(_col.r, _col.g, _col.b, max(1 - smooth(HW + 3, HW + 15, d), 0.25 * (1 - dn)) * (1 - g * 0.5));
  };
  {
    const S = TG.S, n = TG.n, c = S / n, H = TG.h, C = new Float32Array((n + 1) * (n + 1) * 4), W_ = n + 1;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const x = i * c - S / 2, z = j * c - S / 2, k = near(x, z), h = ground(x, z, k) - 0.6 * (1 - smooth(HW + 1, HW + 7, k.d)), o = [];
      H[j * W_ + i] = h;
      tcol(x, z, h, k.d, o);
      C.set(o, (j * W_ + i) * 4);
    }
    const CK = 10, m_ = n / CK;
    for (let a = 0; a < CK; a++) for (let b = 0; b < CK; b++) {
      const P2 = [], N_ = [], CC = [], I2 = [];
      for (let j = 0; j <= m_; j++) for (let i = 0; i <= m_; i++) {
        const u = a * m_ + i, v = b * m_ + j, k = v * W_ + u;
        P2.push(u * c - S / 2, H[k], v * c - S / 2);
        const hx = H[v * W_ + min(n, u + 1)] - H[v * W_ + max(0, u - 1)], hz = H[min(n, v + 1) * W_ + u] - H[max(0, v - 1) * W_ + u], l = hypot(hx, 2 * c, hz);
        N_.push(-hx / l, 2 * c / l, -hz / l);
        CC.push(C[k * 4], C[k * 4 + 1], C[k * 4 + 2], C[k * 4 + 3]);
        if (i < m_ && j < m_) {
          const o = j * (m_ + 1) + i;
          I2.push(o, o + m_ + 1, o + 1, o + m_ + 1, o + m_ + 2, o + 1);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(P2, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(N_, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(CC, 4));
      g.setIndex(I2);
      const m = new T.Mesh(g, tm);
      m.receiveShadow = true;
      LAND.push(m);
      scene.add(m);
    }
    const P = [], C2 = [], I = [], A = isPhone ? 220 : 380, RR = isPhone ? 34 : 56;
    for (let j = 0; j <= RR; j++) for (let i = 0; i <= A; i++) {
      const a = i / A * 2 * PI, rd = 430 + pow(j / RR, 1.4) * 1150, x = cos(a) * rd, z = sin(a) * rd, h = wild(x, z) - (j < 2 ? 6 : 0);
      P.push(x, h, z);
      tcol(x, z, h, 99, C2);
      if (j < RR && i < A) {
        const o = j * (A + 1) + i;
        I.push(o, o + 1, o + A + 1, o + 1, o + A + 2, o + A + 1);
      }
    }
    const g2 = new T.BufferGeometry();
    g2.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g2.setAttribute("color", new T.Float32BufferAttribute(C2, 4));
    g2.setIndex(I);
    g2.computeVertexNormals();
    if (g2.attributes.normal.getY(900) < 0) {
      for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
      g2.setIndex(I);
      g2.computeVertexNormals();
    }
    scene.add(new T.Mesh(g2, tm));
  }
  {
    const cs = [[-HW - 3, -1.2], [-HW - 0.6, -0.02], [-6, 0.05], [0, 0.1], [6, 0.05], [HW + 0.6, -0.02], [HW + 3, -1.2]], P = [], U = [], A = [], I = [], w = cs.length;
    for (let i = 0; i <= N; i++) cs.forEach(([l, y], j) => {
      P.push(...P3(i, l, y));
      U.push(l / 10, i * DS / 10);
      A.push(NR[at(i)] > CT[at(i)] ? NR[at(i)] : CT[at(i)], DES[at(i)]);
      if (i < N && j < w - 1) {
        const a = i * w + j;
        I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
    g.setAttribute("aX", new T.Float32BufferAttribute(A, 2));
    g.setIndex(I);
    g.computeVertexNormals();
    if (g.attributes.normal.getY(9) < 0) {
      for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
      g.setIndex(I);
      g.computeVertexNormals();
    }
    const m = new T.MeshStandardMaterial({ roughness: 0.95, map: TX_.dirt_c, normalMap: TX_.dirt_n, normalScale: new T.Vector2(0.6, 0.6) });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uTm: G.time, uR: G.rain, tK: { value: TX_.water_n }, tP: { value: TX_.pave_c }, tQ: { value: TX_.pave_n }, tS: { value: TX_.sand_c }, tC: { value: TX_.plas_c } });
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aX;varying vec2 vX;varying vec3 vWP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvX=aX;vWP=position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 vX;varying vec3 vWP;uniform sampler2D tP,tQ,tS,tC,tK;uniform float uTm,uR;float pv,sd,wt;`).replace("#include <map_fragment>", `float n=texture2D(tC,vWP.xz*.03).r*.7+texture2D(tC,vWP.xz*.11).r*.3;pv=smoothstep(.35,.65,vX.x+(n-.84)*1.6);float e=abs(vMapUv.x);sd=max(smoothstep(.62,1.02,e+(n-.84)*1.5)*mix(.55,1.,vX.y),smoothstep(.90,.99,vX.y*.5+n*.62));
    vec3 c=mix(texture2D(map,vMapUv).rgb,texture2D(tP,vMapUv*1.25).rgb,pv);c=mix(c,texture2D(tS,vWP.xz*.11).rgb*.95,sd*(1.-pv*.55));c*=.76+.3*n;wt=smoothstep(${(WY + 0.75).toFixed(2)},${(WY + 0.1).toFixed(2)},vWP.y);c*=1.-.45*wt;c*=1.-.42*uR;diffuseColor.rgb*=c;${CAUS}`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(mix(mix(.96,.78,pv),.35,wt*.8),mix(.42,.07,smoothstep(.80,.88,n)),uR);").replace("texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0", "mix(mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(tQ,vNormalMapUv*1.25).xyz,pv),vec3(.5,.5,1.),sd*.75)*2.-1.");
    };
    const o = new T.Mesh(g, m);
    o.receiveShadow = true;
    scene.add(o);
  }
  for (const s of [-1, 1]) for (let i = 0, n = 0; i < N; i += isPhone ? 1.75 : 1.3, n++) {
    const j = floor(i), k = at(j), p = P3(j, s * (HW + 0.8), -0.16 + SL[k] * (i - j) * DS);
    p[0] += DX[k] * (i - j) * DS;
    p[2] += DZ[k] * (i - j) * DS;
    piece("kerb", p, [-atan2(SL[k], 1), yaw(k) + r.r(-0.03, 0.03), 0], { c: n % 2 ? "#d9543f" : "#f6e9d2" });
  }
  const along = (i0, len) => {
    let i = i0, L = 0;
    while (L < len) {
      L += DS;
      i++;
    }
    return i;
  };
  for (const s of [-1, 1]) {
    let i = round(0.925 * N);
    const end = N + round(0.158 * N);
    while (i < end) {
      const w = r.pick([12, 12, 16, 16, 20, 24]), i2 = along(i, w + 0.7), mid = round((i + i2) / 2);
      const gap = s > 0 && i < N + 35.5 && i2 > N + 23.5, bz = s < 0 && mid > N + 8 && mid < N + 106;
      if (gap) {
        i = N + 35.5;
        continue;
      }
      if (abs(mid - N) > 13) {
        const p = P3(mid, s * (HW + (bz ? 15.8 : 8.6))), st = r() < 0.17 ? 1 : 0;
        haveli(new K([p[0], Y[at(mid)] - 0.35, p[2]], yaw(mid) + s * PI / 2), w, r.pick([2, 3, 3, 3, 4]), 12, st, r, bz ? 0 : 1);
      }
      i = i2;
    }
  }
  structures(r, MT);
  arena(r);
  roofUp();
  for (let k = 0; k < 26; k++) {
    const i = round(lerp(0.94 * N, N + 0.15 * N, k / 25)), s = k % 2 ? 1 : -1;
    if (abs(i - N) < 8 || s > 0 && i > N + 8 && i < N + 56) continue;
    const p = P3(i, s * (HW + (s < 0 && i > N ? 42 : 30) + r() * 12));
    const w = r.pick([16, 20, 24]), fl = r.pick([4, 5, 5, 6]);
    haveli(new K([p[0], Y[at(i)] - 1, p[2]], yaw(i) + s * PI / 2 + r.r(-0.1, 0.1)), w, fl, 14, r() < 0.3 ? 1 : 0, r);
  }
  {
    const g = new K([X[0], Y[0] - 0.2, Z[0]], yaw(0));
    gate(g, 0);
    const t = canvasTex(1400, 200, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#a80f42");
      gr.addColorStop(1, "#7c0a34");
      c.fillStyle = gr;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#ffce5a";
      c.lineWidth = 8;
      c.strokeRect(12, 12, w - 24, h - 24);
      c.lineWidth = 2;
      c.strokeRect(24, 24, w - 48, h - 48);
      c.fillStyle = "#ffe2a0";
      c.font = '104px "Rozha One",Georgia,serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("Jumbo Grand Prix", w / 2, h / 2 + 6);
    });
    for (const s of [1, -1]) {
      const b = new T.Mesh(new T.PlaneGeometry(19, 2.7, 20, 1), new T.MeshStandardMaterial({ map: t, roughness: 0.75, emissive: "#fff", emissiveMap: t, emissiveIntensity: 0.12 }));
      b.position.set(X[0] - DX[0] * 3.75 * s, Y[0] + 22, Z[0] - DZ[0] * 3.75 * s);
      b.position.y = Y[0] + 17.6 - 0;
      b.rotation.y = yaw(0) + (s > 0 ? PI : 0);
      b.castShadow = true;
      scene.add(b);
    }
  }
  {
    const i = 272;
    gate(new K([X[i], Y[i] - 0.3, Z[i]], yaw(i)), 1);
    const L = [];
    for (const s of [-1, 1]) {
      let a = P3(i, s * 21);
      for (let k = 1; k < 4; k++) {
        const b = P3(i, s * (21 + k * 17));
        b[0] += DX[i] * k * k * -1.5 * s;
        const ya = terrain(a[0], a[2]), yb = terrain(b[0], b[2]);
        fortWall([a[0], a[2]], [b[0], b[2]], ya, yb, 11);
        bastion(b[0], b[2], yb, 13.5, 4.6, k % 2);
        a = b;
      }
    }
  }
  {
    const nB = 13, pt = [];
    for (let k = 0; k < nB; k++) {
      const a = k / nB * 2 * PI, R_ = 46 + 5 * sin(a * 3 + 1);
      pt.push([FOX + cos(a) * R_, FOZ + sin(a) * R_]);
    }
    const gh = (p) => terrain(p[0], p[1]);
    pt.forEach((p, k) => {
      const b = pt[(k + 1) % nB];
      fortWall(p, b, gh(p), gh(b), 17, 4);
      bastion(p[0], p[1], gh(p), 21, 6, k % 2);
    });
    const y = 30;
    for (const [x, z, ry, w, f, d, up] of [[0, 0, 0.3, 32, 6, 22, 6], [-22, 10, -0.5, 24, 5, 16, 3], [20, -14, 0.9, 24, 5, 16, 3], [8, 22, 0.1, 28, 4, 16, 2], [-14, -20, 2.6, 28, 5, 16, 3], [24, 12, 1.5, 20, 4, 14, 1], [-32, -6, -1.4, 20, 4, 12, 0], [2, -34, 3.1, 24, 4, 12, 0]]) haveli(new K([FOX + x, y + up, FOZ + z], ry), w, f, d, 1, r);
  }
  {
    const k = new K([LK.x, WY - 0.5, LK.z], atan2(PX - LK.x, PZ - LK.z));
    k.put("stone", BOX, [0, 1, 0], "#f0dcc0", [0, 0, 0], [48, 4, 34]);
    palaceSteps(k);
    k.put("facG", facBox(40, 8, 24), [0, 7, 0]);
    k.put("facG", facBox(24, 4, 16), [0, 13.3, 0]);
    k.put("plas", BOX, [0, 11.1, 0], WHITE, [0, 0, 0], [42.5, 0.35, 26.5]);
    k.put("plas", BOX, [0, 15.5, 0], WHITE, [0, 0, 0], [26, 0.35, 18]);
    for (const s of [-1, 1]) {
      merlons(k, 40, [0, 11.2, s * 12], 0, GOLDS);
      merlons(k, 24, [s * 20, 11.2, 0], PI / 2, GOLDS);
      for (const z of [-1, 1]) {
        k.put("facG", facBox(5, 12, 5, 2), [s * 20, 8, z * 12]);
        k.put("plas", BOX, [s * 20, 14.1, z * 12], WHITE, [0, 0, 0], [6.4, 0.3, 6.4]);
        chhatri(k.sub([s * 20, 14.2, z * 12]), 2.3, GOLDS);
        chhatri(k.sub([s * 10.5, 15.6, z * 6.5]), 1.5, GOLDS);
      }
      chhatri(k.sub([0, 11.2, s * 10.4]), 1.7, GOLDS);
    }
    chhatri(k.sub([0, 15.6, 0]), 3.1, GOLDS, 12);
    for (const [d, z] of [[-30, 30], [34, 26], [-52, 8]]) {
      const w = k.sub([d, 0, z]);
      w.put("stone", CY(3.6, 4, 2, 8), [0, 0.4, 0], "#f0dcc0");
      chhatri(w.sub([0, 1.4, 0]), 1.9, GOLDS);
      kC(w, 0, 0, 3.7, -6, 9);
    }
  }
  for (const [u, s, sc] of [[0.2, 1, 2.4], [0.235, -1, 2], [0.36, 1, 2.2], [0.7, -1, 2.6], [0.735, 1, 2.1], [0.87, 1, 2.8], [0.9, -1, 2.2], [0.885, 1, 2]]) {
    const p = P3(round(u * N), s * (HW + 15));
    p[1] = gy(p[0], p[2]);
    const k = new K([p[0], p[1] - 0.3, p[2]]);
    k.put("stone", BOX, [0, 0.5, 0], "#f3dec2", [0, 0, 0], [sc * 3.4, 1.6, sc * 3.4]);
    chhatri(k.sub([0, 1.2, 0]), sc, u < 0.5 ? GOLDS : "#f2dcc4");
    kC(k, 0, 0, sc * 1.62, -3, sc * 4);
  }
  for (const [u, s, l] of [[0.44, -1, 15], [0.455, -1, 22], [0.47, -1, 16], [0.6, 1, 17], [0.615, 1, 25], [0.63, 1, 16]]) {
    const p = P3(round(u * N), s * (HW + l));
    p[1] = gy(p[0], p[2]);
    if (abs(p[0] - PO.x) < PO.hl + 12 && abs(p[2] - PO.z) < PO.hw + 12) continue;
    piece("tent", [p[0], p[1] - 0.15, p[2]], 0, { c: r.pick(CLOTHS) });
  }
  for (const a of RAMPS) {
    const n = 14, h = (s) => a.h * (s / n) ** 1.5, pt = (s, l, dy) => {
      const o = P3(a.i, l), d = a.len * s / n;
      return [o[0] + DX[a.i] * d, Y[a.i] + SL[a.i] * d + dy, o[2] + DZ[a.i] * d];
    };
    const P = [], C = [], quad = (A, B, D, E, c) => {
      P.push(...A, ...D, ...B, ...B, ...D, ...E);
      _col.set(c);
      for (let i = 0; i < 6; i++) C.push(_col.r, _col.g, _col.b);
    };
    const w = a.w;
    for (let s = 0; s < n; s++) {
      for (const [l0, l1, c, e] of [[-w, -w + 0.7, "#8d5a35", 0.08], [-w + 0.7, -w + 1.05, "#ffc545", 0.13], [w - 1.05, w - 0.7, "#ffc545", 0.13], [w - 0.7, w, "#8d5a35", 0.08]]) quad(pt(s, l0, h(s) + e), pt(s, l1, h(s) + e), pt(s + 1, l0, h(s + 1) + e), pt(s + 1, l1, h(s + 1) + e), c);
      for (const l of [-w, w]) l < 0 ? quad(pt(s + 1, l, -0.6), pt(s, l, -0.6), pt(s + 1, l, h(s + 1) + 0.1), pt(s, l, h(s) + 0.1), "#a0683c") : quad(pt(s, l, -0.6), pt(s + 1, l, -0.6), pt(s, l, h(s) + 0.1), pt(s + 1, l, h(s + 1) + 0.1), "#a0683c");
    }
    quad(pt(n, w, -0.6), pt(n, -w, -0.6), pt(n, w, a.h + 0.1), pt(n, -w, a.h + 0.1), "#7d4e2c");
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.computeVertexNormals();
    const m = new T.Mesh(g, MT.cloth);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    const Q_ = [], U_ = [], I_ = [];
    for (let s = 0; s <= n; s++) for (const e of [0, 1]) {
      Q_.push(...pt(s, (e ? 1 : -1) * (w - 1.05), h(s) + 0.13));
      U_.push(e ? 0.93 : 0.07, 0.97 - s / n * 2 % 1.0001 * 0.85 + (s == 7 ? 0 : 0));
      if (s < n) {
        const o = s * 2;
        I_.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
    }
    for (let s = 0; s <= n; s++) for (const e of [0, 1]) U_[(s * 2 + e) * 2 + 1] = 0.14 + 0.84 * (1 - s / n);
    const cg = new T.BufferGeometry();
    cg.setAttribute("position", new T.Float32BufferAttribute(Q_, 3));
    cg.setAttribute("uv", new T.Float32BufferAttribute(U_, 2));
    cg.setIndex(I_);
    cg.computeVertexNormals();
    const bt = brocade("#b0123c", "#0d6f78", 1024, 768), cp = new T.Mesh(cg, new T.MeshStandardMaterial({ map: bt.map, roughnessMap: bt.pbr, metalnessMap: bt.pbr, metalness: 0.6, roughness: 1, side: T.DoubleSide }));
    cp.receiveShadow = true;
    scene.add(cp);
  }
  const cat = (a, b, sag, n, f) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      f(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t), i);
    }
  };
  const mg = [], pen = [];
  for (let i = round(0.935 * N), k = 0; i < N * 1.15; i += 11, k++) {
    if (abs(i - N) < 7) continue;
    const a = P3(i, -(HW + 8.3), 14), b = P3(i + (k % 2 ? 3 : -3), HW + 8.3, 14), n = 38;
    k % 2 ? cat(a, b, 3.4, n * 4, (x, y, z, j) => mg.push([[x, y, z], 0, 0.19 + 0.03 * (j % 2), j % 14 < 10 ? "#ff8409" : "#ffc820"])) : cat(a, b, 2.6, n, (x, y, z, j) => {
      if (j < n) pen.push([[x, y, z], atan2(b[0] - a[0], b[2] - a[2]), 1, CLOTHS[(j + k) % 7]]);
    });
  }
  for (const s of [-1, 1]) for (let i = round(0.94 * N); i < N * 1.15; i += 3) {
    if (abs(i - N) < 10 || s > 0 && i > N + 22 && i < N + 37) continue;
    const a = P3(i, s * (HW + 2.7)), b = P3(i + 3, s * (HW + 2.7)), y = gy(a[0], a[2]), y2 = gy(b[0], b[2]);
    piece("fence", [a[0], y - 0.05, a[2]], 0, { c: i % 2 ? "#b0123c" : "#f6e2b8" });
    piece("rope", [(a[0] + b[0]) / 2, (y + y2) / 2 + 0.98, (a[2] + b[2]) / 2], [-atan2(y2 - y, 4.4), yaw(i + 1), 0]);
  }
  patches(new T.IcosahedronGeometry(1, 0), world.mg = new T.MeshStandardMaterial({ roughness: 0.95, emissive: "#ff7a10", emissiveIntensity: 0 }), mg, { cast: false });
  {
    const s = new T.Shape();
    s.moveTo(-0.42, 0);
    s.lineTo(0.42, 0);
    s.lineTo(0, -1.05);
    const m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.9 });
    m.onBeforeCompile = (o) => {
      o.uniforms.uTm = G.time;
      o.vertexShader = o.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTm;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.z+=-transformed.y*.32*sin(uTm*5.+instanceMatrix[3].x*2.+instanceMatrix[3].z);");
    };
    patches(new T.ShapeGeometry(s).rotateY(PI / 2), m, pen, {});
  }
  for (const b of Object.values(BT)) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(b.P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(b.N, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(b.U, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(b.C, 3));
    g.setIndex(b.I);
    const m = new T.Mesh(g, MT[b.k]);
    m.castShadow = b.k != "gold";
    m.receiveShadow = true;
    m.name = b.k;
    scene.add(m);
  }
  world.MT = MT;
  lake();
  const spots = (n, d0, d1, gap, f = () => 1, R_ = 390) => {
    const o = [];
    let g = 0;
    while (o.length < n && g++ < n * 50) {
      const x = r.r(-R_, R_), z = r.r(-R_, R_), k = near(x, z);
      if (k.d < d0 || k.d > d1 || hypot(x - LK.x, z - LK.z) < LK.r + 3 || hypot(x - FOX, z - FOZ) < 62 || z < -5 && z > -150 && abs(x - S1.x(z)) < 17 || hypot(x - CS.x, z - CS.z) < 31 || abs(x - PO.x) < PO.hl + 15 && abs(z - PO.z) < PO.hw + 17 || CT[k.i] > 0.05 && k.d < 62 || NR[k.i] > 0.3 && k.d < 34 || !f(x, z, k) || o.some((p) => hypot(p[0] - x, p[2] - z) < gap)) continue;
      const y = terrain(x, z);
      if (y < WY + 0.3) continue;
      o.push([x, y - 0.1, z]);
    }
    return o;
  };
  const vary = (l, a, b) => l.map((p) => [p, r() * 6.28, r.r(a, b)]), bark = tri("plas_c", "plas_n", 0.8, { color: "#6b4c36" });
  for (const sd of [3, 8]) {
    const [a, b] = treeGeo(sd), l = vary(spots(isPhone ? 32 : 66, HW + 9, 190, 11), 0.75, 1.45);
    l.forEach((e) => trunk(e, 0.42 * e[2], "tree"));
    patches(a, bark, l, {}, 260);
    patches(b, leafMat(0.012, "#dfe6c0"), l, { recv: true }, 260);
  }
  {
    const [a, b] = palmGeo(4), l = vary(spots(isPhone ? 20 : 44, HW + 11, 120, 7, (x, z) => hypot(x - LK.x, z - LK.z) < LK.r + 85), 0.8, 1.35);
    for (const [u, s] of [[0.93, 1], [0.938, -1], [0.17, 1], [0.175, -1], [0.182, 1], [0.19, -1], [0.91, 1], [0.905, -1]]) {
      const p = P3(round(u * N), s * (HW + 9.5));
      p[1] = gy(p[0], p[2]) - 0.1;
      l.push([p, r() * 6, r.r(1, 1.35)]);
    }
    l.forEach((e) => trunk(e, 0.34 * e[2], "palm"));
    patches(a, bark, l, {}, 260);
    patches(b, leafMat(0.01), l, { recv: true }, 260);
  }
  {
    const l = vary(spots(isPhone ? 26 : 70, HW + 4, 60, 5, (x, z, k) => DES[k.i] < 0.2), 0.8, 1.6);
    l.forEach((e) => bushes.push({ x: e[0][0], y: e[0][1], z: e[0][2], r: 1.3 * e[2], t: 0 }));
    patches(bushGeo(2, [1, 0], 22, 1.35, 1.9), leafMat(0.02, "#fff", 1), l, { recv: true }, 260);
  }
  patches(grassGeo(), leafMat(0.06, "#f6ecd2", 1), vary(spots(isPhone ? 600 : 5200, HW + 2.6, 85, 0.5), 0.5, 1.45), { cast: false, recv: true, layer: FINE }, 110);
  patches(grassGeo(), leafMat(0.05, "#9fb64c", 1), vary(spots(isPhone ? 300 : 2600, HW + 2.6, 110, 0.5, (x, z) => hypot(x - LK.x, z - LK.z) < LK.r + 46), 0.5, 1.3), { cast: false, recv: true, layer: FINE }, 110);
  {
    const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = V().fromBufferAttribute(p, i), n = 0.72 + 0.5 * fbm(v.x * 1.6 + 9, v.y * 1.6 + v.z * 1.3 + 4, 3);
      p.setXYZ(i, v.x * n * 1.3, v.y * n * 0.8, v.z * n);
    }
    g.computeVertexNormals();
    g.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
    patches(g, tri("plas_c", "wall_n", 0.3, { color: "#a97b57" }), rocks(vary(spots(isPhone ? 110 : 190, HW + 4.5, 190, 4), 0.3, 2.4), r), { recv: true }, 260);
  }
  crowdUp(r);
  world.pea = [];
  const fanG = new T.PlaneGeometry(3.3, 1.65, 12, 1).translate(0, 0.82, 0), fm = new T.MeshStandardMaterial({ map: TX_.fan, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.5, metalness: 0.15 });
  {
    const p = fanG.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, -0.12 * p.getX(i) ** 2 * 0 - 0.18 * p.getY(i));
  }
  fanG.computeVertexNormals();
  for (const [u, s] of [[0.21, -1], [0.35, 1], [0.69, 1], [0.71, -1], [0.865, 1], [0.905, 1], [0.88, -1]]) {
    const g = new T.Group(), b = beast("peacock"), f = new T.Mesh(fanG, fm);
    f.position.set(0, 0.5, -0.22);
    f.castShadow = true;
    g.add(b, f);
    const p = P3(round(u * N), s * (HW + 2.6));
    g.position.set(...p);
    g.position.y = gy(p[0], p[2]) - 0.02;
    g.rotation.y = yaw(round(u * N)) + PI / 2 * s * -1 + r.r(-0.5, 0.5);
    g.scale.setScalar(1.25);
    scene.add(g);
    world.pea.push({ g, f, i: round(u * N), t: 9, p: g.position.clone() });
  }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const b = beast("monkey");
    const p = P3(272, s * (24 + k * 7));
    b.position.set(p[0] - DX[272] * 1.7, terrain(p[0], p[2]) + 11, p[2] - DZ[272] * 1.7);
    b.rotation.y = yaw(272) + PI + r.r(-0.6, 0.6);
    b.scale.setScalar(1.5);
    scene.add(b);
  }
  {
    const s = new T.Shape();
    s.moveTo(0, 1);
    s.lineTo(0.85, 0);
    s.lineTo(0, -1);
    s.lineTo(-0.85, 0);
    const g = new T.ShapeGeometry(s), l = [];
    for (let i = 0; i < (isPhone ? 12 : 22); i++) {
      const p = P3(round(r.r(0.93, 1.16) * N), r.r(-55, 55));
      l.push({ x: p[0], y: p[1] + r.r(38, 84), z: p[2], h: r() * 6, s: r.r(1.6, 2.9) });
    }
    const K_ = inst(g, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.8, emissive: "#332211" }), l.map((e, i) => [[e.x, e.y, e.z], 0, e.s, CLOTHS[i % 7]]), { cast: false });
    K_.frustumCulled = false;
    world.up.push((t) => {
      l.forEach((e, i) => {
        _m4.compose(V(e.x + 5 * sin(t * 0.5 + e.h), e.y + 2.5 * sin(t * 0.9 + e.h * 2), e.z + 5 * cos(t * 0.43 + e.h)), _qq.setFromEuler(_e.set(0.6 + 0.2 * sin(t * 1.3 + e.h), e.h + 0.5 * sin(t * 0.7 + e.h), 0.6 * sin(t * 1.1 + e.h))), V(e.s, e.s, e.s));
        K_.setMatrixAt(i, _m4);
      });
      K_.instanceMatrix.needsUpdate = true;
    });
  }
  for (const [x, y, z, a, b, s] of [[60, 78, 60, "#e0245e", "#ffc531", 1], [-90, 95, 150, "#0f8f8a", "#fbeed2", 1.1], [230, 88, -20, "#ff8a1a", "#7a2fa8", 1.2], [-250, 80, -150, "#ffc531", "#c8142d", 1]]) {
    const pr = [[0.9, -10], [2.2, -8.8], [5.2, -4.8], [7.6, 0.2], [8.2, 3.8], [7.2, 7.6], [4.6, 10.3], [1.6, 11.6], [0, 11.8]].map((v) => new T.Vector2(...v)), g = new T.LatheGeometry(new T.SplineCurve(pr).getPoints(20), 32), c = [], p = g.attributes.position, A = new T.Color(a), B = new T.Color(b), Wt = new T.Color("#fff2d6");
    for (let i = 0; i < p.count; i++) {
      const k = floor((atan2(p.getZ(i), p.getX(i)) / PI / 2 + 1) % 1 * 16 + 0.01), y2 = p.getY(i), w = y2 > 1.2 && y2 < 4.2 ? Wt : k % 2 ? A : B;
      c.push(w.r, w.g, w.b);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    const m = new T.Group(), e = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide, emissive: "#fff", emissiveIntensity: 0.02 })), bk = new T.Mesh(BOX, new T.MeshStandardMaterial({ color: "#8d5a35" }));
    bk.position.y = -14;
    bk.scale.set(2, 1.6, 2);
    m.add(e, bk);
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      const o = new T.Mesh(CY(0.04, 0.04, 4, 4), new T.MeshBasicMaterial({ color: "#3a2a1a" }));
      o.position.set(i * 0.9, -11.6, j * 0.9);
      m.add(o);
    }
    m.scale.setScalar(s);
    scene.add(m);
    world.up.push((t) => {
      m.position.set(x + 8 * sin(t * 0.05 + x), y + 3 * sin(t * 0.23 + z), z + 8 * cos(t * 0.04));
      m.rotation.y = t * 0.03;
    });
  }
  {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0.35, 0, 0, -0.3, 1, 0, -0.1, 0, 0, 0.35, -1, 0, -0.1, 0, 0, -0.3], 3));
    g.computeVertexNormals();
    const n = 46, B = inst(g, new T.MeshBasicMaterial({ color: "#4a3b38", side: T.DoubleSide }), Array.from({ length: n }, () => [[0, 0, 0]]), { cast: false });
    B.frustumCulled = false;
    const o = Array.from({ length: n }, () => [r() * 6.28, r.r(20, 52), r.r(56, 84), r.r(0.5, 0.9)]);
    world.up.push((t) => {
      o.forEach(([a, R_, y, s], i) => {
        const w = a + t * 0.22 * s, f = 1 + 0 * i;
        _m4.compose(V(FOX + cos(w) * R_, y + 2 * sin(t + a), FOZ + sin(w) * R_), _qq.setFromEuler(_e.set(0, -w, 0.35 * sin(t * 9 * s + a))), V(1.1, 1 + 4 * sin(t * 9 * s + a), 1.1));
        B.setMatrixAt(i, _m4);
      });
      B.instanceMatrix.needsUpdate = true;
    });
  }
}
