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
const RELAY = [];
const LINK = (() => {
  const PRE = "alexagnes-jumbo-", ROOMS = ["jumbo", "face", "pad"], ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }, ...RELAY];
  let lib = null;
  const need = () => window.Peer ? Promise.resolve() : lib != null ? lib : lib = new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = (window.OLDB ? "old/" : "") + "js/peerjs.min.js";
    s.onload = ok;
    s.onerror = () => {
      lib = null;
      s.remove();
      no("broker");
    };
    document.head.append(s);
  });
  const hex = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, "0")).join(""), isO = (o) => o && typeof o == "object" && !Array.isArray(o), AB = "abcdefghjkmnpqrstuvwxyz23456789";
  const ses = { get: (k) => {
    try {
      return JSON.parse(sessionStorage.getItem("jumbo2." + k));
    } catch (e) {
      return null;
    }
  }, set: (k, v) => {
    try {
      v == null ? sessionStorage.removeItem("jumbo2." + k) : sessionStorage.setItem("jumbo2." + k, JSON.stringify(v));
    } catch (e) {
    }
  } };
  const code = (n) => {
    const r = crypto.getRandomValues(new Uint8Array(n));
    return [...r].map((v) => AB[v % AB.length]).join("");
  };
  const all = /* @__PURE__ */ new Set();
  async function open(code2, o = {}) {
    await need();
    return new Promise((ok, no) => {
      const me_ = "id." + code2 + (o.run ? ".run" : ""), cr = ses.get(me_) || { id: hex(6), k: hex(8) };
      ses.set(me_, cr);
      const L = { code: code2, host: !!o.host, id: cr.id, hub: o.host ? cr.id : "", st: "", up: 0 }, R = {};
      for (const n of ROOMS) R[n] = /* @__PURE__ */ new Map();
      const max = o.max || 4, C = /* @__PURE__ */ new Map();
      let peer = null, dirty = {}, fT = null, dead = 0, last = Date.now(), born = 0, bT = 0, hubC = null, heard = 0, dT = 0, lostAt = 0, taken = 0, fails = 0, trying = null;
      const t00 = Date.now();
      const say = (s) => {
        var _a;
        if (dead || L.st === s) return;
        L.st = s;
        try {
          (_a = o.on) == null ? void 0 : _a.call(o, s);
        } catch (e) {
          console.error(e);
        }
      };
      const end = (why, quiet) => {
        if (dead) return;
        const was = L.up;
        if (was && !quiet) say("dead:" + why);
        dead = 1;
        clearInterval(iv);
        all.delete(L);
        setTimeout(() => {
          try {
            peer == null ? void 0 : peer.destroy();
          } catch (e) {
          }
        }, 350);
        if (!was) no(why);
      };
      const send = (c, m) => {
        try {
          if (c.open) c.send(typeof m == "string" ? m : JSON.stringify(m));
        } catch (e) {
        }
      }, cast = (m, but) => {
        if (!C.size) return;
        const s = JSON.stringify(m);
        for (const x of C.values()) if (x.id != but) send(x.c, s);
      };
      const merge = (n, id, d) => {
        const c = __spreadValues({}, R[n].get(id) || {});
        let q = 0;
        for (const k in d) {
          if (k == "__proto__" || ++q > 40) continue;
          if (d[k] === null) delete c[k];
          else c[k] = d[k];
        }
        R[n].set(id, c);
      };
      const flush = () => {
        fT = null;
        const q = dirty;
        dirty = {};
        for (const n in q) {
          if (L.host) cast({ t: "p", r: n, id: L.id, p: q[n] });
          else if (hubC) send(hubC, { t: "p", r: n, p: q[n] });
        }
      };
      const set = (n, d) => {
        merge(n, L.id, d);
        dirty[n] = Object.assign(dirty[n] || {}, d);
        fT != null ? fT : fT = setTimeout(flush, 16);
      };
      const drop = (x) => {
        if (C.get(x.id) !== x) return;
        C.delete(x.id);
        for (const n of ROOMS) R[n].delete(x.id);
        cast({ t: "bye", id: x.id });
        try {
          x.c.close();
        } catch (e) {
        }
      };
      function accept(c) {
        let x = null, n = 0, nt = 0;
        const to = setTimeout(() => {
          if (!x) try {
            c.close();
          } catch (e) {
          }
        }, 12e3);
        c.on("data", (s) => {
          if (typeof s != "string" || s.length > 9e4) return;
          const t = Date.now();
          if (t - nt > 1e3) {
            nt = t;
            n = 0;
          }
          if (++n > 150) return;
          if (x) x.heard = t;
          if (s == ".") return;
          let m;
          try {
            m = JSON.parse(s);
          } catch (e) {
            return;
          }
          if (!isO(m)) return;
          if (m.t == "in" && !x) {
            clearTimeout(to);
            if (!/^[a-f0-9]{12}$/.test(m.id) || m.id == L.id || typeof m.k != "string") return c.close();
            const old = C.get(m.id);
            if (old && old.k !== m.k) return c.close();
            if (!old && C.size >= max - 1) {
              send(c, { t: "full" });
              setTimeout(() => c.close(), 600);
              return;
            }
            if (m.run && !o.relay) return c.close();
            if (m.run) {
              for (const y of [...C.values()]) if (y.run && y.id != m.id) {
                send(y.c, { t: "end" });
                drop(y);
              }
            }
            x = { c, k: m.k, id: m.id, heard: t, run: !!m.run };
            C.set(x.id, x);
            if (old) try {
              old.c.close();
            } catch (e) {
            }
            for (const r of ROOMS) R[r].delete(x.id);
            const a = {};
            for (const r of ROOMS) a[r] = [...R[r]].filter(([k]) => {
              var _a;
              return r != "pad" || k == L.id || x.run || ((_a = C.get(k)) == null ? void 0 : _a.run);
            });
            send(c, { t: "hi", hub: L.id, all: a });
            return;
          }
          if (!x || C.get(x.id) !== x) return;
          if (m.t == "p" && ROOMS.includes(m.r) && isO(m.p)) {
            merge(m.r, x.id, m.p);
            if (m.r != "pad" || x.run) cast({ t: "p", r: m.r, id: x.id, p: m.p }, x.id);
            else if (o.relay) {
              for (const y of C.values()) if (y.run) send(y.c, { t: "p", r: m.r, id: x.id, p: m.p });
            }
          }
          if (m.t == "bye") drop(x);
        });
        c.on("close", () => x && drop(x));
        c.on("error", () => {
        });
      }
      function dial() {
        if (dead || trying || !(peer == null ? void 0 : peer.open) || peer.disconnected) return;
        dT = Date.now();
        let c;
        try {
          c = peer.connect(PRE + code2, { reliable: true, serialization: "raw" });
        } catch (e) {
          return;
        }
        if (!c) return;
        trying = c;
        c.to = setTimeout(() => {
          if (trying !== c) return;
          trying = null;
          try {
            c.close();
          } catch (e) {
          }
          say("blocked");
          if (++fails >= 3 && !L.up) end("blocked");
        }, 14e3);
        c.on("open", () => send(c, { t: "in", id: L.id, k: cr.k, run: o.run ? 1 : void 0 }));
        c.on("error", () => {
        });
        c.on("data", (s) => {
          var _a;
          if (typeof s != "string" || c !== trying && c !== hubC) return;
          if (c === hubC) {
            heard = Date.now();
            if (L.st == "lost") say("ok");
          }
          if (s == ".") return;
          let m;
          try {
            m = JSON.parse(s);
          } catch (e) {
            return;
          }
          if (!isO(m)) return;
          if (m.t == "hi" && c === trying) {
            clearTimeout(c.to);
            trying = null;
            fails = 0;
            const old = hubC;
            hubC = c;
            heard = Date.now();
            if (old) try {
              old.close();
            } catch (e) {
            }
            L.hub = String(m.hub);
            for (const r of ROOMS) {
              const mine = R[r].get(L.id);
              R[r].clear();
              for (const e of ((_a = m.all) == null ? void 0 : _a[r]) || []) if (Array.isArray(e) && typeof e[0] == "string" && isO(e[1]) && e[0] != L.id) R[r].set(e[0], e[1]);
              if (mine) {
                R[r].set(L.id, mine);
                send(c, { t: "p", r, p: mine });
              }
            }
            dirty = {};
            lostAt = 0;
            say("ok");
            if (!L.up) {
              L.up = 1;
              ok(L);
            }
          } else if (m.t == "full") {
            L.up = 0;
            end("full");
          } else if (m.t == "end") end("ended");
          else if (c === hubC && m.t == "p" && ROOMS.includes(m.r) && isO(m.p) && typeof m.id == "string" && m.id != L.id) merge(m.r, m.id, m.p);
          else if (c === hubC && m.t == "bye") for (const r of ROOMS) R[r].delete(m.id);
        });
        c.on("close", () => {
          if (trying === c) {
            trying = null;
            clearTimeout(c.to);
          }
          if (hubC === c) {
            hubC = null;
            lostAt || (lostAt = Date.now());
            say("lost");
          }
        });
      }
      function birth() {
        born = Date.now();
        const op = __spreadValues({ config: { iceServers: ICE }, debug: 0 }, window.JUMBO_BROKER || {}), p = peer = new Peer(L.host ? PRE + code2 : PRE + "g" + hex(8), op);
        p.on("open", () => {
          if (p !== peer) return;
          bT = Date.now();
          if (L.host) {
            say("ok");
            if (!L.up) {
              L.up = 1;
              ok(L);
            }
          } else dial();
        });
        p.on("connection", (c) => {
          var _a;
          return c.label == "scr" ? (_a = o.screen) == null ? void 0 : _a.call(o, c) : accept(c);
        });
        if (o.call) p.on("call", (c) => o.call(c));
        p.on("error", (e) => {
          if (p !== peer) return;
          if (e.type == "peer-unavailable") {
            if (trying) {
              clearTimeout(trying.to);
              trying = null;
            }
            say(L.up ? "lost" : "wait");
          } else if (e.type == "browser-incompatible") end("old");
          else if (e.type == "unavailable-id" && ++taken > 45) end("taken");
        });
      }
      const beat = () => {
        var _a;
        if (dead) return;
        const t = Date.now(), gap = t - last;
        last = t;
        if (gap > 3500) {
          heard = t;
          for (const x of C.values()) x.heard = t;
        }
        if (!bT && t - t00 > 2e4 && !taken) return end("broker");
        if (peer.destroyed) {
          if (t - born > 2500) birth();
          return;
        }
        if (peer.disconnected && t - born > 2500) {
          born = t;
          try {
            peer.reconnect();
          } catch (e) {
          }
        }
        if (L.host) {
          const gm = !!o.relay && [...C.values()].some((y) => {
            var _a2;
            return y.run && ((_a2 = R.pad.get(y.id)) == null ? void 0 : _a2.v) == "h";
          });
          for (const x of [...C.values()]) {
            if (t - x.heard > (gm ? 9e3 : x.run || ((_a = R.pad.get(x.id)) == null ? void 0 : _a.rn) ? 4e4 : 7e3)) drop(x);
            else send(x.c, ".");
          }
          return;
        }
        if (hubC) {
          send(hubC, ".");
          if (t - heard > 5e3) {
            lostAt || (lostAt = t);
            say("lost");
          } else lostAt = 0;
        }
        if ((!hubC || lostAt) && !trying && t - dT > 2200) dial();
        if (L.up && lostAt && t - lostAt > 6e4) end("gone");
        if (!L.up && t - t00 > 6e5) end("gone");
      };
      const iv = setInterval(beat, 1e3);
      L.beat = beat;
      L.room = (n) => ({ id: () => L.id, peers: () => [...R[n]].map(([id, p]) => ({ id, p })), set: (d) => set(n, d) });
      L.leave = () => {
        if (dead) return;
        if (L.host) cast({ t: "end" });
        else if (hubC) send(hubC, { t: "bye" });
        ses.set(me_, null);
        if (!L.up) L.up = 1;
        end("left", 1);
      };
      L.hang = () => {
        try {
          peer == null ? void 0 : peer.destroy();
        } catch (e) {
        }
      };
      L.count = () => C.size;
      L.peer = () => peer;
      L.to = PRE + code2;
      L.riders = () => [...C.values()].filter((x) => !x.run).length;
      if (o.stop) o.stop.now = () => end("stopped", 1);
      all.add(L);
      birth();
    });
  }
  addEventListener("pagehide", () => {
    for (const L of all) L.hang();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) for (const L of all) L.beat();
  });
  let wl = null;
  const awake = async () => {
    var _a;
    try {
      wl = await ((_a = navigator.wakeLock) == null ? void 0 : _a.request("screen"));
    } catch (e) {
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && all.size) awake();
  });
  const WHY = { full: "This party is full. Four riders is the most.", blocked: "Found the party, but this network blocks the connection. Try the same Wi-Fi as your friends, or switch between Wi-Fi and mobile data.", broker: "Could not go online. Check your connection and try again.", gone: "The party has ended, or the host closed the game.", ended: "The host ended the party.", taken: "Could not open the party again. Make a new one.", old: "This browser cannot connect to friends. Try Safari or Chrome." };
  async function share(url, text, say) {
    const t = text + " " + url;
    if (navigator.share && /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)) {
      try {
        await navigator.share({ title: "Jumbo Grand Prix", text, url });
        say("Sent. They appear here when they open it.");
        return;
      } catch (e) {
        if (e.name == "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(t);
      say("Link copied. Paste it to your friends.");
    } catch (e) {
      say("Send them this link: " + url);
    }
  }
  function qr(c, url) {
    const q = qrcode(0, "M");
    q.addData(url);
    q.make();
    const n = q.getModuleCount(), z = Math.floor(480 / (n + 4)), s = z * (n + 4);
    c.width = c.height = s;
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, s, s);
    x.fillStyle = "#2a0818";
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) x.fillRect((j + 2) * z, (i + 2) * z, z, z);
  }
  return { open, code, ses, share, qr, awake, why: (w) => WHY[w] || "Could not connect. Try again in a moment." };
})();
