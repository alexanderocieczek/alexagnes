const PTS = [10, 7, 5, 3, 2, 1], KL = { race: "r", bill: "b", far: "f", ball: "p", bomb: "h", roof: "k", show: "s" }, LK_ = Object.fromEntries(Object.entries(KL).map(([a, b]) => [b, a])), TWK = Object.keys(TWISTS);
let DARE = null, WH = null, endL = [], endQ = 0;
const n36 = (v) => max(0, round(v)).toString(36);
const pickR = (a) => a[floor(random() * a.length)];
function planShow() {
  const n = store.get("shows", 0), recent = store.get("rtw", []), g = ORDER.slice();
  if (!n) return [["race", "plain"], ["bill", "bombs"], ["roof", "plain"], ["ball", "giant"]];
  if (n == 1) return [["far", "plain"], ["race", "bounce"], ["bomb", "tiny"], ["bill", "plain"]];
  const last = store.get("rgm", []);
  g.sort(() => random() - 0.5);
  g.sort((a, b) => last.includes(a) - last.includes(b));
  const p = g.slice(0, 4).sort(() => random() - 0.5), o = [];
  for (const k of p) {
    const l = GM[k].tw.filter((t2) => t2 != "plain" && !recent.includes(t2) && !o.some((x) => x[1] == t2));
    const t = random() < 0.1 ? "plain" : pickR(l.length ? l : GM[k].tw);
    o.push([k, t]);
    recent.push(t);
  }
  store.set("rtw", recent.slice(-6));
  store.set("rgm", p);
  return o;
}
function newShow(plan) {
  audio();
  SHOW = { n: 4, k: 0, plan: plan || planShow(), pts: {}, pk: {} };
  SHOW.n = min(SHOW.n, SHOW.plan.length);
  ghost = null;
  nextRound();
}
function nextRound() {
  const [k, t] = SHOW.plan[SHOW.k++];
  wheel({ k, tw: t, seed: floor(random() * 4e4) + 1 });
}
function single(k, t, sd) {
  audio();
  SHOW = null;
  if (k != "race") ghost = null;
  wheel({ k, tw: t == "any" ? pickR(GM[k].tw.filter((x) => x != "plain")) : t, seed: sd || floor(random() * 4e4) + 1 }, 1);
}
const teardown = () => {
  var _a, _b;
  (_b = (_a = GM[mode]).clean) == null ? void 0 : _b.call(_a);
  TMR.length = 0;
  for (const f of FLO) {
    f.t = 0;
    f.d.style.opacity = 0;
  }
  floP.v = 0;
  looseEnd();
  peelsOff();
  for (const e of E) e.hold = null;
  freeze = 0;
  endT = 0;
};
function prepare(r) {
  var _a, _b;
  teardown();
  Object.assign(RND, r);
  mode = r.k;
  setTwist(r.tw);
  WARD.calm();
  lineup();
  if (NET.on) NET.seat();
  course(ghost ? ghost.seed : seed);
  BOMBS.length = 0;
  dressCourse();
  for (const e of E) {
    e.pk = ((_a = SHOW == null ? void 0 : SHOW.pk) == null ? void 0 : _a[e.id]) || {};
    if (pk(e, "wind")) e.save = 1;
  }
  const g = GM[mode];
  if (g.teams) g.teams();
  E.forEach((e, j) => {
    const s = g.place(e, NET.on ? e.seat : PADS.on ? e.pad ? e.pi : PADS.list.length + j : j);
    Object.assign(e, { x: s[0], z: s[1], th: s[2], ph: s[2], y: s[3], i: at(s[4]), l: s[5] });
  });
  (_b = g.init) == null ? void 0 : _b.call(g);
  limT = g.time || 0;
  RP.start();
  camYaw = me.th;
  camY = null;
  fc_ = 0;
  under = 0;
  if (mode == "race" && ghost && ghost.laps == laps) {
    mkGhost();
    ghostRun();
    ghostE.y = null;
    ghostE.g.visible = true;
  }
  PADS.on && (E.forEach((e) => e.vs = null), me.vs = null, vsave(me), E.forEach((e) => {
    if (e.pad && e != me) as(e, () => {
    });
  }));
  stormOn = mode == "race" && !PADS.on && !tw.night && !tw.rain && layout.storm;
}
function wheel(r, quick) {
  BRIEF.hide();
  prepare(r);
  go("wheel");
  const g = GM[r.k], w = TWISTS[r.tw];
  $("wr").textContent = SHOW ? `Round ${SHOW.k} of ${SHOW.n}${SHOW.k == SHOW.n ? ", double points" : ""}` : NET.on ? "With friends" : "";
  $("wr").hidden = !$("wr").textContent;
  const fill = (id, all, win, n) => {
    const l = [];
    let p = "";
    for (let i = 0; i < n; i++) {
      let x;
      do
        x = pickR(all);
      while (x == p && all.length > 1);
      l.push(p = x);
    }
    l.push(win);
    $(id).innerHTML = l.map((x) => `<li>${x}</li>`).join("");
    return n;
  };
  WH = { t: 0, q: quick, a: fill("r1", ORDER.map((k) => GM[k].n), g.n, quick ? 0 : 13), b: fill("r2", TWK.filter((k) => k != "plain").map((k) => TWISTS[k].n), r.tw == "plain" ? "No twist this time" : w.n, quick ? 0 : 19), la: -1, lb: -1 };
  $("wd").textContent = "";
  $("wd").classList.remove("on");
  $("wheel").classList.toggle("quick", !!quick);
  reelTo("r1", 0);
  reelTo("r2", 0);
}
const reelTo = (id, v) => {
  var _a;
  const u = $(id);
  u.style.transform = `translateY(${(-v * (((_a = u.firstElementChild) == null ? void 0 : _a.offsetHeight) || 0)).toFixed(1)}px)`;
};
function wheelStep(dt) {
  const w = WH;
  if (!w) return;
  w.t += dt;
  const e = (t) => 1 - (1 - clamp(t, 0, 1)) ** 3.2, A = w.q ? 0 : 1.35, B = w.q ? 0 : 2.05, a = e(w.t / A || 1) * w.a, b = e(w.t / B || 1) * w.b;
  reelTo("r1", a);
  reelTo("r2", b);
  if (!w.q && (round(a) != w.la || round(b) != w.lb)) {
    w.la = round(a);
    w.lb = round(b);
    tone(900, 700, 0.03, 0.12, "square");
  }
  if (w.t > A && !w.da && !w.q) {
    w.da = 1;
    dha(0, 1.2);
    shake = 0.3;
  }
  if (w.t > B && !w.db) {
    w.db = 1;
    if (!w.q) {
      dha(0, 1.4);
      na(0.12, 1.4);
      trumpet(0.2 * 1, 1.1, 0.6);
    }
    const g = GM[mode], t = TWISTS[RND.tw];
    $("wd").innerHTML = `${tw.k == "plain" ? "" : `<b>${t.t}.</b> `}${isTouch ? g.tough : g.how}`;
    $("wd").classList.add("on");
  }
  if (w.br) {
    if (BRIEF.step(dt)) {
      WH = null;
      startRound();
    }
    return;
  }
  if (w.t > B + (w.q ? 0.15 : 1.1) || w.skip && w.t > 0.25) {
    if (window.NOBRIEF) {
      WH = null;
      startRound();
    } else BRIEF.show(w);
  }
}
function startRound() {
  var _a;
  if (PADS.on) PADS.begin();
  FACE3.dress();
  MUG.off();
  countT = INTRO.N3 + INTRO.make();
  lastN = 4;
  raceT = 0;
  go("count");
  (_a = document.activeElement) == null ? void 0 : _a.blur();
  trumpet(0.2);
  icon();
  $("low").classList.toggle("noitem", mode == "far");
  icon();
  show("hint", learned < 4 && mode != "far");
  show("how", false);
  $("how").innerHTML = isTouch ? GM[mode].tough : (store.get("races", 0) < 9 && mode != "far" ? "<kbd>←</kbd> <kbd>→</kbd> steer <kbd>Space</kbd> whack <kbd>↑</kbd> jump, then <kbd>↓</kbd> to flop <kbd>E</kbd> grab and throw<br>" : "") + GM[mode].how;
  store.set("seen." + mode, store.get("seen." + mode, 0) + 1);
  $("hud").dataset.m = mode;
  $("pause").hidden = !!NET.on;
  $("ts").textContent = mode == "race" || mode == "bill" ? "Skid" : "Brake";
}
const ADAPT = { v: store.get("adapt", 0) };
function closeRound(say) {
  if (freeze || NET.on && NET.hold()) return;
  freeze = 1;
  endT = mode == "race" ? 1.5 : 1.15;
  slow = 0.45;
  if (mode == "race") RP.mark(1.2, "Across the line");
  if (say) toast(say, 1.2);
  if (mode == "race" && !NET.on) {
    for (const e of E) if (!e.done) e.done = raceT + (laps * LEN - e.prog) / (22.5 + random() * 1.5);
  }
  rankAll();
  score();
}
function rankAll() {
  if (NET.on && NET.res) return NET.rank();
  order.length = 0;
  order.push(...[...E].sort(GM[mode].sort));
}
function score() {
  const p = order.indexOf(me), n = order.length, k = SHOW && SHOW.k == SHOW.n ? 2 : 1;
  order.forEach((e, i) => {
    e.gain = PTS[i] * k + 3 * pk(e, "coin");
    if (SHOW && !NET.on) SHOW.pts[e.id] = (SHOW.pts[e.id] || 0) + e.gain;
  });
  if (mode == "ball" && SHOW) {
  }
  ADAPT.v = clamp(ADAPT.v + (p == 0 ? 0.03 : p == 1 ? 8e-3 : p > 2 ? -0.035 : 0), -0.15, 0.14);
  store.set("adapt", ADAPT.v);
  const over = SHOW && SHOW.k >= SHOW.n, tot = SHOW ? [...E].sort((a, b) => SHOW.pts[b.id] - SHOW.pts[a.id] || a.gain < b.gain ? 1 : -1) : null;
  if (tot) tot.sort((a, b) => SHOW.pts[b.id] - SHOW.pts[a.id]);
  const pay = 12 + (5 - p) * 5 + min(50, me.bill / 4e3) + (over ? 60 + (tot.indexOf(me) == 0 ? 120 : 0) : 0);
  if (over) store.set("shows", store.get("shows", 0) + 1);
  store.set("races", store.get("races", 0) + 1);
  WARD.earn(pay);
  const done = taskCheck({ bits: stats.bits || 0, bill: me.bill, dist: me.dist || 0, goals: stats.goals || 0, pass: stats.pass || 0, tan: stats.tan, trick: stats.trick, perf: stats.perf, win: p == 0 ? 1 : 0, com: stats.com || 0, mela: over ? 1 : 0 });
  const recK = mode == "race" ? `best${laps}${diffI}` : "top." + mode, val = mode == "race" ? me.done : mode == "bill" ? me.bill : mode == "far" ? me.dist : 0, old = store.get(recK, 0), rec = val && (mode == "race" ? !old || val < old : val > old);
  if (rec) store.set(recK, val);
  endQ = { p, over, tot, pay: round(pay), done, rec, old, val };
}
function toEnd() {
  RP.end();
  if (RP.clip && !CLIP.busy && !endQ.shown) {
    $("rl").textContent = clipText(RP.clip);
    endQ.shown = 1;
    RP.begin(() => {
      if (phase == "replay") showEnd();
    });
    go("replay");
  } else showEnd();
}
function dareNow() {
  const q_ = endQ, t = TWK.indexOf(RND.tw).toString(36), mk = (k, v, s) => ({ url: SHARE + `#dare-${k}${t}-${n36(RND.seed)}-${n36(v)}-${pickI}`, s });
  let d;
  if (mode == "race" && !SHOW) return dare();
  if (SHOW && q_.over) d = mk("s", SHOW.pts[me.id], `I scored ${SHOW.pts[me.id]} points at the elephant mela. Beat that.`);
  else if (mode == "bill") d = mk("b", me.bill, `I owe the bazaar ${money(me.bill)}. Can you do worse?`);
  else if (mode == "far") d = mk("f", me.dist * 10, `My elephant threw me ${me.dist.toFixed(0)} metres. Can yours do better?`);
  else if (mode == "ball") d = mk("p", BL.s[me.team], `I won at elephant football, ${BL.s[me.team]} : ${BL.s[1 - me.team]}. Your turn.`.replace("won", BL.s[me.team] > BL.s[1 - me.team] ? "won" : BL.s[me.team] < BL.s[1 - me.team] ? "lost" : "drew"));
  else if (mode == "bomb") d = mk("h", 6 - q_.p, q_.p ? `I was blown up at ${ord(q_.p + 1)} place. Can you last longer?` : "I was the last elephant standing. Your turn.");
  else if (mode == "roof") d = mk("k", 6 - q_.p, q_.p ? `I fell off the roof in ${ord(q_.p + 1)} place. Can you stay up longer?` : "I am king of the roof. Come and push me off.");
  else d = mk("s", 1, "Come and race elephants.");
  return { text: d.s + "\n" + d.url, url: d.url };
}
function readDare(h) {
  const m = /^#dare-([a-z])([0-9a-z])-([0-9a-z]{1,4})-([0-9a-z]{1,7})-(\d)$/.exec(h || "");
  if (!m) return null;
  const k = LK_[m[1]], t = TWK[parseInt(m[2], 36)], v = parseInt(m[4], 36), sd = parseInt(m[3], 36) % 40001;
  if (!k || !t || !(v >= 0 && v < 1e8) || !sd) return null;
  if (k != "show" && !GM[k].tw.includes(t)) return null;
  return { k, tw: t, seed: sd, v: k == "far" ? v / 10 : v };
}
const dareSay = (d) => d.k == "bill" ? `Someone owes the bazaar ${money(d.v)}. Can you do worse?` : d.k == "far" ? `Someone's rider flew ${d.v.toFixed(0)} metres. Can yours do better?` : d.k == "show" ? `Someone scored ${d.v} points at the elephant mela. Can you beat it?` : d.k == "ball" ? "Someone has challenged you to elephant football." : d.k == "bomb" ? "Someone has challenged you to pass the firework." : d.k == "roof" ? "Someone says they are king of the roof. Push them off." : "Someone has challenged you to a race.";
function playDare() {
  const d = DARE;
  if (d.k == "show") newShow();
  else single(d.k, d.tw, d.seed);
}
function showEnd() {
  var _a;
  const { p, over, tot, pay, done, rec, old } = endQ, L = over ? tot : order, pos = L.indexOf(me);
  let h, s = "";
  if (over) {
    h = pos == 0 ? "You won the mela!" : `${ord(pos + 1)} at the mela`;
    s = `${SHOW.pts[me.id]} points over ${["no", "one", "two", "three", "four", "five"][SHOW.n] || SHOW.n} games.`;
  } else {
    h = mode == "ball" ? BL.s[me.team] > BL.s[1 - me.team] ? "You won!" : BL.s[me.team] < BL.s[1 - me.team] ? "You lost" : "A draw" : mode == "bill" ? `You owe the bazaar ${money(me.bill)}` : mode == "far" ? `${me.dist.toFixed(0)} metres` : p == 0 ? mode == "roof" ? "King of the roof!" : "You won!" : mode == "roof" ? `Wet, ${ord(p + 1)} place` : mode == "bomb" ? `Blown up, ${ord(p + 1)} place` : `${ord(p + 1)} place`;
    const bits = [];
    if (mode == "race") {
      bits.push(fmt(me.done) + (rec ? ", your best yet" : old ? `, your best is ${fmt(old)}` : ""));
      if (me.bill > 500) bits.push(`You also owe the bazaar ${money(me.bill)}`);
    }
    if (mode == "bill") bits.push(`${stats.bits || 0} things broken, up to ×${stats.com || 1}${rec && old ? ", your worst yet" : ""}`);
    if (mode == "far") bits.push(rec && old ? "Your longest yet" : old && !rec ? `Your longest is ${old.toFixed(0)} m` : `${FL.b} bounces on the last one`);
    if (mode == "ball") bits.push(`You touched the ball ${me.touch || 0} times${stats.goals ? ` and scored ${stats.goals}` : ""}`);
    if (mode == "bomb") bits.push(stats.pass ? `You passed it on ${stats.pass} ${stats.pass == 1 ? "time" : "times"}` : "You never had to pass it");
    if (mode == "roof") bits.push(stats.push ? `You pushed ${stats.push} into the lake` : "You pushed nobody off");
    if (stats.steal) bits.push(`${stats.steal} ${stats.steal == 1 ? "rider" : "riders"} thrown away`);
    if (stats.tan) bits.push(`${me.name} hit back ${stats.tan == 1 ? "once" : stats.tan + " times"}`);
    s = bits.join(". ") + ".";
  }
  if (DARE && !SHOW && DARE.k == mode && (mode == "bill" || mode == "far")) {
    const v = mode == "bill" ? me.bill : me.dist, d = v - DARE.v, f = mode == "bill" ? money(abs(d)) : abs(d).toFixed(0) + " m";
    h = abs(d) < 0.5 ? "Dead level" : d > 0 ? `You beat them by ${f}` : `${f} short`;
  } else if ((DARE == null ? void 0 : DARE.k) == "show" && over) {
    const d = SHOW.pts[me.id] - DARE.v;
    h = d > 0 ? `You beat them by ${d}` : d == 0 ? "Dead level" : `${-d} points short`;
  }
  if (mode == "race" && ghost && ghost.laps == laps) {
    const d = ghost.time - me.done;
    h = d > 0 ? `You beat them by ${d.toFixed(1)} s` : `${(-d).toFixed(1)} s too slow`;
  }
  if (PADS.on) {
    const n = L[0].name, q = s;
    h = over ? `${n} won the mela!` : mode == "ball" ? BL.s[0] == BL.s[1] ? "A draw" : `${BL.s[0] > BL.s[1] ? "Pink" : "Teal"} side wins` : mode == "roof" ? `${n} is king of the roof` : mode == "bill" ? `${n} owes the most` : mode == "far" ? `${n} threw furthest` : mode == "bomb" ? `${n} survived` : `${n} won!`;
    s = over ? `${SHOW.pts[L[0].id]} points over ${SHOW.n} games.` : "";
  }
  $("et").textContent = h;
  $("es").textContent = s;
  $("res").innerHTML = L.map((e, i) => `<li${e == me && !PADS.on ? ' class="me"' : e.pad ? ` style="box-shadow:inset 6px 0 0 ${PCOL[e.pi][0]};font-weight:700"` : ""}><span>${i + 1}</span><span>${esc(e.name)}</span><small>${over ? "" : GM[mode].res(e)}</small><b>${SHOW ? SHOW.pts[e.id] : ""}</b></li>`).join("");
  $("loot").innerHTML = `<b>+${pay} coins</b>${done.length ? `<span>${done.length == 1 ? "Task done: " + done[0] : done.length + " daily tasks done"}, +${done.length * 80}</span>` : ""}`;
  WARD.coinUp();
  const more = SHOW && !over;
  $("next").textContent = more ? "Next round" : NET.on ? "New mela" : SHOW ? "New mela" : "Play again";
  $("next").hidden = NET.on && NET.guest || more && !NET.on && !PADS.on;
  cardsUp(more);
  if (PADS.on && more) PADS.cards();
  $("waith").hidden = !(NET.on && NET.guest);
  $("quit2").textContent = NET.on ? "Leave" : "Home";
  $("dare").hidden = more || PADS.on;
  $("clip").hidden = !RP.clip || !CLIP.can();
  $("clip").textContent = "Make a video";
  $("again2").hidden = !RP.clip;
  show("linkb", false);
  if (mode == "far") {
    me.m.R.g.visible = true;
    flyM.g.visible = false;
    FL.on = 0;
  }
  if (mode == "roof") GM.roof.podium();
  go("end");
  endAt = tNow;
  if (!$("next").hidden) $("next").focus({ preventScroll: true });
  else (_a = $("cardl").firstElementChild) == null ? void 0 : _a.focus({ preventScroll: true });
  if (over || p < 3) {
    cheer(3, p < 3 ? 0.2 : 0.08);
    trumpet(0.3, p == 0 ? 1.15 : 0.8, 1.2);
  }
  orbit = 0;
  petalT = 5;
  E.forEach((e) => {
    e.jo = 0;
    if (mode != "race") e.idle = 1;
  });
  me.jo = pos < 3 ? 1 : 0;
  if (over) tot.slice(0, 3).forEach((e) => e.jo = 1);
}
let endAt = 0;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt() + ";");
function onward() {
  if (NET.on) return NET.next();
  if (SHOW && SHOW.k < SHOW.n) nextRound();
  else if (SHOW) newShow();
  else single(mode, RND.tw == "plain" ? "plain" : RND.tw, DARE && DARE.k == mode ? DARE.seed : 0);
}
let CARD = null;
function cardsUp(on) {
  show("cards", !!on);
  CARD = null;
  if (!on) return;
  const p = dealPerks();
  CARD = { l: p.slice(0, 3) };
  for (const e of E) if (e != me && !away(e) && !e.pad) givePerk(e.id, p[3 + floor(random() * 8)]);
  $("cardl").innerHTML = CARD.l.map((k, i) => `<button data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${PERKS[k].i}</svg><span><b>${PERKS[k].n}</b><small>${PERKS[k].t}</small></span><kbd>${i + 1}</kbd></button>`).join("");
}
function pickCard(k) {
  if (!CARD || CARD.got || !CARD.l.includes(k)) return;
  CARD.got = k;
  givePerk(me.id, k);
  tone(520, 1040, 0.16, 0.25, "triangle");
  if (NET.on || PADS.on) {
    for (const b of $("cardl").children) b.disabled = b.dataset.k != k, b.classList.toggle("on", b.dataset.k == k);
    PADS.on && PADS.picked();
  } else onward();
}
