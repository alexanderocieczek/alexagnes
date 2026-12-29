/* Elephants, riders and animals: decoding, coats, poses */
const M=window.MODELS,GEO={};
const un64=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
function geo(name,l=0){
 const k=name+l;if(GEO[k])return GEO[k];const o=M[name].lod[min(l,M[name].lod.length-1)],n=o.n,g=new T.BufferGeometry(),p=new Uint16Array(un64(o.p).buffer),P=new Float32Array(n*3),c=un64(o.c),C=new Float32Array(n*4),q=new T.Color();
 for(let i=0;i<n;i++){for(let j=0;j<3;j++)P[i*3+j]=o.lo[j]+p[i*3+j]/65535*o.s[j];q.setRGB(c[i*4]/255,c[i*4+1]/255,c[i*4+2]/255,T.SRGBColorSpace);C.set([q.r,q.g,q.b,c[i*4+3]/255],i*4)}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(new Int8Array(un64(o.nm).buffer),x=>x/127),3));g.setAttribute('color',new T.BufferAttribute(C,4));g.setAttribute('aM',new T.BufferAttribute(Float32Array.from(un64(o.m),x=>x/50),1));
 g.setIndex(new T.BufferAttribute(new Uint16Array(un64(o.i).buffer),1));
 if(o.bi){g.setAttribute('skinIndex',new T.BufferAttribute(un64(o.bi),4));g.setAttribute('skinWeight',new T.BufferAttribute(un64(o.bw),4,true))}
 return GEO[k]=g;
}
/* the shadow of a finely modelled animal comes from its plainest copy: same outline, a fifth of the work. Both share one geometry, the shadow pass just draws the other half */
function geoS(name,l){const k=name+l+'s',n=M[name].lod.length-1;if(GEO[k])return GEO[k];const a=geo(name,l);if(l>=n)return a;const b=geo(name,n),g=new T.BufferGeometry(),va=a.attributes.position.count,ia=a.index.array,ib=b.index.array;for(const q in a.attributes){const x=a.attributes[q],y=b.attributes[q],A=new x.array.constructor(x.array.length+y.array.length);A.set(x.array);A.set(y.array,x.array.length);g.setAttribute(q,new T.BufferAttribute(A,x.itemSize,x.normalized))}const I=new Uint16Array(ia.length+ib.length);I.set(ia);for(let i=0;i<ib.length;i++)I[ia.length+i]=ib[i]+va;g.setIndex(new T.BufferAttribute(I,1));g.userData.s=[ia.length,ib.length];g.setDrawRange(0,ia.length);a.dispose();return GEO[k]=g}
const shA=(r,o,c,s,g)=>{const u=g.userData.s;if(u)g.setDrawRange(u[0],u[1])},shB=(r,o,c,s,g)=>{const u=g.userData.s;if(u)g.setDrawRange(0,u[0])};
function rig(name){const B={},L=[];for(const [n,p,q] of M[name].bones){const b=new T.Bone();b.name=n;b.userData.r=q;const o=p?B[p].userData.r:[0,0,0];b.position.set(q[0]-o[0],q[1]-o[1],q[2]-o[2]);B[n]=b;L.push(b);if(p)B[p].add(b)}
 const root=L[0];root.updateMatrixWorld(true);return {B,root,sk:new T.Skeleton(L)}}
function skinned(name,lods,mat,r=rig(name)){const g=new T.Group();g.add(r.root);const ms=lods.map(l=>{const m=new T.SkinnedMesh(geoS(name,l),mat);m.onBeforeShadow=shA;m.onAfterShadow=shB;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;g.add(m);m.bind(r.sk,new T.Matrix4());return m});return {g,B:r.B,ms,sk:r.sk}}

