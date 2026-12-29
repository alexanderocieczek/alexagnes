/* All sound is synthesised: dholak, drone, reed lead, elephants */
let AC,out,noise,muted=false,beat=0,nextB=0,windG;
function audio(){
 if(AC){AC.resume();return}
 try{AC=new (window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.gain.value=muted?0:.72;const c=AC.createDynamicsCompressor();out.connect(c);c.connect(window.BIG?audio.tv=AC.createMediaStreamDestination():AC.destination);
 noise=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;
 const w=AC.createBufferSource(),f=AC.createBiquadFilter();windG=AC.createGain();windG.gain.value=0;w.buffer=noise;w.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.7;w.connect(f);f.connect(windG);windG.connect(out);w.start()}catch{AC=null}
}
function tone(f0,f1,d,v=.3,type='sine',t=0,q){if(!AC)return;const w=AC.currentTime+t,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,w);o.frequency.exponentialRampToValueAtTime(max(20,f1),w+d);g.gain.setValueAtTime(.0001,w);g.gain.exponentialRampToValueAtTime(v,w+.006);g.gain.exponentialRampToValueAtTime(.0001,w+d);o.connect(g);if(q){const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=q;g.connect(f);f.connect(out)}else g.connect(out);o.start(w);o.stop(w+d+.02)}
function hiss(d,v,f=1200,type='bandpass',t=0,f1=f){if(!AC)return;const w=AC.currentTime+t,s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=noise;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,w);b.frequency.exponentialRampToValueAtTime(f1,w+d);g.gain.setValueAtTime(v,w);g.gain.exponentialRampToValueAtTime(.0001,w+d);s.connect(b);b.connect(g);g.connect(out);s.start(w,random());s.stop(w+d)}
function trumpet(v=.22,p=1,d=.75){if(!AC)return;p*=tw.vo;const w=AC.currentTime,g=AC.createGain(),f=AC.createBiquadFilter(),l=AC.createOscillator(),lg=AC.createGain();f.type='bandpass';f.frequency.value=1100*p;f.Q.value=.9;l.frequency.value=27;lg.gain.value=28;l.connect(lg);
 for(const k of [1,1.505,2.01]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(250*k*p,w);o.frequency.exponentialRampToValueAtTime(560*k*p,w+d*.28);o.frequency.setValueAtTime(560*k*p,w+d*.55);o.frequency.exponentialRampToValueAtTime(330*k*p,w+d);lg.connect(o.frequency);o.connect(g);o.start(w);o.stop(w+d)}
 g.gain.setValueAtTime(.0001,w);g.gain.exponentialRampToValueAtTime(v,w+.05);g.gain.setValueAtTime(v,w+d*.6);g.gain.exponentialRampToValueAtTime(.0001,w+d);g.connect(f);f.connect(out);l.start(w);l.stop(w+d)}
const cheer=(d=2,v=.12)=>{hiss(d,v,900,'bandpass',0,1500);for(let i=0;i<9;i++)tone(700+random()*700,1100+random()*600,.18,.025,'triangle',random()*d*.6)};
const moo=()=>{tone(170,120,.9,.22,'sawtooth',0,420);tone(172,118,.9,.14,'square',.02,700)};
const smashS=()=>{hiss(.22,.4,2600);hiss(.12,.3,700);for(let i=0;i<4;i++)tone(900+random()*1500,500+random()*600,.07,.09,'triangle',random()*.12)};
/* dholak strokes */
/* a feather: three quick swishes, and somebody very big who giggles */
const tickleS=(v=1)=>{for(let i=0;i<3;i++)hiss(.06,.26*v,2600+i*600,'bandpass',i*.075,5200);for(let i=0;i<4;i++)tone(300+i*46,430+i*62,.06,.15*v,'triangle',.05+i*.078)};
const dha=(t,v=1)=>{tone(74,128,.09,.5*v,'sine',t);tone(128,82,.22,.34*v,'sine',t+.06);na(t,v*.7)},ge=(t,v=1)=>{tone(78,120,.1,.42*v,'sine',t);tone(118,84,.16,.25*v,'sine',t+.07)},na=(t,v=1)=>{tone(392,386,.13,.15*v,'triangle',t);tone(788,780,.07,.07*v,'sine',t);hiss(.018,.12*v,3400,'bandpass',t)},ka=(t,v=1)=>hiss(.035,.15*v,1500,'bandpass',t);
function reed(n,n0,d,t,v){const w=AC.currentTime+t,g=AC.createGain(),f=AC.createBiquadFilter(),l=AC.createOscillator(),lg=AC.createGain(),hz=k=>293.66*2**(k/12);f.type='bandpass';f.frequency.value=1350;f.Q.value=1.1;l.frequency.value=5.6;lg.gain.setValueAtTime(0,w);lg.gain.linearRampToValueAtTime(5,w+min(d,.35));l.connect(lg);
 for(const [k,a] of [[1,1],[1.003,.7],[2,.25]]){const o=AC.createOscillator(),q=AC.createGain();q.gain.value=a;o.type='sawtooth';o.frequency.setValueAtTime(hz(n0)*k,w);o.frequency.exponentialRampToValueAtTime(hz(n)*k,w+min(.09,d*.4));lg.connect(o.frequency);o.connect(q);q.connect(g);o.start(w);o.stop(w+d+.05)}
 g.gain.setValueAtTime(.0001,w);g.gain.exponentialRampToValueAtTime(v,w+.03);g.gain.setValueAtTime(v*.8,w+d*.7);g.gain.exponentialRampToValueAtTime(.0001,w+d+.04);g.connect(f);f.connect(out);l.start(w);l.stop(w+d+.05)}
/* step: [note, slide-from, length in steps]; an original tune in a major scale with flat seventh */
const TUNE={0:[7,5,3],3:[9,9,1],4:[10,9,2],6:[9,10,2],8:[7,9,3],11:[5,5,1],12:[4,5,4],16:[5,4,3],19:[7,7,1],20:[9,7,2],22:[7,9,1],23:[5,7,1],24:[4,5,2],26:[2,4,2],28:[0,2,4],32:[12,10,3],35:[10,12,1],36:[9,10,2],38:[10,9,2],40:[12,10,2],42:[14,12,2],44:[12,14,4],48:[10,12,2],50:[9,10,1],51:[7,9,1],52:[9,7,2],54:[5,7,2],56:[4,5,1],57:[5,4,1],58:[4,5,1],59:[2,4,1],60:[0,2,4]};
function music(fast,on){
 if(!AC||AC.state!='running'||!on)return;const st=60/(fast?148:128)/4;if(nextB<AC.currentTime-.3)nextB=AC.currentTime+.05;
 while(nextB<AC.currentTime+.14){const t=nextB-AC.currentTime,h=beat%16,s=beat%64;
  [dha,,na,ka,ge,na,,na,na,,ka,dha,ge,,na,na][h]?.(t,h%8?.75:1);if(beat%128>95&&h>11)na(t+st*.5,.6);hiss(.03,h%4==2?.055:.022,8200,'highpass',t);
  if(h==0){tone(73.4,73.3,st*15,.11,'sawtooth',t,300);tone(110,110,st*15,.07,'sawtooth',t+st*2,480)}
  if(h%4==2)tone(146.8,146.2,.16,.07,'square',t,600+500*((beat>>2)%3));
  const m=TUNE[s];if(m&&(beat>>6)%3!=2)reed(m[0],m[1],m[2]*st*.94,t,.075);beat++;nextB+=st}
}
