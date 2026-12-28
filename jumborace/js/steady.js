/* Two busy thumbs must never zoom or slide the page on a phone */
(()=>{
 const m=document.querySelector('meta[name=viewport]'),base='width=device-width,initial-scale=1,viewport-fit=cover',lock=base+',minimum-scale=1,maximum-scale=1,user-scalable=no',v=window.visualViewport;
 if(!matchMedia('(pointer:coarse)').matches&&!('ontouchstart' in window))return;
 if(m)m.content=lock;const no=e=>{if(e.cancelable)e.preventDefault()},o={passive:false,capture:true},typing=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
 for(const n of ['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(n,no,o);
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||e.scale!==undefined&&e.scale!==1)no(e)},o);
 /* the riding controls answer to pointer events only, so the browser gets no taps to read a zoom into */
 document.addEventListener('touchstart',e=>{const x=e.touches[0]?.clientX;if(e.target.closest?.('#pl,#touch')||(x<26||x>innerWidth-26)&&e.target.closest?.('#hud,#c'))no(e)},o);
 let last=0;document.addEventListener('touchend',e=>{const d=e.timeStamp-last;last=e.timeStamp;if(d<320&&!e.target.closest?.('input,button,a,label,canvas'))no(e)},o);
 /* and if it happens anyway, go straight back */
 let k=0;const fix=()=>{if(v&&v.scale>1.01&&m){m.content=base+`,minimum-scale=1,maximum-scale=${1+(++k%9+1)*1e-4},user-scalable=no`;setTimeout(()=>m.content=lock,60)}if(!typing()&&(scrollX||scrollY))scrollTo(0,0)};
 v?.addEventListener('resize',fix);v?.addEventListener('scroll',fix);addEventListener('orientationchange',()=>setTimeout(fix,250));setInterval(fix,900);
})();
