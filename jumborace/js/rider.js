/* The rider is a puppet on springs: every joint is pulled towards a pose and pushed about by how the elephant moves */
const RJ={/* joint: stiffness, damping, weight on inertia, lever */
 pel:[150,15,.10,0,1,0],sp:[130,13,.16,0,1,0],ch:[120,12,.20,0,1,0],nk:[110,11,.20,0,1,0],hd:[95,8.5,.42,0,1,0],mo:[260,9,.55,0,-.3,1],tt:[26,3.4,1.5,0,-1,-.25],
 ra:[150,13,.42,-.7,-.7,0],rf:[120,10,.42,-.5,-.6,.3],rh:[110,9,.4,-.4,-.7,.3],la:[95,10,.55,.7,-.7,0],lf:[80,8.5,.55,.5,-.6,.3],lh:[70,7,.5,.4,-.7,.3],
 rt:[140,14,.22,-.7,-.1,.5],rs:[62,6.5,.55,-.3,-.9,-.2],ro:[70,7,.4,0,-.3,1],lt:[140,14,.22,.7,-.1,.5],ls:[62,6.5,.55,.3,-.9,-.2],lo:[70,7,.4,0,-.3,1]};
const RK=Object.keys(RJ),SKN='#b27d55';
let faceG,scarfN=0;
/* how big a head is: painted, and with a photo */
const HS0=1.38,HS1=1.95;
/* the rider's own cloth-and-skin material: skin can take the colour of a photo */
function skinMat(){const m=tintMat(),f=m.onBeforeCompile;m.userData.skin={value:V(1,1,1)};m.userData.glow={value:0};m.userData.mouth={value:0};m.onBeforeCompile=s=>{f(s);s.uniforms.uS=m.userData.skin;s.uniforms.uG=m.userData.glow;s.uniforms.uM=m.userData.mouth;s.vertexShader=s.vertexShader.replace('attribute float aM;','attribute float aM;uniform vec3 uS;varying float vSk;varying vec3 vHp;').replace('vec3 tt=uT;','vec3 tt=uT;vHp=position;vSk=smoothstep(.17,.07,distance(normalize(color.rgb+.0001),vec3(.892,.411,.183)))*(1.-aM);').replace('mix(.35,1.,color.a);','mix(.35,1.,color.a)*mix(vec3(1.),uS,vSk);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSk;varying vec3 vHp;uniform float uG,uM;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n/* an open photo mouth is a real hole in the head */if(uM>.03&&vHp.z>.06&&abs(vHp.x)<.0602){float hy=.7485-vHp.y;if(hy>-.004&&hy<.074*uM*(1.-pow(abs(vHp.x)/.0602,2.6))+.002)discard;}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vSk*uG;')};m.customProgramCacheKey=()=>'rider';return m}
function mkRider(tint,hero){
 const rm=skinMat(),R=skinned('rider',hero?[0]:[0,1],rm);rm.userData.tint.value.set(tint).multiplyScalar(1.25);R.mat=rm;R.g.scale.setScalar(1.3);R.g.rotation.order='YXZ';
 R.J={};for(const k of RK)R.J[k]={a:[0,0,0],v:[0,0,0],t:[0,0,0]};R.kk=1;R.limp=0;R.o=[0,0,0];R.ov=[0,0,0];R.pp=V();R.pv=V();R.pa=V();R.al=V();R.first=1;R.em=null;R.gest=2+random()*3;R.bl=1+random()*3;R.f={open:0,brow:0,blink:0,gx:0,gy:0};R.hang=0;
 const hr=R.B.hd.userData.r;R.hat=new T.Group();R.hat.position.set(0,.71-hr[1],-.02);R.B.hd.add(R.hat);R.hs=HS0;R.B.hd.scale.setScalar(R.hs);R.hq=0;R.hqv=0;
 /* eyes, brows and a mouth that opens */
 faceG??={e:new T.SphereGeometry(.027,18,14),l:new T.SphereGeometry(.0295,18,10,0,2*PI,0,PI*.52),i:new T.SphereGeometry(.0148,14,10),p:new T.SphereGeometry(.0088,12,8),ir:new T.MeshStandardMaterial({color:'#4a2a16',roughness:.18}),b:new T.CapsuleGeometry(.0095,.05,4,10).rotateZ(PI/2),m:new T.SphereGeometry(.036,18,12),t:new T.SphereGeometry(.022,12,8),w:new T.MeshStandardMaterial({color:'#e9dfcf',roughness:.3}),k:new T.MeshStandardMaterial({color:'#140b08',roughness:.2}),br:new T.MeshStandardMaterial({color:'#1d1410',roughness:.9}),in_:new T.MeshStandardMaterial({color:'#3a0a10',roughness:.8}),tg:new T.MeshStandardMaterial({color:'#a8484a',roughness:.6}),sk:new T.MeshStandardMaterial({color:SKN,roughness:.8})};
 const F=new T.Group(),mk=(g,m,x,y,z)=>{const e=new T.Mesh(g,m);e.position.set(x-hr[0],y-hr[1],z-hr[2]);F.add(e);return e};R.B.hd.add(F);R.face=F;R.ey=[];R.pu=[];R.bw=[];R.ld=[];for(const s of [-1,1]){const e=mk(faceG.e,faceG.w,s*.047,.866,.144),i=new T.Mesh(faceG.i,faceG.ir),p=new T.Mesh(faceG.p,faceG.k);p.position.z=.0082;i.position.z=.0162;i.add(p);e.add(i);e.rotation.y=s*.14;R.ey.push(e);R.pu.push(i);const l=new T.Mesh(faceG.l,faceG.sk);e.add(l);R.ld.push(l);const b=mk(faceG.b,faceG.br,s*.05,.908,.163);b.rotation.y=s*.32;R.bw.push(b)}
 R.mo=mk(faceG.m,faceG.in_,0,.742,.146);const tg=new T.Mesh(faceG.t,faceG.tg);tg.position.set(0,-.014,.018);tg.scale.set(1.1,.6,1);R.mo.add(tg);
 /* scarf */
 {const n=10,g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*6),3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*6),3).setUsage(T.DynamicDrawUsage));for(let i=0;i<n-1;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(I);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:tint,roughness:.75,side:T.DoubleSide}));m.frustumCulled=false;m.castShadow=true;R.sc={m,n,p:Array.from({length:n},()=>V()),q:Array.from({length:n},()=>V()),on:0}}
 return R}
