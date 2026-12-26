const RUN = window.RUN = (() => {
  let f = null, code = "", cb = null;
  const base = location.pathname + location.search;
  const fit = () => {
    if (!f) return;
    const k = Math.min(innerWidth / 1280, innerHeight / 720);
    f.style.transform = `translate(${(innerWidth - 1280 * k) / 2}px,${(innerHeight - 720 * k) / 2}px) scale(${k})`;
  };
  addEventListener("resize", fit);
  function start(c, o = {}) {
    stop();
    code = c;
    cb = o.note;
    f = document.createElement("iframe");
    f.id = "gf";
    f.allow = "autoplay; screen-wake-lock";
    f.setAttribute("title", "The game");
    f.style.cssText = "position:fixed;left:0;top:0;width:1280px;height:720px;border:0;transform-origin:0 0;z-index:0;background:#2a0818";
    f.src = base + (base.includes("?") ? "&" : "?") + "big#big-" + c;
    document.body.prepend(f);
    fit();
  }
  function stop() {
    f == null ? void 0 : f.remove();
    f = null;
  }
  const wake = () => {
    var _a, _b;
    try {
      (_b = (_a = f == null ? void 0 : f.contentWindow) == null ? void 0 : _a.audio) == null ? void 0 : _b.call(_a);
    } catch (e) {
    }
  };
  for (const e of ["pointerdown", "pointerup", "keydown", "touchend"]) addEventListener(e, wake, true);
  return { start, stop, wake, note(k, v) {
    cb == null ? void 0 : cb(k, v);
  }, get on() {
    return !!f;
  }, get pct() {
    try {
      const b = f.contentDocument.getElementById("bar");
      return Math.round(100 * (new DOMMatrix(getComputedStyle(b).transform).a || 0));
    } catch (e) {
      return 0;
    }
  } };
})();
{
  const m = /^#run-([a-z0-9]{5})$/.exec(location.hash);
  if (m) {
    document.body.classList.add("runner");
    const d = document.createElement("div");
    d.id = "rnote";
    d.style.cssText = "position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:3;background:#3a0b22e6;color:#fff1d6;font:700 17px/1.35 Mukta,system-ui,sans-serif;padding:10px 20px;border-radius:16px;text-align:center;max-width:92vw";
    d.textContent = "Loading the elephants";
    document.body.append(d);
    RUN.start(m[1], { note(k, v) {
      d.textContent = k == "on" ? "This computer runs the game and the TV shows it. Keep this window open. Click here once for sound on the TV." : v == "ended" || v == "gone" ? "The TV closed the game." : "Lost the TV. Check that both are online, then reload this page.";
      if (k == "on") addEventListener("pointerdown", () => d.hidden = true, { once: true });
    } });
    addEventListener("blur", () => setTimeout(() => {
      var _a;
      if (((_a = document.activeElement) == null ? void 0 : _a.id) == "gf") {
        RUN.wake();
      }
    }, 0));
  }
}
