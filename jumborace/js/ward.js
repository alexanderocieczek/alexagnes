/* Outfits, coins and daily tasks. Everything is kept on this device. */
const WARD=(()=>{
 const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,...o}),G_=a=>{const g=new T.Group();for(const [geo,m,p=[0,0,0],r=[0,0,0],s=1] of a){const e=new T.Mesh(geo,m);e.position.set(...p);e.rotation.set(...r);typeof s=='number'?e.scale.setScalar(s):e.scale.set(...s);e.castShadow=true;g.add(e)}return g};
 const cy=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),sp=(r)=>new T.SphereGeometry(r,22,16),to=(r,t)=>new T.TorusGeometry(r,t,10,30),co=(r,h,n=22)=>new T.ConeGeometry(r,h,n),gold=()=>goldM();
 const heart=()=>{const s=new T.Shape();s.moveTo(0,-.2);s.bezierCurveTo(-.34,.06,-.2,.3,0,.12);s.bezierCurveTo(.2,.3,.34,.06,0,-.2);return new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2})};
 const glasses=(lens,fr,shape)=>{const g=new T.Group();for(const s of [-1,1]){const l=new T.Mesh(shape(),new T.MeshPhysicalMaterial({color:lens,roughness:.06,clearcoat:1,metalness:.2}));l.position.set(s*.5,2.97,2.40);l.rotation.y=s*.62;l.castShadow=true;g.add(l);const a=new T.Mesh(new T.BoxGeometry(.05,.07,.75),std(fr));a.position.set(s*.74,3.0,2.02);a.rotation.y=s*.16;g.add(a)}const b=new T.Mesh(new T.BoxGeometry(.5,.07,.06),std(fr));b.position.set(0,3.03,2.60);g.add(b);return g};
 const L=[
  {id:'cone',s:'hat',n:'Party hat',c:60,m:()=>G_([[co(.17,.42),std('#ff4a8a'),[0,.62,0]],[to(.165,.025),std('#ffe08a'),[0,.42,0],[PI/2,0,0]],[sp(.06),std('#ffe08a'),[0,.85,0]],...[0,1,2,3,4].map(i=>[sp(.028),std('#4ae0c0'),[cos(i*2.5)*(.13-i*.018),.5+i*.055,sin(i*2.5)*(.13-i*.018)]])])},
  {id:'top',s:'hat',n:'Top hat',c:140,m:()=>G_([[cy(.19,.17,.36),std('#1d1420',{roughness:.35}),[0,.62,0]],[cy(.32,.32,.03),std('#1d1420',{roughness:.35}),[0,.44,0]],[cy(.183,.178,.07),std('#e0205c'),[0,.5,0]]])},
  {id:'prop',s:'hat',n:'Propeller cap',c:220,m:()=>{const g=G_([[new T.SphereGeometry(.235,20,12,0,6.3,0,PI/2),std('#ffc531'),[0,.4,0]],[cy(.02,.02,.14),std('#777'),[0,.68,0]]]),p=G_([[new T.BoxGeometry(.62,.02,.09),std('#e0205c'),[0,0,0],[.25,0,0]]]);p.position.y=.75;p.name='spin';g.add(p);return g}},
  {id:'crown',s:'hat',n:'Crown',c:600,m:()=>G_([[cy(.23,.2,.16,20),gold(),[0,.5,0]],...[0,1,2,3,4,5,6].map(i=>[co(.06,.2,8),gold(),[cos(i*.9)*.21,.65,sin(i*.9)*.21]]),...[0,1,2,3,4,5,6].map(i=>[sp(.032),std(['#e0205c','#19a07a','#3a62f0'][i%3],{roughness:.15}),[cos(i*.9+.45)*.225,.5,sin(i*.9+.45)*.225]])])},
  {id:'shades',s:'eyes',n:'Sunglasses',c:80,m:()=>glasses('#120c14','#1a1218',()=>new T.SphereGeometry(.3,22,14).scale(1,.78,.22))},
  {id:'hearts',s:'eyes',n:'Heart glasses',c:180,m:()=>glasses('#e0205c','#ffd23c',()=>heart().scale(1.35,1.35,1))},
  {id:'flower',s:'top',n:'Big flower',c:100,m:()=>G_([[sp(.2),std('#ffb01a'),[.34,3.78,1.95]],...[...Array(9)].map((_,i)=>[sp(.24),std('#ff4a8a'),[.34+cos(i*.698)*.36,3.76+sin(i*.698)*.30,1.95+.05],[0,0,i*.698],[1,.55,.35]])])},
  {id:'horn',s:'top',n:'Unicorn horn',c:260,m:()=>{const g=G_([[co(.16,1.15,16),std('#fff3d8',{roughness:.3,metalness:.1}),[0,4.12,2.2],[.42,0,0]]]);for(let i=0;i<6;i++){const t=new T.Mesh(to(.15-.022*i,.022),gold());t.position.set(0,3.66+i*.15,2.0+i*.068);t.rotation.set(PI/2+.42,0,0);g.add(t)}return g}},
  {id:'antlers',s:'top',n:'Antlers',c:300,m:()=>{const g=new T.Group(),m=std('#8a5a34');for(const s of [-1,1])for(const [x,y,l,a] of [[.35,3.95,.9,.5],[.72,4.35,.7,-.1],[.62,4.15,.5,1.3],[.9,4.55,.4,.9]]){const c=new T.Mesh(new T.CapsuleGeometry(.055,l,4,10),m);c.position.set(s*x,y,1.75);c.rotation.z=-s*a;c.castShadow=true;g.add(c)}return g}},
  {id:'disco',s:'top',n:'Mirror ball',c:450,m:()=>{const b=new T.Mesh(new T.IcosahedronGeometry(.5,3),new T.MeshStandardMaterial({color:'#f2f6ff',metalness:1,roughness:.12,flatShading:true}));b.position.set(0,4.45,1.75);b.name='spin';b.castShadow=true;const g=G_([[cy(.03,.03,.5),gold(),[0,3.85,1.75]]]);g.add(b);return g}},
  {id:'mango',s:'cloth',n:'Mango cloth',c:70,k:['#f08a10','#c8142d','#0f8f8a']},
  {id:'peacock',s:'cloth',n:'Peacock cloth',c:150,k:['#0a5fa8','#0fa08a','#ffc531']},
  {id:'noir',s:'cloth',n:'Midnight cloth',c:240,k:['#17122a','#c9a04a','#f7f0e0']},
  {id:'candy',s:'cloth',n:'Candy cloth',c:240,k:['#ff7ab0','#7ad8e8','#fff1d6']},
  {id:'pink',s:'coat',n:'Pink elephant',c:350,t:'#ffb8d2',bright:2.1},
  {id:'blue',s:'coat',n:'Blue elephant',c:350,t:'#a9cbff',bright:1.9},
  {id:'gold',s:'coat',n:'Golden elephant',c:900,t:'#ffcf6a',gold:1,bright:2.3},
  {id:'fish',s:'stick',n:'A large fish',c:90,m:()=>{const g=G_([[sp(.2),std('#7ab0c8',{metalness:.5,roughness:.25}),[0,-.9,0],[0,0,0],[.55,2.3,.95]],[co(.2,.34,4),std('#5a90b0',{metalness:.4,roughness:.3}),[0,-1.46,0],[0,0,0],[.35,1,1.2]],[sp(.035),std('#111'),[.1,-.62,.07]],[sp(.035),std('#111'),[-.1,-.62,.07]]]);return g}},
  {id:'spoon',s:'stick',n:'Feather duster',c:120,m:()=>G_([[cy(.028,.034,.9,10),std('#b5804a'),[0,-.42,0]],...[...Array(26)].map((_,i)=>[sp(.12),std(['#ff5fa2','#ffc53a','#ff8a5c'][i%3],{roughness:.95}),[Math.sin(i*2.4)*.15,-.88-i*.028,Math.cos(i*2.4)*.15],[Math.cos(i*2.4)*.5,0,-Math.sin(i*2.4)*.5],[.62,1.35,.62]])])},
  {id:'brolly',s:'stick',n:'Umbrella',c:200,m:()=>G_([[cy(.02,.02,1.4,8),std('#5a3018'),[0,-.6,0]],...[...Array(8)].map((_,i)=>[new T.CylinderGeometry(.03,.62,.32,1,1,true,i*PI/4,PI/4+.02),std(i%2?'#fff1d6':'#e0205c',{side:T.DoubleSide}),[0,-1.3,0],[PI,0,0]])])},
  {id:'petals',s:'trail',n:'Petal trail',c:90},{id:'bubbles',s:'trail',n:'Bubble trail',c:160},{id:'sparks',s:'trail',n:'Spark trail',c:240},{id:'holi',s:'trail',n:'Holi trail',c:320}];
 const by=Object.fromEntries(L.map(i=>[i.id,i])),SL_={hat:'Rider hat',eyes:'Glasses',top:'On the head',cloth:'Cloth',coat:'Skin',stick:'Tickler',trail:'Trail'};
 let own=store.get('own',[]),on=store.get('on',{}),coins=store.get('coins',0),tries=null,tT=0;
 const cur=()=>({...on,...(tries||{})});
 /* the look as a short code, so friends can see it */
 const code=()=>Object.values(on).filter(k=>by[k]).join('.'),fromCode=c=>{const o={};for(const k of String(c||'').slice(0,90).split('.'))if(by[k])o[by[k].s]=k;return o};
 const paint=(o,w)=>{const c=by[w.cloth],s=by[w.coat];return {...o,...(c?{cloth:c.k[0],trim:c.k[1],turban:c.k[2]}:{}),...(s?{skin:s.t,shine:s.gold,bright:s.bright}:{})}};
 function dress(m,w){
  for(const g of m.wear||[])g.parent?.remove(g);m.wear=[];m.spin=[];const put=(g,b,B)=>{const r=B[b].userData.r;g.position.set(-r[0],-r[1],-r[2]);B[b].add(g);m.wear.push(g);g.traverse(o=>{if(o.name=='spin')m.spin.push(o)})};
  if(by[w.hat]){const g=by[w.hat].m();m.R.hat.add(g);m.wear.push(g);g.traverse(o=>{if(o.name=='spin')m.spin.push(o)})}
  for(const s of ['eyes','top'])if(by[w[s]])put(by[w[s]].m(),'head',m.B);
  for(const [st,k] of [[m.stick,1],[m.stick2,1.15]]){const it=by[w.stick];st.geometry=it?EMPTY:stickG;st.quill.visible=!it;if(it){const g=it.m();g.scale.setScalar(k);st.add(g);m.wear.push(g)}}
  m.look=JSON.stringify(w)}
 const EMPTY=new T.BufferGeometry();EMPTY.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3));
 function trail(e,k,dt){if(!k||e.v<9||e.air&&k!='sparks')return;const x=e.x-sin(e.th)*2,z=e.z-cos(e.th)*2,y=e.y+1;if(k=='petals'&&random()<.7)FX.emit(PETAL,x+rd(1.4),y+random()*2,z+rd(1.4),rd(2),1+random()*2,rd(2),.17,0,2.2,random()<.5?'#ff4a8a':'#ffb01a',1,2.5,1);if(k=='bubbles'&&random()<.5)FX.emit(DROP,x+rd(1.2),y+random()*2,z+rd(1.2),rd(1),1.4+random(),rd(1),.16+random()*.22,.3,2.2,'#bfe8f4',.5,-.6,.8);if(k=='sparks')for(let i=0;i<2;i++)FX.emit(GLOW,x+rd(1),e.y+.4,z+rd(1),rd(3),2+random()*4,rd(3),.32,-.6,.6,i?'#ffd23c':'#ff7a2a',1,9);if(k=='holi'&&random()<.8)FX.emit(SMOKE,x+rd(.8),y,z+rd(.8),rd(1.5),1+random(),rd(1.5),.8,2.4,1.5,CLR[floor(tNow*3)%6],.6)}
 /* rider hat travels with the rider */
 function fly(){for(const g of flyM.hat||[])g.parent?.remove(g);flyM.hat=[];const w=me.w||{};if(by[w.hat]){const g=by[w.hat].m();flyM.hat3.add(g);flyM.hat.push(g)}}
 const save=()=>{store.set('own',own);store.set('on',on);store.set('coins',coins)};
 function earn(n){coins+=round(n);save();coinUp()}
 const coinUp=()=>{for(const e of document.querySelectorAll('.coins'))e.textContent=coins.toLocaleString('en-US')};
 /* the first tap only tries it on, a second one buys it */
 const trying=id=>tries&&tries[by[id].s]==id;
 function tap(id){const it=by[id],sure=trying(id);if(sure&&coins>=it.c&&performance.now()-tT<350)return;tries=null;if(own.includes(id)){on[it.s]=on[it.s]==id?undefined:id;save();said('')}else if(sure&&coins>=it.c){coins-=it.c;own.push(id);on[it.s]=id;save();coinUp();said(it.n+' is yours');[660,880,1320].forEach((f,i)=>tone(f,f*1.01,.16,.2,'triangle',i*.07))}else{tries={[it.s]:id};tT=performance.now();said(coins>=it.c?`Trying it on. Tap again to buy it for ${it.c} coins`:`Trying it on. ${it.c-coins} more coins to keep it`)}lineup();draw()}
 const said=s=>$('wsay').textContent=s;
 function draw(){coinUp();const w=cur();$('ward').innerHTML=Object.entries(SL_).map(([s,n])=>`<div class="wr"><h3>${n}</h3><div>${L.filter(i=>i.s==s).map(i=>`<button class="it${own.includes(i.id)?' own':''}" data-i="${i.id}" aria-pressed="${w[s]==i.id}">${i.n}${own.includes(i.id)?'':`<b>${trying(i.id)&&coins>=i.c?`Buy for ${i.c} coins`:i.c}</b>`}</button>`).join('')}</div></div>`).join('')}
 return {L,by,cur,code,fromCode,paint,dress,trail,fly,earn,tap,draw,coinUp,get coins(){return coins},set coins(v){coins=v},own,save,calm(){tries=null;tryE=-1},said}
})();

