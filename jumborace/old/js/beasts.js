const HERD = (() => {
  const L = [], GOO = [], NP = 16;
  let cowM = null, gooM = null, tk = 0;
  const mk = (kind, tint) => {
    const c = kind == "cow" ? skinned("cow", [0], cowM != null ? cowM : cowM = tintMat()) : camel(tint), s = kind == "cow" ? 1.35 : 1.22;
    c.g.scale.setScalar(s);
    c.g.rotation.order = "YXZ";
    const b = { kind, c, B: c.B, s, hc: (kind == "cow" ? 1.05 : 1.6) * s, x: 0, y: 0, z: 0, th: 0, rx: 0, rz: 0, lie: 0, fl: 0, gp: random(), gw: 0, hy: 0, hp: 0, hr: 0, jaw: 0, ear: 0, tl: 0, vx: 0, vy: 0, vz: 0, om: 0, wz: 0, sp: 0, t: 0, cd: 0, sc: 0, al: 0, st: "calm", by: null, air: 0, hit: null, nk: new Float32Array(8), r: kind == "cow" ? 1.5 : 1.35, seed: random() * 9, up: 0 };
    L.push(b);
    return b;
  };
  const tell = (e, f) => {
    if (e == me) f();
    else if (e.pad) as(e, f);
  }, near_ = (b) => me && (b.x - me.x) ** 2 + (b.z - me.z) ** 2 < 2500, cow = (b) => b.kind == "cow";
  const bray = (p = 1) => {
    tone(150 * p, 96 * p, 0.34, 0.24, "sawtooth", 0, 620);
    tone(210 * p, 120 * p, 0.5, 0.2, "sawtooth", 0.26, 760);
    tone(130 * p, 240 * p, 0.3, 0.14, "square", 0.62, 520);
  }, low = (p = 1) => {
    tone(170 * p, 120 * p, 0.8, 0.24, "sawtooth", 0, 430);
    tone(172 * p, 250 * p, 0.35, 0.12, "square", 0.02, 700);
  }, boing = () => {
    tone(150, 430, 0.16, 0.3, "triangle");
    tone(430, 190, 0.26, 0.2, "triangle", 0.13);
  };
  const say = (b, p) => near_(b) && (cow(b) ? low(p) : bray(p));
  const LG = ["fL", "fR", "bL", "bR"], GO = [0, 0.5, 0.12, 0.62], GA = [0, 0.12, 0.5, 0.62];
  function pose(b) {
    const B = b.B, co = cow(b), t = b.tl, run = clamp((b.sp - 6) / 9, 0, 1);
    LG.forEach((n, i) => {
      const f = i < 2, s = i % 2 ? -1 : 1, a = (b.gp + lerp(GO[i], GA[i], run)) * 2 * PI, w = b.gw * (1 - b.lie), am = lerp(0.42, 0.95, run);
      let u = -sin(a) * am * w, l = max(0, cos(a)) * lerp(0.75, 1.25, run) * w, z = 0;
      u += (f ? -1.25 : -1.05) * b.lie;
      l += (f ? 2.45 : 2.2) * b.lie;
      if (b.fl > 0) {
        const q2 = sin(t * 21 + i * 1.9);
        u = lerp(u, q2 * 0.75, b.fl);
        l = lerp(l, 0.35 + 0.35 * sin(t * 21 + i * 1.9 + 1), b.fl);
        z = s * (1.15 + 0.2 * q2) * b.fl;
      }
      if (b.up > 0 && f) {
        u = lerp(u, -1.15 + 0.5 * sin(t * 13 + i * 2), b.up);
        l = lerp(l, 1.1 + 0.6 * sin(t * 13 + i * 2 + 1), b.up);
      }
      B[n + "0"].rotation.set(u, 0, z);
      B[n + "1"].rotation.set(l, 0, 0);
    });
    const bob = b.gw * sin(b.gp * 4 * PI) * lerp(0.025, 0.09, run);
    if (co) {
      B.neck.rotation.set(b.hp * 0.55 + bob, b.hy * 0.5, b.hr * 0.4);
      B.head.rotation.set(b.hp * 0.6 - bob, b.hy * 0.6, b.hr * 0.8);
      for (const [n, s] of [["eL", 1], ["eR", -1]]) B[n].rotation.set(0, s * b.ear * 0.35, s * (b.ear * 0.75 + 0.1 * sin(t * 2.3 + s)));
      B.tl1.rotation.set(run * 0.5, 0, 0.5 * sin(t * 2.2 + b.seed - 1) * (1 + b.al));
    } else {
      B.neck.rotation.set(b.hp * 0.35 + bob * 1.5, b.hy * 0.35, b.hr * 0.3);
      B.nk1.rotation.set(b.hp * 0.45 - bob, b.hy * 0.4, b.hr * 0.5);
      B.head.rotation.set(-b.hp * 0.5 + b.ear * 0.2 - bob, b.hy * 0.5, b.hr * 0.6);
    }
    B.jaw.rotation.set(b.jaw, b.al < 0.3 && b.st != "fly" ? 0.12 * cos(t * 5 + b.seed) : 0, 0);
    B.tl0.rotation.set(run * 1.1 + b.al * 0.3, 0, 0.35 * sin(t * 2.2 + b.seed) * (1 + run));
    const g = b.c.g, dn = b.lie * (co ? 0.62 : 1) * b.s + b.fl * (1 - b.lie) * (co ? 0.5 : 0.95) * b.s, h = b.hc;
    g.rotation.set(b.rx, b.th, b.rz);
    _hv.set(0, -h, 0).applyEuler(g.rotation);
    g.position.set(b.x + _hv.x, b.y + h - dn + _hv.y + abs(bob) * 2 + max(0, b.up) * 0.55 * b.s, b.z + _hv.z);
  }
  const _hv = V(), hid = (o) => {
    cam.getWorldDirection(_hv);
    return (o.x - cam.position.x) * _hv.x + (o.z - cam.position.z) * _hv.z < -1 || hypot(o.x - cam.position.x, o.z - cam.position.z) > 150;
  };
  const puff = (x, y, z, vx, vz, co) => {
    FX.emit(GLOW, x, y + 1.6, z, 0, 0, 0, 0.3, 1.5, 0.25, "#fff1d6", 1);
    for (let i = 0; i < (isPhone ? 10 : 20); i++) {
      const a = random() * 6.28;
      FX.emit(co ? GLOW : SMOKE, x, y + 1.4, z, vx * 0.3 + cos(a) * 6, 3 + random() * 5, vz * 0.3 + sin(a) * 6, co ? 0.3 : 0.7, co ? -0.3 : 1.6, 0.9 + random() * 0.5, co ? i % 2 ? "#ff9a14" : "#ffcf2e" : DUST, co ? 1 : 0.6, 9);
    }
  }, splash = (x, y, z) => {
    for (let i = 0; i < 14; i++) FX.emit(SMOKE, x, y, z, rd(5), 1 + random() * 4, rd(5), 0.35, 0.6, 0.6, "#cfd88a", 0.9, 12);
  };
  function bowl(b, e, imp, nx, nz) {
    const k = clamp(imp / 24, 0.35, 1.5), mine = !away(e), sd = random() < 0.5 ? -1 : 1;
    b.vx = nx * imp * 0.68 + sin(e.ph) * imp * 0.27;
    b.vz = nz * imp * 0.68 + cos(e.ph) * imp * 0.27;
    b.vy = 3.5 + 6.5 * k;
    b.y += 0.15;
    b.om = sd * (4 + 8 * k);
    b.wz = -sd * (3 + 6 * k);
    b.st = "fly";
    b.t = 0;
    b.by = e;
    b.hit = /* @__PURE__ */ new Set([e]);
    b.cd = 0.7;
    b.air = 1;
    puff(b.x, b.y, b.z, b.vx, b.vz, cow(b));
    RP.ev("puff", b.x, b.y, b.z, b.vx, b.vz, cow(b));
    if (near_(b)) {
      boing();
      cow(b) ? low(1.5) : bray(1.4);
    }
    if (mine) {
      e.v *= mode == "bill" ? 0.78 : 0.5;
      e.boost = 0;
      e.squash = max(e.squash || 0, 0.7);
      hangOn(e, -nx, -nz);
      if (mode == "bill") credit({ t: { n: b.kind }, s: 1, x: b.x, y: b.y, z: b.z }, e);
      tell(e, () => {
        toast(cow(b) ? "Holy cow!" : "Camel down!", 1.1);
        shake = max(shake, 0.7);
        buzz([40, 30, 60]);
        emote(e, "ouch", 0.8);
      });
      RP.mark(2.7, cow(b) ? "Holy cow" : "Camel down", e, b);
    }
    if (!cow(b)) {
      for (const o of L) if (o != b && !cow(o) && hypot(o.x - b.x, o.z - b.z) < 34 && (o.st == "calm" || o.st == "back")) {
        o.st = "rear";
        o.t = -random() * 0.35;
        o.by = e;
      }
    }
  }
  const blob = (x, y, r) => {
    const n = 16, p = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * PI, k = r * (i % 2 ? 0.86 + random() * 0.1 : random() < 0.35 ? 1.28 + random() * 0.3 : 1 + random() * 0.14);
      p.push([x + cos(a) * k, y + sin(a) * k * 0.94]);
    }
    let d = "";
    p.forEach((a, i) => {
      const b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    });
    return d + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`;
  };
  function splatter() {
    const W = innerWidth, H = innerHeight, m = min(W, H), B = [[0.42, 0.27, 0.19], [0.7, 0.4, 0.11], [0.24, 0.5, 0.075], [0.58, 0.6, 0.085], [0.8, 0.2, 0.05], [0.3, 0.12, 0.04], [0.62, 0.14, 0.03], [0.86, 0.52, 0.035], [0.14, 0.3, 0.03]].map(([x, y, r]) => [x * W + rd(m * 0.05), y * H + rd(m * 0.05), r * m]);
    let a = "", h = "";
    for (const [x, y, r] of B) {
      a += `<path d="${blob(x, y, r)}"/>`;
      for (let i = 0, n = r > m * 0.07 ? 3 : 1; i < n; i++) {
        const w = r * (0.13 + random() * 0.12), dx = x + (i - (n - 1) / 2) * r * 0.55, l = r * (1.3 + random() * 1.5);
        a += `<rect class="dr" x="${(dx - w).toFixed(1)}" y="${(y + r * 0.35).toFixed(1)}" width="${(w * 2).toFixed(1)}" height="${l.toFixed(1)}" rx="${w.toFixed(1)}" style="animation-delay:${(random() * 0.35).toFixed(2)}s"/>`;
      }
      h += `<ellipse cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.36).toFixed(1)}" rx="${(r * 0.3).toFixed(1)}" ry="${(r * 0.13).toFixed(1)}" transform="rotate(-28 ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%"><defs><linearGradient id="gg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop offset="0" stop-color="#dfe79a"/><stop offset=".45" stop-color="#bcc968"/><stop offset="1" stop-color="#93a147"/></linearGradient></defs><g fill="#5f6b2a" opacity=".45" transform="translate(${(m * 7e-3).toFixed(1)} ${(m * 0.013).toFixed(1)})">${a}</g><g fill="url(#gg)">${a}</g><g fill="#fbffe0" opacity=".75">${h}</g></svg>`;
  }
  function spit(b, e) {
    gooM != null ? gooM : gooM = new T.MeshStandardMaterial({ color: "#c9d27a", roughness: 0.15, transparent: true, opacity: 0.92 });
    let g = GOO.find((g2) => !g2.on);
    if (!g) {
      g = { m: new T.Group() };
      for (let i = 0; i < 5; i++) {
        const s = new T.Mesh(new T.SphereGeometry(0.2 - 0.02 * i, 8, 6), gooM);
        s.position.set(rd(0.1), rd(0.1), -i * 0.22);
        g.m.add(s);
      }
      scene.add(g.m);
      GOO.push(g);
    }
    const h = b.B.head.getWorldPosition(V());
    Object.assign(g, { on: 1, x: h.x, y: h.y, z: h.z, x0: h.x, y0: h.y, z0: h.z, e, b, t: 0, d: clamp(hypot(e.x - h.x, e.z - h.z) / 30, 0.28, 0.7) });
    g.m.visible = true;
    if (near_(b)) {
      hiss(0.14, 0.4, 1500, "bandpass", 0, 500);
      tone(300, 90, 0.12, 0.2, "square", 0, 900);
    }
  }
  function stepGoo(dt) {
    for (const g of GOO) {
      if (!g.on) continue;
      g.t += dt;
      const k = min(1, g.t / g.d), e = g.e, tx = e.x, ty = e.y + 4.1 * tw.sc, tz = e.z, px = g.x, pz = g.z;
      g.x = lerp(g.x0, tx, k);
      g.z = lerp(g.z0, tz, k);
      g.y = lerp(g.y0, ty, k) + sin(k * PI) * 2.2;
      g.m.position.set(g.x, g.y, g.z);
      g.m.rotation.y = atan2(g.x - px, g.z - pz);
      if (k < 1) continue;
      g.on = 0;
      g.m.visible = false;
      splash(tx, ty, tz);
      RP.ev("splash", tx, ty, tz);
      if (away(e) || phase != "race") continue;
      e.v *= 0.82;
      emote(e, "ouch", 1.1);
      tell(e, () => {
        toast("Camel spit!", 1.1);
        shake = max(shake, 0.3);
        hiss(0.2, 0.3, 700);
        buzz(35);
        if (!PADS.on && !RP.on) {
          const G = $("goo");
          show("goo", false);
          G.innerHTML = splatter();
          void G.offsetWidth;
          show("goo", true);
          clearTimeout(tk);
          tk = setTimeout(() => show("goo", false), 2600);
        }
      });
      RP.mark(1.8, "Camel spit", e, g.b);
    }
  }
  const face = (b, x, z, k, dt) => {
    const a = wrap(atan2(x - b.x, z - b.z) - b.th);
    b.th += clamp(a, -k * dt, k * dt);
    return a;
  };
  function go(b, dt, want, acc = 14) {
    b.sp += clamp(want - b.sp, -acc * 1.6 * dt, acc * dt);
    const n = 4;
    b.x += sin(b.th) * b.sp * dt;
    b.z += cos(b.th) * b.sp * dt;
    const h = resolve(b.x, b.z, b.y, 1, 1.6);
    if (h.n) {
      b.x = h.px;
      b.z = h.pz;
      b.sp *= 1 - min(1, 3 * dt);
      b.th += (hopH++ & 64 ? 1 : -1) * 2.2 * dt;
    }
    const f = max(floorAt(b.x, b.z, b.y + 0.8).h, WY - 1);
    if (b.y > f + 0.05) {
      b.vy -= 22 * dt;
      b.y = max(f, b.y + b.vy * dt);
    } else {
      b.vy = 0;
      b.y = damp(b.y, f, 18, dt);
    }
    b.gw = damp(b.gw, b.sp > 0.4 ? 1 : 0, 9, dt);
    b.gp += b.sp * dt / (cow(b) ? lerp(2.4, 5.2, clamp(b.sp / 20, 0, 1)) : lerp(3.1, 6.4, clamp(b.sp / 20, 0, 1)));
  }
  let hopH = 0;
  const slot = (b) => {
    const p = P3(layout.caravan, b.s_);
    return [p[0], gy(p[0], p[2]), p[2]];
  };
  function calm(b) {
    b.st = "calm";
    b.t = 0;
    b.sp = b.fl = b.up = b.rx = b.rz = b.om = 0;
    b.by = null;
  }
  function step(dt) {
    var _a;
    if (!layout) return;
    const live = phase == "race" && !freeze;
    stepGoo(dt);
    for (const b of L) {
      if (!b.c.g.parent) continue;
      b.t += dt;
      b.tl += dt;
      b.cd -= dt;
      let ne = null, nd = 1e9;
      for (const e of E) {
        if (e.out || e.idle) continue;
        const d = hypot(e.x - b.x, e.z - b.z);
        if (d < nd && abs(e.y - b.y) < 9) {
          nd = d;
          ne = e;
        }
        const R_ = b.r + 1.65 * clamp(tw.sc, 0.6, 1.7);
        if (!live || d > R_ || abs(e.y - b.y) > 2.4 + b.lie) continue;
        const nx = d ? (b.x - e.x) / d : 1, nz = d ? (b.z - e.z) / d : 0, bx = b.st == "fly" ? b.vx : sin(b.th) * b.sp, bz = b.st == "fly" ? b.vz : cos(b.th) * b.sp, imp = (sin(e.ph) * e.v - bx) * nx + (cos(e.ph) * e.v - bz) * nz, ov = R_ - d;
        if (b.st == "charge") {
          if (e != b.by && b.sp > 14 && !b.hit.has(e) && !away(e)) {
            b.hit.add(e);
            knockBy(e, b.by, sin(b.th) * 9 - nx * 8, cos(b.th) * 9 - nz * 8, 3.5);
            if (near_(b)) boing();
          }
          continue;
        }
        b.x += nx * ov * 0.6;
        b.z += nz * ov * 0.6;
        if (!away(e)) {
          e.x -= nx * ov * 0.4;
          e.z -= nz * ov * 0.4;
        }
        if (imp > 7 && b.cd <= 0 && b.st != "fly") {
          bowl(b, e, imp, nx, nz);
          break;
        }
        if (b.st == "fly") {
          const sp = hypot(b.vx, b.vz);
          if (sp > 9 && !b.hit.has(e)) {
            b.hit.add(e);
            const by = b.by;
            if (!away(e)) knockBy(e, by, b.vx * 0.4, b.vz * 0.4, 4);
            b.vx *= -0.25;
            b.vz *= -0.25;
            b.vy = 4;
            if (near_(b)) boing();
            if (by && by != e) {
              tell(by, () => toast(cow(b) ? "Cow strike!" : "Camel strike!", 1));
              RP.mark(3.4, cow(b) ? "Cow strike" : "Camel strike", by, b);
            }
          }
          continue;
        }
        if (imp > 0.6 && b.cd <= 0) {
          b.cd = 1.1;
          b.al = 1;
          b.hs = 0.5;
          if (!away(e)) {
            e.v *= 0.55;
            e.boost = 0;
          }
          say(b, 1.15);
          if (b.st == "calm" && !cow(b)) {
            b.st = "rear";
            b.t = 0;
            b.by = e;
          } else if (b.st == "calm") {
            b.st = "shove";
            b.t = 0;
            b.by = e;
          }
        }
      }
      const a = ne ? wrap(atan2(ne.x - b.x, ne.z - b.z) - b.th) : 0, fast = ne && ne.v > 9;
      let hy = 0, hp = 0, jaw = 0.05, ear = 0, al = nd < 24 && fast ? 1 : 0;
      if (b.st == "calm") {
        b.fl = damp(b.fl, 0, 8, dt);
        b.up = damp(b.up, 0, 8, dt);
        b.rx = damp(b.rx, 0, 8, dt);
        b.rz = damp(b.rz, 0, 8, dt);
        if (cow(b)) {
          b.lie = damp(b.lie, 1, 3, dt);
          b.gw = damp(b.gw, 0, 8, dt);
          b.y = damp(b.y, b.hy_, 10, dt);
        } else {
          const stop = al && nd < 17 && abs(b.s_) < HW + 5;
          b.v_ = damp((_a = b.v_) != null ? _a : 2.3, stop ? 0 : 2.3, 5, dt);
          b.s_ += b.v_ * dt;
          if (b.s_ > 46) b.s_ -= 92;
          const p = slot(b), ci = layout.caravan;
          b.x = p[0];
          b.y = p[1];
          b.z = p[2];
          b.th = atan2(-DZ[ci], DX[ci]);
          b.sp = b.v_;
          b.gw = b.v_ / 2.3;
          b.gp += b.v_ * dt / 3.1;
          b.lie = 0;
        }
        if ((b.sc -= dt) < 0 && live && nd < b.r + 4.4 && ne.v > 17) {
          b.sc = 2.4;
          b.hs = 0.6;
          say(b, 1.35);
          if (cow(b)) {
            b.jmp = 1;
          } else {
            b.st = "rear";
            b.t = 0;
            b.by = ne;
          }
        }
        hy = nd < 30 ? clamp(a, -1.35, 1.35) : sin(b.tl * 0.35 + b.seed) * 0.5;
        hp = al ? -0.42 : nd < 30 ? -0.12 : 0.12 + 0.1 * sin(b.tl * 0.5 + b.seed);
        jaw = al ? 0.3 : 0.07 + 0.07 * sin(b.tl * 5 + b.seed);
        ear = al ? 1 : 0;
        if (b.jmp > 0) {
          b.jmp -= dt * 2.2;
          b.lie = min(b.lie, 1 - 0.55 * sin(max(0, b.jmp) * PI));
          hp = -0.7;
          jaw = 0.5;
        }
      } else if (b.st == "fly") {
        b.fl = damp(b.fl, 1, 12, dt);
        b.lie = damp(b.lie, 0, 9, dt);
        b.up = 0;
        b.gw = 0;
        b.sp = 0;
        b.vy -= 21 * dt * tw.g;
        b.x += b.vx * dt;
        b.z += b.vz * dt;
        b.y += b.vy * dt;
        b.th += b.om * dt;
        const f = max(floorAt(b.x, b.z, b.y + 0.6).h, WY - 0.9), sp = hypot(b.vx, b.vz);
        if (b.y <= f) {
          if (b.vy < -5) {
            b.vy *= -0.42;
            b.wz *= 0.7;
            if (near_(b)) {
              tone(90, 48, 0.16, 0.4);
              hiss(0.12, 0.25, 400);
            }
            for (let i = 0; i < 8; i++) FX.emit(SMOKE, b.x + rd(1.4), f + 0.3, b.z + rd(1.4), rd(5), 1.5, rd(5), 1, 2.2, 1, DUST, 0.6);
          } else {
            b.vy = 0;
            b.air = 0;
          }
          b.y = f;
          const k = exp(-(sp < 8 ? 3.8 : 2.3) * dt);
          b.vx *= k;
          b.vz *= k;
          b.om *= exp(-0.9 * dt);
          if (!b.air) {
            const r = round(b.rz / (2 * PI)) * 2 * PI;
            b.rz = damp(b.rz, r, 9, dt);
          } else b.rz += b.wz * dt;
          if (sp > 4 && random() < dt * 30) FX.emit(SMOKE, b.x + rd(1), f + 0.25, b.z + rd(1), -b.vx * 0.1, 1.4, -b.vz * 0.1, 1, 2.2, 1, DUST, 0.55);
        } else b.rz += b.wz * dt;
        b.rx = damp(b.rx, b.air ? -0.25 : 0.05 * sin(b.tl * 16), 8, dt);
        const h = resolve(b.x, b.z, b.y, 1.15, 1.6);
        if (h.n) {
          b.x = h.px;
          b.z = h.pz;
          const d = b.vx * h.x + b.vz * h.z;
          if (d < 0) {
            b.vx -= 1.55 * d * h.x;
            b.vz -= 1.55 * d * h.z;
            b.om *= -1;
            if (-d > 4 && near_(b)) boing();
          }
        }
        if (sp > 6) for (const o of [...touching(b.x, b.z, b.y, 1.25)]) {
          wake(o, b.vx * 0.7 + rd(2), 2.5 + random() * 3, b.vz * 0.7 + rd(2), 7);
          if (b.by) credit(o, b.by);
          b.vx *= 0.97;
          b.vz *= 0.97;
        }
        hp = -0.5 + 0.5 * sin(b.tl * 13);
        hy = 0.7 * sin(b.tl * 9);
        b.hrT = 0.6 * sin(b.tl * 11);
        jaw = 0.55;
        ear = 1.2;
        al = 1;
        if (!b.air && sp < 1.7 && b.t > 0.7 || b.t > 5) {
          b.st = "up";
          b.t = 0;
          b.rz = wrap(b.rz);
          b.vx = b.vz = 0;
        }
      } else if (b.st == "up") {
        const k = min(1, b.t / 0.7);
        b.fl = damp(b.fl, 0, 7, dt);
        b.rx = damp(b.rx, 0, 8, dt);
        b.rz = damp(b.rz, 0, 8, dt);
        b.y = damp(b.y, max(floorAt(b.x, b.z, b.y + 0.8).h, WY - 1), 12, dt);
        b.lie = sin(k * PI) * 0.45 * (1 - k);
        hy = sin(b.t * 24) * 0.75 * (1 - k);
        b.hrT = cos(b.t * 24) * 0.5 * (1 - k);
        ear = 1.3 * sin(b.t * 26);
        jaw = 0.12;
        al = 1;
        if (b.t > 0.8) {
          b.t = 0;
          const T_ = b.by, d = T_ ? hypot(T_.x - b.x, T_.z - b.z) : 999, ok = live && T_ && !T_.out && !T_.done && E.includes(T_);
          if (cow(b)) {
            b.st = ok && d < 130 ? "charge" : "home";
            if (b.st == "charge") {
              b.hit = /* @__PURE__ */ new Set();
              say(b, 0.8);
              if (!away(T_)) tell(T_, () => toast("The cow is coming!", 1.3));
            }
          } else b.st = ok && d < 55 ? "spit" : "bolt";
        }
      } else if (b.st == "shove") {
        b.lie = damp(b.lie, 0.35, 9, dt);
        hy = clamp(a, -1.2, 1.2) + sin(b.t * 15) * 0.3;
        hp = 0.35 + 0.5 * sin(b.t * 15);
        jaw = 0.4;
        ear = 1;
        al = 1;
        if (b.t > 0.7) {
          b.t = 0;
          b.st = "calm";
        }
      } else if (b.st == "charge") {
        const T_ = b.by, ok = live && T_ && !T_.out && E.includes(T_) && b.t < 8;
        b.lie = damp(b.lie, 0, 9, dt);
        b.fl = 0;
        if (!ok) {
          b.st = "home";
          b.t = 0;
        } else {
          let d = hypot(T_.x - b.x, T_.z - b.z);
          if (d > 36 && b.t > 0.45 && !PADS.on && hid(b)) {
            const p = P3(T_.i - round(27 / DS), clamp(T_.l, -HW, HW));
            if (hid({ x: p[0], z: p[2] }) && hypot(p[0] - T_.x, p[2] - T_.z) < 60) {
              b.x = p[0];
              b.z = p[2];
              b.y = gy(p[0], p[2]);
              b.th = atan2(T_.x - b.x, T_.z - b.z);
              b.sp = abs(T_.v) + 16;
              d = 27;
            }
          }
          const ld = clamp(d / 40, 0, 0.6);
          face(b, T_.x + sin(T_.ph) * T_.v * ld, T_.z + cos(T_.ph) * T_.v * ld, 4.2, dt);
          if (b.t < 0.45) {
            b.sp = damp(b.sp, 0, 9, dt);
            b.up = 0;
            hp = 0.75;
            if (random() < dt * 24) FX.emit(SMOKE, b.x - sin(b.th), b.y + 0.2, b.z - cos(b.th), -sin(b.th) * 7 + rd(2), 2, -cos(b.th) * 7 + rd(2), 0.9, 2, 0.8, DUST, 0.7);
            go(b, dt, 0);
          } else {
            go(b, dt, clamp(abs(T_.v) + 10 + max(0, d - 6) * 0.5, 20, 78), 70);
            hp = 0.62;
            if (T_ == me && (b.hf = (b.hf || 0) - dt * b.sp) < 0) {
              b.hf = 3.1;
              const k = clamp(1 - d / 60, 0, 1);
              k && (tone(70 + rd(8), 40, 0.07, 0.34 * k), hiss(0.05, 0.16 * k, 300));
            }
            if (d < 20 && !b.mo) {
              b.mo = 1;
              say(b, 1.1);
            }
          }
          if (d < b.r + 1.9 * clamp(tw.sc, 0.6, 1.7) && b.t > 0.45 && T_.y > b.y + 1.5) {
            b.mo = 0;
            b.st = "smug";
            b.t = 0;
            b.lost = 1;
            b.sp *= 0.8;
            if (!away(T_)) {
              T_.boost = max(T_.boost, 1.5);
              T_.kick = max(T_.kick, 1.12);
              tell(T_, () => {
                toast("Jumped the cow!", 1.2);
                buzz(20);
              });
              RP.mark(2.6, "Jumped the cow", T_, b);
            }
          } else if (d < b.r + 1.9 * clamp(tw.sc, 0.6, 1.7) && b.t > 0.45) {
            b.mo = b.lost = 0;
            b.st = "smug";
            b.t = 0;
            b.sp *= 0.25;
            if (near_(b)) {
              tone(100, 46, 0.22, 0.55);
              boing();
              low(1.2);
            }
            if (!away(T_)) {
              T_.v = min(max(T_.v, 14) + 14, 46);
              T_.boost = max(T_.boost, 1.6);
              T_.kick = max(T_.kick, 1.18);
              if (!T_.air) {
                T_.y += 0.1;
                T_.vy = 6.5 * sqrt(tw.g);
                T_.air = 1;
                T_.airT = 0;
              }
              T_.kby = null;
              hangOn(T_, sin(b.th), cos(b.th));
              tell(T_, () => {
                toast("Butted by a cow!", 1.2);
                shake = max(shake, 0.8);
                buzz([80]);
                emote(T_, "ouch", 0.9);
              });
              RP.mark(3, "The cow got even", T_, b);
            }
          }
        }
        jaw = 0.25;
        ear = -0.6;
        al = 1;
      } else if (b.st == "smug") {
        go(b, dt, 0, b.lost ? 8 : 14);
        hp = b.lost ? 0.5 : -0.55 + 0.08 * sin(b.t * 9);
        hy = 0.3 * sin(b.t * 5);
        jaw = 0.1 + 0.1 * sin(b.t * 7);
        ear = 0.2;
        if (b.t > 1.5) {
          b.st = "home";
          b.t = 0;
        }
      } else if (b.st == "home") {
        if (!b.to) {
          near(b.x, b.z);
          const i = q.i, l = clamp((q.l < 0 ? -1 : 1) * (HW + 3.6), -HW - 4, HW + 4);
          b.to = P3(i + round(6 / DS), l);
          b.ti = i;
          b.tl_ = l;
        }
        const d = hypot(b.to[0] - b.x, b.to[2] - b.z);
        b.lie = damp(b.lie, 0, 6, dt);
        face(b, b.to[0], b.to[2], 2.6, dt);
        go(b, dt, d > 9 ? 8 : 3.2);
        hp = 0.15;
        if (d < 1.6 || b.t > 9) {
          b.hy_ = max(floorAt(b.x, b.z, b.y + 0.8).h, WY - 0.6);
          near(b.x, b.z);
          if (b.o) {
            b.o.i = q.i;
            b.o.l = q.l;
          }
          b.to = null;
          calm(b);
        }
      } else if (b.st == "rear") {
        const k = clamp(b.t / 0.75, 0, 1);
        b.up = sin(k * PI);
        b.rx = -b.up * 0.62;
        hp = -0.9;
        jaw = 0.55;
        ear = 1;
        al = 1;
        b.gw = damp(b.gw, 0, 9, dt);
        if (b.t > 0 && b.t - dt <= 0 || b.t == dt) say(b, 1.25);
        if (b.t > 0.75) {
          b.rx = 0;
          b.up = 0;
          b.st = "bolt";
          b.t = 0;
          b.bt = null;
        }
      } else if (b.st == "spit") {
        const T_ = b.by;
        b.lie = damp(b.lie, 0, 8, dt);
        if (!T_ || T_.out) {
          b.st = "bolt";
          b.t = 0;
        } else {
          const aa = face(b, T_.x, T_.z, 5, dt), k = b.t;
          hy = clamp(aa, -1.3, 1.3);
          hp = k < 0.42 ? -0.95 : k < 0.56 ? 1.1 : -0.1;
          jaw = k < 0.42 ? 0.1 : 0.75;
          if (k > 0.46 && !b.sd) {
            b.sd = 1;
            spit(b, T_);
          }
          if (k > 0.95) {
            b.sd = 0;
            b.st = "bolt";
            b.t = 0;
            b.bt = null;
          }
        }
        al = 1;
      } else if (b.st == "bolt") {
        if (b.bt == null) {
          const s = b.by;
          b.bt = (s ? atan2(b.x - s.x, b.z - s.z) : b.th) + rd(0.9);
          b.bd = 3.2 + random() * 1.6;
        }
        b.lie = damp(b.lie, 0, 8, dt);
        b.up = 0;
        b.rx = damp(b.rx, 0, 9, dt);
        const w = b.bt + sin(b.t * 3.1 + b.seed) * 0.5;
        face(b, b.x + sin(w) * 9, b.z + cos(w) * 9, 3.4, dt);
        go(b, dt, 19, 30);
        hp = -0.25 + 0.22 * sin(b.gp * 4 * PI);
        jaw = 0.35;
        ear = 0.6;
        al = 1;
        if (b.t > b.bd) {
          b.st = "back";
          b.t = 0;
          b.bt = null;
        }
      } else if (b.st == "back") {
        const p = slot(b), d = hypot(p[0] - b.x, p[2] - b.z);
        b.s_ += 2.3 * dt;
        if (b.s_ > 46) b.s_ -= 92;
        face(b, p[0], p[2], 2.4, dt);
        go(b, dt, d > 14 ? 9 : d > 4 ? 5 : 3);
        if (al && nd < 12 && live && (b.sc -= dt) < 0 && ne.v > 14) {
          b.sc = 2;
          b.st = "rear";
          b.t = 0;
          b.by = ne;
        } else if (d < 1.6 || b.t > 22 && !near_(b)) calm(b);
      }
      if ((b.hs -= dt) > 0) hy += sin(b.tl * 24) * 0.35;
      b.al = damp(b.al, al, 7, dt);
      b.jaw = damp(b.jaw, jaw, 14, dt);
      b.ear = damp(b.ear, ear, 10, dt);
      const ax = b.st == "fly" ? clamp(b.vy * 0.5, -6, 6) : 0, D = min(dt, 0.034);
      b.hy = clamp(spr(b.nk, 0, hy, cow(b) ? 120 : 80, cow(b) ? 9 : 6, b.om * 2.2 * (b.st == "fly"), D), -1.7, 1.7);
      b.hp = clamp(spr(b.nk, 2, hp, cow(b) ? 130 : 80, cow(b) ? 10 : 6.5, -ax * 4, D), -1.5, 1.4);
      b.hr = clamp(spr(b.nk, 4, b.hrT || 0, 90, 7, 0, D), -1.2, 1.2);
      b.hrT = 0;
      pose(b);
    }
    if ((tm -= dt) < 0) {
      tm = 0.35;
      for (const b of L) if (b.o && b.st != "calm" && b.c.g.parent) {
        near(b.x, b.z);
        b.o.i = q.i;
        b.o.l = q.l;
      }
    }
  }
  let tm = 0;
  function lay(o, p, ry) {
    const b = mk("cow");
    b.o = o;
    b.h = [p[0], p[1], p[2], ry, o.i, o.l];
    home(b);
    return b;
  }
  function home(b) {
    [b.x, b.y, b.z, b.th] = b.h;
    b.o.i = b.h[4];
    b.o.l = b.h[5];
    b.hy_ = b.y;
    b.lie = 1;
    b.to = null;
    b.mo = 0;
    b.vx = b.vz = b.vy = 0;
    b.gw = 0;
    b.nk.fill(0);
    calm(b);
    pose(b);
  }
  function reset() {
    for (let i = L.length - 1; i >= 0; i--) if (L[i].o && !layout.cows.includes(L[i].o)) L.splice(i, 1);
    let k = 0;
    for (const b of L) {
      if (b.o) home(b);
      else {
        b.s_ = -46 + k++ * 5.2 + layout.sd * 7 % 40;
        b.nk.fill(0);
        calm(b);
      }
    }
    for (const g of GOO) {
      g.on = 0;
      g.m.visible = false;
    }
    show("goo", false);
  }
  const KS = ["x", "y", "z", "th", "rx", "rz", "lie", "fl", "gp", "gw", "hy", "hp", "hr", "jaw", "ear", "sp", "up", "tl"];
  const snap = () => {
    const l = L.filter((b) => b.c.g.parent), a = new Float32Array(l.length * KS.length);
    l.forEach((b, i) => KS.forEach((k, j) => a[i * KS.length + j] = b[k]));
    return a;
  };
  function view(A, B, k) {
    const l = L.filter((b) => b.c.g.parent);
    if (!A || A.length != l.length * KS.length) return;
    l.forEach((b, i) => {
      KS.forEach((n, j) => {
        const x = A[i * KS.length + j], y = B[i * KS.length + j];
        b[n] = n == "th" || n == "rz" ? x + wrap(y - x) * k : abs(y - x) > 40 ? y : lerp(x, y, k);
      });
      pose(b);
    });
  }
  return { puff, splash, at: (b) => L.filter((b2) => b2.c.g.parent).indexOf(b), pos: (b, i) => [b[i * KS.length], b[i * KS.length + 1], b[i * KS.length + 2]], splatter, now: (i) => L.filter((b) => b.c.g.parent)[i], step, lay, reset, snap, view, L, file(tint) {
    const b = mk("camel", tint);
    b.s_ = -46 + L.filter((x) => !cow(x)).length * 5.2;
    scene.add(b.c.g);
    return b;
  } };
})();
