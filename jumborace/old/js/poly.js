(function() {
  var A = Array.prototype, S = String.prototype, d = function(o, k, f) {
    if (!o[k]) Object.defineProperty(o, k, { value: f, writable: true, configurable: true });
  };
  if (typeof globalThis === "undefined") window.globalThis = window;
  d(A, "flat", function(n) {
    n = n === void 0 ? 1 : n;
    return this.reduce(function(a, x) {
      return a.concat(Array.isArray(x) && n > 0 ? n > 1 ? x.flat(n - 1) : x : [x]);
    }, []);
  });
  d(A, "flatMap", function(f, t) {
    return this.map(f, t).flat();
  });
  d(A, "at", function(i) {
    return this[i < 0 ? this.length + i : i];
  });
  d(S, "replaceAll", function(a, b) {
    return this.split(a).join(typeof b === "function" ? b(a) : b);
  });
  d(S, "padStart", function(n, c) {
    var s = String(this);
    while (s.length < n) s = (c || " ") + s;
    return s;
  });
  d(Object, "fromEntries", function(e) {
    var o = {};
    Array.from(e).forEach(function(p) {
      o[p[0]] = p[1];
    });
    return o;
  });
  d(Promise, "allSettled", function(l) {
    return Promise.all(Array.from(l).map(function(p) {
      return Promise.resolve(p).then(function(v) {
        return { status: "fulfilled", value: v };
      }, function(r) {
        return { status: "rejected", reason: r };
      });
    }));
  });
  if (!window.queueMicrotask) window.queueMicrotask = function(f) {
    Promise.resolve().then(f);
  };
  if (!HTMLImageElement.prototype.decode) HTMLImageElement.prototype.decode = function() {
    var i = this;
    return new Promise(function(ok, no) {
      if (i.complete && i.naturalWidth) return ok();
      i.addEventListener("load", function() {
        ok();
      });
      i.addEventListener("error", no);
    });
  };
  if (!document.getAnimations) document.getAnimations = function() {
    return [];
  };
})();
