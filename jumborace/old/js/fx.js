const FX = (() => {
  const N_ = isPhone ? 700 : 1500, P = Array.from({ length: N_ }, () => ({ t: 9, d: 0 })), pos = new Float32Array(N_ * 3), col = new Float32Array(N_ * 4), ex = new Float32Array(N_ * 3);
  let c = 0;
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage));
  g.setAttribute("aC", new T.BufferAttribute(col, 4).setUsage(T.DynamicDrawUsage));
  g.setAttribute("aE", new T.BufferAttribute(ex, 3).setUsage(T.DynamicDrawUsage));
  const m = new T.ShaderMaterial({
    uniforms: { h: { value: 600 } },
    transparent: true,
    depthWrite: false,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    toneMapped: false,
    vertexShader: `attribute vec4 aC;attribute vec3 aE;varying vec4 vC;varying vec3 vE;uniform float h;void main(){vC=aC;vE=aE;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(aE.x*h*projectionMatrix[1][1]/max(-p.z,.1),h*.7);vC.a*=smoothstep(.8,4.,-p.z);if(aC.a<=0.)gl_Position=vec4(9.);}`,
    fragmentShader: `varying vec4 vC;varying vec3 vE;float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
  void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u),a;vec3 c=vC.rgb;if(vE.y<.5){float k=n(u*2.2+vE.z*31.)*.6+n(u*5.+vE.z*17.)*.4;a=smoothstep(1.,.15,r+(k-.5)*.75)*vC.a;c*=.72+.5*k-.22*u.y;}else if(vE.y<1.5){a=pow(max(1.-r,0.),1.6)*vC.a;gl_FragColor=vec4(c*a,a*.12);return;}else if(vE.y<2.5){a=smoothstep(1.,.6,r)*vC.a;c+=smoothstep(.5,.0,length(u-vec2(-.3,-.35)))*.7;}else{float s=sin(vE.z*6.28),q=cos(vE.z*6.28);u=mat2(q,-s,s,q)*u;a=step(abs(u.x)*1.7+u.y*u.y,.9)*vC.a;c*=.8+.4*u.x;}
  gl_FragColor=vec4(c*a,a);}`
  });
  const o = new T.Points(g, m);
  o.frustumCulled = false;
  o.renderOrder = 5;
  const C_ = new T.Color();
  const emit = (k, x, y, z, vx, vy, vz, s, gr, d, c0, a = 1, g_ = 0, dr = 1.5) => {
    const p = P[c];
    C_.set(c0);
    Object.assign(p, { k, x, y, z, vx, vy, vz, s, gr, d, r: C_.r, g: C_.g, b: C_.b, a, G: g_, dr, t: 0, z0: random() });
    c = (c + 1) % N_;
  };
  const tick = (dt) => {
    for (let i = 0; i < N_; i++) {
      const p = P[i];
      if (p.t >= p.d) {
        col[i * 4 + 3] = 0;
        continue;
      }
      p.t += dt;
      p.vy -= p.G * dt;
      const f = exp(-p.dr * dt);
      p.vx *= f;
      p.vz *= f;
      if (!p.G) p.vy *= f;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const u = min(1, p.t / p.d);
      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
      col[i * 4] = p.r;
      col[i * 4 + 1] = p.g;
      col[i * 4 + 2] = p.b;
      col[i * 4 + 3] = p.a * min(1, u * 8) * (1 - u * u);
      ex[i * 3] = p.s * (1 + p.gr * u);
      ex[i * 3 + 1] = p.k;
      ex[i * 3 + 2] = p.z0 + (p.k == 3 ? p.t * 1.5 : p.t * 0.05);
    }
    for (const k in g.attributes) g.attributes[k].needsUpdate = true;
  };
  return { o, m, emit, tick };
})();
const rd = (a = 1) => (random() - 0.5) * 2 * a;
const DUST = "#e2b98a", SMOKE = 0, GLOW = 1, DROP = 2, PETAL = 3;
const bits = (() => {
  const n = 170, g = new T.DodecahedronGeometry(1, 0), m = new T.MeshStandardMaterial({ roughness: 0.85 }), I = new T.InstancedMesh(g, m, n), B = Array.from({ length: n }, () => ({ t: 9 }));
  I.frustumCulled = false;
  I.castShadow = true;
  let c = 0;
  for (let i = 0; i < n; i++) {
    I.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0));
    I.setColorAt(i, new T.Color("#fff"));
  }
  return {
    I,
    add(x, y, z, vx, vy, vz, s, col, fl) {
      const b = B[c];
      Object.assign(b, { x, y, z, vx, vy, vz, s: typeof s == "number" ? [s, s, s] : s, a: random() * 6, b: random() * 6, w: rd(9), t: 0, fl });
      I.setColorAt(c, _col.set(col));
      I.instanceColor.needsUpdate = true;
      c = (c + 1) % n;
    },
    tick(dt) {
      for (let i = 0; i < n; i++) {
        const b = B[i];
        if (b.t > 3) continue;
        b.t += dt;
        b.vy -= 22 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        if (b.y < b.fl + 0.1) {
          b.y = b.fl + 0.1;
          b.vy *= -0.38;
          b.vx *= 0.6;
          b.vz *= 0.6;
          b.w *= 0.5;
        }
        b.a += b.w * dt;
        b.b += b.w * 0.7 * dt;
        const k = b.t > 2.4 ? max(0, (3 - b.t) / 0.6) : 1;
        I.setMatrixAt(i, _m4.compose(V(b.x, b.y, b.z), _qq.setFromEuler(_e.set(b.a, b.b, 0)), V(b.s[0] * k, b.s[1] * k, b.s[2] * k)));
      }
      I.instanceMatrix.needsUpdate = true;
    }
  };
})();
const POT = (() => {
  const g = lathe([[0, 0], [0.3, 0.02], [0.52, 0.2], [0.62, 0.48], [0.55, 0.76], [0.34, 0.93], [0.27, 1.02], [0.36, 1.14], [0.33, 1.17], [0.22, 1.05], [0, 1]], 14);
  g.p = [[0, 0], [0.3, 0.02], [0.52, 0.2], [0.62, 0.48], [0.55, 0.76], [0.34, 0.93], [0.27, 1.02], [0.36, 1.14], [0.33, 1.17], [0.22, 1.05], [0, 1]];
  return g;
})();
function potG(bands, n) {
  const g = n ? lathe(POT.p, n) : POT.clone(), p = g.attributes.position, c = [];
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), b = bands.find((b2) => y >= b2[0] && y < b2[1]);
    _col.set(b ? b[2] : "#b5532c");
    c.push(_col.r, _col.g, _col.b);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  return g;
}
const PROPS = {};
function prop(name) {
  var _a;
  if (!PROPS[name]) {
    for (const k2 in BT) delete BT[k2];
    const k = new K([0, 0, 0]), r = rng(name.length * 7 + 3), plain = potG([[0.42, 0.5, "#f3e2c4"], [0.7, 0.76, "#f3e2c4"]]), col = [];
    if (name == "pots") {
      for (const [x, y, z] of [[-0.65, 0, -0.3], [0.65, 0, -0.3], [0, 0, 0.55], [-0.33, 1, 0.05], [0.36, 1, 0.05], [0, 1.95, 0.05]]) k.put("plas", plain, [x, y, z], "#fff", [0, r() * 6, 0], 0.98);
      col.push("#b5532c", "#c76a3c", "#f3e2c4");
    }
    if (name == "cart") {
      k.put("wood", BOX, [0, 1, 0], "#8a5630", [0, 0, 0], [2.6, 0.16, 1.5]);
      for (const s of [-1, 1]) {
        k.put("wood", BOX, [0, 1.2, s * 0.72], "#0f8f8a", [0, 0, 0], [2.6, 0.3, 0.08]);
        k.put("wood", new T.TorusGeometry(0.5, 0.07, 6, 20), [-0.6, 0.52, s * 0.82], "#5a3018");
        for (let i = 0; i < 6; i++) k.put("wood", BOX, [-0.6, 0.52, s * 0.82], "#8a5630", [0, 0, i * PI / 6], [0.05, 0.96, 0.05]);
        k.put("wood", BOX, [1.1, 0.5, s * 0.6], "#5a3018", [0, 0, 0], [0.1, 1, 0.1]);
        for (const e of [-1, 1]) k.put("wood", CY(0.04, 0.04, 1.9, 6), [e * 1.2, 1.95, s * 0.68], "#8a5630");
      }
      for (let i = 0; i < 26; i++) k.put("plas", (_a = ICO.f) != null ? _a : ICO.f = new T.IcosahedronGeometry(1, 1), [r.r(-1.1, 1.1), 1.22 + r() * 0.35, r.r(-0.55, 0.55)], i % 3 ? "#ff8d1a" : "#d8c020", [0, 0, 0], 0.17);
      for (let i = 0; i < 8; i++) k.put("cloth", BOX, [-1.31 + i * 0.375, 2.95, 0], i % 2 ? "#fbeed2" : "#e0205c", [0, 0, 0], [0.375, 0.05, 2]);
      col.push("#ff8d1a", "#ff8d1a", "#d8c020", "#8a5630", "#0f8f8a");
    }
    if (name == "hay") {
      for (const [x, y, z] of [[-0.7, 0.5, 0], [0.7, 0.5, 0], [0, 1.42, 0]]) k.put("plas", BOX, [x, y, z], "#dcb055", [0, r.r(-0.2, 0.2), 0], [1.35, 0.92, 1]);
      col.push("#e0b858", "#c89a3c", "#ecd080");
    }
    if (name == "gulal") {
      k.put("wood", BOX, [0, 0.75, 0], "#8a5630", [0, 0, 0], [2.6, 0.12, 1.6]);
      for (const s of [-1, 1]) for (const e of [-1, 1]) k.put("wood", CY(0.05, 0.05, 0.75, 6), [s * 1.1, 0.37, e * 0.6], "#5a3018");
      ["#ff1f7a", "#ffc414", "#15a84a", "#2a5ae0", "#ff6a14", "#a020c0"].forEach((c, i) => {
        const x = (i % 3 - 1) * 0.8, z = (i > 2 ? 1 : -1) * 0.38;
        k.put("gold", CY(0.36, 0.28, 0.1, 14), [x, 0.86, z]);
        k.put("cloth", new T.ConeGeometry(0.33, 0.52, 14), [x, 1.15, z], c);
      });
      col.push("#ff1f7a", "#ffc414", "#15a84a", "#2a5ae0");
    }
    if (name == "item") {
      k.put("plas", potG([[0, 0.2, "#0b4d8a"], [0.2, 0.3, "#ffcf3a"], [0.3, 0.42, "#e0205c"], [0.42, 0.56, "#fff3dc"], [0.56, 0.7, "#e0205c"], [0.7, 0.8, "#ffcf3a"], [0.8, 1.2, "#0b4d8a"]]), [0, 0, 0], "#fff", [0, 0, 0], 1.35);
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * 2 * PI;
        k.put("cloth", SPL, [cos(a) * 0.52, 1.3, sin(a) * 0.52], i % 3 ? "#ff8409" : "#ffc820", [0, 0, 0], 0.13);
      }
      k.put("gold", SPL, [0, 1.62, 0], "#fff", [0, 0, 0], [0.2, 0.26, 0.2]);
      col.push("#e0205c", "#0b4d8a", "#ffcf3a", "#fff3dc");
    }
    if (name == "banana") {
      for (const a of [-0.7, -0.25, 0.25, 0.7]) for (let j = 0; j < 6; j++) {
        const t = j / 5, x = sin(a) * (0.15 + t * 0.5), w = 0.13 * sin(PI * (0.18 + 0.68 * t)) + 0.04;
        k.put("plas", SPL, [x, 1 - t * 0.95 + 0.25 * t * t, 0.16 + 0.55 * sin(t * 2.2)], t < 0.05 || t > 0.95 ? "#6a4a20" : "#ffd428", [0.5 * t, 0, 0], [w, 0.17, w]);
      }
      k.put("plas", SPL, [0, 1.08, 0.12], "#7a8a2a", [0, 0, 0], [0.2, 0.14, 0.16]);
      col.push("#ffd428");
    }
    const ms = Object.values(BT).map((b) => {
      const g2 = new T.BufferGeometry();
      g2.setAttribute("position", new T.Float32BufferAttribute(b.P, 3));
      g2.setAttribute("normal", new T.Float32BufferAttribute(b.N, 3));
      g2.setAttribute("uv", new T.Float32BufferAttribute(b.U, 2));
      g2.setAttribute("color", new T.Float32BufferAttribute(b.C, 3));
      g2.setIndex(b.I);
      return [g2, world.MT[b.k]];
    });
    for (const k2 in BT) delete BT[k2];
    PROPS[name] = { ms, col };
  }
  const g = new T.Group();
  for (const [a, m] of PROPS[name].ms) {
    const e = new T.Mesh(a, m);
    e.castShadow = e.receiveShadow = true;
    g.add(e);
  }
  g.userData.col = PROPS[name].col;
  return g;
}
