const RP = (() => {
  const F1 = ["x", "y", "z", "th", "v", "st", "pit", "whT", "air", "squash", "up", "boost", "yum", "tan", "slip", "spray", "fire", "dance", "trick", "hoV", "wetV", "temper", "gait", "gr", "tum", "jo", "flop", "re", "ca", "thT", "airT"], NF = F1.length;
  let fr = [], acc = 0, t = 0, mk = [], ev = [], best = null, clip = null, play = null;
  const start = () => {
    play = null;
    fr = [];
    acc = 0;
    t = 0;
    mk = [];
    ev = [];
    best = null;
    clip = null;
  };
  function mark(w, l, who, bs) {
    if (phase != "race" || play) return;
    mk.push([t, w, l, who, bs]);
    if (who && who != me && w > 1) MUG.cut(who, 1.5);
    else if (w > 1.1) MUG.pop();
    while (mk[0][0] < t - 1.4) mk.shift();
    const s = mk.reduce((a, m) => a + m[1], 0);
    if (s > 0.75 && s > ((best == null ? void 0 : best.s) || 0) * 1.02) {
      const top = mk.reduce((a, m) => m[1] > a[1] ? m : a);
      if (!best || t - best.t > 0.9 || s > best.s * 1.35) {
        best = { t, s, l: top[2], b0: me.bill, w: top[3] ? E.indexOf(top[3]) : -1, h: top[4] ? HERD.at(top[4]) : -1 };
      } else {
        best.s = s;
        best.l = top[2];
        best.w = top[3] ? E.indexOf(top[3]) : -1;
        best.h = top[4] ? HERD.at(top[4]) : -1;
      }
    }
  }
  const event = (k, ...a) => {
    if (phase == "race" && !play) ev.push([t, k, a]);
  };
  const snapE = () => {
    const a = new Float32Array(E.length * NF);
    E.forEach((e, i) => F1.forEach((k, j) => a[i * NF + j] = +e[k] || 0));
    return a;
  };
  const snapX = () => [BL.x, BL.y, BL.z, BL.q.x, BL.q.y, BL.q.z, BL.q.w, FL.x, FL.y, FL.z, FL.ro, FL.rs, FL.on, FL.vx, FL.vy, FL.vz, HB.e ? E.indexOf(HB.e) : -1, HB.t, E.map((e) => e.m.R.g.visible ? 1 : 0).join(""), LOOSE.map((l) => l.on ? [l, l.x, l.y, l.z, l.down, l.o] : 0)];
  function rec(dt) {
    t += dt;
    if ((acc -= dt) > 0) return;
    acc += 1 / 30;
    if (acc < 0) acc = 0;
    const r = LIVE.slice();
    for (const e of E) if (e.hold) r.push(e.hold);
    const p = new Float32Array(r.length * 7);
    r.forEach((e, i) => {
      p[i * 7] = e.x;
      p[i * 7 + 1] = e.y;
      p[i * 7 + 2] = e.z;
      p[i * 7 + 3] = e.q.x;
      p[i * 7 + 4] = e.q.y;
      p[i * 7 + 5] = e.q.z;
      p[i * 7 + 6] = e.q.w;
    });
    const cl = [];
    for (const c of CLOTH) if (c.on) cl.push([c, c.on == 1 || !c.ls || c.lsA != c.born ? (c.lsA = c.born, c.ls = c.p.slice()) : c.ls]);
    fr.push({ t, b: HERD.snap(), e: snapE(), x: snapX(), p, r, c: cl });
    while (fr.length && fr[0].t < t - 7) fr.shift();
    if (ev.length > 60) ev.shift();
    if (best && !best.done && t > best.t + 1.5) {
      best.done = 1;
      keep();
    }
  }
  function keep() {
    var _a;
    const a = best.t - 1.9, b = best.t + 1.55;
    const f = fr.filter((x) => x.t >= a && x.t <= b);
    if (f.length > 14) clip = { f, ev: ev.filter((x) => x[0] >= a && x[0] <= b), t: best.t, l: best.l, w: best.w, h: (_a = best.h) != null ? _a : -1, s: best.s, v: me.bill - best.b0 };
  }
  function end() {
    if (best && !best.done) {
      best.done = 1;
      keep();
    }
    return clip;
  }
  function open() {
    const c = clip, n = c.f.length, m = /* @__PURE__ */ new Map();
    c.f.forEach((f, i) => f.r.forEach((e, k) => {
      let a = m.get(e);
      if (!a) m.set(e, a = { a: new Float32Array(n * 7), i0: i, i1: i });
      for (let j = a.i1 + 1; j < i; j++) a.a.copyWithin(j * 7, a.i1 * 7, a.i1 * 7 + 7);
      a.a.set(f.p.subarray(k * 7, k * 7 + 7), i * 7);
      a.i1 = i;
    }));
    for (const [tm, k, a] of c.ev) if (k == "burst") {
      let b = m.get(a[0]);
      if (!b) {
        b = { a: new Float32Array(n * 7), i0: 0, i1: 0 };
        const h = a[0].h;
        b.a.set([h[0], h[1], h[2], h[3].x, h[3].y, h[3].z, h[3].w], 0);
        m.set(a[0], b);
      }
      b.gone = tm;
    }
    for (const f of c.f) for (const [k] of f.c) if (k.e && !m.has(k.e)) {
      const h = k.e.h, b = { a: new Float32Array(n * 7), i0: 0, i1: 0, cl: k };
      b.a.set([h[0], h[1], h[2], h[3].x, h[3].y, h[3].z, h[3].w], 0);
      m.set(k.e, b);
    }
    c.m = m;
    return m;
  }
  function begin(cb, o = {}) {
    var _a;
    if (!clip) return false;
    const m = clip.m || open(), keepE = snapE(), keepX = snapX(), keepB = HERD.snap(), now = [...m.keys()].map((e) => [e, e.x, e.y, e.z, e.q.clone()]);
    m.forEach((a, e) => {
      e.vis = 1;
    });
    play = { i: 0, u: 0, ev: 0, cb, keepE, keepX, keepB, now, a: 0, seed: (_a = o.seed) != null ? _a : floor(random() * 4), rec: o.rec, hid: [] };
    DEB.clear();
    pickCam();
    return true;
  }
  const star_ = () => E[clip.w] || me;
  function subj(f) {
    const x = f.x, i = E.indexOf(star_()) * NF;
    return mode == "far" && x[12] == 1 ? [x[7], x[8] - 2.4, x[9]] : clip.l.includes("oal") && mode == "ball" ? [x[0], x[1] - 2.4, x[2]] : both(f, f.e[i], f.e[i + 1], f.e[i + 2]);
  }
  const both = (f, x, y, z) => {
    if (!(clip.h >= 0) || !f.b || f.b.length <= clip.h) return [x, y, z, 0];
    const b = HERD.pos(f.b, clip.h), d = hypot(b[0] - x, b[2] - z), k = d > 34 ? 0 : 0.55;
    return [lerp(x, b[0], k), max(y, lerp(y, b[1], k)), lerp(z, b[2], k), k ? d : 0];
  };
  function pickCam() {
    const f = clip.f, n = f.length, S_ = [f[floor(n * 0.15)], f[floor(n * 0.5)], f[floor(n * 0.9)]], R_ = 9.5 * max(0.8, min(1.45, tw.sc));
    let b = 1e9;
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * 2 * PI + random() * 0.4;
      let c = random() * 0.8;
      for (const s of S_) {
        const p = subj(s);
        c += 0.8 * (1 - cos(a - s.e[E.indexOf(star_()) * NF + 3]));
        const x = p[0] + sin(a) * R_, z = p[2] + cos(a) * R_;
        for (let j = 3; j <= 9; j++) {
          const t2 = j / 9, h = resolve(lerp(p[0], x, t2), lerp(p[2], z, t2), p[1] + 1.2, 0.8, 1);
          if (h.n) {
            c += (10 - j) * 0.9;
            break;
          }
        }
        if (floorAt(x, z, p[1] + 1.5).h > p[1] + 2) c += 3;
        if (tw.k != "plain" && hypot(x, z) > 540) c += 9;
        E.forEach((e, j) => {
          if (e == star_()) return;
          const dx = s.e[j * NF] - x, dz = s.e[j * NF + 2] - z, d = hypot(dx, dz);
          if (d < 5.5 * tw.sc) c += 3 * (5.5 * tw.sc - d);
        });
      }
      if (c < b) {
        b = c;
        play.th = a;
        play.dir = k % 2 ? 1 : -1;
      }
    }
  }
  const lerpA = (a, b, k) => a + wrap(b - a) * k;
  function setE(A, B, k) {
    E.forEach((e, i) => F1.forEach((f, j) => {
      const a = A[i * NF + j], b = B[i * NF + j];
      e[f] = f == "th" ? lerpA(a, b, k) : ["tan", "air", "trick", "whT", "tum"].includes(f) ? abs(b - a) > 0.5 ? a : lerp(a, b, k) : lerp(a, b, k);
    }));
  }
  const _qa = new T.Quaternion(), _qb = new T.Quaternion();
  function setX(a, b, k) {
    BL.x = lerp(a[0], b[0], k);
    BL.y = lerp(a[1], b[1], k);
    BL.z = lerp(a[2], b[2], k);
    BL.q.set(...a.slice(3, 7)).slerp(_qb.set(...b.slice(3, 7)), k);
    ballM.position.set(BL.x, BL.y, BL.z);
    ballM.quaternion.copy(BL.q);
    FL.x = lerp(a[7], b[7], k);
    FL.y = lerp(a[8], b[8], k);
    FL.z = lerp(a[9], b[9], k);
    FL.ro = a[10];
    FL.rs = a[11];
    FL.on = a[12];
    FL.vx = a[13];
    FL.vy = a[14];
    FL.vz = a[15];
    if (mode == "far") flyM.g.visible = a[12] > 0;
    const h = a[16] >= 0 ? E[a[16]] : null;
    barrelM.visible = !!h;
    if (h) {
      barrelM.position.set(h.x - sin(h.th) * 1.15 * tw.sc, h.y + 4.15 * tw.sc, h.z - cos(h.th) * 1.15 * tw.sc);
      barrelM.rotation.set(0, h.th, 0);
      barrelM.scale.setScalar(tw.sc);
      FX.emit(GLOW, barrelM.position.x, barrelM.position.y + 2 * tw.sc, barrelM.position.z, rd(3), 3, rd(3), 0.32, -0.6, 0.5, "#ffd060", 1, 8);
    }
    E.forEach((e, i) => e.m.R.g.visible = a[18][i] != "0");
    LOOSE.forEach((l, i) => {
      const p = a[19][i], q = b[19][i];
      l.R.g.visible = !!p;
      if (!p) {
        scarfOff(l.R);
        return;
      }
      const w = q || p, n = [1, 2, 3].map((j) => lerp(p[j], w[j], k));
      const D = 1 / max(8e-3, (play == null ? void 0 : play.dt) || 0.016);
      if (l.rx != null && play) {
        l.vx = (n[0] - l.x) * D;
        l.vy = (n[1] - l.y) * D;
        l.vz = (n[2] - l.z) * D;
      }
      l.rx = 1;
      [l.x, l.y, l.z] = n;
      l.down = p[4];
      l.R.mat.userData.tint.value.set(p[5].o.turban || p[5].o.cloth).multiplyScalar(1.25);
      if (play) drawLoose(l, play.dt || 0.016);
    });
  }
  function step(dtR) {
    var _a;
    const P = play, c = clip, f = c.f, t0 = f[0].t, tm = t0 + P.u, near_ = abs(tm - c.t + 0.15), rate = near_ < 0.62 ? 0.24 : near_ < 1.1 ? 0.5 : 0.95;
    P.a += dtR;
    const dt = dtR * rate;
    P.dt = dt;
    P.u += dt;
    let i = P.i;
    while (i < f.length - 2 && f[i + 1].t < t0 + P.u) i++;
    P.i = i;
    const A = f[i], B = f[i + 1], k = clamp((t0 + P.u - A.t) / max(1e-3, B.t - A.t), 0, 1);
    setE(A.e, B.e, k);
    setX(A.x, B.x, k);
    HERD.view(A.b, B.b, k);
    for (const e of E) drawE(e, dt);
    if (mode == "far") drawFly(dt);
    for (const [e, a] of c.m) {
      const j = clamp(i, a.i0, a.i1), n = min(j + 1, a.i1), kk = i < a.i0 || i >= a.i1 ? 0 : k, p = a.a, u = j * 7, w = n * 7;
      e.x = lerp(p[u], p[w], kk);
      e.y = lerp(p[u + 1], p[w + 1], kk);
      e.z = lerp(p[u + 2], p[w + 2], kk);
      e.q.set(p[u + 3], p[u + 4], p[u + 5], p[u + 6]).slerp(_qa.set(p[w + 3], p[w + 4], p[w + 5], p[w + 6]), kk);
      if (a.gone != null && t0 + P.u >= a.gone || a.cl && A.c.some((x) => x[0] == a.cl)) e.y = -60;
      pWrite(e);
    }
    for (const c2 of CLOTH) {
      const x = A.c.find((x2) => x2[0] == c2), y = B.c.find((x2) => x2[0] == c2);
      c2.m.visible = !!x && c2.on > 0;
      if (!x || !c2.on) continue;
      if (y && y[1] != x[1]) {
        const o = (_a = c2.tmp) != null ? _a : c2.tmp = new Float32Array(c2.n * 3);
        for (let i2 = 0; i2 < o.length; i2++) o[i2] = lerp(x[1][i2], y[1][i2], k);
        clothDraw(c2, o);
      } else clothDraw(c2, x[1]);
    }
    DEB.tick(dt);
    stepWaves(dt);
    while (P.ev < c.ev.length && c.ev[P.ev][0] < t0 + P.u) {
      const [, kd, a] = c.ev[P.ev++];
      if (kd == "boom") boomFx(...a);
      if (kd == "burst") burstFx(...a[1]);
      if (kd == "wave") waveAt(...a);
      if (kd == "goal") goalFx(...a);
      if (kd == "puff") HERD.puff(...a);
      if (kd == "splash") HERD.splash(...a);
    }
    for (const e of E) if (e.v > 9 && !e.air && random() < 0.35) FX.emit(SMOKE, e.x - sin(e.th) + rd(0.8), e.y + 0.3, e.z - cos(e.th) + rd(0.8), rd(2), 1 + random(), rd(2), 0.9, 2.4, 1.1, DUST, 0.45);
    if ((P.pc = (P.pc || 0) - dtR) < 0) {
      P.pc = 0.1;
      const s = subj(A), lx = s[0] - cam.position.x, lz = s[2] - cam.position.z, L = lx * lx + lz * lz || 1;
      for (const p of people) {
        const dx = p.x - cam.position.x, dz = p.z - cam.position.z, u = clamp((dx * lx + dz * lz) / L, 0, 0.62), e = hypot(dx - lx * u, dz - lz * u);
        if (e < (u > 0 ? 1.9 : 3.2) && p.dy > -9) {
          p.dy = -60;
          P.hid.push(p);
          pWho(p);
        }
      }
    }
    if (P.u >= f[f.length - 1].t - t0 - 0.05 || P.skip) stop();
    return dt;
  }
  function stop() {
    var _a;
    const P = play;
    play = null;
    for (const p of P.hid) {
      p.dy = 0;
      pWho(p);
    }
    setE(P.keepE, P.keepE, 0);
    setX(P.keepX, P.keepX, 0);
    HERD.view(P.keepB, P.keepB, 0);
    for (const [e, x, y, z, q] of P.now) {
      e.x = x;
      e.y = y;
      e.z = z;
      e.q.copy(q);
      pWrite(e);
    }
    for (const c of CLOTH) {
      c.m.visible = c.on > 0;
      if (c.on) clothDraw(c);
    }
    DEB.clear();
    for (const e of E) drawE(e, 0.016);
    (_a = P.cb) == null ? void 0 : _a.call(P);
  }
  function boomFx(x, y, z) {
    for (let k = 0; k < (isPhone ? 26 : 60); k++) {
      const u = random() * 1.6 - 0.6, a = random() * 6.28, q = sqrt(max(0, 1 - u * u)), v = 11 + random() * 16;
      FX.emit(GLOW, x, y + 1, z, cos(a) * q * v, u * v + 5, sin(a) * q * v, 0.55 + random() * 0.5, -0.5, 0.9 + random() * 0.7, FWC[k % 6], 1, 9, 1.4);
    }
    for (let k = 0; k < 12; k++) FX.emit(SMOKE, x + rd(1.5), y + 1, z + rd(1.5), rd(9), 3 + random() * 5, rd(9), 1.8, 2.6, 1.6, k % 3 ? "#d8cbbd" : FWC[k % 6], 0.55);
    lampF.position.set(x, y + 4, z);
    lampF.intensity = 420;
    tone(90, 26, 1.1, 0.6);
    hiss(1.1, 0.3, 260, "lowpass", 0, 90);
  }
  const S = { x: 0, y: 0, z: 0, th: 0, roof: 99 };
  function camera(port) {
    var _a;
    const me2 = star_(), P = play, sub = FL.on == 1 && mode == "far" ? FL : clip.l.includes("oal") ? BL : me2, s = P.seed, c = clip;
    S.x = sub.x;
    S.y = sub.y + (sub == me2 ? 0 : -2.4);
    S.z = sub.z;
    if (sub == me2 && c.h >= 0) {
      const o = HERD.now(c.h), d = o ? hypot(o.x - me2.x, o.z - me2.z) : 99, k = P.bk = damp((_a = P.bk) != null ? _a : d < 34 ? 0.55 : 0, d < 34 ? 0.55 : 0, 3, 0.016);
      if (o) {
        S.x = lerp(me2.x, o.x, k);
        S.y = max(me2.y, lerp(me2.y, o.y, k));
        S.z = lerp(me2.z, o.z, k);
        P.bd = min(d, 34) * 0.5 * k / 0.55;
      }
    }
    if (mode == "roof" && P.rf == null) {
      const i = E.indexOf(me2) * NF;
      let k = null;
      for (const F of c.f) if (F.t <= c.t + 1.1 && F.e[i + 1] < WY + RF.h - 0.8) {
        k = [F.e[i] - RF.x, F.e[i + 2] - RF.z];
        break;
      }
      P.rf = k ? 1 : 0;
      if (k) {
        P.th = atan2(k[0], k[1]) - 0.12 * P.dir;
        P.hi = hypot(k[0], k[1]) < 13;
      }
    }
    if (P.hi) S.up = 1;
    else S.up = 0;
    const a = P.th + P.a * 0.1 * P.dir, r = (port ? 11.8 : 9.5) * (sub == BL ? 1.5 : 1) * max(0.8, min(1.45, tw.sc)) - min(1.6, P.a * 0.28) + (P.bd || 0);
    cam.position.set(S.x + sin(a) * r, S.y + 1.5 + (sub == me2 ? 0.4 : 2), S.z + cos(a) * r);
    clearView(r, S);
    if (P.rf && (S.up || S.y > WY + RF.h - 1)) cam.position.y = max(cam.position.y, WY + RF.h + (S.up ? 6 : 2.4));
    else if (P.rf) cam.position.y = max(cam.position.y, WY + 2.2);
    cam.position.y = max(cam.position.y, floorAt(cam.position.x, cam.position.z, S.y + 1).h + 0.7);
    let lf = 0;
    for (const e of E) {
      if (e == me2 || abs(e.y - S.y) > 9) continue;
      const d = hypot(e.x - cam.position.x, e.z - cam.position.z), m = 4.9 * max(0.7, tw.sc);
      if (d < m && cam.position.y < e.y + 5.6 * tw.sc) lf = max(lf, min(1, (m - d) / 1.6) * (e.y + 5.6 * tw.sc - cam.position.y));
    }
    P.lift = P.lift == null ? lf : damp(P.lift, lf, 7, 0.016);
    cam.position.y += P.lift;
    cam.lookAt(S.x, S.y + 2.7 * (sub == me2 ? tw.sc ** 0.7 : 1), S.z);
    return sub;
  }
  return { get now() {
    return t;
  }, start, mark, ev: event, rec, end, begin, step, camera, snapE, star: star_, get on() {
    return !!play;
  }, skip() {
    if (play && play.a > 0.25) play.skip = 1;
  }, get clip() {
    return clip;
  }, drop() {
    clip = null;
  } };
})();
const clipText = (c) => c.l == "smash" || c.l == "Bouncing" ? c.v > 800 ? money(c.v) + " in one go" : "That was the stall" : c.l;
const CLIP = /* @__PURE__ */ (() => {
  let rec = null, cv, cx, blob = null, ext = "mp4", busy = false, dl = null, known = false;
  const can = () => typeof MediaRecorder != "undefined" && !!HTMLCanvasElement.prototype.captureStream;
  const kind = () => ["video/mp4;codecs=avc1.42E01F,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((m) => MediaRecorder.isTypeSupported(m));
  async function start(done) {
    if (busy || !RP.clip) return;
    busy = true;
    blob = null;
    cv != null ? cv : cv = $("rc");
    cv.width = 720;
    cv.height = 1280;
    cx = cv.getContext("2d");
    const s = cv.captureStream(30);
    if (AC && out) {
      const d = AC.createMediaStreamDestination();
      out.connect(d);
      s.addTrack(d.stream.getAudioTracks()[0]);
      start.d = d;
    }
    const m = kind();
    ext = m.includes("mp4") ? "mp4" : "webm";
    const parts = [];
    rec = new MediaRecorder(s, { mimeType: m, videoBitsPerSecond: 7e6 });
    rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
    rec.onstop = () => {
      if (start.d) {
        out.disconnect(start.d);
        start.d = null;
      }
      s.getTracks().forEach((t) => t.stop());
      rec = null;
      busy = false;
      blob = parts.length ? new Blob(parts, { type: m.split(";")[0] }) : null;
      sized = 0;
      size();
      done(blob);
    };
    sized = 1;
    size();
    const k0 = start.k = (start.k || 0) + 1;
    RP.begin(() => {
      tail = 1.1;
    }, { rec: 1 });
    tail = 0;
    lab = clipText(RP.clip);
    go("replay");
    rec.start(400);
    return k0;
  }
  let sized = 0, tail = 0, lab = "";
  function paint(dt) {
    if (!rec) return;
    const c = $("c");
    cx.drawImage(c, 0, 0, c.width, c.height, 0, 0, 720, 1280);
    const g = cx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, "#2a0818d0");
    g.addColorStop(1, "#2a081800");
    cx.fillStyle = g;
    cx.fillRect(0, 0, 720, 300);
    const h = cx.createLinearGradient(0, 1020, 0, 1280);
    h.addColorStop(0, "#2a081800");
    h.addColorStop(1, "#2a0818d8");
    cx.fillStyle = h;
    cx.fillRect(0, 1020, 720, 260);
    cx.textAlign = "center";
    cx.fillStyle = "#fff1d6";
    let z = 84;
    do {
      cx.font = `${z}px "Rozha One",Georgia,serif`;
      z -= 4;
    } while (cx.measureText(lab).width > 650 && z > 34);
    cx.lineWidth = 12;
    cx.strokeStyle = "#3a0b22";
    cx.lineJoin = "round";
    cx.strokeText(lab, 360, 150);
    cx.fillText(lab, 360, 150);
    cx.font = '46px "Rozha One",Georgia,serif';
    cx.fillStyle = "#ffb21a";
    cx.strokeText("Jumbo Grand Prix", 360, 1190);
    cx.fillText("Jumbo Grand Prix", 360, 1190);
    cx.font = "600 27px Mukta,sans-serif";
    cx.fillStyle = "#fff1d6";
    cx.fillText("One elephant. One stick. It hits back.", 360, 1234);
    if (tail > 0 && (tail -= dt) <= 0) {
      rec.stop();
      go("end");
    }
  }
  async function save() {
    var _a;
    if (!blob) return "none";
    const name = "jumbo-" + lab.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "." + ext;
    if (dl) {
      try {
        await dl.save({ filename: name, data: blob });
        return "saved";
      } catch (e) {
        return (e == null ? void 0 : e.code) || "failed";
      }
    }
    const f = new File([blob], name, { type: blob.type });
    if ((_a = navigator.canShare) == null ? void 0 : _a.call(navigator, { files: [f] })) {
      try {
        await navigator.share({ files: [f], title: "Jumbo Grand Prix" });
        return "saved";
      } catch (e) {
        if (e.name == "AbortError") return "declined";
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
    return "saved";
  }
  async function ask() {
    if (known) return;
    known = true;
    try {
      dl = null;
    } catch (e) {
      dl = null;
    }
  }
  return { can: () => can(), ask, start, paint, save, get busy() {
    return busy;
  }, get tall() {
    return !!sized;
  }, get blob() {
    return blob;
  }, forget() {
    blob = null;
  } };
})();
