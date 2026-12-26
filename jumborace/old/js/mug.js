const FACEL = 6;
const MUG = (() => {
  const c = new T.PerspectiveCamera(30, 1, 0.12, 60);
  c.layers.set(FACEL);
  const L = [], _mv = V(), _z0 = V(), h = V(), f = V(), q0 = new T.Quaternion(), TI = ["#ffb21a", "#ff7a1a"];
  let mat = null, n_ = 0, cutE = null, cutT = 0, popT = 0, spn = 0;
  const looseOf = (e) => LOOSE.find((l) => l.on && l.o == e), rideOf = (e) => mode == "far" && FL.on && flyM.g.visible && e == me ? { R: flyM, free: 1 } : ((l) => l ? { R: l.R, free: 1 } : { R: e.m.R })(looseOf(e));
  function init() {
    mat = pass(`uniform sampler2D t;uniform vec3 a,b,rc;uniform float ti,ex;vec3 tm(vec3 x){x*=1.25;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(.4545));}
 void main(){vec2 p=(u-.5)*2.;float r=length(p),w=fwidth(r)*1.2,an=atan(p.y+.25,p.x);vec3 bg=mix(a,b,smoothstep(-.08,.08,sin(an*9.+ti)));bg*=1.08-.3*r;vec4 s=texture2D(t,u);vec3 c=mix(bg,tm(s.rgb/max(s.a,.001)*ex),clamp(s.a,0.,1.));
 c=mix(c,vec3(.227,.043,.133),smoothstep(.83-w,.83+w,r));c=mix(c,rc,smoothstep(.86-w,.86+w,r));c=mix(c,vec3(.227,.043,.133),smoothstep(.965-w,.965+w,r));gl_FragColor=vec4(c,1.-smoothstep(1.-w,1.,r));}`, { t: { value: null }, a: { value: new T.Color() }, b: { value: new T.Color() }, rc: { value: new T.Color() }, ti: { value: 0 }, ex: { value: 1 } });
    mat.transparent = true;
    scene.traverse((o) => {
      if (o.isLight) o.layers.enable(FACEL);
    });
  }
  const slot = (i) => {
    let s = L[i];
    if (!s) {
      const d = document.createElement("div");
      d.className = "mug";
      d.hidden = true;
      document.body.append(d);
      s = L[i] = { i, d, e: null, x: 0, y: 0, s: 0, sv: 0, on: 0, D: 0, tg: V(), yw: 0, rt: null, dir: V(0, 0, 1), nm: "" };
    }
    return s;
  };
  function aim(s, dt) {
    var _a;
    const e = s.e, { R: R2, free } = rideOf(e), hd = R2.B.hd;
    hd.getWorldPosition(h);
    hd.getWorldQuaternion(q0);
    const S = 0.36 * hd.getWorldScale(f).y;
    f.set(0, 1, 0).applyQuaternion(q0);
    h.addScaledVector(f, S * 0.36);
    const o = free ? _z0 : e.m.g.position, rl = (_a = s.rl) != null ? _a : s.rl = V();
    _mv.subVectors(h, o);
    const nw = s.R != R2 || free && rl.distanceToSquared(_mv) > 49;
    s.R = R2;
    if (nw) rl.copy(_mv);
    else {
      const kx = 1 - exp(-(free ? 40 : 9) * dt);
      rl.x += (_mv.x - rl.x) * kx;
      rl.z += (_mv.z - rl.z) * kx;
      rl.y += (_mv.y - rl.y) * (1 - exp(-(free ? 40 : 8) * dt));
    }
    s.tg.addVectors(o, rl);
    if (free) f.set(0, 0, 1).applyQuaternion(q0);
    else {
      f.set(0, 0, 1).applyQuaternion(q0);
      const a = atan2(f.x, f.z) + 0.22 * sin(tNow * 0.7 + s.i * 2);
      f.set(sin(a), 0.1 + f.y * 0.25, cos(a));
    }
    if (nw) s.dir.copy(f);
    else s.dir.lerp(f, 1 - exp(-(free ? 9 : 4.5) * dt)).normalize();
    const D = 3.5 * S * (s.z || 1);
    c.position.copy(s.tg).addScaledVector(s.dir, D);
    c.up.set(0, 1, 0);
    if (free && abs(s.dir.y) > 0.9) c.up.set(0, 0, 1);
    c.lookAt(s.tg);
    c.updateMatrixWorld();
    R2.g.traverse((o2) => {
      if (o2.isMesh) o2.layers.enable(FACEL);
    });
    R2.sc.m.layers.enable(FACEL);
  }
  function shoot(s, dt) {
    if (!mat) init();
    const px = isPhone ? 160 : 224;
    if (!s.rt) s.rt = new T.WebGLRenderTarget(px, px, { type: T.HalfFloatType, samples: SMP });
    aim(s, dt);
    const w = R.shadowMap.autoUpdate, ac = R.autoClear;
    R.shadowMap.autoUpdate = false;
    R.autoClear = false;
    R.setClearColor(0, 0);
    R.setRenderTarget(s.rt);
    R.clear();
    R.render(scene, c);
    R.setClearColor(0, 1);
    R.shadowMap.autoUpdate = w;
    R.autoClear = ac;
  }
  const colOf = (e) => e.pad ? PCOL[e.pi][0] : e == me ? "#ffd23c" : e.o.cloth;
  function plan() {
    const o = [];
    if (phase == "race" && !(mode == "far" && !FL.on && me.idle) || phase == "count" && !INTRO.on() || phase == "pause") {
      if (PADS.on) {
        for (const [e2, d] of PADS.mugs()) {
          const b = d.getBoundingClientRect();
          if (b.width) o.push([e2, b.left + b.width / 2, b.top + b.height / 2, b.width / 2, 1]);
        }
        return o;
      }
      const e = cutE && cutT > 0 && E.includes(cutE) ? cutE : me, big = e != me || popT > 0 ? 1.18 : 1;
      let r, x, y;
      if (isTouch) {
        if (H < 480) {
          r = 44;
          x = 226;
          y = 58;
        } else {
          r = W < 500 ? 48 : 60;
          x = 16 + r;
          y = (H < 620 ? 112 : 124) + r;
        }
      } else if (W < 960) {
        r = clamp(H * 0.1, 44, 70);
        x = 16 + r;
        y = 112 + r;
      } else {
        r = clamp(H * 0.115, 60, 120);
        x = 20 + r;
        y = H - 20 - r;
      }
      o.push([e, x + (big - 1) * r, isTouch || W < 960 ? y + (big - 1) * r : y - (big - 1) * r, r * big, 0]);
    } else if (phase == "replay" && RP.on) {
      const m = min(W, H), r = m * (W < H ? 0.17 : 0.14), e = RP.star();
      o.push([e, r + m * 0.045, (W < H ? 0.17 : 0.115) * H + r, r, 0]);
    }
    return o;
  }
  function draw3(dt) {
    cutT -= dt;
    popT -= dt;
    const P = plan();
    n_++;
    for (let i = 0; i < max(P.length, L.length); i++) {
      const s = slot(i), p = P[i];
      if (!p) {
        if (s.on) {
          s.on = 0;
          s.d.hidden = true;
          s.s = s.sv = 0;
        }
        continue;
      }
      const [e, x, y, r, fix] = p, nw = !s.on || s.e != e;
      if (nw) {
        s.e = e;
        s.x = x;
        s.y = y;
        if (fix) s.s = r;
        else {
          s.s = r * 0.55;
          s.sv = r * 5;
        }
        s.on = 1;
        s.R = null;
        s.d.hidden = !!fix;
        const nm = e.name || "";
        if (s.nm != nm) s.d.textContent = s.nm = nm;
      }
      if (!fix) {
        const h_ = min(dt, 0.034);
        s.sv += ((r - s.s) * 420 - s.sv * 22) * h_;
        s.s += s.sv * h_;
      } else s.s = r;
      s.x += (x - s.x) * (1 - exp(-12 * dt));
      s.y += (y - s.y) * (1 - exp(-12 * dt));
      if (fix) {
        s.x = x;
        s.y = y;
      }
      if (nw || (n_ + i) % 2 == 0) shoot(s, dt * 2);
      const k = R.domElement.width / W, u = mat.uniforms;
      u.t.value = s.rt.texture;
      const cl = colOf(e);
      u.a.value.set(cl).lerp(_col.set("#ffffff"), 0.18);
      u.b.value.set(cl).lerp(_col.set("#3a0b22"), 0.28);
      u.rc.value.set(e == me && !e.pad ? "#ffd23c" : "#fff1d6");
      u.ti.value = tNow * (e.boost > 0 ? 5 : 1.2);
      u.ex.value = DOF.ex * (tw.night ? 1.35 : 1);
      const V0 = VIEW, ac = R.autoClear;
      VIEW = [round((s.x - s.s) * k), round((H - s.y - s.s) * k), round(s.s * 2 * k), round(s.s * 2 * k)];
      R.autoClear = false;
      draw_(mat);
      R.autoClear = ac;
      VIEW = V0;
      R.setScissorTest(false);
      if (!fix) s.d.style.transform = `translate(${s.x.toFixed(1)}px,${(s.y + s.s - 7).toFixed(1)}px) translate(-50%,-50%)`;
    }
  }
  const draw_ = (m) => draw2(m);
  return { warm() {
    if (!mat) init();
    const s = slot(0);
    s.e = me;
    shoot(s, 0.016);
    mat.uniforms.t.value = s.rt.texture;
    const ac = R.autoClear;
    R.autoClear = false;
    VIEW = [0, 0, 2, 2];
    draw2(mat);
    VIEW = null;
    R.autoClear = ac;
    R.setScissorTest(false);
    s.e = null;
  }, draw: draw3, aim, shoot, cut(e, t = 1.5) {
    if (e && e != me && !PADS.on && phase == "race") {
      if (cutE != e || cutT <= 0) {
        cutE = e;
      }
      cutT = max(cutT, t);
    }
  }, pop(t = 0.9) {
    popT = max(popT, t);
  }, off() {
    for (const s of L) {
      s.on = 0;
      s.d.hidden = true;
    }
    cutT = popT = 0;
  }, cam: c, L };
})();
const draw2 = (m) => draw(m, null);
const INTRO = (() => {
  const N3 = 2.5;
  let list = [], T_ = 0, cur = null;
  const h = V(), f = V();
  const has = (e) => !!e.m.R.photo;
  function make() {
    let l;
    if (PADS.on) l = PADS.hum();
    else {
      const o = E.filter((e) => e != me && !e.idle), ph = o.filter((e) => has(e) || e.net), r = o.filter((e) => !ph.includes(e)).sort(() => random() - 0.5);
      l = [...ph.slice(0, 4), ...r].slice(0, max(2, min(4, ph.length)));
      l.push(me);
    }
    list = calm ? [me] : l;
    T_ = list.length * (list.length > 3 ? 0.72 : 0.85);
    cur = null;
    return T_;
  }
  const on = () => phase == "count" && countT > N3 + 0.02 && list.length > 0;
  function shot(dtR) {
    const u = clamp(1 - (countT - N3) / T_, 0, 0.999) * list.length, i = floor(u), k = u - i, e = list[i];
    if (cur != e) {
      cur = e;
      sc_ = random() < 0.5 ? 1 : -1;
      const t = $("toast");
      toastRaw(e.name);
      emote(e, ["fist", "wave", "laugh", "tache", "fist"][floor(random() * 5)], 1.4);
      tone(300 + i * 90, 200 + i * 60, 0.12, 0.25, "triangle");
      hiss(0.1, 0.2, 900);
      if (!PADS.on || 1) dha(0.05, 0.6);
    }
    const R2 = e.m.R;
    R2.B.hd.getWorldPosition(h);
    const S = 0.36 * R2.B.hd.getWorldScale(f).y, a = e.th + sc_ * (0.42 - 0.25 * k), D = S * lerp(5.4, 4.2, smooth(0, 1, k)) * (W < H ? 1.35 : 1);
    if (!cy || cy.e != e) cy = { e, y: h.y + S * 0.3, x: h.x, z: h.z };
    cy.x = lerp(cy.x, h.x, 0.2);
    cy.y = lerp(cy.y, h.y + S * 0.3, 0.2);
    cy.z = lerp(cy.z, h.z, 0.2);
    cam.position.set(cy.x + sin(a) * D, cy.y + S * 0.35, cy.z + cos(a) * D);
    cam.lookAt(cy.x, cy.y - S * 0.12, cy.z);
    fov = 34;
    DOF.fo = D - 0.3;
    DOF.am = 5;
  }
  let sc_ = 1, cy = null;
  return { make, on, shot, N3, get e() {
    return cur;
  } };
})();
function toastRaw(s) {
  const t = PADS.on ? $("pmsg") : $("toast");
  t.textContent = s;
  t.style.setProperty("--d", ".8s");
  t.classList.remove("on");
  void t.offsetWidth;
  t.classList.add("on");
}
function lookBack(e, dt) {
  var _a, _b;
  let w = 0;
  const dx = cam.position.x - e.x, dz = cam.position.z - e.z, d = hypot(dx, dz), a = wrap(atan2(dx, dz) - e.th);
  if (phase == "race" && !e.out && e.tan <= 0) {
    if (e == me) {
      if ((e.lbN = ((_a = e.lbN) != null ? _a : 5) - dt) < 0) {
        e.lbN = 6 + random() * 5;
        e.lb = 0.95;
      }
    } else if (d < 44 && abs(a) > 1.5) {
      if ((e.lbN = ((_b = e.lbN) != null ? _b : random()) - dt) < 0) {
        e.lbN = 1.9 + random() * 2.2;
        e.lb = 1.25;
      }
    }
  }
  e.lb = max(0, (e.lb || 0) - dt);
  w = smooth(0, 0.22, e.lb);
  e.lbk = damp(e.lbk || 0, w, 16, dt);
  const p = e.lbp || (e.lbp = { k: 0, a: 0 });
  p.k = e.lbk;
  p.a = abs(a) > 2.6 ? Math.sign(p.a || a) * abs(a) : a;
  return p;
}
const glance = (e, t = 1.1) => {
  if (e && !e.net || e == me) e.lb = max(e.lb || 0, t);
};
