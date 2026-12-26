(() => {
  const m = document.querySelector("meta[name=viewport]"), base = "width=device-width,initial-scale=1,viewport-fit=cover", lock = base + ",minimum-scale=1,maximum-scale=1,user-scalable=no", v = window.visualViewport;
  if (!matchMedia("(pointer:coarse)").matches && !("ontouchstart" in window)) return;
  if (m) m.content = lock;
  const no = (e) => {
    if (e.cancelable) e.preventDefault();
  }, o = { passive: false, capture: true }, typing = () => {
    var _a;
    return /^(INPUT|TEXTAREA|SELECT)$/.test(((_a = document.activeElement) == null ? void 0 : _a.tagName) || "");
  };
  for (const n of ["gesturestart", "gesturechange", "gestureend", "dblclick"]) document.addEventListener(n, no, o);
  document.addEventListener("touchmove", (e) => {
    if (e.touches.length > 1 || e.scale !== void 0 && e.scale !== 1) no(e);
  }, o);
  document.addEventListener("touchstart", (e) => {
    var _a, _b;
    if ((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "#pl,#touch")) no(e);
  }, o);
  let last = 0;
  document.addEventListener("touchend", (e) => {
    var _a, _b;
    const d = e.timeStamp - last;
    last = e.timeStamp;
    if (d < 320 && !((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "input,button,a,label,canvas"))) no(e);
  }, o);
  let k = 0;
  const fix = () => {
    if (v && v.scale > 1.01 && m) {
      m.content = base + `,minimum-scale=1,maximum-scale=${1 + (++k % 9 + 1) * 1e-4},user-scalable=no`;
      setTimeout(() => m.content = lock, 60);
    }
    if (!typing() && (scrollX || scrollY)) scrollTo(0, 0);
  };
  v == null ? void 0 : v.addEventListener("resize", fix);
  v == null ? void 0 : v.addEventListener("scroll", fix);
  addEventListener("orientationchange", () => setTimeout(fix, 250));
  setInterval(fix, 900);
})();
