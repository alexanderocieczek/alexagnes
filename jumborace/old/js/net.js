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
const NET = (() => {
  const N_ = { on: 0, guest: 0, id: "", code: "", roster: [], res: null, fin: 0 };
  let room = null, hostId = "", t0 = 0, sendT = 0, seen = {}, k0 = null, cur = 0, mine = {}, opening = false, col = 0, drm = 0, last = "";
  const num = (v, a, b, d = 0) => typeof v == "number" && isFinite(v) ? clamp(v, a, b) : d, str = (v, n) => typeof v == "string" ? v.slice(0, n) : "", clean = (s) => str(s, 40).replace(/[^\p{L}\p{N} .'-]/gu, "").trim().slice(0, 14), r2 = (v) => Math.round(v * 100) / 100;
  const NICK = ["Mango", "Pickle", "Samosa", "Biscuit", "Chutney", "Papad", "Jalfrezi", "Kulfi"];
  let nick = clean(store.get("nick", "")) || NICK[floor(random() * 8)];
  let pend = null, link = null, stop_ = null, made = false, gone = "", shared_ = "";
  const say = (s) => {
    shared_ = "";
    $("fsay").textContent = s;
  }, url = () => `${SHARE}#party-${N_.code}`, first = () => clean($("nick").value) || nick;
  const said = (s) => {
    shared_ = s;
    $("fsay").textContent = s;
  };
  async function enter(code, host2) {
    if (opening || room) return false;
    opening = true;
    made = host2;
    N_.code = code;
    stop_ = {};
    lobby.s = "";
    lobby();
    let r = null, why = "";
    try {
      r = await LINK.open(code, { host: host2, max: 4, stop: stop_, on: state });
    } catch (e) {
      why = e;
    }
    opening = false;
    if (why == "stopped") return false;
    if (!r) {
      N_.code = "";
      if (host2) said(LINK.why(why));
      else gate(LINK.why(why));
      lobby.s = "";
      lobby();
      return false;
    }
    stop_ = null;
    link = r;
    room = r.room("jumbo");
    fr = r.room("face");
    t0 = Date.now();
    N_.on = 1;
    N_.guest = host2 ? 0 : 1;
    N_.id = r.id;
    seen = {};
    k0 = null;
    cur = 0;
    hostId = r.hub;
    mine = { v: 1, t0, n: nick, e: pickI, w: WARD.code(), sf: SELFIE.on ? 1 : 0 };
    room.set(mine);
    if (host2) LINK.ses.set("host", { code, t: Date.now() });
    LINK.awake();
    N_.face();
    lobby.s = "";
    lobby();
    return true;
  }
  function state(s) {
    if (s.startsWith("dead:")) return over(s.slice(5));
    if (!room) {
      if (phase == "friends" && !made) $("fsay").textContent = s == "wait" ? "Waiting for your friend to open the game. Keep this page open." : s == "blocked" ? "Still trying to connect. The same Wi-Fi helps." : "Joining the party";
      return;
    }
    if (s == "lost") {
      gone = 1;
      if (phase == "friends") $("fsay").textContent = "Connection lost. Trying again";
      else toast("Connection lost. Trying again", 2);
    }
    if (s == "ok" && gone) {
      gone = "";
      lobby.s = "";
      if (phase == "friends") lobby();
      else toast("Back again", 1.2);
      for (const e of E) if (e.net) e.idle = 0;
    }
  }
  function over(why) {
    const t = LINK.why(why);
    drop();
    SELFIE.close();
    attract();
    $("sub").textContent = t;
  }
  function drop() {
    var _a2;
    link = null;
    room = null;
    fr = null;
    made = false;
    gone = "";
    N_.on = N_.guest = 0;
    N_.roster = [];
    N_.res = null;
    N_.code = "";
    hostId = "";
    lobby.s = "";
    FACE3.net && Object.keys(FACE3.net).forEach((k) => delete FACE3.net[k]);
    for (const k in TAGS) TAGS[k].style.opacity = 0;
    if (location.hash.startsWith("#party-")) (_a2 = history.replaceState) == null ? void 0 : _a2.call(history, null, "", location.pathname + location.search);
  }
  let fr = null;
  N_.face = () => {
    if (fr) fr.set({ v: 1, f: FACE3.has ? FACE3.big || "" : "", mo: FACE3.mo ? 1 : 0 });
  };
  function faces() {
    var _a2, _b, _c;
    if (!fr) return;
    for (const p of fr.peers()) {
      const o = p.p;
      if (!o || o.v !== 1 || p.id == N_.id) continue;
      const c = (_c = (_a2 = FACE3.net)[_b = p.id]) != null ? _c : _a2[_b] = {};
      if (o.f === c.f) {
        c.mo = !!o.mo;
        continue;
      }
      c.f = o.f;
      if (typeof o.f == "string" && o.f.length < 6e4 && /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(o.f)) FACE3.load(o.f, (i) => {
        c.c = i;
        c.mo = !!o.mo;
        FACE3.dress();
      });
      else {
        c.c = null;
        FACE3.dress();
      }
    }
  }
  function leave() {
    var _a2;
    (_a2 = stop_ == null ? void 0 : stop_.now) == null ? void 0 : _a2.call(stop_);
    stop_ = null;
    opening = false;
    LINK.ses.set("host", null);
    const l = link;
    if (!l && !N_.on) {
      N_.code = "";
      lobby.s = "";
      return;
    }
    drop();
    l == null ? void 0 : l.leave();
  }
  const others = () => {
    const m = room ? room.peers() : [];
    return m.filter((p) => p.p && p.p.v === 1 && p.id != N_.id).slice(0, 7);
  };
  function elect(dt) {
    hostId = link.hub;
    N_.guest = hostId == N_.id ? 0 : 1;
    return others();
  }
  let gated = null;
  function gate(t) {
    gated = gated || N_.code || "";
    show("fgate", true);
    show("fon", false);
    show("fgo", false);
    $("fh").textContent = "You are invited";
    $("fsay").textContent = t || "Pick a name, take a selfie and you are in.";
    $("gnick").value = nick;
    $("fback").textContent = "Not now";
  }
  N_.open = () => {
    gated = null;
    go("friends");
    show("fgate", false);
    show("fon", true);
    $("nick").value = nick;
    lobby.s = "";
    lobby();
    $("fgo").focus({ preventScroll: true });
  };
  function lobby() {
    var _a2, _b, _c, _d;
    if (phase != "friends" || gated && !room && !opening) return;
    const o = others().slice(0, 3), h = room ? hostId == N_.id : made || !opening, busy = !h && ((_b = (_a2 = host()) == null ? void 0 : _a2.g) == null ? void 0 : _b.live) && !((_c = host()) == null ? void 0 : _c.res), hn = clean((_d = host()) == null ? void 0 : _d.n) || "The host", L = [{ n: nick + " (you)", e: pickI, h, s: SELFIE.on, f: FACE3.has ? store.get("faces", "") : "" }, ...o.map((p) => {
      var _a3;
      return { n: clean(p.p.n) || "Friend", e: num(p.p.e, 0, 4) | 0, h: p.id == hostId, s: p.p.sf, f: ((_a3 = FACE3.net[p.id]) == null ? void 0 : _a3.c) ? FACE3.net[p.id].f : "" };
    })];
    const s = JSON.stringify([L, h, busy, opening, made, !!room, N_.code]);
    if (s == lobby.s) return;
    lobby.s = s;
    $("fh").textContent = h ? "Who is riding?" : "The party";
    $("fback").textContent = room ? "Leave" : "Back";
    const fr_ = 4 - L.length;
    $("riders").innerHTML = [0, 1, 2, 3, 4].slice(0, L.length + 1).map((i) => L[i] ? `<li>${L[i].f ? `<img src="${esc(L[i].f)}" alt="">` : ""}<b>${esc(L[i].n)}</b><span>${L[i].s ? "Taking a selfie" : STABLE[L[i].e].n + (L[i].h && room ? ", host" : "")}</span></li>` : fr_ ? `<li class="none">${fr_ == 1 ? "One free saddle" : fr_ == 2 ? "Two free saddles" : "Three free saddles"}</li>` : "").join("");
    show("fgo", h && !(opening && !made));
    show("inv", h);
    show("invq", h && !!N_.code);
    if (h && N_.code && lobby.q != N_.code) {
      lobby.q = N_.code;
      LINK.qr($("fqr"), url());
    }
    if (opening && !made) return;
    const t = !room ? opening ? "Opening your party" : "Ride alone against computer elephants, or add up to three friends." : h ? o.length ? `${o.length + 1} riders ready. Computer elephants fill the rest.` : "Friends show up here when they open your link." : busy ? "A round is on. You join at the next one." : `You are in. ${hn} starts the race.`;
    if (!shared_ || o.length || !h) say(t);
  }
  const host = () => {
    var _a2;
    return (_a2 = others().find((p) => p.id == hostId)) == null ? void 0 : _a2.p;
  };
  function addFriends() {
    if (!room && !opening) pend = enter(LINK.code(6), true);
    LINK.share(url(), "Race me on an elephant. Tap to join:", said);
  }
  async function start() {
    if (SELFIE.on || opening && !made) return;
    audio();
    N_.selfie(1);
    const r = await SELFIE.ask();
    N_.selfie(0);
    FACE3.take(r);
    if (opening && made) {
      said("Opening your party");
      await pend;
    }
    if (phase != "friends") return;
    if (room && !N_.guest) begin();
    else if (!room) newShow();
  }
  N_.ready = () => {
    mine.rd = cur;
    room == null ? void 0 : room.set({ rd: cur });
  };
  N_.notReady = () => {
    const o = others();
    return N_.roster.filter((id) => id != N_.id).map((id) => {
      var _a2;
      return (_a2 = o.find((p) => p.id == id)) == null ? void 0 : _a2.p;
    }).filter((p) => p && p.rd !== cur).map((p) => clean(p.n) || "a friend");
  };
  N_.selfie = (v) => {
    mine.sf = v;
    room == null ? void 0 : room.set({ sf: v });
    lobby();
  };
  async function joinIt() {
    if (opening || SELFIE.on) return;
    audio();
    nick = clean($("gnick").value) || nick;
    store.set("nick", nick);
    $("nick").value = nick;
    const c = gated;
    show("fgate", false);
    show("fon", true);
    $("riders").innerHTML = "";
    $("fsay").textContent = "Joining the party";
    show("inv", false);
    show("invq", false);
    const j = enter(c, false);
    const r = await SELFIE.ask();
    FACE3.take(r);
    if (await j) {
      N_.selfie(0);
      N_.face();
    }
  }
  const pubG = (o) => {
    mine.g = __spreadValues(__spreadValues({}, mine.g), o);
    room.set({ g: mine.g });
  };
  function startAs(s) {
    const ro = [N_.id, ...others().slice(0, 3).map((p) => p.id)].sort(), [k, t] = s.plan[s.k] || (s.plan = planShow().concat(planShow()))[s.k], id = cur % 9e3 + 1;
    s.k++;
    const g = { k: id, live: 1, ro, m: k, tw: t, sd: floor(random() * 4e4) + 1, i: s.k, n: s.n, pts: s.pts, day: seed };
    mine.res = null;
    room.set({ res: null });
    pubG(g);
    playG(g);
  }
  function begin() {
    if (N_.guest) return;
    const p = planShow();
    SHOW = { n: p.length, k: 0, plan: p, pts: {}, pk: {} };
    startAs(SHOW);
  }
  function next() {
    if (N_.guest) return;
    if (!SHOW || SHOW.k >= SHOW.n) begin();
    else startAs(SHOW);
  }
  function playG(g) {
    SELFIE.close();
    cur = g.k;
    N_.roster = g.ro;
    N_.res = null;
    N_.fin = 0;
    N_.tEnd = 0;
    mine.f = null;
    room.set({ f: null });
    if (N_.guest) SHOW = { n: g.n, k: g.i, plan: [], pts: __spreadValues({}, g.pts), pk: g.i > 1 ? (SHOW == null ? void 0 : SHOW.pk) || {} : {} };
    ghost = null;
    audio();
    wheel({ k: g.m, tw: g.tw, seed: g.sd });
  }
  const okG = (g) => g && typeof g == "object" && num(g.k, 1, 9999) && GM[g.m] && TWISTS[g.tw] && Array.isArray(g.ro) && g.ro.length <= 4 && g.ro.every((x) => typeof x == "string") ? { k: g.k, ro: g.ro, m: g.m, tw: g.tw, sd: num(g.sd, 1, 40001, 1) | 0, i: num(g.i, 1, 6, 1) | 0, n: num(g.n, 1, 6, 4) | 0, pts: pts(g.pts), live: g.live } : null;
  const pts = (o) => {
    const r = {};
    if (o && typeof o == "object") for (const k of Object.keys(o).slice(0, 12)) r[k] = num(o[k], 0, 9999) | 0;
    return r;
  };
  N_.riders = () => others().filter((p) => N_.roster.includes(p.id)).map((p) => ({ id: p.id, n: clean(p.p.n) || "Friend", e: num(p.p.e, 0, 4) | 0, w: WARD.fromCode(p.p.w) }));
  N_.seat = () => E.forEach((e, j) => {
    const i = N_.roster.indexOf(e == me ? N_.id : e.net);
    if (e == me) {
      e.id = e.pid = N_.id;
      e.name = nick;
    }
    e.seat = i >= 0 ? 5 - i : j;
    e.lane0 = i >= 0 ? [-5.4, -1.8, 1.8, 5.4][i] : 0;
  });
  N_.hold = () => {
    if (N_.res) return false;
    if (!N_.fin) {
      N_.fin = 1;
      const v = mode == "race" ? me.done : mode == "bill" ? me.bill : mode == "far" ? me.dist || 0 : mode == "ball" ? me.goals || 0 : me.out || 0;
      room.set({ f: [cur, r2(v)] });
      mine.f = [cur, r2(v)];
      if (mode != "race") me.idle = 1;
      if (!["ball", "bomb"].includes(mode)) toast(others().length ? "Waiting for the others" : "Done", 2);
    }
    return true;
  };
  function judge(dt) {
    if (N_.guest || N_.res || !cur || !["race", "pause"].includes(phase)) return;
    const hum = E.filter((e) => e.net), alive = hum.filter((e) => others().some((p) => p.id == e.net));
    const inn = alive.filter((e) => {
      var _a2;
      const f = (_a2 = others().find((p) => p.id == e.net)) == null ? void 0 : _a2.p.f;
      return Array.isArray(f) && f[0] === cur;
    });
    if (!N_.fin) return;
    N_.tEnd += dt;
    const lim = mode == "race" ? 25 : mode == "far" ? 38 : mode == "bill" ? 4 : 0.2;
    if (inn.length < alive.length && N_.tEnd < lim) return;
    for (const e of inn) {
      const v = num(others().find((p) => p.id == e.net).p.f[1], 0, 1e9);
      if (mode == "race") e.done = v || 1e8;
      if (mode == "bill") e.bill = v;
      if (mode == "far") e.dist = v;
    }
    if (mode == "race") {
      for (const e of E) if (!e.done || e.done >= 1e8) e.done = raceT + max(1, (laps * LEN - e.prog) / 23);
    }
    if (mode == "bomb" || mode == "roof") {
      let n = E.filter((e) => e.out).length;
      for (const e of E.filter((e2) => !e2.out).slice(1)) e.out = ++n;
    }
    rankAll();
    const k = SHOW.k == SHOW.n ? 2 : 1;
    const res = { k: cur, l: order.map((e, i) => {
      SHOW.pts[e.id] = (SHOW.pts[e.id] || 0) + PTS[i] * k;
      return [e.id, r2(mode == "race" ? e.done : mode == "bill" ? e.bill : mode == "far" ? e.dist || 0 : mode == "ball" ? e.goals || 0 : e.out || 0)];
    }), s: BL.s.slice(), pts: SHOW.pts };
    mine.res = res;
    room.set({ res });
    verdict(res);
  }
  function verdict(r) {
    N_.res = r;
    SHOW.pts = pts(r.pts);
    closeRound(mode == "race" ? "All home" : "Time!");
  }
  N_.rank = () => {
    const l = N_.res.l;
    l.forEach(([id, v]) => {
      const e = E.find((e2) => e2.id == id);
      if (!e) return;
      v = num(v, 0, 1e9);
      if (mode == "race") e.done = v;
      if (mode == "bill") e.bill = v;
      if (mode == "far") e.dist = v;
      if (mode == "ball") e.goals = v;
      if (mode == "bomb" || mode == "roof") e.out = v;
    });
    if (mode == "ball" && Array.isArray(N_.res.s)) BL.s = [num(N_.res.s[0], 0, 99) | 0, num(N_.res.s[1], 0, 99) | 0];
    const ix = (e) => {
      const i = l.findIndex((x) => x[0] == e.id);
      return i < 0 ? 99 : i;
    };
    order.length = 0;
    order.push(...[...E].sort((a, b) => ix(a) - ix(b)));
  };
  const pack = (e) => [r2(e.x), r2(e.y), r2(e.z), r2(wrap(e.th)), r2(e.v), r2(e.st), (e.air ? 1 : 0) | (e.boost > 0 ? 4 : 0) | (e.fire > 0 ? 8 : 0) | (e.spray > 0 ? 16 : 0) | (e.dance > 0 ? 32 : 0) | (e.idle ? 128 : 0) | (e.swim ? 256 : 0) | (e.whT < 0.16 ? 512 : 0) | (e.tum ? 8192 : 0) | (e.flop ? 16384 : 0) | (e.noR > 0 ? 32768 : 0), r2(max(0, e.tan)), r2(mode == "bill" ? e.bill : mode == "far" ? e.dist || 0 : mode == "race" ? e.done : e.goals || 0), r2(e.prog), r2(wrap(e.ph))];
  const take = (e, a, now) => {
    if (!Array.isArray(a) || a.length < 11) return;
    const n = a.map((v) => num(v, -1e9, 1e9));
    if (hypot(n[0], n[2]) > 700 || abs(n[1]) > 300) return;
    e.ns = { x: n[0], y: n[1], z: n[2], th: n[3], v: clamp(n[4], -10, 60), st: clamp(n[5], -1.5, 1.5), f: n[6] | 0, tan: clamp(n[7], 0, 3), val: n[8], prog: n[9], ph: n[10], t: now };
  };
  N_.follow = (e, d) => {
    const s = e.ns;
    e.whT += d;
    for (const k2 of ["slip", "blind", "fire", "dance", "spray"]) if (e[k2] > 0) e[k2] -= d;
    if (!s) {
      e.v = 0;
      return;
    }
    const ag = min(0.3, tNow - s.t + 0.05), tx = s.x + sin(s.ph) * s.v * ag, tz = s.z + cos(s.ph) * s.v * ag, far = hypot(tx - e.x, tz - e.z) > 22, k = far ? 1 : 1 - exp(-13 * d);
    e.x += (tx - e.x) * k;
    e.z += (tz - e.z) * k;
    e.y += (s.y - e.y) * (far ? 1 : 1 - exp(-11 * d));
    e.th += wrap(s.th - e.th) * (far ? 1 : 1 - exp(-12 * d));
    e.ph = s.ph;
    e.v = s.v;
    e.st = damp(e.st, s.st, 9, d);
    const f = s.f;
    if (f & 512 && e.whT > 0.3) e.whT = 0;
    e.air = f & 1;
    e.airT = e.air ? (e.airT || 0) + d : 0;
    e.boost = f & 4 ? 0.5 : 0;
    if (f & 8) e.fire = max(e.fire, 0.2);
    if (f & 16) e.spray = max(e.spray, 0.3);
    if (f & 32) e.dance = max(e.dance, 0.2);
    e.swim = f & 256 ? 1 : 0;
    e.tum = f & 8192 ? e.tum + d * 7.5 : 0;
    if (e.flop && !(f & 1) && !(f & 16384)) waveAt(e.x, e.y + 0.1, e.z, 7);
    e.flop = f & 16384 ? 1 : 0;
    if (f & 32768) {
      if (!(e.noR > 0)) e.noR = 0.3;
      else e.noR = max(e.noR, 0.15);
    } else if (e.noR > 0) e.noR -= d;
    e.m.R.g.visible = !(e.noR > 0);
    e.tan = s.tan;
    if (e.tan > 0) e.m.stick2.visible = e.tan < 2.35 && e.tan > 0.8;
    else e.m.stick2.visible = false;
    e.m.stick.visible = !e.m.stick2.visible;
    near(e.x, e.z);
    e.i = q.i;
    e.l = q.l;
    e.prog = s.prog;
    e.gait += d * (2.2 + 8.6 * min(abs(e.v) / 25, 1.45)) * (abs(e.v) > 0.4 ? 1 : 0);
    if (mode == "bill") e.bill = s.val;
    if (mode == "far" && s.val > (e.dist || 0)) {
      e.dist = s.val;
      const j = E.indexOf(e);
      if (j < 5) plantFlag(j, e.dist, e.o.cloth);
    }
    if (!e.idle) plough(e);
    if (e.v > 6 && !e.air && random() < d * 22 && (e.x - cam.position.x) ** 2 + (e.z - cam.position.z) ** 2 < 5200) FX.emit(SMOKE, e.x - sin(e.th) + rd(0.8), e.y + 0.3, e.z - cos(e.th) + rd(0.8), rd(2), 1 + random() * 1.5, rd(2), 1, 2.6, 1.2, DUST, 0.42);
    if (e.spray > 0 && me.slip <= 0) {
      const dx = me.x - e.x, dz = me.z - e.z, q_ = hypot(dx, dz);
      if (q_ < 24 && q_ > 0.1 && (dx * sin(e.th) + dz * cos(e.th)) / q_ > 0.9) hurt(me, "slip", e);
    }
    if ((e.spray > 0 || e.fire > 0) && random() < 0.7) {
      e.m.B.t8.getWorldPosition(_v3);
      FX.emit(e.spray > 0 ? DROP : GLOW, _v3.x, _v3.y, _v3.z, sin(e.th) * (e.v + 20) + rd(3), 3, cos(e.th) * (e.v + 20) + rd(3), e.spray > 0 ? 0.18 : 0.6, 1, 0.6, e.spray > 0 ? "#d4f0f6" : "#ff7a1a", 0.9, e.spray > 0 ? 12 : -3);
    }
  };
  let evN = 0, evs = [];
  const evSeen = {};
  N_.hit = (o, k, by, ...a) => {
    if (!room) return;
    evs.push([++evN, o.id, k, by.id, ...a.map(r2)]);
    if (evs.length > 5) evs.shift();
    room.set({ ev: evs });
  };
  const hear = (p) => {
    var _a2, _b, _c, _d, _e, _f;
    const l = p.p.ev;
    if (!Array.isArray(l)) {
      (_b = evSeen[_a2 = p.id]) != null ? _b : evSeen[_a2] = { n: 0 };
      return;
    }
    if (l === ((_c = evSeen[p.id]) == null ? void 0 : _c.l)) return;
    const s = (_e = evSeen[_d = p.id]) != null ? _e : evSeen[_d] = { n: null };
    s.l = l;
    let top = (_f = s.n) != null ? _f : 0;
    for (const v of l.slice(0, 6)) {
      if (!Array.isArray(v) || typeof v[0] != "number") continue;
      if (s.n != null && v[0] > s.n) {
        const o = E.find((e) => e.id == v[1]), by = E.find((e) => e.id == v[3]);
        if (o && by && o != by && !away(o) && phase == "race" && !freeze) {
          if (v[2] == "k") knockBy(o, by, num(v[4], -40, 40), num(v[5], -40, 40), num(v[6], 0, 26, 5));
          if (v[2] == "b") bonked(o, by);
          if (v[2] == "s" && !(o.noR > 0) && !(o.imm > 0) && !(o.tan > 0)) steal(by, o);
        }
      }
      top = max(top, v[0]);
    }
    s.n = top;
  };
  N_.used = (k, e) => {
    if (e != me || !room) return;
    if (k == "colour") {
      col = (col + 1) % 1e3;
      room.set({ co: [col, r2(e.x - sin(e.ph) * 5), r2(e.y), r2(e.z - cos(e.ph) * 5)] });
    }
    if (k == "drum") {
      drm = (drm + 1) % 1e3;
      room.set({ dr: drm });
    }
  };
  function flyers(dt) {
    var _a2, _b;
    for (const e of E) {
      if (!e.net) continue;
      const a = (_a2 = others().find((p) => p.id == e.net)) == null ? void 0 : _a2.p.fl, on = mode == "far" && phase == "race" && Array.isArray(a) && a.length == 4;
      if (on) e.m.R.g.visible = false;
      else if (!(e.noR > 0)) e.m.R.g.visible = true;
      if (on) {
        (_b = e.fm) != null ? _b : e.fm = (() => {
          const k = mkRider(e.o.turban || e.o.cloth, true);
          scene.add(k.g);
          return k;
        })();
        const g = e.fm.g;
        g.visible = true;
        const p = a.map((v) => num(v, -700, 700));
        if (hypot(p[0] - g.position.x, p[2] - g.position.z) > 40) g.position.set(p[0], p[1], p[2]);
        g.position.lerp(_a.set(p[0], p[1], p[2]), 0.25);
        g.rotation.set(1.2 + 0.3 * sin(tNow * 5), p[3], 0);
        looseAct(e.fm, { glide: 1, st: 0, F: _a.set(0, -6, 0) }, dt);
      } else if (e.fm) e.fm.g.visible = false;
    }
  }
  N_.tick = (dt) => {
    var _a2, _b, _c, _d;
    if (!room) return;
    if ((N_.fT = (N_.fT || 0) - dt) < 0) {
      N_.fT = 0.5;
      faces();
    }
    const o = elect(dt), h = (_a2 = o.find((p) => p.id == hostId)) == null ? void 0 : _a2.p;
    lobby();
    if (phase == "end" && !N_.guest == $("next").hidden) {
      $("next").hidden = !!N_.guest;
      $("waith").hidden = !N_.guest;
    }
    if (N_.guest && h && !h.g && cur && !["friends", "attract"].includes(phase) && !CLIP.busy) {
      cur = 0;
      k0 = 0;
      SHOW = null;
      prepare({ k: "race", tw: "plain", seed: 0 });
      go("friends");
      show("fgate", false);
      show("fon", true);
      lobby.s = "";
    }
    if (N_.guest) {
      const g = okG(h == null ? void 0 : h.g);
      if (g) {
        if (k0 == null) {
          k0 = g.k;
          if (g.live && !g.ro.includes(N_.id)) cur = g.k;
          else if (g.live && ((_b = h.res) == null ? void 0 : _b.k) === g.k) cur = g.k;
        }
        if (g.k != cur && g.ro.includes(N_.id) && g.live) {
          if (["friends", "end", "replay", "race", "count", "wheel", "attract"].includes(phase) && !CLIP.busy) playG(g);
        }
      } else if (k0 == null && h) k0 = 0;
      const r = h == null ? void 0 : h.res;
      if (r && typeof r == "object" && r.k === cur && !N_.res && Array.isArray(r.l) && r.l.length <= 8 && phase == "race") verdict(r);
    }
    if (!["race", "count"].includes(phase)) {
      flyers(dt);
      return;
    }
    for (const e of E) if (e.net) {
      const p = (_c = o.find((p2) => p2.id == e.net)) == null ? void 0 : _c.p;
      if (!p) {
        e.idle = 1;
        e.ns && (e.ns.v = 0);
        continue;
      }
      if (p.s !== seen[e.net]) {
        seen[e.net] = p.s;
        take(e, p.s, tNow);
      }
      if (Array.isArray(p.co) && p.co[0] !== e.co) {
        if (e.co != null) clouds.push({ x: num(p.co[1], -700, 700), y: num(p.co[2], -99, 300), z: num(p.co[3], -700, 700), t: 6, o: e, c: CLR[floor(random() * 6)], c2: CLR[floor(random() * 6)] });
        e.co = p.co[0];
      }
      if (p.dr !== e.dr) {
        if (e.dr != null && abs(e.prog - me.prog) < 75 && !me.done) {
          me.dance = 2.1;
          toast("You have to dance!", 1.2);
          for (let i = 0; i < 9; i++) (i % 3 ? na : dha)(i * 0.13, 1.3);
        }
        e.dr = p.dr;
      }
    }
    flyers(dt);
    for (const p of o) hear(p);
    if (N_.guest && h) {
      const b = h.b;
      if (Array.isArray(b) && b !== last) {
        last = b;
        b.slice(0, 5).forEach((a, i) => {
          const e = E.filter((e2) => !e2.net && e2 != me)[i];
          if (e) take(e, a, tNow);
        });
      }
      const l = h.bl;
      if (mode == "ball" && Array.isArray(l) && l !== N_.lb && l.length == 8) {
        N_.lb = l;
        const v = l.map((x) => num(x, -700, 700));
        if (!BL.goal) {
          const k = hypot(v[0] - BL.x, v[2] - BL.z) > 6 ? 1 : 0.35;
          BL.x = lerp(BL.x, v[0] + v[3] * 0.06, k);
          BL.y = lerp(BL.y, v[1], k);
          BL.z = lerp(BL.z, v[2] + v[5] * 0.06, k);
          BL.vx = lerp(BL.vx, v[3], 0.6);
          BL.vy = lerp(BL.vy, v[4], 0.6);
          BL.vz = lerp(BL.vz, v[5], 0.6);
        }
        for (const t of [0, 1]) if (v[6 + t] > BL.s[t]) goal(t);
      }
      if (mode == "roof" && Array.isArray(h.ti) && h.ti !== N_.lt) {
        N_.lt = h.ti;
        for (const i of h.ti.slice(0, 61)) if (TILE[i] && !TILE[i].s) shakeTile(TILE[i]);
      }
      const w = h.ho;
      if (mode == "bomb" && Array.isArray(w) && w !== N_.lh && Array.isArray(w[2])) {
        N_.lh = w;
        for (const id of w[2]) {
          const e2 = E.find((e3) => e3.id == id);
          if (e2 && !e2.out) {
            HB.e = e2;
            hotBang();
          }
        }
        const e = E.find((e2) => e2.id == w[0]) || null;
        if (e != HB.e) {
          if (e) hotTo(e);
          else {
            HB.e = null;
            barrelM.visible = false;
          }
        }
        HB.t = num(w[1], 0, 20, 5);
        HB.T = max(HB.T, HB.t);
      }
    }
    if ((sendT -= dt) < 0) {
      sendT = 0.062;
      const u = { s: pack(me), fl: mode == "far" && FL.on ? [r2(FL.x), r2(FL.y), r2(FL.z), r2(FL.yw || 0)] : null };
      if (!N_.guest) {
        u.b = E.filter((e) => !e.net && e != me).map(pack);
        u.bl = mode == "ball" ? [BL.x, BL.y, BL.z, BL.vx, BL.vy, BL.vz, ...BL.s].map(r2) : null;
        u.ti = mode == "roof" ? TILE.filter((t) => t.s).map((t) => t.i) : null;
        u.ho = mode == "bomb" ? [((_d = HB.e) == null ? void 0 : _d.id) || "", r2(HB.t), E.filter((e) => e.out).sort((a, b) => a.out - b.out).map((e) => e.id)] : null;
      }
      Object.assign(mine, u);
      room.set(u);
    }
    judge(dt);
  };
  N_.leave = leave;
  N_.next = next;
  N_.start = start;
  N_.boot = () => {
    $("inv").onclick = addFriends;
    $("fgo").onclick = start;
    $("fjoin").onclick = joinIt;
    $("fback").onclick = () => {
      var _a2;
      leave();
      gated = null;
      if (location.hash.startsWith("#party-")) (_a2 = history.replaceState) == null ? void 0 : _a2.call(history, null, "", location.pathname + location.search);
      go("attract");
      keyHelp();
    };
    $("nick").addEventListener("input", (e) => {
      nick = clean(e.target.value) || nick;
      store.set("nick", nick);
      mine.n = nick;
      room == null ? void 0 : room.set({ n: nick });
    });
    const b = LINK.ses.get("host");
    if (!N_.hash() && !location.hash && b && typeof b.code == "string" && /^[a-z0-9]{6}$/.test(b.code) && Date.now() - b.t < 18e5) {
      N_.open();
      pend = enter(b.code, true);
    }
  };
  N_.hash = () => {
    const m = /^#party-([a-z0-9]{4,8})$/.exec(location.hash);
    if (m) {
      leave();
      gated = m[1];
      go("friends");
      gate();
      return true;
    }
    return false;
  };
  return N_;
})();
