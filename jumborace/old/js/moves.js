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
const PERKS = {
  beans: { n: "Bean curry", t: "Jump again in the air. Smelly.", i: '<path d="M6 15c-3-1-4-5-1-7s6 0 7 3 5 3 7 1" fill="none" stroke="#7a4a1e" stroke-width="4" stroke-linecap="round"/><circle cx="17" cy="6" r="2" fill="#8fbf4a"/><circle cx="20.5" cy="8.5" r="1.3" fill="#8fbf4a"/>' },
  bottom: { n: "Big bottom", t: "Belly flops hit twice as far.", i: '<circle cx="8.5" cy="11" r="6" fill="#9a9298"/><circle cx="15.5" cy="11" r="6" fill="#8b838a"/><path d="M3 20h18" stroke="#e0205c" stroke-width="2.4" stroke-linecap="round"/>' },
  sticky: { n: "Sticky trunk", t: "Grab from further. Throw harder.", i: '<path d="M5 4c0 9 3 14 9 14 4 0 5-3 4-5" fill="none" stroke="#8b838a" stroke-width="4.4" stroke-linecap="round"/><circle cx="18" cy="9" r="3" fill="#b5532c"/>' },
  long: { n: "Longer stick", t: "Reach rivals from much further away.", i: '<path d="M4 20L20 4" stroke="#c0143f" stroke-width="3.6" stroke-linecap="round"/><path d="M8 16l2-2M13 11l2-2" stroke="#ffc53a" stroke-width="3.6"/>' },
  skin: { n: "Thick skin", t: "Its temper rises half as fast.", i: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" fill="#8b838a" stroke="#3a0b22" stroke-width="1.4"/>' },
  feet: { n: "Quick feet", t: "A little faster, all the time.", i: '<path d="M4 17h12a4 4 0 0 0 4-4l-6-2-3-6H6z" fill="#e0205c"/><path d="M1 9h4M1 13h3" stroke="#0f8f8a" stroke-width="2" stroke-linecap="round"/>' },
  heavy: { n: "Second lunch", t: "Harder to push. You push harder.", i: '<ellipse cx="12" cy="14" rx="9" ry="7" fill="#8b838a"/><path d="M8 5h8l-1 3H9z" fill="#ffb21a"/>' },
  crack: { n: "Firecracker stick", t: "Perfect whacks drop a lit firework.", i: '<rect x="7" y="8" width="10" height="12" rx="2" fill="#c8102e"/><path d="M12 8c0-4 4-3 4-6" fill="none" stroke="#3a0b22" stroke-width="1.8"/><circle cx="16.5" cy="2.5" r="2" fill="#ffc531"/>' },
  peel: { n: "Banana habit", t: "Every whack drops a peel behind you.", i: '<path d="M12 4v8M12 12c-4 0-7 3-8 7 4 0 7-2 8-5 1 3 4 5 8 5-1-4-4-7-8-7z" fill="#ffd428" stroke="#8a6a10" stroke-width="1.3"/>' },
  mouse: { n: "Mouse in the pocket", t: "Rivals near you panic and slow down.", i: '<ellipse cx="13" cy="14" rx="7" ry="5" fill="#8a7a70"/><circle cx="7.5" cy="9.5" r="3" fill="#b89a90"/><path d="M19 15c3 0 3 4 1 5" fill="none" stroke="#b89a90" stroke-width="1.6"/>' },
  wind: { n: "Second chance", t: "Once a round, you bounce back.", i: '<path d="M12 20C4 14 3 10 5 7s6-2 7 1c1-3 5-4 7-1s1 7-7 13z" fill="#e0205c"/>' },
  coin: { n: "Lucky coin", t: "Three extra points every round.", i: '<circle cx="12" cy="12" r="8.5" fill="#ffb21a" stroke="#a85f08" stroke-width="1.6"/><path d="M9 8h6M9 11h6M9 8c5 0 5 5 0 5l5 4" fill="none" stroke="#a85f08" stroke-width="1.6"/>' }
};
const PKS = Object.keys(PERKS), pk = (e, k) => {
  var _a2;
  return ((_a2 = e.pk) == null ? void 0 : _a2[k]) || 0;
};
const PEELS = [], GRABS = { pot: 1, crate: 1, barrel: 1, melon: 1, brass: 1, hay: 1, sack: 1, bomb: 1, stool: 1, plant: 1, drumP: 1, rock: 1, coconut: 1, wheel: 1, cot: 1, parasol: 1, cart: 1, bale: 1 };
let peelG;
function anger(e, n) {
  if (e.tan > 0 || e.out || e.rod > 0) return;
  e.temper += n * (pk(e, "skin") ? 0.5 : 1);
  if (e.temper >= 100) blow(e);
}
const away = (o) => o.net || NET.guest && o != me;
const near2 = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
function jump(e) {
  if (freeze || e.tan > 0 || e.rod > 0 || e.out || e.idle || e.stun > 0 || e.noR > 0 || mode == "far") return;
  const mine = e == me, vj = 12 * pow(tw.g, 0.4);
  if (e.air && !(e.airT < 0.32 && !e.jp && !e.tum)) {
    if (!pk(e, "beans") || e.dj) return flop(e);
    e.dj = 1;
    e.vy = max(e.vy, 0) * 0.3 + vj * 0.95;
    e.flop = 0;
    e.v = min(e.v + 5, 36);
    for (let k = 0; k < 16; k++) FX.emit(SMOKE, e.x - sin(e.th) * 2 * tw.sc, e.y + 1.6 * tw.sc, e.z - cos(e.th) * 2 * tw.sc, -sin(e.th) * 9 + rd(3), -3 + rd(2), -cos(e.th) * 9 + rd(3), 0.8, 2.8, 1.4, k % 2 ? "#a8c25a" : "#8aa84a", 0.6);
    if (near2(e, me) < 2500) {
      tone(120, 58, 0.38, 0.4, "sawtooth", 0, 260);
      tone(92, 64, 0.3, 0.3, "square", 0.1, 200);
    }
    if (mine) {
      stats.fart = (stats.fart || 0) + 1;
      RP.mark(1.2, "Bean curry");
      emote(e, "laugh", 0.7);
    }
    return;
  }
  if (e.jcd > 0) return;
  e.jcd = 0.22;
  e.jp = 1;
  e.vy = e.swim ? 8 : vj * (e.boost > 0 ? 1.06 : 1);
  e.y += 0.2;
  e.air = 1;
  e.airT = 0;
  e.trick = 0;
  e.dj = 0;
  e.flop = 0;
  e.lift = 0;
  e.squash = 0.7;
  if (near2(e, me) < 1600) tone(150, 430, 0.2, mine ? 0.32 : 0.1, "triangle");
  if (mine) {
    hiss(0.12, 0.2, 700, "lowpass");
  }
  for (let k = 0; k < 10; k++) {
    const a = k / 10 * 6.28;
    FX.emit(SMOKE, e.x + cos(a) * 1.3 * tw.sc, e.y + 0.2, e.z + sin(a) * 1.3 * tw.sc, cos(a) * 5, 1, sin(a) * 5, 1, 2, 0.8, DUST, 0.5);
  }
}
function flop(e) {
  if (!e.air || e.flop || e.airT < 0.1 || e.tan > 0 || e.tum) return;
  e.flop = 1;
  e.vy = min(e.vy, 0) - 19 * pow(tw.g, 0.3);
  e.v *= 0.75;
  if (e == me) tone(900, 180, 0.32, 0.2, "triangle");
}
function flopLand(e) {
  e.flop = 0;
  e.stun = 0.38;
  e.v *= 0.25;
  const r = (6.4 + pk(e, "bottom") * 5) * (tw.sc > 1 ? 1.25 : tw.sc < 1 ? 0.8 : 1), { x, z } = e, y = floorAt(x, z, e.y + 1).h, mine = e == me, nr = near2(e, me) < 3600;
  for (const o of [...touching(x, z, y - 0.5, r)]) {
    if (o.st == 1) continue;
    const dx = o.x - x, dz = o.z - z, d = hypot(dx, dz) || 1, k = 1 - d / (r + 3), m = 1 / (1 + o.t.m * 0.25);
    o.by = e;
    wake(o, dx / d * 10 * k * m, (8 + random() * 6) * k * m + 1.5, dz / d * 10 * k * m, 9);
    credit(o, e);
  }
  let n = 0;
  for (const o of E) if (o != e && !o.out && abs(o.y - y) < 4) {
    const dx = o.x - x, dz = o.z - z, d = hypot(dx, dz) || 1;
    if (d < r + 1) {
      const k = 1 - d / (r + 4);
      const q = mode == "roof" ? 0.55 : 1;
      knockBy(o, e, dx / d * 17 * k * q, dz / d * 17 * k * q, (5 + 8 * k) * (q < 1 ? 0.7 : 1));
      n++;
    }
  }
  if (mode == "ball") {
    const dx = BL.x - x, dz = BL.z - z, d = hypot(dx, dz) || 1;
    if (d < r + 3) {
      const k = 22 * (1 - d / (r + 5));
      BL.vx += dx / d * k;
      BL.vz += dz / d * k;
      BL.vy += 9;
      BL.last = e;
    }
  }
  for (let k = 0; k < (isPhone ? 20 : 44); k++) {
    const a = k / 44 * 6.28 * 2.2;
    FX.emit(SMOKE, x + cos(a) * 1.8, y + 0.3, z + sin(a) * 1.8, cos(a) * (r * 2.1), 1 + random() * 2.5, sin(a) * (r * 2.1), 1.4, 2.4, 1.1, DUST, 0.6);
  }
  waveAt(x, y + 0.12, z, r);
  RP.ev("wave", x, y + 0.12, z, r);
  if (nr) {
    tone(80, 24, 0.5, mine ? 0.95 : 0.35);
    hiss(0.35, mine ? 0.5 : 0.18, 260, "lowpass");
    if (mine) shake = 1.1;
  }
  if (mine) {
    stats.flop = (stats.flop || 0) + 1;
    toast(n > 1 ? `Belly flop ×${n}!` : "Belly flop!", 0.8);
    if (n) emote(e, "laugh", 0.8);
    RP.mark(1.1 + n * 1.3, "Belly flop");
  }
}
const WAVES = [];
function waveAt(x, y, z, r) {
  let w = WAVES.find((w2) => w2.t > 1);
  if (!w) {
    if (WAVES.length > 4) w = WAVES[0];
    else {
      const m = new T.Mesh(new T.RingGeometry(0.82, 1, 56).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: "#fff1d0", transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
      m.layers.set(WET);
      scene.add(m);
      WAVES.push(w = { m });
    }
  }
  w.t = 0;
  w.r = r;
  w.m.position.set(x, y, z);
  w.m.visible = true;
}
const stepWaves = (dt) => {
  for (const w of WAVES) if (w.t <= 1) {
    w.t += dt * 2.6;
    const s = w.r * (0.2 + 0.95 * (1 - (1 - min(1, w.t)) ** 2.4));
    w.m.scale.set(s, 1, s);
    w.m.material.opacity = 0.75 * max(0, 1 - w.t);
    if (w.t > 1) w.m.visible = false;
  }
};
function knockBy(o, by, ix, iz, vy) {
  if (o.im > tNow) return;
  if (o.pad && o != me) return as(o, () => knockBy(o, by, ix, iz, vy));
  if (away(o)) {
    if (by && !away(by)) NET.hit(o, "k", by, ix, iz, vy);
    return;
  }
  const h = (pk(o, "heavy") ? 0.55 : 1) * ((o == me || o.pad) && mode == "roof" ? 0.55 : 1) * (by && pk(by, "heavy") ? 1.3 : 1);
  shove(o, ix * h, iz * h, vy * sqrt(tw.g) * (0.6 + 0.4 * h));
  o.kby = by;
  o.kT = 4;
  hangOn(o, ix, iz);
  if (o == me) {
    emote(o, "ouch", 0.8);
    shake = max(shake, 0.6);
    trumpet(0.16, 1.25, 0.4);
  }
}
function hangOn(o, ix, iz) {
  const R = o.m.R;
  if (R.hang <= 0) {
    R.hang = 1.25;
    R.side = ix * cos(o.th) - iz * sin(o.th) > 0 ? -1 : 1;
  }
}
function stickHit(e) {
  const rch = (4.6 + pk(e, "long") * 3.6) * max(0.8, tw.sc);
  let b = null, bd = rch;
  for (const o of E) {
    if (o == e || o.out || o.idle || o.tan > 0 || abs(o.y - e.y) > 3.5 || o.sh > 0 || mode == "ball" && o.team == e.team) continue;
    const d = hypot(o.x - e.x, o.z - e.z);
    if (d < bd) {
      bd = d;
      b = o;
    }
  }
  if (!b) return;
  b.sh = 0.9;
  if (away(b)) {
    if (!away(e)) NET.hit(b, "b", e);
  } else bonked(b, e);
  for (let k = 0; k < 9; k++) FX.emit(GLOW, (b.x + e.x) / 2, b.y + 4.4 * tw.sc, (b.z + e.z) / 2, rd(7), rd(5) + 2, rd(7), 0.3, -0.5, 0.35, "#ffe08a", 1, 5);
  if (e == me) {
    stats.bonk = (stats.bonk || 0) + 1;
    tone(620, 240, 0.09, 0.35, "square", 0, 900);
    toast("Bonk, " + b.name + "!", 0.6);
    RP.mark(1.2, "Bonk, " + b.name);
    emote(e, "laugh", 0.7);
  } else if (b != me && near2(b, me) < 900) tone(560, 220, 0.07, 0.12, "square", 0, 900);
}
function bonked(b, e) {
  if (b.pad && b != me) return as(b, () => bonked(b, e));
  const dx = b.x - e.x, dz = b.z - e.z, d = hypot(dx, dz) || 1;
  b.boost = 0;
  b.v *= 0.72;
  b.hoV *= 1;
  hangOn(b, dx, dz);
  b.m.R.em = { k: "ouch", t: 0, d: 0.7 };
  const s = 2.6;
  b.x += dx / d * 0.4;
  b.z += dz / d * 0.4;
  b.ph = atan2(sin(b.ph) * b.v + dx / d * s, cos(b.ph) * b.v + dz / d * s);
  anger(b, b == me ? 6 : 26);
  if (b == me) {
    tone(500, 180, 0.1, 0.35, "square", 0, 800);
    toast(e.name + " hit you!", 0.7);
    shake = max(shake, 0.4);
  }
}
function trunk(e) {
  if (freeze || e.tan > 0 || e.rod > 0 || e.out || e.idle || e.noR > 0 || mode == "far") return;
  if (e.hold) return toss(e);
  if (e.item) return useItem(e);
  if (e.tcd > 0) return;
  e.tcd = 0.45;
  const sc = tw.sc, rc = (4.4 + pk(e, "sticky") * 3.2) * max(0.75, sc), fx = e.x + sin(e.th) * 3 * sc, fz = e.z + cos(e.th) * 3 * sc;
  let b = null, bs = 1e9;
  for (const o of touching(fx, fz, e.y - 0.4, rc)) {
    if (!GRABS[o.t.n] || o.st == 1) continue;
    const a = abs(slew(e, o.x, o.z)), d = hypot(o.x - fx, o.z - fz);
    if (a > 1.15) continue;
    const s = d + a * 3 - (o.t.n == "bomb" ? 3 : 0);
    if (s < bs) {
      bs = s;
      b = o;
    }
  }
  for (const o of LIVE) {
    if (!GRABS[o.t.n] || (o.x - fx) ** 2 + (o.z - fz) ** 2 > rc * rc || abs(o.y - e.y - 1.5) > 3.5 || abs(slew(e, o.x, o.z)) > 1.15) continue;
    const s = hypot(o.x - fx, o.z - fz) + 1;
    if (s < bs) {
      bs = s;
      b = o;
    }
  }
  let r = null, rd2 = (5.2 + pk(e, "sticky") * 2.6) * max(0.8, sc);
  for (const o of E) {
    if (o == e || o.out || o.idle || o.noR > 0 || o.imm > 0 || o.tan > 0 || mode == "ball" && o.team == e.team) continue;
    const d = hypot(o.x - e.x, o.z - e.z);
    if (d < rd2 && abs(slew(e, o.x, o.z)) < 1 && abs(o.y - e.y) < 3) {
      rd2 = d;
      r = o;
    }
  }
  e.reT = 0.34;
  if (r && !(e.scd > 0) && (e == me || random() < 0.35)) {
    e.scd = e == me ? 3.5 : 9;
    return steal(e, r);
  }
  if (!b) {
    if (e == me) hiss(0.12, 0.16, 900, "bandpass", 0, 500);
    return;
  }
  const l = LIVE.indexOf(b);
  if (l >= 0) LIVE.splice(l, 1);
  else if (b.st != 1) pOut(b);
  credit(b, e);
  b.st = 1;
  b.moved = 1;
  b.by = e;
  b.vx = b.vy = b.vz = 0;
  if (b.t.n == "bomb") {
    const i = BOMBS.indexOf(b);
    if (i >= 0) BOMBS.splice(i, 1);
    b.fuse = 9;
    BOMBS.push(b);
  }
  e.hold = b;
  e.hx = [b.x, b.y, b.z];
  e.hT = 0;
  swD = true;
  if (e == me) {
    tone(300, 620, 0.1, 0.25, "triangle");
    stats.grab = (stats.grab || 0) + 1;
    icon();
  }
}
const PNAME = { pot: "pot", crate: "crate", barrel: "barrel", melon: "melon", brass: "brass pot", hay: "hay bale", sack: "sack", bomb: "firework", stool: "stool", plant: "flower pot", drumP: "drum", rock: "rock", coconut: "coconut", wheel: "wheel", cot: "bed", parasol: "parasol", cart: "cart", bale: "cloth" };
const _hp = V();
function carry(e, dt) {
  const b = e.hold;
  if (!b) return;
  if (e.out || e.tan > 0 || e.noR > 0) {
    drop(e);
    return;
  }
  e.hT += dt;
  e.m.B.t8.getWorldPosition(_hp);
  const k = smooth(0, 0.22, e.hT), r = b.t.br * b.s * 0.55 + 0.1;
  _hp.y += r * 0.55;
  _hp.x += sin(e.th) * r;
  _hp.z += cos(e.th) * r;
  b.x = lerp(e.hx[0], _hp.x, k);
  b.y = lerp(e.hx[1], _hp.y, k);
  b.z = lerp(e.hx[2], _hp.z, k);
  _dq.setFromAxisAngle(_a.set(0, 1, 0), e.th);
  b.q.slerp(_dq, 1 - exp(-9 * dt));
  pWrite(b);
  if (b.t.n == "bomb") b.fuse = max(b.fuse, 1.2);
}
function release(b, vx, vy, vz) {
  b.st = 2;
  pIn(b);
  b.age = 0;
  wake(b, vx, vy, vz, 9);
  swD = true;
}
function drop(e) {
  const b = e.hold;
  e.hold = null;
  if (b) release(b, rd(3), 3, rd(3));
  if (e == me) icon();
}
function toss(e) {
  const b = e.hold;
  e.hold = null;
  e.thT = 0;
  const pw = 1 + pk(e, "sticky") * 0.35, v0 = (30 + max(0, e.v) * 0.55) * pw;
  let tx = null, bs = 1e9;
  for (const o of E) {
    if (o == e || o.out || o.idle || mode == "ball" && o.team == e.team) continue;
    const d = hypot(o.x - e.x, o.z - e.z), a = abs(slew(e, o.x, o.z));
    if (d > 48 || a > 0.5 + pk(e, "sticky") * 0.2) continue;
    const s = d + a * 46;
    if (s < bs) {
      bs = s;
      tx = o;
    }
  }
  let vx = sin(e.th) * v0, vz = cos(e.th) * v0, vy = 5.5;
  const g = 20 * tw.g;
  if (tx) {
    let t = 0.4;
    for (let i = 0; i < 3; i++) {
      const dx = tx.x + sin(tx.ph) * tx.v * t - b.x, dz = tx.z + cos(tx.ph) * tx.v * t - b.z;
      t = clamp(hypot(dx, dz) / v0, 0.12, 1.5);
      vx = dx / t;
      vz = dz / t;
      vy = (tx.y + 2.6 * tw.sc - b.y) / t + g * t * 0.5;
    }
  }
  b.thr = e;
  b.hot = 1.9;
  release(b, vx, vy, vz);
  b.by = e;
  if (b.t.n == "bomb") {
    b.fuse = tx ? 1.5 : 1.1;
    if (!BOMBS.includes(b)) BOMBS.push(b);
  }
  if (e == me) {
    hiss(0.16, 0.35, 1400, "bandpass", 0, 3200);
    trumpet(0.12, 1.3, 0.3);
    icon();
  }
  RP.ev("toss", b);
}
function thrown(dt) {
  for (const b of LIVE) {
    if (!(b.hot > 0)) continue;
    b.hot -= dt;
    for (const o of E) {
      if (o == b.thr || o.out || away(o) && away(b.thr)) continue;
      const y = o.y + 2.4 * tw.sc, dx = b.x - o.x, dy = b.y - y, dz = b.z - o.z;
      if (dx * dx + dz * dz + dy * dy * 0.5 < (2.5 * tw.sc + b.t.br * b.s * 0.5) ** 2) {
        splat(o, b);
        break;
      }
    }
  }
}
function splat(o, b) {
  var _a2;
  const e = b.thr, k = b.t.n, v = hypot(b.vx, b.vz) || 1, nx = b.vx / v, nz = b.vz / v, m = clamp(b.t.m, 0.5, 2.4);
  b.hot = 0;
  if (k == "bomb") {
    b.fuse = 0.01;
  } else {
    const hv = { barrel: 1.5, crate: 1.2, hay: 1.35, cart: 2, rock: 1.4, cot: 1.3, drumP: 1 }[k] || 0.8;
    const q = mode == "roof" ? 0.7 : 1;
    knockBy(o, e, nx * 9 * hv * q, nz * 9 * hv * q, 2.5 + 3 * hv);
    if (!away(o)) {
      o.boost = 0;
      anger(o, o == me ? 5 : 20);
    }
    if (k == "melon" || k == "coconut" || k == "plant") {
      o.blind = max(o.blind, 1.1);
      o.m.mat.userData.hol.value.set(k == "melon" ? "#e8384a" : "#8a5a34");
      o.hoV = 0.9;
    }
    if (k == "brass" || k == "drumP") {
      for (const q2 of [1, 2.41, 3.9]) tone(420 * q2, 410 * q2, 0.8, 0.12, "sine");
    }
    if (FRAG[k]) shatter1(b);
    else {
      b.vx *= -0.25;
      b.vz *= -0.25;
      b.vy = 5;
    }
  }
  if (e.pad && e != me) as(e, () => {
    var _a3;
    stats.hits = (stats.hits || 0) + 1;
    toast(`${((_a3 = PNAME[k]) == null ? void 0 : _a3.replace(/^./, (c) => c.toUpperCase())) || "Hit"}, meet ${o.name}`, 0.9);
  });
  if (e == me) {
    stats.hits = (stats.hits || 0) + 1;
    toast(`${((_a2 = PNAME[k]) == null ? void 0 : _a2.replace(/^./, (c) => c.toUpperCase())) || "Hit"}, meet ${o.name}`, 0.9);
    tone(760, 1140, 0.12, 0.2, "triangle");
    emote(e, "laugh", 0.9);
    RP.mark(2, `Special delivery for ${o.name}`, o);
  } else if (o == me) {
    toast(`${e.name} threw a ${PNAME[k] || "thing"} at you`, 1);
    emote(o, "fist", 1);
    RP.mark(1.6, "Rude");
  }
}
const LOOSE = [];
function looseRider(o, vx, vy, vz) {
  let L = LOOSE.find((l) => !l.on);
  if (!L) {
    if (LOOSE.length > 2) L = LOOSE[0];
    else {
      const R = mkRider("#ff7a14", false);
      setTimeout(() => {
      }, 0);
      scene.add(R.g);
      LOOSE.push(L = { R });
    }
  }
  L.R.mat.userData.tint.value.set(o.o.turban || o.o.cloth).multiplyScalar(1.25);
  L.R.sc.m.material.color.set(o.o.turban || o.o.cloth);
  L.R.first = 1;
  L.R.sc.rst = 1;
  L.R.limp = 1;
  o.m.R.photo ? FACE3.put(L.R, o.m.R.pi, o.m.R.B.mo.scale.x > 0.5) : FACE3.off(L.R);
  MUG.cut(o, 2.4);
  const g = o.m.R.g;
  g.getWorldPosition(_hp);
  g.getWorldQuaternion(L.R.g.quaternion);
  Object.assign(L, { on: 1, o, x: _hp.x, y: _hp.y + 0.4, z: _hp.z, vx, vy, vz, t: 0, wx: rd(9), wz: rd(9), down: 0 });
  L.R.g.scale.setScalar(1.3 * tw.sc);
  L.R.g.visible = true;
  return L;
}
function steal(e, o) {
  const s = sin(e.th), c = cos(e.th), v = 16 + e.v * 0.5;
  if (away(o) && !away(e)) NET.hit(o, "s", e);
  o.noR = o == me || o.net || o.pad ? 1.7 : 3.2;
  o.imm = o == me || o.pad ? 9 : 5.5;
  if (o.pad && o != me) as(o, () => toast(`${e.name} took your rider!`, 1.2));
  o.boost = 0;
  o.combo = 0;
  if (o.hold) drop(o);
  const L = looseRider(o, s * v * 0.8 + rd(5), 15 * sqrt(tw.g) + random() * 3, c * v * 0.8 + rd(5));
  o.m.R.g.visible = false;
  o.th += rd(0.6);
  e.thT = 0;
  const nr = near2(o, me) < 2500;
  if (nr) {
    tone(420, 1500, 0.6, 0.24, "triangle");
    trumpet(0.2, 1.15, 0.6);
  }
  if (e == me) {
    stats.steal = (stats.steal || 0) + 1;
    toast(`You threw away ${o.name}'s rider`, 1.1);
    emote(e, "laugh", 1.2);
    RP.mark(3.4, `${o.name} has lost his rider`, o);
  } else if (o == me) {
    toast(`${e.name} took your rider!`, 1.2);
    shake = 0.7;
    RP.mark(2.8, "Rider stolen");
  }
  return L;
}
function stepLoose(dt) {
  for (const L of LOOSE) {
    if (!L.on) continue;
    const o = L.o;
    L.t += dt;
    const px = L.vx, py = L.vy, pz = L.vz;
    if (!L.down) {
      L.vy -= 22 * tw.g * dt;
      L.x += L.vx * dt;
      L.y += L.vy * dt;
      L.z += L.vz * dt;
      const f = max(floorAt(L.x, L.z, L.y).h, hypot(L.x - LK.x, L.z - LK.z) < LK.r + 40 ? WY : -99);
      if (L.y < f + 0.4 * tw.sc) {
        L.y = f + 0.4 * tw.sc;
        if (L.vy < -3) {
          L.vy *= -0.42;
          L.vx *= 0.6;
          L.vz *= 0.6;
          L.wx = rd(8);
          L.wz = rd(8);
          tone(120, 60, 0.1, 0.2);
          for (let k = 0; k < 8; k++) FX.emit(SMOKE, L.x + rd(0.6), f + 0.2, L.z + rd(0.6), rd(4), 1.5, rd(4), 0.8, 2, 0.8, DUST, 0.5);
        } else {
          L.vy = 0;
          L.vx *= 1 - 5 * dt;
          L.vz *= 1 - 5 * dt;
          if (hypot(L.vx, L.vz) < 1.2) L.down = 1;
        }
      }
      const h = resolve(L.x, L.z, L.y - 0.4, 0.4, 0.8);
      if (h.n) {
        L.x = h.px;
        L.z = h.pz;
        const d = L.vx * h.x + L.vz * h.z;
        if (d < 0) {
          L.vx -= 1.5 * d * h.x;
          L.vz -= 1.5 * d * h.z;
        }
      }
    }
    const back = !(o.noR > 0);
    if (back) {
      L.on = 0;
      L.R.g.visible = false;
      scarfOff(L.R);
      o.m.R.g.visible = true;
      o.m.R.first = 1;
      o.m.R.hang = 0.9;
      o.m.R.side = random() < 0.5 ? 1 : -1;
      for (let k = 0; k < 10; k++) FX.emit(SMOKE, o.x + rd(1), o.y + 4 * tw.sc, o.z + rd(1), rd(3), 2, rd(3), 0.9, 2, 0.7, "#f0e0c8", 0.6);
      if (o == me) toast("Back on!", 0.6);
      continue;
    }
    drawLoose(L, dt, px, py, pz);
  }
}
function drawLoose(L, dt, px = L.vx, py = L.vy, pz = L.vz) {
  var _a2;
  const g = L.R.g;
  if (!L.down) {
    _rq2.setFromEuler(_fe.set(L.wx * dt, 2 * dt, L.wz * dt));
    g.quaternion.multiply(_rq2);
  } else {
    _fq.setFromEuler(_fe.set(-0.15, (_a2 = L.yw) != null ? _a2 : L.yw = random() * 6, 0, "YXZ"));
    g.quaternion.slerp(_fq, 1 - exp(-8 * dt));
  }
  if (!L.down) L.yw = null;
  g.position.set(L.x, L.y + (L.down ? -0.1 : 0), L.z);
  _fF.set(L.vx - px, L.vy - py, L.vz - pz).multiplyScalar(-0.5 / max(dt, 8e-3)).clampLength(0, 150);
  _rq.copy(g.quaternion).invert();
  _fF.y -= 10;
  _fF.applyQuaternion(_rq);
  looseAct(L.R, { down: L.down, hit: 1, st: 0, F: _fF }, dt);
  _rw.set(L.vx, L.vy, L.vz);
  L.R.szW = tw.sc;
  scarfStep(L.R, dt, _rw, L.y - 0.6);
}
function looseEnd() {
  for (const L of LOOSE) {
    L.on = 0;
    L.R.g.visible = false;
    scarfOff(L.R);
  }
}
function peelDrop(e) {
  var _a2;
  if (PEELS.length > 40) PEELS.shift().m.visible = false;
  peelG != null ? peelG : peelG = (() => {
    const g = pg([...[0, 1, 2, 3].map((i) => [new T.SphereGeometry(0.3, 8, 5, 0, 0.9, PI * 0.5, PI * 0.42), [cos(i * 1.57) * 0.28, 0.16, sin(i * 1.57) * 0.28], "#ffd428", [0, -i * 1.57, 0], [1.3, 0.45, 1]]), [new T.CylinderGeometry(0.05, 0.09, 0.3, 7), [0, 0.26, 0], "#c8a020"]]);
    return g;
  })();
  const m = new T.Mesh(peelG, (_a2 = peelDrop.m) != null ? _a2 : peelDrop.m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide }));
  const x = e.x - sin(e.th) * 3.2 * tw.sc, z = e.z - cos(e.th) * 3.2 * tw.sc, y = floorAt(x, z, e.y + 1).h;
  m.position.set(x, y + 0.05, z);
  m.scale.setScalar(1.7);
  m.rotation.y = random() * 6;
  m.castShadow = true;
  scene.add(m);
  PEELS.push({ x, y, z, m, o: e, t: 0.6 });
}
function stepPeels(dt) {
  for (let i = PEELS.length - 1; i >= 0; i--) {
    const p = PEELS[i];
    p.t -= dt;
    for (const o of E) {
      if (o == p.o && p.t > -3 || o.out || o.air || o.net) continue;
      if ((o.x - p.x) ** 2 + (o.z - p.z) ** 2 < 4.4 * tw.sc && abs(o.y - p.y) < 2) {
        scene.remove(p.m);
        PEELS.splice(i, 1);
        o.slip = 1.4;
        o.boost = 0;
        o.th += rd(1.2);
        o.m.R.em = { k: "ouch", t: 0, d: 1 };
        if (o == me) {
          toast("Banana peel!", 0.8);
          tone(900, 240, 0.35, 0.25, "triangle");
        } else if (p.o == me) {
          toast(o.name + " slipped", 0.7);
          emote(me, "laugh", 0.8);
          RP.mark(1.3, "Banana peel");
        }
        break;
      }
    }
  }
}
const peelsOff = () => {
  for (const p of PEELS) scene.remove(p.m);
  PEELS.length = 0;
};
function moveStep(e, inp, dt) {
  var _a2;
  for (const k of ["jcd", "tcd", "scd", "sh", "imm", "stun", "kT", "reT"]) if (e[k] > 0) e[k] -= dt;
  e.thT = ((_a2 = e.thT) != null ? _a2 : 9) + dt;
  e.re = damp(e.re || 0, e.reT > 0 ? 1 : 0, e.reT > 0 ? 26 : 9, dt);
  e.ca = damp(e.ca || 0, e.hold ? 1 : 0, 12, dt);
  if (e.noR > 0) e.noR -= dt;
  if (inp.jump && !e.pj) jump(e);
  e.pj = inp.jump ? 1 : 0;
  if (inp.trunk && !e.pt_) trunk(e);
  e.pt_ = inp.trunk ? 1 : 0;
  if (e.air && inp.brake && !e.pb) flop(e);
  e.pb = inp.brake ? 1 : 0;
  if (e.stun > 0) inp = __spreadProps(__spreadValues({}, inp), { steer: 0, stop: 1 });
  if (e.noR > 0) inp = { steer: sin(tNow * 3 + e.o.top) * 0.8, brake: 0 };
  return inp;
}
function rivalMoves(e, r, d) {
  var _a2, _b;
  if (e == me || e.pad || freeze || phase != "race" || e.tan > 0 || e.noR > 0) return r;
  const sk = [0.55, 1, 1.6][diffI];
  e.mv = ((_a2 = e.mv) != null ? _a2 : 2 + random() * 3) - d * sk;
  if (e.hold) {
    if (e.hT > 0.5 && e.mv < 0) {
      let hit = 0;
      for (const o of E) if (o != e && !o.out && !(mode == "ball" && o.team == e.team)) {
        const q = hypot(o.x - e.x, o.z - e.z);
        if (q > 6 && q < 36 && abs(slew(e, o.x, o.z)) < 0.42) hit = 1;
      }
      if (hit || e.hT > 7) {
        r.trunk = 1;
        e.mv = 1.6 + random() * 2.5;
      }
    }
  } else if (e.mv < 0) {
    e.mv = 0.5;
    if (!e.item) {
      for (const o of touching(e.x + sin(e.th) * 3.4 * tw.sc, e.z + cos(e.th) * 3.4 * tw.sc, e.y, 2.6)) if (GRABS[o.t.n] && o.st != 1) {
        if (random() < 0.6) {
          r.trunk = 1;
          e.mv = 1.2;
        } else e.mv = 2;
        break;
      }
    }
    let c = 0, ah = 0;
    for (const o of E) if (o != e && !o.out && !(mode == "ball" && o.team == e.team)) {
      const q = hypot(o.x - e.x, o.z - e.z);
      if (q < 6.5) c++;
      if (q < 5 && abs(slew(e, o.x, o.z)) < 0.7) ah = 1;
    }
    if (!r.trunk && ah && random() < 0.14 * sk) {
      r.trunk = 1;
      e.mv = 4;
    } else if (!e.air && c > 1 && random() < 0.22 * sk) {
      r.jump = 1;
      e.wf = 1;
      e.mv = 3.5;
    }
  }
  if (!e.air && !r.jump && e.v > 12) {
    for (const m of layout.mud) if (mode == "race" && ((_b = m.m.position.x) != null ? _b : 0, abs(at(m.i - e.i + 20) - 20) * DS < 11) && at(m.i - e.i) * DS < 11 && abs(m.l - e.l) < m.r && random() < d * 5) r.jump = 1;
  }
  if (e.air && e.wf && e.airT > 0.42) {
    r.brake = 1;
    e.wf = 0;
  }
  return r;
}
function dealPerks() {
  const p = [...PKS];
  for (let i = p.length - 1; i > 0; i--) {
    const j = floor(random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p;
}
function givePerk(id, k) {
  var _a2, _b, _c;
  (_a2 = SHOW.pk) != null ? _a2 : SHOW.pk = {};
  const o = (_c = (_b = SHOW.pk)[id]) != null ? _c : _b[id] = {};
  o[k] = (o[k] || 0) + 1;
}
