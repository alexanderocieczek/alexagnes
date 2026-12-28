/* Today's mela: the same three games for everybody, the best result of the day counts, and a row of days to keep alive */
const DAILY=(()=>{
 const IC={race:'🏁',bill:'💥',far:'🚀',ball:'⚽',bomb:'🧨',roof:'👑'},MD=['🥇','🥈','🥉'],PAY=[40,60,80,100,120,150,200];
 const plan=()=>{const r=rng(DAY+911);r();r();const g=ORDER.slice(),o=[];while(o.length<3){const k=g.splice(floor(r()*g.length),1)[0],l=GM[k].tw.filter(t=>t!='plain'&&!o.some(x=>x[1]==t));o.push([k,l[floor(r()*l.length)],floor(r()*40000)+1])}return o};
 const got=()=>{const s=store.get('dm',null);return s&&s.d==DAY?s:null},row=()=>{const s=store.get('dr',null);return s&&s.d>=DAY-1?s.n:0};
 let log=[],fresh=0,beat=0;
 function start(){audio();log=[];SHOW={n:3,k:0,plan:plan(),pts:{},pk:{},day:1};ghost=null;nextRound()}
 /* after every round */
 const note=p=>{if(SHOW?.day)log[SHOW.k-1]=[mode,p]};
 /* after the third: a better result replaces the old one, the coins for the day come once */
 function done(){fresh=0;const g=got(),p=SHOW.pts[me.id];beat=0;if(g){const t=(g.t||1)+1,b=p>g.p;beat=b?1:-1;store.set('dm',{d:DAY,p:b?p:g.p,r:b?log.slice(0,3):g.r,t,w:b?t:g.w||1});draw();return 0}const n=row()+1,pay=PAY[min(n,7)-1];store.set('dm',{d:DAY,p,r:log.slice(0,3),t:1,w:1});store.set('dr',{d:DAY,n});WARD.earn(pay);fresh=pay;draw();return pay}
 const names=()=>plan().map(x=>GM[x[0]].n.replace(/^The race$/,'A race').replace(/^King of/,'King of')).join(', ');
 function text(){const s=got();if(!s)return '';const d=new Date(),n=row();return `Jumbo Grand Prix, ${d.getDate()} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]}: ${s.p} points${s.w>1?` on try ${s.w}`:''} 🐘\n${s.r.map(([m,p])=>(IC[m]||'')+(MD[p]||ord(p+1))).join('  ')}${n>1?`\n🔥 ${n} days in a row`:''}\n${SHARE}`}
 async function share(b){const t=text(),w=b.textContent;if(!t)return;if(isTouch&&navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name=='AbortError')return}}try{await navigator.clipboard.writeText(t);b.textContent='Copied. Now paste it'}catch{$('link').value=t;show('linkb',true);$('link').focus();$('link').select();b.textContent='Copy the text below'}setTimeout(()=>b.textContent=w,3000)}
 function draw(){const s=got(),n=row();$('dyT').textContent=s?`Today's mela: ${s.p} points`:"Today's mela";$('dyS').textContent=s?`${n>1?n+' days in a row. ':''}Beat it today, new games tomorrow`:n?`${n} ${n==1?'day':'days'} in a row. Ride today to keep it going`:`${names()}. New every day`}
 /* what to save up for, so there is always a next thing */
 function goal(){const l=[...WARD.L.map(i=>({n:i.n,c:i.c,k:i.id})),...STABLE.map((e,i)=>({n:e.n,c:e.c,k:'e'+i}))].filter(i=>i.c&&!WARD.own.includes(i.k)).sort((a,b)=>a.c-b.c),c=WARD.coins,can=l.filter(i=>i.c<=c).pop(),nx=l.find(i=>i.c>c);return can?{n:can.n,c:can.c,u:1,can:1}:nx?{n:nx.n,c:nx.c,u:c/nx.c}:null}
 function goalUp(on){const g=on&&!NET.on&&!PADS.on?goal():null;show('goal',!!g);if(!g)return;$('gT').textContent=g.can?`You can buy: ${g.n}`:`${g.n}: ${WARD.coins} of ${g.c} coins`;$('gB').style.transform=`scaleX(${min(1,g.u).toFixed(3)})`;const t=today.l.findIndex((_,j)=>!today.k[j]);$('gD').textContent=t<0?'All three tasks of today are done':'+80: '+TASKS[today.l[t]][2](TASKS[today.l[t]][1])}
 /* a line for the results: did it beat the earlier try of today */
 const said=()=>!SHOW?.day||!beat?'':beat>0?' Your best today.':` Your best today is ${got()?.p}.`;
 return {start,note,done,share,draw,goalUp,text,got,row,plan,said,get fresh(){return fresh}}
})();
