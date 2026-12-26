const SHARE = location.origin + location.pathname;
const store = { get: (k, d) => {
  var _a;
  try {
    return (_a = JSON.parse(localStorage.getItem("jumbo2." + k))) != null ? _a : d;
  } catch (e) {
    return d;
  }
}, set: (k, v) => {
  try {
    localStorage.setItem("jumbo2." + k, JSON.stringify(v));
  } catch (e) {
  }
} };
const show = (i, v) => {
  $(i).hidden = !v;
}, fmt = (t) => floor(t / 60) + ":" + (t % 60).toFixed(1).padStart(4, "0"), ord = (n) => n + (["th", "st", "nd", "rd"][n] || "th"), b36 = (n, l) => max(0, round(n)).toString(36).padStart(l, "0").slice(-l);