/* ---------- three small tasks a day ---------- */
const DAY=floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const TASKS=[['bits',250,n=>`Break ${n} things in one round`],['bill',1000000,n=>`Run up a bill of ${money(n)}`],['dist',140,n=>`Throw your rider ${n} m`],['goals',2,n=>`Score ${n} goals in one match`],['pass',3,n=>`Pass the firework ${n} times`],['tan',1,()=>'Make your elephant tickle back'],['trick',2,n=>`Do ${n} air spins in one round`],['perf',4,n=>`Land ${n} perfect tickles in a row`],['win',1,()=>'Come first in any round'],['com',5,n=>`Reach damage ×${n}`],['mela',1,()=>'Finish a full mela']];
const today=(()=>{const r=rng(DAY),s=store.get('tasks',{});if(s.d==DAY)return s;const l=[...TASKS.keys()],o=[];while(o.length<3)o.push(l.splice(floor(r()*l.length),1)[0]);return {d:DAY,l:o,k:[0,0,0]}})();
function taskCheck(v){const out=[];today.l.forEach((i,j)=>{const [k,n,f]=TASKS[i];if(!today.k[j]&&(v[k]||0)>=n){today.k[j]=1;out.push(f(n))}});if(out.length){store.set('tasks',today);WARD.earn(80*out.length)}return out}
const taskList=()=>today.l.map((i,j)=>`<li class="${today.k[j]?'ok':''}">${TASKS[i][2](TASKS[i][1])}</li>`).join('');
