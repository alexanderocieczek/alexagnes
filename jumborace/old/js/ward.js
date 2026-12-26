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
const WARD = (() => {
  const std = (c, o = {}) => new T.MeshStandardMaterial(__spreadValues({ color: c, roughness: 0.55 }, o)), G_ = (a) => {
    const g = new T.Group();
    for (const [geo, m, p = [0, 0, 0], r = [0, 0, 0], s = 1] of a) {
      const e = new T.Mesh(geo, m);
      e.position.set(...p);
      e.rotation.set(...r);
      typeof s == "number" ? e.scale.setScalar(s) : e.scale.set(...s);
      e.castShadow = true;
      g.add(e);
    }
    return g;
  };
  const cy = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n), sp = (r) => new T.SphereGeometry(r, 22, 16), to = (r, t) => new T.TorusGeometry(r, t, 10, 30), co = (r, h, n = 22) => new T.ConeGeometry(r, h, n), gold = () => goldM();
  const heart = () => {
    const s = new T.Shape();
    s.moveTo(0, -0.2);
    s.bezierCurveTo(-0.34, 0.06, -0.2, 0.3, 0, 0.12);
    s.bezierCurveTo(0.2, 0.3, 0.34, 0.06, 0, -0.2);
    return new T.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
  };
  const glasses = (lens, fr, shape) => {
    const g = new T.Group();
    for (const s of [-1, 1]) {
      const l = new T.Mesh(shape(), new T.MeshPhysicalMaterial({ color: lens, roughness: 0.06, clearcoat: 1, metalness: 0.2 }));
      l.position.set(s * 0.5, 2.97, 2.4);
      l.rotation.y = s * 0.62;
      l.castShadow = true;
      g.add(l);
      const a = new T.Mesh(new T.BoxGeometry(0.05, 0.07, 0.75), std(fr));
      a.position.set(s * 0.74, 3, 2.02);
      a.rotation.y = s * 0.16;
      g.add(a);
    }
    const b = new T.Mesh(new T.BoxGeometry(0.5, 0.07, 0.06), std(fr));
    b.position.set(0, 3.03, 2.6);
    g.add(b);
    return g;
  };
  const L = [
    { id: "cone", s: "hat", n: "Party hat", c: 60, m: () => G_([[co(0.17, 0.42), std("#ff4a8a"), [0, 0.62, 0]], [to(0.165, 0.025), std("#ffe08a"), [0, 0.42, 0], [PI / 2, 0, 0]], [sp(0.06), std("#ffe08a"), [0, 0.85, 0]], ...[0, 1, 2, 3, 4].map((i) => [sp(0.028), std("#4ae0c0"), [cos(i * 2.5) * (0.13 - i * 0.018), 0.5 + i * 0.055, sin(i * 2.5) * (0.13 - i * 0.018)]])]) },
    { id: "top", s: "hat", n: "Top hat", c: 140, m: () => G_([[cy(0.19, 0.17, 0.36), std("#1d1420", { roughness: 0.35 }), [0, 0.62, 0]], [cy(0.32, 0.32, 0.03), std("#1d1420", { roughness: 0.35 }), [0, 0.44, 0]], [cy(0.183, 0.178, 0.07), std("#e0205c"), [0, 0.5, 0]]]) },
    { id: "prop", s: "hat", n: "Propeller cap", c: 220, m: () => {
      const g = G_([[new T.SphereGeometry(0.235, 20, 12, 0, 6.3, 0, PI / 2), std("#ffc531"), [0, 0.4, 0]], [cy(0.02, 0.02, 0.14), std("#777"), [0, 0.68, 0]]]), p = G_([[new T.BoxGeometry(0.62, 0.02, 0.09), std("#e0205c"), [0, 0, 0], [0.25, 0, 0]]]);
      p.position.y = 0.75;
      p.name = "spin";
      g.add(p);
      return g;
    } },
    { id: "crown", s: "hat", n: "Crown", c: 600, m: () => G_([[cy(0.23, 0.2, 0.16, 20), gold(), [0, 0.5, 0]], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [co(0.06, 0.2, 8), gold(), [cos(i * 0.9) * 0.21, 0.65, sin(i * 0.9) * 0.21]]), ...[0, 1, 2, 3, 4, 5, 6].map((i) => [sp(0.032), std(["#e0205c", "#19a07a", "#3a62f0"][i % 3], { roughness: 0.15 }), [cos(i * 0.9 + 0.45) * 0.225, 0.5, sin(i * 0.9 + 0.45) * 0.225]])]) },
    { id: "shades", s: "eyes", n: "Sunglasses", c: 80, m: () => glasses("#120c14", "#1a1218", () => new T.SphereGeometry(0.3, 22, 14).scale(1, 0.78, 0.22)) },
    { id: "hearts", s: "eyes", n: "Heart glasses", c: 180, m: () => glasses("#e0205c", "#ffd23c", () => heart().scale(1.35, 1.35, 1)) },
    { id: "flower", s: "top", n: "Big flower", c: 100, m: () => G_([[sp(0.2), std("#ffb01a"), [0.34, 3.78, 1.95]], ...[...Array(9)].map((_, i) => [sp(0.24), std("#ff4a8a"), [0.34 + cos(i * 0.698) * 0.36, 3.76 + sin(i * 0.698) * 0.3, 1.95 + 0.05], [0, 0, i * 0.698], [1, 0.55, 0.35]])]) },
    { id: "horn", s: "top", n: "Unicorn horn", c: 260, m: () => {
      const g = G_([[co(0.16, 1.15, 16), std("#fff3d8", { roughness: 0.3, metalness: 0.1 }), [0, 4.12, 2.2], [0.42, 0, 0]]]);
      for (let i = 0; i < 6; i++) {
        const t = new T.Mesh(to(0.15 - 0.022 * i, 0.022), gold());
        t.position.set(0, 3.66 + i * 0.15, 2 + i * 0.068);
        t.rotation.set(PI / 2 + 0.42, 0, 0);
        g.add(t);
      }
      return g;
    } },
    { id: "antlers", s: "top", n: "Antlers", c: 300, m: () => {
      const g = new T.Group(), m = std("#8a5a34");
      for (const s of [-1, 1]) for (const [x, y, l, a] of [[0.35, 3.95, 0.9, 0.5], [0.72, 4.35, 0.7, -0.1], [0.62, 4.15, 0.5, 1.3], [0.9, 4.55, 0.4, 0.9]]) {
        const c = new T.Mesh(new T.CapsuleGeometry(0.055, l, 4, 10), m);
        c.position.set(s * x, y, 1.75);
        c.rotation.z = -s * a;
        c.castShadow = true;
        g.add(c);
      }
      return g;
    } },
    { id: "disco", s: "top", n: "Mirror ball", c: 450, m: () => {
      const b = new T.Mesh(new T.IcosahedronGeometry(0.5, 3), new T.MeshStandardMaterial({ color: "#f2f6ff", metalness: 1, roughness: 0.12, flatShading: true }));
      b.position.set(0, 4.45, 1.75);
      b.name = "spin";
      b.castShadow = true;
      const g = G_([[cy(0.03, 0.03, 0.5), gold(), [0, 3.85, 1.75]]]);
      g.add(b);
      return g;
    } },
    { id: "mango", s: "cloth", n: "Mango cloth", c: 70, k: ["#f08a10", "#c8142d", "#0f8f8a"] },
    { id: "peacock", s: "cloth", n: "Peacock cloth", c: 150, k: ["#0a5fa8", "#0fa08a", "#ffc531"] },
    { id: "noir", s: "cloth", n: "Midnight cloth", c: 240, k: ["#17122a", "#c9a04a", "#f7f0e0"] },
    { id: "candy", s: "cloth", n: "Candy cloth", c: 240, k: ["#ff7ab0", "#7ad8e8", "#fff1d6"] },
    { id: "pink", s: "coat", n: "Pink elephant", c: 350, t: "#ffb8d2", bright: 2.1 },
    { id: "blue", s: "coat", n: "Blue elephant", c: 350, t: "#a9cbff", bright: 1.9 },
    { id: "gold", s: "coat", n: "Golden elephant", c: 900, t: "#ffcf6a", gold: 1, bright: 2.3 },
    { id: "fish", s: "stick", n: "A large fish", c: 90, m: () => {
      const g = G_([[sp(0.2), std("#7ab0c8", { metalness: 0.5, roughness: 0.25 }), [0, -0.9, 0], [0, 0, 0], [0.55, 2.3, 0.95]], [co(0.2, 0.34, 4), std("#5a90b0", { metalness: 0.4, roughness: 0.3 }), [0, -1.46, 0], [0, 0, 0], [0.35, 1, 1.2]], [sp(0.035), std("#111"), [0.1, -0.62, 0.07]], [sp(0.035), std("#111"), [-0.1, -0.62, 0.07]]]);
      return g;
    } },
    { id: "spoon", s: "stick", n: "Kitchen spoon", c: 120, m: () => G_([[cy(0.028, 0.034, 1.1, 10), std("#b5804a"), [0, -0.55, 0]], [sp(0.17), std("#b5804a"), [0, -1.2, 0], [0, 0, 0], [1, 1.35, 0.4]]]) },
    { id: "brolly", s: "stick", n: "Umbrella", c: 200, m: () => G_([[cy(0.02, 0.02, 1.4, 8), std("#5a3018"), [0, -0.6, 0]], ...[...Array(8)].map((_, i) => [new T.CylinderGeometry(0.03, 0.62, 0.32, 1, 1, true, i * PI / 4, PI / 4 + 0.02), std(i % 2 ? "#fff1d6" : "#e0205c", { side: T.DoubleSide }), [0, -1.3, 0], [PI, 0, 0]])]) },
    { id: "petals", s: "trail", n: "Petal trail", c: 90 },
    { id: "bubbles", s: "trail", n: "Bubble trail", c: 160 },
    { id: "sparks", s: "trail", n: "Spark trail", c: 240 },
    { id: "holi", s: "trail", n: "Holi trail", c: 320 }
  ];
  const by = Object.fromEntries(L.map((i) => [i.id, i])), SL_ = { hat: "Rider hat", eyes: "Glasses", top: "On the head", cloth: "Cloth", coat: "Skin", stick: "Stick", trail: "Trail" };
  let own = store.get("own", []), on = store.get("on", {}), coins = store.get("coins", 0), tries = null;
  const cur = () => __spreadValues(__spreadValues({}, on), tries || {});
  const code = () => Object.values(on).filter((k) => by[k]).join("."), fromCode = (c) => {
    const o = {};
    for (const k of String(c || "").slice(0, 90).split(".")) if (by[k]) o[by[k].s] = k;
    return o;
  };
  const paint = (o, w) => {
    const c = by[w.cloth], s = by[w.coat];
    return __spreadValues(__spreadValues(__spreadValues({}, o), c ? { cloth: c.k[0], trim: c.k[1], turban: c.k[2] } : {}), s ? { skin: s.t, shine: s.gold, bright: s.bright } : {});
  };
  function dress(m, w) {
    var _a;
    for (const g of m.wear || []) (_a = g.parent) == null ? void 0 : _a.remove(g);
    m.wear = [];
    m.spin = [];
    const put = (g, b, B) => {
      const r = B[b].userData.r;
      g.position.set(-r[0], -r[1], -r[2]);
      B[b].add(g);
      m.wear.push(g);
      g.traverse((o) => {
        if (o.name == "spin") m.spin.push(o);
      });
    };
    if (by[w.hat]) {
      const g = by[w.hat].m();
      m.R.hat.add(g);
      m.wear.push(g);
      g.traverse((o) => {
        if (o.name == "spin") m.spin.push(o);
      });
    }
    for (const s of ["eyes", "top"]) if (by[w[s]]) put(by[w[s]].m(), "head", m.B);
    for (const [st, k] of [[m.stick, 1], [m.stick2, 1.15]]) {
      const it = by[w.stick];
      st.geometry = it ? EMPTY : stickG;
      if (it) {
        const g = it.m();
        g.scale.setScalar(k);
        st.add(g);
        m.wear.push(g);
      }
    }
    m.look = JSON.stringify(w);
  }
  const EMPTY = new T.BufferGeometry();
  EMPTY.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0], 3));
  function trail(e, k, dt) {
    if (!k || e.v < 9 || e.air && k != "sparks") return;
    const x = e.x - sin(e.th) * 2, z = e.z - cos(e.th) * 2, y = e.y + 1;
    if (k == "petals" && random() < 0.7) FX.emit(PETAL, x + rd(1.4), y + random() * 2, z + rd(1.4), rd(2), 1 + random() * 2, rd(2), 0.17, 0, 2.2, random() < 0.5 ? "#ff4a8a" : "#ffb01a", 1, 2.5, 1);
    if (k == "bubbles" && random() < 0.5) FX.emit(DROP, x + rd(1.2), y + random() * 2, z + rd(1.2), rd(1), 1.4 + random(), rd(1), 0.16 + random() * 0.22, 0.3, 2.2, "#bfe8f4", 0.5, -0.6, 0.8);
    if (k == "sparks") for (let i = 0; i < 2; i++) FX.emit(GLOW, x + rd(1), e.y + 0.4, z + rd(1), rd(3), 2 + random() * 4, rd(3), 0.32, -0.6, 0.6, i ? "#ffd23c" : "#ff7a2a", 1, 9);
    if (k == "holi" && random() < 0.8) FX.emit(SMOKE, x + rd(0.8), y, z + rd(0.8), rd(1.5), 1 + random(), rd(1.5), 0.8, 2.4, 1.5, CLR[floor(tNow * 3) % 6], 0.6);
  }
  function fly() {
    var _a;
    for (const g of flyM.hat || []) (_a = g.parent) == null ? void 0 : _a.remove(g);
    flyM.hat = [];
    const w = me.w || {};
    if (by[w.hat]) {
      const g = by[w.hat].m();
      flyM.hat3.add(g);
      flyM.hat.push(g);
    }
  }
  const save = () => {
    store.set("own", own);
    store.set("on", on);
    store.set("coins", coins);
  };
  function earn(n) {
    coins += round(n);
    save();
    coinUp();
  }
  const coinUp = () => {
    for (const e of document.querySelectorAll(".coins")) e.textContent = coins.toLocaleString("en-US");
  };
  function tap(id) {
    const it = by[id];
    tries = null;
    if (own.includes(id)) {
      on[it.s] = on[it.s] == id ? void 0 : id;
      save();
      said("");
    } else if (coins >= it.c) {
      coins -= it.c;
      own.push(id);
      on[it.s] = id;
      save();
      coinUp();
      said(it.n + " is yours");
      [660, 880, 1320].forEach((f, i) => tone(f, f * 1.01, 0.16, 0.2, "triangle", i * 0.07));
    } else {
      tries = { [it.s]: id };
      said(`Trying it on. ${it.c - coins} more coins to keep it`);
    }
    lineup();
    draw();
  }
  const said = (s) => $("wsay").textContent = s;
  function draw() {
    coinUp();
    const w = cur();
    $("ward").innerHTML = Object.entries(SL_).map(([s, n]) => `<div class="wr"><h3>${n}</h3><div>${L.filter((i) => i.s == s).map((i) => `<button class="it${own.includes(i.id) ? " own" : ""}" data-i="${i.id}" aria-pressed="${w[s] == i.id}">${i.n}${own.includes(i.id) ? "" : `<b>${i.c}</b>`}</button>`).join("")}</div></div>`).join("");
  }
  return { L, by, cur, code, fromCode, paint, dress, trail, fly, earn, tap, draw, coinUp, get coins() {
    return coins;
  }, set coins(v) {
    coins = v;
  }, own, save, calm() {
    tries = null;
  }, said };
})();
const DAY = floor((Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4) / 864e5);
const TASKS = [["bits", 250, (n) => `Break ${n} things in one round`], ["bill", 1e6, (n) => `Run up a bill of ${money(n)}`], ["dist", 140, (n) => `Throw your rider ${n} m`], ["goals", 2, (n) => `Score ${n} goals in one match`], ["pass", 3, (n) => `Pass the firework ${n} times`], ["tan", 1, () => "Make your elephant hit back"], ["trick", 2, (n) => `Do ${n} air spins in one round`], ["perf", 4, (n) => `Land ${n} perfect whacks in a row`], ["win", 1, () => "Come first in any round"], ["com", 5, (n) => `Reach damage ×${n}`], ["mela", 1, () => "Finish a full mela"]];
const today = (() => {
  const r = rng(DAY), s = store.get("tasks", {});
  if (s.d == DAY) return s;
  const l = [...TASKS.keys()], o = [];
  while (o.length < 3) o.push(l.splice(floor(r() * l.length), 1)[0]);
  return { d: DAY, l: o, k: [0, 0, 0] };
})();
function taskCheck(v) {
  const out = [];
  today.l.forEach((i, j) => {
    const [k, n, f] = TASKS[i];
    if (!today.k[j] && (v[k] || 0) >= n) {
      today.k[j] = 1;
      out.push(f(n));
    }
  });
  if (out.length) {
    store.set("tasks", today);
    WARD.earn(80 * out.length);
  }
  return out;
}
const taskList = () => today.l.map((i, j) => `<li class="${today.k[j] ? "ok" : ""}">${TASKS[i][2](TASKS[i][1])}</li>`).join("");
