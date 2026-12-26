var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const $ = (i) => document.getElementById(i), T = THREE;
const { sin, cos, PI, min, max, abs, hypot, floor, atan2, exp, sqrt, random, round, pow } = Math;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => {
  x = clamp((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
const damp = (a, b, k, dt) => a + (b - a) * (1 - exp(-k * dt)), wrap = (a) => {
  while (a > PI) a -= 2 * PI;
  while (a < -PI) a += 2 * PI;
  return a;
};
const rng = (s) => {
  s = (s * 7919 + 13) % 2147483646 + 1;
  const f = () => (s = s * 16807 % 2147483647) / 2147483647;
  f.r = (a, b) => a + (b - a) * f();
  f.pick = (a) => a[floor(f() * a.length)];
  return f;
};
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
{
  const c = document.getElementById("c");
  let bad = 0;
  c.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    bad = 1;
    if (!document.hidden) setTimeout(() => location.reload(), 300);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && bad) location.reload();
  });
}
const isPhone = matchMedia("(pointer:coarse)").matches || !!window.TVB, calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const SUND = V(0.55, 0.36, -0.75).normalize();
const G = { time: { value: 0 }, storm: { value: 0 }, night: { value: 0 }, rain: { value: 0 }, feet: { value: Array.from({ length: 7 }, () => new T.Vector4(0, -99, 0, 0)) } };
const WET = 2, FINE = 3;
{
  const C = T.ShaderChunk, s = `vec3(${SUND.x.toFixed(4)},${SUND.y.toFixed(4)},${SUND.z.toFixed(4)})`;
  C.fog_pars_vertex = "#ifdef USE_FOG\nvarying vec3 vFogW;\n#endif";
  C.fog_vertex = "#ifdef USE_FOG\nvFogW=transpose(mat3(viewMatrix))*mvPosition.xyz;\n#endif";
  C.fog_pars_fragment = "#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogW;\n#endif";
  C.fog_fragment = `#ifdef USE_FOG
{float d=length(vFogW);vec3 v=vFogW/max(d,.001);float h=cameraPosition.y+vFogW.y;float k=1.-exp(-pow(d*fogDensity,1.25)*mix(1.,exp(-max(h,0.)*.012),.75));
float s=max(dot(v,${s}),0.);vec3 c=fogColor*(1.+vec3(.75,.42,.08)*pow(s,5.));gl_FragColor.rgb=mix(gl_FragColor.rgb,c,clamp(k,0.,1.));}
#endif`;
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace("float getShadow(", `#if NUM_DIR_LIGHT_SHADOWS > 2
 float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 float dpt(sampler2D m,vec2 uv){return unpackRGBAToDepth(texture2D(m,uv));}
 float cascade(sampler2D m,vec3 c,float size,float span,bool soft){float a=ig(gl_FragCoord.xy)*6.2832,rad=1.4/2048.;
  if(soft){float zb=0.,n=0.;for(int i=0;i<7;i++){float t=(float(i)+.5)/7.;a+=2.39996;float d=dpt(m,c.xy+vec2(cos(a),sin(a))*sqrt(t)*.9/size);if(d<c.z){zb+=d;n+=1.;}}if(n<.5)return 1.;rad=clamp((c.z-zb/n)*span*.030/size,1./2048.,.85/size);}
  float s=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.;a+=2.39996;s+=step(c.z,dpt(m,c.xy+vec2(cos(a),sin(a))*sqrt(t)*rad));}return s/12.;}
 float csm(){vec3 a=vDirectionalShadowCoord[0].xyz,b=vDirectionalShadowCoord[1].xyz,c=vDirectionalShadowCoord[2].xyz;vec2 e;float k;
  a.z-=.00018;b.z-=.00034;c.z-=.0011;
  e=abs(a.xy-.5);k=smoothstep(.40,.48,max(e.x,e.y));if(k<1.){float s=cascade(directionalShadowMap[0],a,SZ0,340.,true);if(k<=0.)return s;return mix(s,cascade(directionalShadowMap[1],b,SZ1,340.,false),k);}
  e=abs(b.xy-.5);k=smoothstep(.42,.49,max(e.x,e.y));if(k<1.){float s=cascade(directionalShadowMap[1],b,SZ1,340.,false);if(k<=0.)return s;return mix(s,cascade(directionalShadowMap[2],c,SZ2,340.,false),k);}
  e=abs(c.xy-.5);k=smoothstep(.42,.49,max(e.x,e.y));if(k<1.)return mix(cascade(directionalShadowMap[2],c,SZ2,340.,false),1.,k);return 1.;}
#endif
float getShadow(`).replaceAll("SZ0", isPhone ? "40." : "44.").replaceAll("SZ1", "150.").replaceAll("SZ2", "620.");
  {
    const a = C.lights_fragment_begin, i = a.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"), j = a.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )");
    C.lights_fragment_begin = a.slice(0, i) + `#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
{DirectionalLight dl=directionalLights[0];getDirectionalLightInfo(dl,directLight);
#if NUM_DIR_LIGHTS > 2
 vec3 cw=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;float ct=directionalLights[1].color.r;vec2 cp=(cw.xz-cw.y*vec2(1.53,-2.08))*.0052+vec2(ct*.011,ct*.007);
 float cn=sin(cp.x*1.7+sin(cp.y*1.3+1.))*sin(cp.y*1.9+sin(cp.x*1.1))+.55*sin(cp.x*4.1+cp.y*2.3+sin(cp.y*3.7))+.3*sin(cp.x*9.-cp.y*7.+sin(cp.x*5.));directLight.color*=mix(1.,.30,smoothstep(.38,1.0,cn));
 #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 2
 if(receiveShadow&&dot(directLight.direction,geometryNormal)>-.2)directLight.color*=csm();
 #endif
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#endif
` + a.slice(j);
  }
}
let R;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, 0.3, 2600);
const HAZE = new T.Color(0.98, 0.74, 0.5), STORMC = new T.Color(0.78, 0.47, 0.22);
scene.fog = new T.FogExp2(HAZE.clone(), 165e-5);
const sun = new T.DirectionalLight("#ffd6a0", 6), fill = new T.HemisphereLight("#b8cbe8", "#d08a52", 1.15);
const suns = [sun, new T.DirectionalLight("#000", 1), new T.DirectionalLight("#000", 1)];
const Q = { v: isPhone ? 1 : 3 };
const SMP = isPhone ? 2 : 4;
const _far = V(1e9, 0, 0);
let farN = 0, farDue = false;
function placeSuns(x, y, z, fx, fz) {
  suns.forEach((l, k) => {
    const f = [k ? 0 : 14, 42, 120][k], px = x + fx * f, pz = z + fz * f, sz = [44, 150, 620][k], ts = sz / l.shadow.mapSize.x * 4;
    if (k == 2) {
      if (--farN > 0 && hypot(px - _far.x, pz - _far.z) < 60) return;
      farN = 90;
      _far.set(px, 0, pz);
      farDue = true;
    }
    const r = V(SUND.z, 0, -SUND.x).normalize(), u = SUND.clone().cross(r), p = V(px, y, pz), a = p.dot(r), b = p.dot(u);
    p.addScaledVector(r, round(a / ts) * ts - a).addScaledVector(u, round(b / ts) * ts - b);
    l.target.position.copy(p);
    l.position.copy(p).addScaledVector(SUND, k == 2 ? 230 : 170);
    l.target.updateMatrixWorld();
    l.updateMatrixWorld();
  });
  suns[1].color.setRGB(G.time.value, G.storm.value, 1);
}
function splitShadows() {
  const sm = R.shadowMap, draw_ = sm.render.bind(sm);
  sm.render = (l, s, c) => {
    var _a;
    if (sm.autoUpdate && farDue && l.includes(suns[2])) {
      farDue = false;
      const off = SMALL.concat(E.flatMap((e) => [...e.m.ms, ...e.m.R.ms]));
      off.forEach((m) => {
        m.userData.cs = m.castShadow;
        m.castShadow = false;
      });
      LAND.forEach((m) => m.castShadow = true);
      suns[2].shadow.needsUpdate = true;
      draw_([suns[2]], s, c);
      off.forEach((m) => m.castShadow = m.userData.cs);
      LAND.forEach((m) => m.castShadow = false);
    }
    if (!sm.autoUpdate || !l.includes(suns[0])) return draw_(l.filter((x) => x !== suns[2]), s, c);
    const m1 = suns[1].target.position, dm = hypot(m1.x - MID.x, m1.y - MID.y, m1.z - MID.z);
    if (VIEW && VIEW[2] < R.domElement.width * 0.9 || VIEW && VIEW[3] < R.domElement.height * 0.9) {
      if (MID.x < 1e8) {
        MID.x = 1e9;
        suns[1].target.position.set(0, -900, 0);
        suns[1].position.set(0, -700, 0);
        suns[1].target.updateMatrixWorld();
        suns[1].updateMatrixWorld();
        suns[1].shadow.needsUpdate = true;
        draw_([suns[1]], s, c);
      }
    } else if (--MID.n <= 0 || dm > 9) {
      MID.n = isPhone ? 3 : 2;
      MID.x = m1.x;
      MID.y = m1.y;
      MID.z = m1.z;
      const off = tiny();
      for (const m of off) {
        m.userData.cs = m.castShadow;
        m.castShadow = false;
      }
      suns[1].shadow.needsUpdate = true;
      draw_([suns[1]], s, c);
      for (const m of off) m.castShadow = m.userData.cs;
    }
    for (const n in PT) {
      const m = PT[n].mesh;
      if (m) {
        m.userData.ct = m.count;
        m.count = min(m.count, (_a = PT[n].nc) != null ? _a : m.count);
      }
    }
    draw_([suns[0]], s, c);
    for (const n in PT) {
      const m = PT[n].mesh;
      if (m) m.count = m.userData.ct;
    }
  };
}
const MID = { n: 0, x: 1e9, y: 0, z: 0 };
function tiny() {
  var _a, _b;
  const o = [];
  for (const m of SMALL) if (!m.userData.big) o.push(m);
  for (const e of E) {
    const a = (_b = (_a = e.m).tn) != null ? _b : _a.tn = (() => {
      const a2 = [];
      e.m.g.traverse((q) => {
        if (q.isMesh && !e.m.ms.includes(q)) a2.push(q);
      });
      return a2;
    })();
    for (const m of a) o.push(m);
  }
  return o;
}
function boot() {
  R = new T.WebGLRenderer({ canvas: $("c"), antialias: false, powerPreference: "high-performance", stencil: false });
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.info.autoReset = false;
  suns.forEach((l, k) => {
    const b = [isPhone ? 20 : 22, 75, 310][k], h = l.shadow;
    l.castShadow = true;
    h.mapSize.setScalar(isPhone ? 1024 : 2048);
    Object.assign(h.camera, { left: -b, right: b, top: b, bottom: -b, near: 5, far: 345 });
    h.bias = 0;
    h.normalBias = [0.03, 0.09, 0.35][k];
    h.autoUpdate = k < 1;
    h.needsUpdate = k < 1;
    scene.add(l, l.target);
  });
  scene.add(fill);
  splitShadows();
}
const TX_ = {};
let loaded = 0, total = 1;
const FILES = ["sand_c", "sand_n", "dirt_c", "dirt_n", "pave_c", "pave_n", "wall_c", "wall_n", "fac_pink", "fac_gold", "fac_n", "fac_h", "skin_c", "plas_c", "plas_n", "water_n", "sky"].map((n) => n + ".jpg").concat(["leaf", "fan", "cloth", "paint"].map((n) => n + ".webp"));
function loadAssets(on) {
  total = FILES.length;
  return Promise.all(FILES.map((f) => new Promise((ok, no) => {
    const n = f.split(".")[0], im = new Image();
    im.onload = () => {
      const t = new T.Texture(im);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = isPhone ? 4 : 8;
      if (!/_n$|skin/.test(n)) t.colorSpace = T.SRGBColorSpace;
      t.needsUpdate = true;
      TX_[n] = t;
      on(++loaded / total);
      ok();
    };
    im.onerror = () => no(new Error(f));
    im.src = "a/" + f;
  })));
}
const TRI_V = `vWP=(modelMatrix*
#ifdef USE_INSTANCING
instanceMatrix*
#endif
vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*
#ifdef USE_INSTANCING
mat3(instanceMatrix)*
#endif
objectNormal;`;
function tri(tc, tn, scale, o = {}, extra = "") {
  var _a;
  const m = new T.MeshStandardMaterial(__spreadValues({ vertexColors: true, roughness: 0.92, metalness: 0 }, o));
  const ns = (_a = o.ns) != null ? _a : 1;
  delete m.ns;
  m.onBeforeCompile = (s) => {
    s.uniforms.uR = G.rain;
    s.uniforms.tA = { value: TX_[tc] };
    s.uniforms.tN = { value: TX_[tn] };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP,vWN;").replace("#include <project_vertex>", "#include <project_vertex>\n" + TRI_V);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP,vWN;uniform sampler2D tA,tN;uniform float uR;").replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(roughness,.16,uR*smoothstep(.3,.9,wn.y));diffuseColor.rgb*=1.-.3*uR*(.4+.6*max(wn.y,0.));").replace("#include <map_fragment>", `vec3 wn=normalize(vWN)*(gl_FrontFacing?1.:-1.);vec3 bw=pow(abs(wn),vec3(5.));bw/=bw.x+bw.y+bw.z;vec2 ux=vWP.zy*${scale.toFixed(4)},uy=vWP.xz*${scale.toFixed(4)},uz=vWP.xy*${scale.toFixed(4)};
   vec3 ta=texture2D(tA,ux).rgb*bw.x+texture2D(tA,uy).rgb*bw.y+texture2D(tA,uz).rgb*bw.z;diffuseColor.rgb*=ta;${extra}`).replace("#include <normal_fragment_maps>", `{vec3 a=texture2D(tN,ux).xyz*2.-1.,b=texture2D(tN,uy).xyz*2.-1.,c=texture2D(tN,uz).xyz*2.-1.;a=vec3(a.xy*${ns.toFixed(2)}+wn.zy,abs(a.z)*wn.x);b=vec3(b.xy*${ns.toFixed(2)}+wn.xz,abs(b.z)*wn.y);c=vec3(c.xy*${ns.toFixed(2)}+wn.xy,abs(c.z)*wn.z);normal=normalize((viewMatrix*vec4(a.zyx*bw.x+b.xzy*bw.y+c*bw.z,0.)).xyz);}`);
  };
  m.customProgramCacheKey = () => "tri" + tc + scale + ns + extra;
  return m;
}
function tintMat(o = {}) {
  const m = new T.MeshStandardMaterial(__spreadValues({ vertexColors: true, roughness: 0.85 }, o));
  m.userData.tint = { value: new T.Color("#fff") };
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = m.userData.tint;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aM;uniform vec3 uT;").replace("#include <color_vertex>", `vColor=vec4(1.);vColor*=color;vec3 tt=uT;
#ifdef USE_INSTANCING_COLOR
tt*=instanceColor;
#endif
vColor.rgb*=mix(vec3(1.),tt,aM)*mix(.35,1.,color.a);`);
    s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "diffuseColor.rgb*=vColor.rgb;");
  };
  m.customProgramCacheKey = () => "tint";
  return m;
}
const canvasTex = (w, h, f, srgb = true) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const FSV = "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const post = {};
function pass(fs, un) {
  const m = new T.ShaderMaterial({ vertexShader: FSV, fragmentShader: "varying vec2 u;\n" + fs, uniforms: un, depthTest: false, depthWrite: false, toneMapped: false });
  return m;
}
function makePost() {
  const g = new T.PlaneGeometry(2, 2);
  post.q = new T.Mesh(g);
  post.q.frustumCulled = false;
  post.s = new T.Scene();
  post.s.add(post.q);
  post.c = new T.Camera();
  const N_ = () => ({ value: null });
  post.ao = pass(`uniform sampler2D tD;uniform mat4 iP;uniform vec2 px;uniform float asp;
 vec3 P(vec2 c){float d=texture2D(tD,c).x;vec4 p=iP*vec4(vec3(c,d)*2.-1.,1.);return p.xyz/p.w;}
 void main(){vec2 u0=(floor(u/px)+.5)*px;float d0=texture2D(tD,u0).x;vec3 p=P(u0);if(d0>.99999||p.z<-120.){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
 vec3 a=P(u0+vec2(px.x,0.))-p,b=p-P(u0-vec2(px.x,0.)),c=P(u0+vec2(0.,px.y))-p,e=p-P(u0-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
 float r=1.5,o=0.,an=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,sr=min(r*.8/-p.z,.16);
 for(int i=0;i<12;i++){float t=(float(i)+.5)/12.;an+=2.4;vec2 q=u0+vec2(cos(an),sin(an)*asp)*sr*t;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=P(q)-p;float l=dot(v,v);o+=max(dot(v,n)-.02*-p.z*.12-.03,0.)/(l+.12)*step(l,r*r*2.2);}
 gl_FragColor=vec4(max(0.,1.-o*.19),-p.z,0.,1.);}`, { tD: N_(), iP: { value: new T.Matrix4() }, px: { value: new T.Vector2() }, asp: { value: 1 } });
  post.lin = pass(`uniform sampler2D tD;uniform float n,f;void main(){float d=texture2D(tD,u).x;gl_FragColor=vec4(d>.999999?9999.:n*f/(f-d*(f-n)),0.,0.,1.);}`, { tD: N_(), n: { value: 0.3 }, f: { value: 2600 } });
  post.copy = pass(`uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}`, { t: N_() });
  post.bok = pass(`uniform sampler2D t,tL;uniform vec2 px;uniform float fo,am;float coc(float z){return clamp(abs(1./fo-1./z)*am,0.,1.);}void main(){float z=texture2D(tL,u).x,c=coc(z);vec3 o=min(texture2D(t,u).rgb,vec3(9.));float w=1.,a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28;for(int i=0;i<26;i++){a+=2.39996;float r=sqrt((float(i)+.5)/26.);vec2 q=u+vec2(cos(a),sin(a))*r*px*17.;float k=coc(texture2D(tL,q).x);float s=smoothstep(r-.12,r+.04,min(k,max(c,.0)+step(texture2D(tL,q).x,z)));o+=min(texture2D(t,q).rgb,vec3(9.))*s;w+=s;}gl_FragColor=vec4(o/w,c);}`, { t: N_(), tL: N_(), px: { value: new T.Vector2() }, fo: { value: 10 }, am: { value: 0 } });
  post.down = pass(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)*2.-1.);vec3 s=min(texture2D(t,u+o*px).rgb,vec3(12.));if(th>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(th,th*2.2,l);}c+=s;}gl_FragColor=vec4(c*.25,1.);}`, { t: N_(), px: { value: new T.Vector2() }, th: { value: 0 } });
  post.up = pass(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=texture2D(t,u).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)*2.-1.);c+=texture2D(t,u+o*px).rgb*2.+texture2D(t,u+vec2(o.x*(i==1||i==2?1.:0.),o.y*(i==0||i==3?1.:0.))*px).rgb;}gl_FragColor=vec4(c/16.+texture2D(b,u).rgb,1.);}`, { t: N_(), b: N_(), px: { value: new T.Vector2() } });
  post.ray = pass(`uniform sampler2D t,tD;uniform vec2 s;uniform float k;void main(){vec2 d=(s-u)/26.;vec2 c=u+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);float w=1.,o=0.;for(int i=0;i<26;i++){vec2 q=clamp(c,.001,.999);o+=w*step(.99999,texture2D(tD,q).x)*smoothstep(.55,.0,length((q-s)*vec2(1.6,1.)));w*=.955;c+=d;}gl_FragColor=vec4(vec3(o/15.*k),1.);}`, { t: N_(), tD: N_(), s: { value: new T.Vector2() }, k: { value: 0 } });
  post.fin = pass(`uniform sampler2D t,tB,tA,tR,tF;uniform vec2 pa;uniform float ao,bl,ti,wa,fl,df,ex;uniform vec3 fc;
 vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
 void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c;if(bl>.001){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);for(int i=0;i<7;i++)c+=texture2D(t,u-d*bl*r2*(float(i)+j)/7.).rgb;c/=7.;}else c=texture2D(t,u).rgb;
 if(df>.01){vec4 b=texture2D(tF,u);c=mix(c,b.rgb,smoothstep(.04,.22,b.a)*df);}
 if(ao>.5){float s=0.,w=0.,z=texture2D(tA,u).y;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 a=texture2D(tA,u+(vec2(float(x),float(y))+.5)*pa).xy;float k=exp(-abs(a.y-z)*2.5/(1.+z*.08));s+=a.x*k;w+=k;}float a=s/max(w,.001);c*=mix(vec3(1.),mix(vec3(a*a,a*a,a)*.9+.1*a,vec3(1.),smoothstep(60.,118.,z)),.92);}
 c+=texture2D(tB,u).rgb*.085+texture2D(tR,u).r*vec3(1.,.66,.34)*.55;c=aces(c*1.3*ex);
 float l=dot(c,vec3(.21,.72,.07));c=mix(vec3(l),c,1.16);c=mix(c*vec3(.95,.98,1.07),c*vec3(1.03,1.,.95),smoothstep(.0,.55,l));c=mix(c,c*c*(3.-2.*c),.16);
 c*=1.-r2*.62;c=mix(c,fc,fl*(.35+r2*1.4));c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+ti,vec2(12.98,78.23)))*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`, { t: N_(), tB: N_(), tA: N_(), tR: N_(), pa: { value: new T.Vector2() }, ao: { value: 1 }, bl: { value: 0 }, ti: { value: 0 }, wa: { value: 0 }, fl: { value: 0 }, df: { value: 0 }, ex: { value: 1 }, tF: N_(), fc: { value: new T.Color("#fff") } });
}
function sizePost(w, h) {
  var _a, _b;
  for (const k of ["main", "aoT", "rayT", "linT", "grab", "bokT", "refl"]) (_a = post[k]) == null ? void 0 : _a.dispose();
  (_b = post.mips) == null ? void 0 : _b.forEach((m2) => m2.dispose());
  const o = { type: T.HalfFloatType, depthBuffer: false }, m = post.main = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: SMP });
  m.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType);
  post.aoT = new T.WebGLRenderTarget(max(1, w >> 1), max(1, h >> 1), __spreadProps(__spreadValues({}, o), { minFilter: T.NearestFilter, magFilter: T.NearestFilter }));
  post.rayT = new T.WebGLRenderTarget(max(1, w >> 2), max(1, h >> 2), o);
  post.linT = new T.WebGLRenderTarget(w, h, __spreadProps(__spreadValues({}, o), { minFilter: T.NearestFilter, magFilter: T.NearestFilter }));
  post.grab = new T.WebGLRenderTarget(w, h, o);
  post.bokT = new T.WebGLRenderTarget(max(1, w >> 1), max(1, h >> 1), o);
  const rk = Q.v > 2 ? 0.6 : 0.4;
  post.refl = new T.WebGLRenderTarget(max(1, w * rk | 0), max(1, h * rk | 0), { type: T.HalfFloatType, samples: SMP });
  post.mips = [1, 2, 3, 4, 5, 6].map((i) => new T.WebGLRenderTarget(max(1, w >> i), max(1, h >> i), o));
  post.ups = 0;
  post.w = w;
  post.h = h;
}
const _sp = V();
function draw(mat, to) {
  post.q.material = mat;
  R.setRenderTarget(to);
  if (!to && VIEW) {
    R.setViewport(...VIEW);
    R.setScissor(...VIEW);
    R.setScissorTest(true);
  } else if (!to) {
    R.setScissorTest(false);
    R.setViewport(0, 0, R.domElement.width, R.domElement.height);
  }
  R.render(post.s, post.c);
}
const mcam = new T.PerspectiveCamera(), MR = { m: new T.Matrix4(), on: false, y: 0, near: () => false, pre: null, post: null }, _cp = new T.Plane(), _c4 = new T.Vector4(), _q4 = new T.Vector4();
function mirror() {
  var _a, _b;
  const y = MR.y, rot = new T.Matrix4().extractRotation(cam.matrixWorld), p = cam.position, at_ = V(0, 0, -1).applyMatrix4(rot).add(p), up = V(0, 1, 0).applyMatrix4(rot);
  mcam.position.set(p.x, 2 * y - p.y, p.z);
  mcam.up.set(up.x, -up.y, up.z);
  mcam.lookAt(at_.x, 2 * y - at_.y, at_.z);
  mcam.near = cam.near;
  mcam.far = cam.far;
  mcam.updateMatrixWorld();
  mcam.projectionMatrix.copy(cam.projectionMatrix);
  MR.m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
  _cp.setFromNormalAndCoplanarPoint(V(0, 1, 0), V(0, y - 0.04, 0)).applyMatrix4(mcam.matrixWorldInverse);
  _c4.set(_cp.normal.x, _cp.normal.y, _cp.normal.z, _cp.constant);
  const e = mcam.projectionMatrix.elements;
  _q4.set((Math.sign(_c4.x) + e[8]) / e[0], (Math.sign(_c4.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
  _c4.multiplyScalar(2 / _c4.dot(_q4));
  e[2] = _c4.x;
  e[6] = _c4.y;
  e[10] = _c4.z + 1;
  e[14] = _c4.w;
  mcam.projectionMatrixInverse.copy(mcam.projectionMatrix).invert();
  mcam.layers.set(0);
  (_a = MR.pre) == null ? void 0 : _a.call(MR, mcam);
  R.setRenderTarget(post.refl);
  R.clear();
  R.render(scene, mcam);
  (_b = MR.post) == null ? void 0 : _b.call(MR);
}
const DOF = { am: 0, fo: 10, ex: 1 };
function warm() {
  const inv = [], fc = [], ct = [];
  for (const n in PT) {
    const m = PT[n].mesh;
    if (m && !m.count) {
      ct.push(m);
      m.count = 1;
      m.setMatrixAt(0, _m4.makeScale(0, 0, 0));
    }
  }
  for (const b of HERD.L) if (!b.c.g.parent) {
    scene.add(b.c.g);
    ct.push(b.c.g);
  }
  scene.traverse((o) => {
    if (!o.visible) {
      inv.push(o);
      o.visible = true;
    }
    if ((o.isMesh || o.isPoints || o.isSprite) && o.frustumCulled) {
      fc.push(o);
      o.frustumCulled = false;
    }
  });
  const q = Q.v, a = DOF.am, nr = MR.near, cu = cull;
  Q.v = 3;
  DOF.am = 4;
  MR.near = () => true;
  MR.on = false;
  cull = () => [];
  FACE3.warm();
  MID.n = 0;
  farDue = true;
  render(0.01);
  MID.n = 0;
  farDue = true;
  render(0);
  MUG.warm();
  Q.v = q;
  DOF.am = a;
  MR.near = nr;
  cull = cu;
  for (const o of inv) o.visible = false;
  for (const o of fc) o.frustumCulled = true;
  for (const o of ct) o.isInstancedMesh ? o.count = 0 : scene.remove(o);
  for (const k in TX_) R.initTexture(TX_[k]);
}
const _cd = V();
function cull() {
  const o = [];
  cam.getWorldDirection(_cd);
  const t = (g, x, z, r) => {
    const dx = x - cam.position.x, dz = z - cam.position.z, d = hypot(dx, dz), f = dx * _cd.x + dz * _cd.z;
    if (g.visible && (d > r || f < -16 && d > 34)) {
      g.visible = false;
      o.push(g);
    }
  };
  for (const e of E) t(e.m.g, e.x, e.z, 420);
  for (const b of HERD.L) t(b.c.g, b.x, b.z, 190);
  return o;
}
function render(blur = 0) {
  var _a, _b;
  const hid_ = cull();
  const { main, aoT, rayT, mips } = post, u = post.fin.uniforms;
  R.info.reset();
  cam.layers.set(0);
  if (Q.v > 0) cam.layers.enable(FINE);
  const sh = Q.v >= 0;
  R.shadowMap.autoUpdate = true;
  R.setRenderTarget(main);
  R.clear();
  R.render(scene, cam);
  R.shadowMap.autoUpdate = false;
  {
    const a = post.lin.uniforms;
    a.tD.value = main.depthTexture;
    a.n.value = cam.near;
    a.f.value = cam.far;
    draw(post.lin, post.linT);
  }
  if (((_a = G.sea) != null ? _a : G.sea = 6) > 0) {
    G.sea--;
    post.copy.uniforms.t.value = main.texture;
    draw(post.copy, post.grab);
  }
  {
    const o = MR.on;
    MR.on = Q.v > 0 && MR.near();
    if (MR.on && (!o || VIEW || (MR.k = (MR.k || 0) + 1) & 1)) {
      for (const m of SMALL) {
        m.userData.vs = m.visible;
        m.visible = false;
      }
      mirror();
      for (const m of SMALL) m.visible = m.userData.vs;
    }
  }
  cam.layers.set(WET);
  const ac = R.autoClear;
  R.autoClear = false;
  R.setRenderTarget(main);
  R.render(scene, cam);
  R.autoClear = ac;
  cam.layers.set(0);
  if (Q.v > 2) {
    const a = post.ao.uniforms;
    a.tD.value = main.depthTexture;
    a.iP.value.copy(cam.projectionMatrixInverse);
    a.px.value.set(1 / post.w, 1 / post.h);
    a.asp.value = post.w / post.h;
    draw(post.ao, aoT);
  }
  u.df.value = DOF.am > 0.01 && Q.v > 1 ? 1 : 0;
  if (u.df.value) {
    const a = post.bok.uniforms;
    a.t.value = main.texture;
    a.tL.value = post.linT.texture;
    a.px.value.set(1 / post.w, 1 / post.h).multiplyScalar(post.h / 620);
    a.fo.value = DOF.fo;
    a.am.value = DOF.am;
    draw(post.bok, post.bokT);
  }
  u.tF.value = post.bokT.texture;
  u.ex.value = DOF.ex;
  _sp.copy(cam.position).addScaledVector(SUND, 1e3).project(cam);
  const fw = SUND.dot(cam.getWorldDirection(V())), rk = fw > 0 ? smooth(0.1, 0.6, fw) * (1 - 0.8 * G.storm.value) : 0;
  {
    const a = post.ray.uniforms;
    a.t.value = main.texture;
    a.tD.value = main.depthTexture;
    a.s.value.set(_sp.x * 0.5 + 0.5, _sp.y * 0.5 + 0.5);
    a.k.value = rk * 0.62;
    draw(post.ray, rayT);
  }
  const d = post.down.uniforms;
  let src = main.texture, sw = post.w, shh = post.h;
  mips.forEach((m, i) => {
    d.t.value = src;
    d.px.value.set(0.5 / sw, 0.5 / shh);
    d.th.value = i ? 0 : 1.15;
    draw(post.down, m);
    src = m.texture;
    sw = m.width;
    shh = m.height;
  });
  post.tw = post.tw && post.tw[0].width == mips[0].width && post.tw[0].height == mips[0].height ? post.tw : ((_b = post.tw) == null ? void 0 : _b.forEach((m) => m.dispose()), mips.slice(0, 5).map((m) => new T.WebGLRenderTarget(m.width, m.height, { type: T.HalfFloatType, depthBuffer: false })));
  let up = mips[5];
  for (let i = 4; i >= 0; i--) {
    const q = post.up.uniforms;
    q.t.value = up.texture;
    q.b.value = mips[i].texture;
    q.px.value.set(1 / up.width, 1 / up.height);
    draw(post.up, post.tw[i]);
    up = post.tw[i];
  }
  u.t.value = main.texture;
  u.tB.value = up.texture;
  u.tA.value = aoT.texture;
  u.tR.value = rayT.texture;
  u.pa.value.set(1 / aoT.width, 1 / aoT.height);
  u.ao.value = Q.v > 2 ? 1 : 0;
  u.bl.value = blur;
  u.ti.value = (performance.now() / 40 | 0) % 97;
  draw(post.fin, null);
  for (const g of hid_) g.visible = true;
}
const HI = ["fac_pink", "fac_gold", "fac_n", "pave_c", "pave_n", "dirt_c", "dirt_n"];
let hiBusy = false;
async function loadHi() {
  hiBusy = true;
  for (const n of HI) {
    while (["race", "count", "replay"].includes(phase)) await new Promise((r) => setTimeout(r, 700));
    try {
      const im = new Image();
      im.src = "hi/" + n + ".jpg";
      await im.decode();
      const t = TX_[n];
      t.dispose();
      t.image = im;
      t.needsUpdate = true;
      R.initTexture(t);
      await new Promise((r) => setTimeout(r, 120));
    } catch (e) {
      break;
    }
  }
  setTimeout(() => hiBusy = false, 1500);
}
