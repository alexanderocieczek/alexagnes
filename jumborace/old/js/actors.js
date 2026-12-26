const M = window.MODELS, GEO = {};
const un64 = (s) => {
  const b = atob(s), a = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  return a;
};
function geo(name, l = 0) {
  const k = name + l;
  if (GEO[k]) return GEO[k];
  const o = M[name].lod[min(l, M[name].lod.length - 1)], n = o.n, g = new T.BufferGeometry(), p = new Uint16Array(un64(o.p).buffer), P = new Float32Array(n * 3), c = un64(o.c), C = new Float32Array(n * 4), q = new T.Color();
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) P[i * 3 + j] = o.lo[j] + p[i * 3 + j] / 65535 * o.s[j];
    q.setRGB(c[i * 4] / 255, c[i * 4 + 1] / 255, c[i * 4 + 2] / 255, T.SRGBColorSpace);
    C.set([q.r, q.g, q.b, c[i * 4 + 3] / 255], i * 4);
  }
  g.setAttribute("position", new T.BufferAttribute(P, 3));
  g.setAttribute("normal", new T.BufferAttribute(Float32Array.from(new Int8Array(un64(o.nm).buffer), (x) => x / 127), 3));
  g.setAttribute("color", new T.BufferAttribute(C, 4));
  g.setAttribute("aM", new T.BufferAttribute(Float32Array.from(un64(o.m), (x) => x / 50), 1));
  g.setIndex(new T.BufferAttribute(new Uint16Array(un64(o.i).buffer), 1));
  if (o.bi) {
    g.setAttribute("skinIndex", new T.BufferAttribute(un64(o.bi), 4));
    g.setAttribute("skinWeight", new T.BufferAttribute(un64(o.bw), 4, true));
  }
  return GEO[k] = g;
}
function rig(name) {
  const B = {}, L = [];
  for (const [n, p, q] of M[name].bones) {
    const b = new T.Bone();
    b.name = n;
    b.userData.r = q;
    const o = p ? B[p].userData.r : [0, 0, 0];
    b.position.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]);
    B[n] = b;
    L.push(b);
    if (p) B[p].add(b);
  }
  const root = L[0];
  root.updateMatrixWorld(true);
  return { B, root, sk: new T.Skeleton(L) };
}
function skinned(name, lods, mat, r = rig(name)) {
  const g = new T.Group();
  g.add(r.root);
  const ms = lods.map((l) => {
    const m = new T.SkinnedMesh(geo(name, l), mat);
    m.frustumCulled = false;
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    m.bind(r.sk, new T.Matrix4());
    return m;
  });
  return { g, B: r.B, ms, sk: r.sk };
}
function hideMat(o) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0 }), U = m.userData = { hot: { value: 0 }, wet: { value: 0 }, hol: { value: new T.Color("#ff2f80") }, ho: { value: 0 }, tone: { value: new T.Color(o.skin).multiplyScalar(o.bright || 1) } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tS: { value: TX_.skin_c }, tP: { value: TX_.paint }, uHot: U.hot, uWet: U.wet, uHol: U.hol, uHo: U.ho, uTone: U.tone });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vR,vRN;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvR=position;vRN=normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vR,vRN;uniform sampler2D tS,tP;uniform float uHot,uWet,uHo;uniform vec3 uHol,uTone;float hB;
vec3 bmp(vec3 p,vec3 n,vec2 dh,float fd){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float det=dot(a,r1)*fd;return normalize(abs(det)*n-sign(det)*(dh.x*r1+dh.y*r2));}`).replace("#include <color_fragment>", `vec3 rn=normalize(vRN),bw=pow(abs(rn),vec3(4.));bw/=bw.x+bw.y+bw.z;
   float s1=dot(vec3(texture2D(tS,vR.zy*.85).r,texture2D(tS,vR.xz*.85).r,texture2D(tS,vR.xy*.85).r),bw),s2=dot(vec3(texture2D(tS,vR.zy*2.3+.3).r,texture2D(tS,vR.xz*2.3).r,texture2D(tS,vR.xy*2.3+.6).r),bw);
   hB=s1*.65+s2*.35;float big=dot(vec3(texture2D(tS,vR.zy*.17).r,texture2D(tS,vR.xz*.17).r,texture2D(tS,vR.xy*.17).r),bw);
   float ivory=smoothstep(.52,.68,vColor.r);vec3 cc=vColor.rgb*mix(uTone,vec3(1.),ivory)*mix(.5+.8*hB,1.,ivory)*(.78+.42*big);
   cc=mix(cc,vec3(.62,.36,.30)*(.6+.6*hB),smoothstep(.5,.95,vRN.z)*smoothstep(1.55,1.9,abs(vR.x)+.95)*.0+.35*smoothstep(.95,.25,vR.y)*step(2.4,vR.z)*(1.-ivory));
   cc=mix(cc,vec3(.62,.40,.22),(smoothstep(1.05,.0,vR.y)*.62+max(rn.y,0.)*.16)*(.5+.5*big)*step(vR.z,2.4)*(1.-uWet));
   vec2 pv=vec2(abs(vR.x)/1.3,vR.y/3.95);vec4 pt=texture2D(tP,pv);float pm=pt.a*smoothstep(1.3,1.5,vR.z)*smoothstep(.12,.42,rn.z)*(1.-ivory);cc=mix(cc,pt.rgb*(.75+.3*hB),pm*.9);
   float hn=smoothstep(.94-.5*uHo,1.02-.5*uHo,big*.55+.45*texture2D(tS,vR.zy*.5+vR.xy*.31).r);cc=mix(cc,uHol*(.7+.4*hB),hn*min(1.,uHo*3.)*.88);
   cc=mix(cc,cc*vec3(2.3,.42,.32)+vec3(.05,.0,.0),uHot*(1.-pm*.5)*(1.-ivory));cc*=1.-.45*uWet*smoothstep(2.3,1.2,vR.y);
   diffuseColor.rgb=cc*mix(.22,1.,vColor.a);`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(roughness,.3,uWet*smoothstep(2.4,1.4,vR.y))-.12*hB+.1;").replace("#include <normal_fragment_maps>", "{float k=.030*smoothstep(46.,8.,vViewPosition.z);normal=bmp(-vViewPosition,normal,vec2(dFdx(hB),dFdy(hB))*k,faceDirection);}");
  };
  m.customProgramCacheKey = () => "hide";
  return m;
}
function brocade(c0, c1, W, H) {
  const im = TX_.cloth.image, mk = document.createElement("canvas");
  mk.width = W;
  mk.height = H;
  const x = mk.getContext("2d", { willReadFrequently: true });
  x.drawImage(im, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H), A = new T.Color(c0), B = new T.Color(c1), k = (c) => [c.r, c.g, c.b].map((v) => pow(v, 1 / 2.2) * 255), a = k(A), b = k(B), g = [236, 178, 72], p2 = new Uint8ClampedArray(d.data.length);
  for (let i = 0, n = W * H; i < n; i++) {
    const j = i * 4, R_ = d.data[j] / 255, S_ = d.data[j + 1] / 255 * (1 - R_), y = floor(i / W), t = i % W, q = 0.86 + 0.14 * ((t + y) % 3 == 0) + 0.06 * sin(t * 0.9) * sin(y * 0.9);
    for (let e = 0; e < 3; e++) d.data[j + e] = (a[e] * (1 - R_ - S_) + b[e] * S_) * q + g[e] * R_;
    p2[j] = R_ * 255;
    p2[j + 1] = (R_ * 0.36 + (1 - R_) * 0.82) * 255;
    p2[j + 2] = R_ * 205;
    p2[j + 3] = 255;
  }
  const mkT = (dt, s) => canvasTex(W, H, (c) => c.putImageData(new ImageData(dt, W, H), 0, 0), s);
  return { map: mkT(d.data, true), pbr: mkT(p2, false) };
}
let clothG;
function clothGeo() {
  if (clothG) return clothG;
  const { nu, nv, p } = M.cloth, g = new T.BufferGeometry(), U = [], I = [], na = (nu - 1) / 2;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    U.push(j / (nv - 1), 1 - abs(i - na) / na);
    if (i < nu - 1 && j < nv - 1) {
      const a2 = i * nv + j;
      I.push(a2, a2 + 1, a2 + nv, a2 + 1, a2 + nv + 1, a2 + nv);
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  const a = g.attributes.position, n = g.attributes.normal;
  let s = 0;
  for (let i = 0; i < a.count; i++) s += n.getX(i) * a.getX(i);
  if (s < 0) {
    for (let i = 0; i < n.array.length; i++) n.array[i] *= -1;
    for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
    g.setIndex(I);
  }
  for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) + n.getX(i) * 0.035, a.getY(i) + n.getY(i) * 0.035, a.getZ(i) + n.getZ(i) * 0.035);
  return clothG = g;
}
const goldM = () => {
  var _a;
  return (_a = goldM.m) != null ? _a : goldM.m = new T.MeshStandardMaterial({ color: "#e8ad42", metalness: 0.9, roughness: 0.32 });
};
let stickG, garG;
function stickMesh() {
  var _a;
  stickG != null ? stickG : stickG = (() => {
    const g = [], t = new T.Color();
    const add = (geo2, c, y) => {
      geo2 = geo2.toNonIndexed();
      geo2.translate(0, y, 0);
      t.set(c);
      g.push([geo2, [t.r, t.g, t.b]]);
    };
    for (let i = 0; i < 9; i++) add(new T.CylinderGeometry(0.026 - 1e-3 * i, 0.027 - 1e-3 * i, 0.14, 10), i % 2 ? "#ffc53a" : "#c0143f", -0.05 - i * 0.14);
    add(new T.SphereGeometry(0.05, 12, 10), "#ffc53a", -1.24);
    add(new T.ConeGeometry(0.045, 0.2, 8), "#ff3d8a", -1.36);
    const P = [], N = [], C = [];
    for (const [q, c] of g) {
      P.push(...q.attributes.position.array);
      N.push(...q.attributes.normal.array);
      for (let i = 0; i < q.attributes.position.count; i++) C.push(...c);
    }
    const o = new T.BufferGeometry();
    o.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    o.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
    o.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    return o;
  })();
  const m = new T.Mesh(stickG, (_a = stickMesh.m) != null ? _a : stickMesh.m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 }));
  m.castShadow = true;
  return m;
}
function elephant(o, hero) {
  var _a, _b, _c, _d, _e, _f;
  const E = skinned("elephant", hero ? [0] : [1, 2], hideMat(o)), { B } = E, b0 = B.body.userData.r;
  E.mat = E.ms[0].material;
  const on = (m, bone, x = 0, y = 0, z = 0) => {
    const r = B[bone].userData.r;
    m.position.set(x - r[0], y - r[1], z - r[2]);
    B[bone].add(m);
    m.castShadow = true;
    return m;
  };
  const tx = brocade(o.cloth, o.trim, hero ? 1024 : 512, hero ? 768 : 384), cm = new T.MeshStandardMaterial({ map: tx.map, roughnessMap: tx.pbr, metalnessMap: tx.pbr, metalness: 1, roughness: 1, bumpMap: tx.pbr, bumpScale: 1.6, side: T.DoubleSide, alphaTest: 0.4 });
  E.wind = { value: 0 };
  cm.onBeforeCompile = (s) => {
    s.uniforms.uW = E.wind;
    s.uniforms.uTm = G.time;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uW,uTm;").replace("#include <begin_vertex>", "#include <begin_vertex>\nfloat hem=pow(clamp(1.-uv.y,0.,1.),2.5);transformed+=normal*hem*(.05*sin(uTm*9.+position.z*4.+position.x*2.)*uW+.03*uW);transformed.z-=hem*.12*uW;");
  };
  const cl = on(new T.Mesh(clothGeo(), cm), "body");
  cl.receiveShadow = true;
  for (const s of [-1, 1]) {
    const e = on(new T.Mesh((_a = elephant.eye) != null ? _a : elephant.eye = new T.SphereGeometry(0.07, 16, 12), (_b = elephant.em) != null ? _b : elephant.em = new T.MeshPhysicalMaterial({ color: "#2a1206", roughness: 0.08, clearcoat: 1 })), "head", s * 0.512, 2.925, 2.31);
  }
  garG != null ? garG : garG = {};
  (_d = garG[_c = +!!hero]) != null ? _d : garG[_c] = (() => {
    const g = new T.IcosahedronGeometry(0.075, hero ? 1 : 0), P = [], N = [], C = [], a = new T.Color("#ff8a0c"), b = new T.Color("#ffc21a");
    M.garland.forEach((p, i) => {
      for (const k of [0, 1]) {
        const q = g.clone().translate(p[0] * (1 + 0.05 * k), p[1] - 0.11 * k, p[2] + 0.05 * k);
        const c = (i >> 1) % 4 == 3 ? b : a;
        P.push(...q.attributes.position.array);
        N.push(...g.attributes.normal.array);
        for (let j = 0; j < q.attributes.position.count; j++) C.push(c.r, c.g, c.b);
      }
    });
    const o2 = new T.BufferGeometry();
    o2.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    o2.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
    o2.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    return o2;
  })();
  on(new T.Mesh(garG[+!!hero], (_e = elephant.gm) != null ? _e : elephant.gm = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })), "neck");
  const cu = on(new T.Mesh(new T.CapsuleGeometry(0.4, 0.42, 6, 20).rotateX(PI / 2).scale(1.15, 0.36, 1), new T.MeshStandardMaterial({ color: o.trim, roughness: 0.6 })), "body", 0, 3.36, 0.32);
  for (const z of [-0.24, 0.24]) {
    const t2 = new T.Mesh(new T.TorusGeometry(0.42, 0.035, 8, 28).scale(1.12, 0.38, 1), goldM());
    t2.position.z = z;
    cu.add(t2);
  }
  for (const f of ["fL", "fR"]) for (let i = 0; i < 2; i++) on(new T.Mesh((_f = elephant.an) != null ? _f : elephant.an = new T.TorusGeometry(0.225, 0.024, 8, 26).rotateX(PI / 2), goldM()), f + "1", (f == "fL" ? 1 : -1) * 0.47, 0.5 + i * 0.075, 0.93);
  const Rr = mkRider(o.turban || o.cloth, hero);
  E.R = Rr;
  E.seat = V(0, 3.5 - b0[1], 0.5 - b0[2]);
  Rr.g.position.copy(E.seat);
  B.body.add(Rr.g);
  const h = Rr.B.rh.userData.r, u = V(-0.6, -0.72, 0.33).normalize(), sd = u.clone().cross(V(0, 0, 1)).normalize();
  E.stick = stickMesh();
  E.stick.quaternion.setFromUnitVectors(V(0, -1, 0), sd.clone().addScaledVector(u, 0.25).normalize());
  E.stick.position.set(-0.505 - h[0], 0.165 - h[1], 0.102 - h[2]).addScaledVector(u, 0.062).addScaledVector(sd, -0.12);
  Rr.B.rh.add(E.stick);
  E.stick2 = stickMesh();
  E.stick2.scale.setScalar(1.3);
  const t = B.t8.userData.r;
  E.stick2.position.set(0, 0.3 - t[1], 3.08 - t[2]);
  E.stick2.rotation.x = -1.9;
  E.stick2.visible = false;
  B.t8.add(E.stick2);
  E.lod = 0;
  return E;
}
function setLod(E, far) {
  if (E.ms.length > 1) {
    E.ms[0].visible = !far;
    E.ms[1].visible = far;
  }
  if (E.R.ms.length > 1) {
    E.R.ms[0].visible = !far;
    E.R.ms[1].visible = far;
  }
  E.lod = far ? 1 : 0;
  E.R.face.visible = !far && !E.R.photo;
}
const LEGS = [["fL", 0, 0], ["fR", 0.5, 0.14], ["bL", 0.27, 0.56], ["bR", 0.77, 0.7]];
const spr = (a, i, t, k, c, f, dt) => {
  a[i + 1] = (a[i + 1] + (k * (t - a[i]) + f) * dt) / (1 + c * dt);
  a[i] += a[i + 1] * dt;
  return a[i];
};
const TK = { up: [-1.05, -0.5, -0.3, -0.2, -0.12, -0.1, 0.12, 0.2, 0.25], gr: [-1.5, -0.62, -0.42, -0.38, -0.36, -0.3, -0.2, -0.1, 0], sp: [-1, -0.35, -0.12, -0.05, 0, 0, 0, -0.05, -0.1], re: [-0.62, -0.3, -0.18, -0.12, -0.04, 0.04, 0.1, 0.12, 0.1], ca: [-1.12, -0.62, -0.38, -0.1, 0.22, 0.52, 0.62, 0.55, 0.4], th: [-1.2, -0.16, -0.06, 0, 0, 0, 0, 0, 0] };
const _ea = V();
function pose(E, p, dt) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const { B } = E, s = clamp(p.v / 25, 0, 1.6), run = min(1, s * 1.5), g = p.gait, t = p.t, id = 1 - min(1, s * 3), b0 = B.body.userData.r, st = p.st;
  dt = min(dt, 0.05);
  E.wind.value = damp(E.wind.value, 0.25 + s * 0.9, 4, dt);
  E.gal = damp(E.gal || 0, p.boost && !p.air ? 1 : 0, 5, dt);
  const gl = E.gal * run;
  const gp = E.g.position;
  (_a = E.lp) != null ? _a : E.lp = gp.clone();
  (_b = E.lv) != null ? _b : E.lv = V();
  (_c = E.la) != null ? _c : E.la = V();
  if (dt > 1e-4) {
    if (gp.distanceToSquared(E.lp) > 16) {
      E.lp.copy(gp);
      E.lv.set(0, 0, 0);
      E.la.set(0, 0, 0);
    }
    _ea.subVectors(gp, E.lp).divideScalar(dt);
    const ax = (_ea.x - E.lv.x) / dt, ay = (_ea.y - E.lv.y) / dt, az = (_ea.z - E.lv.z) / dt, l = hypot(ax, ay, az), m = l > 140 ? 140 / l : 1;
    E.la.x = lerp(E.la.x, ax * m, 0.4);
    E.la.y = lerp(E.la.y, ay * m, 0.4);
    E.la.z = lerp(E.la.z, az * m, 0.4);
    E.lv.copy(_ea);
    E.lp.copy(gp);
  }
  const cy = cos(E.g.rotation.y), sy = sin(E.g.rotation.y), fx = -(E.la.x * cy - E.la.z * sy), fz = -(E.la.x * sy + E.la.z * cy), fy = -E.la.y;
  const rear = p.rear || 0, sq = p.squash || 0;
  (_d = E.sq) != null ? _d : E.sq = [0, 0];
  if (sq > (E.lsq || 0) + 0.2) E.sq[1] -= 5.4 * sq;
  E.lsq = sq;
  const jq = spr(E.sq, 0, p.air ? 0.07 : 0, 210, 11, 0, dt);
  E.g.scale.y *= 1 + clamp(jq, -0.34, 0.2);
  E.g.scale.x *= 1 - clamp(jq, -0.34, 0.2) * 0.55;
  E.g.scale.z *= 1 - clamp(jq, -0.34, 0.2) * 0.45;
  const bob = abs(sin(g)) * 0.13 * (1 - gl) + gl * (0.24 * (0.5 + 0.5 * sin(g + 0.9))), pt = sin(g * 2 + 0.6) * 0.035 * (1 - gl) + gl * 0.13 * sin(g - 0.35);
  B.body.position.set(sin(g) * 0.05 * run * (1 - gl), b0[1] + bob * run + rear * 0.85, b0[2]);
  B.body.rotation.set(p.pit + pt * run - rear * 0.62, sin(g) * 0.03 * run, st * 0.13 * min(1, s) + sin(g) * 0.045 * run * (1 - gl) + (p.dance ? 0.16 * sin(t * 13) : 0));
  if (p.tum) B.body.rotation.x -= p.tum;
  if (p.flop) B.body.rotation.x += p.flop * 0.35;
  const A = p.air ? 0.3 : (0.6 + 0.22 * gl) * run, at_ = p.airT || 0;
  for (const [n, o, o2] of LEGS) {
    const a = g + lerp(o, o2, gl) * 2 * PI, f = n[0] == "f", h = B[n + "0"], k = B[n + "1"], q = B[n + "2"];
    const sw = max(0, cos(a)), pd = p.air ? 0.35 * sin(t * (p.flop ? 0 : 15) + o * 9) : 0;
    h.rotation.x = p.flop ? f ? -1.35 : 1.25 : p.air ? (f ? -0.62 : 0.42) + pd : -sin(a) * A * (f ? 1 : 0.92) + (rear && f ? -0.7 * rear + 0.4 * sin(t * 11 + o * 9) * rear : 0) + (!f && rear ? rear * 0.62 : 0) - (f ? 0 : 0.04);
    k.rotation.x = p.flop ? 0.12 : p.air ? (f ? 1.05 : 0.8) + pd * 0.6 : sw * (f ? 1.2 : 0.95) * run * (1 + 0.25 * gl) + (rear && f ? 1 * rear : 0) + (p.dance ? max(0, sin(t * 13 + o * 6.28)) * 0.6 : 0);
    q.rotation.x = p.flop ? -0.2 : p.air ? 0.45 : sw * 0.5 * run - max(0, -cos(a)) * 0.1 * run;
    h.rotation.z = p.dance ? 0.12 * sin(t * 13) : p.flop ? n[1] == "L" ? 0.5 : -0.5 : 0;
  }
  B.neck.rotation.set(sin(g * 2 + 1) * 0.05 * run - gl * 0.1 * sin(g - 0.9) - (p.up || 0) * 0.16 - B.body.rotation.x * 0.45 * (p.tum ? 0 : 1), -st * 0.18, 0);
  B.head.rotation.set(sin(g * 2) * 0.05 * run - gl * 0.08 * sin(g - 1.3) - (p.up || 0) * 0.2 + id * sin(t * 0.9) * 0.03 + (p.shakeH || 0) * 0.1 * sin(t * 21), -st * 0.24 + id * sin(t * 0.55) * 0.14 + (p.shakeH || 0) * 0.38 * sin(t * 15), (p.dance ? 0.2 * sin(t * 13 + 1) : 0) - st * 0.06);
  (_e = E.er) != null ? _e : E.er = [0, 0, 0, 0];
  const fl = 0.28 + 0.26 * sin(g * 2) * run * (1 - gl * 0.5) + id * 0.34 * (0.5 + 0.5 * sin(t * 1.9)) + (p.boost ? 0.3 : 0) + (p.up || 0) * 0.3 + (p.shakeH ? 0.3 * sin(t * 24) : 0) - (p.air ? -0.55 - 0.35 * sin(t * 19) : 0);
  const eL = clamp(spr(E.er, 0, fl, 120, 8, fz * 2 - fx * 1.3 - fy * 0.8, dt), -0.35, 1.65), eR = clamp(spr(E.er, 2, fl, 120, 8, fz * 2 + fx * 1.3 - fy * 0.8, dt), -0.35, 1.65);
  B.earL.rotation.set(0, -eL, 0.1 * sin(g * 2 + 1) * run + clamp(E.er[1] * 0.02, -0.2, 0.2));
  B.earR.rotation.set(0, eR, -0.1 * sin(g * 2 + 1) * run - clamp(E.er[3] * 0.02, -0.2, 0.2));
  const th_ = p.throwing || 0, wt = (_f = p.thr) != null ? _f : 9, wu = smooth(0, 0.08, wt) * smooth(0.5, 0.16, wt), up = max(p.up || 0, th_ > 0 && th_ < 0.75 ? 1 : 0) * (p.carry || p.reach ? 0 : 1), gr = max(p.grab || 0, th_ > 0.75 ? 1 : 0), sp = p.spray || 0, re = p.reach || 0, ca = (p.carry || 0) * (1 - re), S_ = max(up, gr, sp, re, ca, wu);
  (_g = E.tk) != null ? _g : E.tk = new Float32Array(36);
  const stf = lerp(1, 2.6, S_);
  for (let i = 0; i < 9; i++) {
    const k = i / 8, b = B["t" + i];
    let x = (i < 3 ? -0.05 : i < 6 ? 0 : -0.13) + 0.085 * sin(g * 2 - i * 0.62) * run * (1 - gl) + gl * (0.1 * sin(g - i * 0.4) - (i < 4 ? 0.1 : -0.02)) + id * 0.055 * sin(t * 1.25 - i * 0.5);
    x = lerp(x, TK.up[i], up);
    x = lerp(x, TK.gr[i], gr);
    x = lerp(x, TK.sp[i], sp);
    x = lerp(x, TK.ca[i] + 0.02 * sin(g * 2 - i), ca);
    x = lerp(x, TK.re[i], re);
    if (wt < 0.6) {
      const u = wt < 0.08 ? 1 : 0;
      x = lerp(x, u ? TK.ca[i] - 0.12 : TK.th[i], smooth(0.6, 0.22, wt));
    }
    if (p.yum) x += (i < 3 ? -0.1 : 0.62) * p.yum;
    const z = (1 - max(gr, re) * 0.8) * (st * 0.1 + sin(g - i * 0.55) * 0.06 * run + id * 0.06 * sin(t * 0.7 - i * 0.4));
    const K_ = lerp(210, 58, k) * stf, C_ = lerp(15, 6.5, k) * sqrt(stf), lg = (1 - S_ * 0.75) * (0.25 + 0.9 * k);
    b.rotation.set(clamp(spr(E.tk, i * 4, x, K_, C_, (-fz * 1 - fy * 0.12) * lg, dt), x - 0.75, x + 0.75), 0, clamp(spr(E.tk, i * 4 + 2, z, K_, C_, fx * 1.15 * lg, dt), z - 0.6, z + 0.6));
  }
  (_h = E.tl) != null ? _h : E.tl = new Float32Array(12);
  for (let i = 0; i < 3; i++) {
    const x = (i ? -0.12 : 0.3) + (0.38 * run + 0.35 * gl) * (i ? 0.35 : 1) + 0.08 * sin(g * 2 - i) + (p.air ? 0.5 : 0) + (p.scare ? 0.8 : 0), z = (0.2 + 0.12 * i) * sin(g + 1 - i * 0.7) * run + id * (0.14 + 0.08 * i) * sin(t * 1.7 - i * 0.8);
    B["tl" + i].rotation.set(clamp(spr(E.tl, i * 4, x, 90 - i * 22, 5, (fz * 0.9 + fy * 0.8) * (1 + i * 0.5), dt), -1.2, 2), 0, clamp(spr(E.tl, i * 4 + 2, z, 90 - i * 22, 5, fx * 1.1 * (1 + i * 0.5), dt), -1.3, 1.3));
  }
  rideAct(E, p, dt);
}
function camel(tint) {
  const m = tintMat();
  m.userData.tint.value.set(tint);
  const c = skinned("camel", [0], m);
  c.g.scale.setScalar(1.22);
  c.walk = (t, go = 1) => {
    const B = c.B;
    for (const [n, o] of [["fL", 0], ["bL", 0.12], ["fR", 0.5], ["bR", 0.62]]) {
      const a = t * 4 + o * 6.28;
      B[n + "0"].rotation.x = -sin(a) * 0.38 * go;
      B[n + "1"].rotation.x = max(0, cos(a)) * 0.75 * go;
    }
    B.neck.rotation.x = 0.08 * sin(t * 4) * go;
    B.head.rotation.x = -0.08 * sin(t * 4) * go + 0.05 * sin(t);
    B.body.rotation.z = 0.03 * sin(t * 4) * go;
  };
  return c;
}
const beast = (n, tint, l = 0) => {
  const m = tintMat();
  if (tint) m.userData.tint.value.set(tint);
  const k = new T.Mesh(geo(n, l), m);
  k.castShadow = k.receiveShadow = true;
  return k;
};
