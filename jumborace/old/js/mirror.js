const MIR = window.MIR = (() => {
  const N = /* @__PURE__ */ new Map(), q = (i) => document.getElementById(i), SVG = "http://www.w3.org/2000/svg", v = document.createElement("video");
  v.id = "tvv";
  v.autoplay = true;
  v.setAttribute("playsinline", "");
  v.style.cssText = "position:fixed;left:0;top:0;width:1280px;height:720px;object-fit:fill;background:#2a0818;z-index:0";
  document.body.prepend(v);
  document.body.classList.add("mir");
  const st = document.createElement("style");
  st.textContent = ".mir>*:not(#tvv):not(#phud):not(#wheel):not(#end):not(#replay){display:none!important}.mir .tag{transition:transform .06s linear}.mir #phud s{transition:transform .06s linear}.mir{background:#2a0818;overflow:hidden}";
  document.head.append(st);
  const OK = /^[a-z][a-z0-9]*$/, bad = (n) => /^on/i.test(n) || n == "href" || n == "xlink:href" || n == "srcdoc";
  function mk(o) {
    if (o.t !== void 0) {
      const t = document.createTextNode(o.t);
      N.set(o.i, t);
      return t;
    }
    if (!OK.test(o.g) || /^(script|iframe|object|embed|link|base|style)$/.test(o.g)) return document.createTextNode("");
    const e = o.s ? document.createElementNS(SVG, o.g) : document.createElement(o.g);
    N.set(o.i, e);
    for (const [n, x] of o.a) if (!bad(n)) e.setAttribute(n, x);
    for (const c of o.c) e.append(mk(c));
    return e;
  }
  function kids(e, l) {
    const k = l.map((c) => c.g || c.t !== void 0 ? mk(c) : N.get(c.i)).filter(Boolean), s = new Set(k);
    for (const x of [...e.childNodes]) if (!s.has(x)) x.remove();
    let p = null;
    for (const x of k) {
      const nx = p ? p.nextSibling : e.firstChild;
      if (nx !== x) e.insertBefore(x, nx);
      p = x;
    }
  }
  function msg(m) {
    if (m.k == "all") {
      N.clear();
      document.body.className = m.b + " mir";
      for (const [k, o] of m.r) {
        const e = q(k);
        if (!e || !o) continue;
        N.set(o.i, e);
        for (const a of [...e.attributes]) if (a.name != "id") e.removeAttribute(a.name);
        for (const [n, x] of o.a) if (!bad(n)) e.setAttribute(n, x);
        e.textContent = "";
        for (const c of o.c) e.append(mk(c));
      }
    } else if (m.k == "b") document.body.className = m.b + " mir";
    else if (m.k == "d") for (const d of m.l) {
      const e = N.get(d.i);
      if (!e) continue;
      if (d.c) kids(e, d.c);
      else if (d.n) {
        if (bad(d.n)) continue;
        if (d.x && d.v) {
          e.removeAttribute("class");
          void e.offsetWidth;
        }
        d.v == null ? e.removeAttribute(d.n) : e.setAttribute(d.n, d.v);
      } else if (e.nodeType == 3) e.data = d.t;
    }
  }
  function play(s) {
    v.srcObject = s;
    v.muted = false;
    const p = v.play();
    p && p.catch((e) => {
      if (e.name != "NotAllowedError") return;
      v.muted = true;
      v.play().catch(() => {
      });
    });
  }
  return { msg, play, v, unmute() {
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {
      });
    });
  } };
})();