const setJ=(R,k,x,y=0,z=0)=>{const t=R.J[k].t;t[0]=x;t[1]=y;t[2]=z};
const addJ=(R,k,x,y=0,z=0)=>{const t=R.J[k].t;t[0]+=x;t[1]+=y;t[2]+=z};
const AP={ready:[.15,-.22,.08,-1.1,1.15,-.82,-.19,-.09,.16],wind:[-.56,.8,-2.1,-.12,-.06,-.02,.07,.09,.44],hit:[-.54,-.65,-.19,-.51,-.38,.44,-.09,-.16,.26],rope:[-.55,-.34,-.49,-.27,-.23,-.47,0,0,0],tache:[-.66,-.85,.42,-.83,-.99,.72,-.06,-.03,.04],headL:[-1.09,-1.22,1.29,-.25,-.16,.23,0,0,0],fist:[-.85,-.86,.6,-.47,-.35,.5,0,0,0],point:[-.63,-1.42,.58,.1,.12,.09,0,0,0]};
const arm=(R,s,p,k=1)=>{['a','f','h'].forEach((j,i)=>{const t=R.J[s+j].t;for(let q=0;q<3;q++)t[q]=lerp(t[q],p[i*3+q],k)})};
const emote=(e,k,d=1)=>{const R=e?.m?.R;if(R&&(!R.em||R.em.k!=k))R.em={k,t:0,d}};
/* integrate all joints. F is the felt push, in the rider's own frame */
function pupStep(R,F,dt,far){
 const l=R.limp,kk=R.kk*(1-l*.955),cc=1-l*.72,g=1+l*1.4,n=far?1:dt>.02?2:1,h=min(dt,.034)/n;
 for(const k of RK){const [K_,C_,w,dx,dy,dz]=RJ[k],j=R.J[k],a=j.a,v=j.v,t=j.t,W=w*g*(l>.3?1.1:1),tx=(dy*F.z-dz*F.y)*W,ty=(dz*F.x-dx*F.z)*W*.5,tz=(dx*F.y-dy*F.x)*W,lm=l>.3?1.9:k=='tt'?1.5:3.4;
  for(let i=0;i<n;i++){v[0]=(v[0]+(K_*kk*(t[0]-a[0])+tx)*h)/(1+C_*cc*h);v[1]=(v[1]+(K_*kk*(t[1]-a[1])+ty)*h)/(1+C_*cc*h);v[2]=(v[2]+(K_*kk*(t[2]-a[2])+tz)*h)/(1+C_*cc*h);for(let q=0;q<3;q++){v[q]=clamp(v[q],-42,42);a[q]+=v[q]*h;if(a[q]>lm){a[q]=lm;v[q]*=-.3}else if(a[q]<-lm){a[q]=-lm;v[q]*=-.3}}}
  R.B[k].rotation.set(a[0],a[1],a[2])}
}
/* the face: brows, blink, gaze, shout */
function faceStep(R,dt,o,b,gx=0,gy=0){const f=R.f;f.open=damp(f.open,o,16,dt);f.brow=damp(f.brow,b,12,dt);f.gx=damp(f.gx,gx,10,dt);f.gy=damp(f.gy,gy,10,dt);if((R.bl-=dt)<0){R.bl=1.4+random()*3.4;f.blink=1}f.blink=max(0,f.blink-dt*7);
 const c=f.blink>0?1-abs(f.blink-.5)*2:0,op=-.62-.42*max(0,f.brow)+.34*max(0,-f.brow);for(let i=0;i<2;i++){R.ld[i].rotation.x=lerp(op,1.25,c);R.pu[i].position.set(clamp(f.gx,-1,1)*.0085,clamp(f.gy,-1,1)*.007,.0158);const s=i?1:-1;R.bw[i].position.y=.908-.70+.020*max(0,f.brow)-.011*max(0,-f.brow);R.bw[i].rotation.z=-s*(.08+f.brow*.30)}
 R.mo.scale.set(.75+.35*f.open,(.12+1.05*f.open),.7)}
