(() => {
  const el = document.createElement("main");
  el.id = "pad";
  el.innerHTML = `<style>
#pad{position:fixed;top:0;right:0;bottom:0;left:0;display:grid;grid-template-rows:auto minmax(0,1fr);background:#3a0b22;color:#fff1d6;font:500 18px/1.35 Mukta,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;overflow:hidden;--c:#e0205c}
#pad [hidden]{display:none!important}#pad h1,#pad .bg{font:400 34px/1 "Rozha One",Georgia,serif;margin:0}
#pad .in{overflow-y:auto;touch-action:pan-y;padding:max(22px,env(safe-area-inset-top)) 22px 30px;display:grid;gap:14px;align-content:safe center;max-width:460px;margin:0 auto;width:100%}
#pad input{width:100%;font:700 22px Mukta,sans-serif;padding:12px 16px;border-radius:16px;border:0;background:#fff1d6;color:#3a0b22;user-select:text;-webkit-user-select:text}
#pad button{font:inherit;border:0;color:inherit;cursor:pointer;touch-action:none}#pad .go{font:400 26px "Rozha One",Georgia,serif;background:#ffb21a;color:#3a0b22;border-radius:999px;padding:14px 24px;box-shadow:0 5px 0 #a85f08}#pad .al{background:#fff1d626;border-radius:999px;min-height:48px;font-weight:700;padding:0 18px}
#pad ol{margin:0;padding:0 0 0 24px;display:grid;gap:7px}#pad #pc{text-transform:lowercase;letter-spacing:.12em}#pad p{margin:0}#pad p:empty{display:none}
#pad .top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:max(8px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) 8px max(18px,env(safe-area-inset-left));background:var(--c);min-height:58px}#pad .top b{font-size:17px;display:block;line-height:1.15}#pad .top .bg{font-size:30px;font-variant-numeric:tabular-nums}
#pad .play{position:relative;min-height:0;min-width:0;display:grid;grid-template-columns:1.05fr 1fr;height:100%}#pad .jst{position:relative;border-right:2px solid #fff1d61a}#pad .ring{position:absolute;width:150px;height:150px;margin:-75px;border-radius:50%;box-shadow:inset 0 0 0 4px #fff1d64d;left:50%;top:56%}#pad .nub{position:absolute;width:76px;height:76px;margin:-38px;border-radius:50%;background:var(--c);box-shadow:0 0 0 5px #fff1d6;left:50%;top:50%}
#pad .bt{position:relative;padding:10px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:.8fr 1.25fr;gap:10px;padding-bottom:max(12px,env(safe-area-inset-bottom));padding-right:max(12px,env(safe-area-inset-right))}#pad .bt button{border-radius:26px;font:400 25px "Rozha One",Georgia,serif;background:#fff1d626}#pad .bt .w{grid-column:1/-1;background:#ffb21a;color:#3a0b22;font-size:40px}#pad .bt button.d{filter:brightness(1.35);transform:scale(.97)}
#pad .bars{position:absolute;left:14px;right:14px;top:12px;display:grid;gap:6px;pointer-events:none}#pad .bars i{display:block;height:15px;border-radius:8px;background:#fff1d62e;overflow:hidden;position:relative}#pad .bars s{position:absolute;top:0;right:0;bottom:0;left:0;transform-origin:0 50%;background:#fff}#pad .bars u{position:absolute;left:4%;width:38%;top:0;bottom:0;background:#22b57a}#pad .bars .tm s{background:#ff8a1a}
#pad .msg{position:absolute;left:0;right:0;top:32%;text-align:center;font:400 30px/1.1 "Rozha One",Georgia,serif;pointer-events:none;opacity:0;text-shadow:0 2px 0 #3a0b22,0 0 12px #3a0b22;padding:0 10px}#pad .msg.on{animation:pm 1.5s both}@keyframes pm{0%{opacity:0;transform:scale(.6)}12%{opacity:1;transform:scale(1.08)}20%,75%{opacity:1;transform:none}100%{opacity:0}}
#pad .cd{display:grid;gap:10px}#pad .cd button{background:#ffb21a;color:#3a0b22;border-radius:18px;padding:14px 18px;text-align:left;box-shadow:0 5px 0 #a85f08}#pad .cd b{font:400 24px/1.1 "Rozha One",Georgia,serif;display:block}#pad .cd button:disabled{opacity:.35;box-shadow:none}#pad .ct{margin:0;background:#fff1d61a;border-radius:14px;padding:9px 14px;font-size:16px;line-height:1.3}#pad .ct b{display:block;font:400 20px/1.15 "Rozha One",Georgia,serif;color:#ffd23c}#pad .cd button.on{background:var(--c);color:#fff;opacity:1}
@media(orientation:portrait){#pad .play{grid-template-columns:1fr;grid-template-rows:1fr 1.05fr}#pad .jst{border-right:0;border-bottom:2px solid #fff1d61a}}
</style>
<section class="in" id="pj"><h1 id="ph">Play on a big screen</h1><ol id="hw"><li>On the TV or computer, open <b id="ho"></b></li><li>Press <b>Use phones as controllers</b></li><li>Type the code it shows here</li></ol><p id="ps" role="status"></p><input id="pc" maxlength="5" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="Code" aria-label="Code from the big screen"><input id="pn" maxlength="12" autocomplete="off" spellcheck="false" placeholder="Your name" aria-label="Your name"><button class="go" id="pgo2">Take a selfie and join</button><button class="al" id="ph2">Play on this phone instead</button></section>
<section class="in" id="pw" hidden><h1 id="wt">You are in</h1><p id="ww">Look at the big screen.</p><div class="cd" id="wc"></div><button class="go" id="wg" hidden>Start</button><button class="al" id="wa">Add friends</button><button class="al" id="we">New name or selfie</button><p id="wr" role="status"></p></section>
<section id="pl" hidden style="display:contents"><div class="top"><div><b id="tn"></b><span id="tl"></span></div><span class="bg" id="tb"></span></div><div class="play"><div class="jst" id="js"><div class="ring" id="jr"><div class="nub" id="jn"></div></div></div><div class="bt"><button id="bj">Jump</button><button id="bt">Trunk</button><button class="w" id="bw">Whack</button></div><div class="bars" style="top:auto;bottom:calc(100% + 6px);display:none"></div><div class="msg" id="mg" role="status"></div></div></section>`;
  document.body.append(el);
  const $$ = (i) => el.querySelector("#" + i), show = (i, v) => {
    $$(i).hidden = !v;
  };
  const bars = document.createElement("div");
  bars.className = "bars";
  bars.innerHTML = '<i><u></u><s id="b1"></s></i><i class="tm"><s id="b2"></s></i>';
  $$("js").append(bars);
  const PK = window.PADPERK || {};
  let net = null, id = "", fm = store.get("facemo", false), me = { v: "p", n: "", x: 0, y: 0, w: 0, j: 0, t: 0, g: 0 }, lastZ = null, st = null, cardN = 0, lost = 0;
  const clean = (s) => s.replace(/[^\p{L}\p{N} .'-]/gu, "").trim().slice(0, 12);
  $$("pn").value = store.get("nick", "");
  const code0 = (/^#pad-([a-z0-9]{5})/.exec(location.hash) || [])[1] || "";
  $$("pc").value = code0;
  if (code0) {
    $$("ph").textContent = "Join the big screen";
    $$("ps").textContent = "This phone becomes your controller.";
  }
  $$("pc").hidden = $$("hw").hidden = !!code0;
  $$("ho").textContent = location.host + location.pathname.replace(/\/$/, "");
  $$("ph2").onclick = () => {
    location.href = location.pathname + location.search + "#";
    location.reload();
  };
  const push = (o) => {
    Object.assign(me, o);
    net == null ? void 0 : net.set(o);
  }, KEY = "pad." + code0;
  const wear = (r) => {
    if (r === "last") r = { big: store.get("face", null) };
    else if (r) {
      store.set("face", r.big);
      store.set("faces", r.small);
    }
    push({ f: (r == null ? void 0 : r.big) || "", fm: fm ? 1 : 0 });
  };
  function state(s) {
    if (s.startsWith("dead:")) {
      RUN.stop();
      net = null;
      link = null;
      clearInterval(iv);
      LINK.ses.set("pad", null);
      vw = null;
      show("pl", false);
      show("pw", false);
      show("pj", true);
      show("pc", true);
      $$("hw").hidden = false;
      $$("ph").textContent = "Play on a big screen";
      $$("ps").textContent = s == "dead:ended" ? "The big screen closed the game." : LINK.why(s.slice(5));
      $$("pgo2").textContent = "Take a selfie and join";
      return;
    }
    if (!net) {
      $$("ps").textContent = s == "wait" ? "Looking for the big screen. Is the code right, and the game still open there?" : s == "blocked" ? "Still trying to connect. Put this phone on the same Wi-Fi as the big screen." : "Joining";
      return;
    }
    if (s == "lost" && vw == 1) say("Trying again");
  }
  let link = null, stop_ = null, iv = 0;
  async function enter(c) {
    var _a;
    (_a = stop_ == null ? void 0 : stop_.now) == null ? void 0 : _a.call(stop_);
    stop_ = {};
    let L = null, why = "";
    try {
      L = await LINK.open(c, { stop: stop_, on: state });
    } catch (e) {
      why = e;
    }
    if (why == "stopped") return false;
    if (!L) {
      show("pj", true);
      show("pw", false);
      $$("ps").textContent = why == "full" ? "All four saddles on that screen are taken." : LINK.why(why);
      return false;
    }
    stop_ = null;
    link = L;
    net = L.room("pad");
    id = L.id;
    net.set(me);
    LINK.ses.set("pad", { c, t: Date.now() });
    clearInterval(iv);
    iv = setInterval(tick, 50);
    LINK.awake();
    return true;
  }
  $$("pgo2").onclick = async () => {
    const c = $$("pc").value.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (c.length == 6) {
      location.href = location.pathname + location.search + "#party-" + c;
      location.reload();
      return;
    }
    if (!net && c.length != 5) {
      $$("ps").textContent = "The code has five letters or numbers.";
      return;
    }
    me.n = clean($$("pn").value) || "Rider";
    store.set("nick", me.n);
    const b = $$("pgo2");
    b.disabled = true;
    $$("ps").textContent = net ? "" : "Joining";
    let j = true;
    if (net) push({ n: me.n });
    else j = enter(c);
    const r = await SELFIE.ask();
    wear(r);
    const k = await j;
    b.disabled = false;
    if (!k) return;
    $$("ps").textContent = "";
    show("pj", false);
    if (vw != 1) show("pw", true);
  };
  const buzz = (n) => {
    var _a;
    try {
      (_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, n);
    } catch (e) {
    }
  };
  function tick() {
    var _a, _b, _c, _d, _e;
    if (!net) return;
    const h = (_a = net.peers().find((p) => {
      var _a2;
      return ((_a2 = p.p) == null ? void 0 : _a2.v) === "h";
    })) == null ? void 0 : _a.p;
    const tv = (_b = net.peers().find((p) => {
      var _a2;
      return ((_a2 = p.p) == null ? void 0 : _a2.v) === "t";
    })) == null ? void 0 : _b.p;
    if (!h && tv) return forTv(tv);
    if (!h) {
      if (++lost > 70) {
        view(0);
        $$("wt").textContent = "Looking for the big screen";
        $$("ww").textContent = "Is the game still open there?";
        $$("wg").hidden = true;
        $$("wc").textContent = "";
      }
      return;
    }
    lost = 0;
    const s = (_c = h.s) == null ? void 0 : _c[id];
    if (!s) {
      view(0);
      $$("wt").textContent = h.ph == "pads" ? "Joining" : "A round is on";
      $$("ww").textContent = h.ph == "pads" ? "" : "You can join when it ends.";
      $$("wg").hidden = true;
      return;
    }
    el.style.setProperty("--c", /^#[0-9a-f]{6}$/i.test(s.c) ? s.c : "#e0205c");
    const play = h.ph == "race" || h.ph == "count";
    view(play);
    if (lastZ != null && s.z !== lastZ) {
      buzz(45);
      if (play && s.s) say(String(s.s).slice(0, 60));
    }
    lastZ = s.z;
    if (play) {
      $$("tn").textContent = me.n;
      $$("tb").textContent = String((_d = s.b) != null ? _d : "").slice(0, 14);
      $$("tl").textContent = String((_e = s.l) != null ? _e : "").slice(0, 40);
      $$("b1").style.transform = `scaleX(${Math.min(1, (+s.o || 0) / 100)})`;
      $$("b2").style.transform = `scaleX(${Math.min(1, (+s.t || 0) / 100)})`;
      const it = { water: "Spray", colour: "Colours", chilli: "Chilli", drum: "Drum", throw: "Throw", trunk: "Trunk" }[s.h] || "Trunk";
      if ($$("bt").textContent != it) $$("bt").textContent = it;
      const B = $$("bw"), bt = s.r ? "Tap! Tap!" : h.md == "far" ? B.textContent == "Tap! Tap!" ? "Whack" : B.textContent : "Whack";
      if (B.textContent != bt) B.textContent = bt;
      B.style.background = s.r ? "#ff3b3b" : (+s.t || 0) > 70 ? "#ff8a1a" : "";
      st = h.sh;
    } else {
      ask = 0;
      const k = Array.isArray(s.k) ? s.k.slice(0, 3) : null;
      if (k) {
        if (cardN !== s.kn) {
          cardN = s.kn;
          $$("wc").textContent = "";
          for (const c of k) {
            const p = PADPERKS[c];
            if (!p) continue;
            const b = document.createElement("button"), t = document.createElement("b"), d = document.createElement("span");
            t.textContent = p[0];
            d.textContent = p[1];
            b.append(t, d);
            b.dataset.k = c;
            b.onclick = () => {
              push({ pk: c, pr: cardN });
              buzz(30);
            };
            $$("wc").append(b);
          }
        }
        for (const b of $$("wc").children) {
          b.disabled = !!s.g;
          b.classList.toggle("on", s.g == b.dataset.k);
        }
        $$("we").hidden = $$("wa").hidden = true;
        $$("wt").textContent = s.g ? "Good choice" : "Pick a power";
        $$("ww").textContent = s.g ? "Waiting for the others." : "It lasts for the rest of the mela.";
        $$("wg").hidden = true;
      } else if (h.ph == "wheel" && h.br) {
        cardN = 0;
        $$("wa").hidden = $$("we").hidden = true;
        $$("wt").textContent = String(h.m || "").slice(0, 30);
        const key = "b" + h.m + (s.rd ? 1 : 0);
        if ($$("wc").dataset.k != key) {
          $$("wc").dataset.k = key;
          $$("wc").textContent = "";
          if (!s.rd) for (const c of Array.isArray(h.cl) ? h.cl.slice(0, 7) : []) {
            const d = document.createElement("p"), b = document.createElement("b"), t = document.createElement("span");
            d.className = "ct";
            b.textContent = String(c[0]).slice(0, 30);
            t.textContent = String(c[1]).slice(0, 120);
            d.append(b, t);
            $$("wc").append(d);
          }
        }
        $$("ww").textContent = s.rd ? "Waiting for the others." : "";
        $$("wg").hidden = !!s.rd;
        $$("wg").textContent = "I am ready";
      } else {
        $$("wc").dataset.k = "";
        $$("wc").textContent = "";
        cardN = 0;
        const f = h.first == id;
        $$("wt").textContent = h.ph == "pads" ? "You are in" : h.ph == "end" ? "That was the mela" : String(h.m || "").slice(0, 30);
        $$("ww").textContent = h.ph == "pads" ? f ? "Start when everyone is ready." : "Look at the big screen." : h.ph == "wheel" ? "Get ready." : h.ph == "replay" ? "Watch the big screen." : h.ph == "end" ? "Look at the big screen for the scores." : "Look at the big screen.";
        $$("wg").hidden = !(f && (h.ph == "pads" || h.fin));
        $$("wa").hidden = h.ph != "pads";
        $$("we").hidden = h.ph != "pads" && !h.fin;
        $$("wg").textContent = h.ph == "pads" ? "Start" : "Play again";
      }
    }
  }
  let ask = 0, ran = 0;
  function forTv(tv) {
    lost = 0;
    view(0);
    const mine = RUN.on;
    ask = !mine && !tv.run ? 1 : 0;
    $$("wc").textContent = "";
    $$("we").hidden = true;
    $$("wa").hidden = false;
    $$("wt").textContent = mine ? ran ? "Connecting to the TV" : "Getting the game ready" : tv.run ? "Almost there" : "One phone runs the game";
    $$("ww").textContent = mine ? ran ? "A few seconds more." : `${RUN.pct}%. This takes about half a minute the first time.` : tv.run ? `${tv.run}'s phone is getting the game ready.` : "The TV only shows it. Use the newest phone, with a good charge, on the same Wi-Fi as the TV. It is still a controller.";
    $$("wg").hidden = !ask;
    $$("wg").textContent = "Run it on this phone";
  }
  function runHere() {
    push({ rn: 1 });
    ran = 0;
    RUN.start(link.code, { note(k) {
      if (k == "on") ran = 1;
      if (k == "off") {
        RUN.stop();
        push({ rn: 0 });
      }
    } });
  }
  let vw = null;
  function view(p) {
    var _a, _b;
    if (vw === p) return;
    vw = p;
    (_b = (_a = document.activeElement) == null ? void 0 : _a.blur) == null ? void 0 : _b.call(_a);
    scrollTo(0, 0);
    if (!$$("pj").hidden && net && !p) return;
    show("pj", false);
    show("pw", !p);
    show("pl", !!p);
    if (!p) push({ x: 0, y: 0 });
  }
  const say = (s) => {
    const m = $$("mg");
    m.textContent = s;
    m.classList.remove("on");
    void m.offsetWidth;
    m.classList.add("on");
  };
  $$("we").onclick = () => {
    show("pw", false);
    show("pj", true);
    $$("ph").textContent = "New name or selfie";
    show("pc", false);
    $$("hw").hidden = $$("ph2").hidden = true;
    $$("pgo2").textContent = "Take a selfie";
  };
  $$("wa").onclick = () => LINK.share(location.origin + location.pathname + "#pad-" + link.code, "Join our elephant race on the big screen. Your phone is the controller:", (t) => $$("wr").textContent = t);
  $$("wg").onclick = () => {
    if (ask && !$$("wg").hidden) {
      ask = 0;
      return runHere();
    }
    push({ g: me.g + 1 });
  };
  const js = $$("js"), jr = $$("jr"), jn = $$("jn");
  let pid = null, ox = 0, oy = 0;
  const mv = (x, y) => {
    const R = 62;
    let dx = (x - ox) / R, dy = (y - oy) / R;
    const l = Math.hypot(dx, dy);
    if (l > 1) {
      dx /= l;
      dy /= l;
    }
    jn.style.left = 50 + dx * 41 + "%";
    jn.style.top = 50 + dy * 41 + "%";
    const nx = Math.round(dx * 50) / 50, ny = Math.round(-dy * 50) / 50;
    if (nx != me.x || ny != me.y) push({ x: nx, y: ny });
  };
  js.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    pid = e.pointerId;
    js.setPointerCapture(pid);
    const b = js.getBoundingClientRect();
    ox = Math.min(b.right - 60, Math.max(b.left + 60, e.clientX));
    oy = Math.min(b.bottom - 60, Math.max(b.top + 60, e.clientY));
    jr.style.left = ox - b.left + "px";
    jr.style.top = oy - b.top + "px";
    mv(e.clientX, e.clientY);
  });
  js.addEventListener("pointermove", (e) => {
    if (e.pointerId == pid) mv(e.clientX, e.clientY);
  });
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) js.addEventListener(n, (e) => {
    if (e.pointerId != pid) return;
    pid = null;
    jr.style.left = "50%";
    jr.style.top = "56%";
    ox = oy = 0;
    mv(0, 0);
  });
  for (const [b, k] of [["bw", "w"], ["bj", "j"], ["bt", "t"]]) {
    const B = $$(b);
    B.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      push({ [k]: me[k] + 1 });
      buzz(18);
      B.classList.add("d");
    });
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) B.addEventListener(n, () => B.classList.remove("d"));
  }
  const KY = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, dn = /* @__PURE__ */ new Set();
  addEventListener("keydown", (e) => {
    if (e.target.tagName == "INPUT" || vw != 1) return;
    if (e.code == "Space" && !e.repeat) push({ w: me.w + 1 });
    if (e.code == "KeyJ" && !e.repeat) push({ j: me.j + 1 });
    if (e.code == "KeyE" && !e.repeat) push({ t: me.t + 1 });
    if (KY[e.code]) {
      dn.add(e.code);
      ks();
    }
  });
  addEventListener("keyup", (e) => {
    if (dn.delete(e.code)) ks();
  });
  const ks = () => {
    let x = 0, y = 0;
    for (const k of dn) {
      x += KY[k][0];
      y += KY[k][1];
    }
    push({ x, y });
  };
  addEventListener("contextmenu", (e) => e.preventDefault());
  {
    const b = LINK.ses.get("pad");
    if (b && typeof b.c == "string" && Date.now() - b.t < 36e5 && (!code0 || code0 == b.c)) {
      me.n = clean(store.get("nick", "")) || "Rider";
      $$("ps").textContent = "Joining again";
      enter(b.c).then((k) => {
        if (k) {
          wear("last");
          show("pj", false);
          if (vw != 1) show("pw", true);
        }
      });
    }
  }
})();
