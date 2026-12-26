const RJ = {
  /* joint: stiffness, damping, weight on inertia, lever */
  pel: [150, 15, 0.1, 0, 1, 0],
  sp: [130, 13, 0.16, 0, 1, 0],
  ch: [120, 12, 0.2, 0, 1, 0],
  nk: [110, 11, 0.2, 0, 1, 0],
  hd: [95, 8.5, 0.42, 0, 1, 0],
  mo: [260, 9, 0.55, 0, -0.3, 1],
  tt: [26, 3.4, 1.5, 0, -1, -0.25],
  ra: [150, 13, 0.42, -0.7, -0.7, 0],
  rf: [120, 10, 0.42, -0.5, -0.6, 0.3],
  rh: [110, 9, 0.4, -0.4, -0.7, 0.3],
  la: [95, 10, 0.55, 0.7, -0.7, 0],
  lf: [80, 8.5, 0.55, 0.5, -0.6, 0.3],
  lh: [70, 7, 0.5, 0.4, -0.7, 0.3],
  rt: [140, 14, 0.22, -0.7, -0.1, 0.5],
  rs: [62, 6.5, 0.55, -0.3, -0.9, -0.2],
  ro: [70, 7, 0.4, 0, -0.3, 1],
  lt: [140, 14, 0.22, 0.7, -0.1, 0.5],
  ls: [62, 6.5, 0.55, 0.3, -0.9, -0.2],
  lo: [70, 7, 0.4, 0, -0.3, 1]
};
const RK = Object.keys(RJ), SKN = "#b27d55";
let faceG, scarfN = 0;
const HS0 = 1.38, HS1 = 1.95;
function mkRider(tint, hero) {
  const rm = tintMat(), R = skinned("rider", hero ? [0] : [0, 1], rm);
  rm.userData.tint.value.set(tint).multiplyScalar(1.25);
  R.mat = rm;
  R.g.scale.setScalar(1.3);
  R.g.rotation.order = "YXZ";
  R.J = {};
  for (const k of RK) R.J[k] = { a: [0, 0, 0], v: [0, 0, 0], t: [0, 0, 0] };
  R.kk = 1;
  R.limp = 0;
  R.o = [0, 0, 0];
  R.ov = [0, 0, 0];
  R.pp = V();
  R.pv = V();
  R.pa = V();
  R.al = V();
  R.first = 1;
  R.em = null;
  R.gest = 2 + random() * 3;
  R.bl = 1 + random() * 3;
  R.f = { open: 0, brow: 0, blink: 0, gx: 0, gy: 0 };
  R.hang = 0;
  const hr = R.B.hd.userData.r;
  R.hat = new T.Group();
  R.hat.position.set(0, 0.71 - hr[1], -0.02);
  R.B.hd.add(R.hat);
  R.hs = HS0;
  R.B.hd.scale.setScalar(R.hs);
  R.hq = 0;
  R.hqv = 0;
  faceG != null ? faceG : faceG = { e: new T.SphereGeometry(0.027, 18, 14), l: new T.SphereGeometry(0.0295, 18, 10, 0, 2 * PI, 0, PI * 0.52), i: new T.SphereGeometry(0.0148, 14, 10), p: new T.SphereGeometry(88e-4, 12, 8), ir: new T.MeshStandardMaterial({ color: "#4a2a16", roughness: 0.18 }), b: new T.CapsuleGeometry(95e-4, 0.05, 4, 10).rotateZ(PI / 2), m: new T.SphereGeometry(0.036, 18, 12), t: new T.SphereGeometry(0.022, 12, 8), w: new T.MeshStandardMaterial({ color: "#e9dfcf", roughness: 0.3 }), k: new T.MeshStandardMaterial({ color: "#140b08", roughness: 0.2 }), br: new T.MeshStandardMaterial({ color: "#1d1410", roughness: 0.9 }), in_: new T.MeshStandardMaterial({ color: "#3a0a10", roughness: 0.8 }), tg: new T.MeshStandardMaterial({ color: "#a8484a", roughness: 0.6 }), sk: new T.MeshStandardMaterial({ color: SKN, roughness: 0.8 }) };
  const F = new T.Group(), mk = (g, m, x, y, z) => {
    const e = new T.Mesh(g, m);
    e.position.set(x - hr[0], y - hr[1], z - hr[2]);
    F.add(e);
    return e;
  };
  R.B.hd.add(F);
  R.face = F;
  R.ey = [];
  R.pu = [];
  R.bw = [];
  R.ld = [];
  for (const s of [-1, 1]) {
    const e = mk(faceG.e, faceG.w, s * 0.047, 0.866, 0.144), i = new T.Mesh(faceG.i, faceG.ir), p = new T.Mesh(faceG.p, faceG.k);
    p.position.z = 82e-4;
    i.position.z = 0.0162;
    i.add(p);
    e.add(i);
    e.rotation.y = s * 0.14;
    R.ey.push(e);
    R.pu.push(i);
    const l = new T.Mesh(faceG.l, faceG.sk);
    e.add(l);
    R.ld.push(l);
    const b = mk(faceG.b, faceG.br, s * 0.05, 0.908, 0.163);
    b.rotation.y = s * 0.32;
    R.bw.push(b);
  }
  R.mo = mk(faceG.m, faceG.in_, 0, 0.742, 0.146);
  const tg = new T.Mesh(faceG.t, faceG.tg);
  tg.position.set(0, -0.014, 0.018);
  tg.scale.set(1.1, 0.6, 1);
  R.mo.add(tg);
  {
    const n = 10, g = new T.BufferGeometry(), I = [];
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 6), 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute("normal", new T.BufferAttribute(new Float32Array(n * 6), 3).setUsage(T.DynamicDrawUsage));
    for (let i = 0; i < n - 1; i++) {
      const a = i * 2;
      I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    g.setIndex(I);
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: tint, roughness: 0.75, side: T.DoubleSide }));
    m.frustumCulled = false;
    m.castShadow = true;
    R.sc = { m, n, p: Array.from({ length: n }, () => V()), q: Array.from({ length: n }, () => V()), on: 0 };
  }
  return R;
}
const setJ = (R, k, x, y = 0, z = 0) => {
  const t = R.J[k].t;
  t[0] = x;
  t[1] = y;
  t[2] = z;
};
const addJ = (R, k, x, y = 0, z = 0) => {
  const t = R.J[k].t;
  t[0] += x;
  t[1] += y;
  t[2] += z;
};
const AP = { ready: [0.15, -0.22, 0.08, -1.1, 1.15, -0.82, -0.19, -0.09, 0.16], wind: [-0.56, 0.8, -2.1, -0.12, -0.06, -0.02, 0.07, 0.09, 0.44], hit: [-0.54, -0.65, -0.19, -0.51, -0.38, 0.44, -0.09, -0.16, 0.26], rope: [-0.55, -0.34, -0.49, -0.27, -0.23, -0.47, 0, 0, 0], tache: [-0.66, -0.85, 0.42, -0.83, -0.99, 0.72, -0.06, -0.03, 0.04], headL: [-1.09, -1.22, 1.29, -0.25, -0.16, 0.23, 0, 0, 0], fist: [-0.85, -0.86, 0.6, -0.47, -0.35, 0.5, 0, 0, 0], point: [-0.63, -1.42, 0.58, 0.1, 0.12, 0.09, 0, 0, 0] };
const arm = (R, s, p, k = 1) => {
  ["a", "f", "h"].forEach((j, i) => {
    const t = R.J[s + j].t;
    for (let q = 0; q < 3; q++) t[q] = lerp(t[q], p[i * 3 + q], k);
  });
};
const emote = (e, k, d = 1) => {
  var _a;
  const R = (_a = e == null ? void 0 : e.m) == null ? void 0 : _a.R;
  if (R && (!R.em || R.em.k != k)) R.em = { k, t: 0, d };
};
function pupStep(R, F, dt, far) {
  const l = R.limp, kk = R.kk * (1 - l * 0.955), cc = 1 - l * 0.72, g = 1 + l * 1.4, n = far ? 1 : dt > 0.02 ? 2 : 1, h = min(dt, 0.034) / n;
  for (const k of RK) {
    const [K_, C_, w, dx, dy, dz] = RJ[k], j = R.J[k], a = j.a, v = j.v, t = j.t, W = w * g * (l > 0.3 ? 1.1 : 1), tx = (dy * F.z - dz * F.y) * W, ty = (dz * F.x - dx * F.z) * W * 0.5, tz = (dx * F.y - dy * F.x) * W, lm = l > 0.3 ? 1.9 : k == "tt" ? 1.5 : 3.4;
    for (let i = 0; i < n; i++) {
      v[0] = (v[0] + (K_ * kk * (t[0] - a[0]) + tx) * h) / (1 + C_ * cc * h);
      v[1] = (v[1] + (K_ * kk * (t[1] - a[1]) + ty) * h) / (1 + C_ * cc * h);
      v[2] = (v[2] + (K_ * kk * (t[2] - a[2]) + tz) * h) / (1 + C_ * cc * h);
      for (let q = 0; q < 3; q++) {
        v[q] = clamp(v[q], -42, 42);
        a[q] += v[q] * h;
        if (a[q] > lm) {
          a[q] = lm;
          v[q] *= -0.3;
        } else if (a[q] < -lm) {
          a[q] = -lm;
          v[q] *= -0.3;
        }
      }
    }
    R.B[k].rotation.set(a[0], a[1], a[2]);
  }
}
function faceStep(R, dt, o, b, gx = 0, gy = 0) {
  const f = R.f;
  f.open = damp(f.open, o, 16, dt);
  f.brow = damp(f.brow, b, 12, dt);
  f.gx = damp(f.gx, gx, 10, dt);
  f.gy = damp(f.gy, gy, 10, dt);
  if ((R.bl -= dt) < 0) {
    R.bl = 1.4 + random() * 3.4;
    f.blink = 1;
  }
  f.blink = max(0, f.blink - dt * 7);
  const c = f.blink > 0 ? 1 - abs(f.blink - 0.5) * 2 : 0, op = -0.62 - 0.42 * max(0, f.brow) + 0.34 * max(0, -f.brow);
  for (let i = 0; i < 2; i++) {
    R.ld[i].rotation.x = lerp(op, 1.25, c);
    R.pu[i].position.set(clamp(f.gx, -1, 1) * 85e-4, clamp(f.gy, -1, 1) * 7e-3, 0.0158);
    const s = i ? 1 : -1;
    R.bw[i].position.y = 0.908 - 0.7 + 0.02 * max(0, f.brow) - 0.011 * max(0, -f.brow);
    R.bw[i].rotation.z = -s * (0.08 + f.brow * 0.3);
  }
  R.mo.scale.set(0.75 + 0.35 * f.open, 0.12 + 1.05 * f.open, 0.7);
}
const _rq = new T.Quaternion(), _rq2 = new T.Quaternion(), _rv = V(), _rf = V(), _rw = V();
function scarfStep(R, dt, flow, minY) {
  const s = R.sc;
  if (!s.on) {
    scene.add(s.m);
    s.on = 1;
    s.rst = 1;
  }
  const n = s.n, L = 0.135 * (R.szW || 1);
  R.B.ch.updateWorldMatrix(true, false);
  const r = R.B.ch.userData.r;
  _rv.set(0.07 - r[0], 0.6 - r[1], -0.1 - r[2]).applyMatrix4(R.B.ch.matrixWorld);
  if (s.rst || s.p[0].distanceToSquared(_rv) > 9) {
    for (let i = 0; i < n; i++) {
      s.p[i].copy(_rv);
      s.p[i].y -= i * L * 0.5;
      s.p[i].z -= i * L * 0.4;
      s.q[i].copy(s.p[i]);
    }
    s.rst = 0;
  }
  const d = min(dt, 0.034), dr = exp(-3.2 * d);
  if (d > 0) for (let i = 1; i < n; i++) {
    const p = s.p[i], q = s.q[i], vx = (p.x - q.x) * dr, vy = (p.y - q.y) * dr, vz = (p.z - q.z) * dr;
    q.copy(p);
    const w = 0.35 + 0.65 * i / n, f = tNow * 9 + i * 0.9 + R.g.id;
    p.x += vx + (-flow.x * 2.2 * w + sin(f) * (1.5 + abs(flow.x) * 0.35)) * d * d * 3;
    p.y += vy - (9.5 - min(8, hypot(flow.x, flow.z) * 0.34) - cos(f * 1.3) * 2.6) * d * d;
    p.z += vz + (-flow.z * 2.2 * w + cos(f * 0.8) * (1.5 + abs(flow.z) * 0.35)) * d * d * 3;
  }
  s.p[0].copy(_rv);
  for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) {
    const a = s.p[i - 1], b = s.p[i];
    _rw.subVectors(b, a);
    const l = _rw.length() || 1e-4, k = (l - L) / l;
    if (i == 1) b.addScaledVector(_rw, -k);
    else {
      a.addScaledVector(_rw, k * 0.5);
      b.addScaledVector(_rw, -k * 0.5);
    }
    if (i == 1) a.copy(_rv);
    if (b.y < minY) b.y = minY;
  }
  const P = s.m.geometry.attributes.position, N_ = s.m.geometry.attributes.normal, wd = 0.075 * (R.szW || 1);
  for (let i = 0; i < n; i++) {
    const a = s.p[max(0, i - 1)], b = s.p[min(n - 1, i + 1)];
    _rw.subVectors(b, a).normalize();
    _rf.set(_rw.z, 0, -_rw.x);
    if (_rf.lengthSq() < 0.01) _rf.set(1, 0, 0);
    _rf.normalize();
    const tw_ = 0.35 * sin(tNow * 4 + i * 0.7);
    _rf.y += tw_;
    const w = wd * (i == 0 ? 0.45 : 1) * (i == n - 1 ? 0.8 : 1);
    P.setXYZ(i * 2, s.p[i].x - _rf.x * w, s.p[i].y - _rf.y * w, s.p[i].z - _rf.z * w);
    P.setXYZ(i * 2 + 1, s.p[i].x + _rf.x * w, s.p[i].y + _rf.y * w, s.p[i].z + _rf.z * w);
    _rf.cross(_rw).normalize();
    if (_rf.y < 0) _rf.negate();
    N_.setXYZ(i * 2, _rf.x, _rf.y, _rf.z);
    N_.setXYZ(i * 2 + 1, _rf.x, _rf.y, _rf.z);
  }
  P.needsUpdate = N_.needsUpdate = true;
}
const scarfOff = (R) => {
  if (R.sc.on) {
    scene.remove(R.sc.m);
    R.sc.on = 0;
  }
};
function headPop(R, ay, dt) {
  const d = min(dt, 0.034);
  R.hqv += (clamp(ay * 0.05, -3.4, 3.4) - R.hq * 210 - R.hqv * 9) * d;
  R.hq = clamp(R.hq + R.hqv * d, -0.3, 0.34);
  const q = R.hq * 0.9, s = R.hs;
  R.B.hd.scale.set(s * (1 - q * 0.45), s * (1 + q), s * (1 - q * 0.45));
}
function rideAct(E, p, dt) {
  const R = E.R, B = E.B, g = p.gait, t = p.t, s = clamp(p.v / 25, 0, 1.7), run = min(1, s * 1.5), st = p.st, w = p.whT, far = E.lod == 1;
  dt = min(dt, 0.05);
  B.body.updateWorldMatrix(true, false);
  _rv.copy(E.seat).applyMatrix4(B.body.matrixWorld);
  const sc = B.body.matrixWorld.getMaxScaleOnAxis();
  R.szW = sc;
  if (R.first || _rv.distanceToSquared(R.pp) > 16) {
    R.pp.copy(_rv);
    R.pv.set(0, 0, 0);
    R.pa.set(0, 0, 0);
    R.first = 0;
    R.sc.rst = 1;
  }
  if (dt > 1e-4) {
    _rw.subVectors(_rv, R.pp).divideScalar(dt);
    _rf.subVectors(_rw, R.pv).divideScalar(dt);
    const m = _rf.length();
    if (m > 170) _rf.multiplyScalar(170 / m);
    R.pa.lerp(_rf, 0.45);
    R.pv.copy(_rw);
    R.pp.copy(_rv);
  }
  B.body.matrixWorld.decompose(_rf, _rq, _rw);
  _rq.invert();
  R.al.copy(R.pa).applyQuaternion(_rq).divideScalar(max(0.6, sc));
  const al = R.al, o = R.o, v = R.ov, grav = 24 * tw.g;
  const hold = p.fly > 0 || R.hang > 0 ? 0 : 1;
  if (dt > 0) {
    v[1] += (-grav - al.y * 0.85) * dt;
    if (o[1] > 0.22) v[1] -= (o[1] - 0.22) * 190 * dt;
    v[1] *= exp(-1.4 * dt);
    o[1] += v[1] * dt;
    if (o[1] < 0) {
      o[1] = 0;
      v[1] = abs(v[1]) > 1.2 ? -v[1] * 0.32 : 0;
    }
    if (o[1] > 0.75) {
      o[1] = 0.75;
      v[1] = min(0, v[1]);
    }
    v[0] += (-al.x * 0.42 - 95 * o[0] - 9 * v[0]) * dt;
    v[2] += (-al.z * 0.34 - 110 * o[2] - 10 * v[2]) * dt;
    o[0] = clamp(o[0] + v[0] * dt, -0.3, 0.3);
    o[2] = clamp(o[2] + v[2] * dt, -0.3, 0.3);
  }
  const G_ = R.g;
  let em = R.em;
  if (em && (em.t += dt) > em.d) em = R.em = null;
  const id = 1 - min(1, s * 3);
  const lean = clamp(-al.z * 0.012, -0.28, 0.3), up = o[1];
  setJ(R, "pel", 0.03, 0, 0);
  setJ(R, "sp", 0.07 + 0.1 * run + 0.05 * sin(g * 2) * run - lean * 0.4, -st * 0.1, st * 0.1);
  setJ(R, "ch", 0.05 + 0.08 * run + 0.04 * sin(g * 2 + 0.6) * run, -st * 0.14, st * 0.12 + 0.03 * sin(g) * run);
  setJ(R, "nk", -0.05 * run, -st * 0.12, -st * 0.04);
  setJ(R, "hd", -0.1 * run - 0.05, -st * 0.42, -st * 0.12);
  setJ(R, "mo", 0, 0, 0);
  setJ(R, "tt", 0.12, 0, 0);
  arm(R, "l", AP.rope);
  arm(R, "r", AP.ready);
  const kick = p.boost ? 0.34 * sin(g * 2 + 0.5) : 0.08 * sin(g * 2) * run;
  for (const [a, q] of [["l", 1], ["r", -1]]) {
    setJ(R, a + "t", -0.02 - up * 0.9, 0, q * (up * 0.25));
    setJ(R, a + "s", 0.05 + kick * q * 0 + max(0, kick) - up * 0.6, 0, q * -0.05);
    setJ(R, a + "o", -0.1 + 0.2 * up, 0, 0);
  }
  let open = p.boost ? 0.28 : 0, brow = p.boost ? -0.35 : 0.1, gx = st * -0.8, gy = 0;
  R.kk = 1;
  R.limp = 0;
  G_.rotation.set(0, 0, 0);
  let px = 0, py = 0, pz = 0;
  if (p.air) {
    const f = min(1, (p.airT || 0.4) * 3);
    addJ(R, "la", -0.5 * f, 0, 0.9 * f);
    addJ(R, "lt", -0.45 * f, 0, 0.1);
    addJ(R, "rt", -0.45 * f, 0, -0.1);
    addJ(R, "ls", -0.5 * f + 0.25 * sin(t * 17), 0, 0);
    addJ(R, "rs", -0.5 * f + 0.25 * sin(t * 17 + 2), 0, 0);
    open = 0.75;
    brow = 0.9;
    addJ(R, "hd", -0.12 * f, 0, 0);
  }
  if (w < 0.62 && !(p.fly > 0)) {
    const a = smooth(0, 0.055, w) * (1 - smooth(0.055, 0.075, w)), b = smooth(0.055, 0.1, w) * (1 - smooth(0.3, 0.6, w));
    R.kk = w < 0.2 ? 3.2 : 1.3;
    arm(R, "r", AP.wind, a);
    arm(R, "r", AP.hit, b);
    addJ(R, "ch", -0.08 * a + 0.1 * b, 0.25 * a - 0.72 * b, 0.08 * a);
    addJ(R, "sp", 0, 0.1 * a - 0.34 * b, 0);
    addJ(R, "hd", 0.05 * b, 0.1 * a - 0.5 * b, 0.1 * b);
    addJ(R, "la", -0.25 * b, 0, 0.12 * b);
    open = max(open, b * 0.55);
    brow = -0.9 * b;
    gx = -0.8 * b;
    gy = -0.5 * b;
  }
  if (p.trick > 0) {
    const q = p.trick;
    G_.rotation.y = q * 2 * PI;
    py += sin(q * PI) * 1;
    setJ(R, "la", 0, 0, 2.2);
    setJ(R, "lf", 0, 0, 0.5);
    setJ(R, "ra", 0, 0, -2.2);
    setJ(R, "rf", 0, 0, -0.4);
    setJ(R, "lt", -0.6, 0, 0.35);
    setJ(R, "rt", -0.6, 0, -0.35);
    open = 1;
    brow = 1;
  }
  if (p.dance) {
    const b = t * 13, k = sin(b);
    setJ(R, "la", -0.3, 0, 1.9 + 0.5 * k);
    setJ(R, "lf", -0.5, 0, 0.9 + 0.5 * sin(b + 1));
    setJ(R, "lh", 0, 1.2 * k, 0.4);
    setJ(R, "ra", -0.3, 0, -1.9 + 0.5 * k);
    setJ(R, "rf", -0.5, 0, -0.9 + 0.5 * sin(b + 1));
    addJ(R, "sp", 0, 0.3 * k, 0.22 * k);
    addJ(R, "ch", -0.1, 0, -0.3 * k);
    addJ(R, "hd", 0, 0, 0.28 * k);
    py += 0.12 * abs(k);
    open = 0.6 + 0.2 * k;
    brow = 0.7;
  }
  if (p.joy) {
    const b = t * 9;
    setJ(R, "la", -0.25, 0, 2 + 0.4 * sin(b));
    setJ(R, "lf", -0.35, 0, 0.5 + 0.4 * sin(b * 1 + 0.8));
    setJ(R, "ra", -0.25, 0, -2 + 0.4 * sin(b + 2));
    setJ(R, "rf", -0.35, 0, -0.5 + 0.4 * sin(b + 2.8));
    addJ(R, "ch", -0.16, 0.22 * sin(b * 0.5), 0);
    addJ(R, "hd", -0.18, 0.2 * sin(b * 0.5 + 0.6), 0.08 * sin(b));
    py += 0.16 * abs(sin(b));
    open = 0.9;
    brow = 0.8;
    R.kk = 1.2;
  }
  if (p.scare > 0) {
    const k = min(1, p.scare);
    arm(R, "l", AP.headL);
    addJ(R, "ch", 0.28 * k, 0, 0.05 * sin(t * 31));
    addJ(R, "hd", 0.25 * k, 0.3 * sin(t * 5), 0.08 * sin(t * 33));
    open = 0.7;
    brow = 1;
    gy = 0.9;
  }
  if (p.shakeH > 0 || p.grab > 0.2 && !(p.fly > 0)) {
    arm(R, "l", AP.headL);
    addJ(R, "lf", 0.3 * sin(t * 23), 0, 0);
    addJ(R, "hd", -0.1, 0.3 * sin(t * 19), 0);
    open = 0.8;
    brow = 1;
  }
  if (em && !(p.fly > 0)) {
    const u = em.t / em.d, k = smooth(0, 0.18, u) * smooth(1, 0.82, u);
    if (em.k == "laugh") {
      addJ(R, "ch", -0.22 * k, 0, 0);
      addJ(R, "hd", -0.35 * k + 0.12 * sin(t * 24) * k, 0, 0);
      addJ(R, "sp", 0.07 * sin(t * 24) * k, 0, 0);
      open = 0.95;
      brow = 0.5;
    }
    if (em.k == "fist") {
      arm(R, "l", AP.fist, k);
      addJ(R, "lf", 0.45 * sin(t * 17) * k, 0, 0);
      addJ(R, "ch", 0.14 * k, 0.3 * k, 0);
      addJ(R, "hd", 0.1, 0.35 * k, 0);
      open = 0.6 + 0.3 * sin(t * 17);
      brow = -1;
    }
    if (em.k == "wave") {
      setJ(R, "la", -0.4 * k - 0.3, 0, 2.2 * k - 0.3);
      setJ(R, "lf", -0.3, 0, 0.55 * sin(t * 10) * k + 0.3);
      addJ(R, "hd", 0, 0.35 * k, 0.08);
      open = 0.45;
      brow = 0.6;
    }
    if (em.k == "tache") {
      arm(R, "l", AP.tache, k);
      addJ(R, "lh", 0.25 * sin(t * 9) * k, 0, 0.2 * cos(t * 9) * k);
      addJ(R, "hd", 0.03, 0.14 * k, 0.06 * k);
      setJ(R, "mo", 0, 0, 0.12 * sin(t * 9) * k);
      brow = 0.35;
      gx = 0.6;
    }
    if (em.k == "ouch") {
      addJ(R, "ch", 0.3 * k, 0, 0.2 * sin(t * 20) * k);
      addJ(R, "hd", 0.2 * k, 0, 0.35 * sin(t * 20) * k);
      open = 0.7;
      brow = -0.8;
    }
    if (em.k == "look") {
      addJ(R, "ch", 0, 0.45 * k, 0);
      addJ(R, "nk", 0, 0.3 * k, 0);
      addJ(R, "hd", 0, 0.75 * k, 0);
      gx = 0.8;
    }
    if (em.k == "point") {
      arm(R, "l", AP.point, k);
      addJ(R, "hd", -0.05, 0.1, 0);
      open = 0.7;
      brow = -0.2;
    }
  } else if (id > 0.6 && !p.fly && (R.gest -= dt) < 0) {
    R.gest = 3.5 + random() * 5;
    R.em = { k: ["tache", "look", "wave", "tache", "laugh"][floor(random() * 5)], t: 0, d: 1.7 + random() * 0.8 };
  }
  if (id > 0.3 && !em) addJ(R, "hd", 0.03 * sin(t * 1.1), 0.28 * sin(t * 0.55) * id, 0), addJ(R, "ch", 0.025 * sin(t * 1.7), 0, 0);
  if (R.hang > 0) {
    R.hang = max(0, R.hang - dt);
    const q = R.side || 1, u = 1 - R.hang / 1.25, k = smooth(0, 0.16, u) * smooth(1, 0.72, u);
    px += q * 0.92 * k;
    py += -1.02 * k;
    G_.rotation.z = -q * 1 * k;
    setJ(R, "la", -0.4, 0, q > 0 ? 0.4 : 2.5);
    setJ(R, "lf", -0.3, 0, 0.2);
    setJ(R, "ra", -0.4, 0, q > 0 ? -2.5 : -0.4);
    setJ(R, "rf", -0.3, 0, -0.2);
    const f = sin(t * 15);
    setJ(R, "lt", 0.45 + 0.5 * f, 0, -0.35);
    setJ(R, "rt", 0.45 - 0.5 * f, 0, 0.35);
    setJ(R, "ls", 0.4 + 0.6 * f, 0, 0);
    setJ(R, "rs", 0.4 - 0.6 * f, 0, 0);
    open = 1;
    brow = 1;
    gy = 0.6;
    R.kk = 0.8;
  }
  const F = _rf.copy(al).multiplyScalar(-1);
  if (p.fly > 0) {
    const q = 1 - p.fly, y = sin(q * PI);
    px += y * 0.75;
    py += y * 6.2;
    pz -= y * 1.9;
    G_.rotation.set(-q * PI * 4 - 0, q * 2.2, 0.5 * y);
    R.limp = smooth(0, 0.05, q) * smooth(1, 0.86, q);
    F.set(sin(t * 13) * 34, -20 + sin(t * 9) * 30, cos(t * 11) * 34);
    open = 1;
    brow = 1;
  }
  G_.position.set(E.seat.x + o[0] + px, E.seat.y + o[1] + py + 0.03 * sin(g * 2) * run, E.seat.z + o[2] + pz);
  const lb = p.lb;
  if (lb && lb.k > 0.01 && !(p.fly > 0) && !(R.hang > 0)) {
    const k = lb.k, a = lb.a;
    addJ(R, "sp", 0, a * 0.13 * k, 0);
    addJ(R, "ch", -0.03 * k, a * 0.2 * k, 0);
    addJ(R, "nk", 0, a * 0.22 * k, 0);
    R.J.hd.t[1] = lerp(R.J.hd.t[1], a * 0.45, k);
    R.J.hd.t[0] = lerp(R.J.hd.t[0], -0.12, k);
    open = max(open, 0.42 * k);
    brow = lerp(brow, 0.6, k);
  }
  headPop(R, al.y, dt);
  if (em && em.k == "laugh") open = 0.55 + 0.45 * sin(t * 21);
  if (p.boost && open < 0.5) open = 0.34 + 0.16 * sin(t * 17);
  pupStep(R, F, dt, far);
  if (R.photo) R.ph.value = damp(R.ph.value, open, open > R.ph.value ? 26 : 11, dt);
  if (!far) {
    if (!R.photo) faceStep(R, dt, open, brow, gx, gy);
    _rw.copy(R.pv);
    if (E.g.visible && G_.visible) scarfStep(R, dt, _rw, E.g.position.y + 3.15 * sc);
    else scarfOff(R);
  } else scarfOff(R);
}
function looseAct(R, o, dt) {
  const t = tNow;
  if (o.down) {
    R.limp = damp(R.limp, 0, 3, dt);
    setJ(R, "pel", 0, 0, 0);
    setJ(R, "sp", 0.12, 0, 0.1 * sin(t * 3));
    setJ(R, "ch", 0.12, 0, 0.1 * sin(t * 3 + 0.5));
    setJ(R, "hd", 0.1, 0.5 * sin(t * 3.2), 0.28 * sin(t * 3.2 + 1));
    setJ(R, "la", 0.25, 0, -0.1);
    setJ(R, "lf", -0.1, 0, 0);
    setJ(R, "ra", -1.2, 0, -0.8);
    setJ(R, "rf", -1.4, 0, 0.9);
    setJ(R, "lt", -0.55, -0.3, 0);
    setJ(R, "rt", -0.55, 0.3, 0);
    setJ(R, "ls", -1.05, 0, 0);
    setJ(R, "rs", -1.05, 0, 0);
    faceStep(R, dt, 0.25, 0.3, sin(t * 5), cos(t * 5));
  } else {
    const fl = o.flap > 0 ? sin(o.flap * 38) : 0, spin = o.spin;
    R.limp = damp(R.limp, o.hit ? 1 : o.glide ? 0.35 : 0.7, o.hit ? 30 : 4, dt);
    setJ(R, "pel", 0, 0, 0);
    setJ(R, "sp", -0.18, 0, 0);
    setJ(R, "ch", -0.22, 0, o.st * 0.2);
    setJ(R, "nk", -0.25, 0, 0);
    setJ(R, "hd", -0.45, -o.st * 0.3, 0);
    setJ(R, "la", -0.2, 0.2, 1.5 + 0.35 * sin(t * 19) + fl * 0.9);
    setJ(R, "lf", -0.1, 0, 0.25 + 0.3 * sin(t * 21));
    setJ(R, "ra", -0.2, -0.2, -1.5 - 0.35 * sin(t * 20 + 1) - fl * 0.9);
    setJ(R, "rf", -0.1, 0, -0.25 - 0.3 * sin(t * 22));
    setJ(R, "lt", 0.75 + 0.3 * sin(t * 14), 0, -0.3);
    setJ(R, "rt", 0.75 - 0.3 * sin(t * 14), 0, 0.3);
    setJ(R, "ls", 0.5 + 0.4 * sin(t * 15), 0, 0);
    setJ(R, "rs", 0.5 - 0.4 * sin(t * 15), 0, 0);
    faceStep(R, dt, 1, o.hit ? -0.6 : 1, 0, 0);
  }
  if (R.photo) R.ph.value = damp(R.ph.value, o.down ? 0.15 + 0.1 * sin(t * 3) : 0.85 + 0.15 * sin(t * 23), 14, dt);
  pupStep(R, o.F, dt, 0);
}