function hideMat(o){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0}),U=m.userData={hot:{value:0},wet:{value:0},hol:{value:new T.Color('#ff2f80')},ho:{value:0},tone:{value:new T.Color(o.skin).multiplyScalar(o.bright||1)}};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tS:{value:TX_.skin_c},tP:{value:TX_.paint},uHot:U.hot,uWet:U.wet,uHol:U.hol,uHo:U.ho,uTone:U.tone});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR,vRN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=position;vRN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vR,vRN;uniform sampler2D tS,tP;uniform float uHot,uWet,uHo;uniform vec3 uHol,uTone;float hB;
vec3 bmp(vec3 p,vec3 n,vec2 dh,float fd){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float det=dot(a,r1)*fd;return normalize(abs(det)*n-sign(det)*(dh.x*r1+dh.y*r2));}`)
  .replace('#include <color_fragment>',`vec3 rn=normalize(vRN),bw=pow(abs(rn),vec3(4.));bw/=bw.x+bw.y+bw.z;
   float s1=dot(vec3(texture2D(tS,vR.zy*.85).r,texture2D(tS,vR.xz*.85).r,texture2D(tS,vR.xy*.85).r),bw),s2=dot(vec3(texture2D(tS,vR.zy*2.3+.3).r,texture2D(tS,vR.xz*2.3).r,texture2D(tS,vR.xy*2.3+.6).r),bw);
   hB=s1*.65+s2*.35;float big=dot(vec3(texture2D(tS,vR.zy*.17).r,texture2D(tS,vR.xz*.17).r,texture2D(tS,vR.xy*.17).r),bw);
   float ivory=smoothstep(.52,.68,vColor.r);vec3 cc=vColor.rgb*mix(uTone,vec3(1.),ivory)*mix(.5+.8*hB,1.,ivory)*(.78+.42*big);
   cc=mix(cc,vec3(.62,.36,.30)*(.6+.6*hB),smoothstep(.5,.95,vRN.z)*smoothstep(1.55,1.9,abs(vR.x)+.95)*.0+.35*smoothstep(.95,.25,vR.y)*step(2.4,vR.z)*(1.-ivory));
   cc=mix(cc,vec3(.62,.40,.22),(smoothstep(1.05,.0,vR.y)*.62+max(rn.y,0.)*.16)*(.5+.5*big)*step(vR.z,2.4)*(1.-uWet));
   vec2 pv=vec2(abs(vR.x)/1.3,vR.y/3.95);vec4 pt=texture2D(tP,pv);float pm=pt.a*smoothstep(1.3,1.5,vR.z)*smoothstep(.12,.42,rn.z)*(1.-ivory);cc=mix(cc,pt.rgb*(.75+.3*hB),pm*.9);
   float hn=smoothstep(.94-.5*uHo,1.02-.5*uHo,big*.55+.45*texture2D(tS,vR.zy*.5+vR.xy*.31).r);cc=mix(cc,uHol*(.7+.4*hB),hn*min(1.,uHo*3.)*.88);
   cc*=1.-.45*uWet*smoothstep(2.3,1.2,vR.y);
   diffuseColor.rgb=cc*mix(.22,1.,vColor.a);`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.3,uWet*smoothstep(2.4,1.4,vR.y))-.12*hB+.1;')
  .replace('#include <normal_fragment_maps>','{float k=.030*smoothstep(46.,8.,vViewPosition.z);normal=bmp(-vViewPosition,normal,vec2(dFdx(hB),dFdy(hB))*k,faceDirection);}')};
 m.customProgramCacheKey=()=>'hide';return m;
}
/* brocade cloth, composited from embroidery masks */
function brocade(c0,c1,W,H){
 const im=TX_.cloth.image,mk=document.createElement('canvas');mk.width=W;mk.height=H;const x=mk.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H),A=new T.Color(c0),B=new T.Color(c1),k=c=>[c.r,c.g,c.b].map(v=>pow(v,1/2.2)*255),a=k(A),b=k(B),g=[236,178,72],p2=new Uint8ClampedArray(d.data.length);
 for(let i=0,n=W*H;i<n;i++){const j=i*4,R_=d.data[j]/255,S_=d.data[j+1]/255*(1-R_),y=floor(i/W),t=i%W,q=.86+.14*((t+y)%3==0)+.06*sin(t*.9)*sin(y*.9);for(let e=0;e<3;e++)d.data[j+e]=(a[e]*(1-R_-S_)+b[e]*S_)*q+g[e]*R_;p2[j]=R_*255;p2[j+1]=(R_*.36+(1-R_)*.82)*255;p2[j+2]=R_*205;p2[j+3]=255}
 const mkT=(dt,s)=>canvasTex(W,H,c=>c.putImageData(new ImageData(dt,W,H),0,0),s);return {map:mkT(d.data,true),pbr:mkT(p2,false)};
}
let clothG;
function clothGeo(){if(clothG)return clothG;const {nu,nv,p}=M.cloth,g=new T.BufferGeometry(),U=[],I=[],na=(nu-1)/2;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){U.push(j/(nv-1),1-abs(i-na)/na);if(i<nu-1&&j<nv-1){const a=i*nv+j;I.push(a,a+1,a+nv,a+1,a+nv+1,a+nv)}}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const a=g.attributes.position,n=g.attributes.normal;let s=0;for(let i=0;i<a.count;i++)s+=n.getX(i)*a.getX(i);if(s<0){for(let i=0;i<n.array.length;i++)n.array[i]*=-1;for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I)}
 for(let i=0;i<a.count;i++)a.setXYZ(i,a.getX(i)+n.getX(i)*.035,a.getY(i)+n.getY(i)*.035,a.getZ(i)+n.getZ(i)*.035);return clothG=g}
const goldM=()=>goldM.m??=new T.MeshStandardMaterial({color:'#e8ad42',metalness:.9,roughness:.32});
let stickG,garG;
/* the giant tickling feather: a peacock's, fallen by itself. Drawn once as a picture, bent, and always swaying a little */
function featherTex(){return stickMesh.t??=(()=>{const w=256,h=640,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),X=w/2,rnd=i=>{const v=Math.sin(i*91.7)*43758.5;return v-Math.floor(v)};x.lineCap='round';
 /* barbs: loose at the bottom, a full round fan at the tip */
 for(let i=0;i<300;i++){const t=i/300,y=h-14-t*(h-150),sd=i%2?1:-1,len=(26+92*Math.sin(Math.min(1,t*1.05)*1.5))*(.86+.28*rnd(i)),up=26+66*t;x.strokeStyle=['#0f7a45','#1f9a52','#3fb85a','#8fbf3a','#c9a531'][Math.floor(rnd(i+.4)*4.99)];x.lineWidth=3.4+2.2*t;x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+sd*len*.62,y-up*.25,X+sd*len,y-up);x.stroke()}
 for(let i=0;i<150;i++){const a=-Math.PI*(i/149),r=92+26*rnd(i+.7);x.strokeStyle=['#1f9a52','#3fb85a','#8fbf3a','#d8b23a'][Math.floor(rnd(i+.1)*3.99)];x.lineWidth=5;x.beginPath();x.moveTo(X+Math.cos(a)*40,150+Math.sin(a)*40);x.lineTo(X+Math.cos(a)*r,150+Math.sin(a)*r*1.12);x.stroke()}
 /* the eye */
 for(const [c_,a,b,dy] of [['#c9962c',70,84,0],['#8a4a1c',60,73,2],['#e0b83a',50,62,5],['#12b3c0',43,54,8],['#1747c4',29,37,17],['#141a5e',17,22,24]]){x.fillStyle=c_;x.beginPath();x.ellipse(X,150+dy,a,b,0,0,7);x.fill()}
 x.globalAlpha=.16;x.strokeStyle='#fff6dc';x.lineWidth=2;for(let i=0;i<46;i++){const a=i/46*6.28;x.beginPath();x.moveTo(X+Math.cos(a)*20,158+Math.sin(a)*24);x.lineTo(X+Math.cos(a)*66,152+Math.sin(a)*80);x.stroke()}x.globalAlpha=1;
 x.strokeStyle='#f6ecd2';x.lineWidth=7;x.beginPath();x.moveTo(X,h);x.lineTo(X,236);x.stroke();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})()}
function stickMesh(){stickG??=(()=>{const g=new T.PlaneGeometry(.88,2.05,4,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),t=.5-p.getY(i)/2.05;/* 0 at the hand, 1 at the tip */p.setXYZ(i,X,-.16-t*2.05,.34*t*t-.5*X*X)}const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i));g.computeVertexNormals();return g})();
 const M_=stickMesh.m??=(()=>{const m=new T.MeshStandardMaterial({map:featherTex(),alphaTest:.42,side:T.DoubleSide,roughness:.5,emissive:'#fff',emissiveMap:featherTex(),emissiveIntensity:.14});m.onBeforeCompile=s=>{s.uniforms.uTm=G.time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTm;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fq=position.y*position.y*.24;transformed.x+=sin(uTm*7.+position.y*2.2)*.055*fq;transformed.z+=cos(uTm*5.3+position.y*1.7)*.075*fq;')};m.customProgramCacheKey=()=>'feather';return m})();
 const m=new T.Mesh(stickG,M_),q=m.quill=new T.Mesh(stickMesh.q??=(()=>{const g=new T.CylinderGeometry(.026,.017,.62,7);g.translate(0,-.12,0);return g})(),stickMesh.qm??=new T.MeshStandardMaterial({color:'#f3e7c8',roughness:.45}));m.add(q);m.castShadow=true;return m}
function elephant(o,hero){
 const E=skinned('elephant',hero?[0]:[1,2],hideMat(o)),{B}=E,b0=B.body.userData.r;E.mat=E.ms[0].material;
 const on=(m,bone,x=0,y=0,z=0)=>{const r=B[bone].userData.r;m.position.set(x-r[0],y-r[1],z-r[2]);B[bone].add(m);m.castShadow=true;return m};
 const tx=brocade(o.cloth,o.trim,hero?1024:512,hero?768:384),cm=new T.MeshStandardMaterial({map:tx.map,roughnessMap:tx.pbr,metalnessMap:tx.pbr,metalness:1,roughness:1,bumpMap:tx.pbr,bumpScale:1.6,side:T.DoubleSide,alphaTest:.4});
 E.wind={value:0};cm.onBeforeCompile=s=>{s.uniforms.uW=E.wind;s.uniforms.uTm=G.time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uW,uTm;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat hem=pow(clamp(1.-uv.y,0.,1.),2.5);transformed+=normal*hem*(.05*sin(uTm*9.+position.z*4.+position.x*2.)*uW+.03*uW);transformed.z-=hem*.12*uW;')};
 const cl=E.cl=on(new T.Mesh(clothGeo(),cm),'body');cl.receiveShadow=true;
 for(const s of [-1,1]){const e=on(new T.Mesh(elephant.eye??=new T.SphereGeometry(.07,16,12),elephant.em??=new T.MeshPhysicalMaterial({color:'#2a1206',roughness:.08,clearcoat:1})),'head',s*.512,2.925,2.31)}
 garG??={};garG[+!!hero]??=(()=>{const g=new T.IcosahedronGeometry(.075,hero?1:0),P=[],N=[],C=[],a=new T.Color('#ff8a0c'),b=new T.Color('#ffc21a');M.garland.forEach((p,i)=>{for(const k of [0,1]){const q=g.clone().translate(p[0]*(1+.05*k),p[1]-.11*k,p[2]+.05*k);const c=(i>>1)%4==3?b:a;P.push(...q.attributes.position.array);N.push(...g.attributes.normal.array);for(let j=0;j<q.attributes.position.count;j++)C.push(c.r,c.g,c.b)}});const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));return o})();
 on(new T.Mesh(garG[+!!hero],elephant.gm??=new T.MeshStandardMaterial({vertexColors:true,roughness:.9})),'neck');
 const cu=E.cu=on(new T.Mesh(new T.CapsuleGeometry(.4,.42,6,20).rotateX(PI/2).scale(1.15,.36,1),new T.MeshStandardMaterial({color:o.trim,roughness:.6})),'body',0,3.36,.32);
 for(const z of [-.24,.24]){const t=new T.Mesh(new T.TorusGeometry(.42,.035,8,28).scale(1.12,.38,1),goldM());t.position.z=z;cu.add(t)}
 for(const f of ['fL','fR'])for(let i=0;i<2;i++)on(new T.Mesh(elephant.an??=new T.TorusGeometry(.225,.024,8,26).rotateX(PI/2),goldM()),f+'1',(f=='fL'?1:-1)*.47,.5+i*.075,.93);
 const Rr=mkRider(o.turban||o.cloth,hero);E.R=Rr;E.seat=V(0,3.50-b0[1],.50-b0[2]);Rr.g.position.copy(E.seat);B.body.add(Rr.g);
 const h=Rr.B.rh.userData.r,u=V(-.6,-.72,.33).normalize(),sd=u.clone().cross(V(0,0,1)).normalize();E.stick=stickMesh();E.stick.quaternion.setFromUnitVectors(V(0,-1,0),sd.clone().addScaledVector(u,.25).normalize());E.stick.position.set(-.505-h[0],.165-h[1],.102-h[2]).addScaledVector(u,.062).addScaledVector(sd,-.12);Rr.B.rh.add(E.stick);
 E.stick2=stickMesh();E.stick2.scale.setScalar(1.12);const t=B.t8.userData.r;E.stick2.position.set(0,.3-t[1],3.08-t[2]);E.stick2.rotation.x=-1.9;E.stick2.visible=false;B.t8.add(E.stick2);
 E.lod=0;return E;
}
function setLod(E,far){if(E.ms.length>1){E.ms[0].visible=!far;E.ms[1].visible=far}if(E.R.ms.length>1){E.R.ms[0].visible=!far;E.R.ms[1].visible=far}E.lod=far?1:0;E.R.face.visible=!far&&!E.R.photo}
/* pose from game state. Trunk, ears, tail and belly are springs, so they lag, swing and settle */
const LEGS=[['fL',.0,0],['fR',.5,.14],['bL',.27,.56],['bR',.77,.70]];
const spr=(a,i,t,k,c,f,dt)=>{a[i+1]=(a[i+1]+(k*(t-a[i])+f)*dt)/(1+c*dt);a[i]+=a[i+1]*dt;return a[i]};
const TK={up:[-1.05,-.5,-.3,-.2,-.12,-.1,.12,.2,.25],gr:[-1.5,-.62,-.42,-.38,-.36,-.3,-.2,-.1,0],sp:[-1.0,-.35,-.12,-.05,0,0,0,-.05,-.1],re:[-.62,-.30,-.18,-.12,-.04,.04,.10,.12,.1],ca:[-1.12,-.62,-.38,-.10,.22,.52,.62,.55,.4],th:[-1.2,-.16,-.06,0,0,0,0,0,0]};
const _ea=V();
function pose(E,p,dt){
 const {B}=E,s=clamp(p.v/25,0,1.6),run=min(1,s*1.5),g=p.gait,t=p.t,id=1-min(1,s*3),b0=B.body.userData.r,st=p.st;dt=min(dt,.05);
 E.wind.value=damp(E.wind.value,.25+s*.9,4,dt);E.gal=damp(E.gal||0,p.boost&&!p.air?1:0,5,dt);const gl=E.gal*run;
 /* felt acceleration, in the elephant's own frame */
 const gp=E.g.position;E.lp??=gp.clone();E.lv??=V();E.la??=V();if(dt>1e-4){if(gp.distanceToSquared(E.lp)>16){E.lp.copy(gp);E.lv.set(0,0,0);E.la.set(0,0,0)}_ea.subVectors(gp,E.lp).divideScalar(dt);const ax=(_ea.x-E.lv.x)/dt,ay=(_ea.y-E.lv.y)/dt,az=(_ea.z-E.lv.z)/dt,l=hypot(ax,ay,az),m=l>140?140/l:1;E.la.x=lerp(E.la.x,ax*m,.4);E.la.y=lerp(E.la.y,ay*m,.4);E.la.z=lerp(E.la.z,az*m,.4);E.lv.copy(_ea);E.lp.copy(gp)}
 const cy=cos(E.g.rotation.y),sy=sin(E.g.rotation.y),fx=-(E.la.x*cy-E.la.z*sy),fz=-(E.la.x*sy+E.la.z*cy),fy=-E.la.y;
 const rear=p.rear||0,sq=p.squash||0;E.sq??=[0,0];if(sq>(E.lsq||0)+.2)E.sq[1]-=5.4*sq;E.lsq=sq;const jq=spr(E.sq,0,p.air?.07:0,210,11,0,dt);E.g.scale.y*=1+clamp(jq,-.34,.2);E.g.scale.x*=1-clamp(jq,-.34,.2)*.55;E.g.scale.z*=1-clamp(jq,-.34,.2)*.45;
 const bob=abs(sin(g))*.13*(1-gl)+gl*(.24*(.5+.5*sin(g+.9))),pt=sin(g*2+.6)*.035*(1-gl)+gl*.13*sin(g-.35);
 B.body.position.set(sin(g)*.05*run*(1-gl),b0[1]+bob*run+rear*.85,b0[2]);
 B.body.rotation.set(p.pit+pt*run-rear*.62,sin(g)*.03*run,st*.13*min(1,s)+sin(g)*.045*run*(1-gl)+(p.dance?.16*sin(t*13):0));if(p.tum)B.body.rotation.x-=p.tum;if(p.flop)B.body.rotation.x+=p.flop*.35;
 const A=p.air?.3:(.60+.22*gl)*run,at_=p.airT||0;
 for(const [n,o,o2] of LEGS){const a=g+lerp(o,o2,gl)*2*PI,f=n[0]=='f',h=B[n+'0'],k=B[n+'1'],q=B[n+'2'];const sw=max(0,cos(a)),pd=p.air?.35*sin(t*(p.flop?0:15)+o*9):0;
  h.rotation.x=p.flop?(f?-1.35:1.25):p.air?(f?-.62:.42)+pd:-sin(a)*A*(f?1:.92)+(rear&&f?-.7*rear+.4*sin(t*11+o*9)*rear:0)+(!f&&rear?rear*.62:0)-(f?0:.04);
  k.rotation.x=p.flop?.12:p.air?(f?1.05:.8)+pd*.6:sw*(f?1.2:.95)*run*(1+.25*gl)+(rear&&f?1.0*rear:0)+(p.dance?max(0,sin(t*13+o*6.28))*.6:0);q.rotation.x=p.flop?-.2:p.air?.45:sw*.5*run-max(0,-cos(a))*.1*run;h.rotation.z=p.dance?.12*sin(t*13):p.flop?(n[1]=='L'?.5:-.5):0}
 B.neck.rotation.set(sin(g*2+1)*.05*run-gl*.10*sin(g-.9)-(p.up||0)*.16-B.body.rotation.x*.45*(p.tum?0:1),-st*.18,0);
 B.head.rotation.set(sin(g*2)*.05*run-gl*.08*sin(g-1.3)-(p.up||0)*.2+id*sin(t*.9)*.03+(p.shakeH||0)*.1*sin(t*21),-st*.24+id*sin(t*.55)*.14+(p.shakeH||0)*.38*sin(t*15),(p.dance?.2*sin(t*13+1):0)-st*.06);
 E.er??=[0,0,0,0];const fl=.28+.26*sin(g*2)*run*(1-gl*.5)+id*.34*(.5+.5*sin(t*1.9))+(p.boost?.30:0)+(p.up||0)*.3+(p.shakeH?.3*sin(t*24):0)-(p.air?-.55-.35*sin(t*19):0);
 const eL=clamp(spr(E.er,0,fl,120,8,fz*2.0-fx*1.3-fy*.8,dt),-.35,1.65),eR=clamp(spr(E.er,2,fl,120,8,fz*2.0+fx*1.3-fy*.8,dt),-.35,1.65);
 B.earL.rotation.set(0,-eL,.10*sin(g*2+1)*run+clamp(E.er[1]*.02,-.2,.2));B.earR.rotation.set(0,eR,-.10*sin(g*2+1)*run-clamp(E.er[3]*.02,-.2,.2));
 const th_=p.throwing||0,wt=p.thr??9,wu=smooth(0,.08,wt)*smooth(.5,.16,wt),up=max(p.up||0,th_>0&&th_<.75?1:0)*(p.carry||p.reach?.0:1),gr=max(p.grab||0,th_>.75?1:0),sp=p.spray||0,re=p.reach||0,ca=(p.carry||0)*(1-re),S_=max(up,gr,sp,re,ca,wu);
 E.tk??=new Float32Array(36);const stf=lerp(1,2.6,S_);
 for(let i=0;i<9;i++){const k=i/8,b=B['t'+i];
  let x=(i<3?-.05:i<6?.0:-.13)+.085*sin(g*2-i*.62)*run*(1-gl)+gl*(.10*sin(g-i*.4)-(i<4?.10:-.02))+id*.055*sin(t*1.25-i*.5);
  x=lerp(x,TK.up[i],up);x=lerp(x,TK.gr[i],gr);x=lerp(x,TK.sp[i],sp);x=lerp(x,TK.ca[i]+.02*sin(g*2-i),ca);x=lerp(x,TK.re[i],re);if(wt<.6){const u=wt<.08?1:0;x=lerp(x,u?TK.ca[i]-.12:TK.th[i],smooth(.6,.22,wt))}
  if(p.yum)x+=(i<3?-.1:.62)*p.yum;const z=(1-max(gr,re)*.8)*(st*.10+sin(g-i*.55)*.06*run+id*.06*sin(t*.7-i*.4));
  const K_=lerp(210,58,k)*stf,C_=lerp(15,6.5,k)*sqrt(stf),lg=(1-S_*.75)*(.25+.9*k);
  b.rotation.set(clamp(spr(E.tk,i*4,x,K_,C_,(-fz*1.0-fy*.12)*lg,dt),x-.75,x+.75),0,clamp(spr(E.tk,i*4+2,z,K_,C_,fx*1.15*lg,dt),z-.6,z+.6))}
 E.tl??=new Float32Array(12);for(let i=0;i<3;i++){const x=(i?-.12:.3)+(.38*run+.35*gl)*(i?.35:1)+.08*sin(g*2-i)+(p.air?.5:0)+(p.scare?.8:0),z=(.2+.12*i)*sin(g+1-i*.7)*run+id*(.14+.08*i)*sin(t*1.7-i*.8);B['tl'+i].rotation.set(clamp(spr(E.tl,i*4,x,90-i*22,5,(fz*.9+fy*.8)*(1+i*.5),dt),-1.2,2),0,clamp(spr(E.tl,i*4+2,z,90-i*22,5,fx*1.1*(1+i*.5),dt),-1.3,1.3))}
 rideAct(E,p,dt);
}
/* camels walk */
function camel(tint){const m=tintMat();m.userData.tint.value.set(tint);const c=skinned('camel',[0],m);c.g.scale.setScalar(1.22);c.walk=(t,go=1)=>{const B=c.B;for(const [n,o] of [['fL',0],['bL',.12],['fR',.5],['bR',.62]]){const a=t*4+o*6.28;B[n+'0'].rotation.x=-sin(a)*.38*go;B[n+'1'].rotation.x=max(0,cos(a))*.75*go}B.neck.rotation.x=.08*sin(t*4)*go;B.head.rotation.x=-.08*sin(t*4)*go+.05*sin(t);B.body.rotation.z=.03*sin(t*4)*go};return c}
const beast=(n,tint,l=0)=>{const m=tintMat();if(tint)m.userData.tint.value.set(tint);const k=new T.Mesh(geo(n,l),m);k.castShadow=k.receiveShadow=true;return k};
