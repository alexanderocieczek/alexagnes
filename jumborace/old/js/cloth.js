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
const CLOTH = [], CLMAX = isPhone ? 3 : 9, CLKEEP = isPhone ? 6 : 18, clothM = {};
const _ca = V(), _cb = V(), _cq = new T.Quaternion();
function mkCloth(kind) {
  const tent = kind == "tent", nu = tent ? 20 : kind == "drape" ? 3 : 11, nv = tent ? 9 : 7, wrapU = tent, n = nu * nv, cu = wrapU ? nu : nu - 1, ix = (i, j) => i % nu * nv + j;
  const c = { kind, nu, nv, n, p: new Float32Array(n * 3), q: new Float32Array(n * 3), nr: new Float32Array(n * 3), im: new Float32Array(n).fill(1), L: [], on: 0, age: 0, still: 0, f: [0, 0, 0, 0, 0] };
  const link = (a, b) => c.L.push([a, b, 0]);
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    if (j < nv - 1) link(ix(i, j), ix(i, j + 1));
    if (i < cu) link(ix(i, j), ix(i + 1, j));
    if (i < cu && j < nv - 1) {
      link(ix(i, j), ix(i + 1, j + 1));
      link(ix(i + 1, j), ix(i, j + 1));
    }
    if (j < nv - 2) link(ix(i, j), ix(i, j + 2));
  }
  const map = [], I = [], C = [], M_ = [];
  for (let i = 0; i < cu; i++) {
    const b = map.length;
    for (let j = 0; j < nv; j++) {
      map.push(ix(i, j), ix(i + 1, j));
      const on = kind == "drape" ? 1 : (tent ? i >> 1 : i) % 2, w = on ? [1, 1, 1] : [0.96, 0.86, 0.65], g2 = tent && j == 4 || kind == "drape" && j == nv - 2 ? [0.79, 0.45, 0.07] : w;
      for (let k = 0; k < 2; k++) {
        C.push(...g2, 1);
        M_.push(on && g2 == w ? 1 : 0);
      }
      if (j < nv - 1) {
        const a = b + j * 2;
        I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
  }
  c.map = map;
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(new Float32Array(map.length * 3), 3).setUsage(T.DynamicDrawUsage));
  g.setAttribute("normal", new T.BufferAttribute(new Float32Array(map.length * 3), 3).setUsage(T.DynamicDrawUsage));
  g.setAttribute("color", new T.Float32BufferAttribute(C, 4));
  g.setAttribute("aM", new T.Float32BufferAttribute(M_, 1));
  g.setIndex(I);
  const m = tintMat({ roughness: 0.85, side: T.DoubleSide });
  m.shadowSide = T.DoubleSide;
  c.mat = m;
  c.m = new T.Mesh(g, m);
  c.m.frustumCulled = false;
  c.m.castShadow = c.m.receiveShadow = true;
  c.m.visible = false;
  scene.add(c.m);
  c.tri = [];
  for (let i = 0; i < cu; i++) for (let j = 0; j < nv - 1; j++) c.tri.push(ix(i, j), ix(i, j + 1), ix(i + 1, j), ix(i + 1, j), ix(i, j + 1), ix(i + 1, j + 1));
  return c;
}
function clothDraw(c, src = c.p) {
  const N_ = c.nr, p = src;
  N_.fill(0);
  const t = c.tri;
  for (let k = 0; k < t.length; k += 3) {
    const a = t[k] * 3, b = t[k + 1] * 3, d = t[k + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const o of [a, b, d]) {
      N_[o] += x;
      N_[o + 1] += y;
      N_[o + 2] += z;
    }
  }
  const g = c.m.geometry, P = g.attributes.position.array, Q_ = g.attributes.normal.array, mp = c.map;
  for (let i = 0; i < mp.length; i++) {
    const o = mp[i] * 3, x = N_[o], y = N_[o + 1], z = N_[o + 2], l = 1 / (hypot(x, y, z) || 1);
    P[i * 3] = p[o];
    P[i * 3 + 1] = p[o + 1];
    P[i * 3 + 2] = p[o + 2];
    Q_[i * 3] = x * l;
    Q_[i * 3 + 1] = y * l;
    Q_[i * 3 + 2] = z * l;
  }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
}
function clothTry(e, vx, vy, vz) {
  const k = e.t.n;
  if (k != "tent" && k != "awning" && k != "drape") return false;
  const live = CLOTH.filter((c2) => c2.on == 1).length;
  if (live >= CLMAX || k == "drape" && live > CLMAX * 0.6) return false;
  if (me && (e.x - me.x) ** 2 + (e.z - me.z) ** 2 > (k == "tent" ? 4200 : 1800)) return false;
  let c = CLOTH.find((c2) => !c2.on && c2.kind == k);
  if (!c) {
    if (CLOTH.length >= CLKEEP) {
      const o = CLOTH.filter((c2) => c2.on == 2 && c2.kind == k).sort((a, b) => b.age - a.age)[0];
      if (!o) return false;
      clothEnd(o);
      c = o;
    } else CLOTH.push(c = mkCloth(k));
  }
  const s = e.s, cen = e.t.c, at3 = (i, x, y, z, ex = 0, ey = 0, ez = 0) => {
    _ca.set(x - cen.x, y - cen.y, z - cen.z).multiplyScalar(s).applyQuaternion(e.q);
    const o = i * 3;
    c.p[o] = e.x + _ca.x;
    c.p[o + 1] = e.y + _ca.y;
    c.p[o + 2] = e.z + _ca.z;
    const h = 1 / 60;
    c.q[o] = c.p[o] - ex * h;
    c.q[o + 1] = c.p[o + 1] - ey * h;
    c.q[o + 2] = c.p[o + 2] - ez * h;
  };
  if (k == "tent") {
    const pr = [[0.1, 4.1], [0.95, 3.7], [1.85, 3.25], [2.8, 2.7], [3.68, 2.2], [3.12, 2.12], [3.1, 1.4], [3.15, 0.7], [3.2, 0.02]];
    for (let i = 0; i < c.nu; i++) {
      const a = i / c.nu * 2 * PI;
      for (let j = 0; j < c.nv; j++) {
        const [r, y] = pr[j], x = sin(a) * r, z = cos(a) * r, w = max(0, -(x * vx + z * vz) / (r * hypot(vx, vz) + 0.01));
        at3(i * c.nv + j, x, y, z, vx * w * 0.9, (j < 4 ? 0.6 : 1.4) * w * 2, vz * w * 0.9);
      }
    }
    c.pole = 1;
  } else if (k == "awning") for (let i = 0; i < c.nu; i++) for (let j = 0; j < c.nv; j++) {
    const x = -1.85 + i / (c.nu - 1) * 3.7, v = j / (c.nv - 1);
    at3(i * c.nv + j, x, v > 0.92 ? -0.42 : 0.55 * (0.5 - v * 1.08) - 0.26 - 0.16 * sin(v * PI), min(1.36, (v * 1.08 - 0.5) * 2.7), vx * (0.5 + random() * 0.4), vy * 0.5 + 1.5 + random() * 1.5, vz * (0.5 + random() * 0.4));
  }
  else for (let i = 0; i < c.nu; i++) for (let j = 0; j < c.nv; j++) at3(i * c.nv + j, (i - 1) * 0.31, 0.95 - j / (c.nv - 1) * 1.9, 0.05 * sin(i * 2 + j), vx * (0.4 + 0.6 * j / 6), vy * 0.4 + 1, vz * (0.4 + 0.6 * j / 6));
  for (const l of c.L) {
    const a = l[0] * 3, b = l[1] * 3;
    l[2] = hypot(c.p[a] - c.p[b], c.p[a + 1] - c.p[b + 1], c.p[a + 2] - c.p[b + 2]);
  }
  c.on = 1;
  c.age = 0;
  c.still = 0;
  c.e = e;
  c.g = e.g0;
  c.air = k == "tent" ? 1 : 0;
  c.s = s;
  c.ft = 0;
  c.born = RP.now;
  c.y0 = e.y - e.t.e[1] * s;
  c.mat.userData.tint.value.set(e.tint);
  c.m.visible = true;
  c.wr = null;
  clothDraw(c);
  if (k == "tent") {
    hiss(0.7, 0.3, 420, "lowpass", 0, 160);
    for (let i = 0; i < 2; i++) {
      const q = piece("post", [e.x + rd(0.5), c.y0 + 1.3 * (1 + i * 0.2), e.z + rd(0.5)], [rd(0.2), random() * 3, rd(0.2)], { s: 1.45, tag: "x" });
      wake(q, vx * 0.35 + rd(2), 2, vz * 0.35 + rd(2), 4);
    }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.28, q = piece("post", [e.x + sin(a) * 3.1 * s, c.y0 + 0.9, e.z + cos(a) * 3.1 * s], 0, { s: 0.72, tag: "x" }), w = max(0.1, -(sin(a) * vx + cos(a) * vz) / (hypot(vx, vz) + 0.01));
      wake(q, vx * 0.6 * w + rd(1.5), 1.5 * w, vz * 0.6 * w + rd(1.5), 5);
    }
  } else hiss(0.2, 0.16, 700, "lowpass");
  return true;
}
function clothEnd(c) {
  c.on = 0;
  c.m.visible = false;
  c.e = null;
}
function clothClear() {
  for (const c of CLOTH) clothEnd(c);
}
const clothOf = (g) => {
  for (const c of CLOTH) if (c.on && c.g == g) clothEnd(c);
};
function stepCloth(dt, walk) {
  var _a;
  dt = min(dt, 0.034);
  if (dt <= 0) return;
  for (const e of walk) e.cov = 0;
  for (const c of CLOTH) {
    if (c.on != 1) continue;
    const { p, q, n, nv } = c;
    c.age += dt;
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n; i += 3) {
      cx += p[i * 3];
      cy += p[i * 3 + 1];
      cz += p[i * 3 + 2];
    }
    const m = Math.ceil(n / 3);
    cx /= m;
    cy /= m;
    cz /= m;
    if ((c.ft -= dt) < 0) {
      c.ft = 0.12;
      const r = c.kind == "tent" ? 2.6 : 1.2;
      c.fx = cx;
      c.fz = cz;
      c.fr = r;
      c.f = [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([x, z]) => floorAt(cx + x, cz + z, cy + 1).h);
    }
    const [f0, f1, f2, f3, f4] = c.f, gx = (f1 - f2) / (2 * c.fr), gz = (f3 - f4) / (2 * c.fr), wet = hypot(cx - LK.x, cz - LK.z) < LK.r + 42 ? WY - 0.05 : -99;
    const B_ = [];
    for (const w of walk) {
      const dx = w.x - cx, dz = w.z - cz;
      if (dx * dx + dz * dz > 90 || abs(w.y - cy) > 9) continue;
      const sc = tw.sc * (((_a = w.o) == null ? void 0 : _a.sz) || 1), s = sin(w.th), k = cos(w.th), vx = sin(w.ph) * w.v, vz = cos(w.ph) * w.v, vy = w.air ? w.vy : 0;
      for (const [f, y, r] of [[-1.15, 2.25, 1.22], [0.35, 2.35, 1.3], [1.9, 2.75, 0.92], [0.55, 4.25, 0.5]]) B_.push([w.x + s * f * sc, w.y + y * sc, w.z + k * f * sc, r * sc, vx, vy, vz, w]);
    }
    const drg = exp(-(c.kind == "tent" ? 0.5 : 0.8) * dt), g = 20 * tw.g * dt * dt, slip = c.age > 3.4;
    c.air = max(0, c.air - dt * 0.55);
    let sp = 0, cov = null, cn = 0;
    for (let i = 0; i < n; i++) {
      const o = i * 3, vx = (p[o] - q[o]) * drg, vy = (p[o + 1] - q[o + 1]) * drg, vz = (p[o + 2] - q[o + 2]) * drg;
      q[o] = p[o];
      q[o + 1] = p[o + 1];
      q[o + 2] = p[o + 2];
      const l = hypot(vx, vy, vz), m2 = l > 0.75 ? 0.75 / l : 1;
      const j = i % nv, ny = c.nr[o + 1] / (hypot(c.nr[o], c.nr[o + 1], c.nr[o + 2]) || 1), fall = vy < 0 ? 1 - min(0.86, abs(ny) * (c.kind == "tent" ? 0.62 + 0.24 * c.air : 0.55)) : 1;
      p[o] += vx * m2;
      p[o + 1] += vy * m2 * fall - g * (c.air > 0 && j < 5 ? 1 - 0.55 * c.air : 1);
      p[o + 2] += vz * m2;
      sp += l;
    }
    for (let it = 0; it < (isPhone ? 3 : 5); it++) {
      for (const [a, b, L] of c.L) {
        const i = a * 3, j = b * 3, x = p[j] - p[i], y = p[j + 1] - p[i + 1], z = p[j + 2] - p[i + 2], l = sqrt(x * x + y * y + z * z) || 1e-5;
        if (l < L && it < 4 && L > 0.3) {
          const k2 = (l - L) / l * 0.12;
          p[i] += x * k2;
          p[i + 1] += y * k2;
          p[i + 2] += z * k2;
          p[j] -= x * k2;
          p[j + 1] -= y * k2;
          p[j + 2] -= z * k2;
          continue;
        }
        const k = (l - L) / l * 0.5;
        p[i] += x * k;
        p[i + 1] += y * k;
        p[i + 2] += z * k;
        p[j] -= x * k;
        p[j + 1] -= y * k;
        p[j + 2] -= z * k;
      }
      if (it % 2 == 0) for (let i = 0; i < n; i++) {
        const o = i * 3;
        for (const b of B_) {
          const x = p[o] - b[0], y = p[o + 1] - b[1], z = p[o + 2] - b[2], d2 = x * x + y * y + z * z, r = b[3] + 0.07;
          if (d2 < r * r) {
            const d = sqrt(d2) || 1, k = (r - d) / d;
            p[o] += x * k;
            p[o + 1] += y * k;
            p[o + 2] += z * k;
            if (it == 0) {
              const f = slip ? 0.25 : 0.86;
              q[o] = lerp(q[o], p[o] - b[4] * dt, f);
              q[o + 1] = lerp(q[o + 1], p[o + 1] - b[5] * dt, f * 0.7);
              q[o + 2] = lerp(q[o + 2], p[o + 2] - b[6] * dt, f);
              cn++;
              cov = b[7];
            }
          }
        }
        const h = max(wet, f0 + (p[o] - c.fx) * gx + (p[o + 2] - c.fz) * gz) + 0.05 + 0.018 * (i * 7 % 5);
        if (p[o + 1] < h) {
          p[o + 1] = h;
          q[o] = lerp(q[o], p[o], 0.42);
          q[o + 2] = lerp(q[o + 2], p[o + 2], 0.42);
          if (q[o + 1] > p[o + 1]) q[o + 1] = p[o + 1];
        }
      }
    }
    if (cov && cn > n * 0.1) {
      cov.cov = max(cov.cov || 0, cn / n);
      if (!c.wr && c.kind != "drape" && cn > n * 0.16) {
        c.wr = cov;
        if (cov == me) {
          toast(c.kind == "tent" ? "You are wearing a tent" : "New hat!", 1.1);
          RP.mark(2.2, c.kind == "tent" ? "Wearing the tent" : "New hat");
        }
      }
    }
    clothDraw(c);
    if (sp / n < 45e-4 && c.age > 1.2) c.still += dt;
    else c.still = 0;
    if (c.still > 0.6 || c.age > 14) c.on = 2;
  }
  for (const e of walk) e.tent = e.cov > 0.13 ? min(1, (e.tent || 0) + dt * 4) : max(0, (e.tent || 0) - dt * 2.5);
}
const DEB = (() => {
  const S = {}, all = [];
  const def = (k, g, n, mat = {}) => {
    n = isPhone ? n >> 1 : n;
    const m = new T.InstancedMesh(g, new T.MeshStandardMaterial(__spreadValues({ roughness: 0.85, side: T.DoubleSide }, mat)), n);
    m.frustumCulled = false;
    m.castShadow = true;
    m.receiveShadow = true;
    const o = { m, n, c: 0, b: Array.from({ length: n }, () => ({ t: 99 })) };
    for (let i = 0; i < n; i++) {
      m.setMatrixAt(i, _m4.makeScale(0, 0, 0));
      m.setColorAt(i, _col.set("#fff"));
    }
    SMALL.push(m);
    scene.add(m);
    S[k] = o;
    all.push(o);
  };
  const init = () => {
    const vc = (g, f) => {
      const p = g.attributes.position, c = [];
      for (let i = 0; i < p.count; i++) {
        _col.set(f(p.getX(i), p.getY(i), p.getZ(i)));
        c.push(_col.r, _col.g, _col.b);
      }
      g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
      return g;
    };
    def("shard", (() => {
      const g = new T.SphereGeometry(0.42, 4, 3, 0, 1.05, 1, 0.85);
      g.computeBoundingBox();
      const c = g.boundingBox.getCenter(V());
      g.translate(-c.x, -c.y, -c.z);
      return g;
    })(), 180);
    def("slat", new T.BoxGeometry(0.78, 0.05, 0.13), 180);
    def("stave", new T.CylinderGeometry(0.42, 0.42, 0.95, 3, 1, true, 0, 0.75).translate(0, 0, -0.39), 70);
    def("hoop", new T.TorusGeometry(0.38, 0.022, 5, 16), 18, { color: "#5a5a5a", metalness: 0.7, roughness: 0.4 });
    def("melon", vc(new T.SphereGeometry(0.24, 7, 5, 0, PI * 0.7, 0, PI * 0.62), () => "#fff"), 50);
    def("pulp", new T.IcosahedronGeometry(0.13, 0), 60);
    def("straw", new T.BoxGeometry(0.018, 0.018, 0.42), isPhone ? 160 : 360);
  };
  const _s = V(), _p = V();
  const add = (k, x, y, z, vx, vy, vz, s, col, fl, life = 5) => {
    const o = S[k];
    if (!o) return;
    const b = o.b[o.c];
    Object.assign(b, { x, y, z, vx, vy, vz, s, t: 0, life: life * (0.8 + random() * 0.4), fl, r: rd(3), u: rd(3), w: rd(3), ra: rd(13), ua: rd(13), wa: rd(13), rest: 0, i: o.c, dr: k == "straw" ? 2.6 : 0.25, g: k == "straw" ? 6 : 20 });
    o.m.setColorAt(o.c, _col.set(col));
    o.m.instanceColor.needsUpdate = true;
    o.c = (o.c + 1) % o.n;
  };
  const tick = (dt) => {
    for (const o of all) {
      let any = 0;
      for (const b of o.b) {
        if (b.t > b.life) continue;
        any = 1;
        b.t += dt;
        if (!b.rest) {
          b.vy -= b.g * tw.g * dt;
          const f = exp(-b.dr * dt);
          b.vx *= f;
          b.vz *= f;
          if (b.dr > 1) b.vy *= f;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.z += b.vz * dt;
          b.r += b.ra * dt;
          b.u += b.ua * dt;
          b.w += b.wa * dt;
          if (b.y < b.fl + 0.05 && b.vy < 0) {
            b.y = b.fl + 0.05;
            if (b.vy < -2.2) {
              b.vy *= -0.36;
              b.vx *= 0.62;
              b.vz *= 0.62;
              b.ra *= -0.5;
              b.wa *= 0.5;
            } else {
              b.vy = 0;
              b.vx *= 1 - 7 * dt;
              b.vz *= 1 - 7 * dt;
              b.ra = b.wa = 0;
              b.ua *= 0.9;
              b.r = damp(b.r, round(b.r / PI) * PI, 10, dt);
              b.w = damp(b.w, round(b.w / PI) * PI, 10, dt);
              if (abs(b.vx) + abs(b.vz) < 0.15 && abs(b.w - round(b.w / PI) * PI) < 0.02) b.rest = 1;
            }
          }
        }
        const k = b.t > b.life - 0.7 ? max(0, (b.life - b.t) / 0.7) : 1;
        if (b.rest && k == 1 && b.ok) continue;
        b.ok = b.rest;
        o.m.setMatrixAt(b.i, _m4.compose(_p.set(b.x, b.y, b.z), _qq.setFromEuler(_e.set(b.r, b.u, b.w)), _s.set(b.s * k, b.s * k, b.s * k)));
      }
      if (any) o.m.instanceMatrix.needsUpdate = true;
    }
  };
  const clear = () => {
    for (const o of all) {
      for (const b of o.b) if (b.t <= b.life) {
        b.t = 99;
        b.life = 1;
        o.m.setMatrixAt(b.i, _m4.makeScale(0, 0, 0));
      }
      o.m.instanceMatrix.needsUpdate = true;
    }
  };
  return { init, add, tick, clear, S };
})();
const FRAG = { pot: 4.5, plant: 4.5, crate: 7.5, barrel: 9, melon: 4, cart: 8.5, plank: 7, stool: 9, cot: 10, coconut: 9 };
function burstFx(k, x, y, z, vx, vy, vz, col, s, fl) {
  const sp = (a = 3) => [vx * 0.6 + rd(a), abs(vy) * 0.25 + 1.5 + random() * a, vz * 0.6 + rd(a)], n = isPhone ? 0.6 : 1, near_ = !me || (x - me.x) ** 2 + (z - me.z) ** 2 < 2e3;
  if (k == "pot" || k == "plant") {
    for (let i = 0; i < 9 * n; i++) DEB.add("shard", x + rd(0.3) * s, y + rd(0.35) * s, z + rd(0.3) * s, ...sp(4), s * (0.75 + random() * 0.6), i % 4 == 0 ? "#f3e2c4" : i % 3 ? "#b5532c" : "#c76a3c", fl);
    for (let i = 0; i < 2; i++) FX.emit(SMOKE, x, y, z, rd(2) + vx * 0.3, 1.5, rd(2) + vz * 0.3, 0.6, 2.4, 0.8, "#d8a888", 0.5);
    if (k == "plant") for (let i = 0; i < 7; i++) FX.emit(PETAL, x, y + 0.2, z, rd(4), 3 + random() * 2, rd(4), 0.16, 0, 1.7, i % 2 ? "#4a7a2c" : col, 1, 5, 1);
    if (near_) {
      hiss(0.09, 0.22, 3200);
      for (let i = 0; i < 3; i++) tone(900 + random() * 1400, 600 + random() * 500, 0.05, 0.07, "triangle", random() * 0.05);
    }
  } else if (k == "crate" || k == "cart" || k == "plank" || k == "stool" || k == "cot") {
    const m = { crate: 8, cart: 13, plank: 4, stool: 4, cot: 7 }[k] * n;
    for (let i = 0; i < m; i++) DEB.add("slat", x + rd(k == "cart" ? 1.1 : 0.4), y + rd(0.3), z + rd(0.5), ...sp(k == "cart" ? 5 : 4), s * (0.8 + random() * 0.7), k == "cart" && i % 3 == 0 ? col : i % 2 ? "#8a5a34" : "#a5713f", fl);
    for (let i = 0; i < 3; i++) FX.emit(SMOKE, x + rd(0.4), y, z + rd(0.4), rd(2) + vx * 0.3, 1.5, rd(2) + vz * 0.3, 0.8, 2.2, 0.9, DUST, 0.5);
    if (near_) {
      hiss(0.08, 0.3, 1300);
      tone(260 + random() * 90, 130, 0.08, 0.2, "triangle");
      hiss(0.05, 0.2, 2600, "bandpass", 0.04);
    }
  } else if (k == "barrel") {
    for (let i = 0; i < 8 * n; i++) {
      const a = i / 8 * 6.28;
      DEB.add("stave", x + sin(a) * 0.3, y, z + cos(a) * 0.3, vx * 0.55 + sin(a) * 5, 2 + random() * 4, vz * 0.55 + cos(a) * 5, s * 0.95, i % 2 ? "#8a5a34" : "#74451f", fl);
    }
    for (let i = 0; i < 2; i++) DEB.add("hoop", x, y + rd(0.3), z, ...sp(5), s, "#8a8a8a", fl, 6);
    for (let i = 0; i < 14; i++) FX.emit(DROP, x, y, z, rd(6) + vx * 0.4, 3 + random() * 4, rd(6) + vz * 0.4, 0.13, 0, 0.9, "#e8c070", 0.9, 14);
    if (near_) {
      hiss(0.12, 0.3, 1e3);
      tone(190, 90, 0.12, 0.25, "triangle");
    }
  } else if (k == "melon" || k == "coconut") {
    const r = k == "melon";
    for (let i = 0; i < 4; i++) DEB.add("melon", x, y, z, ...sp(4), s * (r ? 1 : 0.7), r ? "#4a8a3a" : "#6a5a34", fl);
    for (let i = 0; i < 6; i++) DEB.add("pulp", x, y, z, ...sp(5), s * (0.6 + random() * 0.7), r ? "#e8384a" : "#f6f0e2", fl, 2.4);
    for (let i = 0; i < 9; i++) FX.emit(DROP, x, y, z, rd(6) + vx * 0.3, 2 + random() * 5, rd(6) + vz * 0.3, 0.12, 0, 0.7, r ? "#ff5a6a" : "#f0f0e8", 0.9, 15);
    if (near_) {
      hiss(0.1, 0.3, 700);
      tone(160, 60, 0.09, 0.25);
    }
  }
}
const strawFx = (x, y, z, vx, vz, fl, n = 10) => {
  for (let i = 0; i < n * (isPhone ? 0.5 : 1); i++) DEB.add("straw", x + rd(0.5), y + rd(0.4), z + rd(0.5), vx * 0.4 + rd(5), 2 + random() * 5, vz * 0.4 + rd(5), 0.8 + random() * 0.6, i % 3 ? "#e0b858" : "#c89a3c", fl, 4);
};
function shatter1(e, sp = 0) {
  if (e.y < -40) return;
  const l = LIVE.indexOf(e), fl = floorAt(e.x, e.z, e.y).h, a = [e.t.n, e.x, e.y, e.z, e.vx || 0, e.vy || 0, e.vz || 0, e.tint, e.s, fl];
  if (l >= 0) LIVE.splice(l, 1);
  else if (e.st != 1) pOut(e);
  RP.ev("burst", e, a);
  burstFx(...a);
  e.st = 1;
  e.moved = 1;
  e.y = -60;
  pWrite(e);
}