const _rq=new T.Quaternion(),_rq2=new T.Quaternion(),_rv=V(),_rf=V(),_rw=V();
/* scarf: a short rope of points, dragged through the air */
function scarfStep(R,dt,flow,minY){
 const s=R.sc;if(!s.on){scene.add(s.m);s.on=1;s.rst=1}const n=s.n,L=.135*(R.szW||1);R.B.ch.updateWorldMatrix(true,false);const r=R.B.ch.userData.r;_rv.set(.07-r[0],.60-r[1],-.10-r[2]).applyMatrix4(R.B.ch.matrixWorld);
 if(s.rst||s.p[0].distanceToSquared(_rv)>9){for(let i=0;i<n;i++){s.p[i].copy(_rv);s.p[i].y-=i*L*.5;s.p[i].z-=i*L*.4;s.q[i].copy(s.p[i])}s.rst=0}
 const d=min(dt,.034),dr=exp(-3.2*d);if(d>0)for(let i=1;i<n;i++){const p=s.p[i],q=s.q[i],vx=(p.x-q.x)*dr,vy=(p.y-q.y)*dr,vz=(p.z-q.z)*dr;q.copy(p);const w=.35+.65*i/n,f=tNow*9+i*.9+R.g.id;p.x+=vx+(-flow.x*2.2*w+sin(f)*(1.5+abs(flow.x)*.35))*d*d*3;p.y+=vy-(9.5-min(8,hypot(flow.x,flow.z)*.34)-cos(f*1.3)*2.6)*d*d;p.z+=vz+(-flow.z*2.2*w+cos(f*.8)*(1.5+abs(flow.z)*.35))*d*d*3}
 s.p[0].copy(_rv);for(let it=0;it<4;it++)for(let i=1;i<n;i++){const a=s.p[i-1],b=s.p[i];_rw.subVectors(b,a);const l=_rw.length()||1e-4,k=(l-L)/l;if(i==1)b.addScaledVector(_rw,-k);else{a.addScaledVector(_rw,k*.5);b.addScaledVector(_rw,-k*.5)}if(i==1)a.copy(_rv);if(b.y<minY)b.y=minY}
 const P=s.m.geometry.attributes.position,N_=s.m.geometry.attributes.normal,wd=.075*(R.szW||1);for(let i=0;i<n;i++){const a=s.p[max(0,i-1)],b=s.p[min(n-1,i+1)];_rw.subVectors(b,a).normalize();_rf.set(_rw.z,0,-_rw.x);if(_rf.lengthSq()<.01)_rf.set(1,0,0);_rf.normalize();const tw_=.35*sin(tNow*4+i*.7);_rf.y+=tw_;const w=wd*(i==0?.45:1)*(i==n-1?.8:1);P.setXYZ(i*2,s.p[i].x-_rf.x*w,s.p[i].y-_rf.y*w,s.p[i].z-_rf.z*w);P.setXYZ(i*2+1,s.p[i].x+_rf.x*w,s.p[i].y+_rf.y*w,s.p[i].z+_rf.z*w);_rf.cross(_rw).normalize();if(_rf.y<0)_rf.negate();N_.setXYZ(i*2,_rf.x,_rf.y,_rf.z);N_.setXYZ(i*2+1,_rf.x,_rf.y,_rf.z)}P.needsUpdate=N_.needsUpdate=true}
