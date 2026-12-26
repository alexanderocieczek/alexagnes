const PCOL = [["#e0205c", "#ffd23c", "Pink"], ["#0f8f8a", "#ff8a14", "Teal"], ["#f0a010", "#c8142d", "Gold"], ["#5a3ac8", "#ffd23c", "Violet"]];
const PADS = (() => {
  const P = { on: 0, list: [], split: 0 };
  let net = null, code = "", sT = 0, seen = {}, cardT = 0, vw = 0, vh = 0, box = [], dv = null, startB = 0, nextB = 0, ph0 = "", stop_ = null;
  const num = (v, a, b, d = 0) => typeof v == "number" && isFinite(v) ? clamp(v, a, b) : d, clean = (s) => (typeof s == "string" ? s : "").slice(0, 40).replace(/[^\p{L}\p{N} .'-]/gu, "").trim().slice(0, 12);
  const blank = (id) => ({ id, n: "", x: 0, y: 0, m: 0, k: {}, j: 0, t: 0, w: 0, bz: 0, say: "", sayT: 0, cards: null, got: 0, photo: null });
  async function open(to) {
    if (P.on) return go("pads");
    code = to || LINK.code(5);
    go("pads");
    $("pcode").textContent = code;
    $("psay").textContent = "Getting ready";
    $("pgo").hidden = true;
    drawQR();
    let r = null;
    let L_ = null, why = "";
    stop_ = {};
    try {
      L_ = await LINK.open(code, to ? { run: 1, stop: stop_, on: (s) => CAST.state(s) } : { host: true, max: 5, stop: stop_ });
      r = L_.room("pad");
      r.leave = () => L_.leave();
    } catch (e) {
      why = e;
    }
    if (phase != "pads") {
      r == null ? void 0 : r.leave();
      return;
    }
    if (!r) {
      $("psay").textContent = LINK.why(why) + " You can still use this keyboard.";
    }
    stop_ = null;
    net = r;
    LINK.awake();
    net == null ? void 0 : net.set({ v: "h", go: 1 });
    P.on = 1;
    if (to && L_) CAST.link(L_);
    seen = {};
    say();
    list();
  }
  const url = () => `${SHARE}#pad-${code}`;
  const drawQR = () => LINK.qr($("qr"), url());
  const say = () => {
    if (phase != "pads") return;
    const n = P.list.length;
    $("psay").textContent = n ? n < 4 ? `${n} ${n == 1 ? "rider" : "riders"} in. Room for ${4 - n} more.` : "All four saddles are taken." : net ? `Scan this with your phone camera. Or open ${SHARE.replace(/^https?:\/\//, "").replace(/\/$/, "")} on your phone, tap Play on a big screen and type the code.` : "Press K to ride with this keyboard.";
  };
  function list() {
    $("plist").innerHTML = [0, 1, 2, 3].map((i) => {
      const p = P.list[i];
      return p ? `<li style="--c:${PCOL[i][0]}">${p.fs ? `<img src="${esc(p.fs)}" alt="">` : ""}<b>${esc(p.n || "Rider " + (i + 1))}</b><span>${p.id == "kb" ? "This keyboard" : "Phone"}</span></li>` : '<li class="none">Free</li>';
    }).join("");
    $("pgo").hidden = !P.list.length;
    $("kbj").textContent = P.list.some((p) => p.id == "kb") ? "Take the keyboard out" : "Add this keyboard";
    say();
  }
  function kb() {
    const i = P.list.findIndex((p) => p.id == "kb");
    if (i >= 0) P.list.splice(i, 1);
    else if (P.list.length < 4) {
      const b = blank("kb");
      b.n = "Keyboard";
      P.list.push(b);
    }
    list();
  }
  function close() {
    var _a;
    (_a = stop_ == null ? void 0 : stop_.now) == null ? void 0 : _a.call(stop_);
    stop_ = null;
    net == null ? void 0 : net.set({ v: "x" });
    const r = net;
    net = null;
    setTimeout(() => r == null ? void 0 : r.leave(), 250);
    P.on = 0;
    P.list = [];
    P.split = 0;
    hudOff();
    seen = {};
  }
  function read() {
    if (!net) return;
    const now = net.peers().filter((p) => p.p && p.p.v === "p");
    for (const p of now) {
      let b = P.list.find((x) => x.id == p.id);
      if (!b) {
        if (P.list.length >= 4 || !["pads", "end"].includes(phase) && !P.list.length) continue;
        if (phase != "pads" && phase != "end") continue;
        b = blank(p.id);
        b.w0 = 1;
        P.list.push(b);
        tone(520, 1040, 0.16, 0.25, "triangle");
        dirty = 1;
      }
      const o = p.p;
      b.gone = 0;
      const n = clean(o.n);
      if (n != b.n) {
        b.n = n;
        dirty = 1;
      }
      b.x = num(o.x, -1, 1);
      b.y = num(o.y, -1, 1);
      const c = [num(o.w, 0, 1e6) | 0, num(o.j, 0, 1e6) | 0, num(o.t, 0, 1e6) | 0, num(o.g, 0, 1e6) | 0];
      if (!b.c || b.w0) {
        b.c = c;
        b.w0 = 0;
      }
      const pr = [0, 1, 2, 3].map((i) => c[i] > b.c[i]);
      b.c = c;
      if (pr[0]) b.wq = 1;
      if (pr[1]) b.jq = 1;
      if (pr[2]) b.tq = 1;
      if (pr[3]) b.gq = 1;
      if (typeof o.pk == "string" && b.cards && !b.got && b.cards.includes(o.pk) && o.pr === cardN) {
        b.got = o.pk;
        const e = E.find((e2) => e2.pad == b.id);
        if (e) {
          givePerk(e.id, o.pk);
          if (e == me && CARD && !CARD.got) {
            CARD.got = o.pk;
          }
        }
        tone(520, 1040, 0.16, 0.25, "triangle");
      }
      if (typeof o.f == "string" && o.f !== b.fs && o.f.length < 6e4 && /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(o.f)) {
        b.fs = o.f;
        FACE3.load(o.f, (i) => {
          b.photo = i;
          dirty = 1;
          const e = E.find((e2) => e2.pad == b.id);
          if (e) FACE3.put(e.m.R, i, !!o.fm);
          b.pv = (b.pv || 0) + 1;
        });
        b.fm = !!o.fm;
      } else if (o.f === "" && b.photo) {
        b.photo = null;
        b.fs = null;
        const e = E.find((e2) => e2.pad == b.id);
        if (e) FACE3.off(e.m.R);
      } else if (b.photo && !!o.fm != b.fm) {
        b.fm = !!o.fm;
        const e = E.find((e2) => e2.pad == b.id);
        if (e) FACE3.put(e.m.R, b.photo, b.fm);
      }
    }
    for (let i = P.list.length - 1; i >= 0; i--) {
      const b = P.list[i];
      if (b.id == "kb" || now.some((p) => p.id == b.id)) continue;
      b.gone = (b.gone || 0) + 1;
      b.x = b.y = 0;
      if (phase == "pads" && b.gone > 40) {
        P.list.splice(i, 1);
        dirty = 1;
      }
    }
  }
  let dirty = 0, cardN = 0;
  P.riders = () => P.list.map((p, i) => ({ id: "p_" + p.id, pad: p.id, n: p.n || "Rider " + (i + 1), i, photo: p.photo, fm: p.fm }));
  P.input = (e) => {
    const b = P.list.find((p) => p.id == e.pad);
    if (!b) return { steer: 0, brake: 0, stop: 1 };
    let x = b.x, y = b.y;
    if (b.id == "kb") {
      x = clamp((keys.r || 0) - (keys.l || 0), -1, 1);
      y = (keys.u ? 1 : 0) - (keys.d ? 1 : 0);
    }
    const o = { steer: 0, brake: 0, jump: b.jq, trunk: b.tq };
    b.jq = b.tq = 0;
    if (b.id == "kb") {
      o.trunk = tap.t;
      o.jump = shared() ? 0 : tap.j;
      tap.t = tap.j = 0;
      if (shared() && keys.sp2) {
        o.jump = 1;
        keys.sp2 = 0;
      }
    }
    if (b.wq) {
      b.wq = 0;
      whack(e);
    }
    if (shared()) {
      const m = min(1, hypot(x, y));
      if (e.air && y < -0.8 && b.fl) {
        o.brake = 1;
      }
      b.fl = y > -0.5;
      if (m < 0.22) {
        o.stop = 1;
        return o;
      }
      const a = wrap(atan2(-x, y) - e.th);
      o.steer = clamp(-a * 2.6, -1, 1);
      o.mag = m;
      if (abs(a) > 1.9 && e.v > 7) o.brake = 1;
      return o;
    }
    const dz = (v) => abs(v) < 0.12 ? 0 : Math.sign(v) * min(1, (abs(v) - 0.12) / 0.68);
    o.steer = dz(x);
    o.brake = y < -0.62 ? 1 : 0;
    return o;
  };
  const shared = () => !!GM[mode].arena;
  P.shared = shared;
  P.layout = (w, h) => {
    const n = P.list.length;
    box = n < 2 ? [[0, 0, 1, 1]] : n == 2 ? w > h * 1.15 ? [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]] : [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5]] : [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]].slice(0, n);
    return { w: max(2, round(w * box[0][2])), h: max(2, round(h * box[0][3])) };
  };
  const hum = () => E.filter((e) => e.pad).sort((a, b) => a.pi - b.pi);
  P.hum = hum;
  P.begin = () => {
    P.split = P.on && !shared() && mode != "far" ? 1 : 0;
    P.layout(innerWidth, innerHeight);
    hudOn();
    RG.forEach((r, i) => r.visible = false);
  };
  P.vi = 0;
  P.draw = (dtR, dry) => {
    const L = hum(), cw = R.domElement.width, ch = R.domElement.height, qv = Q.v;
    Q.v = min(Q.v, L.length > 2 ? 1 : 2);
    const W0 = W, H0 = H;
    L.forEach((e, i) => {
      const b = box[i];
      if (!b) return;
      as(e, () => {
        W = W0 * b[2];
        H = H0 * b[3];
        cam.clearViewOffset();
        cam.aspect = W / H;
        swD = true;
        if (i) farN = 9;
        P.vi = i;
        camView(dtR, dtR);
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld();
        VIEW = [round(b[0] * cw), round((1 - b[1] - b[3]) * ch), round(b[2] * cw), round(b[3] * ch)];
        if (!dry) render(0);
        hudOne(e, i);
      });
    });
    P.vi = 0;
    VIEW = null;
    if ((bT -= dtR) < 0) {
      bT = 0.3;
      boardUp();
    }
    W = W0;
    H = H0;
    Q.v = qv;
  };
  const sc = { x: 0, z: 0, d: 40, on: 0 };
  P.cam = (dtR) => {
    const L = hum().filter((e) => !e.out && (mode != "roof" || e.y > WY + 4)), A = (L.length ? L : [mode == "roof" ? RF : PO]).slice();
    if (mode == "ball") A.push(BL);
    if (mode == "bomb" && HB.e) A.push(HB.e);
    const c = mode == "roof" ? RF : PO, yb = mode == "roof" ? WY + RF.h : PO.y;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const a of A) {
      const lx = mode == "roof" ? 16 : PO.hl, ax = clamp(a.x, c.x - lx, c.x + lx);
      x0 = min(x0, ax);
      x1 = max(x1, ax);
      z0 = min(z0, a.z);
      z1 = max(z1, a.z);
    }
    const mx_ = lerp((x0 + x1) / 2, c.x, 0.25), mz = lerp((z0 + z1) / 2, c.z, 0.25), as_ = W / H, d = clamp(max((x1 - x0 + 13) / (as_ * 0.88), (z1 - z0 + 13) * 0.95) + 3, mode == "roof" ? 25 : 23, mode == "roof" ? 40 : 58);
    if (!sc.on) {
      Object.assign(sc, { x: mx_, z: mz, d, on: 1 });
    }
    const k = 1 - exp(-2.6 * dtR);
    sc.x += (mx_ - sc.x) * k;
    sc.z += (mz - sc.z) * k;
    sc.d += (d - sc.d) * k;
    shake = max(0, shake - dtR * 2.2);
    const q = calm ? 0 : shake * shake * 0.6;
    cam.position.set(sc.x + rd(q), yb + sc.d * 0.8 + rd(q), sc.z - sc.d * 0.72 + rd(q));
    cam.lookAt(sc.x, yb + 1.2, sc.z);
    if (abs(cam.fov - 46) > 0.02 || P.vo != W + H * 9) {
      P.vo = W + H * 9;
      cam.fov = 46;
      cam.setViewOffset(W, H, 0, round(H * 0.075), W, H);
      cam.updateProjectionMatrix();
    }
    DOF.am = 0;
    DOF.ex = damp(DOF.ex, tw.night ? 1.55 : tw.rain ? 1.3 : 1, 2, dtR);
    camYaw = 0;
    sceneFrame(dtR, { x: sc.x, y: yb, z: sc.z });
    hudShared();
  };
  const V_ = [];
  function hudOn() {
    hudOff();
    sc.on = 0;
    show("hud", false);
    show("phud", true);
    $("phud").className = P.split ? "split" : "one";
    const L = hum();
    L.forEach((e, i) => {
      const d = document.createElement("div");
      d.className = "pv";
      d.style.setProperty("--c", PCOL[e.pi][0]);
      d.innerHTML = '<div class="pc"><em class="mf"></em><b></b><span class="pb big"></span><span class="pl"></span><i class="b1"><u></u><s></s></i><i class="b2"><s></s></i></div><div class="pt big"></div>';
      if (P.split) {
        const b = box[i] || [0, 0, 1, 1];
        Object.assign(d.style, { left: b[0] * 100 + "%", top: b[1] * 100 + "%", width: b[2] * 100 + "%", height: b[3] * 100 + "%" });
      }
      $("phud").append(d);
      const q = (s) => d.querySelector(s);
      V_.push({ e, d, f: q(".mf"), n: q("b"), b: q(".pb"), l: q(".pl"), b1: q(".b1 s"), b2: q(".b2 s"), t: q(".pt") });
      q("b").textContent = e.name;
    });
    if (P.split && L.length == 3) {
      board = document.createElement("div");
      board.className = "pv board";
      Object.assign(board.style, { left: "50%", top: "50%", width: "50%", height: "50%" });
      $("phud").append(board);
      boardUp();
    }
  }
  function hudOff() {
    board == null ? void 0 : board.remove();
    board = null;
    RG.forEach((r) => r.visible = false);
    for (const v of V_) v.d.remove();
    V_.length = 0;
    show("phud", false);
    for (const k in TAGS) if (k.startsWith("p_")) TAGS[k].style.opacity = 0;
  }
  const line = (e) => {
    const g = GM[mode];
    if (mode == "race") {
      const p = order.indexOf(e) + 1;
      return [ord(p), e.done ? "Home!" : `${clamp(round(max(0, e.prog) / (LEN * laps) * 100), 0, 100)}% done`];
    }
    if (mode == "bill") return [money(e.bill), mult(e) > 1 ? `Damage ×${mult(e)}` : "Keep the chain going"];
    if (mode == "far") return [(e == me && FL.on ? FL.d : e.dist || 0).toFixed(0) + " m", e == me ? FL.on == 1 ? `${FL.flaps} flaps left` : "Your throw" : e.dist ? "" : "Waiting"];
    if (mode == "ball") return [`${BL.s[e.team]} : ${BL.s[1 - e.team]}`, e.goals ? `${e.goals} scored` : e.team ? "Teal side" : "Pink side"];
    if (mode == "bomb") return [e.out ? "Out" : HB.e == e ? HB.t.toFixed(1) : "Run", HB.e == e ? "You have it!" : ""];
    return [e.out ? "Wet" : "Dry", e.out ? ord(e.out) + " out" : e.save ? "One rescue left" : "No rescue left"];
  };
  function hudOne(e, i) {
    const v = V_.find((v2) => v2.e == e);
    if (!v) return;
    const [a, b] = line(e);
    if (v.a != a) v.b.textContent = v.a = a;
    if (v.l0 != b) v.l.textContent = v.l0 = b;
    v.b1.style.transform = `scaleX(${min(1, e.boost / BD)})`;
    v.b2.style.transform = `scaleX(${e.temper / 100})`;
  }
  const RG = [0, 1, 2, 3].map((i) => {
    const m = new T.Mesh(new T.RingGeometry(2.1, 2.55, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: PCOL[i][0], transparent: true, opacity: 0.9, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    m.visible = false;
    m.layers.set(WET);
    scene.add(m);
    return m;
  });
  let bT = 0, board = null;
  function boardUp() {
    if (!board) return;
    const L = [...E].sort(GM[mode].sort);
    board.innerHTML = `<h3 class="big">${mode == "bill" ? clock(limT) : GM[mode].n}</h3>` + L.map((e, i) => `<p${e.pad ? ` style="--c:${PCOL[e.pi][0]}" class="me"` : ""}><b>${i + 1}</b> ${esc(e.name)}<span>${mode == "bill" ? money(e.bill) : e.done ? fmt(e.done) : ""}</span></p>`).join("");
  }
  function hudShared() {
    var _a;
    RG.forEach((r, i) => {
      const e = hum().find((e2) => e2.pi == i), on = e && !e.out && phase != "pause";
      r.visible = !!on;
      if (on) {
        r.position.set(e.x, floorAt(e.x, e.z, e.y + 0.5).h + 0.14, e.z);
        r.scale.setScalar(tw.sc * (e.o.sz || 1));
      }
    });
    for (const v of V_) hudOne(v.e);
    for (const e of hum()) {
      if (!e.out) tagOf(e);
      else if (TAGS[e.id]) TAGS[e.id].style.opacity = 0;
      const d = TAGS[e.id];
      if (d) d.style.background = PCOL[e.pi][0];
    }
    const g = GM[mode], h = (_a = g.hud) == null ? void 0 : _a.call(g);
    $("ptop").textContent = mode == "bomb" || mode == "roof" ? h.lab == "Ready" ? "" : mode == "bomb" ? HB.e ? `${HB.e.name} has it, ${HB.t.toFixed(1)}` : "Who is next?" : h.big : (h == null ? void 0 : h.time) || "";
  }
  P.hudAll = () => {
    if (P.split) return;
    for (const v of V_) hudOne(v.e);
    $("ptop").textContent = mode == "far" ? `${me.name} throws` : "";
  };
  P.toast = (e, s, d = 0.9) => {
    const v = V_.find((v2) => v2.e == e) || V_[0], b = P.list.find((p) => p.id == (e == null ? void 0 : e.pad));
    if (b) {
      b.say = s;
      b.bz++;
    }
    if (!v) {
      return false;
    }
    const t = P.split ? v.t : $("pmsg");
    t.textContent = s;
    t.style.setProperty("--d", d + "s");
    t.classList.remove("on");
    void t.offsetWidth;
    t.classList.add("on");
    return true;
  };
  P.mugs = () => V_.filter((v) => v.f).map((v) => [v.e, v.f]);
  P.off = () => {
    RG.forEach((r) => r.visible = false);
    P.vo = 0;
  };
  P.buzz = (e) => {
    const b = P.list.find((p) => p.id == (e == null ? void 0 : e.pad));
    if (b) b.bz++;
  };
  P.cards = () => {
    cardN++;
    cardT = 16;
    for (const b of P.list) {
      const e = E.find((e2) => e2.pad == b.id);
      b.got = 0;
      b.cards = e == me && CARD ? CARD.l : dealPerks().slice(0, 3);
    }
  };
  P.picked = () => {
    const b = P.list.find((p) => p.id == me.pad);
    if (b) b.got = CARD.got;
  };
  P.tick = (dt) => {
    var _a;
    if (!P.on) return;
    read();
    if (dirty) {
      dirty = 0;
      if (phase == "pads") list();
    }
    if (phase == "pads" && P.list.some((b) => b.gq)) {
      start();
    }
    if (phase == "end") {
      const more2 = SHOW && SHOW.k < SHOW.n;
      if (more2) {
        cardT -= dt;
        const need = P.list.filter((b) => b.id != "kb" && !b.gone || b.id == "kb" && CARD);
        const left = need.filter((b) => !b.got && !(b.id == "kb" && (CARD == null ? void 0 : CARD.got)));
        $("next").textContent = left.length ? `Waiting for ${left.map((b) => b.n || "a rider").join(", ")}` : "Next round";
        if (!left.length && cardT < 15 || cardT < 0) {
          if (!P.nx) {
            P.nx = 1;
            setTimeout(() => {
              P.nx = 0;
              if (phase == "end" && P.on) onward();
            }, 700);
          }
        }
      } else if (P.list.some((b) => b.gq)) onward();
    }
    if (phase == "replay" && P.list.some((b) => b.gq || b.wq)) skipNow();
    for (const b of P.list) {
      if (b.gq && phase == "wheel" && BRIEF.on && !b.rdy) {
        b.rdy = 1;
        tone(660, 990, 0.12, 0.2, "triangle");
      }
      b.gq = 0;
      if (phase != "race") {
        b.wq = b.jq = b.tq = 0;
      }
    }
    if (!net || (sT -= dt) > 0) return;
    sT = 0.12;
    const s = {};
    for (const b of P.list) {
      if (b.id == "kb") continue;
      const i = P.list.indexOf(b), e = E.find((e2) => e2.pad == b.id), o = { i, c: PCOL[i][0], z: b.bz % 1e3, s: b.say, pv: b.pv || 0 };
      if (e && ["race", "count"].includes(phase)) {
        const [q, l] = line(e);
        o.b = q;
        o.l = l;
        o.t = round(e.temper);
        o.r = e.rod > 0 ? 1 : 0;
        o.o = round(min(1, e.boost / BD) * 100);
        o.h = e.item || (e.hold ? "throw" : "trunk");
        o.go = mode != "far" || e == me ? 1 : 0;
      }
      if (b.cards && phase == "end" && SHOW && SHOW.k < SHOW.n) {
        o.k = b.cards;
        o.kn = cardN;
        o.g = b.got || 0;
      }
      if (b.rdy) o.rd = 1;
      s[b.id] = o;
    }
    const more = SHOW && SHOW.k < SHOW.n;
    net.set({ v: "h", ph: phase, m: GM[mode].n, md: mode, sh: shared() ? 1 : 0, s, fin: phase == "end" && !more ? 1 : 0, first: ((_a = P.list.find((b) => b.id != "kb")) == null ? void 0 : _a.id) || "", br: BRIEF.on ? 1 : 0, cl: BRIEF.on ? BRIEF.list(mode).map((x) => shared() && x[0] == "Steer" ? ["Go", "Point where you want to go."] : x) : 0 });
  };
  function start() {
    if (!P.list.length) return;
    newShow();
  }
  P.boot = () => {
    $("phones").onclick = () => {
      audio();
      open();
    };
    $("totv").onclick = () => {
      $("totv").hidden = true;
      $("tvi").hidden = false;
      $("tvc").focus();
    };
    $("tvc").oninput = () => {
      const c = $("tvc").value.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (c.length == 5) {
        location.hash = "#run-" + c;
        location.reload();
      }
    };
    $("tvc").onkeydown = (e) => e.stopPropagation();
    $("kbj").onclick = kb;
    $("pgo").onclick = start;
    $("pback").onclick = () => {
      close();
      go("attract");
      keyHelp();
    };
  };
  P.close = close;
  P.kb = kb;
  P.open = open;
  return P;
})();
let VIEW = null;
function as(e, f) {
  const p = me;
  if (p == e) return f();
  vsave(p);
  vload(e);
  let r;
  try {
    r = f();
  } finally {
    vsave(e);
    vload(p);
  }
  return r;
}
