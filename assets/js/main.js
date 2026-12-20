(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const d=document.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,PV=document.body.hasAttribute('data-preview'),sh=$('#sh');
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
requestAnimationFrame(()=>requestAnimationFrame(()=>{d.classList.remove('shin');try{sessionStorage.removeItem('sh')}catch(e){}}));
const go=u=>{if(rm){location.href=u;return}try{sessionStorage.sh=1}catch(e){}sh.classList.add('on');setTimeout(()=>{location.href=u},460)};
/* menu */
const mb=$('#mb'),nav=$('#nav');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});
/* park into the garage (home) */
let busy=0;
function park(u){if(busy)return;busy=1;const door=$('#rdoor'),car=$('#car'),glow=$('#glow'),end=()=>PV?(location.hash=new URL(u).hash):go(u);
 if(rm||!door.animate){end();return}
 const dr=door.getBoundingClientRect(),c=car.getBoundingClientRect();
 door.animate([{transform:'none'},{transform:'translateY(-100%)'}],{duration:1100,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
 glow.animate([{opacity:.55},{opacity:1}],{duration:700,fill:'forwards'});
 const a=car.animate([{transform:'none'},{transform:`translateY(${dr.bottom-6-c.bottom}px) scale(.36)`}],{duration:2200,delay:800,easing:'ease-in-out',fill:'forwards'});
 $$('.tail').forEach(t=>t.animate([{opacity:.6},{opacity:1},{opacity:.6},{opacity:1}],{duration:700,delay:2300}));
 a.finished.then(end)}
const reset=()=>{busy=0;['#rdoor','#car','#glow'].forEach(s=>{const x=$(s);x&&x.getAnimations().forEach(a=>a.cancel())});sh.classList.remove('on')};
addEventListener('pageshow',reset);
/* links */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented)return;
 if(a.id==='park'){e.preventDefault();park(a.href);return}
 if(PV||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.origin!==location.origin||(a.hash&&a.pathname===location.pathname))return;
 e.preventDefault();go(a.href)});
/* preview router (single-file preview only) */
function show(){const rs=$$('.route'),h=location.hash.slice(1),r=rs.find(x=>x.dataset.route===h)||rs[0];
 rs.forEach(x=>x.hidden=x!==r);document.title=r.dataset.title;scrollTo(0,0);if(nav.classList.contains('open'))mb.click();if(r.dataset.route==='')reset();if(r.dataset.route==='garage')dispatchEvent(new Event('garage:show'))}
if(PV){addEventListener('hashchange',()=>{sh.classList.add('on');setTimeout(()=>{show();setTimeout(()=>sh.classList.remove('on'),140)},460)});show()}
/* media: hover fan, video preview, full-resolution viewer */
const MDM={};$$('script.md').forEach(s=>{try{Object.assign(MDM,JSON.parse(s.textContent))}catch(e){}});
const lb=$('#lb'),lbv=$('#lbv'),lbt=$('#lbt'),lbc=$('#lbc');let cur=null,idx=0;
function draw(){const m=cur,s=m.slides[idx],multi=m.slides.length>1&&m.v===undefined,post=m.hook||m.cap;
 lbv.innerHTML=m.v!==undefined?(m.v?`<video controls autoplay playsinline${m.poster?` poster="${m.poster}"`:''} src="${m.v}"></video>`:'<p class="vph2">This video file has not been imported yet.</p>'):`<img src="${s.full}" alt="${esc(s.alt)}" onerror="this.onerror=null;this.src='${s.fb}'">`;
 $('#lbp').hidden=$('#lbn').hidden=!multi;const vd=$('video',lbv);if(vd)vd.addEventListener('error',()=>{lbv.innerHTML='<p class="vph2">This video file has not been added yet.</p>'});
 lbt.innerHTML=multi?m.slides.map((x,k)=>`<button type="button" data-k="${k}" aria-label="Slide ${k+1}" aria-current="${k===idx}"><img src="${x.src}" alt=""></button>`).join(''):'';
 lbc.innerHTML=`<div class="post"><div class="ph"><i class="av"></i><div><b>${esc(m.page||m.t)}</b><small>${multi?`Slide ${idx+1} of ${m.slides.length} · `:''}${esc(m.k)}</small></div></div>${post?`<p class="hk">${esc(m.hook)}</p><p>${esc(m.cap)}</p><p class="cta">${esc(m.cta)}</p><p class="tg">${esc(m.tags)}</p>`:`<p class="hk">${esc(m.t)}</p>`}</div>`}
