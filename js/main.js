{const tabs=[...document.querySelectorAll('.tabs a')],secs=[...document.querySelectorAll('.panel section')];
const show=id=>{document.querySelectorAll('.panel video').forEach(v=>{if(id!=='home')v.pause()});if(!secs.some(x=>x.id===id))id='home';secs.forEach(x=>x.classList.toggle('on',x.id===id));tabs.forEach(t=>{const on=t.hash==='#'+id;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});document.querySelector('.panel').scrollTop=0;};
tabs.forEach(t=>t.addEventListener('click',e=>{e.preventDefault();show(t.hash.slice(1));history.replaceState(null,'',t.hash);}));
tabs.forEach((t,i)=>t.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(e.key==='Home'||e.key==='End'||k){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+k+tabs.length)%tabs.length;tabs[n].focus();tabs[n].click();}}));
show(location.hash.slice(1));
/* scale content so each column fills the screen exactly */
const wide=matchMedia('(min-width:961px)');
const fit=()=>{const sec=document.querySelector('.panel section.on'),pn=document.querySelector('.panel'),tb=document.querySelector('.tabs');
  if(sec){sec.style.zoom=1;if(wide.matches&&sec.id!=='home'){const room=pn.clientHeight-tb.offsetHeight-parseFloat(getComputedStyle(tb).marginBottom)-parseFloat(getComputedStyle(pn).paddingTop)-parseFloat(getComputedStyle(pn).paddingBottom)-2;let lo=.6,hi=1.25;for(let i=0;i<14;i++){const m=(lo+hi)/2;sec.style.zoom=m;(sec.getBoundingClientRect().height<=room?lo=m:hi=m)}sec.style.zoom=lo;}}
  const hd=document.querySelector('header'),inner=hd.querySelector('.hfit');if(inner){inner.style.zoom=1;if(wide.matches){const room=hd.clientHeight-40;let lo=.6,hi=1.25;for(let i=0;i<14;i++){const m=(lo+hi)/2;inner.style.zoom=m;(inner.getBoundingClientRect().height<=room?lo=m:hi=m)}inner.style.zoom=lo;}}};
tabs.forEach(t=>t.addEventListener('click',()=>requestAnimationFrame(fit)));
addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);addEventListener('load',fit);fit();}
{
  const $=id=>document.getElementById(id);
  const idle=$('idle'), wave=$('wave'), wink=$('wink'), b=$('bubble');
  const clips=[idle,wave,wink];
  // draw the active clip on a canvas, so the browser shows no video overlay buttons (enhance, picture-in-picture)
  const cv=$('cv'), cx=cv.getContext('2d');
  const still=new Image(); still.src='assets/img/avatar_still.png';
  let cur=null, timer=null;
  cx.fillStyle='#fff';
  const put=(src,c=cx)=>{ const w=src.videoWidth||src.naturalWidth, h=src.videoHeight||src.naturalHeight; c.filter='brightness(1.025)'; c.drawImage(src,(1024-w*768/h)/2,0,w*768/h,768); c.filter='none'; };
  // crossfade: when the clip changes, the last picture fades out over the new one
  const snap=document.createElement('canvas'); snap.width=1024; snap.height=768; const sx=snap.getContext('2d');
  let fadeT=0; const FADE=280;
  const switchTo=v=>{ if(v===cur) return; sx.clearRect(0,0,1024,768); sx.drawImage(cv,0,0); fadeT=performance.now(); cur=v; };
  (function draw(){
    cx.fillRect(0,0,1024,768);
    if(cur&&cur.readyState>=2) put(cur); else if(still.complete&&still.naturalWidth) put(still);
    const k=1-(performance.now()-fadeT)/FADE; if(k>0){ cx.globalAlpha=k; cx.drawImage(snap,0,0); cx.globalAlpha=1; }
    requestAnimationFrame(draw);
  })();
  // the idle clip loops nonstop in the background; wave and wink play over it, then it fades back
  const rest=()=>{ clearTimeout(timer); idle.currentTime=0; switchTo(idle); if(idle.paused) idle.play().catch(()=>{}); };
  const play=v=>{ clearTimeout(timer); for(const x of clips) if(x!==v&&x!==idle) x.pause(); v.currentTime=0; v.playbackRate=v===wink?1.5:1; v.play().then(()=>switchTo(v)).catch(()=>{ rest(); }); };
  wink.defaultPlaybackRate=1.5;
  for(const v of clips){ v.loop=(v===idle); v.addEventListener('ended',()=>{ if(cur===v) rest(); }); }
  // hover: wave hi. click: wink.
  b.addEventListener('mouseenter',()=>{ if(cur===idle||cur===null) play(wave); });
  b.addEventListener('click',()=>play(wink));
  // first visit: say hi
  let seen=false; try{ seen=localStorage.getItem('avatar_hi')==='1'; localStorage.setItem('avatar_hi','1'); }catch(e){}
  idle.play().catch(()=>{});
  if(!seen){ setTimeout(()=>play(wave),600); } else rest();
}
