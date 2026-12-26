var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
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
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const TW0 = { g: 1, sc: 1, spd: 1, grip: 1, hop: 0, bounce: 0, head: 1, bombs: 0, night: 0, rain: 0, fire: 0, vo: 1 }, tw = __spreadProps(__spreadValues({}, TW0), { k: "plain" });
const TWISTS = {
  plain: { n: "No twist", t: "Just elephants" },
  moon: { n: "Moon gravity", t: "Whack to leap", g: 0.34, hop: 8.5 },
  tiny: { n: "Pocket elephants", t: "Small, quick and loud", sc: 0.5, spd: 1.06, vo: 1.8 },
  giant: { n: "Giants", t: "Mind the houses", sc: 1.65, spd: 1.04, vo: 0.62 },
  ghee: { n: "Ghee on the road", t: "Nobody can turn", grip: 0.16 },
  bounce: { n: "Rubber elephants", t: "Everything bounces", bounce: 0.7, hop: 7.5 },
  heads: { n: "Big heads", t: "Big ideas", head: 1.85 },
  bombs: { n: "Fireworks", t: "Hit the red boxes", bombs: 1 },
  night: { n: "Festival of lights", t: "The whole town is out", night: 1, bombs: 0.5 },
  rain: { n: "Monsoon", t: "Wet, loud and slippery", rain: 1, grip: 0.5 },
  chilli: { n: "Extra chilli", t: "Nobody can stop", fire: 1, spd: 1.2 }
};
const money = (v) => "₹" + round(v).toLocaleString("en-US"), PRICE = { cow: 21e3, camel: 32e3, post: 120, awning: 900, plank: 300, spice: 450, orange: 12, melon: 60, pot: 350, brass: 1400, drape: 700, bale: 800, crate: 500, barrel: 600, hay: 150, sack: 300, cart: 4500, wheel: 600, tray: 400, parasol: 1200, cot: 1100, stool: 250, fence: 180, rope: 90, kerb: 60, rock: 0, coconut: 20, plant: 300, drumP: 1500, tent: 9e3, bomb: 2e3 };
let mode = "race", RND = { k: "race", tw: "plain", seed: 0 }, SHOW = null, extras = "", endT = 0, limT = 0, freeze = 0;
const lampP = new T.PointLight("#ffb45a", 0, 34, 1.6), lampF = new T.PointLight("#ffd080", 0, 60, 1.4);
let flashT = 0, thunder = 4;
function setTwist(k) {
  Object.assign(tw, TW0, TWISTS[k], { k });
  G.night.value = tw.night;
  G.rain.value = tw.rain;
  scene.environment = tw.night ? world.envN : world.envD;
  world.mg.emissiveIntensity = tw.night ? 2.6 : 0;
  fairy.visible = !!tw.night;
  rainM.visible = !!tw.rain;
  farN = 0;
  thunder = 2.5;
}
const SUNC = new T.Color("#ffd6a0"), MOONC = new T.Color("#8fa6e6"), GREYC = new T.Color("#c4d0dc"), FOGN = new T.Color(0.034, 0.036, 0.085), FOGR = new T.Color(0.4, 0.44, 0.48), FL0 = new T.Color("#b8cbe8"), FL1 = new T.Color("#d08a52");
function light(dt, sv) {
  const n = tw.night, r = tw.rain;
  flashT = max(0, flashT - dt);
  sun.color.copy(n ? MOONC : r ? GREYC : SUNC);
  sun.intensity = n ? 1.15 : lerp(6, 1.5, sv) * (r ? 0.17 : 1) + (r && flashT > 0 ? 5 * (sin(flashT * 60) > 0 ? 1 : 0.2) * min(1, flashT * 4) : 0);
  fill.color.copy(n ? _col.set("#3a4a86") : FL0);
  fill.groundColor.copy(n ? _col.set("#5a3a3a") : r ? _col.set("#7a706a") : FL1);
  fill.intensity = n ? 0.85 : r ? 1.5 : 1.15;
  scene.fog.color.copy(n ? FOGN : r ? FOGR : HAZE).lerp(STORMC, n ? 0 : sv);
  scene.fog.density = lerp(r ? 58e-4 : n ? 26e-4 : 165e-5, 0.0135, sv * sv);
  lampP.intensity = n ? 42 : 0;
  if (n && me) lampP.position.set(me.x + sin(me.th) * 5, me.y + 5.6, me.z + cos(me.th) * 5);
  lampF.intensity = max(0, lampF.intensity - dt * (400 + lampF.intensity * 5));
  if (r) {
    rainM.material.uniforms.t.value = tNow;
    rainM.position.copy(cam.position);
    if ((thunder -= dt) < 0 && phase != "pause") {
      thunder = 6 + random() * 8;
      flashT = 0.5;
      hiss(2.4, 0.5, 160, "lowpass", 0.5, 60);
      tone(60, 28, 1.6, 0.5, "sine", 0.5);
    }
    if (random() < 0.9 && me) for (let k = 0; k < (isPhone ? 2 : 5); k++) {
      const x = me.x + rd(26), z = me.z + rd(26);
      FX.emit(DROP, x, floorAt(x, z, me.y + 1).h + 0.05, z, rd(1.5), 2 + random(), rd(1.5), 0.07, 0, 0.28, "#cfdde4", 0.7, 14);
    }
  }
  if (n) {
    if ((sky_ -= dt) < 0) {
      sky_ = 0.5 + random() * 1.2;
      const a = camYaw + rd(1), d = 120 + random() * 120;
      burstSky(me.x + sin(a) * d, 70 + random() * 45, me.z + cos(a) * d);
    }
  }
}
let sky_ = 1;
const FWC = ["#ff4a7a", "#ffd23c", "#4ae0a8", "#6aa0ff", "#ff9a3a", "#d06aff"];
function burstSky(x, y, z) {
  const c = FWC[floor(random() * 6)], n = isPhone ? 26 : 54;
  for (let k = 0; k < n; k++) {
    const u = random() * 2 - 1, a = random() * 6.28, q2 = sqrt(1 - u * u), v = 30 + random() * 4;
    FX.emit(GLOW, x, y, z, cos(a) * q2 * v, u * v, sin(a) * q2 * v, 3.2, -0.7, 1.5 + random() * 0.5, k % 5 ? c : "#fff4d8", 1, 5, 1.7);
  }
  if (AC) {
    const d = clamp(hypot(x - me.x, z - me.z) / 340, 0.1, 1);
    tone(140, 50, 0.35, 0.13 * (1.1 - d), "sine", d);
    hiss(0.5, 0.05, 1800, "highpass", d + 0.25);
  }
}
let fairy, rainM;
function weatherUp() {
  scene.add(lampP, lampF);
  {
    const P = [], C = [], S = [], c = new T.Color(), cs = ["#ffb040", "#ff5a8a", "#ffd86a", "#4ae0c0", "#ffb040"];
    for (let i = round(0.925 * N); i < N * 1.155; i += 5) {
      const a = P3(i, -HW - 1.2, 7.2), b = P3(i + 2, HW + 1.2, 7.2);
      for (let k = 0; k <= 18; k++) {
        const t = k / 18;
        P.push(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - 1.7 * sin(t * PI), lerp(a[2], b[2], t));
        c.set(cs[(k + i) % 5]);
        C.push(c.r, c.g, c.b);
        S.push(0.62);
      }
    }
    for (let s of [-1, 1]) for (let i = 0; i < N; i += 9) {
      const p = P3(i, s * (HW + 1.3), 0.55);
      P.push(...p);
      c.set("#ff9a30");
      C.push(c.r, c.g, c.b);
      S.push(0.9);
    }
    for (let k = 0; k < 56; k++) {
      const a = k * 2.4, t = k / 56 * 2 * PI;
      P.push(PO.x + cos(t) * (PO.hl + 7), PO.y + 5.4 + 0.5 * sin(k * 1.7), PO.z + sin(t) * (PO.hw + 6));
      c.set(cs[k % 5]);
      C.push(c.r, c.g, c.b);
      S.push(0.8);
    }
    const st = P.length / 3;
    for (let k = 0; k < 170; k++) {
      const a = random() * 6.28, d = 60 + random() * 330;
      P.push(cos(a) * d, 24 + random() * 110, sin(a) * d);
      c.set(random() < 0.8 ? "#ff9a3c" : "#ffc46a");
      C.push(c.r, c.g, c.b);
      S.push(2.1 + random());
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.setAttribute("s", new T.Float32BufferAttribute(S, 1));
    const m = new T.ShaderMaterial({ uniforms: { t: G.time, h: FX.m.uniforms.h }, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, vertexShader: "attribute float s;varying vec3 vC;varying float vB;uniform float t,h;void main(){vec3 p=position;vB=step(1.5,s);if(vB>.5){p.y=20.+mod(p.y-20.+t*1.4,115.);p.x+=4.*sin(t*.2+position.z);}vC=color*(.75+.25*sin(t*3.+position.x*3.+position.z));vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(s*h*projectionMatrix[1][1]/max(-q.z,.1),1.6,h*.4);}", fragmentShader: "varying vec3 vC;varying float vB;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);float a=pow(max(1.-r,0.),2.2)*1.1+smoothstep(.30,.16,r)*3.2;if(vB>.5){float b=smoothstep(.5,.42,abs(u.x)*(1.1+.25*u.y))*smoothstep(.62,.55,abs(u.y));a=b*(1.5+1.2*smoothstep(.1,-.6,-u.y))+pow(max(1.-r,0.),2.)*.4;}gl_FragColor=vec4(vC*a,1.);}" });
    fairy = new T.Points(g, m);
    fairy.frustumCulled = false;
    fairy.visible = false;
    fairy.layers.set(WET);
    scene.add(fairy);
  }
  {
    const n = isPhone ? 900 : 2600, P = [], E_ = [];
    for (let i = 0; i < n; i++) {
      const x = rd(24), y = random() * 26, z = rd(24), s = random();
      P.push(x, y, z, x, y, z);
      E_.push(0, s, 1, s);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("e", new T.Float32BufferAttribute(E_, 2));
    rainM = new T.LineSegments(g, new T.ShaderMaterial({ uniforms: { t: { value: 0 } }, transparent: true, depthWrite: false, toneMapped: false, vertexShader: "attribute vec2 e;uniform float t;varying float a;void main(){vec3 p=position;vec3 c=cameraPosition;p.y=mod(p.y-t*(24.+8.*e.y)-c.y,26.)-9.;p.x=mod(p.x-c.x+t*3.,48.)-24.;p.z=mod(p.z-c.z,48.)-24.;p.y+=e.x*(.75+.4*e.y);p.x-=e.x*.09;a=.30*smoothstep(26.,8.,length(p))*smoothstep(1.2,3.,length(p));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}", fragmentShader: "varying float a;void main(){gl_FragColor=vec4(vec3(.62,.70,.76),a);}" }));
    rainM.frustumCulled = false;
    rainM.visible = false;
    rainM.layers.set(WET);
    rainM.renderOrder = 6;
    scene.add(rainM);
  }
}
const FLO = [];
let floP = { v: 0, t: 0 }, floK = 1;
function floatText(s, x, y, z, c = "") {
  let f = FLO.find((f2) => f2.t <= 0);
  if (!f) {
    if (FLO.length > 13) f = FLO.reduce((a, b) => a.t < b.t ? a : b);
    else {
      const d = document.createElement("div");
      d.className = "flo";
      $("hud").append(d);
      FLO.push(f = { d });
    }
  }
  f.d.textContent = s;
  f.d.className = "flo " + c;
  f.x = x;
  f.y = y;
  f.z = z;
  f.t = 1.05;
  f.v = 0;
}
const _pv = V();
function floats(dt) {
  if (floP.v && (floP.t -= dt) < 0) {
    floatText("+" + money(floP.v), me.x + sin(camYaw) * 3 + cos(camYaw) * (floK = -floK) * (2.6 + random() * 2) * (W < H ? 0.35 : 1), me.y + 5 + random(), me.z + cos(camYaw) * 3 - sin(camYaw) * floK * 3 * (W < H ? 0.35 : 1), floP.v > 4e4 ? "big" : floP.v > 9e3 ? "mid" : "");
    floP.v = 0;
  }
  for (const f of FLO) {
    if (!(f.t > 0)) continue;
    f.t -= dt;
    f.v += dt * 2.4;
    _pv.set(f.x, f.y + f.v, f.z).project(cam);
    const on = _pv.z < 1 && f.t > 0;
    f.d.style.opacity = on ? min(1, f.t * 2.6) : 0;
    if (on) f.d.style.transform = `translate(${((_pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${((0.5 - _pv.y * 0.5) * H).toFixed(1)}px) translate(-50%,-50%) scale(${(1 + 0.35 * smooth(0.9, 1.05, f.t)).toFixed(3)})`;
  }
}
const mult = (e) => 1 + min(5, floor((e.com || 0) / (e == me || e.pad || e.net ? 26 : 40)));
function credit(p, e) {
  var _a2;
  if (!e || p.paid || e.bill == null) return;
  p.by = e;
  p.paid = 1;
  if (phase != "race" || freeze || e.net || NET.guest && e != me || limT <= 0 && mode == "bill") return;
  const c = ((_a2 = PRICE[p.t.n]) != null ? _a2 : 50) * p.s;
  if (!c) return;
  e.com = (e.com || 0) + (e.comT > 0 ? 1 : 1 - e.com);
  e.comT = e == me ? 3 : 2.1;
  let v = c * mult(e);
  if (mode == "bill" && e != me && !e.pad) {
    const h = max(me.bill, ...PADS.on ? PADS.hum().map((o) => o.bill) : [0]) + 3e4;
    v *= [0.7, 0.95, 1.2][diffI] * (e.bill > h * 1.3 ? 0.06 : e.bill > h ? 0.4 : 1);
  }
  e.bill += v;
  if (e == me) {
    stats.bits = (stats.bits || 0) + 1;
    stats.com = max(stats.com || 0, mult(e));
    if (mode == "bill" || mode == "far") {
      if (!floP.v) floP.t = 0.32;
      floP.v += v;
      floP.x = p.x;
      floP.y = p.y;
      floP.z = p.z;
    }
    RP.mark(min(1.4, v * 6e-5 + 0.05), "smash");
  }
}
const comboTick = (dt) => {
  for (const e of E) {
    const m = mult(e);
    if (e.comT > 0 && (e.comT -= dt) <= 0) e.com = 0;
    if (e == me && mode == "bill" && mult(e) > (e.lm || 1)) {
      toast("Damage ×" + mult(e), 0.7);
      tone(500 + mult(e) * 90, 900 + mult(e) * 120, 0.12, 0.16, "triangle");
    }
    e.lm = mult(e);
  }
};
let rbI = 0;
function restock() {
  for (let k = 0; k < 90; k++) {
    const p = PC[rbI = (rbI + 1) % PC.length], g = p == null ? void 0 : p.g0;
    if (!(g == null ? void 0 : g.f) || !g.done || g.p.length < 3) continue;
    if (E.some((e) => (e.x - p.h[0]) ** 2 + (e.z - p.h[2]) ** 2 < 4900) || (cam.position.x - p.h[0]) ** 2 + (cam.position.z - p.h[2]) ** 2 < 4900) continue;
    rebuild(g);
    swD = true;
  }
}
function boom(x, y, z, by, r = 9.5, loud = 1) {
  for (const o of [...touching(x, z, y - 1.5, r)]) {
    if (o.st == 1) continue;
    const dx = o.x - x, dz = o.z - z, d2 = hypot(dx, dz) || 1, k = 1 - d2 / (r + 3), m = 1 / (1 + o.t.m * 0.22);
    wake(o, dx / d2 * 19 * k * m + rd(2), (7 + random() * 9) * k * m + 2, dz / d2 * 19 * k * m + rd(2), 11);
    o.by = by;
    credit(o, by);
  }
  for (const o of LIVE) {
    const dx = o.x - x, dz = o.z - z, dy = o.y - y, d2 = hypot(dx, dy, dz) || 1;
    if (d2 < r && o.age > 0.02) {
      const k = (1 - d2 / r) * 13 / (1 + o.t.m * 0.2);
      o.vx += dx / d2 * k;
      o.vz += dz / d2 * k;
      o.vy += k * 0.8;
    }
  }
  for (const e of E) {
    if (e.out || e.idle) continue;
    const dx = e.x - x, dz = e.z - z, d2 = hypot(dx, dz) || 1;
    if (d2 > r * 0.8 || abs(e.y - y) > 7) continue;
    const k = 1 - d2 / r;
    shove(e, dx / d2 * 15 * k, dz / d2 * 15 * k, (6 + 9 * k) * sqrt(tw.g));
    if (e == me) {
      toast(tw.sc < 1 ? "Tiny flying elephant!" : "Flying elephant!", 0.9);
      trumpet(0.24, 1.25, 0.7);
      RP.mark(3, "Elephants can fly");
    } else if (by == me) RP.mark(1.6, "Sorry, " + e.name);
  }
  if (FL.on == 1) {
    const dx = FL.x - x, dy = FL.y - y, dz = FL.z - z, d2 = hypot(dx, dy, dz);
    if (d2 < r) {
      FL.vy = max(FL.vy, 0) + 15;
      const k = 1.35;
      FL.vx *= k;
      FL.vz *= k;
      FL.b++;
      RP.mark(3, "Fireworks help");
      toast("Rocket boost!", 0.9);
    }
  }
  if (mode == "ball" && BL.on) {
    const dx = BL.x - x, dy = BL.y - y + 1, dz = BL.z - z, d2 = hypot(dx, dy, dz) || 1;
    if (d2 < r + 4) {
      const k = 26 * (1 - d2 / (r + 4));
      BL.vx += dx / d2 * k;
      BL.vy += abs(dy / d2) * k + 6;
      BL.vz += dz / d2 * k;
    }
  }
  const n = isPhone ? 30 : 70;
  for (let k = 0; k < n; k++) {
    const u = random() * 1.6 - 0.6, a = random() * 6.28, q2 = sqrt(max(0, 1 - u * u)), v = 11 + random() * 16;
    FX.emit(GLOW, x, y + 1, z, cos(a) * q2 * v, u * v + 5, sin(a) * q2 * v, 0.55 + random() * 0.5, -0.5, 0.9 + random() * 0.7, FWC[k % 6], 1, 9, 1.4);
  }
  for (let k = 0; k < 16; k++) FX.emit(SMOKE, x + rd(1.5), y + 1, z + rd(1.5), rd(9), 3 + random() * 5, rd(9), 1.8, 2.6, 1.6, k % 3 ? "#d8cbbd" : FWC[k % 6], 0.55);
  for (let k = 0; k < 5; k++) FX.emit(GLOW, x + rd(), y + 1 + random(), z + rd(), rd(3), 2, rd(3), 3.2, 0.4, 0.18, "#ffe2a0", 0.6);
  lampF.position.set(x, y + 4, z);
  lampF.intensity = 420;
  const d = me ? hypot(me.x - x, me.z - z) : 50;
  if (d < 90 && loud) {
    const v = clamp(1.2 - d / 80, 0.1, 1);
    shake = max(shake, v * 0.95);
    hiss(0.5, 0.55 * v, 420, "lowpass", 0, 120);
    tone(110, 32, 0.5, 0.8 * v);
    hiss(0.8, 0.16 * v, 3600, "highpass", 0.12);
    for (let k = 0; k < 5; k++) hiss(0.04, 0.14 * v, 2600, "bandpass", 0.2 + random() * 0.5);
  }
  RP.ev("boom", x, y, z);
}
function shove(e, ix, iz, vy) {
  e.flop = 0;
  e.jp = 0;
  const vx = sin(e.ph) * e.v + ix, vz = cos(e.ph) * e.v + iz;
  e.v = min(38, hypot(vx, vz));
  if (e.v > 0.5) e.ph = atan2(vx, vz);
  e.vy = vy;
  e.y += 0.25;
  e.air = 1;
  e.airT = 0;
  e.trick = 0;
  e.lift = 0;
}
function stepBombs(dt) {
  for (let i = BOMBS.length - 1; i >= 0; i--) {
    const b = BOMBS[i];
    b.fuse -= dt;
    FX.emit(GLOW, b.x + rd(0.2), b.y + 0.7, b.z + rd(0.2), rd(3), 3 + random() * 3, rd(3), 0.3, -0.6, 0.4, "#ffd060", 1, 8);
    if (b.fuse <= 0 || !PC.includes(b) && b.fuse != 99) {
      BOMBS.splice(i, 1);
      if (b.y < -40) continue;
      const { x, y, z } = b;
      if (b.st == 1) {
        const l = LIVE.indexOf(b);
        if (l >= 0) LIVE.splice(l, 1);
      } else pOut(b);
      b.st = 1;
      b.y = -60;
      b.fuse = 99;
      b.moved = 1;
      pWrite(b);
      boom(x, y, z, b.by);
    }
  }
}
SETS.fire = (a, g, r) => {
  g.kind = "fire";
  a("bomb", 0, 0.36, 0);
  if (r() < 0.5) a("bomb", 1.15, 0.36, 0.2);
};
SETS.gold = (a, g, r) => {
  for (let i = 0; i < 9; i++) a("brass", (i % 3 - 1) * 0.62, floor(i / 3) * 0.8, i % 2 * 0.18, { s: 0.98 });
  a("cart", 2.9, 1, 0, { c: "#ffc531" });
  a("drumP", 2.9, 1.5, 0, { c: "#c8142d" });
};
SETS.wall = (a, g, r) => {
  for (let y = 0; y < 3; y++) for (let x = 0; x < 5 - y; x++) a("crate", (x - (4 - y) / 2) * 0.88, 0.36 + y * 0.71, 0);
};
SETS.tower = (a, g, r) => {
  for (let y = 0; y < 4; y++) {
    const n = 4 - y;
    for (let x = 0; x < n; x++) a("pot", (x - (n - 1) / 2) * 1.05, y * 0.98, 0, { s: 0.92 });
  }
};
SETS.camp = (a, g, r) => {
  a("parasol", 0, 2.2, 0, { c: r.pick(FAB) });
  a("cot", 0.2, 0.45, 1);
  a("cot", 0.2, 0.45, -1);
  a("stool", -1.2, 0.22, 0.3, { c: r.pick(FAB) });
  a("drumP", 1.7, 0.4, 0.2, { c: r.pick(FAB) });
};
function dressCourse() {
  const key = [mode == "bill" ? "b" : ["ball", "bomb"].includes(mode) ? "a" : mode == "roof" ? "o" : mode == "far" ? "f" : "r", tw.bombs, RND.seed].join();
  if (key == extras) return;
  extras = key;
  dropTag("m");
  BOMBS.length = 0;
  const r = rng(RND.seed * 3 + 7);
  const road = (kind, i, l, ry = 0) => {
    const p = P3(i, l);
    p[1] = gy(p[0], p[2]);
    if (p[1] < WY + 0.3) return;
    setOut(kind, p, yaw(i) + ry, r, "m");
  };
  if (mode == "bill") {
    for (let k = 0; k < 74; k++) {
      const i = round(14 + (k + r() * 0.7) / 74 * (N - 20)), l = r.r(-8.4, 8.4);
      if (CT[at(i)] < 0.3 && k % 3 == 0) road("gold", i, l, r() * 6);
      else road(r.pick(["cart", "tower", "wall", "gulal", "camp", "tower", "crates", "cart", "hay", "pots"]), i, l, r() < 0.4 ? r() * 6 : PI / 2);
    }
    for (let k = 0; k < 13; k++) {
      const i = round(26 + k / 13 * (N - 60) + r() * 14), w = r.pick(["crates", "tower", "cart", "wall", "pots"]);
      for (const l of [-7.4, -2.5, 2.5, 7.4]) road(r() < 0.25 ? "camp" : w, i, l, PI / 2);
    }
    for (let k = 0; k < 16; k++) road("fire", round(24 + k / 16 * (N - 40) + r() * 20), r.r(-6, 6));
  }
  if (mode == "race" && tw.bombs) for (let k = 0; k < 34 * tw.bombs; k++) road("fire", round(20 + k / (34 * tw.bombs) * (N - 34) + r() * 12), r.r(-7, 7));
  if (mode == "far") {
    for (let k = 0; k < 22; k++) {
      const i = round(7 + k * 3.2 + r() * 2), l = (r() < 0.5 ? -1 : 1) * r.r(1.5, 8.6);
      road(k % 5 == 0 ? "fire" : r.pick(["tower", "camp", "wall", "cart", "gulal", "camp", "hay"]), i, l, r() * 6);
    }
  }
  if (mode == "roof") {
    const y = WY + RF.h;
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * 6.28 + 0.2, q_ = k % 2 ? 5.4 : 15.2;
      setOut(tw.bombs || k == 3 ? "fire" : r.pick(["hay", "tower", "crates", "camp", "hay"]), [RF.x + cos(a) * q_, y, RF.z + sin(a) * q_], r() * 6, r, "m");
    }
  }
  if (mode == "ball" || mode == "bomb") {
    const y = PO.y + 0.06;
    for (let k = 0; k < 10; k++) {
      const a = k / 10 * 6.28 + 0.3, R_ = k % 2 ? 0.93 : 0.8;
      setOut(tw.bombs ? r.pick(["fire", "fire", "hay"]) : r.pick(["hay", "crates", "tower", "hay", "gulal"]), [PO.x + cos(a) * PO.hl * R_, y, PO.z + sin(a) * PO.hw * R_], r() * 6, r, "m");
    }
    if (mode == "bomb") for (let k = 0; k < 7; k++) {
      const a = k * 2.4;
      setOut(tw.bombs && k % 2 ? "fire" : r.pick(["tower", "wall", "hay", "camp"]), [PO.x + cos(a) * (6 + k * 1.8), y, PO.z + sin(a) * (5 + k * 1.7)], r() * 6, r, "m");
    }
  }
}
const BR = 2.15, GW = 9.6, GH = 6.6, BL = { on: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, q: new T.Quaternion(), s: [0, 0], goal: 0 }, HB = { e: null, t: 0, T: 0, cd: 0 }, TEAMC = ["#e0205c", "#0f8f8a"];
let ballM, barrelM, ringM, arrowM;
function arena(r) {
  const y = PO.y, t = canvasTex(1024, 700, (c, w, h) => {
    const sx = w / 88, sz = h / 60, X_ = (a) => w / 2 + a * sx, Z_ = (a) => h / 2 + a * sz;
    for (let i = 0; i < 11; i++) {
      c.fillStyle = i % 2 ? "#7d8f3c" : "#6b8034";
      c.fillRect(i * w / 11, 0, w / 11 + 1, h);
    }
    for (let k = 0; k < 5200; k++) {
      c.fillStyle = `rgba(${random() < 0.5 ? "60,74,26" : "190,170,90"},${0.04 + random() * 0.08})`;
      c.fillRect(random() * w, random() * h, 1 + random() * 3, 1 + random() * 7);
    }
    c.strokeStyle = "#fff6df";
    c.lineWidth = 0.35 * sx;
    c.strokeRect(X_(-38), Z_(-24), 76 * sx, 48 * sz);
    c.beginPath();
    c.moveTo(w / 2, Z_(-24));
    c.lineTo(w / 2, Z_(24));
    c.stroke();
    for (const s of [-1, 1]) {
      c.strokeRect(s < 0 ? X_(-38) : X_(26), Z_(-15), 12 * sx, 30 * sz);
    }
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      c.ellipse(w / 2, h / 2, (8.5 - k * 0.8) * sx, (8.5 - k * 0.8) * sz, 0, 0, 7);
      c.stroke();
    }
    for (let k = 0; k < 16; k++) {
      const a = k / 16 * 6.283;
      c.beginPath();
      c.ellipse(w / 2 + cos(a) * 4.4 * sx, h / 2 + sin(a) * 4.4 * sz, 2.4 * sx, 0.9 * sz, a, 0, 7);
      c.fillStyle = k % 2 ? "#ffd98ac0" : "#e0547cc0";
      c.fill();
    }
    const e = c.getImageData(0, 0, w, h), d = e.data;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const m = min(i, w - 1 - i) / sx, n = min(j, h - 1 - j) / sz, k = min(m, n);
      if (k < 4) d[(j * w + i) * 4 + 3] = 255 * smooth(0.2, 3.2, k + 1.2 * sin(i * 0.09 + sin(j * 0.05) * 2) * 0.5 + random() * 0.7);
    }
    c.putImageData(e, 0, 0);
  });
  t.anisotropy = 8;
  const f = new T.Mesh(new T.PlaneGeometry(88, 60).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: 0.95, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  f.position.set(PO.x, y + 0.09, PO.z);
  f.receiveShadow = true;
  f.renderOrder = -1;
  scene.add(f);
  for (const s of [-1, 1]) {
    const k = new K([PO.x + s * PO.hl, y, PO.z], s * PI / 2), c = TEAMC[s > 0 ? 1 : 0], c2 = s > 0 ? "#f3dec2" : "#f3dec2";
    for (const e of [-1, 1]) {
      k.put("plas", BOX, [e * (GW + 0.7), 3.5, 0], PINK, [0, 0, 0], [1.4, 7.2, 1.8]);
      k.put("plas", BOX, [e * (GW + 0.7), 0.35, 0], WHITE, [0, 0, 0], [1.8, 0.8, 2.2]);
      k.put("plas", BOX, [e * (GW + 0.7), 6.9, 0], WHITE, [0, 0, 0], [1.7, 0.3, 2.1]);
      chhatri(k.sub([e * (GW + 0.7), 8.6, 0]), 0.95, GOLDS);
      kC(k, e * (GW + 0.7), 0, 0.95, -2, 8);
    }
    k.put("plas", BOX, [0, 7.7, 0], PINK, [0, 0, 0], [GW * 2 + 3, 1.5, 1.5]);
    k.put("plas", BOX, [0, 8.5, 0], WHITE, [0, 0, 0], [GW * 2 + 3.4, 0.24, 1.9]);
    k.put("plas", BOX, [0, 7, 0], WHITE, [0, 0, 0], [GW * 2 + 3, 0.2, 1.7]);
    k.put("cloth", BOX, [0, 7.72, -0.79], c, [0, 0, 0], [GW * 2 - 0.6, 1, 0.06]);
    const nt = canvasTex(256, 128, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "#fff6e6";
      g.lineWidth = 2.2;
      for (let i = -8; i < 26; i++) {
        g.beginPath();
        g.moveTo(i * 12, 0);
        g.lineTo(i * 12 + h, h);
        g.moveTo(i * 12 + h, 0);
        g.lineTo(i * 12, h);
        g.stroke();
      }
    }), nm = new T.MeshStandardMaterial({ map: nt, alphaTest: 0.35, side: T.DoubleSide, roughness: 0.9 });
    nt.wrapS = nt.wrapT = T.RepeatWrapping;
    const net = new T.Group();
    const add = (w, h, p, rx, ry) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), nm);
      m.position.set(...p);
      m.rotation.set(rx, ry, 0);
      m.castShadow = true;
      net.add(m);
    };
    add(GW * 2, GH + 0.6, [0, 3.4, 4.6], 0, 0);
    add(4.6, GH + 0.6, [-GW, 3.4, 2.3], 0, PI / 2);
    add(4.6, GH + 0.6, [GW, 3.4, 2.3], 0, PI / 2);
    add(GW * 2, 4.6, [0, 6.8, 2.3], PI / 2, 0);
    net.applyMatrix4(k.m);
    scene.add(net);
  }
  const edge = (x, z, ry) => {
    piece("hay", [x, y + 0.46, z], ry + r.r(-0.12, 0.12), { s: 0.95 });
  };
  for (let x = -PO.hl; x <= PO.hl; x += 3.8) for (const s of [-1, 1]) edge(PO.x + x, PO.z + s * (PO.hw + 2.4), 0);
  for (let z = -PO.hw; z <= PO.hw; z += 3.8) if (abs(z) > GW + 2.5) for (const s of [-1, 1]) edge(PO.x + s * (PO.hl + 2.6), PO.z + z, PI / 2);
  for (let k = 0; k < 26; k++) {
    const a = k / 26 * 2 * PI, x = PO.x + cos(a) * (PO.hl + 7), z = PO.z + sin(a) * (PO.hw + 6.4);
    piece("post", [x, gy(x, z) + 1.7, z], 0, { s: 1.3 });
  }
  for (const [x, z] of [[-30, -41], [4, -42], [34, -40], [-22, 38], [24, 39]]) {
    const p = [PO.x + x, 0, PO.z + z];
    p[1] = gy(p[0], p[2]);
    if (near(p[0], p[2]).d > 17) piece("tent", [p[0], p[1] - 0.15, p[2]], 0, { c: r.pick(CLOTHS) });
  }
}
function arenaCrowd(add, r) {
  for (let k = 0; k < (isPhone ? 46 : 120); k++) {
    const a = r() * 2 * PI, q_ = 1 + r() * 0.14, x = PO.x + cos(a) * (PO.hl + 9.5) * q_, z = PO.z + sin(a) * (PO.hw + 8.6) * q_;
    if (abs(z - PO.z) < 11 && abs(x - PO.x) > PO.hl) continue;
    add([x, gy(x, z) - 0.02, z], atan2(PO.x - x, PO.z - z) + r.r(-0.3, 0.3), void 0, k % 3 ? 1 : 0);
  }
}
function toysUp() {
  weatherUp();
  {
    const t = canvasTex(1024, 512, (c, w, h) => {
      const P = ["#e0205c", "#ffc531", "#0f8f8a", "#fff1d6", "#ff7a1a", "#5a2a9a"];
      for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) {
        const x = i * w / 8, y_ = j * h / 4;
        c.fillStyle = P[(i * 2 + j * 3) % 6];
        c.fillRect(x, y_, w / 8 + 1, h / 4 + 1);
        c.save();
        c.translate(x + w / 16, y_ + h / 8);
        c.fillStyle = P[(i * 2 + j * 3 + 3) % 6];
        for (let k = 0; k < 8; k++) {
          c.rotate(PI / 4);
          c.beginPath();
          c.ellipse(28, 0, 20, 10, 0, 0, 7);
          c.fill();
        }
        c.fillStyle = "#fff6df";
        c.beginPath();
        c.arc(0, 0, 11, 0, 7);
        c.fill();
        c.restore();
        c.strokeStyle = "#4a1a10";
        c.lineWidth = 7;
        c.strokeRect(x, y_, w / 8, h / 4);
        c.setLineDash([9, 8]);
        c.strokeStyle = "#fff1d6";
        c.lineWidth = 2.5;
        c.strokeRect(x + 8, y_ + 8, w / 8 - 16, h / 4 - 16);
        c.setLineDash([]);
      }
    });
    ballM = new T.Mesh(new T.SphereGeometry(BR, 40, 28), new T.MeshStandardMaterial({ map: t, roughness: 0.62 }));
    ballM.castShadow = ballM.receiveShadow = true;
    ballM.visible = false;
    scene.add(ballM);
  }
  {
    const g = new T.Group(), m = (o) => new T.MeshStandardMaterial(__spreadValues({ roughness: 0.6 }, o)), b = new T.Mesh(new T.CylinderGeometry(0.78, 0.78, 1.5, 20), m({ color: "#c8102e" }));
    g.add(b);
    for (const y of [-0.55, 0, 0.55]) {
      const t = new T.Mesh(new T.TorusGeometry(0.79, 0.06, 8, 26).rotateX(PI / 2), goldM());
      t.position.y = y;
      g.add(t);
    }
    const c = new T.Mesh(new T.ConeGeometry(0.86, 0.7, 20), m({ color: "#ffc531" }));
    c.position.y = 1.1;
    g.add(c);
    const f = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.6, 8), m({ color: "#4a3a2a" }));
    f.position.y = 1.7;
    g.add(f);
    g.traverse((o) => o.castShadow = true);
    g.visible = false;
    barrelM = g;
    scene.add(g);
  }
  ringM = new T.Mesh(new T.RingGeometry(1, 1.22, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: "#ffd23c", transparent: true, opacity: 0.85, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
  ringM.visible = false;
  ringM.layers.set(WET);
  scene.add(ringM);
  flyUp();
}
function ballHome() {
  Object.assign(BL, { x: PO.x, y: PO.y + BR + 5, z: PO.z, vx: 0, vy: 0, vz: 0, goal: 0, last: null });
}
function stepBall(dt) {
  if (!BL.on) return;
  const b = BL;
  if (b.goal > 0) {
    b.goal -= dt;
    if (b.goal <= 0 && b.on == 1 && limT > 0.05) {
      ballHome();
      E.forEach((e, j) => GM.ball.place(e, j));
      toast("Again!", 0.6);
    }
  }
  b.vy -= 20 * tw.g * dt;
  const f = exp(-0.24 * dt);
  b.vx *= f;
  b.vz *= f;
  const sp = hypot(b.vx, b.vz);
  if (sp > 46) {
    b.vx *= 46 / sp;
    b.vz *= 46 / sp;
  }
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.z += b.vz * dt;
  const gl = PO.y + 0.1 + BR;
  let on = 0;
  if (b.y < gl) {
    b.y = gl;
    on = 1;
    if (b.vy < -3) {
      const v = min(1, -b.vy / 16);
      tone(120, 60, 0.16, 0.4 * v);
      if (v > 0.3) for (let k = 0; k < 10; k++) FX.emit(SMOKE, b.x + rd(1.5), PO.y + 0.3, b.z + rd(1.5), rd(5), 1, rd(5), 0.9, 2, 0.8, "#c8b078", 0.4);
    }
    b.vy = b.vy < -1.5 ? -b.vy * (tw.bounce ? 0.86 : 0.6) : 0;
    const g = exp(-0.42 * dt);
    b.vx *= g;
    b.vz *= g;
  }
  {
    const lx2 = b.x - PO.x, lz2 = b.z - PO.z, k = smooth(6.5, 1, PO.hw + 2 - abs(lz2)), j = abs(lz2) > GW - 1 ? smooth(6.5, 1, PO.hl - abs(lx2)) : 0;
    b.vz -= Math.sign(lz2) * k * 15 * dt;
    b.vx -= Math.sign(lx2) * j * 13 * dt;
  }
  const lx = b.x - PO.x, lz = b.z - PO.z, inG = abs(lz) < GW - 0.4 && b.y < PO.y + GH + 0.6;
  if (abs(lz) > PO.hw + 1 - BR + 1) {
    b.z = PO.z + Math.sign(lz) * (PO.hw + 2 - BR);
    if (b.vz * lz > 0) {
      b.vz *= -0.74;
      b.vy += 2;
      tone(90, 50, 0.12, 0.3);
    }
  }
  if (!inG || b.goal > 0 && abs(lx) < PO.hl) {
    if (abs(lx) > PO.hl + 0.6 - BR) {
      b.x = PO.x + Math.sign(lx) * (PO.hl + 0.6 - BR);
      if (b.vx * lx > 0) {
        b.vx *= -0.76;
        b.vy += 2.5;
        tone(90, 50, 0.12, 0.3);
      }
    }
  } else if (abs(lx) > PO.hl + 3) {
    b.x = PO.x + Math.sign(lx) * (PO.hl + 3);
    b.vx *= -0.25;
  }
  if (!b.goal && inG && abs(lx) > PO.hl + BR * 0.55 && !NET.guest) goal(lx > 0 ? 0 : 1);
  _dq.setFromAxisAngle(_a.set(b.vz, 0, -b.vx).normalize(), hypot(b.vx, b.vz) / BR * dt);
  if (sp > 0.1) b.q.premultiply(_dq).normalize();
  for (const e of E) {
    const sc = tw.sc;
    for (const fo of [0, 1.8 * sc]) {
      const px = e.x + sin(e.th) * fo, pz = e.z + cos(e.th) * fo, py = e.y + 1.8 * sc, dx = b.x - px, dy = b.y - py, dz = b.z - pz, d = hypot(dx, dy, dz) || 1, R_ = BR + 1.5 * sc;
      if (d > R_) continue;
      const nx = dx / d, ny = dy / d * 0.5, nz = dz / d, ex = sin(e.ph) * e.v, ez = cos(e.ph) * e.v, rv = (b.vx - ex) * nx + b.vy * ny + (b.vz - ez) * nz;
      b.x = px + nx * R_;
      b.z = pz + nz * R_;
      if (dy > 0) b.y = max(b.y, py + dy / d * R_);
      if (rv < 0) {
        const j = -rv * (e.boost > 0 ? 1.7 : 1.42) * (sc > 1 ? 1.15 : sc < 1 ? 0.9 : 1);
        b.vx += nx * j;
        b.vz += nz * j;
        b.vy += ny * j + min(7, -rv * 0.17);
        e.v *= 0.94;
        b.last = e;
        e.touch = (e.touch || 0) + 1;
        if (-rv > 8 && tNow - (b.st || 0) > 0.15) {
          b.st = tNow;
          tone(150, 70, 0.14, 0.45);
          if (e == me) {
            shake = max(shake, 0.3);
            if (-rv > 24) {
              toast("Boom!", 0.5);
              RP.mark(1.1, "A proper kick");
            }
          }
        }
      }
    }
  }
  if (on && sp > 9 && random() < 0.6) FX.emit(SMOKE, b.x + rd(1), PO.y + 0.3, b.z + rd(1), rd(2), 1, rd(2), 0.8, 2, 0.8, "#c8b078", 0.35);
  ballM.position.set(b.x, b.y, b.z);
  ballM.quaternion.copy(b.q);
}
function goal(t) {
  const b = BL, e = b.last;
  b.s[t]++;
  b.goal = 2.4;
  const mine = me.team == t;
  if (e) {
    e.team == t ? e.goals = (e.goals || 0) + 1 : 0;
    if (e == me && e.team == t) {
      stats.goals = (stats.goals || 0) + 1;
    }
  }
  toast(e == me ? mine ? "You scored!" : "Own goal!" : mine ? `${(e == null ? void 0 : e.name) || "Your team"} scores!` : "They scored", 1.5);
  cheer(2.6, mine ? 0.24 : 0.1);
  trumpet(0.26, mine ? 1.15 : 0.75, 1);
  slow = 0.35;
  RP.mark(5.5, e == me ? mine ? "What a goal" : "Own goal of the year" : mine ? "Goal" : "Goal against you");
  RP.ev("goal", b.x, b.y, b.z, t);
  goalFx(b.x, b.y, b.z, t);
}
function goalFx(x, y, z, t) {
  for (let k = 0; k < 70; k++) FX.emit(PETAL, x + rd(4), y + random() * 4, z + rd(6), rd(14), 8 + random() * 12, rd(14), 0.24, 0, 2.6, k % 2 ? TEAMC[t] : "#ffd23c", 1, 9, 1);
  for (let k = 0; k < 24; k++) FX.emit(SMOKE, x + rd(3), y, z + rd(5), rd(9), 3 + random() * 6, rd(9), 1.6, 2.6, 1.9, k % 2 ? TEAMC[t] : "#ffc531", 0.7);
}
const slew = (e, x, z) => wrap(atan2(x - e.x, z - e.z) - e.th), goTo = (e, x, z) => {
  const a = slew(e, x, z);
  return { steer: clamp(-a * 2.4, -1, 1), brake: abs(a) > 1.1 && e.v > 9 ? 1 : 0, a };
};
function ballBrain(e, d) {
  const s = e.team ? -1 : 1, gx = PO.x + s * (PO.hl + 2), b = BL, lead = 0.32, bx = b.x + b.vx * lead, bz = clamp(b.z + b.vz * lead, PO.z - PO.hw, PO.z + PO.hw);
  let role = e.role || 0;
  if (b.goal > 0) return { steer: sin(tNow * 3 + e.o.top), brake: 0 };
  e.nw -= d;
  let r;
  if (role == 2 && (e.team == me.team || diffI > 0) && (b.x - PO.x) * s > -20) r = goTo(e, PO.x - s * (PO.hl - 6), PO.z + clamp((b.z - PO.z) * 0.3, -4, 4)), e.easy = hypot(e.x - PO.x + s * (PO.hl - 6), e.z - PO.z) < 9 ? 0.35 : 1;
  else if (role == 1) r = goTo(e, bx - s * 17, PO.z + (bz - PO.z) * 0.3 + (bz > PO.z ? -9 : 9)), e.easy = 1;
  else {
    e.easy = 1;
    let dx = gx - bx, dz = PO.z + rd(2) - bz;
    const L = hypot(dx, dz);
    dx /= L;
    dz /= L;
    const ex = bx - e.x, ez = bz - e.z, ed = hypot(ex, ez) || 1, al = (ex * dx + ez * dz) / ed;
    if (al > 0.5 || ed < 4.2 && al > 0.1) {
      r = goTo(e, bx - dx * 1.2, bz - dz * 1.2);
      if (e.nw <= 0 && abs(r.a) < 0.3 && e.temper < 72 && ed < 22) {
        whack(e);
        e.nw = [2.6, 1.7, 1.1][diffI] + random();
      }
    } else {
      const sd = ex * dz - ez * dx > 0 ? 1 : -1;
      r = goTo(e, bx - dx * 8 - dz * sd * 5.5, bz - dz * 8 + dx * sd * 5.5);
    }
  }
  return r;
}
function hotTo(e) {
  if ((e == null ? void 0 : e.pad) && e != me) return as(e, () => hotTo(e));
  HB.e = e;
  HB.cd = 0.75;
  if (!e) return;
  barrelM.visible = true;
  if (e == me) {
    toast("You have it. Bump someone!", 1.1);
    trumpet(0.24, 1.4, 0.5);
    shake = max(shake, 0.35);
  }
}
function stepHot(dt) {
  var _a2;
  const h = HB.e, al = E.filter((e) => !e.out);
  HB.cd -= dt;
  if (!h) return;
  HB.t -= dt;
  const p = h.m.g;
  barrelM.position.set(h.x - sin(h.th) * 1.15 * tw.sc, h.y + 4.15 * tw.sc + abs(sin(h.gait)) * 0.12, h.z - cos(h.th) * 1.15 * tw.sc);
  barrelM.rotation.set(0, h.th, h.st * -0.15);
  const u = HB.t / HB.T, k = 1 + (u < 0.35 ? 0.12 * abs(sin(tNow * 18)) : 0);
  barrelM.scale.setScalar(tw.sc * k);
  for (let i = 0; i < 3; i++) FX.emit(GLOW, barrelM.position.x + rd(0.1), barrelM.position.y + 2 * tw.sc, barrelM.position.z + rd(0.1), rd(4), 3 + random() * 4, rd(4), 0.32, -0.6, 0.5, i ? "#ffd060" : "#ff7a30", 1, 8);
  if ((HB.tk = ((_a2 = HB.tk) != null ? _a2 : 0) - dt) < 0) {
    HB.tk = clamp(u * 0.55, 0.07, 0.5);
    const d = hypot(h.x - me.x, h.z - me.z);
    tone(1500, 1300, 0.03, clamp(0.22 - d / 300, 0.05, 0.2), "square");
  }
  if (HB.cd <= 0 && !NET.guest) {
    for (const o of al) if (o != h && (o.x - h.x) ** 2 + (o.z - h.z) ** 2 < (3.75 * tw.sc) ** 2 && abs(o.y - h.y) < 4) {
      if (h == me) {
        toast(o.name + " has it. Run!", 0.9);
        stats.pass = (stats.pass || 0) + 1;
        tone(500, 1e3, 0.15, 0.25, "triangle");
      }
      hotTo(o);
      break;
    }
  }
  if (HB.t <= 0 && !NET.guest) hotBang();
}
function hotBang() {
  const h = HB.e;
  if (!h) return;
  if (h.save > 0 && !away(h)) {
    h.save--;
    HB.t = HB.T = 5;
    h.temper = min(h.temper, 40);
    if (h == me) toast("Second chance! Pass it on", 1.2);
    hiss(0.3, 0.4, 900);
    return;
  }
  h.out = 1 + E.filter((e) => e.out).length;
  const dx = h.x - PO.x, dz = h.z - PO.z, d = hypot(dx, dz) || 1;
  HB.e = null;
  barrelM.visible = false;
  const { x, y, z } = h;
  h.idle = 0;
  boom(x, y + 3, z, null, 11);
  shove(h, dx / d * 20, dz / d * 20, 24 * sqrt(tw.g));
  h.tum = 1;
  RP.mark(5, h == me ? "I had the firework" : h.name + " had the firework", h);
  toast(h == me ? "You are out!" : h.name + " is out", 1.3);
  cheer(1.4, 0.14);
  RND.hotE = null;
  hotNext();
}
function hotNext() {
  const al = E.filter((e) => !e.out);
  if (al.length < 2) return;
  HB.T = HB.t = 5.2 + al.length * 0.95;
  setTimeoutG(1.5, () => {
    const a = E.filter((e) => !e.out);
    if (phase != "race" || mode != "bomb" || a.length < 2) return;
    if (NET.guest) return;
    hotTo(a[floor(random() * a.length)]);
  });
}
const TMR = [];
const setTimeoutG = (t, f) => TMR.push([t, f]);
function timers(dt) {
  for (let i = TMR.length - 1; i >= 0; i--) if ((TMR[i][0] -= dt) < 0) {
    const f = TMR[i][1];
    TMR.splice(i, 1);
    f();
  }
}
function hotBrain(e, d) {
  const h = HB.e;
  e.nw -= d;
  if (e.out) return { steer: 0, brake: 0 };
  let r;
  if (h == e) {
    let b = 1e9, t = null;
    for (const o of E) {
      if (o == e || o.out) continue;
      const a = abs(slew(e, o.x, o.z)), k = hypot(o.x - e.x, o.z - e.z) + a * 9;
      if (k < b) {
        b = k;
        t = o;
      }
    }
    if (!t) return { steer: 0 };
    const q2 = hypot(t.x - e.x, t.z - e.z);
    r = goTo(e, t.x + sin(t.ph) * t.v * q2 / 60, t.z + cos(t.ph) * t.v * q2 / 60);
    if (e.nw < 0 && abs(r.a) < 0.5 && q2 > 7 && e.temper < 76) {
      whack(e);
      e.nw = 1.3 + random();
    }
  } else {
    let ax = 0, az = 0;
    const cx = (e.x - PO.x) / PO.hl, cz = (e.z - PO.z) / PO.hw, cr = hypot(cx, cz);
    if (h) {
      const dx = e.x - h.x, dz = e.z - h.z, q2 = hypot(dx, dz) || 1, w = q2 < 30 ? 1.4 * (1 - q2 / 34) : 0;
      ax += dx / q2 * w;
      az += dz / q2 * w;
    }
    const k = max(0, cr - 0.55) * 3.2;
    ax -= cx / (cr || 1) * k;
    az -= cz / (cr || 1) * k;
    ax += sin(e.th) * 0.55 + cos(cz * 2 + e.o.top) * 0.15;
    az += cos(e.th) * 0.55;
    for (const o of E) if (o != e && !o.out) {
      const dx = e.x - o.x, dz = e.z - o.z, q2 = hypot(dx, dz) || 1;
      if (q2 < 8) {
        ax += dx / q2 * 0.5;
        az += dz / q2 * 0.5;
      }
    }
    r = goTo(e, e.x + ax * 10, e.z + az * 10);
    if (h && e.nw < 0 && hypot(e.x - h.x, e.z - h.z) < 15 && abs(r.a) < 0.6 && e.temper < 78) {
      whack(e);
      e.nw = 1.6 + random() * 1.5;
    }
  }
  return r;
}
function arenaEdge(e, dt) {
  if (e.out) return;
  if (abs(e.z - PO.z) < GW + 2 && abs(e.x - PO.x) > PO.hl - 2.2) e.x = PO.x + Math.sign(e.x - PO.x) * (PO.hl - 2.2);
  const lx = e.x - PO.x, lz = e.z - PO.z, ox = abs(lx) - PO.hl - 3, oz = abs(lz) - PO.hw - 3;
  if (ox > 0) e.x -= Math.sign(lx) * min(ox, ox * 6 * dt + max(0, ox - 4));
  if (oz > 0) e.z -= Math.sign(lz) * min(oz, oz * 6 * dt + max(0, oz - 4));
}
const FI = 15, FL = { on: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, b: 0, flaps: 3, ro: 0, rs: 0, best: 0, n: 0, d: 0 };
let flyM, hoops = [], flagM = [], zoneM;
const lineP = () => {
  var _a2;
  return (_a2 = FL.p0) != null ? _a2 : FL.p0 = P3(FI, 0);
}, lineA = () => yaw(FI);
const alongL = (x, z) => {
  const p = lineP();
  return (x - p[0]) * DX[FI] + (z - p[2]) * DZ[FI];
};
function flyUp() {
  flyM = mkRider("#ff7a14", true);
  flyM.m = flyM.mat;
  flyM.hat3 = flyM.hat;
  flyM.hat = [];
  flyM.g.visible = false;
  scene.add(flyM.g);
  for (let i = 0; i < 5; i++) {
    const h = new T.Mesh(new T.TorusGeometry(2.7, 0.26, 12, 40), new T.MeshStandardMaterial({ color: "#ffc531", metalness: 0.6, roughness: 0.3, emissive: "#ff7a10", emissiveIntensity: 0.7 }));
    h.castShadow = true;
    h.visible = false;
    scene.add(h);
    hoops.push(h);
  }
  for (let i = 0; i < 6; i++) {
    const g = new T.Group(), p = new T.Mesh(new T.CylinderGeometry(0.07, 0.09, 6.4, 8), goldM());
    p.position.y = 3.2;
    const f = new T.Mesh(new T.PlaneGeometry(2.6, 1.5, 10, 1).translate(1.3, 0, 0), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.8 }));
    f.position.y = 5.6;
    g.add(p, f);
    g.f = f;
    g.traverse((o) => o.castShadow = true);
    g.visible = false;
    scene.add(g);
    flagM.push(g);
  }
  {
    const g = new T.BufferGeometry(), P = [], C = [], c = new T.Color(), w = 8.6, st = (a, b, col) => {
      c.set(col);
      for (let s = a; s < b - 0.01; s += 1) {
        const q2 = (l, s2) => {
          const i = floor(s2 / DS) + FI - 0, k = at(i), f = s2 / DS - floor(s2 / DS), p = P3(k, l, 0.17), n = P3(at(k + 1), l, 0.17);
          return [lerp(p[0], n[0], f), lerp(p[1], n[1], f), lerp(p[2], n[2], f)];
        };
        const A = q2(-w, s), B = q2(w, s), D = q2(-w, s + 1), E_ = q2(w, s + 1);
        P.push(...A, ...D, ...B, ...B, ...D, ...E_);
        for (let i = 0; i < 6; i++) C.push(c.r, c.g, c.b);
      }
    };
    st(-17, -9, "#d23a4a");
    st(-9, -3, "#f0a828");
    st(-3, 0, "#19a07a");
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.computeVertexNormals();
    zoneM = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide, transparent: true, opacity: 0.86, polygonOffset: true, polygonOffsetFactor: -3 }));
    zoneM.receiveShadow = true;
    zoneM.visible = false;
    scene.add(zoneM);
  }
}
function roofAt(x, z, y) {
  let h = floorAt(x, z, y).h;
  const a = SG.get(gk(floor(x / SC), floor(z / SC)));
  if (a) for (const o of a) {
    if (o.y1 > 90 || o.y1 > y + 0.7 || o.y1 <= h) continue;
    const dx = x - o.x, dz = z - o.z;
    if (o.r ? dx * dx + dz * dz < o.r * o.r : abs(dx * o.c - dz * o.s) <= o.hw && abs(dx * o.s + dz * o.c) <= o.hd) h = o.y1;
  }
  return h;
}
const spot = (d) => {
  const p = lineP();
  return [p[0] + DX[FI] * d, p[2] + DZ[FI] * d];
};
function plantFlag(k, d, col) {
  const g = flagM[k], [x, z] = spot(d);
  g.visible = d > 4;
  g.position.set(x + (k - 2.5) * DZ[FI] * 2.2, roofAt(x, z, 60), z - (k - 2.5) * DX[FI] * 2.2);
  g.rotation.y = lineA() + PI / 2;
  g.f.material.color.set(col);
}
function throwRider(q2, lab) {
  var _a2;
  const F = FL, v = (9 + me.v * 0.76) * q2 * (tw.sc > 1 ? 1.1 : tw.sc < 1 ? 0.94 : 1), a = 0.7, th = lineA() + wrap(me.th - lineA()) * 0.4;
  Object.assign(F, { on: 1, t: 0, b: 0, flaps: 3, ro: 0, rs: 7, still: 0, wb: 0, d: 0, wet: 0, x: me.x + sin(me.th) * 2 * tw.sc, y: me.y + 5.6 * tw.sc, z: me.z + cos(me.th) * 2 * tw.sc, vx: sin(th) * v * cos(a), vz: cos(th) * v * cos(a), vy: v * sin(a), cy: th, hoop: 0 });
  me.gr = 0.9;
  me.m.R.g.visible = false;
  flyM.m.userData.tint.value.set(me.o.turban || me.o.cloth).multiplyScalar(1.25);
  (_a2 = WARD.fly) == null ? void 0 : _a2.call(WARD);
  flyM.g.visible = true;
  me.temper = 0;
  trumpet(0.34, q2 > 1.05 ? 1.2 : 1, 1);
  tone(300, 1500, 0.7, 0.22, "triangle");
  hiss(0.6, 0.3, 900, "bandpass", 0, 2600);
  shake = 0.8;
  toast(lab, 1);
  RP.mark(q2 > 1.05 ? 1.8 : 1, "Off he goes");
}
function flap() {
  const F = FL;
  if (F.flaps <= 0 || F.wet) return;
  F.flaps--;
  F.vy = max(F.vy, 0) * 0.6 + 6 * sqrt(tw.g) + 1;
  F.vx *= 1.05;
  F.vz *= 1.05;
  F.fT = 0.45;
  for (let k = 0; k < 8; k++) FX.emit(PETAL, F.x + rd(0.6), F.y, F.z + rd(0.6), rd(3), -2 - random() * 2, rd(3), 0.16, 0, 1.1, "#fff1d6", 1, 3, 1);
  tone(420, 760, 0.09, 0.2, "triangle");
  hiss(0.12, 0.2, 1500);
}
const flyIn = () => PADS.on ? { steer: (() => {
  const b = PADS.list.find((p) => p.id == me.pad);
  return b ? b.id == "kb" ? clamp((keys.r || 0) - (keys.l || 0), -1, 1) : abs(b.x) < 0.1 ? 0 : b.x : 0;
})() } : { steer: clamp((keys.r || 0) - (keys.l || 0) + touch.r - touch.l, -1, 1) };
function stepFly(dt) {
  const F = FL;
  for (const k of [0]) {
    if (me.gr > 0) me.gr = max(0, me.gr - dt * 1.9);
  }
  if (F.on != 1) return;
  F.t += dt;
  F.fT = max(0, (F.fT || 0) - dt);
  const g = 15 * sqrt(tw.g);
  let st = flyIn().steer;
  if (!st && hypot(F.vx, F.vz) > 8) {
    near(F.x, F.z);
    const p = P3(q.i + round(26 / DS), clamp(q.l, -4, 4));
    st = clamp(-wrap(atan2(p[0] - F.x, p[2] - F.z) - atan2(F.vx, F.vz)) * 1.3, -0.75, 0.75);
  }
  const ca = cos(-st * 0.95 * dt), sa = sin(-st * 0.95 * dt);
  {
    const x = F.vx * ca + F.vz * sa, z = F.vz * ca - F.vx * sa;
    F.vx = x;
    F.vz = z;
  }
  F.vy -= g * dt;
  const dr = exp(-0.045 * dt);
  F.vx *= dr;
  F.vz *= dr;
  F.x += F.vx * dt;
  F.y += F.vy * dt;
  F.z += F.vz * dt;
  F.ro += F.rs * dt;
  F.rs *= exp(-1.3 * dt);
  const sp = hypot(F.vx, F.vz);
  hoops.forEach((h2, i) => {
    if (!h2.visible || h2.done) return;
    const dx = F.x - h2.position.x, dy = F.y - h2.position.y, dz = F.z - h2.position.z;
    if (dx * dx + dy * dy + dz * dz < 9.6) {
      h2.done = 1;
      F.hoop++;
      F.vx *= 1.1;
      F.vz *= 1.1;
      F.vy = max(F.vy, 3) + 5 * sqrt(tw.g);
      [660, 880, 1100, 1320].forEach((f, j) => tone(f * (1 + F.hoop * 0.12), f * 1.02, 0.16, 0.2, "triangle", j * 0.06));
      toast(["Ring!", "Two rings!", "Three rings!", "Four rings!", "All five!"][F.hoop - 1], 0.8);
      RP.mark(1.6 + F.hoop * 0.5, "Through the hoop");
      for (let k = 0; k < 26; k++) {
        const a = k / 26 * 6.28;
        FX.emit(GLOW, h2.position.x + DZ[FI] * cos(a) * 2.7, h2.position.y + sin(a) * 2.7, h2.position.z - DX[FI] * cos(a) * 2.7, rd(6) + F.vx * 0.3, rd(6), rd(6) + F.vz * 0.3, 0.5, -0.5, 0.7, "#ffd23c", 1, 2);
      }
    }
  });
  let hit = 0;
  for (const b of [...touching(F.x, F.z, F.y - 1.5, 0.75)]) {
    if (b.st == 1 || abs(b.y - F.y) > b.t.e[1] * b.s + 0.75) continue;
    const n = b.t.n, m = 1 / (1 + b.t.m * 0.25), g_ = b.g;
    wake(b, F.vx * 0.62 * m + rd(3), (3 + random() * 3) * m + max(0, F.vy) * 0.3, F.vz * 0.62 * m + rd(3), 10);
    credit(b, me);
    hit = 1;
    if (["awning", "cot", "tent", "parasol", "hay"].includes(n) && F.vy < 2) {
      F.vy = max(9, -F.vy * 0.92 + 3) * sqrt(tw.g) * (tw.bounce ? 1.15 : 1);
      F.vx *= 1.02;
      F.vz *= 1.02;
      F.rs = rd(9);
      F.b++;
      toast(n == "hay" ? "Hay!" : n == "tent" ? "Boing!" : n == "cot" ? "Trampoline!" : "Boing!", 0.6);
      tone(160, 520, 0.24, 0.35, "triangle");
      RP.mark(1.7, "Boing");
    } else if (n != "orange") {
      const k = 1 - min(0.1, 0.03 * b.t.m);
      F.vx *= k;
      F.vz *= k;
    }
    if (g_.f && !g_.done && g_.p.length > 2) {
      g_.done = 1;
      stats.smash++;
      smashS();
      shake = max(shake, 0.35);
      RP.mark(0.9, "smash");
      for (const o of g_.p) if (o.st != 1 && hypot(o.x - F.x, o.z - F.z) < 3.4) {
        wake(o, F.vx * 0.35 * m + rd(4), 2 + random() * 5, F.vz * 0.35 * m + rd(4), 7);
        credit(o, me);
      }
    }
  }
  const h = resolve(F.x, F.z, F.y - 0.6, 0.45, 0.9);
  if (h.n) {
    F.x = h.px;
    F.z = h.pz;
    const d = F.vx * h.x + F.vz * h.z;
    if (d < 0) {
      F.vx -= 1.35 * d * h.x;
      F.vz -= 1.35 * d * h.z;
      if (-d > 5) {
        F.rs = rd(12);
        F.wb = (F.wb || 0) + 1;
        F.vy = max(F.vy, 0) + (F.wb < 4 ? 10 : 3) * sqrt(tw.g);
        if (F.wb < 4) {
          near(F.x, F.z);
          const w = yaw(q.i);
          F.vx += sin(w) * 9;
          F.vz += cos(w) * 9;
        }
        F.b++;
        tone(130, 50, 0.18, 0.5);
        hiss(0.1, 0.3, 500);
        toast(["Bonk!", "Oof!", "Ouch!"][F.b % 3], 0.6);
        RP.mark(1.5, "Straight into the wall");
        shake = 0.6;
        for (let k = 0; k < 12; k++) FX.emit(SMOKE, F.x, F.y, F.z, h.x * 4 + rd(4), rd(3), h.z * 4 + rd(4), 0.8, 2, 0.8, "#e0a890", 0.5);
      }
    }
  }
  const lake = hypot(F.x - LK.x, F.z - LK.z) < LK.r + 40 && terrain(F.x, F.z) < WY - 0.6;
  if (lake && F.y < WY + 0.3) {
    if (!F.wet) {
      F.wet = 1;
      splash(F.x, F.z, 2);
      toast("Splash!", 0.9);
      RP.mark(2.5, "Splashdown");
    }
    F.vx *= exp(-3 * dt);
    F.vz *= exp(-3 * dt);
    F.vy = 0;
    F.y = WY + 0.05 + 0.12 * sin(tNow * 3);
  } else {
    const f = roofAt(F.x, F.z, F.y);
    if (F.y - 0.55 < f) {
      F.y = f + 0.55;
      const iv = -F.vy;
      if (iv > 2.4) {
        F.vy = iv * (tw.bounce ? 0.84 : 0.55);
        const k = tw.bounce ? 0.95 : 0.82;
        F.vx *= k;
        F.vz *= k;
        F.b++;
        F.rs = rd(6) + iv * 0.5;
        tone(105, 45, 0.16, min(0.6, iv * 0.03));
        hiss(0.12, min(0.35, iv * 0.02), 500, "lowpass");
        if (iv > 9) {
          tone(720 + random() * 300, 420, 0.2, 0.12, "sawtooth", 0.03, 1300);
          shake = max(shake, min(0.8, iv * 0.03));
        }
        RP.mark(min(1.3, iv * 0.05), "Bouncing");
        for (let k2 = 0; k2 < min(18, iv); k2++) FX.emit(SMOKE, F.x + rd(0.8), f + 0.2, F.z + rd(0.8), rd(6), 1 + random() * 2, rd(6), 0.9, 2.2, 0.9, DUST, 0.5);
      } else {
        F.vy = 0;
        const k = exp(-(tw.grip < 0.3 ? 0.7 : 2.1) * dt);
        F.vx *= k;
        F.vz *= k;
        F.rs = sp * 1.1;
      }
    }
  }
  const rest = sp < 1.3 && (F.vy == 0 || F.wet);
  F.still = rest ? F.still + dt : 0;
  F.d = max(0, hypot(F.x - lineP()[0], F.z - lineP()[2]));
  if (F.still > 0.35 || F.t > 17) {
    F.on = 2;
    F.t = 0;
    landed();
  }
}
function landed() {
  const F = FL, d = F.d, b = F.best;
  F.best = max(b, d);
  F.n++;
  me.dist = F.best;
  const lead = max(...E.filter((e) => e != me).map((e) => e.dist || 0));
  toast(`${d.toFixed(0)} m${d > lead ? ", you lead!" : d > b && b ? ", better!" : ""}`, 1.6);
  cheer(1.8, d > lead ? 0.24 : 0.12);
  if (d > lead) trumpet(0.28, 1.15, 1);
  plantFlag(5, F.best, "#ffffff");
  setTimeoutG(1.9, () => {
    var _a2;
    if (mode != "far" || phase != "race") return;
    PADS.on && ((_a2 = FL.q) == null ? void 0 : _a2.length) ? GM.far.turn() : F.n >= GM.far.tries ? closeRound() : GM.far.reset();
  });
}
const _fq = new T.Quaternion(), _fe = new T.Euler(), _fF = V();
function drawFly(dt) {
  var _a2;
  const F = FL, R = flyM, g = R.g;
  if (!g.visible) {
    scarfOff(R);
    return;
  }
  const sp = hypot(F.vx, F.vz), yw = sp > 1 ? atan2(F.vx, F.vz) : F.yw || 0;
  F.yw = yw;
  const st = flyIn().steer, hit = F.t < 0.25 || (F.hT = max(0, (F.hT || 0) - dt)) > 0;
  if (F.b != F.lb) {
    F.lb = F.b;
    F.hT = 0.55;
    F.wx = rd(9) + 4;
    F.wy = rd(5);
    F.wz = rd(9);
  }
  const down = F.on == 2;
  (_a2 = R.dv) != null ? _a2 : R.dv = V();
  _fF.set((F.vx - R.dv.x) / max(dt, 8e-3), (F.vy - R.dv.y) / max(dt, 8e-3), (F.vz - R.dv.z) / max(dt, 8e-3)).multiplyScalar(-0.5);
  R.dv.set(F.vx, F.vy, F.vz);
  _fF.clampLength(0, 160);
  _fe.set(down ? -0.18 : PI / 2 - atan2(F.vy, max(sp, 5)) * 0.85, yw, down ? 0 : -st * 0.55, "YXZ");
  _fq.setFromEuler(_fe);
  if (hit && !down) {
    const a = dt * (1 + F.hT);
    _rq2.setFromEuler(_fe.set((F.wx || 6) * a, (F.wy || 0) * a, (F.wz || 0) * a));
    g.quaternion.multiply(_rq2);
  } else g.quaternion.slerp(_fq, 1 - exp(-(down ? 9 : 6) * dt));
  g.position.set(F.x, F.y - (down ? 0.42 : 0), F.z);
  _rq.copy(g.quaternion).invert();
  _fF.y -= down ? 6 : 12;
  _fF.applyQuaternion(_rq);
  looseAct(R, { down, hit, glide: !hit, flap: F.fT > 0 ? F.fT : 0, st, F: _fF }, dt);
  _rw.set(F.vx, F.vy, F.vz);
  R.szW = 1;
  scarfStep(R, dt, _rw, down ? F.y - 0.5 : -99);
}
const clock = (t) => {
  t = max(0, Math.ceil(t));
  return floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}, trackSpot = (e, j) => {
  const i = at(-6 - j * 5), l = j % 2 ? -3.7 : 3.7, p = P3(i, l);
  return [p[0], p[2], yaw(i), p[1], i, l];
};
const GM = {
  race: { n: "The race", s: "First one round the town wins", how: "First home wins. Whack too much and it hits back.", tough: "Arrows steer, Whack makes it run", tw: ["plain", "moon", "tiny", "giant", "ghee", "bounce", "heads", "bombs", "night", "rain", "chilli"], place: trackSpot, sort: (a, b) => (a.done || 1e9) - (b.done || 1e9) || b.prog - a.prog, res: (e) => fmt(e.done) },
  bill: {
    n: "Rampage",
    s: "Break the most before time runs out",
    how: "Hit everything. Keep the chain going and the damage multiplies.",
    tough: "Hit everything. Keep the chain going",
    tw: ["plain", "bombs", "giant", "tiny", "bounce", "chilli", "rain", "night", "moon", "heads"],
    time: 50,
    place: (e, j) => trackSpot(e, NET.on || PADS.on ? j : e == me ? 0 : j + 1),
    sort: (a, b) => b.bill - a.bill,
    res: (e) => money(e.bill),
    brain(e, d) {
      const r = brain(e, d);
      if (e.rt) return r;
      const t = billAim(e, d);
      if (t) {
        const a = slew(e, t.x, t.z);
        if (abs(a) < 1.1) r.steer = clamp(-a * 3, -1, 1);
        else e.tg = null;
      }
      return r;
    },
    _(e, d) {
      if ((e.lk = (e.lk || 0) - d) < 0) {
        e.lk = 0.22;
        let b = 0;
        e.tg = null;
        const k = 9 + e.v * 0.45;
        for (const p of touching(e.x + sin(e.th) * k, e.z + cos(e.th) * k, e.y, 11)) {
          if (p.st == 1 || p.paid) continue;
          const v = PRICE[p.t.n] || 0;
          if (v < 250) continue;
          const a = abs(slew(e, p.x, p.z));
          if (a > 0.8) continue;
          near(p.x, p.z);
          if (abs(q.l) > HW + 6 && e != me) continue;
          const s = v / (1 + a * 3);
          if (s > b) {
            b = s;
            e.tg = p;
          }
        }
      }
      const t = e.tg;
      return t && !t.paid && t.st != 1 ? t : null;
    },
    tick(d) {
      restock();
    },
    hud: () => ({ big: money(me.bill), lab: mult(me) > 1 ? `Damage ×${mult(me)}` : "Keep the chain going", time: clock(limT), gap: ((o) => o == me ? ["You are the biggest menace", 1] : [`${o.name} is at ${money(o.bill)}`, 0])([...E].sort(GM.bill.sort)[0]) })
  },
  far: {
    n: "Rider throwing",
    s: "Two throws. Longest one counts",
    how: "Space runs up. Space again on the green strip throws. In the air, arrows steer and Space flaps.",
    tough: "Whack to run up. Whack on green to throw. In the air, steer and flap",
    tw: ["plain", "bounce", "moon", "giant", "bombs", "night", "tiny", "rain", "heads"],
    tries: 2,
    ai: 1,
    sort: (a, b) => (b.dist || 0) - (a.dist || 0),
    res: (e) => (e.dist || 0).toFixed(0) + " m",
    place(e, j) {
      if (e == me || e.net) {
        const l2 = NET.on ? e.lane0 || 0 : 0, i2 = at(FI - 60), p2 = P3(i2, l2);
        return [p2[0], p2[2], yaw(i2), p2[1], i2, l2];
      }
      const k = j % 5, i = at(FI - 9 + k * 4), l = (k % 2 ? 1 : -1) * 8.4, p = P3(round(i), l);
      return [p[0], p[2], yaw(round(i)) + (k % 2 ? 1 : -1) * PI * 0.42, p[1], round(i), l];
    },
    init() {
      FL.best = 0;
      FL.n = 0;
      FL.p0 = null;
      const r = rng(RND.seed * 5 + 2 + ((SHOW == null ? void 0 : SHOW.k) || 0)), f = (tw.g < 1 ? 1.55 : 1) * (tw.bounce ? 1.25 : 1);
      E.forEach((e, j) => {
        e.dist = 0;
        if (e != me && !e.net) {
          e.idle = 1;
          if (!NET.guest && !e.pad) e.dist = (84 + random() * 92 + diffI * 15 + ADAPT.v * 300) * f;
        }
      });
      E.forEach((e, j) => j < 5 && plantFlag(j, e.dist, e.o.cloth));
      flagM[5].visible = false;
      hoops.forEach((h, i) => {
        const d = 24 + i * (tw.g < 1 ? 30 : 20) + r.r(-3, 3), [x, z] = spot(d), s = r.r(-7, 7) * (i ? 1 : 0.4);
        h.position.set(x + DZ[FI] * s, lineP()[1] + [12, 15, 14, 12, 9][i] * (tw.g < 1 ? 1.2 : 1) + r.r(-2, 3), z - DX[FI] * s);
        h.rotation.y = lineA();
        h.visible = true;
      });
      zoneM.visible = true;
      for (const m of layout.mud) if (at(m.i - FI + 80) < 160) m.m.visible = false;
      FL.q = null;
      if (PADS.on) {
        const L = PADS.hum();
        this.tries = 1;
        this.sides = new Map(L.map((e, i) => {
          const w = at(FI - 16 - i * 4), p = P3(w, i % 2 ? 8.4 : -8.4);
          return [e, [p[0], p[2], yaw(w) + (i % 2 ? 1 : -1) * PI * 0.42, p[1]]];
        }));
        for (const e of L) {
          const s = this.sides.get(e);
          Object.assign(e, { x: s[0], z: s[1], y: s[3], th: s[2], ph: s[2], idle: 1 });
        }
        FL.q = L.filter((e) => e != L[0]);
        if (me != L[0]) {
          vsave(me);
          vload(L[0]);
        }
        me.idle = 0;
      } else this.tries = 2;
      this.reset(1);
    },
    turn() {
      var _a2;
      plantFlag(E.indexOf(me) < 5 ? E.indexOf(me) : 5, me.dist, me.o.cloth);
      me.idle = 1;
      const s = (_a2 = this.sides) == null ? void 0 : _a2.get(me);
      if (s) Object.assign(me, { x: s[0], z: s[1], y: s[3], th: s[2], ph: s[2], v: 0 });
      me.m.R.g.visible = true;
      vsave(me);
      vload(FL.q.shift());
      me.idle = 0;
      FL.best = 0;
      FL.n = 0;
      this.reset(1);
      toast(me.name + ", your turn", 1.4);
    },
    reset(first) {
      const F = FL;
      F.on = 0;
      F.rd = 0;
      hoops.forEach((h) => h.done = 0);
      flyM.g.visible = false;
      me.m.R.g.visible = true;
      const s = this.place(me);
      Object.assign(me, { x: s[0], z: s[1], y: s[3], th: s[2], ph: s[2], v: 0, air: 0, vy: 0, boost: 0, combo: 0, temper: 0, tan: 0, gr: 0, swim: 0, back: 0, stk: 0, i: s[4] });
      camYaw = me.th;
      camY = null;
      fc_ = 0;
      if (!first) toast("Throw " + (F.n + 1) + " of " + this.tries, 1.1);
    },
    clean() {
      $("twl").textContent = "Whack";
      hoops.forEach((h) => h.visible = false);
      flagM.forEach((h) => h.visible = false);
      zoneM.visible = false;
      flyM.g.visible = false;
      FL.on = 0;
      for (const m of layout.mud) m.m.visible = true;
    },
    brain(e, d) {
      return { steer: 0, brake: 0 };
    },
    ride(inp) {
      if (FL.on) return { steer: 0, brake: me.v > 2 ? 1 : 0, stop: 1 };
      const i = at(me.i + 8), p = P3(i, NET.on ? me.lane0 || 0 : 0), a = slew(me, p[0], p[2]);
      return { steer: clamp(-a * 2.6 + inp.steer * 0.25, -1, 1), brake: 0 };
    },
    whack(e) {
      if (e != me) return 1;
      if (FL.on == 1) {
        flap();
        return 1;
      }
      if (FL.on) return 1;
      const s = alongL(me.x, me.z);
      if (s < -17 || me.tan > 0 || me.v < 6) return 0;
      const d = -s;
      throwRider(d < 3.2 ? 1.13 : d < 9 ? 1.03 : 0.92, d < 3.2 ? "Perfect throw!" : d < 9 ? "Good throw!" : "A bit early");
      return 1;
    },
    tick(d) {
      if (!FL.on) {
        const s = alongL(me.x, me.z);
        if (s > -44 && s < -20 && !FL.rd) {
          FL.rd = 1;
          toast("Throw on green", 0.8);
          tone(700, 700, 0.08, 0.2, "square", 0, 1200);
        }
        if (isTouch) $("twl").textContent = s > -17 ? "Throw" : "Whack";
      } else if (isTouch) $("twl").textContent = FL.on == 1 ? "Flap" : "Whack";
      if (!FL.on && me.tan <= 0 && alongL(me.x, me.z) > 1.2) throwRider(0.76, "Too late!");
      stepFly(d);
      hoops.forEach((h, i) => {
        h.scale.setScalar(h.done ? max(0.01, h.scale.x - d * 3) : 1 + 0.05 * sin(tNow * 3 + i));
        h.rotation.z += d;
      });
      flagM.forEach((f, i) => {
        const p = f.f.geometry.attributes.position;
        for (let k = 0; k < p.count; k++) {
          const x = p.getX(k);
          p.setZ(k, 0.22 * x * sin(tNow * 5 + i - x * 2.2) * 0.6);
        }
        p.needsUpdate = true;
      });
    },
    hud: () => {
      const l = [...E].filter((e) => e != me).sort(GM.far.sort)[0];
      return { big: (FL.on ? FL.d : FL.best).toFixed(0) + " m", lab: FL.on == 1 ? FL.flaps ? `${FL.flaps} ${FL.flaps == 1 ? "flap" : "flaps"} left` : "No flaps left" : FL.best ? "Your best so far" : "Whack to run up", time: `Throw ${min(GM.far.tries, FL.n + 1)} of ${GM.far.tries}`, gap: [`${l.name} leads with ${(l.dist || 0).toFixed(0)} m`, FL.best > l.dist ? 1 : 0] };
    }
  },
  ball: {
    n: "Elephant football",
    s: "Three against three, one very big ball",
    how: "Push the ball into their goal. Space gives it a whack.",
    tough: "Push the ball into their goal",
    tw: ["plain", "moon", "giant", "tiny", "ghee", "bounce", "heads", "bombs", "rain", "night", "chilli"],
    time: 60,
    arena: 1,
    topK: 0.76,
    turnK: 1.45,
    place(e, j) {
      const t = e.team, k = E.filter((o2) => o2.team == t).sort((a, b) => a.id < b.id ? -1 : 1).indexOf(e), s = t ? -1 : 1, x = PO.x - s * (15 + k * 6), z = PO.z + [0, -11, 11][k % 3];
      const o = [x, z, s * PI / 2, PO.y + 0.1, near(x, z).i, 0];
      Object.assign(e, { x, z, y: PO.y + 0.1, th: o[2], ph: o[2], v: 0, air: 0, vy: 0, boost: 0, temper: min(e.temper, 50), tan: 0, back: 0 });
      if (e == me) {
        camYaw = e.th;
        camY = null;
      }
      return o;
    },
    teams() {
      const h = E.filter((e) => e == me || e.net || e.pad), b = E.filter((e) => !h.includes(e));
      h.sort((a, c) => (a.pid || "") < (c.pid || "") ? -1 : 1);
      [...h, ...h.length % 2 ? [b[0], ...b.slice(1)] : b].forEach((e, i) => e.team = h.length < 2 ? e == me || e == b[0] || e == b[1] ? 0 : 1 : i % 2);
    },
    init() {
      BL.on = 1;
      BL.s = [0, 0];
      ballM.visible = true;
      ballHome();
      BL.y = PO.y + BR + 2;
      E.forEach((e) => {
        e.goals = 0;
        e.touch = 0;
      });
      ballM.position.set(BL.x, BL.y, BL.z);
    },
    clean() {
      BL.on = 0;
      ballM.visible = false;
      ringM.visible = false;
    },
    brain: ballBrain,
    tick(d) {
      stepBall(d);
      if ((this.rt = (this.rt || 0) - d) < 0) {
        this.rt = 0.35;
        for (const t of [0, 1]) {
          const L = E.filter((e) => e.team == t).sort((a, b) => hypot(a.x - BL.x, a.z - BL.z) - hypot(b.x - BL.x, b.z - BL.z));
          L.forEach((e, i) => e.role = i);
        }
      }
      for (const e of E) arenaEdge(e, d);
      ringM.visible = true;
      ringM.position.set(BL.x, PO.y + 0.2, BL.z);
      ringM.scale.setScalar(BR + 0.5 + 0.15 * sin(tNow * 5) + max(0, BL.y - PO.y - BR) * 0.12);
    },
    sort: (a, b) => BL.s[b.team] - BL.s[a.team] || (b.goals || 0) - (a.goals || 0) || (b.touch || 0) - (a.touch || 0),
    res: (e) => `${BL.s[e.team]} : ${BL.s[1 - e.team]}${e.goals ? `, scored ${e.goals}` : ""}`,
    hud: () => {
      const a = BL.s[me.team], b = BL.s[1 - me.team];
      return { big: `${a} : ${b}`, lab: a > b ? "You are ahead" : a < b ? "You are behind" : "Level", time: clock(limT), gap: null };
    }
  },
  bomb: {
    n: "Pass the firework",
    s: "Do not be holding it when it goes off",
    how: "If you have the firework, bump someone. If not, run.",
    tough: "Got the firework? Bump someone. If not, run",
    tw: ["plain", "tiny", "ghee", "bounce", "moon", "giant", "heads", "bombs", "rain", "night", "chilli"],
    arena: 1,
    topK: 0.8,
    turnK: 1.45,
    place(e, j) {
      const a = j / 6 * 2 * PI + 0.5, x = PO.x + cos(a) * 19, z = PO.z + sin(a) * 15;
      return [x, z, atan2(PO.x - x, PO.z - z), PO.y + 0.1, near(x, z).i, 0];
    },
    init() {
      E.forEach((e) => {
        e.out = 0;
        e.save = (e == me || e.pad || e.net ? 1 : 0) + pk(e, "wind");
      });
      HB.e = null;
      HB.T = HB.t = 11;
      barrelM.visible = false;
      if (!NET.guest) setTimeoutG(0.05, () => {
        HB.T = HB.t = 11;
        hotTo(E[floor(random() * 6)]);
      });
    },
    clean() {
      HB.e = null;
      barrelM.visible = false;
    },
    brain: hotBrain,
    tick(d) {
      stepHot(d);
      for (const e of E) arenaEdge(e, d);
      const l = E.filter((e) => !e.out);
      if (!freeze && (l.length < 2 || me.out && !NET.on && !PADS.on && me.air == 0 && me.outT > 1.6)) {
        if (l.length > 1) l.sort(() => random() - 0.5).slice(1).forEach((e, i) => e.out = E.filter((o) => o.out).length + 1);
        closeRound();
      }
      if (me.out) me.outT = (me.outT || 0) + d;
    },
    sort: (a, b) => (b.out || 99) - (a.out || 99),
    res: (e) => e.out ? `Out ${ord(e.out)}` : "Last one standing",
    hud: () => {
      const l = E.filter((e) => !e.out).length;
      return { big: HB.e ? HB.t.toFixed(1) : "Ready", lab: HB.e == me ? "You have it!" : HB.e ? HB.e.name + " has it" : "Who is next?", time: l + " left", gap: null };
    }
  }
};
const TILE = [];
let tileM;
function roofUp() {
  const R_ = RF.R, dx = R_ * sqrt(3), dz = R_ * 1.5;
  for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) {
    const c = -a - b, k = max(abs(a), abs(b), abs(c));
    if (k > 4) continue;
    TILE.push({ a, b, k, x: dx * (a + b / 2), z: dz * b, s: 0, y: 0, v: 0, t: 0, i: TILE.length });
  }
  const H_ = 17, top = canvasTex(512, 512, (g2, w, h) => {
    g2.fillStyle = "#ecd3b0";
    g2.fillRect(0, 0, w, h);
    for (let k = 0; k < 2600; k++) {
      g2.fillStyle = `rgba(${random() < 0.5 ? "255,240,214" : "150,96,62"},${0.05 + random() * 0.09})`;
      g2.fillRect(random() * w, random() * h, 2 + random() * 9, 1 + random() * 3);
    }
    g2.translate(w / 2, h / 2);
    const hex = (r) => {
      g2.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * PI / 3 + PI / 6;
        g2.lineTo(cos(a) * r, sin(a) * r);
      }
      g2.closePath();
    };
    g2.lineWidth = 16;
    g2.strokeStyle = "#b0432f";
    hex(238);
    g2.stroke();
    g2.lineWidth = 5;
    g2.strokeStyle = "#d99a34";
    hex(212);
    g2.stroke();
    for (let i = 0; i < 12; i++) {
      g2.save();
      g2.rotate(i * PI / 6);
      g2.beginPath();
      g2.ellipse(104, 0, 62, 21, 0, 0, 7);
      g2.fillStyle = i % 2 ? "#b0432f" : "#0f8f8a";
      g2.fill();
      g2.lineWidth = 4;
      g2.strokeStyle = "#fff1d6";
      g2.stroke();
      g2.restore();
    }
    g2.beginPath();
    g2.arc(0, 0, 42, 0, 7);
    g2.fillStyle = "#d99a34";
    g2.fill();
    g2.lineWidth = 6;
    g2.strokeStyle = "#fff1d6";
    g2.stroke();
  });
  top.anisotropy = 8;
  const g = new T.CylinderGeometry(R_ * 0.985, R_ * 0.94, H_, 6, 6).translate(0, -H_ / 2, 0), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, C = [];
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = n.getY(i) > 0.9;
    if (t) uv.setXY(i, 0.5 + p.getX(i) / (R_ * 2), 0.5 - p.getZ(i) / (R_ * 2));
    else uv.setXY(i, 0.02, 0.02);
    const d = clamp(1 + y / H_ * 0.62, 0.3, 1);
    C.push(...t ? [1, 1, 1] : [0.95 * d, 0.72 * d, 0.52 * d]);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
  tileM = new T.InstancedMesh(g, new T.MeshStandardMaterial({ map: top, vertexColors: true, roughness: 0.82 }), TILE.length);
  tileM.castShadow = tileM.receiveShadow = true;
  tileM.frustumCulled = false;
  tileM.visible = false;
  scene.add(tileM);
  TILE.forEach(tileDraw);
  const at3 = (lx, lz) => {
    const b = lz / dz, a = lx / dx - b / 2, c = -a - b;
    let ra = round(a), rb = round(b), rc = round(c);
    const da = abs(ra - a), db = abs(rb - b), dc = abs(rc - c);
    if (da > db && da > dc) ra = -rb - rc;
    else if (db > dc) rb = -ra - rc;
    return TILE.byK[ra + "," + rb];
  };
  TILE.byK = Object.fromEntries(TILE.map((t) => [t.a + "," + t.b, t]));
  TILE.at = (x, z) => at3(x - RF.x, z - RF.z);
  plat(new K([RF.x, WY + RF.h, RF.z]), 0, 0, 24, 24, (x, z) => {
    if (!RF.on) return -999;
    const t = at3(x, z);
    return t && t.s < 2 ? t.y : -999;
  }, { k: "roof" });
}
const _tq = new T.Quaternion();
function tileDraw(t) {
  const j = t.s == 1 ? 0.05 : 0;
  _e.set(t.rx || 0, 0, t.rz || 0);
  tileM.setMatrixAt(t.i, _m4.compose(PV.set(RF.x + t.x + rd(j), WY + RF.h + t.y + rd(j * 0.5), RF.z + t.z + rd(j)), _tq.setFromEuler(_e), PS.set(1, 1, 1)));
  tileM.setColorAt(t.i, _col.set(t.s == 1 && sin(tNow * 22) > 0 ? "#ff9a7a" : "#ffffff"));
  tileM.instanceMatrix.needsUpdate = true;
  tileM.instanceColor.needsUpdate = true;
}
const alive = (x, z) => {
  const t = TILE.at(x, z);
  return t && t.s == 0 ? t : null;
};
function shakeTile(t) {
  if (t.s) return;
  t.s = 1;
  t.t = 1.35;
  if (me && (RF.x + t.x - me.x) ** 2 + (RF.z + t.z - me.z) ** 2 < 900) {
    hiss(0.7, 0.16, 240, "lowpass");
    tone(70, 52, 0.6, 0.16);
  }
}
function stepTiles(dt) {
  const T_ = GM.roof;
  for (const t of TILE) {
    if (t.s == 1) {
      t.t -= dt;
      if (random() < 0.3) FX.emit(SMOKE, RF.x + t.x + rd(2), WY + RF.h - 0.3, RF.z + t.z + rd(2), rd(1), -2, rd(1), 0.7, 1.6, 0.8, "#d8b48c", 0.5);
      if (t.t < 0) {
        t.s = 2;
        t.v = 0;
        t.wx = rd(0.35);
        t.wz = rd(0.35);
      }
      tileDraw(t);
    } else if (t.s == 2) {
      t.v += 17 * dt;
      t.y -= t.v * dt;
      t.rx = (t.rx || 0) + t.wx * dt;
      t.rz = (t.rz || 0) + t.wz * dt;
      if (!t.sp && t.y < -RF.h + 1) {
        t.sp = 1;
        splash(RF.x + t.x, RF.z + t.z, 2.2);
        if (me) hiss(0.8, 0.3, 500, "lowpass");
      }
      if (t.y < -34) t.s = 3;
      tileDraw(t);
    }
  }
  if (NET.guest) return;
  T_.nt -= dt;
  const up = TILE.filter((t) => t.s == 0);
  if (T_.nt < 0 && up.length > (raceT > 66 ? 0 : raceT > 48 ? 3 : 7)) {
    const n = up.length > 40 ? 2 : 1;
    T_.nt = up.length > 40 ? 1.7 : up.length > 19 ? 1.4 : raceT > 48 ? 2.6 : 1.9;
    const m = max(...up.map((t) => t.k + T_.rnd[t.i])), l = up.sort((a, b) => b.k + T_.rnd[b.i] - a.k - T_.rnd[a.i]);
    for (let i = 0; i < n; i++) shakeTile(l[i]);
  }
}
function roofBrain(e, d) {
  e.nw -= d;
  if (e.out) return { steer: 0, brake: 0 };
  const rx = e.x - RF.x, rz = e.z - RF.z, r = hypot(rx, rz), la = 3.4 * tw.sc + max(0, e.v) * 0.55, ok = (a) => alive(e.x + sin(a) * la, e.z + cos(a) * la) && alive(e.x + sin(a) * la * 0.5, e.z + cos(a) * la * 0.5);
  if (!ok(e.th) || !alive(e.x, e.z)) {
    const a = slew(e, RF.x + sin(e.o.top * 9) * 2, RF.z + cos(e.o.top * 9) * 2);
    const o = { steer: clamp(-a * 3, -1, 1), brake: abs(a) > 0.7 && e.v > 4 ? 1 : 0, a };
    if (!alive(e.x, e.z) && !e.air && random() < d * 2) o.jump = 1;
    return o;
  }
  let b = null, bs = 1e9;
  for (const o of E) {
    if (o == e || o.out) continue;
    const ox = o.x - RF.x, oz = o.z - RF.z, q2 = hypot(ox, oz), dd = hypot(o.x - e.x, o.z - e.z), s = dd - q2 * 0.7 + (o == e.kby ? -4 : 0) + (o == me || o.pad ? [13, 7, 2][diffI] : 0);
    if (s < bs) {
      bs = s;
      b = o;
    }
  }
  let tx = RF.x, tz = RF.z;
  if (b) {
    const ox = b.x - RF.x, oz = b.z - RF.z, q2 = hypot(ox, oz) || 1, dd = hypot(b.x - e.x, b.z - e.z);
    if (r < q2 + 0.5 || dd < 6) {
      tx = b.x + sin(b.ph) * b.v * 0.2;
      tz = b.z + cos(b.ph) * b.v * 0.2;
    } else {
      tx = RF.x + ox / q2 * max(0, q2 - 6);
      tz = RF.z + oz / q2 * max(0, q2 - 6);
    }
  }
  const g = goTo(e, tx, tz);
  if (e.nw < 0 && b && abs(g.a) < 0.35 && hypot(b.x - e.x, b.z - e.z) < 11 && r < 9 && e.temper < 74) {
    whack(e);
    e.nw = [2.4, 1.5, 1][diffI] + random();
  }
  return g;
}
function roofOut(e) {
  if (e.out) return;
  if (e.pad && e != me) return as(e, () => roofOut(e));
  if (e.save > 0) {
    e.save--;
    for (let k = 0; k < 40; k++) FX.emit(DROP, e.x + rd(1.6), WY + 0.3, e.z + rd(1.6), rd(4), 16 + random() * 14, rd(4), 0.22, 0, 1.2, "#dff4f6", 0.9, 14);
    e.air = 1;
    e.airT = 0;
    e.temper = min(e.temper, 30);
    e.rod = 0;
    e.tum = 0;
    e.flop = 0;
    e.stun = 0;
    e.kT = 0;
    {
      let b = null, bs = 1e9;
      for (const t of TILE) {
        if (t.s) continue;
        const x = RF.x + t.x, z = RF.z + t.z, s = t.k * 2.2 + GM.roof.rnd[t.i] + E.reduce((q2, o) => o != e && !o.out ? q2 + max(0, 9 - hypot(o.x - x, o.z - z)) : q2, 0) * 0.8;
        if (s < bs) {
          bs = s;
          b = t;
        }
      }
      if (!b) return void (e.save = 0);
      e.sp = { t: 0, x0: e.x, z0: e.z, y0: max(e.y, WY + 0.5), b };
    }
    splash(e.x, e.z, 2);
    e.im = tNow + 3.4;
    if (e == me) {
      toast("The lake spits you back", 1.4);
      trumpet(0.2, 1.2, 0.6);
    }
    return;
  }
  e.out = 1 + E.filter((o) => o.out).length;
  e.hold && drop(e);
  splash(e.x, e.z, 2.6);
  const by = e.kT > 0 ? e.kby : null;
  if (e == me) {
    toast(by ? `${by.name} pushed you off` : "You fell in", 1.4);
    hiss(1, 0.5, 700, "lowpass");
  } else {
    toast(by == me ? `You pushed ${e.name} off!` : e.name + " is in the lake", 1.2);
    if (by == me) {
      stats.push = (stats.push || 0) + 1;
      emote(me, "laugh", 1.2);
      cheer(1.2, 0.14);
    }
  }
  RP.mark(by == me ? 4.4 : e == me ? 3.2 : 2.6, by == me ? `Goodbye, ${e.name}` : e == me ? "In I go" : e.name + " goes for a swim", e);
}
GM.roof = {
  n: "King of the roof",
  s: "Push everyone into the lake",
  how: "Ram them, flop on them, throw things. The floor falls away.",
  tough: "Ram them, flop on them. The floor falls away",
  tw: ["plain", "tiny", "giant", "bounce", "heads", "ghee", "bombs", "rain", "night", "moon"],
  arena: 1,
  roof: 1,
  push: 1,
  topK: 0.66,
  turnK: 1.7,
  rnd: [],
  place(e, j) {
    const a = j / 6 * 2 * PI + 0.3, x = RF.x + cos(a) * 11.5, z = RF.z + sin(a) * 11.5;
    return [x, z, atan2(RF.x - x, RF.z - z), WY + RF.h, near(x, z).i, 0];
  },
  init() {
    RF.on = 1;
    tileM.visible = true;
    tw.grip = max(tw.grip, 0.42);
    const r = rng(RND.seed + 5);
    this.rnd = TILE.map(() => r() * 0.9);
    this.nt = 9;
    for (const t of TILE) {
      t.s = t.y = t.v = t.rx = t.rz = t.sp = 0;
      tileDraw(t);
    }
    E.forEach((e) => {
      e.out = 0;
      e.y = WY + RF.h;
      e.save = (e == me || e.pad || e.net ? tw.hop || tw.g < 1 || diffI < 1 ? 2 : 1 : 1) + pk(e, "wind");
    });
  },
  clean() {
    RF.on = 0;
    tileM.visible = false;
  },
  brain: roofBrain,
  podium() {
    for (const t of TILE) {
      t.s = t.y = t.rx = t.rz = 0;
      tileDraw(t);
    }
    E.forEach((e, j) => {
      const s = this.place(e, j);
      Object.assign(e, { x: s[0], z: s[1], y: s[3], th: s[2], ph: s[2], v: 0, vy: 0, air: 0, swim: 0, wet: 0, out: 0, tum: 0, flop: 0 });
    });
  },
  tick(d) {
    for (const e of E) {
      const s = e.sp;
      if (!s) continue;
      if (e.out) {
        e.sp = null;
        continue;
      }
      s.t += d / 1.35;
      const k = min(1, s.t), h = k * k * (3 - 2 * k), x1 = RF.x + s.b.x, z1 = RF.z + s.b.z, j = smooth(0.22, 1, k);
      e.x = lerp(s.x0, x1, j);
      e.z = lerp(s.z0, z1, j);
      e.y = lerp(s.y0, WY + RF.h + 0.4, h) + sin(k * PI) * 9;
      e.vy = 0;
      e.v = 2;
      e.air = 1;
      const a = atan2(x1 - s.x0, z1 - s.z0);
      e.th += wrap(a - e.th) * min(1, 6 * d);
      e.ph = e.th;
      if (random() < 0.5) FX.emit(DROP, e.x + rd(1.5), e.y + random() * 2, e.z + rd(1.5), rd(2), -2, rd(2), 0.18, 0, 0.8, "#dff4f6", 0.9, 14);
      if (k >= 1) {
        e.sp = null;
        e.vy = -3;
        e.v = 4;
        e.i = near(e.x, e.z).i;
      }
    }
    stepTiles(d);
    for (const e of E) if (!e.sp && e.y < WY + RF.h - 1.5) {
      const x = e.x - RF.x, z = e.z - RF.z, r = hypot(x, z) || 1, t = TILE.at(e.x, e.z);
      if (t && t.s < 2) {
        e.x += x / r * 16 * d;
        e.z += z / r * 16 * d;
      }
    }
    for (const e of E) if (!freeze && !e.out && !e.sp && !away(e) && e.y < WY + 1.2) roofOut(e);
    const l = E.filter((e) => !e.out);
    if (!freeze && (l.length < 2 || me.out && !NET.on && !PADS.on && me.outT > 1.5)) {
      if (l.length > 1) l.sort((a, b) => hypot(b.x - RF.x, b.z - RF.z) - hypot(a.x - RF.x, a.z - RF.z)).slice(0, -1).forEach((e) => e.out = E.filter((o) => o.out).length + 1);
      closeRound();
    }
    if (me.out) me.outT = (me.outT || 0) + d;
  },
  sort: (a, b) => (b.out || 99) - (a.out || 99),
  res: (e) => e.out ? `In the lake ${ord(e.out)}` : "Last one dry",
  hud: () => {
    const l = E.filter((e) => !e.out).length;
    return { big: l + " left", lab: me.out ? "You are swimming" : alive(me.x, me.z) ? "Stay in the middle" : "Look out!", time: TILE.filter((t) => t.s == 0).length + " stones", gap: null };
  }
};
function ram(A, B, nx, nz) {
  for (const [a, b, s] of [[A, B, 1], [B, A, -1]]) {
    if (a.air && a.flop || b.rm > tNow || a.v < 6 || b.out || b.im > tNow) continue;
    const f = (sin(a.ph) * nx + cos(a.ph) * nz) * s * a.v, g = (sin(b.ph) * nx + cos(b.ph) * nz) * s * b.v, rel = f - max(0, g);
    if (f < 6.5 || rel < 5) continue;
    b.rm = tNow + 0.55;
    const k = (3 + rel * 0.44) * (a.boost > 0 ? 1.25 : 1);
    knockBy(b, a, nx * s * k, nz * s * k, 1.8 + rel * 0.08);
    if (!away(a)) {
      a.v *= 0.35;
      a.boost = min(a.boost, 0.2);
      a.rm = tNow + 0.25;
    }
    if (a == me) {
      tone(110, 40, 0.25, 0.7);
      hiss(0.12, 0.4, 500, "lowpass");
      shake = max(shake, 0.5);
      RP.mark(1.1, "Out of the way");
    } else if (b == me) tone(100, 36, 0.28, 0.8);
    return;
  }
}
const billAim = (e, d) => GM.bill._(e, d);
const ORDER = ["race", "bill", "far", "ball", "bomb", "roof"];
let fc_ = 0;