function openMd(id,i){cur=MDM[id];if(!cur)return;idx=i||0;draw();lb.showModal()}
const step=n=>{if(!cur||cur.v!==undefined||cur.slides.length<2)return;idx=(idx+n+cur.slides.length)%cur.slides.length;draw()};
document.addEventListener('click',e=>{const w=e.target.closest('.stack,.vid');if(!w)return;const im=e.target.closest('.s');openMd(w.dataset.md,im?+im.dataset.k:0)});
document.addEventListener('keydown',e=>{const w=document.activeElement;if((e.key==='Enter'||e.key===' ')&&w&&w.matches&&w.matches('.stack,.vid')){e.preventDefault();openMd(w.dataset.md,0)}
 if(lb.open){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});
$('#lbp').onclick=()=>step(-1);$('#lbn').onclick=()=>step(1);$('#lbx').onclick=()=>lb.close();
lbt.addEventListener('click',e=>{const b=e.target.closest('button');if(b){idx=+b.dataset.k;draw()}});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});lb.addEventListener('close',()=>{lbv.innerHTML=''});
$$('.vid video').forEach(v=>{const w=v.closest('.vid');v.addEventListener('playing',()=>w.classList.add('on'));w.addEventListener('mouseenter',()=>{v.preload='auto';v.play().catch(()=>{})});w.addEventListener('mouseleave',()=>{v.pause();v.currentTime=0;w.classList.remove('on')})});
/* mock post platform tabs (approval-system preview) */
$$('.ptabs button').forEach(b=>b.onclick=()=>{const m=b.closest('.phone'),ig=b.dataset.pf==='ig';$$('.ptabs button',m).forEach(x=>x.setAttribute('aria-selected',x===b));const p=$('.post',m);p.classList.toggle('ig',ig);p.classList.toggle('fb',!ig);$('.ph small',p).textContent=(ig?'Instagram':'Scheduled')+' · mock upload'});
/* spooky toggle */
const sp=$('#sp'),setSp=on=>{d.dataset.spooky=on?'on':'off';sp.setAttribute('aria-pressed',on);sp.textContent='Spooky touches: '+(on?'on':'off');try{localStorage.spooky=on?'on':'off'}catch(e){}};
setSp(d.dataset.spooky!=='off');sp.onclick=()=>setSp(sp.getAttribute('aria-pressed')!=='true');
/* inquiry form */
const f=$('#form');
f&&f.addEventListener('submit',async e=>{e.preventDefault();const m=$('#fm');if($('.hp',f).value)return;
 if(!f.checkValidity()){f.reportValidity();m.textContent='Please complete the required fields.';return}
 const o=Object.fromEntries(new FormData(f)),ep=f.dataset.endpoint;
 if(ep){try{const r=await fetch(ep,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});m.textContent=r.ok?'Thanks. Your message is parked and I will reply soon.':'Something went wrong. Please email me directly.';if(r.ok)f.reset()}catch(x){m.textContent='Network error. Please email me directly.'}return}
 const body=`Name: ${o.name}\nEmail: ${o.email}\nOrganization: ${o.org||'-'}\nProject type: ${o.type}\nTimeline: ${o.timeline||'-'}\nBudget: ${o.budget||'-'}\n\n${o.summary}`;
 location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Project inquiry: '+o.type)+'&body='+encodeURIComponent(body);m.textContent='Opening your email app…'});
/* optional assets dropped into assets/media (no build step needed) */
const R=document.body.dataset.root||'',MP=R+'assets/media/';
const probe=(p,ok)=>{if(document.body.hasAttribute('data-brand'))return;const i=new Image();i.onload=()=>ok(i.src);i.src=MP+encodeURI(p)};
probe('Punto Garaje Brand Logo/Drip Effect.svg',u=>{d.style.setProperty('--dmask',`url("${u}")`);d.style.setProperty('--dms','auto calc(var(--dh)*2.601)');d.style.setProperty('--dmp','left calc(var(--dh)*-1.632)')});
probe('Punto Garaje Brand Logo/Horizontal Orange.svg',u=>$$('.logo-t').forEach(el=>{const sp=document.createElement('span');sp.className=('lg '+el.className.replace('logo-t','')).trim();sp.setAttribute('role','img');sp.setAttribute('aria-label','Punto Garaje');sp.style.cssText='--ar:2.733;--iw:112.6%;--il:-6.6%;--it:-111.3%';sp.innerHTML='<img src="'+u+'" alt="">';el.replaceWith(sp)}));
const rl=$$('a[data-resume]');if(rl.length&&location.protocol!=='file:')fetch(rl[0].href,{method:'HEAD'}).then(r=>{if(r.ok)rl.forEach(a=>a.hidden=false)}).catch(()=>{});
/* garage: every toolbox is already in front of you; looking around is optional */
const world=$('#world'),vp=$('#vp');
if(world){
 const S={x:0,z:190,yaw:0,pitch:-14},P={x:0,y:0};let by=0,bp=0,dirty=true,walking=false,drag=null,moved=false,intro=!rm;
 const rad=a=>a*Math.PI/180,visible=()=>vp.offsetParent!==null;
 const render=()=>{world.style.setProperty('--yaw',(S.yaw+by+P.x).toFixed(2));const k=Math.max(.3,Math.min(1,innerWidth/900));world.style.transform=`scale(${k.toFixed(3)}) rotateX(${S.pitch+bp+P.y}deg) rotateY(${S.yaw+by+P.x}deg) translate3d(${-S.x}px,0,${-S.z}px)`;dirty=false};
 const playIntro=()=>{if(rm){intro=false;S.z=190;render();return}intro=true;S.z=430;const t0=performance.now();(function s(n){if(!intro)return;const k=Math.min(1,(n-t0)/1800);S.z=430-240*(1-Math.pow(1-k,3));render();if(k<1)requestAnimationFrame(s);else intro=false})(t0)};
 if(intro)playIntro();
 let tx=0,ty=0;
 if(!rm)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag)return;tx=(e.clientX/innerWidth-.5)*12;ty=-(e.clientY/innerHeight-.5)*5});
 const tick=()=>{if(visible()&&!walking&&!intro){const nx=P.x+(tx-P.x)*.06,ny=P.y+(ty-P.y)*.06;if(Math.abs(nx-P.x)+Math.abs(ny-P.y)>.03){P.x=nx;P.y=ny;dirty=true}if(dirty)render()}requestAnimationFrame(tick)};
 vp.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,t:e.pointerType};moved=false});
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(!moved)return;vp.classList.add('drag');
  by=Math.max(-24,Math.min(24,by-dx*.2));if(drag.t==='mouse')bp=Math.max(-5,Math.min(7,bp+dy*.1));drag.x=e.clientX;drag.y=e.clientY;dirty=true});
 addEventListener('resize',()=>{dirty=true});addEventListener('pointerup',()=>{drag=null;vp.classList.remove('drag');setTimeout(()=>moved=false,0)});
 function walk(a){const tz=+a.dataset.z,tx0=+a.dataset.x,href=a.href;if(rm){go(href);return}
  walking=true;const sx=S.x,sz=S.z,sy=by,sp=bp,nx=tx0*.55,nz=Math.min(S.z,tz+380),t0=performance.now();
  (function st(n){const k=Math.min(1,(n-t0)/800),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;S.x=sx+(nx-sx)*q;S.z=sz+(nz-sz)*q;by=sy*(1-q);bp=sp*(1-q);render();if(k<1)requestAnimationFrame(st);else setTimeout(()=>{walking=false;go(href)},160)})(t0)}
 vp.addEventListener('click',e=>{const a=e.target.closest('[data-walk]');if(!a)return;e.preventDefault();if(!moved)walk(a)});
 /* every time you come back into the garage, the view resets to the entrance */
 const resetView=()=>{walking=false;drag=null;moved=false;vp.classList.remove('drag');S.x=0;S.z=190;S.yaw=0;S.pitch=-14;by=0;bp=0;P.x=0;P.y=0;tx=0;ty=0;playIntro();dirty=true};
 addEventListener('pageshow',e=>{if(e.persisted)resetView()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&walking)resetView()});
 addEventListener('garage:show',resetView);
 render();requestAnimationFrame(tick);
}
})();
