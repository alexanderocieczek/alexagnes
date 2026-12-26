const BRIEF = (() => {
  const A = '<svg viewBox="0 0 24 24"><path d="M16.5 3.5v17L4.5 12z"/></svg>', B = '<svg viewBox="0 0 24 24"><path d="M7.5 3.5v17l12-8.5z"/></svg>', TR = '<svg viewBox="0 0 24 24"><path d="M5 3c-1 9 1 15 7 16 5 .8 7-2 6-5-.6-1.6-3-1.4-3 .2" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
  const key = (...k) => `<span class="ks">${k.map((x) => `<kbd${x.length > 1 ? ' class="w"' : ""}>${x}</kbd>`).join("")}</span>`, btn = (x, c = "") => `<span class="tb ${c}">${x}</span>`, stick = (v) => `<span class="sk_ ${v || ""}"><i></i></span>`;
  const LOOK = { steer: [key("←", "→"), btn(A) + btn(B), stick()], whack: [key("Space"), btn("Whack", "wh"), btn("Whack", "wp")], jump: [key("↑"), btn("Jump", "wd"), btn("Jump", "wd")], flop: [key("↑", "↑"), btn("Jump", "wd") + '<b class="x2">×2</b>', btn("Jump", "wd") + '<b class="x2">×2</b>'], trunk: [key("E"), btn(TR), btn("Trunk", "wd")], skid: [key("↓"), btn("Skid", "wd"), stick("dn")], bump: [btn("🐘", "em") + btn("🐘", "em fl"), 0, 0], go: [0, 0, stick("any")] };
  const T = { steer: "Steer", whack: "Whack", jump: "Jump", flop: "Belly flop", trunk: "Trunk", skid: "Skid", bump: "Bump", go: "Go" };
  const L = {
    race: [["steer", "Let go and it follows the road by itself."], ["whack", "Run faster. Whack again when the white bar is in the green.", 1], ["jump", "Over stalls, walls and sleeping cows."], ["flop", "Jump again in the air. Sends everyone near you flying."], ["trunk", "Grab a thing, then throw it. Also uses what you pick up."], ["skid", "For tight corners."]],
    bill: [["steer", "Let go and it heads for things to break."], ["whack", "Faster means more damage. Best when the white bar is in the green.", 1], ["flop", "Jump again in the air. Breaks everything around you."], ["trunk", "Grab a thing, press again to throw."], ["skid", "Turn round to hit what you missed."]],
    far: [["whack", "Run up. Best when the white bar is in the green.", 1, "Whack to run"], ["whack", "Once more on the green strip. The closer to the end, the further.", 0, "Throw"], ["steer", "Fly through the gold rings for more speed.", 0, "Steer in the air"], ["whack", "You have three. Save them for when you sink.", 0, "Flap"]],
    ball: [["steer", "Let go and it runs after the ball."], ["whack", "Close to the ball it is a shot at goal. Otherwise you run faster.", 1, "Whack and shoot"], ["jump", "Head the ball when it bounces high."], ["flop", "Next to the ball it sends everything flying."], ["trunk", "Grab a thing, press again to throw it at them."]],
    bomb: [["steer", "Let go and it chases or runs away for you."], ["whack", "Faster. To catch someone, or to get away.", 1], ["bump", "Got the firework? Touch someone and it is theirs."], ["jump", "Over the others when you are trapped."], ["trunk", "Grab a thing, press again to throw."]],
    roof: [["steer", "Let go and it goes for the nearest rider."], ["whack", "Ram someone at full speed, away from the middle.", 1, "Whack and ram"], ["flop", "Jump again in the air. The shock pushes everyone."], ["jump", "Off a stone before it falls."], ["trunk", "Grab a thing, press again to throw it at them."]]
  };
  const dev = () => PADS.on && PADS.list.some((p) => p.id != "kb") ? 2 : isTouch ? 1 : 0;
  const bar = '<span class="dm"><u></u><s></s><em>Now!</em></span>';
  const card = ([k, d, b, t], v) => {
    const sh = v == 2 && PADS.shared() && k == "steer";
    return `<li><span class="cx">${sh ? LOOK.go[2] : LOOK[k][v] || LOOK[k][0]}</span><div><b>${sh ? "Go" : t || T[k]}</b><span>${sh ? "Point where you want to go." : d}</span>${b ? bar : ""}</div></li>`;
  };
  let w = null, t0 = 0, last = "", told = 0;
  function show_(W_) {
    var _a, _b;
    w = W_;
    w.br = 1;
    t0 = 0;
    last = "";
    const v = dev(), g = GM[mode], t = TWISTS[RND.tw], l = L[mode], n = l.length + 1;
    $("brf").innerHTML = `<header><p>${$("wr").hidden ? "How to play" : $("wr").textContent}</p><h2>${g.n}</h2><p class="gl">${g.s}.${tw.k == "plain" ? "" : ` <b>${t.n}: ${t.t.charAt(0).toLowerCase() + t.t.slice(1)}.</b>`}</p></header><ul class="n${n}">${l.map((c) => card(c, v)).join("")}<li class="tp"><span class="cx"><span class="tb hot">!</span></span><div><b>Do not overdo it</b><span>Too many whacks and it throws you. When it bucks, ${v ? "tap Whack" : "hit Space"} fast to stay on.</span></div></li></ul><footer><button class="go" id="bgo">${NET.on ? "I am ready" : "Start"}</button><p id="bwt"></p></footer>`;
    $("bgo").onclick = ready;
    $("bgo").hidden = PADS.on && !PADS.list.some((p) => p.id == "kb");
    $("wheel").classList.add("br");
    show("brf", true);
    (_b = (_a = $("bgo")).focus) == null ? void 0 : _b.call(_a, { preventScroll: true });
    for (const p of PADS.list) p.rdy = 0;
    told = 0;
    tone(520, 780, 0.14, 0.16, "triangle");
  }
  function ready() {
    if (!w || t0 < 0.35) return;
    audio();
    if (PADS.on) {
      const b = PADS.list.find((p) => p.id == "kb");
      if (b) b.rdy = 1;
      return;
    }
    if (NET.on) {
      if (!told) {
        told = 1;
        NET.ready();
        $("bgo").disabled = true;
        tone(660, 990, 0.12, 0.2, "triangle");
      }
      return;
    }
    w.ok = 1;
  }
  function step(dt) {
    t0 += dt;
    let s = "", go = w.ok;
    if (PADS.on) {
      const L_ = PADS.list.filter((p) => !p.gone), no = L_.filter((p) => !p.rdy);
      if (!no.length && L_.length || t0 > 30) go = 1;
      s = no.length == L_.length ? "Tap I am ready on your phone" : "Waiting for " + no.map((p) => p.n || "a rider").join(", ");
    } else if (NET.on) {
      const no = NET.notReady();
      if (told && !no.length || t0 > 25) go = 1;
      s = told ? no.length ? "Waiting for " + no.join(", ") : "" : no.length ? "Everybody reads this first" : "";
    }
    if (s != last) {
      last = s;
      $("bwt").textContent = s;
    }
    if (!go) return false;
    hide();
    return true;
  }
  function hide() {
    w = null;
    show("brf", false);
    $("wheel").classList.remove("br");
  }
  return { show: show_, step, ready, hide, get on() {
    return !!w;
  }, list: (m) => L[m].map(([k, d, , t]) => [t || T[k], d]) };
})();
