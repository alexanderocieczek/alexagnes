/* The device that does the hard work for a TV: the game runs in a hidden 1280 by 720 frame, the picture goes to the TV */
const RUN=window.RUN=(()=>{
 let f=null,code='',cb=null;const base=location.pathname+location.search;
 const fit=()=>{if(!f)return;const k=Math.min(innerWidth/1280,innerHeight/720);f.style.transform=`translate(${(innerWidth-1280*k)/2}px,${(innerHeight-720*k)/2}px) scale(${k})`};addEventListener('resize',fit);
 function start(c,o={}){stop();code=c;cb=o.note;f=document.createElement('iframe');f.id='gf';f.allow='autoplay; screen-wake-lock';f.setAttribute('title','The game');f.style.cssText='position:fixed;left:0;top:0;width:1280px;height:720px;border:0;transform-origin:0 0;z-index:0;background:#2a0818';f.src=base+(base.includes('?')?'&':'?')+'big#big-'+c;document.body.prepend(f);fit()}
 function stop(){f?.remove();f=null}
 /* a tap anywhere here may switch the sound on in there */
 const wake=()=>{try{f?.contentWindow?.audio?.()}catch{}};for(const e of ['pointerdown','pointerup','keydown','touchend'])addEventListener(e,wake,true);
 return {start,stop,wake,note(k,v){cb?.(k,v)},get on(){return !!f},get pct(){try{const b=f.contentDocument.getElementById('bar');return Math.round(100*(new DOMMatrix(getComputedStyle(b).transform).a||0))}catch{return 0}}}
})();
/* on a computer: #run-code fills the window with what the TV shows */
{const m=/^#run-([a-z0-9]{5})$/.exec(location.hash);if(m){document.body.classList.add('runner');const d=document.createElement('div');d.id='rnote';d.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:3;background:#3a0b22e6;color:#fff1d6;font:700 17px/1.35 Mukta,system-ui,sans-serif;padding:10px 20px;border-radius:16px;text-align:center;max-width:92vw';d.textContent='Loading the elephants';document.body.append(d);
 RUN.start(m[1],{note(k,v){d.textContent=k=='on'?'This computer runs the game and the TV shows it. Keep this window open. Click here once for sound on the TV.':v=='ended'||v=='gone'?'The TV closed the game.':'Lost the TV. Check that both are online, then reload this page.';if(k=='on')addEventListener('pointerdown',()=>d.hidden=true,{once:true})}});addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.id=='gf'){RUN.wake()}},0))}}