const scarfOff=R=>{if(R.sc.on){scene.remove(R.sc.m);R.sc.on=0}};
/* heads squash and stretch with every bump */
function headPop(R,ay,dt){const d=min(dt,.034);R.hqv+=(clamp(ay*.05,-3.4,3.4)-R.hq*210-R.hqv*9)*d;R.hq=clamp(R.hq+R.hqv*d,-.3,.34);const q=R.hq*.9,s=R.hs;R.B.hd.scale.set(s*(1-q*.45),s*(1+q),s*(1-q*.45))}
/* ---- riding ---- */
function rideAct(E,p,dt){
 const R=E.R,B=E.B,g=p.gait,t=p.t,s=clamp(p.v/25,0,1.7),run=min(1,s*1.5),st=p.st,w=p.whT,far=E.lod==1;dt=min(dt,.05);
 /* what the seat is doing */
 B.body.updateWorldMatrix(true,false);_rv.copy(E.seat).applyMatrix4(B.body.matrixWorld);const sc=B.body.matrixWorld.getMaxScaleOnAxis();R.szW=sc;
 if(R.first||_rv.distanceToSquared(R.pp)>16){R.pp.copy(_rv);R.pv.set(0,0,0);R.pa.set(0,0,0);R.first=0;R.sc.rst=1}
 if(dt>1e-4){_rw.subVectors(_rv,R.pp).divideScalar(dt);_rf.subVectors(_rw,R.pv).divideScalar(dt);const m=_rf.length();if(m>170)_rf.multiplyScalar(170/m);R.pa.lerp(_rf,.45);R.pv.copy(_rw);R.pp.copy(_rv)}
 B.body.matrixWorld.decompose(_rf,_rq,_rw);_rq.invert();R.al.copy(R.pa).applyQuaternion(_rq).divideScalar(max(.6,sc));
 const al=R.al,o=R.o,v=R.ov,grav=24*tw.g;
 /* bouncing in the saddle: he only stays down because of his weight */
 const hold=p.fly>0||R.hang>0?0:1;if(dt>0){v[1]+=(-grav-al.y*.85)*dt;if(o[1]>.22)v[1]-=(o[1]-.22)*190*dt;v[1]*=exp(-1.4*dt);o[1]+=v[1]*dt;if(o[1]<0){o[1]=0;v[1]=abs(v[1])>1.2?-v[1]*.32:0}if(o[1]>.75){o[1]=.75;v[1]=min(0,v[1])}
  v[0]+=(-al.x*.42-95*o[0]-9*v[0])*dt;v[2]+=(-al.z*.34-110*o[2]-10*v[2])*dt;o[0]=clamp(o[0]+v[0]*dt,-.3,.3);o[2]=clamp(o[2]+v[2]*dt,-.3,.3)}
 const G_=R.g;let em=R.em;if(em&&(em.t+=dt)>em.d)em=R.em=null;const id=1-min(1,s*3);
 const lean=clamp(-al.z*.012,-.28,.3),up=o[1];
 /* base: astride, stick hand up, other hand on the rope */
 setJ(R,'pel',.03,0,0);setJ(R,'sp',.07+.10*run+.05*sin(g*2)*run-lean*.4,-st*.10,st*.10);setJ(R,'ch',.05+.08*run+.04*sin(g*2+.6)*run,-st*.14,st*.12+.03*sin(g)*run);setJ(R,'nk',-.05*run,-st*.12,-st*.04);setJ(R,'hd',-.10*run-.05,-st*.42,-st*.12);
 setJ(R,'mo',.0,0,0);setJ(R,'tt',.12,0,0);arm(R,'l',AP.rope);arm(R,'r',AP.ready);
 const kick=p.boost?.34*sin(g*2+.5):.08*sin(g*2)*run;for(const [a,q] of [['l',1],['r',-1]]){setJ(R,a+'t',-.02-up*.9,0,q*(up*.25));setJ(R,a+'s',.05+kick*q*.0+max(0,kick)-up*.6,0,q*-.05);setJ(R,a+'o',-.1+.2*up,0,0)}
 let open=p.boost?.28:0,brow=p.boost?-.35:.1,gx=st*-.8,gy=0;R.kk=1;R.limp=0;
 G_.rotation.set(0,0,0);let px=0,py=0,pz=0;
 if(p.air){const f=min(1,(p.airT||.4)*3);addJ(R,'la',-.5*f,0,.9*f);addJ(R,'lt',-.45*f,0,.1);addJ(R,'rt',-.45*f,0,-.1);addJ(R,'ls',-.5*f+.25*sin(t*17),0,0);addJ(R,'rs',-.5*f+.25*sin(t*17+2),0,0);open=.75;brow=.9;addJ(R,'hd',-.12*f,0,0)}
 /* the tickle: reach back, wriggle the feather on its side, enjoy it */
 if(w<.62&&!(p.fly>0)){const a=smooth(0,.055,w)*(1-smooth(.055,.075,w)),b=smooth(.055,.10,w)*(1-smooth(.42,.62,w)),wq=sin(w*58)*b;R.kk=w<.5?3.2:1.3;
  arm(R,'r',AP.wind,a);arm(R,'r',AP.hit,b);addJ(R,'ch',-.08*a+.10*b,.25*a-.72*b,.08*a);addJ(R,'sp',0,.1*a-.34*b,0);addJ(R,'hd',.05*b,.1*a-.5*b,.1*b);addJ(R,'la',-.25*b,0,.12*b);addJ(R,'ra',0,0,-.10*b+.09*wq);addJ(R,'rf',0,.12*wq,0);addJ(R,'rh',.10*wq,.10*wq,-.12*b+.26*wq);addJ(R,'ch',0,.05*wq,.03*wq);open=max(open,b*.62);brow=.75*b;gx=-.8*b;gy=-.5*b}
 if(p.trick>0){const q=p.trick;G_.rotation.y=q*2*PI;py+=sin(q*PI)*1.0;setJ(R,'la',0,0,2.2);setJ(R,'lf',0,0,.5);setJ(R,'ra',0,0,-2.2);setJ(R,'rf',0,0,-.4);setJ(R,'lt',-.6,0,.35);setJ(R,'rt',-.6,0,-.35);open=1;brow=1}
 if(p.dance){const b=t*13,k=sin(b);setJ(R,'la',-.3,0,1.9+.5*k);setJ(R,'lf',-.5,0,.9+.5*sin(b+1));setJ(R,'lh',0,1.2*k,.4);setJ(R,'ra',-.3,0,-1.9+.5*k);setJ(R,'rf',-.5,0,-.9+.5*sin(b+1));addJ(R,'sp',0,.3*k,.22*k);addJ(R,'ch',-.1,0,-.3*k);addJ(R,'hd',0,0,.28*k);py+=.12*abs(k);open=.6+.2*k;brow=.7}
 if(p.joy){const b=t*9;setJ(R,'la',-.25,0,2.0+.4*sin(b));setJ(R,'lf',-.35,0,.5+.4*sin(b*1.0+.8));setJ(R,'ra',-.25,0,-2.0+.4*sin(b+2));setJ(R,'rf',-.35,0,-.5+.4*sin(b+2.8));addJ(R,'ch',-.16,.22*sin(b*.5),0);addJ(R,'hd',-.18,.2*sin(b*.5+.6),.08*sin(b));py+=.16*abs(sin(b));open=.9;brow=.8;R.kk=1.2}
 if(p.scare>0){const k=min(1,p.scare);arm(R,'l',AP.headL);addJ(R,'ch',.28*k,0,.05*sin(t*31));addJ(R,'hd',.25*k,.3*sin(t*5),.08*sin(t*33));open=.7;brow=1;gy=.9}
 if(p.shakeH>0||p.grab>.2&&!(p.fly>0)){arm(R,'l',AP.headL);addJ(R,'lf',.3*sin(t*23),0,0);addJ(R,'hd',-.1,.3*sin(t*19),0);open=.8;brow=1}
 if(em&&!(p.fly>0)){const u=em.t/em.d,k=smooth(0,.18,u)*smooth(1,.82,u);if(em.k=='laugh'){addJ(R,'ch',-.22*k,0,0);addJ(R,'hd',-.35*k+.12*sin(t*24)*k,0,0);addJ(R,'sp',.07*sin(t*24)*k,0,0);open=.95;brow=.5}
  if(em.k=='fist'){arm(R,'l',AP.fist,k);addJ(R,'lf',.45*sin(t*17)*k,0,0);addJ(R,'ch',.14*k,.3*k,0);addJ(R,'hd',.1,.35*k,0);open=.6+.3*sin(t*17);brow=-1}
  if(em.k=='wave'){setJ(R,'la',-.4*k-.3,0,2.2*k-.3);setJ(R,'lf',-.3,0,.55*sin(t*10)*k+.3);addJ(R,'hd',0,.35*k,.08);open=.45;brow=.6}
  if(em.k=='tache'){arm(R,'l',AP.tache,k);addJ(R,'lh',.25*sin(t*9)*k,0,.2*cos(t*9)*k);addJ(R,'hd',.03,.14*k,.06*k);setJ(R,'mo',.0,0,.12*sin(t*9)*k);brow=.35;gx=.6}
  if(em.k=='ouch'){addJ(R,'ch',.3*k,0,.2*sin(t*20)*k);addJ(R,'hd',.2*k,0,.35*sin(t*20)*k);open=.7;brow=-.8}
  if(em.k=='look'){addJ(R,'ch',0,.45*k,0);addJ(R,'nk',0,.3*k,0);addJ(R,'hd',0,.75*k,0);gx=.8}
  if(em.k=='point'){arm(R,'l',AP.point,k);addJ(R,'hd',-.05,.1,0);open=.7;brow=-.2}}
 else if(id>.6&&!p.fly&&(R.gest-=dt)<0){R.gest=3.5+random()*5;R.em={k:['tache','look','wave','tache','laugh'][floor(random()*5)],t:0,d:1.7+random()*.8}}
 if(id>.3&&!em)addJ(R,'hd',.03*sin(t*1.1),.28*sin(t*.55)*id,0),addJ(R,'ch',.025*sin(t*1.7),0,0);
 /* knocked half off, hanging on, climbing back */
 if(R.hang>0){R.hang=max(0,R.hang-dt);const q=R.side||1,u=1-R.hang/1.25,k=smooth(0,.16,u)*smooth(1,.72,u);px+=q*.92*k;py+=-1.02*k;G_.rotation.z=-q*1.0*k;setJ(R,'la',-.4,0,q>0?.4:2.5);setJ(R,'lf',-.3,0,.2);setJ(R,'ra',-.4,0,q>0?-2.5:-.4);setJ(R,'rf',-.3,0,-.2);const f=sin(t*15);setJ(R,'lt',.45+.5*f,0,-.35);setJ(R,'rt',.45-.5*f,0,.35);setJ(R,'ls',.4+.6*f,0,0);setJ(R,'rs',.4-.6*f,0,0);open=1;brow=1;gy=.6;R.kk=.8}
 /* whacked by his own elephant: limp and airborne */
 const F=_rf.copy(al).multiplyScalar(-1);if(p.fly>0){const q=1-p.fly,y=sin(q*PI);px+=y*.75;py+=y*6.2;pz-=y*1.9;G_.rotation.set(-q*PI*4-.0,q*2.2,.5*y);R.limp=smooth(0,.05,q)*smooth(1,.86,q);F.set(sin(t*13)*34,-20+sin(t*9)*30,cos(t*11)*34);open=1;brow=1}
 G_.position.set(E.seat.x+o[0]+px,E.seat.y+o[1]+py+.03*sin(g*2)*run,E.seat.z+o[2]+pz);
 /* look over the shoulder, all the way */
 const lb=p.lb;if(lb&&lb.k>.01&&!(p.fly>0)&&!(R.hang>0)){const k=lb.k,a=lb.a;addJ(R,'sp',0,a*.13*k,0);addJ(R,'ch',-.03*k,a*.20*k,0);addJ(R,'nk',0,a*.22*k,0);R.J.hd.t[1]=lerp(R.J.hd.t[1],a*.45,k);R.J.hd.t[0]=lerp(R.J.hd.t[0],-.12,k);open=max(open,.42*k);brow=lerp(brow,.6,k)}
 headPop(R,al.y,dt);if(em&&em.k=='laugh')open=.55+.45*sin(t*21);if(p.boost&&open<.5)open=.34+.16*sin(t*17);
 pupStep(R,F,dt,far);if(R.photo)FACE3.pose(R,open,brow,dt);if(!far){if(!R.photo)faceStep(R,dt,open,brow,gx,gy);_rw.copy(R.pv);if(E.g.visible&&G_.visible)scarfStep(R,dt,_rw,E.g.position.y+3.15*sc);else scarfOff(R)}else scarfOff(R)}
