var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop2 in b || (b = {}))
    if (__hasOwnProp.call(b, prop2))
      __defNormalProp(a, prop2, b[prop2]);
  if (__getOwnPropSymbols)
    for (var prop2 of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop2))
        __defNormalProp(a, prop2, b[prop2]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const STABLE = [
  { n: "Moti", t: "Patient. Forgives you.", skin: "#fff3e6", cloth: "#0d7a78", trim: "#d9203c", turban: "#ffb01a", top: 24.6, temper: 0.72, turn: 1.1, s: [58, 95, 88] },
  { n: "Rani", t: "Good at everything.", skin: "#ffffff", cloth: "#b00f42", trim: "#0d5f7c", turban: "#ff7a14", top: 25.2, temper: 1, turn: 1, s: [74, 68, 70] },
  { n: "Toofan", t: "Fast. Holds grudges.", skin: "#b5afb2", cloth: "#3a1a78", trim: "#e0780f", turban: "#e0205c", top: 26, temper: 1.35, turn: 0.9, s: [96, 38, 50] },
  { n: "Golu", t: "Small, round, unbothered.", skin: "#ffd9c4", cloth: "#e0760e", trim: "#0f8f8a", turban: "#e0205c", top: 24.9, temper: 0.85, turn: 1.25, s: [66, 84, 99], sz: 0.74, c: 400 },
  { n: "Bijli", t: "Very fast. Very cross.", skin: "#8d8a96", cloth: "#0b2f6e", trim: "#ffc531", turban: "#ffc531", top: 26.6, temper: 1.6, turn: 1, s: [100, 22, 72], c: 900 }
];
const RIVALS = [["Laddu", "#e8dcd2", "#e0760e", "#8a1040", "#e8e0d0"], ["Badal", "#cfd2d8", "#1b4aa5", "#e6dcc6", "#ffd02a"], ["Chanda", "#fff0e2", "#e9d6b0", "#b3123a", "#18a89a"], ["Jalebi", "#d9cbc0", "#c21f2c", "#e89a10", "#8a35b8"], ["Gulab", "#dcd6d2", "#d64a8c", "#2f6e3a", "#f7f0e0"]];
const SKILL = [0.985, 1.06, 1.11], LEVEL = ["Easy", "Normal", "Hard"];
let pickI = clamp(store.get("pick", 1), 0, 4), diffI = store.get("diff", 0), laps = store.get("laps", 1), seed = floor((Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4) / 864e5), ghost = null, isTouch = isPhone;
const BD = 1.55, NS = 24, CLR = ["#ff1f7a", "#ffc414", "#12b886", "#3a62f0", "#ff6a14", "#b026d0"];
let phase = "load", E = [], me, raceT = 0, countT = 0, lastN = 4, tNow = 0, camYaw = 0, camY = null, shake = 0, fov = 60, orbit = 0, wrongT = 0, order = [], lastC = 0, slow = 1, cine = 0, resumeP = "race", stormOn = 0, stormV = 0, learned = store.get("learn", 0), stats, layout = null, clouds = [], ghostE = null, flash = 0, menuFrom = "attract", clothCol, petalT = 0;
const keys = {}, touch = { l: 0, r: 0, d: 0 }, tap = { j: 0, t: 0 };
const HINT = () => isTouch ? "Whack again when the white ring reaches green" : "Whack again when the white bar reaches green";
const SW = [0.04, 0.42], RODT = 1.75, RODN = (e) => [7, 8, 10, 12][min(3, (e.rods || 1) - 1)], buzz = (p) => {
  var _a;
  try {
    isTouch && !calm && ((_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, p));
  } catch (e) {
  }
};
function course(sd) {
  var _a;
  if ((layout == null ? void 0 : layout.sd) == sd) return resetCourse();
  layout == null ? void 0 : layout.all.forEach((o) => scene.remove(o.m));
  dropTag("d");
  const r = rng(sd), L = { sd, food: [], items: [], mud: [], cows: [], all: [] }, used = RAMPS.map((a) => [a.i - 6, a.i + 34]);
  const free = (i, w) => !used.some(([a, b]) => {
    const d = at(i - a);
    return d < at(b - a) + w || at(a - i) < w;
  }), take = (i, w) => used.push([i - w, i + w]);
  const place = (m, i, l, dy = 0, ry = 0) => {
    const p = P3(i, l, dy);
    m.position.set(...p);
    m.rotation.y = yaw(i) + ry;
    scene.add(m);
    return m;
  };
  for (const u of [0.105, 0.245, 0.4, 0.59, 0.69, 0.87]) {
    let i = round((u + r.r(-0.012, 0.012)) * N);
    while (!free(i, 3)) i++;
    take(i, 4);
    for (const l of [-6.3, -2.1, 2.1, 6.3]) {
      const o = { k: "item", i, l, off: 0, m: place(prop("item"), i, l, 0.25) };
      o.y = o.m.position.y;
      L.items.push(o);
      L.all.push(o);
    }
  }
  L.caravan = round(r.r(0.485, 0.52) * N);
  take(L.caravan, 9);
  for (const [a, b] of [[0.16, 0.24], [0.33, 0.39], [0.86, 0.91]]) {
    let i = round(r.r(a, b) * N);
    for (let g = 0; g < 40 && !free(i, 7); g++) i++;
    take(i, 6);
    const l = r.r(-5, 5), ry = r() * 6.28, p = P3(i, l), o = { i, l, cd: 0 };
    o.b = HERD.lay(o, p, yaw(i) + ry);
    o.m = o.b.c.g;
    scene.add(o.m);
    L.cows.push(o);
    L.all.push(o);
  }
  for (let k = 0; k < 13; k++) {
    let i = round((k + 0.35 + r() * 0.5) / 13 * N);
    for (let g = 0; g < 30 && !free(i, 2); g++) i += 2;
    const l = r.r(-7, 7), o = { i, l, off: 0, m: place(prop("banana"), i, l, 0.9) };
    o.y = o.m.position.y;
    L.food.push(o);
    L.all.push(o);
  }
  for (let k = 0; k < 6; k++) {
    let i, g = 0;
    do
      i = floor(r() * N);
    while (++g < 60 && (!free(i, 7) || NR[i] > 0.05 || Y[i] < WY + 0.9));
    take(i, 5);
    const l = r.r(-6, 6), R_ = r.r(2.8, 3.7), P = [], I_ = [], c = P3(i, l, 0.17);
    P.push(...c);
    for (let j = 0; j < 26; j++) {
      const a = j / 26 * 2 * PI, q_ = R_ * (1 + 0.16 * sin(a * 3 + i) + 0.09 * sin(a * 5 + k)), s = cos(a) * q_, p = P3(i, l + sin(a) * q_, 0.15 + SL[i] * s);
      P.push(p[0] + DX[i] * s, p[1], p[2] + DZ[i] * s);
      I_.push(0, 1 + (j + 1) % 26, 1 + j);
    }
    for (let j = 0; j < 26; j++) {
      const o2 = 3 + j * 3, k2 = 0.72;
      P.push(c[0] + (P[o2] - c[0]) * k2, c[1] + (P[o2 + 1] - c[1]) * k2, c[2] + (P[o2 + 2] - c[2]) * k2);
    }
    I_.length = 0;
    for (let j = 0; j < 26; j++) {
      const a = 1 + j, b = 1 + (j + 1) % 26;
      I_.push(0, b + 26, a + 26, a + 26, b + 26, a, b + 26, b, a);
    }
    const gm = new T.BufferGeometry();
    gm.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    {
      const C = [];
      for (let j = 0; j < 53; j++) {
        const e_ = j > 0 && j < 27;
        C.push(...e_ ? [0.62, 0.5, 0.42, 0] : [1, 1, 1, j ? 0.93 : 1]);
      }
      gm.setAttribute("color", new T.Float32BufferAttribute(C, 4));
      gm.setAttribute("uv", new T.Float32BufferAttribute(Array.from({ length: 53 }, (_, j) => [P[j * 3] * 0.16, P[j * 3 + 2] * 0.16]).flat(), 2));
    }
    gm.setIndex(I_);
    gm.computeVertexNormals();
    if (gm.attributes.normal.getY(0) < 0) {
      for (let j = 0; j < I_.length; j += 3) [I_[j], I_[j + 1]] = [I_[j + 1], I_[j]];
      gm.setIndex(I_);
      gm.computeVertexNormals();
    }
    const m = new T.Mesh(gm, (_a = course.mm) != null ? _a : course.mm = new T.MeshStandardMaterial({ color: "#6b4527", roughness: 0.3, envMapIntensity: 0.75, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, normalMap: TX_.water_n, normalScale: new T.Vector2(0.22, 0.22) }));
    m.receiveShadow = true;
    scene.add(m);
    const o = { i, l, r: R_, m };
    L.mud.push(o);
    L.all.push(o);
  }
  for (let k = 0; k < 34; k++) {
    let i = round((k + r()) / 34 * N);
    if (!free(i, 2) || Y[i] < WY + 0.7) continue;
    const kind = CT[i] > 0.4 ? r.pick(["cart", "pots", "gulal", "cart", "crates"]) : r.pick(["hay", "pots", "hay", "gulal", "cart", "crates"]), l = (r() < 0.5 ? -1 : 1) * (r() < 0.75 ? r.r(6.6, 8.8) : r.r(1, 5)), p = P3(i, l);
    p[1] = gy(p[0], p[2]);
    setOut(kind, p, yaw(i) + r.r(-0.5, 0.5) + (r() < 0.5 ? 0 : PI), r, "d");
  }
  for (const [p, l] of [[P3(46, -20, BZ.h + 0.9), 0], [P3(66, -20, BZ.h + 0.9), 0], [[51, S1.hi + 1, -53], 0], [[46, S1.lo + 1, -110], 0]]) {
    const o = { i: near(p[0], p[2]).i, l: 0, off: 0, m: prop("banana") };
    o.m.position.set(...p);
    scene.add(o.m);
    o.y = p[1];
    L.food.push(o);
    L.all.push(o);
  }
  for (const p of [[52, S1.hi + 0.3, -50], P3(57, -21.5, BZ.h + 0.3), [CS.x, 0, CS.z]]) {
    if (!p[1]) p[1] = terrain(p[0], p[2]) + 0.3;
    const o = { k: "item", i: near(p[0], p[2]).i, l: 0, off: 0, m: prop("item") };
    o.m.position.set(...p);
    scene.add(o.m);
    o.y = p[1];
    L.items.push(o);
    L.all.push(o);
  }
  L.storm = r() < 0.6;
  L.monkey = r() < 0.75;
  layout = L;
  HERD.reset();
}
function resetCourse() {
  restorePieces();
  HERD.reset();
  resetPeople();
  for (const o of [...layout.items, ...layout.food]) {
    o.off = 0;
    o.m.visible = true;
  }
}
const caravan = [];
const POOL = {};
function lineup() {
  E.forEach((e) => scene.remove(e.m.g));
  const a = STABLE[pickI], L = RIVALS.map(([n, skin, cloth, trim, turban], k) => ({ n, skin, cloth, trim, turban, top: 25.2, temper: 1, turn: 1, k }));
  const w = WARD.cur();
  const fr = NET.on ? NET.riders() : [], pr = PADS.on ? PADS.riders() : [], PS = [STABLE[1].skin, "#e8dcd2", "#fff0e2", "#cfd2d8"], U = pr.length ? [...L.slice(0, 6 - pr.length), ...pr.map((p) => __spreadProps(__spreadValues({}, STABLE[1]), { skin: PS[p.i], cloth: PCOL[p.i][0], trim: PCOL[p.i][1], turban: PCOL[p.i][0], n: p.n, k: 0, pad: p.pad, pid: p.id, pi: p.i, photo: p.photo, fm: p.fm, w: {} })).reverse()] : [...L.slice(0, 5 - fr.length), ...fr.map((f) => __spreadProps(__spreadValues({}, WARD.paint(STABLE[f.e], f.w)), { n: f.n, k: 0, net: f.id, w: f.w, label: 1 })), __spreadProps(__spreadValues({}, WARD.paint(a, w)), { you: 1, w })];
  E = U.map((o, j) => {
    const key = o.pad ? "pad" + o.pi : o.you || o.net ? (o.net || "me") + o.n + o.cloth + o.trim + o.skin + (o.shine || "") : o.n;
    let m = POOL[key];
    if (!m) {
      if (o.you || o.net) {
        for (const k in POOL) if (k.startsWith(o.net || "me") && k != key) {
          POOL[k].g.traverse((x) => {
            const c = x.material;
            if (c && c.map && c.bumpMap && c.alphaTest) {
              c.map.dispose();
              c.bumpMap.dispose();
              c.dispose();
            }
          });
          delete POOL[k];
        }
      }
      m = POOL[key] = elephant(o, !!o.you || !!o.pad);
      if (o.shine) {
        m.mat.metalness = 0.85;
        m.mat.roughness = 0.42;
      }
    }
    if (o.w && m.look != JSON.stringify(o.w)) WARD.dress(m, o.w);
    scene.add(m.g);
    m.R.g.visible = true;
    m.B.head.scale.setScalar(tw.head);
    const i = at(-6 - j * 5), l = j % 2 ? -3.7 : 3.7, p = P3(i, l), th = yaw(i);
    return { o, m, id: o.pad ? o.pid : o.you ? "me" : o.net || o.n, net: o.net || 0, pad: o.pad || 0, pi: o.pi || 0, pid: o.pad ? o.pid : o.you ? NET.id || "me" : o.net || "", w: o.w, name: o.n, x: p[0], z: p[2], y: p[1], vy: 0, air: 0, th, ph: th, v: 0, st: 0, boost: 0, temper: o.you || o.pad ? 0 : rnd_() * 30, tan: 0, lap: -1, i, l, prog: (i - N) * DS, c: 0, j: i - N, rt: null, rl: {}, stk: 0, back: 0, swim: 0, surf: "road", gait: rnd_() * 6, whT: 9, wcd: 0, combo: 0, done: 0, lane: l, laneT: 0, nw: 2 + rnd_() * 2, sk: o.you || o.net || o.pad ? 1 : [1, 0.985, 0.965, 0.95, 0.935][o.k], item: null, itT: 0, slip: 0, blind: 0, fire: 0, dance: 0, spray: 0, trick: 0, up: 0, wetV: 0, hoV: 0, puffT: 0, puT: 0, bill: 0, com: 0, comT: 0, rod: 0, rn: 0, rods: 0, slT: 0, gr: 0, tum: 0, jo: 0, out: 0, idle: 0, team: 0 };
  });
  me = E[5];
  FACE3.dress();
  camYaw = me.th;
  camY = null;
  order = [...E];
  raceT = 0;
  wrongT = 0;
  slow = 1;
  cine = 0;
  clouds = [];
  stats = { tan: 0, smash: 0, perf: 0, trick: 0, path: [], cuts: {} };
  for (const e of E) {
    e.m.mat.userData.ho.value = 0;
    e.m.mat.userData.hot.value = 0;
    e.m.stick.visible = true;
    e.m.stick2.visible = false;
  }
  monk.on = 0;
  monk.done = 0;
  monk.m && (monk.m.visible = false);
  if (ghostE) ghostE.g.visible = false;
  G.storm.value = 0;
  stormV = 0;
}
const rnd_ = random, monk = { on: 0, done: 0, sh: 0, last: 0 };
function mkGhost() {
  if (ghostE) return;
  const o = STABLE[ghost.e] || STABLE[1];
  ghostE = elephant(__spreadValues({}, o), true);
  const m = new T.MeshStandardMaterial({ color: "#bfeaff", emissive: "#4aa8d8", emissiveIntensity: 0.5, transparent: true, opacity: 0.3, roughness: 0.4, depthWrite: true });
  ghostE.g.traverse((x) => {
    if (x.isMesh) {
      x.material = m;
      x.castShadow = false;
    }
  });
  scene.add(ghostE.g);
  ghostE.gait = 0;
}
function whack(e) {
  var _a, _b;
  if (freeze) return;
  if (e.rod > 0) return rodeo(e);
  if ((_b = (_a = GM[mode]).whack) == null ? void 0 : _b.call(_a, e)) return;
  if (tw.hop && !e.air && !e.swim && e.tan <= 0 && !(e.wcd > 0) && (e == me || random() < 0.5)) {
    e.vy = tw.hop * (e.boost > 0 ? 1.15 : 1);
    e.y += 0.25;
    e.air = 1;
    e.airT = 0;
    e.trick = 0;
  }
  if (mode == "ball" && e.tan <= 0 && !(e.wcd > 0)) {
    const dx = BL.x - e.x, dz = BL.z - e.z, d = hypot(dx, dz);
    if (d < BR + (e == me ? 6 : 4.6) * max(1, tw.sc) && BL.y < e.y + 7 && (dx * sin(e.th) + dz * cos(e.th)) / d > (e == me ? 0.3 : 0.55)) {
      let th = e.th, k2 = 13;
      if (e == me) {
        const g = atan2(PO.x + (e.team ? -1 : 1) * (PO.hl + 2) - BL.x, PO.z - BL.z), df = wrap(g - th);
        if (abs(df) < 1.7) th += df * 0.85;
        k2 = 21;
      }
      BL.vx += sin(th) * k2;
      BL.vz += cos(th) * k2;
      BL.vy += 5.5;
      BL.last = e;
      e.touch = (e.touch || 0) + 1;
      if (e == me) toast("Trunk shot!", 0.6);
    }
  }
  if (e.air && !e.trick && e.airT > 0.05) {
    e.trick = 1e-3;
    if (e == me) {
      tone(500, 1200, 0.25, 0.15, "triangle");
    }
    return;
  }
  if (e.wcd > 0 || e.tan > 0 || e.done && e == me || e == me && monk.on) return;
  const mine = e == me, sweet = e.boost > (mine ? SW[0] : 0.06) * BD && e.boost < (mine ? SW[1] : 0.35) * BD, early = e.boost >= (mine ? SW[1] : 0.35) * BD;
  e.wcd = 0.28;
  e.whT = 0;
  let k = "ok", add = mine ? 9 : 17;
  if (sweet) {
    e.combo++;
    k = "good";
    add = mine ? 2 : 10;
    if (mine) {
      stats.perf = max(stats.perf, e.combo);
      if (++learned >= 4) {
        show("hint", false);
        store.set("learn", learned);
      }
    }
  } else if (early) {
    e.combo = 0;
    k = "bad";
    add = mine ? 17 : 30;
  } else e.combo = 0;
  if (e.fire > 0) add = 0;
  e.temper += add * e.o.temper * (mine ? [0.75, 0.95, 1.1][diffI] * max(0.45, 1 - 0.17 * (stats.tan || 0)) * (GM[mode].arena ? 0.7 : 1) : 0.7) * (pk(e, "skin") ? 0.5 : 1);
  stickHit(e);
  if (k == "good" && pk(e, "crack")) {
    const x = e.x - sin(e.th) * 4.5 * tw.sc, z = e.z - cos(e.th) * 4.5 * tw.sc, b = piece("bomb", [x, e.y + 1.2, z], 0, { tag: "x" });
    b.by = e;
    b.paid = 1;
    wake(b, 0, 3, 0, 5);
    b.fuse = 0.75;
  }
  if (pk(e, "peel") && !(e.pl > tNow)) {
    e.pl = tNow + 1;
    peelDrop(e);
  }
  e.boost = early ? max(e.boost, BD * 0.8) : BD;
  e.kick = 1 + min(e.combo, 6) * (mine ? 0.05 : 0.035);
  if (mine) {
    hiss(0.07, 0.5, 2600);
    tone(900, 140, 0.09, 0.35, "square", 0, 900);
    if (k == "bad") trumpet(0.12, 1.25, 0.35);
    pop(k);
    shake = max(shake, 0.22);
    buzz(k == "good" ? [12, 30, 12] : k == "bad" ? 45 : 12);
    if (e.combo > 1) {
      toast(e.combo == 4 ? "On fire!" : "Perfect ×" + e.combo, 0.7);
      tone(520 + min(e.combo, 8) * 90, 780 + min(e.combo, 8) * 130, 0.12, 0.16, "triangle");
    } else if (e.temper > 70 && !stats.ang) {
      stats.ang = 1;
      toast("Angry means fast. Careful!", 1.2);
    }
  }
  for (let j = 0; j < 5; j++) FX.emit(SMOKE, e.x - sin(e.th) * 1.3 + cos(e.th) * -0.5, e.y + 3.4, e.z - cos(e.th) * 1.3 + sin(e.th) * 0.5, rd(3), 2 + random() * 2, rd(3), 0.3, 1.5, 0.5, "#d8c4a8", 0.5);
  if (e.temper >= 100) blow(e);
}
function blow(e) {
  e.temper = 100;
  e.combo = 0;
  e.hitR = 0;
  if (e != me) {
    e.tan = 2.9;
    e.boost = 0;
    if (near2(e, me) < 1600) trumpet(0.14, 1, 0.8);
    return;
  }
  e.rod = RODT;
  e.rn = 0;
  e.rods = (e.rods || 0) + 1;
  stats.rods = (stats.rods || 0) + 1;
  toast(isTouch ? "Hold on! Tap!" : "Hold on! Space, fast!", RODT);
  trumpet(0.32, 0.9, 1.1);
  shake = 0.7;
  buzz([70, 40, 70]);
  emote(e, "ouch", RODT);
}
function rodeo(e) {
  if (++e.rn < RODN(e)) {
    tone(420 + e.rn * 110, 520 + e.rn * 120, 0.07, 0.3, "square", 0, 1400);
    shake = max(shake, 0.4);
    buzz(18);
    return;
  }
  e.rod = 0;
  e.temper = 20;
  e.boost = 2.8;
  e.kick = 1.32;
  e.wcd = 0.4;
  stats.rod = (stats.rod || 0) + 1;
  toast("Rodeo!", 1.1);
  cheer(1.4, 0.2);
  trumpet(0.26, 1.3, 0.7);
  emote(e, "fist", 1.2);
  RP.mark(3.2, "Rodeo");
  buzz([20, 30, 20, 30, 60]);
  for (let k = 0; k < 26; k++) {
    const a = k / 26 * 6.28;
    FX.emit(GLOW, e.x + cos(a) * 1.6, e.y + 1.2, e.z + sin(a) * 1.6, cos(a) * 9, 3 + random() * 4, sin(a) * 9, 0.5, -0.6, 0.7, k % 2 ? "#ffd23c" : "#ff7a3c", 1, 5);
  }
}
function thrownOff(e) {
  e.rod = 0;
  e.tan = 2.9;
  e.boost = 0;
  stats.tan++;
  setTimeoutG(0.78, () => {
    if (!e.out && !e.swim) RP.mark(4.2, "It hits back");
  });
  toast(e.name + " has had enough", 1.3);
  trumpet(0.32, 0.9, 1.1);
  shake = 0.7;
  cine = 1;
}
const ITEMS = { water: "Trunk full of water", colour: "Holi colours", chilli: "Red chilli", drum: "Dancing drum" };
function giveItem(e) {
  const p = order.indexOf(e);
  e.item = e == me ? ["water", "colour", "chilli", "drum"][p > 3 && random() < 0.5 ? 2 : floor(random() * (p > 1 ? 4 : 3))] : ["water", "colour", "chilli", "drum"][floor(random() * 4)];
  e.itT = 1.2 + random() * 3;
  if (e == me) {
    icon();
    tone(660, 1320, 0.18, 0.2, "triangle");
    toast(ITEMS[e.item], 0.9);
  }
}
function useItem(e) {
  var _a;
  if (!e.item || e.tan > 0 || e.done) return;
  const k = e.item, mine = e == me;
  (_a = NET.used) == null ? void 0 : _a.call(NET, k, e);
  const near_ = hypot(e.x - me.x, e.z - me.z) < 45;
  e.item = null;
  if (mine) icon();
  if (k == "water") {
    e.spray = 1.1;
    if (near_) hiss(1, mine ? 0.3 : 0.12, 1400, "bandpass", 0, 900);
  }
  if (k == "colour") {
    const p = [e.x - sin(e.ph) * 5, e.y, e.z - cos(e.ph) * 5];
    clouds.push({ x: p[0], y: p[1], z: p[2], t: 6, o: e, c: CLR[floor(random() * CLR.length)], c2: CLR[floor(random() * CLR.length)] });
    if (near_) hiss(0.5, 0.25, 500, "lowpass");
  }
  if (k == "chilli") {
    e.fire = 2.8;
    e.boost = max(e.boost, 2.8);
    e.kick = 1.5;
    if (near_) {
      trumpet(mine ? 0.3 : 0.12, 1.35, 0.9);
      hiss(1.6, mine ? 0.25 : 0.1, 300, "lowpass");
    }
    if (mine) shake = 0.6;
  }
  if (k == "drum") {
    for (const o of E) if (o != e && abs(o.prog - e.prog) < 75 && !o.done) {
      o.dance = 2.1;
      if (o == me) toast("You have to dance!", 1.2);
    }
    if (near_ || abs(me.prog - e.prog) < 80) for (let i = 0; i < 9; i++) (i % 3 ? na : dha)(i * 0.13, 1.3);
  }
}
function hurt(o, k, by) {
  if (o.pad && o != me) return as(o, () => hurt(o, k, by));
  if (k == "slip") {
    if (o.slip > 0) return;
    o.slip = 1.3;
    o.v *= 0.55;
    o.boost = 0;
    o.hoV *= 0.3;
    if (o == me) {
      toast("Soaked!", 0.9);
      trumpet(0.14, 1.2, 0.4);
    } else if (by == me) toast("Splash!", 0.8);
  }
  if (k == "blind") {
    if (o.blind > 1.5) return;
    o.blind = 3;
    o.v *= 0.8;
    o.m.mat.userData.hol.value.set(by.c);
    o.hoV = 1;
    if (o == me && !PADS.on) {
      clothCol = by.c;
      $("splash").style.setProperty("--c", by.c);
      $("splash").style.setProperty("--c2", by.c2);
      show("splash", true);
      toast("Happy Holi!", 1);
      clearTimeout(hurt.t);
      hurt.t = setTimeout(() => show("splash", false), 3200);
    } else if (by.o == me) toast("Coloured " + o.name, 0.8);
  }
}
function shatter(o, e) {
  const p = o.m.position, c = o.m.userData.col;
  for (let k = 0; k < (isPhone ? 9 : 17); k++) bits.add(p.x + rd(0.8), p.y + 0.4 + random() * 1.6, p.z + rd(0.8), sin(e.ph) * e.v * 0.55 + rd(7), 4 + random() * 7, cos(e.ph) * e.v * 0.55 + rd(7), o.k == "hay" ? [0.05, 0.05, 0.45] : [0.12 + random() * 0.16, 0.05 + random() * 0.08, 0.12 + random() * 0.14], c[floor(random() * c.length)], p.y);
  if (o.k == "gulal") for (let k = 0; k < 26; k++) FX.emit(SMOKE, p.x + rd(1.4), p.y + 1 + random(), p.z + rd(1.4), sin(e.ph) * 8 + rd(6), 2 + random() * 4, cos(e.ph) * 8 + rd(6), 1.2, 2.4, 1.5, CLR[k % 6], 0.8);
  else for (let k = 0; k < 7; k++) FX.emit(SMOKE, p.x + rd(1), p.y + 0.8, p.z + rd(1), sin(e.ph) * 6 + rd(4), 1.5 + random() * 2, cos(e.ph) * 6 + rd(4), 0.9, 2, 0.8, DUST, 0.55);
  if (o.k == "gulal") {
    e.m.mat.userData.hol.value.set(CLR[floor(random() * 6)]);
    e.hoV = max(e.hoV, 0.75);
  }
}
const RPR = { fort: [0.12, 0.3, 0.45], roof: [0.2, 0.25, 0.25], sarai: [0.2, 0.35, 0.5] };
function brain(e, dt) {
  if (!e.rt) for (const w of ROUTES) {
    const d = at(e.i - w.a);
    if (d < 4 && e.rl[w.n] != e.c) {
      e.rl[w.n] = e.c;
      if (e != me && !e.done && random() < RPR[w.n][diffI]) e.rt = { p: w.pts, k: 0, t: 0 };
    }
  }
  if (e.rt) {
    const R_ = e.rt, p2 = R_.p[R_.k], dx = p2[0] - e.x, dz = p2[2] - e.z, d = hypot(dx, dz);
    R_.t += dt;
    if (d < 6.5 || R_.k && R_.k < R_.p.length - 1 && (() => {
      const a = R_.p[R_.k - 1];
      return (p2[0] - a[0]) * dx + (p2[2] - a[2]) * dz < 0;
    })()) {
      if (++R_.k >= R_.p.length) e.rt = null;
    }
    if (e.rt) {
      if (R_.t > 22) e.rt = null;
      const df2 = wrap(atan2(dx, dz) - e.th);
      e.nw -= dt;
      if (e.nw <= 0 && e.v > 9 && abs(df2) < 0.2 && e.temper < 70 && !e.air) {
        whack(e);
        e.nw = 1.8 + random() * 2;
      }
      let sharp2 = 0;
      const nx_ = R_.p[R_.k + 1];
      if (nx_ && d < 11 + e.v * 0.75) {
        const a = atan2(nx_[0] - p2[0], nx_[2] - p2[2]);
        sharp2 = abs(wrap(a - e.th));
      }
      return { steer: clamp(-df2 * 2.8, -1, 1), brake: sharp2 > 0.75 && e.v > 18 || abs(df2) > 0.75 && e.v > 14 ? 1 : 0 };
    }
  }
  e.laneT -= dt;
  const lk = 10 + e.v * 0.55, ti = at(e.i + round(lk / DS)), wl = 7 - 1.2 * NR[ti];
  if (e.laneT <= 0) {
    e.laneT = 1.5 + random() * 3;
    e.lane = clamp(e.lane + (random() - 0.5) * 7, -wl, wl);
  }
  for (const m of layout.mud) {
    const d = at(m.i - e.i) * DS;
    if (d < 34 && abs(m.l - e.lane) < m.r + 1.3) e.lane = m.l + (m.l > 0 ? -1 : 1) * (m.r + 2.5);
  }
  for (const m of layout.cows) {
    const d = at(m.i - e.i) * DS;
    if (d < 42 && abs(m.l - e.lane) < 4) e.lane = m.l + (m.l > 0 ? -1 : 1) * 4.6;
  }
  if (!e.item) for (const f of layout.items) {
    const d = at(f.i - e.i) * DS;
    if (d < 38 && d > 8 && f.off <= 0 && abs(f.l - e.l) < 3.6) e.lane = f.l;
  }
  if (e.temper > 45) for (const f of layout.food) {
    const d = at(f.i - e.i) * DS;
    if (d < 34 && d > 4 && f.off <= 0 && abs(f.l - e.l) < 6) e.lane = f.l;
  }
  for (const o of E) if (o != e && abs(o.y - e.y) < 3) {
    const d = at(o.i - e.i) * DS;
    if (d > 0 && d < 10 && abs(o.l - e.l) < 2.8 && o.v < e.v + 1) e.lane = clamp(e.lane + (e.l >= o.l ? 1 : -1) * dt * 14, -wl, wl);
  }
  const p = P3(ti, e.lane), df = wrap(atan2(p[0] - e.x, p[2] - e.z) - e.th);
  let bend = 0;
  for (let k = 4; k < 34; k += 5) bend = max(bend, abs(CV[at(e.i + k)]));
  e.nw -= dt;
  if (e.nw <= 0 && phase != "count" && e.v > 10) {
    if (bend < 0.02 && e.temper < 82 - (e.o.you ? 0 : diffI * 4) && e.boost < 0.3 * BD) {
      whack(e);
      e.nw = [2.1, 1.35, 1][diffI] + random() * [2.6, 2, 1.3][diffI];
    } else e.nw = 0.3;
  }
  if (e.air && !e.trick && e.airT > 0.15 && random() < 0.03) e.trick = 1e-3;
  if (e.item && (e.itT -= dt) < 0 && phase == "race") {
    let go2 = 1;
    if (e.item == "water") go2 = E.some((o) => o != e && o.prog - e.prog > 3 && o.prog - e.prog < 20 && abs(o.l - e.l) < 5);
    if (e.item == "colour") go2 = E.some((o) => o != e && e.prog - o.prog > 4 && e.prog - o.prog < 35);
    if (e.item == "chilli") go2 = bend < 0.02;
    if (go2) useItem(e);
    else e.itT = 0.4;
  }
  return { steer: clamp(-df * 2.6, -1, 1), brake: 0 };
}
function arenaHelp(e, d) {
  const n = e.nw, r = e.role, y = e.easy;
  e.nw = 9;
  e.role = 0;
  const o = mode == "ball" ? BL.goal > 0 ? null : ballBrain(e, d) : mode == "bomb" ? HB.e ? hotBrain(e, d) : null : roofBrain(e, d);
  e.nw = n;
  e.role = r;
  e.easy = y;
  return o;
}
function roofAir(e, d) {
  if (e.sp || e.out || e.flop) return;
  if (e.kT > 2.6) {
    if (!(e.kv >= 0)) e.kv = max(6, e.v);
    e.v = min(e.v, e.kv);
    if (e.v > 9) return;
  } else e.kv = -1;
  if (e.y < WY + RF.h - 0.8) return;
  const g = 24 * tw.g, h = max(0, e.y - WY - RF.h), t = min(1.6, (e.vy + sqrt(max(0, e.vy * e.vy + 2 * g * h))) / g) + 0.12;
  if (alive(e.x + sin(e.ph) * e.v * t, e.z + cos(e.ph) * e.v * t) && hypot(e.x + sin(e.ph) * e.v * t - RF.x, e.z + cos(e.ph) * e.v * t - RF.z) < 24) return;
  let b = null, bs = 1e9;
  for (const q2 of TILE) {
    if (q2.s) continue;
    const s = hypot(RF.x + q2.x - e.x, RF.z + q2.z - e.z) + q2.k * 2.2;
    if (s < bs) {
      bs = s;
      b = q2;
    }
  }
  if (!b) return;
  const dx = RF.x + b.x - e.x, dz = RF.z + b.z - e.z, l = hypot(dx, dz) || 1, p = min(l, min(e.kT > 2.6 ? 9 : 22, l / max(0.25, t)) * d);
  e.v *= 1 - min(1, 5 * d);
  e.x += dx / l * p;
  e.z += dz / l * p;
}
function helpSteer(e, i, d) {
  if (mode == "roof" && e.air) roofAir(e, d);
  if (mode == "roof" && !e.air && !e.out && !(e.kT > 3.2)) {
    const l = 2.9 * tw.sc + max(0, e.v) * 0.34;
    if (alive(e.x, e.z) && !alive(e.x + sin(e.ph) * l, e.z + cos(e.ph) * l)) {
      e.v *= 1 - min(1, 9 * d);
      if (e.v < 4) e.v = min(e.v, 1.1);
      const a2 = slew(e, RF.x, RF.z), own = abs(i.steer) > 0.12;
      if (!i.stop) e.th = e.ph = e.th + clamp(own ? -i.steer * 2 : a2, -2.6, 2.6) * d;
      return __spreadProps(__spreadValues({}, i), { steer: own ? i.steer : clamp(-a2 * 3, -1, 1), brake: e.v > 5 ? 1 : 0 });
    }
  }
  if (abs(i.steer) > 0.12) {
    e.free = 0;
    return i;
  }
  e.free = (e.free || 0) + d;
  if (e.free < 0.12 || i.brake || e.air || e.tan > 0 || e.rod > 0 || e.surf != "road" && mode == "race") return i;
  if (GM[mode].arena) {
    const h = !i.stop && e.free > 0.18 && arenaHelp(e, d);
    return h ? __spreadProps(__spreadValues({}, i), { steer: clamp(h.steer || 0, -0.9, 0.9), brake: h.brake && e.v > 15 ? 1 : 0 }) : i;
  }
  if (mode == "bill") {
    const t = billAim(e, d);
    if (t) {
      const a2 = slew(e, t.x, t.z);
      if (abs(a2) < 1) return __spreadProps(__spreadValues({}, i), { steer: clamp(-a2 * 2, -0.8, 0.8) });
    }
  }
  if (mode != "race" && mode != "bill" || abs(e.l) > HW + 1) return i;
  const n = at(e.i + round((9 + e.v * 0.5) / DS)), p = P3(n, clamp(e.l, -HW + 3.5, HW - 3.5)), a = slew(e, p[0], p[2]);
  return abs(a) > 1 ? i : __spreadProps(__spreadValues({}, i), { steer: clamp(-a * 1.9, -1, 1) * (isTouch ? 0.85 : 0.6) });
}
const CPS = [0, 272, 424, 560, 716], cpA = (c) => CPS[c % 5] + N * floor(c / 5);
function progress(e) {
  const t = cpA(e.c), p = e.c ? cpA(e.c - 1) - 6 : -70;
  let b = 1e12, bj = p;
  for (let j = p; j <= t + 4; j++) {
    const i2 = at(j), d = (e.x - X[i2]) ** 2 + (e.z - Z[i2]) ** 2;
    if (d < b) {
      b = d;
      bj = j;
    }
  }
  const i = at(bj);
  e.j = bj;
  e.prog = bj * DS + clamp((e.x - X[i]) * DX[i] + (e.z - Z[i]) * DZ[i], -DS, DS);
  if (bj >= t && b < (e.c % 5 ? 72 * 72 : 30 * 30)) e.c++;
  else if ((e == me || e.pad || e.net) && e.i != null && e.c) {
    const k = at(e.i - t), gap = cpA(e.c + 2) - t;
    if (k > 8 && k < gap + 30 && abs(e.l) < HW + 6 && !e.air) {
      if ((e.skT = (e.skT || 0) + 1) > 30) {
        e.skT = 0;
        e.c++;
        if (e == me && e.c % 5) toast("Shortcut!", 0.8);
      }
    } else e.skT = 0;
  }
  e.lap = floor((e.c - 1) / 5);
}
function respawn(e) {
  if (GM[mode].arena || mode == "far") {
    if (mode == "far" || mode == "roof" || e.out) return;
    const s = [PO.x + rd(8), PO.z + rd(6)];
    e.x = s[0];
    e.z = s[1];
    e.y = PO.y + 0.3;
    e.v = 4;
    e.air = 0;
    return;
  }
  const j = min(e.j, cpA(e.c) - 3), i = at(j), p = P3(i, e.rt || e != me ? clamp(e.lane, -6, 6) : 0);
  e.x = p[0];
  e.y = p[1] + 0.3;
  e.z = p[2];
  e.th = e.ph = yaw(i);
  e.v = 9;
  e.air = 0;
  e.rt = null;
  e.stk = e.back = e.swim = 0;
  if (e == me) {
    camYaw = e.th;
    camY = null;
    tone(520, 780, 0.14, 0.16, "triangle");
  }
  for (let k = 0; k < 14; k++) FX.emit(SMOKE, p[0] + rd(2), p[1] + 1 + random() * 2, p[2] + rd(2), rd(3), 1 + random() * 2, rd(3), 1.4, 1.6, 0.9, DUST, 0.5);
}
function bonk(e, n, imp, k) {
  if (e == me && tNow - (e.bt || -9) > 0.35) {
    e.bt = tNow;
    tone(105, 42, 0.22, 0.5 * min(1, imp / 16));
    hiss(0.09, 0.3 * min(1, imp / 16), k == "tree" || k == "palm" ? 700 : 420);
    shake = max(shake, min(0.8, imp / 26));
  }
  const hx = e.x - n.x * 1.5, hz = e.z - n.z * 1.5;
  for (let j = 0; j < min(12, imp * 0.6); j++) FX.emit(SMOKE, hx + rd(0.6), e.y + 1.4 + random() * 1.6, hz + rd(0.6), n.x * 3 + rd(3), 1 + random() * 2, n.z * 3 + rd(3), 0.8, 2, 0.8, k == "house" ? "#e0a890" : DUST, 0.5);
  if (imp > 9 && k != "tree" && k != "palm") for (let j = 0; j < 5; j++) bits.add(hx, e.y + 1.6 + random(), hz, n.x * 5 + rd(4), 3 + random() * 3, n.z * 5 + rd(4), 0.06 + random() * 0.09, k == "house" ? "#d9775c" : "#d0a878", e.y);
  const o = n.o;
  if ((k == "tree" || k == "palm") && (!o.sT || tNow - o.sT > 1.6)) {
    o.sT = tNow;
    for (let j = 0; j < (isPhone ? 12 : 30); j++) FX.emit(PETAL, o.x + rd(3.4) * o.s, o.top - 1 + rd(1.2), o.z + rd(3.4) * o.s, rd(1.6), -0.8, rd(1.6), 0.13, 0, 2.4, random() < 0.7 ? "#7d9438" : "#b8a048", 1, 1.4, 0.6);
    if (k == "palm") for (let j = 0; j < 3; j++) {
      const c = piece("coconut", [o.x + rd(0.7), o.top - 1.2, o.z + rd(0.7)], 0, { tag: "d" });
      wake(c, rd(3) + n.x * 2, 1, rd(3) + n.z * 2);
    }
    if (e == me) toast(k == "palm" ? "Coconuts!" : "Bonk!", 0.7);
  }
}
const SURF = { road: 1, roof: 1, stone: 1, stairs: 0.64, land: 0.68 };
function step(e, inp, dt) {
  var _a, _b;
  const GM_ = GM[mode], road_ = !GM_.arena && mode != "far", sc = clamp(tw.sc, 0.5, 1.25);
  inp = moveStep(e, inp, dt);
  near(e.x, e.z);
  const qi = q.i, ql = q.l, qt = q.t, on = e.surf != "land";
  let top = e.o.top * e.sk * (SURF[e.surf] || 1) * tw.spd * (GM_.topK || 1) * ((_a = e.easy) != null ? _a : 1) * (1 + 0.075 * pk(e, "feet")) * (e.noR > 0 ? 0.45 : 1) * (E.some((o) => o != e && !o.out && pk(o, "mouse") && near2(o, e) < 90) ? 0.8 : 1), steer = inp.steer, mud = 0;
  if (e != me) top *= (1 + ADAPT.v) * (GM_.arena ? [0.84, 0.94, 1.02][diffI] : SKILL[diffI] * (mode == "race" ? 1 + ((d) => d < 0 ? max(-0.2, d / 420) : min(0.17, d / 260))(me.done ? 0 : me.prog - e.prog) : 0.96));
  if (tw.fire && e.tan <= 0 && phase == "race" && random() < dt * 0.4) {
    e.fire = 2.1;
    e.boost = max(e.boost, 2.1);
    e.kick = 1.4;
    if (e == me) trumpet(0.2, 1.35, 0.7);
  }
  if (e == me || e.pad) {
    if (mode == "race" && order[0] && order[0] != e) top *= 1 + clamp((order[0].prog - e.prog - 12) / 700, 0, 0.12);
    if (e.temper > 70 && e.tan <= 0 && !(e.rod > 0)) top *= 1.07;
  }
  if (mode == "bomb" && HB.e == e) top *= 1.17;
  if (!e.air && road_) {
    for (const m of layout.mud) if (abs(at(m.i - qi + 20) - 20) < 4) {
      const dx = (qi - m.i) * DS + qt, dl = ql - m.l;
      if (dx * dx + dl * dl < m.r * m.r) mud = 1;
    }
  }
  if (e.boost > 0) {
    top *= 1 + 0.4 * (e.kick || 1) * min(1, e.boost / 0.35);
    e.boost = max(0, e.boost - dt);
  } else if (e.combo && e.wcd <= 0) e.combo = 0;
  if (mud) top *= 0.5;
  if (e.swim) top *= 0.6;
  else if (e.wet) top *= 0.86;
  if (!e.air && e.surf != "stairs") top *= clamp(1 - (e.grade || 0) * 1.05, 0.42, 1.14);
  for (const k of ["slip", "blind", "fire", "dance", "spray"]) if (e[k] > 0) e[k] -= dt;
  if (e.slip > 0) {
    top *= 0.6;
    steer = steer * 0.4 + sin(tNow * 11) * 0.7;
  }
  if (e.dance > 0) {
    top *= 0.5;
    steer += sin(tNow * 7) * 0.6;
  }
  if (e.blind > 0 && e != me) steer += sin(tNow * 4 + e.o.top) * 0.5;
  if (e.rod > 0) {
    e.rod -= dt;
    top = max(9, top * 0.6);
    steer = steer * 0.3 + sin(tNow * 10) * 0.8;
    e.boost = 0;
    if (!e.air && random() < dt * 9) for (let k = 0; k < 4; k++) FX.emit(SMOKE, e.x + rd(1.4), e.y + 0.3, e.z + rd(1.4), rd(5), 1.5, rd(5), 1, 2, 0.8, DUST, 0.5);
    if (e.rod <= 0) thrownOff(e);
  }
  if (e.tan > 0) {
    e.tan -= dt * 1.35;
    top = 2.5;
    steer = sin(tNow * 5) * 0.4;
    if (e.tan <= 0) {
      e.temper = 20;
      e.m.stick.visible = true;
      e.m.stick2.visible = false;
      e.boost = e == me ? 1.7 : 0.5;
      e.kick = e == me ? 1.15 : 1;
      if (e == me) toast("Friends again", 0.9);
    }
    const u = 2.9 - e.tan;
    if (u > 0.55 && !e.gb) {
      e.gb = 1;
      e.m.stick.visible = false;
      e.m.stick2.visible = true;
      if (e == me) tone(300, 900, 0.12, 0.2, "triangle");
    }
    if (u > 1 && !e.hitR) {
      e.hitR = 1;
      if (e == me) {
        pop("rev");
        shake = 1;
        hiss(0.09, 0.6, 2200);
        tone(700, 90, 0.16, 0.5, "square", 0, 700);
        tone(420, 1500, 0.6, 0.12, "sine", 0.05);
      }
      for (let k = 0; k < 12; k++) FX.emit(GLOW, e.x + sin(e.th) * 0.5, e.y + 4.6, e.z + cos(e.th) * 0.5, rd(9), rd(6) + 3, rd(9), 0.35, -0.6, 0.5, "#ffd060", 1, 6);
    }
    if (u > 2.1 && e.gb == 1) {
      e.gb = 2;
      e.m.stick.visible = true;
      e.m.stick2.visible = false;
    }
    if (e.tan <= 0) e.gb = 0;
  } else if (!(e.rod > 0)) e.temper = max(0, e.temper - dt * (e.wet ? 34 : e != me && !e.pad ? 4.6 : e.temper > 80 ? 5 : 8.5));
  if (e.back > 0) {
    e.back -= dt;
    top = -5.5;
    steer = e.bs;
  } else if (e.idle || e.out || inp.stop || freeze && mode != "race") top = 0;
  else if (inp.mag < 0.8) top *= max(0.35, inp.mag);
  else if (inp.brake) top = e.v > 1 ? abs(inp.steer) > 0.3 ? 9 : 0 : -5.5;
  if (!e.air || tw.hop && !e.tum) e.v += (e.air ? 0.7 : 1) * clamp(top - e.v, -dt * (inp.brake ? abs(inp.steer) > 0.3 ? 24 : 34 : mud ? 30 : e.swim ? 18 : e.tan > 0 ? 26 : e.slip > 0 ? 16 : !on ? 15 : 9), dt * (e.back > 0 ? 40 : e.boost > 0 ? 30 : e.swim ? 8 : 14));
  e.st += (clamp(steer, -1.2, 1.2) - e.st) * min(1, 10 * dt);
  const av = abs(e.v), skid = inp.brake && av > 4 && !e.air, tk = GM_.turnK || 1, rate = (e.idle ? 0 : 1) * max(min(2.05 * tk, (skid ? 70 : 43) * tk / max(av, 1)) * (skid ? 1.12 : 1) * clamp(av / 5, 0, 1), av < 5 && !e.air ? 1.1 * tk : 0) * e.o.turn * (e.air ? tw.hop ? 0.8 : 0.3 : 1) * (e.swim ? 0.8 : 1);
  e.th -= e.st * rate * dt * (e.v < -0.5 ? -1 : 1);
  e.ph += wrap(e.th - e.ph) * (1 - exp(-(e.air ? tw.hop ? 4 : 1 : (e.boost > 0 ? 5.5 : 8) * tw.grip) * dt));
  if (e == me && stormV > 0.2) {
    e.x += stormV * dt * (1.6 + 1.6 * sin(tNow * 1.7));
    e.z += stormV * dt * 1.2;
  }
  const wasY = e.y, ox = e.x, oz = e.z;
  let nx = e.x + sin(e.ph) * e.v * dt, nz = e.z + cos(e.ph) * e.v * dt, F_ = floorAt(nx, nz, e.y);
  const wall = () => F_.blk || F_.h > e.y + 1.7;
  if (wall()) {
    const imp = av;
    F_ = floorAt(nx, e.z, e.y);
    if (!wall()) nz = e.z;
    else {
      F_ = floorAt(e.x, nz, e.y);
      if (!wall()) nx = e.x;
      else {
        nx = e.x;
        nz = e.z;
        F_ = floorAt(nx, nz, e.y);
      }
    }
    e.v *= 1 - min(1, 5 * dt);
    e.hitW = 1;
    if (imp > 8 && nx == e.x && nz == e.z) {
      bonk(e, { x: -sin(e.ph), z: -cos(e.ph) }, imp, "stone");
      e.v *= 0.3;
    }
  }
  e.x = nx;
  e.z = nz;
  for (const [f, rad, hh] of [[0, 1.4 * sc, 4.2], [1.7 * sc, 1.05 * sc, 3.7]]) {
    const cx = e.x + sin(e.th) * f, cz = e.z + cos(e.th) * f, h = resolve(cx, cz, e.y, rad, hh);
    if (!h.n) continue;
    e.x += h.px - cx;
    e.z += h.pz - cz;
    const vx = sin(e.ph) * e.v, vz = cos(e.ph) * e.v, d = vx * h.x + vz * h.z;
    if (d < 0) {
      const imp = -d;
      if (imp > 6) bonk(e, h, imp, h.k);
      const wx = vx - 1.12 * d * h.x, wz = vz - 1.12 * d * h.z, s = hypot(wx, wz);
      if (s > 0.4 && e.v > 0) {
        const a = atan2(wx, wz), k = wrap(a - e.ph);
        if (abs(k) < 1.9) e.ph = a;
        e.th += wrap(e.ph - e.th) * min(1, (f ? 9 : 5) * dt);
      }
      e.v = Math.sign(e.v) * s * (imp > 12 ? 0.72 : 0.97);
      e.hitW = 1;
    }
  }
  if (e.hitW && e.v < 3.5 && e.v > -1 && e.back <= 0 && !inp.brake) {
    if ((e.stk += dt) > 0.38) {
      e.stk = 0;
      e.back = 0.62;
      const rdv = wrap(yaw(at(e.i + 6)) - e.th);
      e.bs = abs(inp.steer) > 0.2 ? -Math.sign(inp.steer) : rdv > 0 ? 1 : -1;
    }
  } else if (!e.hitW) e.stk = max(0, e.stk - dt);
  e.hitW = 0;
  F_ = floorAt(e.x, e.z, e.y);
  let gy_ = F_.h;
  const roof = F_.roof, k0 = F_.k;
  near(e.x, e.z);
  e.i = q.i;
  e.l = q.l;
  e.roof = roof;
  const lakeN = hypot(e.x - LK.x, e.z - LK.z) < LK.r + 41, dep = lakeN ? WY - gy_ : 0;
  const wasW = e.wet;
  e.wet = dep > 0.05 && e.y < WY - 0.02;
  const sw = dep > 2.35;
  if (sw) {
    if (!e.swim && e.y < WY - 1.6) {
      e.swim = 1;
      if (e == me) toast("Elephants can swim!", 1.1);
    }
    gy_ = max(gy_, WY - 2.35 + 0.1 * sin(tNow * 2.2 + e.o.top));
  } else e.swim = 0;
  if (e.wet && !wasW && e.v > 5) {
    splash(e.x + sin(e.ph) * 1.5, e.z + cos(e.ph) * 1.5, min(1.6, 0.5 + e.v / 26));
    if (e == me) {
      hiss(0.5, 0.34, 1100, "bandpass", 0, 500);
    }
  }
  if (e.tum) {
    if (e.air) e.tum += dt * 7.5;
    else e.tum = 0;
  }
  if (e.air) {
    e.vy -= 24 * tw.g * dt;
    e.y += e.vy * dt;
    e.airT += dt;
    if (e.trick) e.trick = min(1, e.trick + dt * 1.65);
    if (e.y <= gy_) {
      const fall = -e.vy, jp = e.jp, fl_op = e.flop;
      e.y = gy_;
      e.air = 0;
      e.jp = 0;
      if (fl_op) flopLand(e);
      if (e.airT > 0.3 && !fl_op) {
        e.squash = 1;
        const tr = e.trick >= 0.92, big = e.airT > 1;
        if (e.tan <= 0 && !e.swim && (!jp || tr)) {
          e.boost = max(e.boost, BD * (tr ? jp ? 0.8 : 1.25 : big ? 1.1 : 0.75));
          e.kick = tr || big ? 1.12 : 1;
        }
        if (e.wet) splash(e.x, e.z, 1.8);
        else for (let k = 0; k < (big ? 34 : 22); k++) {
          const a = k / 22 * 6.3;
          FX.emit(SMOKE, e.x + cos(a) * 1.6, gy_ + 0.3, e.z + sin(a) * 1.6, cos(a) * 8, 1.2 + random() * 1.5, sin(a) * 8, 1.5, 2, 1.1, DUST, 0.6);
        }
        if (e == me) {
          shake = min(1.3, (jp ? 0.25 : 0.7) + fall * 0.03);
          tone(95, 32, 0.4, jp ? 0.5 : 0.8);
          hiss(0.25, 0.35, 300, "lowpass");
          if (!((tw.hop || jp) && !tr)) toast(tr ? "Air spin!" : big ? "Flying elephant!" : "Big stomp!", 0.9);
          if (tr) stats.trick++;
          if (e.airT > 0.9) RP.mark(min(3, e.airT * 1.3) + (tr ? 1 : 0), tr ? "Air spin" : "Flying elephant");
        }
        if (tw.bounce && fall > 4.5 && !e.wet && e.tan <= 0) {
          e.air = 1;
          e.airT = 0;
          e.vy = min(12.5, fall * tw.bounce);
          e.y += 0.1;
          tone(140, 380, 0.2, 0.2, "triangle");
        }
      }
      e.trick = 0;
    }
  } else if (gy_ < e.y - 0.42 && !e.swim) {
    e.air = 1;
    e.airT = 0;
    e.trick = 0;
    e.vy = clamp(e.lift || 0, -2, 9.5);
    if (e == me && e.y - gy_ > 1.2) trumpet(0.16, 1.1, 0.5);
  } else {
    const ny = e.y + (gy_ - e.y) * (gy_ > e.y + 0.6 || e.surf == "stairs" ? min(1, 15 * dt) : e.swim ? min(1, 5 * dt) : 1);
    e.lift = lerp(e.lift || 0, (ny - e.y) / dt, 0.35);
    e.y = ny;
  }
  const md = hypot(e.x - ox, e.z - oz);
  if (!e.air && md > 0.02) e.grade = damp(e.grade || 0, clamp((e.y - wasY) / md, -0.7, 0.9), 7, dt);
  if (e.surf != k0 && !e.air) {
    e.surf = k0;
    if (e == me && (k0 == "stairs" || k0 == "roof") && phase == "race") {
      const n = e.z > -100 && e.z < -40 && e.x > 30 && e.x < 70 ? "Fort stairs!" : k0 == "roof" || e.x > 10 && e.x < 60 && e.z < -150 ? "Rooftop run!" : "";
      if (n && !stats.cuts[n]) {
        stats.cuts[n] = 1;
        toast(n, 1.1);
      }
    }
  }
  const rr_ = hypot(e.x, e.z);
  if (rr_ > 500) {
    if (rr_ > 560) respawn(e);
    else if (e == me && !e.far) {
      e.far = 1;
      toast("Nothing out here but desert", 1.4);
    }
  } else e.far = 0;
  e.mud = mud;
  e.on = on;
  if (road_) progress(e);
  if (phase != "count" && road_ && !e.idle) {
    const m = e.prog > ((_b = e.pm) != null ? _b : -1e9) + 7;
    if (m) {
      e.pm = e.prog;
      e.pt = 0;
    } else e.pt = (e.pt || 0) + dt;
    if (e != me || e.done) {
      if (e.pt > (e.rt ? 9 : 4.5) && e.tan <= 0) {
        respawn(e);
        e.pm = e.prog;
        e.pt = 0;
      }
    } else if (!e.air && e.tan <= 0 && !(e.rod > 0) && !(e.noR > 0) && !e.swim) {
      e.slT = abs(e.v) < 3.2 && !inp.brake ? e.slT + dt : 0;
      if (e.slT > 1.7 || mode == "race" && e.pt > (abs(e.l) > HW + 10 ? 3.4 : 6.5)) {
        e.slT = 0;
        respawn(e);
        e.pm = e.prog;
        e.pt = 0;
        if (phase == "race") {
          e.y += 7;
          e.air = 1;
          e.airT = 0;
          e.vy = 0;
          e.v = 14;
          toast("Special delivery!", 1);
        }
      }
    }
  }
  if (e == me && phase == "race") {
    while (stats.path.length <= raceT / 0.4) stats.path.push([e.x, e.z]);
  }
  e.wcd -= dt;
  e.whT += dt;
  plough(e);
  for (const b of bushes) if ((b.x - e.x) ** 2 + (b.z - e.z) ** 2 < (b.r + 1) ** 2 && abs(b.y - e.y) < 3) {
    e.v *= 1 - 1.1 * dt;
    if (tNow - b.t > 0.12) {
      b.t = tNow;
      for (let k = 0; k < 5; k++) FX.emit(PETAL, b.x + rd(b.r), b.y + 0.8 + random() * 1.4, b.z + rd(b.r), sin(e.ph) * 4 + rd(3), 2 + random() * 3, cos(e.ph) * 4 + rd(3), 0.12, 0, 1.5, random() < 0.7 ? "#e8307a" : "#6a8a34", 1, 5, 0.8);
      if (e == me) hiss(0.09, 0.1, 2400);
    }
  }
  const hit = (o, r2, h = 2.6) => {
    var _a2;
    return (o.m.position.x - e.x) ** 2 + (o.m.position.z - e.z) ** 2 < r2 && abs(e.y - ((_a2 = o.y) != null ? _a2 : o.m.position.y) + 0.5) < h;
  };
  for (const f of layout.food) if (f.off <= 0 && hit(f, 7)) {
    f.off = 8;
    e.temper = max(0, e.temper - 40);
    e.yum = 1;
    if (e == me) {
      tone(520, 780, 0.1, 0.22, "triangle");
      tone(780, 1170, 0.14, 0.2, "triangle", 0.09);
      toast("Bananas! Temper down", 0.8);
    }
  }
  for (const f of layout.items) if (f.off <= 0 && hit(f, 6)) {
    f.off = 6;
    shatter(f, e);
    if (e == me) smashS();
    if (!e.item) giveItem(e);
  }
  for (const c of clouds) if ((c.o != e || c.t < 5) && (c.x - e.x) ** 2 + (c.z - e.z) ** 2 < 22 && e.fire <= 0) hurt(e, "blind", c);
  if (e.spray > 0) {
    for (const o of E) if (o != e) {
      const dx = o.x - e.x, dz = o.z - e.z, d = hypot(dx, dz);
      if (d < 24 && (dx * sin(e.th) + dz * cos(e.th)) / d > 0.9) hurt(o, "slip", e);
    }
  }
  const pg = e.gait;
  e.gait += dt * (2.2 + 8.6 * min(abs(e.v) / 25, 1.45)) * (abs(e.v) > 0.4 ? 1 : 0) * (e.v < 0 ? -1 : 1) * (e.swim ? 0.7 : 1);
  const nearCam = (e.x - cam.position.x) ** 2 + (e.z - cam.position.z) ** 2 < 5200, soft = e.surf == "land" || e.surf == "road" && NR[e.i] < 0.5;
  if (!e.air && nearCam && floor(pg / PI * 2) != floor(e.gait / PI * 2) && e.v > 2) {
    const n4 = (floor(e.gait / PI * 2) % 4 + 4) % 4, fs = n4 % 2 ? 1 : -1, ff = n4 < 2 ? 1 : -1, fx = e.x + sin(e.th) * ff * 1.05 + cos(e.th) * fs * 0.47, fz = e.z + cos(e.th) * ff * 1.05 - sin(e.th) * fs * 0.47;
    if (soft && !e.wet && !GM_.arena) footprint(fx, fz, e.th);
    if (e.v > 4) {
      const c = mud ? "#4a2816" : soft ? DUST : "#c9b49c";
      if (e.wet) {
        ripple(e.x - sin(e.th) * 0.6, e.z - cos(e.th) * 0.6, e.swim ? 0.45 : 0.8);
        for (let k = 0; k < (e == me ? 8 : 4) * (e.swim ? 0.4 : 1); k++) FX.emit(DROP, fx + rd(0.5), WY + 0.1, fz + rd(0.5), -sin(e.ph) * 2 + rd(6), 4 + random() * 5, -cos(e.ph) * 2 + rd(6), 0.1 + random() * 0.11, 0, 0.7, "#e4f6f6", 0.85, 16, 0.6);
        FX.emit(SMOKE, fx, WY + 0.3, fz, rd(2), 2, rd(2), 0.8, 1.6, 0.7, "#eef8f8", 0.4);
      } else for (let k = 0, n = (e.boost > 0 ? 3 : 2) * (isPhone ? 0.6 : 1) * (soft ? 1.2 : 0.5); k < n; k++) FX.emit(SMOKE, fx + rd(0.4), e.y + 0.3, fz + rd(0.4), -sin(e.ph) * 3.5 + rd(2.4), 0.9 + random() * 1.5, -cos(e.ph) * 3.5 + rd(2.4), mud ? 0.4 : 0.85 + random() * 0.6, 2.6, mud ? 0.5 : 1.25, c, mud ? 0.8 : 0.42);
      if (e == me) {
        tone(e.surf == "stairs" || e.surf == "roof" ? 96 : 74, 38, 0.12, 0.24 + 0.1 * min(1.4, e.v / 25));
        if (e.wet) hiss(0.16, 0.14, 1500);
        if (mud) hiss(0.1, 0.16, 350, "lowpass");
      }
    }
  }
  if ((e.temper > 74 && e.tan <= 0 || e.tan > 1.6) && (e.puffT -= dt) <= 0 && nearCam) {
    e.puffT = e.tan > 0 ? 0.05 : 0.13;
    const s = random() < 0.5 ? -1 : 1;
    FX.emit(SMOKE, e.x + sin(e.th) * 1.5 + cos(e.th) * s * 0.8, e.y + 3.6, e.z + cos(e.th) * 1.5 - sin(e.th) * s * 0.8, cos(e.th) * s * 4, 2.5, -sin(e.th) * s * 4, 0.35, 2.4, 0.6, "#ffffff", 0.6);
  }
  if ((e.spray > 0.05 || e.fire > 0) && nearCam) {
    e.m.B.t8.getWorldPosition(_v3);
    const fx = sin(e.th), fz = cos(e.th);
    if (e.spray > 0.05) for (let k = 0; k < 7; k++) FX.emit(DROP, _v3.x, _v3.y, _v3.z, fx * (e.v + 20 + random() * 8) + rd(3), 2.5 + random() * 3, fz * (e.v + 20 + random() * 8) + rd(3), 0.13 + random() * 0.13, 0.5, 0.8, "#d4f0f6", 0.9, 12, 0.2), k % 2 && FX.emit(SMOKE, _v3.x, _v3.y, _v3.z, fx * (e.v + 17) + rd(2), 2, fz * (e.v + 17) + rd(2), 0.4, 3, 0.7, "#e4f4f8", 0.4);
    if (e.fire > 0) for (let k = 0; k < 4; k++) FX.emit(GLOW, _v3.x + rd(0.15), _v3.y, _v3.z + rd(0.15), fx * (e.v * 0.8 + 9) + rd(2), 1 + random() * 2, fz * (e.v * 0.8 + 9) + rd(2), 0.5 + random() * 0.4, 1.6, 0.45, k % 2 ? "#ff7a1a" : "#ffc040", 0.9, -4, 1);
  }
}
function plough(e) {
  let bang = 0;
  for (const f of [0, 1.6 * tw.sc]) {
    const px = e.x + sin(e.th) * f, pz = e.z + cos(e.th) * f;
    for (const b of [...touching(px, pz, e.y, (f ? 1.05 : 1.35) * tw.sc)]) {
      if (b.st == 1) continue;
      const g = b.g, sp = max(2.5, abs(e.v)), dx = b.x - px, dz = b.z - pz, d = hypot(dx, dz) || 1, vx = sin(e.ph) * sp, vz = cos(e.ph) * sp, m = 1 / (1 + b.t.m * 0.28);
      wake(b, vx * 0.78 * m + dx / d * 3.5, (2.2 + sp * 0.17 + random() * 2) * m + (b.y < e.y + 0.8 ? 1.2 : 0), vz * 0.78 * m + dz / d * 3.5, 8);
      credit(b, e);
      if (FRAG[b.t.n] && b.st == 1 && b.y > -40 && sp > (b.t.n == "pot" || b.t.n == "melon" || b.t.n == "plant" ? 9 : 15) && random() < (b.t.n == "cart" ? 0.6 : 0.85)) {
        b.vx = vx * 0.8;
        b.vz = vz * 0.8;
        shatter1(b);
      }
      if (!g.f) continue;
      for (const o of g.p) if (o != b && o.st != 1) {
        const u = hypot(o.x - px, o.z - pz);
        wake(o, (vx * 0.42 + rd(3)) / (1 + o.t.m * 0.3) * max(0.15, 1 - u / 5), random() * 2.6 * max(0.2, 1 - u / 5), (vz * 0.42 + rd(3)) / (1 + o.t.m * 0.3) * max(0.15, 1 - u / 5), 4);
        credit(o, e);
      }
      if (!g.done && g.p.length > 2) {
        g.done = 1;
        bang = g;
        e.v *= 0.93;
        if (g.kind == "gulal") {
          e.m.mat.userData.hol.value.set(CLR[floor(random() * 6)]);
          e.hoV = max(e.hoV, 0.75);
          for (let k = 0; k < 26; k++) FX.emit(SMOKE, b.x + rd(1.4), b.y + random(), b.z + rd(1.4), sin(e.ph) * 8 + rd(6), 2 + random() * 4, cos(e.ph) * 8 + rd(6), 1.2, 2.4, 1.5, CLR[k % 6], 0.8);
        } else if (g.kind == "stall" && g.p.some((o) => o.t.n == "spice")) for (let k = 0; k < 14; k++) FX.emit(SMOKE, b.x + rd(1.6), b.y + random(), b.z + rd(1.2), sin(e.ph) * 6 + rd(5), 1.5 + random() * 3, cos(e.ph) * 6 + rd(5), 0.9, 2.6, 1.3, SPC[k % 6], 0.7);
        else for (let k = 0; k < 6; k++) FX.emit(SMOKE, b.x + rd(1), b.y, b.z + rd(1), sin(e.ph) * 6 + rd(4), 1.5 + random() * 2, cos(e.ph) * 6 + rd(4), 0.9, 2, 0.8, DUST, 0.5);
      } else if (e == me && b.t.n != "kerb" && tNow - (e.kt || 0) > 0.12) {
        e.kt = tNow;
        knock(b, 9);
      }
    }
  }
  if (bang && e == me) {
    smashS();
    stats.smash++;
    e.boost = max(e.boost, 0.5);
    e.kick = 1;
    if (bang.p.length > 8) RP.mark(0.5, "smash");
    shake = max(shake, 0.35);
    toast(bang.kind == "gulal" ? "Colours everywhere!" : bang.kind == "stall" ? "Sorry!" : "Smash!", 0.6);
  }
}
const _v3 = V();
function bump() {
  const n = E.length, R_ = 3.1 * tw.sc;
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
    const A = E[a], B = E[b];
    if (A.out || B.out) continue;
    const dx = B.x - A.x, dz = B.z - A.z, d = hypot(dx, dz);
    if (d > R_ || d < 0.01 || abs(A.y - B.y) > 2.4) continue;
    const o = (R_ - d) / 2, nx = dx / d, nz = dz / d;
    if (!A.net) {
      A.x -= nx * o;
      A.z -= nz * o;
    }
    if (!B.net) {
      B.x += nx * o;
      B.z += nz * o;
    }
    if (GM[mode].push || mode == "bomb" && A != HB.e && B != HB.e) {
      ram(A, B, nx, nz);
    }
    const f = nx * sin(A.ph) + nz * cos(A.ph);
    if (f > 0.5 && A.v > B.v) {
      const m = (A.v + B.v) / 2;
      A.v = m - 1;
      B.v = m + 1.5;
    } else if (f < -0.5 && B.v > A.v) {
      const m = (A.v + B.v) / 2;
      B.v = m - 1;
      A.v = m + 1.5;
    }
    if ((A == me || B == me) && tNow - lastC > 0.5) {
      lastC = tNow;
      tone(120, 50, 0.18, 0.4);
      shake = max(shake, 0.3);
    }
  }
}
function animate(e, dt) {
  var _a;
  const m = e.m;
  e.squash = max(0, (e.squash || 0) - dt * 3.2);
  const pt = e.tum ? 0 : e.air ? clamp(-e.vy * 0.042, -0.4, 0.42) : -Math.atan(e.grade || 0) * (e.v < 0 ? -1 : 1);
  e.pit = damp(e.pit || 0, pt, 10, dt);
  e.yum = max(0, (e.yum || 0) - dt * 1.4);
  const wf = max(0, 1 - e.whT * 2.4);
  e.up = damp(e.up, max(wf * 0.55, e.air ? 0.85 : 0, e.jo ? 0.75 + 0.25 * sin(tNow * 3) : 0, e.dance > 0 ? 0.6 + 0.4 * sin(tNow * 6) : 0, e.fire > 0 ? 0.25 : 0, e.swim ? 0.62 : 0), 12, dt);
  const u = m.mat.userData;
  e.wetV = damp(e.wetV, e.wet || e.slip > 0 || tw.rain ? 1 : 0, e.wet ? 5 : 0.25, dt);
  e.hoV = max(0, e.hoV - dt * 0.035 - (e.wet ? dt * 0.5 : 0));
  for (const s of m.spin || []) s.rotation.y += dt * (3 + e.v * 0.6);
  if (((_a = e.w) == null ? void 0 : _a.trail) && phase == "race") WARD.trail(e, e.w.trail, dt);
  drawE(e, dt);
}
function drawE(e, dt) {
  var _a;
  const m = e.m, k = e.tan > 0 ? 2.9 - e.tan : 0, tan = e.tan > 0;
  const ro = e.rod > 0 ? 1 : 0;
  m.g.position.set(e.x, e.y + (ro ? abs(sin(tNow * 10)) * 0.75 * tw.sc : 0), e.z);
  m.g.rotation.y = e.th + (ro ? sin(tNow * 10) * 0.12 : 0);
  m.g.scale.setScalar(tw.sc * (e.o.sz || 1));
  pose(m, {
    v: e.v,
    gait: e.gait,
    t: tNow + e.o.top + e.name.length * 3,
    st: e.st,
    pit: (e.pit || 0) + (ro ? sin(tNow * 20) * 0.24 : 0),
    whT: e.whT,
    air: e.air,
    squash: e.squash,
    up: tan ? 0 : e.up,
    boost: e.boost > 0,
    yum: e.yum,
    rear: tan ? smooth(0, 0.35, k) * smooth(1.7, 1.1, k) * 0.9 : 0,
    grab: tan ? smooth(0.15, 0.55, k) * (1 - 0.75 * smooth(0.85, 1, k) * smooth(1.35, 1.1, k)) * smooth(2.4, 1.7, k) : 0,
    tum: e.tum,
    throwing: e.gr,
    shakeH: tan && k > 1.2 ? smooth(2.5, 1.6, k) : 0,
    fly: tan && k > 1 && k < 2.45 ? 1 - (k - 1) / 1.45 : 0,
    bounce: ro ? 1.5 : e.slip > 0 || tan ? 0.6 : 0,
    spray: e.spray > 0 ? min(1, e.spray * 4, (1.1 - e.spray) * 9) : e.fire > 0 ? 0.8 : 0,
    dance: e.dance > 0,
    trick: e.trick || 0,
    joy: e.jo ? 1 : 0,
    airT: e.airT || 0,
    scare: HB.e == e ? 0.7 + 0.3 * sin(tNow * 3) : 0,
    carry: e.hold ? 1 : e.ca || 0,
    reach: e.re || 0,
    thr: (_a = e.thT) != null ? _a : 9,
    flop: e.flop || 0,
    lb: lookBack(e, dt)
  }, dt);
  const u = m.mat.userData;
  u.hot.value = damp(u.hot.value, tan && k < 1.4 ? 0.72 : smooth(64, 100, e.temper) * 0.62, 6, dt);
  u.wet.value = e.wetV;
  u.ho.value = e.hoV * 0.62;
  setLod(m, e != me && (e.x - cam.position.x) ** 2 + (e.z - cam.position.z) ** 2 > 900);
}
let BTx;
const star = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false, fog: false, toneMapped: false }));
star.renderOrder = 9;
star.visible = false;
let starT = 9, starK = "";
const burst = (txt, fill) => canvasTex(256, 256, (c) => {
  c.translate(128, 128);
  c.beginPath();
  for (let i = 0; i < 28; i++) {
    const r = i % 2 ? 80 : 120 - i % 4 * 7, a = i / 28 * 2 * PI;
    c.lineTo(cos(a) * r, sin(a) * r);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  c.lineWidth = 7;
  c.strokeStyle = "#3a0b22";
  c.lineJoin = "round";
  c.stroke();
  c.rotate(-0.12);
  c.font = '46px "Rozha One",Georgia,serif';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineWidth = 9;
  c.strokeText(txt, 0, 2, 150);
  c.fillStyle = "#fff6e2";
  c.fillText(txt, 0, 2, 150);
});
const makeB = () => {
  BTx = { ok: burst("Whack!", "#f0820f"), good: burst("Perfect", "#0f9a8e"), bad: burst("Too soon", "#e0205c"), rev: burst("Payback!", "#e0205c") };
  star.material.map = BTx.ok;
};
function pop(k) {
  if (k == "good" || k == "rev") {
    glance(me, k == "good" ? 0.75 : 1.2);
  }
  MUG.pop();
  starT = 0;
  starK = k;
  star.material.map = BTx[k];
  star.visible = true;
}
function toast(s, d = 0.9) {
  if (PADS.on && ["race", "count"].includes(phase) && PADS.toast(me, s, d)) return;
  const t = $("toast");
  t.textContent = s;
  t.style.setProperty("--d", d + "s");
  t.classList.remove("on");
  void t.offsetWidth;
  t.classList.add("on");
}
const ICONS = { trunk: '<path d="M5 3c-1 9 1 15 7 16 5 .8 7-2 6-5-.6-1.6-3-1.4-3 .2" fill="none" stroke="#c9bfc6" stroke-width="3.6" stroke-linecap="round"/>', throw: '<path d="M3 18C6 8 12 5 18 8" fill="none" stroke="#ffc531" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 3.6"/><path d="M15 3l6 6-8 1z" fill="#ffc531"/><circle cx="5" cy="18" r="3.4" fill="#c8643a"/>', water: '<path d="M12 2.5C8 8 5.5 11.3 5.5 15a6.5 6.5 0 0 0 13 0C18.5 11.3 16 8 12 2.5z" fill="#5cc8e8"/>', colour: '<circle cx="8.5" cy="14.5" r="5" fill="#ff2f86"/><circle cx="15.5" cy="14" r="5" fill="#ffc414"/><circle cx="12" cy="8.5" r="5" fill="#17b88a"/>', chilli: '<path d="M15 5c4 3 3.5 9-1 12.5C10.5 20 6 20.5 3 19.5c5-1 8-4 8.5-9C11.7 7.5 13 5.5 15 5z" fill="#f0302a"/><path d="M14.5 6c0-2 1-3.5 3-4" stroke="#4aa83a" stroke-width="2.2" fill="none"/>', drum: '<path d="M4 7h16v10H4z" fill="#c8142d"/><ellipse cx="4.5" cy="12" rx="2.5" ry="6.5" fill="#ffe2a8"/><ellipse cx="19.5" cy="12" rx="2.5" ry="6.5" fill="#ffe2a8"/><path d="M6 7l4 10 4-10 4 10" stroke="#ffc531" stroke-width="1.5" fill="none"/>' };
function icon() {
  const k = (me == null ? void 0 : me.item) || ((me == null ? void 0 : me.hold) ? "throw" : "trunk");
  $("slot").innerHTML = k ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>` : "";
  $("slot").setAttribute("aria-label", ITEMS[k] ? "Use " + ITEMS[k] : k == "throw" ? "Throw" : "Grab");
  $("slot").classList.toggle("has", k != "trunk");
  $("tu").innerHTML = k ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>` : "";
  $("sk").hidden = isTouch;
}
const mc = $("mc").getContext("2d"), mk = 0.6, mx = (x) => 134 - x * mk, my = (z) => 125 - z * mk * 0.92 + 6, mapBg = document.createElement("canvas");
mapBg.width = 268;
mapBg.height = 250;
{
  const c = mapBg.getContext("2d");
  c.lineJoin = "round";
  const p = () => {
    c.beginPath();
    for (let i = 0; i < N; i += 4) c.lineTo(mx(X[i]), my(Z[i]));
    c.closePath();
  }, sg = (a, b, s, w = 9) => {
    c.beginPath();
    for (let i = a; i <= b; i += 2) c.lineTo(mx(X[at(i)]), my(Z[at(i)]));
    c.lineWidth = w;
    c.strokeStyle = s;
    c.stroke();
  };
  p();
  c.lineWidth = 16;
  c.strokeStyle = "#fff0d2";
  c.stroke();
  p();
  c.lineWidth = 9;
  c.strokeStyle = "#d9a35c";
  c.stroke();
  sg(-60, 140, "#e2694f");
  sg(258, 286, "#b57a3c");
  sg(I0 - 15, I0 + 15, "#36b6c4");
  c.setLineDash([5, 5]);
  c.lineWidth = 3.5;
  c.strokeStyle = "#ffd25a";
  for (const w of [[[43.6, -150], [48, -94], [52, -44], [60, 20]], [[0, 150], [-60, 131], [-108, 107]]]) {
    c.beginPath();
    for (const p2 of w) c.lineTo(mx(p2[0]), my(p2[1]));
    c.stroke();
  }
  c.setLineDash([]);
  c.fillStyle = "#3a0b22";
  c.fillRect(mx(X[0]) - 2.5, my(Z[0]) - 10, 5, 20);
}
let hudT = 0;
const bi = $("boost").querySelector("i"), tpi = $("temper").querySelector("i");
function hud(dt) {
  if (PADS.on) return PADS.hudAll();
  const g = GM[mode];
  floats(dt);
  mc.clearRect(0, 0, 268, 250);
  if (g.arena) arenaMap();
  else {
    mc.drawImage(mapBg, 0, 0);
    if (ghost && (ghostE == null ? void 0 : ghostE.g.visible)) {
      mc.beginPath();
      mc.arc(mx(ghostE.g.position.x), my(ghostE.g.position.z), 9, 0, 7);
      mc.fillStyle = "#bfeaff";
      mc.fill();
    }
    for (const e of [...E].sort((a, b) => (a == me) - (b == me))) dot(mx(e.x), my(e.z), e);
  }
  bi.style.transform = `scaleX(${min(1, me.boost / BD)})`;
  if (isTouch) {
    const b = min(1, me.boost / BD), B = $("tw"), ro = me.rod > 0;
    $("twr").style.strokeDasharray = `${(ro ? me.rn / RODN(me) : b) * 100} 100`;
    B.style.setProperty("--a", ro ? 100 : round(smooth(35, 100, me.temper) * 100));
    B.classList.toggle("hot", me.temper > 70 && !ro);
    B.classList.toggle("now", !ro && b > SW[0] && b < SW[1]);
    B.classList.toggle("rod", ro);
    B.classList.toggle("air", mode == "far" && FL.on > 0);
    if (mode != "far") {
      const t = ro ? "Tap!" : "Whack";
      if ($("twl").textContent != t) $("twl").textContent = t;
    }
  }
  tpi.style.transform = `scaleX(${me.temper / 100})`;
  tpi.style.background = me.temper > 72 ? "#ff3f4e" : me.temper > 45 ? "#ff8a1a" : "#ffc531";
  for (const e of E) if (e.net) tagOf(e);
  pointer();
  if ((hudT -= dt) < 0) {
    hudT = 0.1;
    $("dash").style.visibility = mode == "far" && FL.on ? "hidden" : "";
    $("road").hidden = g.arena || mode == "far" || !(me.surf == "land" && abs(me.l) > HW + 14 || me.swim || me.pt > 5);
    if (g.hud) {
      const h = g.hud();
      $("place").textContent = h.big;
      $("lap").textContent = h.lab;
      $("time").textContent = h.time;
      $("gap").hidden = !h.gap || !$("road").hidden;
      if (h.gap) {
        $("gap").textContent = h.gap[0];
        $("gap").className = "chip " + (h.gap[1] ? "good" : "bad");
      }
      return;
    }
    const p = order.indexOf(me) + 1;
    $("place").innerHTML = ord(p) + " <span>of 6</span>";
    $("lap").textContent = laps > 1 ? `Lap ${clamp(me.lap + 1, 1, laps)} of ${laps}` : `${clamp(round(max(0, me.prog) / LEN * 100), 0, 100)}% done`;
    $("time").textContent = fmt(raceT);
    if (ghost && phase == "race") {
      const d = ghostTime(me.prog) - raceT;
      $("gap").hidden = me.prog < 20;
      $("gap").textContent = abs(d) < 0.05 ? "Level with your rival" : `${abs(d).toFixed(1)} s ${d > 0 ? "ahead of" : "behind"} the ghost`;
      $("gap").className = "chip " + (d > 0 ? "good" : "bad");
    } else $("gap").hidden = true;
  }
}
const dot = (x, y, e, r = 0) => {
  mc.beginPath();
  mc.arc(x, y, e == me ? 12 : 8, 0, 7);
  mc.fillStyle = e == me ? "#fff" : mode == "ball" ? TEAMC[e.team] : e.o.cloth;
  mc.fill();
  mc.lineWidth = e == me ? 6 : 3;
  mc.strokeStyle = e == me ? mode == "ball" ? TEAMC[e.team] : "#e0205c" : "#3a0b22";
  mc.stroke();
};
function arenaMap() {
  if (mode == "roof") return roofMap();
  const s = 2.5, c = cos(camYaw), n = sin(camYaw), P = (x, z) => {
    const dx = x - PO.x, dz = z - PO.z;
    return [134 - (dx * c - dz * n) * s * 0.95, 125 - (dx * n + dz * c) * s * 0.95];
  };
  mc.beginPath();
  for (const [a, b2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mc.lineTo(...P(PO.x + a * PO.hl, PO.z + b2 * PO.hw));
  mc.closePath();
  mc.fillStyle = "#7d8f3cd0";
  mc.fill();
  mc.lineWidth = 5;
  mc.strokeStyle = "#fff0d2";
  mc.stroke();
  if (mode == "ball") for (const t of [0, 1]) {
    mc.beginPath();
    const x = PO.x + (t ? -1 : 1) * PO.hl;
    mc.moveTo(...P(x, PO.z - GW));
    mc.lineTo(...P(x, PO.z + GW));
    mc.lineWidth = 11;
    mc.strokeStyle = TEAMC[1 - t] == TEAMC[me.team] ? TEAMC[me.team] : "#ffc531";
    mc.stroke();
  }
  for (const e of [...E].sort((a, b2) => (a == me) - (b2 == me))) if (!e.out) dot(...P(e.x, e.z), e);
  const b = mode == "ball" ? BL : HB.e;
  if (b) {
    const [x, y] = P(b.x, b.z);
    mc.beginPath();
    mc.arc(x, y, mode == "ball" ? 11 : 16, 0, 7);
    mc.lineWidth = 5;
    if (mode == "ball") {
      mc.fillStyle = "#ffc531";
      mc.fill();
      mc.strokeStyle = "#3a0b22";
    } else mc.strokeStyle = "#ff3f4e";
    mc.stroke();
  }
}
function pointer() {
  const t = phase == "race" && (mode == "ball" ? BL : mode == "bomb" && HB.e != me ? HB.e : null), p = $("ptr");
  if (!t || hypot(t.x - me.x, t.z - me.z) < 9) {
    p.style.opacity = 0;
    return;
  }
  _pv.set(t.x, t.y + 2, t.z).applyMatrix4(cam.matrixWorldInverse);
  const beh = _pv.z > -1, ang = atan2(_pv.x, -_pv.z);
  _pv.applyMatrix4(cam.projectionMatrix);
  const on = !beh && abs(_pv.x) < 0.92 && abs(_pv.y) < 0.9;
  p.style.opacity = on ? 0 : 1;
  if (on) return;
  const a = ang;
  const X_ = W / 2 + sin(a) * W * 0.4, Y_ = H / 2 - cos(a) * H * 0.27;
  p.style.transform = `translate(${X_.toFixed(1)}px,${Y_.toFixed(1)}px) rotate(${a.toFixed(3)}rad)`;
}
function roofMap() {
  const s = 4.6, c = cos(camYaw), n = sin(camYaw), P = (x, z) => {
    const dx = x - RF.x, dz = z - RF.z;
    return [134 - (dx * c - dz * n) * s, 125 - (dx * n + dz * c) * s];
  };
  for (const t of TILE) {
    if (t.s > 1) continue;
    const [x, y] = P(RF.x + t.x, RF.z + t.z);
    mc.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * PI / 3 + PI / 6 - camYaw;
      mc.lineTo(x + cos(a) * RF.R * s * 0.93, y + sin(a) * RF.R * s * 0.93);
    }
    mc.closePath();
    mc.fillStyle = t.s ? "#ff6a4a" : "#e9cfa8";
    mc.fill();
  }
  for (const e of [...E].sort((a, b) => (a == me) - (b == me))) if (!e.out) dot(...P(e.x, e.z), e);
}
const TAGS = {};
function tagOf(e) {
  let d = TAGS[e.id];
  if (!d) {
    d = TAGS[e.id] = document.createElement("div");
    d.className = "tag";
  }
  const hp = $(PADS.on ? "phud" : "hud");
  if (d.parentNode != hp) hp.append(d);
  d.textContent = e.name;
  _pv.set(e.x, e.y + 6.2 * tw.sc, e.z).project(cam);
  const on = _pv.z < 1 && hypot(e.x - me.x, e.z - me.z) < 140;
  d.style.opacity = on ? 1 : 0;
  if (on) d.style.transform = `translate(${((_pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${((0.5 - _pv.y * 0.5) * H).toFixed(1)}px) translate(-50%,-100%)`;
}
const rank = () => order.sort(GM[mode].sort);
const enc = (v) => b36(clamp((v + 480) / 960, 0, 1) * 1295, 2), dec = (s) => parseInt(s, 36) / 1295 * 960 - 480;
function code() {
  const P = stats.path, n = 40 * laps, T_ = me.done;
  let o = "";
  for (let k = 0; k < n; k++) {
    const u = k / (n - 1) * T_ / 0.4, i = min(P.length - 1, floor(u)), j = min(P.length - 1, i + 1), f = u - i;
    o += enc(lerp(P[i][0], P[j][0], clamp(f, 0, 1))) + enc(lerp(P[i][1], P[j][1], clamp(f, 0, 1)));
  }
  return `ride-${laps}${diffI}${pickI}-${seed.toString(36)}-${b36(T_ * 10, 3)}-${stats.tan}-${o}`;
}
function parse(h) {
  let m = /^#?ride-([13])([0-2])([0-2])-([0-9a-z]{1,5})-([0-9a-z]{3})-(\d{1,2})-((?:[0-9a-z]{160}){1,3})$/.exec(h || ""), old = null;
  if (!m) {
    old = /^#?beat-([13])([0-2])([0-2])-([0-9a-z]{1,5})-([0-9a-z]{3})-(\d{1,2})-([0-9a-z]{72})$/.exec(h || "");
    if (!old) return null;
    m = old;
  }
  const g = { laps: +m[1], d: +m[2], e: +m[3], seed: parseInt(m[4], 36), time: parseInt(m[5], 36) / 10, tan: +m[6], p: [] };
  if (!(g.seed < 99999 && g.time > 10)) return null;
  if (old) {
    const s = [], l = [];
    let a = 0;
    for (let k = 0; k < 24; k++) {
      a += parseInt(m[7].slice(k * 3, k * 3 + 2), 36) / 10;
      s.push(a);
      l.push((parseInt(m[7][k * 3 + 2], 36) - 17) / 1.5);
    }
    const D = g.laps * LEN / 24, n = 80 * g.laps;
    for (let k = 0; k < n; k++) {
      const t = k / (n - 1) * g.time;
      let q0 = -46, t0 = 0, l0 = l[0], c = 0;
      while (c < 23 && t > s[c]) {
        t0 = s[c];
        q0 = (c + 1) * D;
        l0 = l[c];
        c++;
      }
      const f = clamp((t - t0) / max(0.01, s[c] - t0), 0, 1), d = lerp(q0, (c + 1) * D, f), p = P3(floor(d / DS), lerp(l0, l[c], f));
      g.p.push([p[0], p[2]]);
    }
  } else {
    if (m[7].length != 160 * g.laps) return null;
    for (let k = 0; k < m[7].length; k += 4) g.p.push([dec(m[7].slice(k, k + 2)), dec(m[7].slice(k + 2, k + 4))]);
  }
  return g;
}
function ghostAt(t) {
  const P = ghost.p, n = P.length, u = clamp(t / ghost.time, 0, 1) * (n - 1), i = min(n - 2, floor(u)), f = u - i, a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(n - 1, i + 2)], h = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f);
  return [h(0), h(1)];
}
function ghostRun() {
  const e = { c: 0, x: 0, z: 0 }, o = [];
  const n = 240 * ghost.laps;
  for (let k = 0; k <= n; k++) {
    const t = k / n * ghost.time, p = ghostAt(t);
    e.x = p[0];
    e.z = p[1];
    progress(e);
    o.push([t, max(e.prog, o.length ? o[o.length - 1][1] : -1e9)]);
  }
  ghost.r = o;
}
function ghostTime(p) {
  const o = ghost.r;
  let a = 0, b = o.length - 1;
  if (p >= o[b][1]) return ghost.time;
  while (b - a > 1) {
    const m = a + b >> 1;
    o[m][1] <= p ? a = m : b = m;
  }
  return lerp(o[a][0], o[b][0], clamp((p - o[a][1]) / max(0.01, o[b][1] - o[a][1]), 0, 1));
}
function dare() {
  const own = SHARE, p = order.indexOf(me) + 1, u = own + "#" + code();
  return { u, text: `I rode ${me.name} ${laps > 1 ? "three laps" : "a lap"} through Rajasthan in ${fmt(me.done)}, finished ${ord(p)}, ${stats.tan ? `and got whacked by my own elephant ${stats.tan == 1 ? "once" : stats.tan + " times"}` : "with zero tantrums"}. Beat me: ${u}` };
}
async function challenge() {
  const d = dareNow(), b = $("dare");
  $("link").value = d.text;
  try {
    await navigator.clipboard.writeText(d.text);
    b.textContent = "Copied. Now paste it to a friend";
  } catch (e) {
    show("linkb", true);
    $("link").focus();
    $("link").select();
    b.textContent = "Copy the text below";
  }
  setTimeout(() => b.textContent = "Challenge a friend", 3500);
}
const SHEETS = ["menu", "games", "friends", "end", "pads"];
function go(p) {
  var _a;
  phase = p;
  show("attract", p == "attract");
  for (const k of SHEETS) show(k, p == k);
  show("wheel", p == "wheel");
  show("hud", ["race", "count"].includes(p) && !PADS.on);
  show("phud", ["race", "count"].includes(p) && PADS.on);
  show("paused", p == "pause");
  show("replay", p == "replay");
  show("clipbox", p == "replay" && CLIP.tall);
  if (p != "race") show("splash", false);
  if (p != "race" && p != "pause") (_a = PADS.off) == null ? void 0 : _a.call(PADS);
  size();
}
function applyGhost() {
  ghost = parse(location.hash);
  DARE = readDare(location.hash);
  if (ghost) {
    laps = ghost.laps;
    diffI = ghost.d;
    seed = ghost.seed;
  }
  $("sub").textContent = ghost ? `Someone rode ${STABLE[ghost.e].n} home in ${fmt(ghost.time)}${ghost.tan ? `, with ${ghost.tan} ${ghost.tan == 1 ? "tantrum" : "tantrums"} on the way` : ""}. Race their ghost.` : DARE ? dareSay(DARE) : "Quick, silly races and games. One elephant, one stick, and it hits back.";
  $("rideT").textContent = ghost ? "Beat that time" : DARE ? "Take it on" : POCKET ? "Play on this phone" : "Play on this computer";
  $("rideS").textContent = ghost || DARE ? "Selfie first, then ride" : POCKET ? "Alone or with friends on their own phones" : "Alone or with friends on their own screens";
}
function attract() {
  var _a;
  SHOW = null;
  NET.on && ((_a = NET.leave) == null ? void 0 : _a.call(NET));
  PADS.on && PADS.close();
  prepare({ k: "race", tw: "plain", seed: 0 });
  go("attract");
  orbit = 0;
  keyHelp();
}
function begin() {
  if (!ghost && !DARE) {
    audio();
    return NET.open();
  }
  selfieThen(() => {
    if (phase == "attract") begin2();
  });
}
async function selfieThen(f) {
  if (SELFIE.on) return;
  audio();
  const r = await SELFIE.ask();
  FACE3.take(r);
  f();
}
function begin2() {
  if (ghost) {
    audio();
    SHOW = null;
    return wheel({ k: "race", tw: "plain", seed: 0 }, 1);
  }
  if (DARE) return playDare();
  newShow();
}
function pause() {
  var _a;
  if (phase == "race" || phase == "count") {
    if (NET.on) return;
    resumeP = phase;
    go("pause");
    AC == null ? void 0 : AC.suspend();
    $("resume").focus();
  } else if (phase == "pause") {
    go(resumeP);
    AC == null ? void 0 : AC.resume();
    (_a = document.activeElement) == null ? void 0 : _a.blur();
  }
}
const NOTE = () => isTouch ? "Arrows steer, Skid takes tight corners, Whack makes it run. Trunk grabs, throws or uses what you carry. Hold Skid in the air to flop." : "<kbd>←</kbd> <kbd>→</kbd> steer <kbd>Space</kbd> whack, or spin in the air <kbd>↑</kbd> jump <kbd>↓</kbd> slow or skid, belly flop in the air <kbd>E</kbd> grab, throw, use what you carry <kbd>R</kbd> back to the road";
function keyHelp() {
  $("hint").textContent = HINT();
  document.body.classList.toggle("touch", isTouch);
  $("keys").innerHTML = NOTE();
  $("tasks").innerHTML = taskList();
  WARD.coinUp();
}
let W = 1, H = 1, ratio = min(devicePixelRatio || 1, isPhone ? 1.35 : 1.6);
function size() {
  W = innerWidth;
  H = innerHeight;
  if (!R) return;
  if (!gfx) ratio = sharp();
  else if (gfx == 1) ratio = DPR0;
  let w = max(2, round(W * ratio)), h = max(2, round(H * ratio));
  if (CLIP.tall) {
    w = 720;
    h = 1280;
  }
  const v_ = PADS.split && PADS.on && !INTRO.on() && ["race", "count", "pause"].includes(phase) ? PADS.layout(w, h) : { w, h };
  if (R.domElement.width != w || R.domElement.height != h || !post.main || post.smp != Q.v || post.w != v_.w || post.h != v_.h) {
    R.setPixelRatio(1);
    R.setSize(w, h, false);
    sizePost(v_.w, v_.h);
    post.smp = Q.v;
  }
  FX.m.uniforms.h.value = h * 0.5;
  cam.aspect = CLIP.tall ? 0.5625 : W / H;
  if (CLIP.tall) {
    W = 720;
    H = 1280;
  }
  if (SHEETS.includes(phase)) {
    W > 700 ? cam.setViewOffset(W, H, -min(230, W * 0.2), 0, W, H) : cam.setViewOffset(W, H, 0, H * 0.27, W, H);
  } else if (phase == "attract") cam.setViewOffset(W, H, W > 700 ? -W * 0.2 : 0, W > 700 ? H * 0.05 : H * 0.13, W, H);
  else if (W < H && !PADS.on && !CLIP.tall && ["race", "count", "pause"].includes(phase)) cam.setViewOffset(W, H, 0, H * 0.115, W, H);
  else cam.clearViewOffset();
  cam.updateProjectionMatrix();
}
function events(dt) {
  var _a;
  HERD.step(dt);
  if (!["race", "count", "end", "pause"].includes(phase)) return;
  if (raceT < 1) events.sd = 0;
  const want = stormOn && mode == "race" && (laps == 1 || me.lap == 1) && (events.sd || 0) < 5.5 ? DES[me.i] : 0;
  if (want > 0.3 && phase == "race") events.sd = (events.sd || 0) + dt;
  stormV = damp(stormV, phase == "race" ? want : 0, 1.3, dt);
  if (want > 0.3 && !events.s) {
    events.s = 1;
    toast("Sandstorm!", 1.3);
  }
  if (want < 0.05) events.s = 0;
  if (windG) windG.gain.value = stormV * 0.34;
  if (stormV > 0.1) for (let k = 0; k < (isPhone ? 1 : 3); k++) {
    const a = V(rd(26), random() * 7, rd(26));
    FX.emit(SMOKE, me.x + sin(camYaw) * 14 + a.x - 14, me.y + a.y, me.z + cos(camYaw) * 14 + a.z - 8, 24 + rd(5), rd(1), 15 + rd(5), 1.6 + random() * 2, 1.2, 1.1, "#d9a266", 0.32 * stormV);
  }
  if (layout.monkey && mode == "race" && !monk.done && phase == "race" && me.i > 262 && me.i < 300 && abs(me.l) < 16 && me.lap == 0 && me.tan <= 0 && !me.air) {
    monk.done = 1;
    monk.on = 8;
    monk.sh = 0;
    monk.last = 0;
    monk.t = 0;
    (_a = monk.m) != null ? _a : monk.m = (() => {
      const g = new T.Group(), b = beast("monkey");
      b.scale.setScalar(1.55);
      g.add(b);
      const s = stickMesh();
      s.position.set(0.12, 0.55, 0.5);
      s.rotation.set(-2.5, 0, 0.5);
      g.add(s);
      monk.b = b;
      return g;
    })();
    const r = M.elephant.bones[0][2];
    me.m.B.body.add(monk.m);
    monk.m.position.set(0, 3.38 - r[1], -1 - r[2]);
    monk.m.rotation.set(0, 0, 0);
    monk.m.visible = true;
    me.m.stick.visible = false;
    toast("A monkey stole your stick!", 1.6);
    for (let i = 0; i < 4; i++) tone(1100 + random() * 500, 1700, 0.07, 0.14, "square", i * 0.09, 1800);
  }
  if (monk.on > 0) {
    monk.on -= dt;
    monk.t += dt;
    const s = me.st > 0.35 ? 1 : me.st < -0.35 ? -1 : 0;
    if (s && s != monk.last) {
      monk.last = s;
      if (++monk.sh < 4) tone(900, 1500, 0.07, 0.12, "square", 0, 1600);
    }
    monk.m.position.y = 3.38 - M.elephant.bones[0][2][1] + abs(sin(tNow * 7)) * 0.16;
    monk.m.rotation.y = PI * 0.85 + sin(tNow * 5) * 0.4;
    monk.m.rotation.z = me.st * 0.35;
    if (monk.t > 1.8 && floor(monk.t * 1.2) != floor((monk.t - dt) * 1.2) && monk.sh < 4) toast("Shake it off: left, right, left!", 0.8);
    if (monk.sh >= 4 || monk.on <= 0) {
      monk.on = 0;
      me.m.stick.visible = true;
      monk.m.getWorldPosition(_v3);
      scene.attach(monk.m);
      monk.f = { x: _v3.x, y: _v3.y, z: _v3.z, vy: 9, t: 0, a: me.ph + PI * 0.7 };
      toast("Got it back!", 0.9);
      trumpet(0.18, 1.2, 0.4);
    }
  }
  if (monk.f) {
    const f = monk.f;
    f.t += dt;
    f.vy -= 20 * dt;
    f.y += f.vy * dt;
    f.x += sin(f.a) * 7 * dt;
    f.z += cos(f.a) * 7 * dt;
    monk.m.position.set(f.x, f.y, f.z);
    monk.m.rotation.x += dt * 7;
    if (f.t > 1.3) {
      monk.f = null;
      monk.m.visible = false;
    }
  }
  const home = mode == "race" && me.lap >= laps - 1 && me.i > 0.93 * N || phase == "end" && petalT > 0 && !GM[mode].arena;
  if (home && (events.c = (events.c || 0) - dt) < 0) {
    events.c = 0.22;
    const i = at(me.i + 14 + floor(random() * 24)), s = random() < 0.5 ? -1 : 1, p = P3(i, s * (HW + 2), 1.4), c = CLR[floor(random() * 6)];
    for (let k = 0; k < 9; k++) FX.emit(SMOKE, p[0], p[1] + k * 0.3, p[2], DZ[i] * s * (3 + random() * 3) + rd(1.5), 6 + k * 1.3, -DX[i] * s * (3 + random() * 3) + rd(1.5), 0.9, 3.6, 2.1, c, 0.7, 2.5, 0.9);
    if (AC) hiss(0.2, 0.14, 400, "lowpass");
  }
  petalT -= dt;
  if ((home || CT[me.i] > 0.6 && phase == "race") && random() < (home ? 0.9 : 0.25)) {
    const a = camYaw + rd(0.7), d = 8 + random() * 26;
    FX.emit(PETAL, me.x + sin(a) * d, me.y + 9 + random() * 6, me.z + cos(a) * d, rd(1), -1.2, rd(1), 0.13, 0, 5, random() < 0.6 ? "#ff8a10" : "#ffc51f", 1, 0.5, 0.6);
  }
}
function frame(raw) {
  var _a, _b;
  const dtR = min(raw, 0.05);
  if (phase == "replay") return replayFrame(dtR);
  const wantS = NET.on || PADS.on ? 1 : freeze && phase == "race" ? 0.38 : me && me.tan > 1.1 && me.tan < 2.25 && phase == "race" || BL.on && BL.goal > 1.7 && phase == "race" ? 0.42 : 1;
  slow = damp(slow, wantS, 7, dtR);
  const dt = phase == "pause" ? 0 : dtR * slow;
  tNow += dt;
  G.time.value = tNow;
  if (phase != "pause") {
    if (phase == "count") {
      countT -= dt;
      const n = Math.ceil((countT - 0.35) / 0.7);
      if (n < lastN && n < 4) {
        lastN = n;
        if (n > 0) {
          toast(n, 0.65);
          tone(440, 440, 0.16, 0.3, "square", 0, 900);
          dha(0, 1);
        } else {
          toast("Chalo! Go!", 1);
          tone(880, 880, 0.4, 0.3, "square", 0, 1200);
          cheer(2.4, 0.16);
          phase = "race";
        }
      }
    }
    if (phase == "wheel") wheelStep(dtR);
    if (phase == "race" && raceT < 7 && raceT + dt >= 7) show("how", false);
    if (phase == "race" || phase == "end") {
      const gm = GM[mode], bf = gm.brain || brain;
      raceT += dt;
      const n = dt > 0.022 ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const d = dt / n;
        for (const e of E) {
          if (e.net || NET.guest && e != me) {
            NET.follow(e, d);
            continue;
          }
          if (e.pad && !e.done && phase == "race" && !e.idle) {
            as(e, () => {
              const i = helpSteer(e, PADS.input(e), d);
              step(e, gm.ride ? gm.ride(i) : i, d);
            });
            continue;
          }
          if (e == me && !e.done && phase == "race") {
            const i = helpSteer(me, { steer: clamp((keys.r || 0) - (keys.l || 0) + touch.r - touch.l, -1, 1), brake: keys.d || touch.d }, d);
            i.jump = tap.j;
            i.trunk = tap.t;
            tap.j = tap.t = 0;
            step(e, gm.ride ? gm.ride(i) : i, d);
          } else step(e, e.idle ? IDLE : rivalMoves(e, bf.call(gm, e, d), d), d);
        }
        bump();
      }
      thrown(dt);
      stepLoose(dt);
      stepWaves(dt);
      stepPeels(dt);
      if (phase == "race") {
        (_a = gm.tick) == null ? void 0 : _a.call(gm, dt);
        stepBombs(dt);
        comboTick(dt);
        timers(dt);
        if (limT > 0 && !freeze) {
          const l = limT;
          if ((limT -= dt) <= 0) {
            limT = 0;
            if (!NET.guest || mode != "ball") closeRound("Time!");
            hiss(0.6, 0.3, 1800);
            dha(0, 1.4);
          } else if (l < 5.02 && Math.ceil(l) != Math.ceil(limT)) tone(660, 660, 0.09, 0.22, "square", 0, 1200);
        }
      }
      for (const e of E) {
        if (mode != "race") break;
        if (!e.done && e.lap >= laps && !e.net) {
          e.done = raceT;
          if (e.pad) {
            rank();
            const p = order.indexOf(e);
            PADS.toast(e, p ? `${ord(p + 1)} place` : "You won!", 2);
            cheer(1.6, 0.16);
            if (PADS.hum().every((e2) => e2.done)) closeRound();
            else if (limT <= 0) limT = 22;
          } else if (e == me) {
            rank();
            const p = order.indexOf(e);
            closeRound(p ? `${ord(p + 1)} place` : "You won!");
            cheer(2, 0.2);
          }
        } else if (e == me && e.lap != e.pl && phase == "race") {
          if (e.lap > 0 && e.lap > (e.pl || 0)) {
            toast(e.lap == laps - 1 ? "Final lap!" : "Lap " + (e.lap + 1), 1.3);
            tone(660, 990, 0.3, 0.25, "triangle");
          }
          e.pl = e.lap;
        }
        if (e.done && phase == "end") {
          e.sk = 0.55;
          e.temper = 0;
          e.item = null;
        }
      }
      stepPieces(min(dt, 0.034), E.filter((e) => !e.idle));
      stepCloth(dt, E.filter((e) => !e.out || e.air));
      DEB.tick(dt);
      stepPeople(dt, E);
      if (!freeze && phase == "race") rank();
      const back = mode == "race" && abs(me.l) < HW + 2 && me.surf == "road" && cos(me.ph - yaw(me.i)) < -0.3 && me.v > 4 && me.tan <= 0;
      wrongT = back ? wrongT + dt : 0;
      if (wrongT > 1) {
        toast("Wrong way", 1);
        wrongT = -0.4;
      }
      for (const l of [layout.food, layout.items]) for (const f of l) {
        if (f.off > 0) f.off -= dt;
        f.m.visible = f.off <= 0;
        f.m.rotation.y += dt * (l == layout.food ? 1.8 : 0.7);
        f.m.position.y = f.y + 0.16 * sin(tNow * 2.6 + f.i);
      }
      clouds = clouds.filter((c) => (c.t -= dt) > 0);
      for (const c of clouds) if (random() < 0.9) FX.emit(SMOKE, c.x + rd(3), c.y + 0.6 + random() * 2.4, c.z + rd(3), rd(1.5), 0.6, rd(1.5), 1.9, 1.3, 1.3, random() < 0.6 ? c.c : c.c2, 0.62);
    }
    for (const e of E) {
      animate(e, dt);
      if (e.hold) carry(e, dt);
    }
    if (mode == "far") drawFly(dt);
    events(dt);
    if (phase == "race") {
      RP.rec(dt);
      if (freeze && (endT -= dtR) <= 0) {
        toEnd();
        if (phase == "replay") return replayFrame(dtR);
      }
    }
    NET.tick(dtR);
    PADS.tick(dtR);
    if (ghost && (ghostE == null ? void 0 : ghostE.g.visible)) {
      const p = ghostAt(raceT), o = ghostAt(raceT + 0.12), f = floorAt(p[0], p[1], ((_b = ghostE.y) != null ? _b : terrain(p[0], p[1])) + 0.6).h, k = hypot(p[0] - LK.x, p[1] - LK.z) < LK.r + 40 ? max(f, WY - 2.3) : f;
      ghostE.y = ghostE.y == null || abs(ghostE.y - k) > 9 ? k : damp(ghostE.y, k, 8, dt);
      if (hypot(o[0] - p[0], o[1] - p[1]) > 0.1) ghostE.g.rotation.y = atan2(o[0] - p[0], o[1] - p[1]);
      ghostE.g.position.set(p[0], ghostE.y, p[1]);
      ghostE.gait += dt * (phase == "race" ? 11 : 0);
      pose(ghostE, { v: phase == "race" ? 27 : 0, gait: ghostE.gait, t: tNow, st: 0, pit: 0, whT: 9 }, dt);
    }
    for (const p of world.pea) {
      const d = (p.g.position.x - me.x) ** 2 + (p.g.position.z - me.z) ** 2;
      if (phase == "race" && p.t > 8 && d < 170) {
        p.t = 0;
        tone(900, 1500, 0.25, 0.1, "sawtooth", 0, 1700);
        tone(1400, 800, 0.4, 0.1, "sawtooth", 0.22, 1700);
        for (let k = 0; k < 8; k++) FX.emit(PETAL, p.g.position.x, p.g.position.y + 1.3, p.g.position.z, rd(5), 3 + random() * 3, rd(5), 0.2, 0, 1.6, k % 2 ? "#0fa08a" : "#1a5ac0", 1, 4);
      }
      if (p.t < 8) {
        p.t += dt;
        const u = min(1, p.t / 1.1);
        p.g.position.y = p.p.y + sin(u * PI) * 3.2 + (u < 1 ? 0.3 * abs(sin(p.t * 24)) : 0);
        p.g.rotation.y += dt * (u < 1 ? 3 : 0);
        p.f.scale.set(1 - 0.55 * sin(u * PI), 1 - 0.3 * sin(u * PI), 1);
      } else p.f.rotation.z = 0.05 * sin(tNow * 2 + p.i);
    }
    crowdLod(dtR);
    world.up.forEach((f) => f(tNow));
    FX.tick(dt);
    bits.tick(dt);
    music(phase == "race" && (limT > 0 && limT < 14 || mode == "bomb" && HB.t < 4 || mode == "race" && me.lap >= laps - 1 && (laps > 1 || me.i > N * 0.6)), ["race", "count", "end", "wheel"].includes(phase));
    starT += dtR;
    if (starT < 0.55) {
      const rv = starK == "rev", z = rv ? 1.05 : 1, s = (starT < 0.08 ? starT / 0.08 * 3.1 : 3.1 - (starT - 0.08) * 1.6) * (W < 640 ? 0.85 : 1) * z, k = rv ? 0 : 2.5;
      star.position.set(me.x - sin(me.th) * (rv ? -0.5 : 1.6) - cos(me.th) * k, me.y + (rv ? 5.6 : 4.4) + starT * 2, me.z - cos(me.th) * (rv ? -0.5 : 1.6) + sin(me.th) * k);
      const sd = clamp(star.position.distanceTo(cam.position) / 11, 0.25, 1);
      star.scale.set(s * sd, s * sd, 1);
      star.material.opacity = 1 - smooth(0.32, 0.55, starT);
    } else star.visible = false;
  }
  if (INTRO.on()) {
    INTRO.shot(dtR);
    cam.clearViewOffset();
    if (abs(cam.fov - fov) > 0.02) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    cam.aspect = CLIP.tall ? 0.5625 : W / H;
    cam.updateProjectionMatrix();
    DOF.ex = damp(DOF.ex, tw.night ? 1.55 : tw.rain ? 1.3 : 1, 3, dtR);
    sceneFrame(dt, INTRO.e || me);
    introWas = 1;
    return;
  }
  if (introWas) {
    introWas = 0;
    size();
    $("pmsg").classList.remove("on");
    $("toast").classList.remove("on");
  }
  if (PADS.on && ["race", "count", "pause"].includes(phase) && mode != "far") {
    if (PADS.split) {
      G.storm.value = 0;
      return;
    }
    return PADS.cam(dtR);
  }
  camView(dtR, dt);
}
function lookAside() {
  const t = me.out || me.tan > 0 ? null : mode == "ball" ? BL.on && !BL.goal ? BL : null : mode == "bomb" ? HB.e == me ? E.reduce((b, o) => o == me || o.out ? b : !b || near2(o, me) < near2(b, me) ? o : b, null) : HB.e : null;
  if (!t) return me.la = (me.la || 0) * 0.95;
  const d = hypot(t.x - me.x, t.z - me.z), w = d < 4 ? 0 : smooth(4, 11, d) * (mode == "ball" ? 0.95 : 0.6), m = mode == "ball" ? 1.9 : 1.35, a = clamp(wrap(atan2(t.x - me.x, t.z - me.z) - me.ph), -m, m);
  return me.la = lerp(me.la || 0, a * w, 0.09);
}
let introWas = 0, introCls = false;
const FPS_ = /[?&]fps\b/.test(location.search);
let fE = null, fA = [], fL = 0;
function fpsShow(raw) {
  const n = performance.now();
  if (fL) fA.push(n - fL);
  fL = n;
  if (fA.length < 60) return;
  const a = [...fA].sort((x, y) => x - y), m = a.reduce((x, y) => x + y, 0) / a.length;
  fA = [];
  fE != null ? fE : fE = document.body.appendChild(Object.assign(document.createElement("div"), { style: "position:fixed;left:50%;top:4px;transform:translateX(-50%);z-index:9;background:#000c;color:#fff;font:14px monospace;padding:3px 9px;border-radius:8px;pointer-events:none" }));
  fE.textContent = `${(1e3 / m).toFixed(0)} fps, worst ${a[a.length - 1].toFixed(0)} ms, step ${PACE.lv}, ${R.domElement.width}x${R.domElement.height}`;
}
function camView(dtR, dt) {
  const port = W < H, race_ = ["race", "count", "pause"].includes(phase);
  cine = damp(cine, me.tan > 0.35 && phase == "race" ? 1 : 0, me.tan > 0.35 ? 6 : 3.2, dtR);
  if (!race_) {
    orbit += dtR * (calm ? 0 : 1);
    const at_ = phase == "attract" || phase == "wheel", end_ = phase == "end" && !me.out, a = me.th + (end_ ? 0.42 * sin(orbit * 0.3) : phase == "end" ? orbit * 0.22 + 2.6 : 0.5 + 0.34 * sin(orbit * 0.16)), r = (at_ ? port ? 11.5 : 8.6 : end_ ? port ? 8.6 : 7.4 : port ? 14 : 10.8) * max(0.62, tw.sc ** 0.8), y = at_ ? 2.4 + 0.5 * sin(orbit * 0.11) : end_ ? 4.9 * max(0.6, tw.sc) : phase == "end" ? 3.6 : 2.9;
    cam.position.set(me.x + sin(a) * r, me.y + y, me.z + cos(a) * r);
    clearView(r);
    cam.position.y = max(cam.position.y, floorAt(cam.position.x, cam.position.z, me.y + 1).h + 1.2);
    cam.lookAt(me.x, me.y + (at_ ? 3.1 : end_ ? 4.1 : 2.7) * max(0.6, tw.sc ** 0.7), me.z);
    fov = port ? 54 : at_ ? 46 : 44;
  } else if (mode == "far" && FL.on) flyCam(dtR, port);
  else {
    camYaw += wrap(me.ph + lookAside() - camYaw) * (1 - exp(-(GM[mode].arena ? 4.2 : 5.2) * dt));
    under = damp(under, me.roof < 90 ? 1 : 0, me.roof < 90 ? 9 : 4, dtR);
    const zs = tw.sc < 1 ? 0.72 : tw.sc > 1 ? 1.5 : 1, ar = GM[mode].arena ? 1 : 0, D = zs * lerp((port ? 13.6 : 11.6) + ar * 2.2 + (me.boost > 0 ? 0.7 : 0) + (me.air ? min(3, me.airT * 3) : 0), port ? 10 : 8.6, under), hy = zs * lerp((port ? 8 : 7) + ar * 3, 3.9, under);
    camY = camY == null || phase == "count" ? me.y : damp(camY, me.y, me.air ? 5 : 9, dt);
    shake = max(0, shake - dtR * 2.2);
    const k = calm ? 0 : shake * shake * 0.7;
    const bx = me.x - sin(camYaw) * D, bz = me.z - cos(camYaw) * D, ca = me.th + 1.15 + (2.9 - max(0, me.tan)) * 0.35, cr = port ? 13 : 9.5, c = smooth(0, 1, cine);
    cam.position.set(lerp(bx, me.x + sin(ca) * cr, c), lerp(camY + hy, me.y + 3.4, c), lerp(bz, me.z + cos(ca) * cr, c));
    if (phase == "count") {
      const s = smooth(INTRO.N3, INTRO.N3 - 1.15, countT), a = me.th + PI * s * 0.999, r = lerp(5.2, D, s);
      cam.position.set(me.x + sin(a) * r, lerp(me.y + 5.3 * tw.sc, camY + hy, s), me.z + cos(a) * r);
    }
    clearView(D);
    cam.position.x += rd(k);
    cam.position.y += rd(k);
    cam.position.z += rd(k);
    let ao = 0;
    const f0 = floorAt(cam.position.x, cam.position.z, me.y + 2);
    if (GM[mode].arena && abs(cam.position.z - PO.z) < GW + 4) {
      const o = max(0, abs(cam.position.x - PO.x) - PO.hl + 1.2);
      ao = o;
      cam.position.x -= Math.sign(cam.position.x - PO.x) * o;
      cam.position.y += o * 0.62;
    }
    cam.position.y = max(cam.position.y, f0.h + 1.5, terrain(cam.position.x, cam.position.z) + 1.5);
    if (me.roof < 90) cam.position.y = min(cam.position.y, me.roof - 0.6);
    const lk = lerp(9, 7, under) * (1 - min(0.8, ao / 10));
    cam.lookAt(lerp(me.x + sin(camYaw) * lk, me.x, c), lerp(camY + zs * lerp(port ? 2.9 : 2.7, 2.9, under), me.y + 4.3, c), lerp(me.z + cos(camYaw) * lk, me.z, c));
    if (phase == "count") {
      const s = smooth(INTRO.N3, INTRO.N3 - 1.15, countT);
      cam.lookAt(me.x + sin(camYaw) * lk * s, lerp(me.y + 4.7 * tw.sc, camY + zs * (port ? 2.9 : 2.7), s), me.z + cos(camYaw) * lk * s);
    }
    fov = damp(fov, lerp((port ? 72 : 60) + (calm ? 0 : clamp(me.v - 22, 0, 18) * 0.8) + under * 5, port ? 62 : 50, c), 5, dtR);
    if (phase == "race" || phase == "count") hud(dtR);
  }
  const dist = hypot(cam.position.x - me.x, cam.position.z - me.z);
  DOF.fo = max(3, dist - 0.6);
  DOF.am = race_ ? cine * 4.2 : phase == "attract" ? 5.5 : 4.5;
  DOF.ex = damp(DOF.ex, ((CT[me.i] > 0.5 && abs(me.l) < 40 ? 1.16 : 1) + under * 0.35) * (tw.night ? 1.55 : tw.rain ? 1.3 : 1), 1.6, dtR);
  if (abs(cam.fov - fov) > 0.02) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  cam.updateMatrixWorld();
  G.storm.value = damp(G.storm.value, stormV, 4, dtR);
  const sv = G.storm.value;
  light(PADS.split && PADS.vi ? 0 : dt, sv);
  placeSuns(me.x, me.y, me.z, race_ ? sin(camYaw) : 0, race_ ? cos(camYaw) : 0);
  sweep(me.x, me.z, race_ ? sin(camYaw) : 0, race_ ? cos(camYaw) : 0);
  E.forEach((e, k) => G.feet.value[k].set(e.x, e.y, e.z, e.air ? 0 : 2.5));
  world.sky.position.copy(cam.position);
  flash = calm ? 0 : clamp((me.v - 26) / 12, 0, 1) * (phase == "race" ? 1 : 0) * (1 - cine);
}
const IDLE = { steer: 0, brake: 0 };
function flyCam(dt, port) {
  var _a;
  const F = FL, sp = hypot(F.vx, F.vz), land = F.on == 2;
  fc_ = min(1, fc_ + dt * 1.6);
  if (sp > 4) F.cy = ((_a = F.cy) != null ? _a : 0) + wrap(atan2(F.vx, F.vz) - F.cy) * (1 - exp(-4 * dt));
  else if (land) F.cy += dt * 0.5;
  shake = max(0, shake - dt * 2.2);
  const D = (port ? 10.5 : 8.6) - (land ? 1.5 : 0), k = calm ? 0 : shake * shake * 0.5, tx = F.x - sin(F.cy) * D, ty = F.y + (land ? 2.4 : 3.4), tz = F.z - cos(F.cy) * D, s = smooth(0, 1, fc_);
  cam.position.set(lerp(cam.position.x, tx, s ** 0.6 * (1 - exp(-14 * dt))), lerp(cam.position.y, ty, 1 - exp(-9 * dt)), lerp(cam.position.z, tz, s ** 0.6 * (1 - exp(-14 * dt))));
  const h = roofAt(cam.position.x, cam.position.z, F.y + 3);
  cam.position.y = max(cam.position.y, h + 1.1);
  cam.position.x += rd(k);
  cam.position.y += rd(k);
  cam.lookAt(F.x + sin(F.cy) * 4, F.y + 0.7, F.z + cos(F.cy) * 4);
  fov = damp(fov, (port ? 68 : 58) + min(14, sp * 0.3), 5, dt);
  hud(dt);
}
function replayFrame(dtR) {
  NET.tick(dtR);
  PADS.tick(dtR);
  if (phase != "replay") return;
  const dt = RP.on ? RP.step(dtR) : 0;
  tNow += dt;
  G.time.value = tNow;
  if (phase != "replay") return;
  world.up.forEach((f) => f(tNow));
  FX.tick(dt);
  bits.tick(dt);
  star.visible = false;
  floP.v = 0;
  music(false, true);
  if (!RP.on) {
    sceneFrame(dt, me);
    return;
  }
  const sub = RP.camera(CLIP.tall || W < H);
  fov = damp(fov, CLIP.tall || W < H ? 52 : 44, 6, dtR);
  if (abs(cam.fov - fov) > 0.02) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  DOF.fo = max(3, hypot(cam.position.x - sub.x, cam.position.z - sub.z) - 0.6);
  DOF.am = 4;
  sceneFrame(dt, sub);
}
function sceneFrame(dt, s) {
  cam.updateMatrixWorld();
  light(dt, G.storm.value);
  placeSuns(s.x, s.y, s.z, 0, 0);
  sweep(s.x, s.z, 0, 0);
  E.forEach((e, k) => k < 7 && G.feet.value[k].set(e.x, e.y, e.z, e.air ? 0 : 2.5));
  world.sky.position.copy(cam.position);
  flash = 0;
}
let under = 0;
const vsave = (e) => {
  e.vs = { sh: shake, ci: cine, cy: camYaw, y: camY, fv: fov, un: under, st: stats, lc: lastC, wt: wrongT };
}, vload = (e) => {
  var _a;
  const v = (_a = e.vs) != null ? _a : e.vs = { sh: 0, ci: 0, cy: e.th, y: null, fv: 60, un: 0, st: { tan: 0, smash: 0, perf: 0, trick: 0, path: [], cuts: {} }, lc: 0, wt: 0 };
  me = e;
  shake = v.sh;
  cine = v.ci;
  camYaw = v.cy;
  camY = v.y;
  fov = v.fv;
  under = v.un;
  stats = v.st;
  lastC = v.lc;
  wrongT = v.wt;
};
function clearView(D, me_ = me) {
  const me2 = me_;
  if (GM[mode].arena) return;
  const p = cam.position, n = 10;
  for (let k = 3; k <= n; k++) {
    const t = k / n, x = lerp(me2.x, p.x, t), z = lerp(me2.z, p.z, t), y = lerp(me2.y + 3, p.y, t);
    const h = resolve(x, z, y - 1.3, 0.55, 1);
    if (h.n && !["pole", "tree", "palm", "rock"].includes(h.k)) {
      const u = max(0.28, (k - 1) / n);
      p.x = lerp(me2.x, p.x, u);
      p.z = lerp(me2.z, p.z, u);
      p.y = lerp(me2.y + 4.6, p.y, u);
      return;
    }
  }
}
let last = 0, gfx = store.get("gfx", 0);
const DPR0 = min(devicePixelRatio || 1, isPhone ? 1.35 : 1.6), LADDER = isPhone ? [[2, 1], [1, 1], [1, 0.85], [1, 0.72], [0, 0.72], [0, 0.6]] : [[3, 1], [2, 1], [2, 0.86], [1, 0.86], [1, 0.72], [0, 0.7], [0, 0.55]];
const PACE = { lv: gfx ? 0 : isPhone ? max(1, store.get("lv", 1) - 1) : max(0, store.get("lv", 0) - 1), hz: [], p: 1 / 60, skip: 1, n: 0, err: 0, t: 0, c: 0, calmT: 0, no: {}, hold: 1.5, bad: 0, ph: "" };
const sharp = () => max(0.5, min(min(DPR0, sqrt((isPhone ? 11e5 : 26e5) / max(1, innerWidth * innerHeight))) * LADDER[PACE.lv][1], window.BIG ? isPhone ? 1 : 1.5 : 9));
function setLevel(l) {
  l = clamp(l, 0, LADDER.length - 1);
  PACE.lv = l;
  const [q2] = LADDER[l];
  if (Q.v != q2) setQ(q2);
  else size();
  PACE.hold = 1.2;
  PACE.t = PACE.c = 0;
  store.set("lv", l);
}
function pace(raw) {
  if (PACE.hz.length < 90) {
    if (raw > 2e-3 && raw < 0.05) PACE.hz.push(raw);
    if (PACE.hz.length == 90) {
      const a = [...PACE.hz].sort((x, y) => x - y), m = a[18];
      PACE.p = [1 / 144, 1 / 120, 1 / 90, 1 / 75, 1 / 60].reduce((b, x) => abs(x - m) < abs(b - m) ? x : b, 1 / 60);
      PACE.skip = PACE.p < 1 / 100 ? 2 : 1;
    }
  }
  const beat = PACE.p * PACE.skip;
  if (gfx || document.hidden || !(window.BIG || document.hasFocus()) || hiBusy || raw > 0.3) return;
  if (PACE.ph != phase) {
    PACE.ph = phase;
    PACE.hold = max(PACE.hold, 0.8);
  }
  if ((PACE.hold -= raw) > 0) return;
  if (phase == "wheel" || phase == "replay" || CLIP.busy) return;
  PACE.t += raw;
  PACE.c++;
  if (PACE.t < 1) return;
  const f = PACE.t / PACE.c / beat;
  PACE.t = PACE.c = 0;
  if (f > 1.12) {
    PACE.calmT = 0;
    if (++PACE.bad >= (f > 1.45 ? 1 : 2)) {
      PACE.bad = 0;
      PACE.no[PACE.lv] = 1;
      if (PACE.lv < LADDER.length - 1) setLevel(PACE.lv + (f > 1.9 ? 2 : 1));
    }
  } else {
    PACE.bad = 0;
    if (++PACE.calmT > 3 && PACE.lv > 0 && !PACE.no[PACE.lv - 1] && (phase == "attract" || phase == "end")) {
      PACE.calmT = 0;
      setLevel(PACE.lv - 1);
    }
  }
}
const setQ = (v) => {
  Q.v = v;
  suns.forEach((l, k) => {
    var _a;
    const z = v > 0 ? isPhone ? 1024 : 2048 : 1024;
    if (l.shadow.mapSize.x != z) {
      l.shadow.mapSize.setScalar(z);
      (_a = l.shadow.map) == null ? void 0 : _a.dispose();
      l.shadow.map = null;
    }
  });
  farN = 0;
  size();
};
function loop(t) {
  requestAnimationFrame(loop);
  let raw = (t - last) / 1e3;
  if (raw <= 0) return;
  if (PACE.hz.length >= 90 && PACE.skip > 1 && raw < PACE.p * (PACE.skip - 0.5)) return;
  last = t;
  pace(raw);
  {
    const b = PACE.p * PACE.skip, n = max(1, round((raw + PACE.err) / b)), s = raw < 0.2 ? n * b : raw;
    PACE.err = clamp(PACE.err + raw - s, -b, b);
    raw = s;
  }
  const io = INTRO.on();
  frame(raw);
  if (io != INTRO.on()) size();
  if (introCls != INTRO.on()) {
    introCls = INTRO.on();
    document.body.classList.toggle("intro", introCls);
  }
  if (PADS.split && !INTRO.on() && ["race", "count", "pause"].includes(phase) && PADS.on) PADS.draw(min(raw, 0.05));
  else render(PADS.on ? 0 : flash * 0.14);
  MUG.draw(min(raw, 0.05));
  if (FPS_) fpsShow(raw);
  if (window.BIG) CAST.paint();
  CLIP.paint(raw);
}
const KM = { ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r" };
addEventListener("keydown", (e) => {
  var _a, _b;
  if (e.metaKey || e.ctrlKey || e.altKey || SELFIE.on) return;
  if (phase == "attract") {
    if (e.key == "Tab" || e.key == "Escape" || ((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "button")) && (e.key == "Enter" || e.key == " ")) return;
    if (e.key.length == 1 || e.key == "Enter" || KM[e.code]) {
      e.preventDefault();
      begin();
    }
    return;
  }
  if (phase == "pads") {
    if (e.code == "KeyK" && !e.repeat) PADS.kb();
    if (e.key == "Escape") $("pback").click();
    return;
  }
  if (phase == "wheel" || phase == "replay") {
    if (e.repeat || CLIP.busy) return;
    if (e.key == " " || e.key == "Enter" || e.key == "Escape" && !BRIEF.on) {
      e.preventDefault();
      skipNow(e);
    }
    return;
  }
  if (phase == "end" && CARD && !CARD.got && "123".includes(e.key) && tNow - endAt > 0.3) {
    pickCard(CARD.l[+e.key - 1]);
    return;
  }
  if (phase == "end" && e.key == " " && e.target == document.body) {
    e.preventDefault();
    return;
  }
  if (e.code == "KeyP" || e.code == "Escape") {
    if (!e.repeat) pause();
    return;
  }
  if (e.code == "KeyM" && phase != "end") {
    $("mute").click();
    return;
  }
  if (phase != "race" && phase != "count") return;
  if (KM[e.code]) {
    keys[KM[e.code]] = 1;
    e.preventDefault();
  }
  if (PADS.on && (e.code == "KeyJ" || e.code == "KeyF") && !e.repeat) keys.sp2 = 1;
  if (e.code == "Space") {
    e.preventDefault();
    if (!e.repeat && phase == "race") {
      if (PADS.on) {
        const b = PADS.list.find((p) => p.id == "kb");
        if (b) b.wq = 1;
      } else whack(me);
    }
  }
  if (e.code == "KeyR" && !e.repeat && phase == "race") respawn(me);
  if ((e.code == "KeyE" || e.key == "Shift" || e.code == "KeyX") && !e.repeat && phase == "race") tap.t = 1;
  if ((e.code == "ArrowUp" || e.code == "KeyW" || e.code == "KeyJ") && !e.repeat && phase == "race") tap.j = 1;
});
addEventListener("keyup", (e) => {
  if (KM[e.code]) keys[KM[e.code]] = 0;
  if (e.code == "Space" && (phase == "race" || phase == "count")) e.preventDefault();
});
for (const [b, k] of [["tl", "l"], ["tr", "r"], ["ts", "d"]]) {
  const B = $(b);
  B.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    B.setPointerCapture(e.pointerId);
    touch[k] = 1;
  });
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) B.addEventListener(n, () => touch[k] = 0);
}
$("tw").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (phase == "race") whack(me);
});
for (const b of ["tu", "slot"]) $(b).addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (phase == "race") tap.t = 1;
});
$("tj").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (phase == "race") tap.j = 1;
});
const skipNow = (e) => {
  if (phase == "wheel" && BRIEF.on) {
    if ((e == null ? void 0 : e.type) != "pointerdown") BRIEF.ready();
    return;
  }
  if (phase == "wheel" && WH && !NET.on) WH.skip = 1;
  else if (phase == "replay" && !CLIP.busy) RP.skip();
};
for (const b of ["wheel", "replay"]) $(b).addEventListener("pointerdown", skipNow);
addEventListener("contextmenu", (e) => {
  if (phase == "race") e.preventDefault();
});
addEventListener("touchstart", () => {
  if (!isTouch) {
    isTouch = true;
    keyHelp();
    icon();
  }
}, { passive: true });
addEventListener("resize", () => size());
const letGo = () => {
  for (const k in keys) keys[k] = 0;
  touch.l = touch.r = touch.d = 0;
  if ((phase == "race" || phase == "count") && !NET.on) pause();
};
addEventListener("blur", letGo);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) letGo();
});
addEventListener("hashchange", () => {
  if (/^#pad(-|$)/.test(location.hash)) {
    location.reload();
    return;
  }
  if (SELFIE.on) return;
  if (["attract", "menu", "end", "games"].includes(phase) && NET.hash()) return;
  if (["attract", "menu", "end"].includes(phase)) {
    ghostE && scene.remove(ghostE.g);
    ghostE = null;
    applyGhost();
    attract();
  }
});
function drawPick() {
  $("pick").innerHTML = STABLE.map((e, i) => {
    const o = !e.c || WARD.own.includes("e" + i);
    return `<label class="${o ? "" : "lock"}"><input type="radio" name="e" id="e${i}" value="${i}"${i == pickI ? " checked" : ""}><span><b>${e.n}</b>${o ? "" : `<em>${e.c}</em>`}<small>${e.t}</small></span><span class="st">${["Speed", "Calm", "Turning"].map((k, j) => `<span>${k}</span><i style="--v:${e.s[j]}%"></i>`).join("")}</span></label>`;
  }).join("");
}
if (STABLE[pickI].c && !WARD.own.includes("e" + pickI)) pickI = 1;
drawPick();
let gameK = "any", twK = "any";
function drawGames() {
  $("gpick").innerHTML = [["any", "Mela", "Four games picked by the wheel, with a power to choose between them"], ...ORDER.map((k) => [k, GM[k].n, GM[k].s])].map(([k, n, t]) => `<label><input type="radio" name="gk" value="${k}"${k == gameK ? " checked" : ""}><span><b>${n}</b><small>${t}</small></span></label>`).join("");
  const l = gameK == "any" ? [] : ["any", ...GM[gameK].tw];
  $("twf").hidden = !l.length;
  if (!l.includes(twK)) twK = "any";
  $("tpick").innerHTML = l.map((k) => `<label><input type="radio" name="tk" value="${k}"${k == twK ? " checked" : ""}>${k == "any" ? "Surprise me" : TWISTS[k].n}</label>`).join("");
  $("lapf").hidden = gameK != "race";
  const b = gameK == "race" ? store.get(`best${laps}${diffI}`, 0) : gameK == "any" ? 0 : store.get("top." + gameK, 0);
  $("best").textContent = b ? gameK == "race" ? `Your best here: ${fmt(b)}` : gameK == "bill" ? `Your worst bill: ${money(b)}` : gameK == "far" ? `Your longest throw: ${b.toFixed(0)} m` : "" : "";
}
const sync = () => {
  $("l" + laps).checked = true;
  $("d" + diffI).checked = true;
  $("g" + gfx).checked = true;
  keyHelp();
};
$("pick").addEventListener("change", (e) => {
  const i = +e.target.value, s = STABLE[i];
  if (s.c && !WARD.own.includes("e" + i)) {
    if (WARD.coins < s.c) {
      WARD.said(`${s.n} costs ${s.c} coins. You need ${s.c - WARD.coins} more`);
      drawPick();
      return;
    }
    WARD.coins -= s.c;
    WARD.own.push("e" + i);
    WARD.save();
    WARD.said(s.n + " is yours");
    trumpet(0.3, 1.1, 1);
  } else WARD.said("");
  pickI = i;
  store.set("pick", pickI);
  lineup();
  drawPick();
  WARD.draw();
  $("e" + i).focus();
});
$("ward").addEventListener("click", (e) => {
  var _a;
  const b = e.target.closest("[data-i]");
  if (b) {
    const i = b.dataset.i;
    WARD.tap(i);
    (_a = $("ward").querySelector(`[data-i="${i}"]`)) == null ? void 0 : _a.focus();
  }
});
$("gpick").addEventListener("change", (e) => {
  gameK = e.target.value;
  drawGames();
  $("gpick").querySelector(":checked").focus();
});
$("tpick").addEventListener("change", (e) => twK = e.target.value);
$("laps").addEventListener("change", (e) => {
  laps = +e.target.value;
  store.set("laps", laps);
  if (ghost && ghost.laps != laps) ghost = null;
  drawGames();
});
$("diff").addEventListener("change", (e) => {
  diffI = +e.target.value;
  store.set("diff", diffI);
  drawGames();
});
$("gfx").addEventListener("change", (e) => {
  gfx = +e.target.value;
  store.set("gfx", gfx);
  if (gfx == 2) {
    ratio = 0.8;
    setQ(1);
  } else setLevel(isPhone && !gfx ? 1 : 0);
});
muted = store.get("mute", false);
const ml = () => $("mute").textContent = muted ? "Sound off" : "Sound on";
ml();
$("mute").onclick = () => {
  muted = !muted;
  store.set("mute", muted);
  if (out) out.gain.value = muted ? 0 : 0.72;
  ml();
  $("mute").blur();
};
$("pause").onclick = $("resume").onclick = pause;
$("road").onclick = () => {
  if (phase == "race") respawn(me);
  $("road").blur();
};
$("quit").onclick = $("quit2").onclick = () => {
  AC == null ? void 0 : AC.resume();
  attract();
};
$("ride").onclick = begin;
$("go").onclick = () => selfieThen(() => {
  if (phase == "games") gameK == "any" ? newShow() : single(gameK, twK);
});
$("next").onclick = onward;
$("cardl").addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]");
  if (b) pickCard(b.dataset.k);
});
$("again2").onclick = () => {
  audio();
  CLIP.forget();
  $("rl").textContent = clipText(RP.clip);
  if (RP.begin(() => {
    if (phase == "replay") go("end");
  })) go("replay");
};
$("stable").onclick = () => {
  go("menu");
  drawPick();
  WARD.draw();
  keyHelp();
};
$("pickg").onclick = () => {
  go("games");
  sync();
  drawGames();
};
for (const b of ["back", "back2"]) $(b).onclick = () => {
  WARD.calm();
  if (mode != "race" || tw.k != "plain") attract();
  else {
    lineup();
    go("attract");
    keyHelp();
  }
};
$("dare").onclick = challenge;
$("clip").onclick = async () => {
  const b = $("clip");
  if (CLIP.blob) {
    const r = await CLIP.save();
    b.textContent = r == "saved" ? "Saved" : r == "declined" ? "Save video" : "Could not save. Try again";
    if (r == "saved") setTimeout(() => b.textContent = "Save video", 2500);
    return;
  }
  audio();
  $("rl").textContent = "";
  CLIP.start((bl) => {
    b.textContent = bl ? "Save video" : "Could not record here";
  });
};
const fail = (m) => {
  var _a;
  $("rideT").textContent = m;
  $("rideS").textContent = "";
  $("sub").textContent = "Try the latest Chrome, Safari or Edge with graphics acceleration turned on.";
  (_a = window.asTv) == null ? void 0 : _a.call(window, "This screen only shows the game then");
};
(async () => {
  try {
    boot();
  } catch (e) {
    fail("This browser has no 3D graphics");
    throw e;
  }
  applyGhost();
  CLIP.ask();
  const lbl = [$("rideT").textContent, $("rideS").textContent];
  $("rideS").textContent = "Loading the elephants";
  $("ride").classList.add("busy");
  makePost();
  try {
    await Promise.all([loadAssets((p) => $("bar").style.transform = `scaleX(${p * 0.75})`), Promise.race([Promise.all([document.fonts.load('46px "Rozha One"'), document.fonts.load("600 16px Mukta")]), new Promise((r) => setTimeout(r, 2500))]).catch(() => {
    })]);
  } catch (e) {
    fail("Some files did not load. Refresh to retry");
    throw e;
  }
  const nap = () => new Promise((r) => setTimeout(r, 30));
  await nap();
  pieceTypes();
  buildWorld();
  signs();
  printsUp();
  for (const o of [FX.o, star]) o.layers.set(WET);
  $("bar").style.transform = "scaleX(.88)";
  await nap();
  scene.add(FX.o, bits.I, star);
  DEB.init();
  makeB();
  toysUp();
  for (const c of ["#c02050", "#1c7a70", "#d98a14"]) caravan.push(HERD.file(c));
  if (gfx == 2) {
    Q.v = 1;
    ratio = 0.8;
  } else {
    Q.v = LADDER[PACE.lv][0];
    ratio = sharp();
    suns.forEach((l) => l.shadow.mapSize.setScalar(Q.v > 0 && !isPhone ? 2048 : 1024));
  }
  attract();
  buildPieces();
  $("bar").style.transform = "scaleX(.96)";
  await nap();
  frame(0.016);
  R.compile(scene, cam);
  warm();
  render(0);
  window.READY = 1;
  for (const b of ["ride", "stable", "pickg", "phones"]) $(b).disabled = false;
  PADS.boot();
  FACE3.boot();
  if (POCKET) $("phones").onclick = toPad;
  NET.boot();
  $("ride").classList.remove("busy");
  [$("rideT").textContent, $("rideS").textContent] = lbl;
  show("load", false);
  requestAnimationFrame((t) => {
    last = t;
    loop(t + 1);
  });
  if (window.BIG) CAST.begin();
  if (!isPhone && gfx != 2) setTimeout(loadHi, 1500);
})();
