(() => {
  var _a, _b;
  const q = (i) => document.getElementById(i), esc = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";"), SHARE_ = location.origin + location.pathname;
  let L = null, room = null, fr = null, mir = null, busy = 0, code = "", shown = null, calls = null, last = "", sT = 0;
  q("sub").textContent = "This TV shows the race. A phone or a computer nearby runs it, and up to four phones are the controllers.";
  q("ride").hidden = true;
  q("load").hidden = true;
  for (const i of ["stable", "pickg"]) q(i) && (q(i).hidden = true);
  q("today") && (q("today").hidden = true);
  const b = q("phones");
  b.disabled = false;
  q("phoT").textContent = "Play on this TV";
  q("phoS").textContent = "Shows a code to scan with your phone";
  b.onclick = open;
  setTimeout(() => b.focus(), 60);
  const alt = document.createElement("button");
  alt.className = "alt";
  alt.textContent = "Run the game on the TV itself";
  alt.onclick = () => {
    location.hash = "#full";
    location.reload();
  };
  (_b = (_a = q("stable")) == null ? void 0 : _a.parentNode) == null ? void 0 : _b.append(alt);
  q("kbj").hidden = q("pgo").hidden = q("tvp").hidden = true;
  const big = () => {
    const k = Math.max(1, Math.min(innerWidth / 1280, innerHeight / 720) * 1.3);
    q("pads").style.cssText = `left:5vw;top:50%;width:430px;max-width:none;transform-origin:0 50%;transform:translateY(-50%) scale(${k});max-height:none`;
    q("attract").style.zoom = Math.max(1, innerHeight / 900);
  };
  big();
  addEventListener("resize", big);
  q("pback").onclick = () => {
    L == null ? void 0 : L.leave();
    L = null;
    LINK.ses.set("tv", null);
    location.reload();
  };
  q("pads").querySelector("h2").textContent = "Play on this TV";
  const say = (s) => {
    if (s != last) q("psay").textContent = last = s;
  };
  function frame() {
    if (fr) return;
    fr = document.createElement("iframe");
    fr.allow = "autoplay";
    fr.style.cssText = "position:fixed;left:0;top:0;width:1280px;height:720px;border:0;transform-origin:0 0;z-index:5;visibility:hidden;background:#2a0818";
    fr.src = location.pathname + "?mir#mir";
    {
      const iv = setInterval(() => {
        const m = fr.contentWindow && fr.contentWindow.MIR;
        if (!m) return;
        clearInterval(iv);
        mir = m;
        for (const f of wait.splice(0)) f();
      }, 80);
    }
    document.body.append(fr);
    fit();
  }
  const wait = [], later = (f) => mir ? f() : wait.push(f), fit = () => {
    if (fr) {
      const k = Math.min(innerWidth / 1280, innerHeight / 720);
      fr.style.transform = `translate(${(innerWidth - 1280 * k) / 2}px,${(innerHeight - 720 * k) / 2}px) scale(${k})`;
    }
  };
  addEventListener("resize", fit);
  for (const e of ["click", "keydown"]) addEventListener(e, () => (mir == null ? void 0 : mir.v.muted) && mir.unmute());
  async function open() {
    if (busy) return;
    busy = 1;
    q("attract").hidden = true;
    q("pads").hidden = false;
    say("Getting the code");
    if (!window.RTCPeerConnection) {
      say("This TV cannot receive a picture. Open the game on a computer and send its screen to the TV with a cable or screen sharing.");
      return;
    }
    const s = LINK.ses.get("tv");
    code = (s == null ? void 0 : s.c) && Date.now() - s.t < 36e5 ? s.c : LINK.code(5);
    q("pcode").textContent = code;
    frame();
    try {
      LINK.qr(q("qr"), SHARE_ + "#pad-" + code);
    } catch (e) {
    }
    try {
      L = await LINK.open(code, { host: true, relay: 1, max: 6, screen, call });
    } catch (e) {
      say(LINK.why(e) + " Press Back and try again.");
      return;
    }
    LINK.ses.set("tv", { c: code, t: Date.now() });
    room = L.room("pad");
    room.set({ v: "t", run: "" });
    LINK.awake();
    setInterval(tick, 250);
    tick();
  }
  let hn = null;
  function hint() {
    if (hn) return;
    hn = document.createElement("div");
    hn.textContent = "Press OK for sound";
    hn.style.cssText = "position:fixed;right:3vw;bottom:4vh;z-index:6;background:#3a0b22e6;color:#fff1d6;font:700 24px Mukta,sans-serif;padding:10px 24px;border-radius:99px";
    document.body.append(hn);
    const iv = setInterval(() => {
      if (!mir.v.muted) {
        hn.remove();
        hn = null;
        clearInterval(iv);
      }
    }, 400);
  }
  let ch = null;
  function screen(c) {
    ch == null ? void 0 : ch.close();
    ch = c;
    c.on("data", (s) => {
      if (c !== ch || typeof s != "string" || s.length > 2e6) return;
      let m;
      try {
        m = JSON.parse(s);
      } catch (e) {
        return;
      }
      later(() => setTimeout(() => {
        try {
          mir.msg(m);
        } catch (e) {
          try {
            c.send('{"k":"again"}');
          } catch (e2) {
          }
        }
      }, m.k == "all" ? 0 : 90));
    });
  }
  function call(m) {
    calls = m;
    m.answer();
    m.on("stream", (s) => {
      if (calls !== m) return;
      later(() => {
        mir.play(s);
        setTimeout(() => {
          if (mir.v.muted) hint();
        }, 2500);
      });
      try {
        for (const r of m.peerConnection.getReceivers()) {
          r.playoutDelayHint = 0;
          r.jitterBufferTarget = 0;
        }
      } catch (e) {
      }
    });
    m.on("error", () => {
    });
    stats(m);
  }
  function stats(m) {
    let f0 = 0, l0 = 0, p0 = 0, t0 = 0;
    const iv = setInterval(async () => {
      if (calls !== m || !m.open) {
        if (calls !== m) clearInterval(iv);
        return;
      }
      try {
        const R = await m.peerConnection.getStats();
        R.forEach((r) => {
          if (r.type == "inbound-rtp" && (r.kind || r.mediaType) == "video") {
            const t = Date.now(), f = r.framesDecoded || 0, l = r.packetsLost || 0, p = r.packetsReceived || 0;
            if (t0 && (ch == null ? void 0 : ch.open)) ch.send(JSON.stringify({ k: "fps", f: (f - f0) / (t - t0) * 1e3, lost: (l - l0) / Math.max(1, p - p0) }));
            f0 = f;
            l0 = l;
            p0 = p;
            t0 = t;
          }
        });
      } catch (e) {
      }
    }, 2e3);
  }
  function tick() {
    if (!L) return;
    const P = room.peers(), h = P.find((p) => p.p.v === "h"), pads = P.filter((p) => p.p.v === "p").slice(0, 4), rn = pads.find((p) => p.p.rn), nm = h ? "" : rn ? String(rn.p.n || "A phone").slice(0, 12) : "";
    if (nm != tick.nm) {
      tick.nm = nm;
      room.set({ run: nm });
    }
    const on = h && h.p.ph && h.p.ph != "pads" && h.p.ph != "attract";
    if (on != shown) {
      shown = on;
      if (fr) fr.style.visibility = on ? "visible" : "hidden";
      q("pads").hidden = !!on;
    }
    const key = JSON.stringify(pads.map((p) => [p.id, p.p.n, (p.p.f || "").length]));
    if (key != tick.k) {
      tick.k = key;
      const C = ["#e0205c", "#0f8f8a", "#f0a010", "#5a3ac8"];
      q("plist").innerHTML = [0, 1, 2, 3].map((i) => {
        const p = pads[i];
        return p ? `<li style="--c:${C[i]}">${/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(p.p.f || "") ? `<img src="${p.p.f}" alt="">` : ""}<b>${esc(p.p.n || "Rider " + (i + 1))}</b><span>Phone</span></li>` : '<li class="none">Free</li>';
      }).join("");
    }
    say(h ? pads.length ? "Ready. Press Start on a phone." : "Now scan the code with a phone. It becomes a controller." : nm ? `${nm} is getting the game ready. About half a minute.` : pads.length ? "Now tap Run it on this phone on one of the phones. Or open " + SHARE_.replace(/^https?:\/\//, "").replace(/\/$/, "") + " on a computer, choose Show it on a TV and type the code." : "Scan this with your phone camera.");
  }
  if (LINK.ses.get("tv")) open();
})();