/* ---- on his own: thrown, bouncing, sitting up dizzy ---- */
function looseAct(R,o,dt){
 const t=tNow;if(o.down){R.limp=damp(R.limp,.0,3,dt);setJ(R,'pel',0,0,0);setJ(R,'sp',.12,0,.1*sin(t*3));setJ(R,'ch',.12,0,.1*sin(t*3+.5));setJ(R,'hd',.1,.5*sin(t*3.2),.28*sin(t*3.2+1));setJ(R,'la',.25,0,-.1);setJ(R,'lf',-.1,0,0);setJ(R,'ra',-1.2,0,-.8);setJ(R,'rf',-1.4,0,.9);setJ(R,'lt',-.55,-.3,0);setJ(R,'rt',-.55,.3,0);setJ(R,'ls',-1.05,0,0);setJ(R,'rs',-1.05,0,0);faceStep(R,dt,.25,.3,sin(t*5),cos(t*5))}
 else{const fl=o.flap>0?sin(o.flap*38):0,spin=o.spin;R.limp=damp(R.limp,o.hit?1:o.glide?.35:.7,o.hit?30:4,dt);setJ(R,'pel',0,0,0);setJ(R,'sp',-.18,0,0);setJ(R,'ch',-.22,0,o.st*.2);setJ(R,'nk',-.25,0,0);setJ(R,'hd',-.45,-o.st*.3,0);setJ(R,'la',-.2,.2,1.5+.35*sin(t*19)+fl*.9);setJ(R,'lf',-.1,0,.25+.3*sin(t*21));setJ(R,'ra',-.2,-.2,-1.5-.35*sin(t*20+1)-fl*.9);setJ(R,'rf',-.1,0,-.25-.3*sin(t*22));setJ(R,'lt',.75+.3*sin(t*14),0,-.3);setJ(R,'rt',.75-.3*sin(t*14),0,.3);setJ(R,'ls',.5+.4*sin(t*15),0,0);setJ(R,'rs',.5-.4*sin(t*15),0,0);faceStep(R,dt,1,o.hit?-.6:1,0,0)}
 if(R.photo)FACE3.pose(R,o.down?.15+.1*sin(t*3):.85+.15*sin(t*23),o.down?.2:o.hit?-.6:1,dt);pupStep(R,o.F,dt,0)}
