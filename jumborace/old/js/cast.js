const CAST = (() => {
  const m = /^#big-([a-z0-9]{5})$/.exec(location.hash);
  if (!m) return { state() {
  }, link() {
  }, paint() {
  } };
  const code = m[1], IDS = ["phud", "wheel", "end", "replay"], up = window.parent != window ? window.parent : null, tell = (k, v) => {
    var _a;
    try {
      (_a = up == null ? void 0 : up.RUN) == null ? void 0 : _a.note(k, v);
    } catch (e) {
    }
  };
  let L = null, ch = null, call = null, cv = null, cx = null, vid = null, n_ = 0, tries = 0, div = 1, bad = 0;
  const id = /* @__PURE__ */ new WeakMap();
  let nid = 1, q = /* @__PURE__ */ new Map(), ct = /* @__PURE__ */ new Map(), fT = 0;
  const gid = (n) => {
    let i = id.get(n);
    if (!i) id.set(n, i = nid++);
    return i;
  };
  const ser = (n) => n.nodeType == 3 ? { i: gid(n), t: n.data } : n.nodeType != 1 ? null : { i: gid(n), g: n.tagName.toLowerCase(), s: n.namespaceURI.includes("svg") ? 1 : 0, a: [...n.attributes].map((a) => [a.name, a.value]), c: [...n.childNodes].map(ser).filter(Boolean) };
  const put = (o) => {
    try {
      if (ch == null ? void 0 : ch.open) ch.send(JSON.stringify(o));
    } catch (e) {
    }
  };
  const all = () => {
    q.clear();
    put({ k: "all", b: document.body.className, r: IDS.map((k) => [k, ser($(k))]) });
  };
  const flush = () => {
    fT = 0;
    if (!q.size) return;
    const l = [...q.values()];
    q.clear();
    ct.clear();
    put({ k: "d", l });
  };
  const mo = new MutationObserver((rs) => {
    for (const r of rs) {
      const i = gid(r.target);
      if (r.type == "attributes") {
        const k = i + ":" + r.attributeName, n = (ct.get(k) || 0) + 1;
        ct.set(k, n);
        const v = r.target.getAttribute(r.attributeName);
        q.set("z" + k, { i, n: r.attributeName, v, x: r.attributeName == "class" && n > 1 ? 1 : 0 });
      } else if (r.type == "characterData") q.set("z" + i, { i, t: r.target.data });
      else {
        const known = new Set(r.addedNodes);
        const o = q.get("c" + i);
        const nw = (o == null ? void 0 : o.nw) || /* @__PURE__ */ new Set();
        for (const x of known) nw.add(x);
        const e = { i, c: [...r.target.childNodes].map((x) => nw.has(x) ? ser(x) : x.nodeType == 3 || x.nodeType == 1 ? { i: gid(x) } : null).filter(Boolean) };
        Object.defineProperty(e, "nw", { value: nw, enumerable: false });
        q.delete("c" + i);
        q.set("c" + i, e);
      }
    }
    fT || (fT = setTimeout(flush, 45));
  });
  for (const k of IDS) mo.observe($(k), { attributes: true, childList: true, characterData: true, subtree: true });
  new MutationObserver(() => put({ k: "b", b: document.body.className })).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  const safari = /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|CriOS\/\d+.*Chrome/.test(navigator.userAgent);
  function stream() {
    audio();
    if (safari) {
      cv = document.createElement("canvas");
      cx = cv.getContext("2d", { alpha: false });
      cv.width = R.domElement.width;
      cv.height = R.domElement.height;
    }
    const s = (cv || R.domElement).captureStream(isPhone ? 30 : 60);
    vid = s.getVideoTracks()[0];
    try {
      vid.contentHint = "motion";
    } catch (e) {
    }
    if (audio.tv) for (const t of audio.tv.stream.getAudioTracks()) s.addTrack(t);
    return s;
  }
  function paint() {
    if (!cx) return;
    const c = R.domElement;
    if (cv.width != c.width || cv.height != c.height) {
      cv.width = c.width;
      cv.height = c.height;
    }
    cx.drawImage(c, 0, 0);
  }
  const h264 = (sdp) => sdp.replace(/m=video (\d+) (\S+) ([\d ]+)/, (a, p, t, l) => {
    const pt = [...sdp.matchAll(/a=rtpmap:(\d+) H264/g)].map((x) => x[1]), r = l.split(" ");
    return `m=video ${p} ${t} ${[...r.filter((x) => pt.includes(x)), ...r.filter((x) => !pt.includes(x))].join(" ")}`;
  });
  let s0 = 0, st0 = 0;
  async function slow(f) {
    var _a;
    const s = (_a = call == null ? void 0 : call.peerConnection) == null ? void 0 : _a.getSenders().find((s2) => {
      var _a2;
      return ((_a2 = s2.track) == null ? void 0 : _a2.kind) == "video";
    });
    if (!s) return;
    let n = 0;
    (await s.getStats()).forEach((r) => {
      if (r.type == "outbound-rtp") n = r.framesSent || r.framesEncoded || 0;
    });
    const t = performance.now(), w = (n - s0) / (t - st0) * 1e3, ok = st0;
    s0 = n;
    st0 = t;
    if (!ok || w < 12) return;
    if (f < w * 0.6) {
      if (++bad > 2 && div < 3) {
        bad = 0;
        div = div < 1.5 ? 1.5 : div < 2 ? 2 : 3;
        tune();
      }
    } else bad = 0;
  }
  let S = null;
  function tune() {
    var _a, _b;
    const s = (_a = call == null ? void 0 : call.peerConnection) == null ? void 0 : _a.getSenders().find((s2) => {
      var _a2;
      return ((_a2 = s2.track) == null ? void 0 : _a2.kind) == "video";
    });
    if (!(s == null ? void 0 : s.getParameters)) return;
    const p = s.getParameters();
    if (!((_b = p.encodings) == null ? void 0 : _b.length)) return;
    p.encodings[0].maxBitrate = (isPhone ? 5e6 : 9e6) / div;
    p.encodings[0].scaleResolutionDownBy = div;
    p.encodings[0].maxFramerate = isPhone || div > 1 ? 30 : 60;
    p.degradationPreference = "maintain-framerate";
    s.setParameters(p).catch(() => {
    });
  }
  function dial() {
    var _a;
    const P = (_a = L == null ? void 0 : L.peer) == null ? void 0 : _a.call(L);
    if (!(P == null ? void 0 : P.open)) {
      setTimeout(dial, 1200);
      return;
    }
    try {
      ch == null ? void 0 : ch.close();
      call == null ? void 0 : call.close();
    } catch (e) {
    }
    const c = ch = P.connect(L.to, { label: "scr", reliable: true, serialization: "raw" });
    c.on("open", () => {
      all();
    });
    c.on("data", (s) => {
      let d;
      try {
        d = JSON.parse(s);
      } catch (e) {
        return;
      }
      if (d.k == "fps" && d.f >= 0) slow(d.f);
      if (d.k == "again") all();
    });
    c.on("close", () => {
      if (c === ch) again();
    });
    c.on("error", () => {
    });
    call = P.call(L.to, S != null ? S : S = stream(), { sdpTransform: h264 });
    const my = call;
    setTimeout(() => my === call && tune(), 1500);
    setTimeout(() => my === call && tune(), 6e3);
    my.on("error", () => {
    });
    my.on("close", () => {
      if (my === call) again();
    });
  }
  let aT = 0;
  const again = () => {
    if (aT) return;
    aT = setTimeout(() => {
      aT = 0;
      if (L) dial();
    }, 1500);
  };
  return {
    on: 1,
    code,
    paint,
    link(l) {
      L = l;
      tell("on", 1);
      dial();
    },
    state(s) {
      if (s.startsWith("dead:")) {
        L = null;
        tell("off", s.slice(5));
      }
    },
    begin() {
      audio();
      PADS.open(code);
    },
    get info() {
      var _a, _b;
      return [ch == null ? void 0 : ch.open, call == null ? void 0 : call.open, (_a = call == null ? void 0 : call.peerConnection) == null ? void 0 : _a.iceConnectionState, (_b = call == null ? void 0 : call.peerConnection) == null ? void 0 : _b.connectionState, vid == null ? void 0 : vid.readyState, div];
    }
  };
})();
