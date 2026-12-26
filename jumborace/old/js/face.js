const FACE = /* @__PURE__ */ (() => {
  let box, cv, x, im = null, cx = 0, cy = 0, z = 1, done = null, drag = null;
  const W_ = 300, H_ = 368, OX = 150, OY = 184, RX = 118, RY = 150;
  function ui() {
    box = document.createElement("div");
    box.id = "crop";
    box.innerHTML = `<style>#crop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:grid;place-items:center;background:#2a0818e8;color:#fff1d6;font:500 17px/1.35 Mukta,system-ui,sans-serif;touch-action:none}#crop[hidden]{display:none}#crop>div{display:grid;gap:12px;justify-items:center;width:min(340px,94vw);max-height:98vh}#crop canvas{border-radius:22px;touch-action:none;cursor:grab;max-height:56vh;width:auto;max-width:100%}#crop input{width:100%;accent-color:#ffb21a;height:32px}#crop p{margin:0;text-align:center}#crop .r{display:flex;gap:10px;width:100%}#crop button{flex:1;min-height:50px;border:0;border-radius:999px;font:700 18px Mukta,sans-serif;background:#ffb21a;color:#3a0b22;cursor:pointer}#crop button+button{background:#fff1d630;color:#fff1d6}</style><div role="dialog" aria-label="Fit your face"><p>Drag so the eyes sit on the line and the chin touches the bottom.</p><canvas width="${W_}" height="${H_}"></canvas><input type="range" min="0" max="100" value="30" aria-label="Zoom"><div class="r"><button>Use it</button><button>Cancel</button></div></div>`;
    document.body.append(box);
    cv = box.querySelector("canvas");
    x = cv.getContext("2d");
    const s = box.querySelector("input"), b = box.querySelectorAll("button");
    s.oninput = () => {
      z = zf(+s.value);
      draw();
    };
    b[0].onclick = () => end(true);
    b[1].onclick = () => end(false);
    const pts = /* @__PURE__ */ new Map();
    cv.addEventListener("pointerdown", (e) => {
      cv.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
    });
    cv.addEventListener("pointermove", (e) => {
      const p = pts.get(e.pointerId);
      if (!p) return;
      const k = W_ / cv.clientWidth;
      if (pts.size == 1) {
        cx -= (e.clientX - p[0]) * k / z;
        cy -= (e.clientY - p[1]) * k / z;
      } else {
        const o = [...pts].find((q) => q[0] != e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), c = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
        if (a > 5) {
          z = Math.min(zf(100), Math.max(zf(0), z * c / a));
          s.value = 100 * Math.log(z / zf(0)) / Math.log(zf(100) / zf(0));
        }
      }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      draw();
    });
    for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, (e) => pts.delete(e.pointerId));
    box.s = s;
  }
  const z0 = () => Math.max(W_ / im.width, H_ / im.height) * 0.85, zf = (v) => z0() * Math.pow(9, v / 100);
  function paint(c, w, h, m) {
    const k = w / (RX * 2);
    c.save();
    c.translate(w / 2, h / 2);
    c.scale(k * z, k * z);
    c.translate(-cx, -cy);
    c.drawImage(im, 0, 0);
    c.restore();
  }
  function draw() {
    x.fillStyle = "#1c0510";
    x.fillRect(0, 0, W_, H_);
    x.save();
    x.translate(OX, OY);
    x.scale(z, z);
    x.translate(-cx, -cy);
    x.drawImage(im, 0, 0);
    x.restore();
    x.save();
    x.beginPath();
    x.rect(0, 0, W_, H_);
    x.ellipse(OX, OY, RX, RY, 0, 0, 7, true);
    x.fillStyle = "#2a0818c8";
    x.fill("evenodd");
    x.restore();
    x.beginPath();
    x.ellipse(OX, OY, RX, RY, 0, 0, 7);
    x.lineWidth = 4;
    x.strokeStyle = "#ffb21a";
    x.stroke();
    x.beginPath();
    x.setLineDash([7, 7]);
    x.moveTo(OX - RX * 0.8, OY - RY * 0.16);
    x.lineTo(OX + RX * 0.8, OY - RY * 0.16);
    x.lineWidth = 2;
    x.stroke();
    x.setLineDash([]);
  }
  const out = (w, q) => {
    const h = Math.round(w * RY / RX), c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.fillStyle = "#b27d55";
    g.fillRect(0, 0, w, h);
    paint(g, w, h);
    return c.toDataURL("image/jpeg", q);
  };
  function end(ok) {
    box.hidden = true;
    const d = done;
    done = null;
    if (!ok || !d) return;
    d(faces());
  }
  const faces = () => ({ big: out(192, 0.8), small: out(64, 0.6) });
  async function open(file) {
    var _a;
    if (!box) ui();
    const u = URL.createObjectURL(file), i = new Image();
    i.src = u;
    try {
      await i.decode();
    } catch (e) {
      URL.revokeObjectURL(u);
      return false;
    }
    const k = Math.min(1, 1400 / Math.max(i.width, i.height)), c = document.createElement("canvas");
    c.width = Math.max(1, i.width * k);
    c.height = Math.max(1, i.height * k);
    c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    im = c;
    cx = c.width / 2;
    cy = c.height * 0.44;
    box.s.value = 30;
    z = zf(30);
    try {
      if (window.FaceDetector) {
        const f = await new FaceDetector({ maxDetectedFaces: 1 }).detect(c), b = (_a = f[0]) == null ? void 0 : _a.boundingBox;
        if (b) {
          cx = b.x + b.width / 2;
          cy = b.y + b.height * 0.47;
          z = Math.min(zf(100), Math.max(zf(0), RY * 2 / (b.height * 1.18)));
          box.s.value = 100 * Math.log(z / zf(0)) / Math.log(9);
        }
      }
    } catch (e) {
    }
    box.hidden = false;
    draw();
    return true;
  }
  function pick(cb, selfie) {
    const f = document.createElement("input");
    f.type = "file";
    f.accept = "image/*";
    if (selfie) f.setAttribute("capture", "user");
    f.style.display = "none";
    document.body.append(f);
    f.onchange = () => {
      const a = f.files[0];
      f.remove();
      if (a) {
        done = cb;
        open(a).then((ok) => {
          if (!ok) {
            done = null;
            cb(null);
          }
        });
      }
    };
    f.click();
  }
  function from(v, w, h, k, pv) {
    const c = document.createElement("canvas"), m = Math.min(1, 1e3 / Math.max(w, h));
    c.width = w * m;
    c.height = h * m;
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    im = c;
    cx = c.width / 2;
    cy = c.height / 2;
    z = Math.max(W_ / c.width, H_ / c.height) * k;
    const x2 = pv.getContext("2d");
    x2.save();
    x2.translate(W_ / 2, H_ / 2);
    x2.scale(z, z);
    x2.translate(-cx, -cy);
    x2.drawImage(c, 0, 0);
    x2.restore();
    return faces();
  }
  return { pick, from, open: (file, cb) => {
    done = cb;
    return open(file);
  } };
})();
