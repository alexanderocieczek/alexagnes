const FACE3 = (() => {
  const JW = -0.47, jaw_ = (m, o) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.uO = o;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aJ;uniform float uO;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.y+=uO*(aJ.x>0.?.010*aJ.x:.088*aJ.x)*aJ.y;transformed.z-=uO*max(-aJ.x,0.)*aJ.y*.012;");
    };
    m.customProgramCacheKey = () => "jaw";
    return m;
  };
  const jw = (u) => clamp(1 - (abs(u) / 0.72) ** 2.4, 0, 1);
  let G_ = null, GM_ = null;
  function lips() {
    if (GM_) return GM_;
    const n = 20, ys = [0, 0.24, 0.26, 0.62, 0.66, 1], C = ["#5a1218", "#f6efe2", "#2a060a", "#2a060a", "#c4545c", "#a83c46"], P = [], J = [], K = [], I = [], q = new T.Color();
    for (let j = 0; j < ys.length; j++) for (let i = 0; i <= n; i++) {
      const u = (i / n * 2 - 1) * 0.74, x = u * 0.128, y = JW * 0.165, c = sqrt(max(0, 1 - (x / 0.142) ** 2 - (y / 0.205) ** 2)), z = 0.035 + 0.145 * c + 0.044 * exp(-(x * x) / 11e-4 - (y + 0.012) ** 2 / 22e-4);
      P.push(x, y + 0.826, z + 6e-3 - 0.012 * sin(ys[j] * PI));
      J.push(lerp(0, -1, ys[j]), jw(u));
      q.set(j == 1 && abs(u) > 0.5 ? "#5a1218" : C[j]);
      K.push(q.r, q.g, q.b);
    }
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i;
      I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("aJ", new T.Float32BufferAttribute(J, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(K, 3));
    g.setIndex(I);
    g.setAttribute("normal", new T.Float32BufferAttribute(P.map((_, i) => i % 3 == 2 ? 1 : 0), 3));
    return GM_ = g;
  }
  function geo_() {
    if (G_) return G_;
    const n = 20, P = [], U = [], I = [], J = [], vs = [];
    for (let j = 0; j <= 9; j++) vs.push([lerp(-1, JW, j / 9), 1]);
    for (let j = 0; j <= 17; j++) vs.push([lerp(JW, 1, j / 17), 0]);
    const m = vs.length - 1;
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
      const u = i / n * 2 - 1, [v, lo] = vs[j], r = min(1, hypot(u, v)), a = atan2(v, u), q = hypot(u, v) > 1 ? 1 / hypot(u, v) : 1, x = u * q * 0.128, y = v * q * 0.165, c = sqrt(max(0, 1 - (x / 0.142) ** 2 - (y / 0.205) ** 2));
      let z = 0.035 + 0.145 * c;
      z += 0.044 * exp(-(x * x) / 11e-4 - (y + 0.012) ** 2 / 22e-4);
      const tp = y + 0.826 - 0.925;
      if (tp > 0) z -= tp * 1.5;
      P.push(x, y + 0.826, z + 0.012);
      U.push(0.5 + u * q * 0.5, 0.5 + v * q * 0.5);
      J.push(lo ? -1 : v < -0.1 ? (-0.1 - v) / (-0.1 - JW) : 0, jw(u * q * (lo ? lerp(1, 0.8, (JW - v) / (1 + JW)) : 1)));
    }
    for (let j = 0; j < m; j++) if (j != 9) for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i;
      I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("aJ", new T.Float32BufferAttribute(J, 2));
    g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    g.computeVertexNormals();
    return G_ = g;
  }
  function load(url, cb) {
    const i = new Image();
    i.onload = () => {
      const c = document.createElement("canvas");
      c.width = 192;
      c.height = 244;
      const x = c.getContext("2d");
      x.drawImage(i, 0, 0, 192, 244);
      x.globalCompositeOperation = "destination-in";
      x.translate(96, 122);
      x.scale(1, 122 / 96);
      const g = x.createRadialGradient(0, 0, 66, 0, 0, 95);
      g.addColorStop(0, "#000f");
      g.addColorStop(0.72, "#000d");
      g.addColorStop(1, "#0000");
      x.fillStyle = g;
      x.fillRect(-96, -96, 192, 192);
      cb(c);
    };
    i.onerror = () => {
    };
    i.src = url;
  }
  function off(R) {
    if (!R.photo) return;
    R.B.hd.remove(R.photo, R.lip);
    R.photo.material.map.dispose();
    R.photo.material.dispose();
    R.photo = null;
    R.pi = null;
    R.face.visible = true;
    R.B.mo.scale.setScalar(1);
    R.hs = HS0;
    R.B.hd.scale.setScalar(R.hs);
  }
  function put(R, c, mo2) {
    if (R.pi === c && R.photo) {
      R.B.mo.scale.setScalar(mo2 ? 1 : 1e-3);
      return;
    }
    off(R);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    const o = R.ph = { value: 0 }, m = new T.Mesh(geo_(), jaw_(new T.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, emissive: "#fff", emissiveMap: t, emissiveIntensity: 0.12 }), o)), h = R.B.hd.userData.r;
    {
      const l = R.lip = new T.Mesh(lips(), jaw_(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), o));
      l.position.set(-h[0], -h[1], -h[2]);
      R.B.hd.add(l);
    }
    m.position.set(-h[0], -h[1], -h[2]);
    m.renderOrder = 1;
    R.B.hd.add(m);
    R.photo = m;
    R.pi = c;
    R.face.visible = false;
    R.B.mo.scale.setScalar(mo2 ? 1 : 1e-3);
    R.hs = HS1;
    R.B.hd.scale.setScalar(R.hs);
  }
  let mine = null, mo = store.get("facemo", false);
  const net = {}, riv = [null, null, null, null, null];
  function rivals() {
    for (let i = 0; i < 5; i++) {
      const d = store.get("rf" + i, null);
      if (d && !riv[i]) load(d, (c) => {
        riv[i] = { c };
        dress();
        rshow();
      });
    }
  }
  function rshow() {
    const b = $("rfs");
    if (!b) return;
    b.textContent = "";
    for (let i = 0; i < 5; i++) {
      const k = document.createElement("button");
      k.className = "rf";
      k.setAttribute("aria-label", riv[i] ? "Remove this face" : "Add a face");
      if (riv[i]) {
        const v = document.createElement("canvas");
        v.width = 80;
        v.height = 98;
        v.getContext("2d").drawImage(riv[i].c, 0, 0, 80, 98);
        k.append(v);
      } else k.textContent = "+";
      k.onclick = () => {
        if (riv[i]) {
          riv[i] = null;
          store.set("rf" + i, null);
          dress();
          rshow();
          return;
        }
        FACE.pick((d) => {
          if (!d) return;
          store.set("rf" + i, d.big);
          load(d.big, (c) => {
            riv[i] = { c };
            dress();
            rshow();
          });
        });
      };
      b.append(k);
    }
  }
  function dress() {
    var _a, _b, _c;
    for (const e of E) {
      const R = (_a = e.m) == null ? void 0 : _a.R;
      if (!R) continue;
      if (e.pad) e.o.photo ? put(R, e.o.photo, e.o.fm) : off(R);
      else if (e.net) ((_b = net[e.net]) == null ? void 0 : _b.c) ? put(R, net[e.net].c, net[e.net].mo) : off(R);
      else if (e == me) mine ? put(R, mine, mo) : off(R);
      else {
        const c = (_c = riv[E.filter((x) => x != me && !x.net && !x.pad).map((x) => x.name).sort().indexOf(e.name)]) == null ? void 0 : _c.c;
        c ? put(R, c, 0) : off(R);
      }
    }
    if (mine && flyM && !PADS.on) put(flyM, mine, mo);
    else if (flyM) (me == null ? void 0 : me.o.photo) ? put(flyM, me.o.photo, me.o.fm) : off(flyM);
  }
  function show_() {
    const has = !!mine;
    $("facepv").hidden = $("facemo").hidden = $("facedel").hidden = !has;
    $("faceadd").textContent = has ? "New selfie" : "Take a selfie";
    $("facemo").setAttribute("aria-pressed", mo);
    if (has) {
      const x = $("facepv").getContext("2d");
      x.clearRect(0, 0, 80, 98);
      x.drawImage(mine, 0, 0, 80, 98);
    }
  }
  function set(d) {
    if (!d) {
      store.set("face", null);
      store.set("faces", null);
      mine = null;
      dress();
      show_();
      return;
    }
    store.set("face", d.big);
    store.set("faces", d.small);
    load(d.big, (c) => {
      var _a;
      mine = c;
      dress();
      show_();
      (_a = NET.face) == null ? void 0 : _a.call(NET);
    });
  }
  function take(r) {
    var _a;
    if (r && r != "last") return set(r);
    if (r === null) {
      mine = null;
      dress();
      show_();
      (_a = NET.face) == null ? void 0 : _a.call(NET);
      return;
    }
    if (!mine) {
      const f = store.get("face", null);
      if (f) load(f, (c) => {
        var _a2;
        mine = c;
        dress();
        show_();
        (_a2 = NET.face) == null ? void 0 : _a2.call(NET);
      });
    }
  }
  function boot() {
    $("faceadd").onclick = async () => take(await SELFIE.ask());
    $("facedel").onclick = () => set(null);
    $("facemo").onclick = () => {
      mo = !mo;
      store.set("facemo", mo);
      dress();
      show_();
    };
    const f = store.get("face", null);
    if (typeof f == "string" && f.startsWith("data:image/")) load(f, (c) => {
      mine = c;
      dress();
      show_();
    });
    show_();
    rshow();
    rivals();
  }
  let spare = null;
  function warm() {
    if (spare) return;
    const c = document.createElement("canvas");
    c.width = c.height = 2;
    const f = flyM.photo;
    if (f) return;
    put(flyM, c, 1);
    spare = [flyM.photo.clone(), flyM.lip.clone()];
    for (const s of spare) s.material = s.material;
    const g = new T.Group();
    g.add(...spare);
    g.visible = true;
    scene.add(g);
    setTimeout(() => {
      g.visible = false;
    }, 0);
    const ph = flyM.photo, l = flyM.lip, h = flyM.B.hd;
    h.remove(ph, l);
    flyM.photo = null;
    flyM.pi = null;
    flyM.face.visible = true;
    flyM.B.mo.scale.setScalar(1);
    flyM.hs = HS0;
    h.scale.setScalar(HS0);
  }
  return { warm, load, put, off, dress, boot, set, take, net, get big() {
    return store.get("face", null);
  }, get mo() {
    return mo;
  }, get has() {
    return !!mine;
  } };
})();
