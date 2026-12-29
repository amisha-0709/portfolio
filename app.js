{
const $=i=>document.getElementById(i),B='#3d74e0',R='#e0452b',GEO={"screen": [[0.3148, 0.06824], [0.6852, 0.06824], [0.67947, 0.39361], [0.32053, 0.39361]], "playA": [[0.08037, 0.78753], [0.11349, 0.78753], [0.11039, 0.83485], [0.077, 0.83485]], "cueA0": [[0.12974, 0.78927], [0.18399, 0.78927], [0.18194, 0.82748], [0.12734, 0.82748]], "cueA1": [[0.19385, 0.78927], [0.24811, 0.78927], [0.24648, 0.82748], [0.19187, 0.82748]], "cueA2": [[0.25797, 0.78927], [0.31223, 0.78927], [0.31101, 0.82748], [0.2564, 0.82748]], "discA": [[0.10638, 0.43947], [0.30752, 0.43947], [0.29774, 0.72138], [0.08638, 0.72138]], "playB": [[0.64411, 0.78753], [0.67722, 0.78753], [0.67865, 0.83485], [0.64526, 0.83485]], "cueB0": [[0.69341, 0.78927], [0.74766, 0.78927], [0.74927, 0.82748], [0.69466, 0.82748]], "cueB1": [[0.75753, 0.78927], [0.81178, 0.78927], [0.8138, 0.82748], [0.7592, 0.82748]], "cueB2": [[0.82165, 0.78927], [0.8759, 0.78927], [0.87834, 0.82748], [0.82373, 0.82748]], "discB": [[0.6392, 0.43947], [0.84034, 0.43947], [0.85763, 0.72138], [0.64627, 0.72138]], "kDATA": [[0.40461, 0.5582], [0.44222, 0.5582], [0.44169, 0.6099], [0.40374, 0.6099]], "kAI": [[0.4812, 0.5582], [0.5188, 0.5582], [0.51898, 0.6099], [0.48102, 0.6099]], "kPRODUCT": [[0.55778, 0.5582], [0.59539, 0.5582], [0.59626, 0.6099], [0.55831, 0.6099]], "vuA": [[0.44654, 0.49677], [0.49198, 0.49677], [0.49196, 0.51484], [0.44637, 0.51484]], "vuB": [[0.50802, 0.49677], [0.55346, 0.49677], [0.55363, 0.51484], [0.50805, 0.51484]], "snd": [[0.58793, 0.48613], [0.60999, 0.48613], [0.61058, 0.51596], [0.5884, 0.51596]], "xf": [[0.41201, 0.75474], [0.58799, 0.75474]]},CROP={"A": [0.08138, 0.36, 0.30114, 0.4], "B": [0.6342, 0.36, 0.29843, 0.4], "cap": [0.47, 0.69974, 0.06, 0.12]};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const by=id=>T.find(r=>r.id===id),CV={A:'var(--A)',B:'var(--B)'};
const lines={A:'<b>Analyst at Dell Technologies.</b> I turn 47,000+ customer reviews a quarter into fixes.',B:'<b>AI builder.</b> My agents and apps show their evidence and leave the final call to a person.'};
const D={A:{r:by('reviews'),a:-20,p:0,play:!still},B:{r:by('cxpilot'),a:15,p:0,play:!still}},eq={Data:50,AI:50,Product:50};
let x=80,live='B',held=null,mus='';
// one song per project: artist, title, path on SoundCloud (official uploads only), seconds to its drop
const FA='Fred again..',AN='Anyma',AF='afterlifeofc/',FR='fredagain/',SONG={
reviews:['Anyma & Chris Avantgarde','Consciousness',AF+'anyma-chris-avantgarde-consciousness-1',101],
veltrix:[AN,'The Answer',AF+'anyma-the-answer-extended-mix',149],
'launch-pulse':[AN,'Bad Angel','anyma_ofc/bad-angel',50],
sprinto:[AN,'A True Connection',AF+'anyma-a-true-connection',137],
'vi-prepaid':[AN,'Walking',AF+'anyma-walking-1',109],
soultied:['Anyma & Chris Avantgarde','Eternity',AF+'anyma-chris-avantgarde-eternity-extended-mix',163],
telecom:['Anyma & Chris Avantgarde','Consciousness (Eric Prydz Remix)',AF+'anyma-chris-avantgarde-consciousness-eric-prydz-remix',108],
cxpilot:[FA,'Marea (we’ve lost dancing)',FR+'marea-weve-lost-dancing-featuring-the-blessed-madonna',48],
voiceplay:[FA,'Jungle',FR+'jungle',80],
'mystery-class':[FA,'Lights Out',FR+'lights-out',40],
findthat:[FA,'Turn On The Lights again..',FR+'turn-on-the-lights-again-feat',70],
claimguard:[FA,'Admit It (u dont want 2)',FR+'admit-it-u-dont-want-2',28],
decaymarket:[FA,'leavemealone',FR+'fred-again-baby-keem',64],
focusmate:[FA,'..FEISTY',FR+'feisty',66],
'life-inbox':[FA,'stayinit',FR+'fred-again-x-lil-yachty-x',61],
'pakka-note':[FA,'Baby again..',FR+'baby-again',57],
'deletion-audit':[FA,'Delilah (pull me out of this)',FR+'delilah-pull-me-out-of-this',35],
'sign-language':[FA,'I Luv U',FR+'i-luv-u',57],
healthtwin:[FA,'places to be (MESSIE remix)',FR+'fred-again-anderson-paak-1',127],
'career-ops':[FA,'Victory Lap',FR+'freelance',99],
'ar-lenses':[FA,'Rumble',FR+'rumble',21]};
// for the rest of the page, and in place of a song that will not start
const SITE=[FA,'Rooftop Live',FR+'rooftop-live-aruns-roof-london',619],SPARE={A:SONG.soultied,B:SITE,S:SITE};

// loaded SoundCloud players, by song. 'S' is the page song.
const POOL=new Map;

// ---- live parts mapped onto the render ----
const rig=$('rig'),Q=[];
const mk=(tag,cls,id,geo,html='')=>{const e=document.createElement(tag);e.className='q '+cls;if(id)e.id=id;e.innerHTML=html;rig.append(e);if(geo)Q.push([e,geo]);return e};
for(const s of'AB')D[s].arms=[14,20,26].map(a=>{const i=new Image(),c=CROP[s];i.className='arm';i.alt='';i.src=`img/arm-${s}-${a}.webp`;i.style.cssText=`left:${c[0]*100}%;top:${c[1]*100}%;width:${c[2]*100}%;height:${c[3]*100}%;opacity:0`;rig.append(i);return i});
{const e=document.createElement('div');e.className='tint';rig.append(e)}
for(const s of'AB'){const d=D[s],n=s==='A'?'analyst':'builder';
 d.disc=mk('div','disc','disc'+s,'disc'+s,`<div class="lab" style="--c:${CV[s]}"><b></b><i></i></div><div class="gl"></div>`);d.lab=d.disc.firstChild;
 d.btn=mk('button','go','play'+s,'play'+s);d.pads=[0,1,2].map(i=>{const b=mk('button','pad','',`cue${s}${i}`);b.setAttribute('aria-label',`${['Problem','Build','Result'][i]}, ${n} deck`);b.onclick=()=>jump(s,i);return b});
 d.btn.onclick=()=>{d.play=!running(s);take(s);cue(s);paint(s)};
 d.vu=mk('div','vu','','vu'+s,'<i></i>'.repeat(10));
 const ang=v=>{const q=d.disc.getBoundingClientRect();return Math.atan2((v.clientY-q.top-q.height/2)*q.width/q.height,v.clientX-q.left-q.width/2)*57.2958};let last;
 d.disc.onpointerdown=v=>{d.disc.setPointerCapture(v.pointerId);held=s;last=ang(v);take(s)};
 d.disc.onpointermove=v=>{if(held!==s)return;const n=ang(v);let k=n-last;if(k>180)k-=360;if(k<-180)k+=360;last=n;d.a+=k;d.p=Math.min(.999,Math.max(0,d.p+k/1500));scratch(k);tick()};
 d.disc.onpointerup=d.disc.onpointercancel=()=>{if(held===s){held=null;cue(s)}}}
for(const k in eq){const b=mk('button','kn','k'+k,'k'+(k==='AI'?'AI':k.toUpperCase()),'<i></i>');b.setAttribute('role','slider');b.setAttribute('aria-label',k+' projects');b.setAttribute('aria-valuemin',0);b.setAttribute('aria-valuemax',100);let y=null,v0,mv;
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);y=e.clientY;v0=eq[k];mv=0};
 b.onpointermove=e=>{if(y===null)return;mv=Math.max(mv,Math.abs(y-e.clientY));if(mv>3)turn(k,v0+(y-e.clientY)*.9)};
 b.onpointerup=()=>{if(y!==null&&mv<=3)turn(k,eq[k]>=65?50:90);y=null};b.onpointercancel=()=>y=null;
 b.onkeydown=e=>{const q={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(q){e.preventDefault();turn(k,eq[k]+q)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();turn(k,eq[k]>=65?50:90)}}}
const snd=mk('button','sb','snd','snd','<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.500zM15.500 9q2 3 0 6M18 6.500q4 5.500 0 11"/></svg>');
const cap=new Image();cap.src='img/cap.webp';cap.alt='';cap.id='cap';rig.append(cap);
const xf=document.createElement('input');Object.assign(xf,{type:'range',id:'xf',min:0,max:100,value:80});xf.setAttribute('aria-label','Crossfader, analyst to builder');rig.append(xf);
xf.onfocus=()=>rig.classList.toggle('xfocus',xf.matches(':focus-visible'));xf.onblur=()=>rig.classList.remove('xfocus');
{const[a,b]=GEO.xf,h=.1,pad=.018;xf.style.cssText=`left:${(a[0]-pad)*100}%;top:${(a[1]-h/2)*100}%;width:${(b[0]-a[0]+2*pad)*100}%;height:${h*100}%`}

// square (w,h) -> four screen points, as a CSS matrix3d
function homo(w,h,p){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=p,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,z=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/z,k=(dx1*sy-sx*dy1)/z,a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;return`matrix3d(${[a/w,d/w,0,g/w,b/h,e/h,0,k/h,0,0,1,0,x0,y0,0,1].map(v=>v.toFixed(9)).join()})`}
function fit(){const W=rig.offsetWidth,H=rig.offsetHeight;for(const[e,g]of Q)e.style.transform=homo(e.offsetWidth,e.offsetHeight,GEO[g].map(([a,b])=>[a*W,b*H]));capPos()}
function capPos(){const[a,b]=GEO.xf,c=CROP.cap;cap.style.cssText=`left:${(c[0]-(a[0]+b[0])/2+a[0]+(b[0]-a[0])*x/100)*100}%;top:${c[1]*100}%;width:${c[2]*100}%;height:${c[3]*100}%;inset-inline-end:auto;bottom:auto`}
const ro=new ResizeObserver(fit);ro.observe(rig);

// ---- state ----
// a film is drawn on a 1920x1080 stage and scaled to whatever holds it
function screen(box){let st,f=null;const size=()=>{if(st)st.style.transform=`scale(${box.clientWidth/1920})`};new ResizeObserver(size).observe(box);
 return{get f(){return f},load(r,quiet,real){f?.v?.pause();box.replaceChildren();st=document.createElement('div');box.append(st);f=(real?rec:film)(r,quiet);f.build(st);size();if(f.v)f.v.onloadeddata=f.v.onseeked=()=>f.last!==undefined&&f.draw(f.last,f.run);return f},draw(t,run){f.last=t;f.run=run;f.draw(t,run)}}}
// a recording of the real product, driven by the same decks as the films
function rec(r){const v=document.createElement('video');Object.assign(v,{src:`clips/${r.id}.mp4`,muted:true,loop:true,playsInline:true,preload:'auto',className:'rec'});v.setAttribute('aria-label','Recording of '+r.t);
 return{r,v,real:true,dur:12,build(st){st.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0';st.append(v)},draw(t,run){const d=v.duration;if(!d)return;if(Math.abs(v.currentTime-t)>.35||(!run&&!v.seeking&&Math.abs(v.currentTime-t)>.04))v.currentTime=Math.min(t,d-.05);if(run){if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()}}}
const what=r=>r.id==='vi-prepaid'?'slides':'app';
function real(v,p=0){const d=D[live];d.real=v;d.p=p;d.c=null;if(v)d.play=true;show();if(!v)cue(live)}
const wall=screen($('pic'));
const stg=(s,p)=>{const c=D[s].cues||[0,.2,.8];return p<c[1]?0:p<c[2]?1:2};
// a deck runs only while it can be heard: the other one waits with the next project on it
let glide=null;const heardAt=s=>s===live||(s==='A'?x<65:x>35),running=s=>D[s].play&&heardAt(s);
const after=r=>{const l=T.filter(q=>q.side===r.side);return l[(l.indexOf(r)+1)%l.length]},other=s=>s==='A'?'B':'A';
// put a project on a deck without touching the one that is playing
function line(s,r){const d=D[s];Object.assign(d,{r,p:0,real:false,c:null,play:!still});cue(s,true);show()}
// fade over to the deck that is waiting
function goNext(){if(glide)return;const n=other(live),d=D[n];d.p=0;d.play=true;d.real=false;d.c=null;cue(n);if(still||away){setX(n==='A'?20:80);line(other(n),after(D[other(n)].r))}else glide={from:x,to:n==='A'?20:80,k:0}}
function ended(s){const d=D[s];if(still||document.body.classList.contains('dark')){d.p=0;cue(s);return}if(mixing()&&!glide){line(s,after(d.r));return}d.p=.999;if(s===live)goNext()}
function paint(s){const d=D[s],on=running(s);d.shown=on;d.btn.setAttribute('aria-pressed',on);d.btn.setAttribute('aria-label',(on?'Pause ':'Play ')+(s==='A'?'analyst':'builder')+' deck');d.btn.innerHTML=on?'<svg viewBox="0 0 20 20"><path d="M3 2h5v16H3zM12 2h5v16h-5z"/></svg>':'<svg viewBox="0 0 20 20"><path d="M4 1v18l15-9z"/></svg>'}
function take(s){if(live!==s)setX(s==='A'?20:80)}
function jump(s,i){const p=i?D[s].cues[i]+.03:0;D[s].p=p;take(s);if(D[s].real)real(false,p);else{cue(s);tick()}}
function setX(v,auto){if(!auto)glide=null;x=+v;xf.value=x;capPos();const n=x<50?'A':'B',c=n!==live;live=n;if(c)show();else songUI();mix()}
function load(id,quiet){const r=by(id),d=D[r.side];glide=null;d.r=r;d.p=0;d.real=false;d.c=null;if(!still)d.play=true;d.lift=true;setTimeout(()=>{d.lift=false;tick()},650);if(live!==r.side){const m=mixing();live=r.side;x=r.side==='A'?(m?49:20):m?51:80;xf.value=x;capPos();mix()}
 const o=D[other(live)];if(o.p>.98)Object.assign(o,{r:after(o.r),p:0,c:null});show();cue(live,true);
 if(!quiet){try{history.replaceState(null,'','#'+id)}catch{}const q=$('view').getBoundingClientRect();if(q.top<0)scrollTo({top:0})}}
const el=(t,s)=>{const e=document.createElement(t);e.textContent=s;return e};
function show(){const d=D[live],r=d.r;
 for(const s of'AB'){const l=D[s].lab;l.children[0].textContent=D[s].r.t;l.children[1].textContent=s==='A'?'Analyst':'Builder';paint(s)}
 if($('line').dataset.s!==live){$('line').dataset.s=live;$('line').innerHTML=lines[live]}songUI();$('now').textContent=r.t;$('next').innerHTML=`Next: <b>${D[other(live)].r.t}</b>`;$('one').textContent=r.one+(r.one.endsWith('?')?'':'.');$('top').classList.toggle('a',live==='A');
 for(const s of'AB'){const f=film(D[s].r);D[s].cues=f.cues;D[s].dur=f.dur}
 if(wall.f?.r!==r||!!wall.f.real!==!!d.real)wall.load(r,false,d.real);if(d.real){const v=wall.f.v,set=()=>{if(v.duration&&wall.f?.v===v)d.dur=v.duration};set();v.onloadedmetadata=set}
 $('top').style.setProperty('--glow',film(r).glow||(live==='A'?'#3f7bff':'#ff4a26'));
 $('links').innerHTML=r.links.map(([l,u],i)=>`<a class="btn${i||l==='Code'?' alt':''}" href="${u}">${l}</a>`).join('');
 if(r.clip){const b=el('button',d.real?'Back to the film':`See the real ${what(r)}`);b.className='btn alt';b.id='real';b.onclick=()=>{real(!d.real);$('real').focus({preventScroll:true})};$('links').append(b)}
 document.querySelectorAll('.sleeve').forEach(e=>{e.setAttribute('aria-pressed',e.dataset.id===r.id);e.classList.toggle('nx',e.dataset.id===D[other(live)].r.id)});
 document.querySelectorAll('#side button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===live));$('view').style.setProperty('--pan',live==='A'?'-1%':'-46.3%');tick()}
const big=v=>{const w=$('wall');w.classList.toggle('big',v);$('full').setAttribute('aria-label',v?'Close full screen':'Full screen');document.documentElement.style.overflow=v?'hidden':''};
$('full').onclick=()=>big(!$('wall').classList.contains('big'));addEventListener('keydown',e=>{if(e.key==='Escape')big(false)});
function tick(){for(const s of'AB'){const d=D[s],on=running(s),c=heardAt(s)?stg(s,d.p):-1;if(d.shown!==on)paint(s);d.lab.style.transform=`rotate(${d.a}deg)`;
  if(d.c!==c||d.l!==d.lift){d.pads.forEach((b,i)=>b.setAttribute('aria-pressed',i===c&&!d.real));d.arms.forEach((a,i)=>a.style.opacity=!d.lift&&i===c?1:0);d.c=c;d.l=d.lift}}
 const d=D[live],r=d.r,c=d.c;$('trk').style.setProperty('--p',d.p);if(document.activeElement!==$('seek'))$('seek').value=d.p*100;
 wall.draw(d.p*d.dur,d.play&&held!==live&&!away);document.querySelectorAll('#mcue button').forEach((b,i)=>b.setAttribute('aria-pressed',i===c&&!d.real))}
let was=0,vt=0,moved=false;
function frame(t){const k=Math.min(.05,(t-was)/1000);was=t;let mv=false;
 if(glide&&!away){const g=glide;g.k=Math.min(1,g.k+k/1.5);setX(g.from+(g.to-g.from)*(g.k*g.k*(3-2*g.k)),true);if(g.k===1){glide=null;const o=other(live);line(o,after(D[o].r));try{history.replaceState(null,'','#'+D[live].r.id)}catch{}}}
 if(!away)for(const s of'AB'){const d=D[s];if(running(s)&&held!==s&&!d.lift){d.a=(d.a+k*200)%360;if(s===live||!d.real){const v=s===live&&d.real&&wall.f.v;if(v){if(v.duration&&!v.paused&&!v.seeking)d.p=Math.min(.999,v.currentTime/v.duration)}else if(!(glide&&d.p>=.999)){d.p=Math.max(0,d.p+pace(s,k)/d.dur);if(d.p>=1)ended(s)}}mv=true}}
 if((mv||moved)&&scrollY<innerHeight)tick();else if(wall.f?.v&&!wall.f.v.paused&&scrollY>=innerHeight)wall.f.v.pause();moved=mv;if(t-vt>70){vt=t;meters()}requestAnimationFrame(frame)}
function meters(){scSync();for(const s of'AB'){let n=0;if(on&&mus==='sc'){const o=!away&&POOL.get(songOf(s)[2]);if(o?.live)n=Math.round(o.vol/100*(7.4+1.6*Math.sin(vt/95+(s==='A'?1:0))))}else if(on&&ch[s]?.an){const b=ch[s].buf;ch[s].an.getFloatTimeDomainData(b);let m=0;for(const v of b)m=Math.max(m,Math.abs(v));n=Math.min(10,Math.round(m*11))}if(D[s].n===n)continue;D[s].n=n;[...D[s].vu.children].forEach((e,i)=>e.classList.toggle('l',i<n))}}
xf.oninput=()=>setX(xf.value);$('seek').oninput=e=>{D[live].p=Math.min(.999,e.target.value/100);cue(live);tick()};$('next').onclick=()=>{if(away)scrollTo({top:0});goNext()};
document.querySelectorAll('#side button').forEach(b=>b.onclick=()=>take(b.dataset.s));document.querySelectorAll('#mcue button').forEach((b,i)=>b.onclick=()=>jump(live,i));
function turn(k,v){eq[k]=Math.max(0,Math.min(100,Math.round(v)));const b=$('k'+k);b.setAttribute('aria-valuenow',eq[k]);b.style.setProperty('--r',(eq[k]-50)*2.7+'deg');b.classList.toggle('on',eq[k]>=65);
 const up=Object.keys(eq).filter(q=>eq[q]>=65),dn=Object.keys(eq).filter(q=>eq[q]<=35);
 document.querySelectorAll('.sleeve').forEach(e=>{const g=by(e.dataset.id).tags;e.classList.toggle('dim',!(up.every(q=>g.includes(q))&&!dn.some(q=>g.includes(q))))});tone()}

// ---- crate ----
// sleeve colour of each cover, also used for the label on its disc
const CK={"cxpilot":"#d9391a","reviews":"#1d4fd8","veltrix":"#00796b","voiceplay":"#5a2bd4","launch-pulse":"#12854c","mystery-class":"#17130b","findthat":"#cfc4ff","sprinto":"#f1e2c6","claimguard":"#1b2f73","vi-prepaid":"#f5ab00","decaymarket":"#c5da3c","focusmate":"#86d8b0","life-inbox":"#17774f","soultied":"#c42660","pakka-note":"#4038dc","telecom":"#0d83ad","deletion-audit":"#23252d","sign-language":"#ffb21f","healthtwin":"#a9cbff","career-ops":"#ff7a1f","ar-lenses":"#ffee00"};
const cov=r=>`<span class="cov" style="--k:${CK[r.id]}"><i class="lp"></i><span class="art"><img src="img/c-${r.id}.webp" alt="" width="960" height="960" loading="lazy" draggable="false"></span></span>`;
$('sleeves').innerHTML=T.map(r=>`<button class="sleeve" data-id="${r.id}">${cov(r)}${r.t}</button>`).join('');
document.querySelectorAll('.sleeve').forEach(b=>{let st=null,g=null,skip=false;const r=by(b.dataset.id),off=()=>{g?.remove();g=st=null};b.ondragstart=()=>false;
 b.onpointerdown=e=>{skip=false;if(e.pointerType==='mouse'){st=[e.clientX,e.clientY];b.setPointerCapture(e.pointerId)}};
 b.onpointermove=e=>{if(!st)return;if(!g&&Math.hypot(e.clientX-st[0],e.clientY-st[1])>8){g=document.createElement('div');g.className='ghost';g.innerHTML=cov(r);document.body.append(g)}if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}};
 b.onpointerup=e=>{if(g){skip=true;const q=rig.getBoundingClientRect();if(e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom)load(r.id)}off()};
 b.onpointercancel=off;b.onclick=()=>{if(skip){skip=false;return}load(r.id)}});

// career: months from Jan 2021 to Dec 2026
const m=(y,n)=>(y-2021)*12+n-1,N=72;
$('years').innerHTML=[2021,2022,2023,2024,2025,2026].map(y=>`<span>${y}</span>`).join('');
$('lanes').innerHTML=[
['BCA, REVA University','Aug 2021 to Jul 2024','Class representative and founding member of the Student Council.',m(2021,8),m(2024,8),B],
['Event team, Under 25 Universe','Oct 2022 to Mar 2023','Helped run the Under 25 Summit, with 35,000+ attendees.',m(2022,10),m(2023,4),R],
['AR lens creator, Snapchat India × Under 25','Jun 2023 to Mar 2024','Lenses for communities, brands and private clients.',m(2023,6),m(2024,4),R],
['Senior technician, Dell Technologies','Jul 2024 to Jun 2025','Supported an account with 27,000+ devices and kept customer satisfaction above 95%.',m(2024,7),m(2025,7),B],
['MCA in Data Science','Oct 2024 to Sep 2026','Machine learning, analytics and applied computing.',m(2024,10),m(2026,10),B],
['Analyst, E-Business, Dell Technologies','Jul 2025 to now','Global Ratings & Reviews, and the 90-Day Launch Pulse.',m(2025,7),N,B],
['Co-founder, Mindsukh','Jul 2025 to now','A mental-wellness platform for working professionals. Led 14 people at peak.',m(2025,7),N,R],
['PGP in Applied AI and Agentic Systems, Masters’ Union','Sep 2026 to now','AI agents, evaluation, product design and AI strategy.',m(2026,9),N,R]
].map(([t,d,s,a,b,c,o])=>`<div class="lane"><i class="${o?'open':''}" style="--l:${a/N*100};--w:${(b-a)/N*100};--c:${c}"></i><p><b>${t}</b><span>${d}</span><span>${s}</span></p></div>`).join('');
// ---- the set ----
const realBtn=r=>r.clip?`<button class="btn alt" data-real="${r.id}">See the real ${what(r)}</button>`:'';
$('work').addEventListener('click',e=>{const b=e.target.closest('[data-real]');if(b){load(b.dataset.real);real(true);scrollTo({top:0})}});
let shown;const pick=r=>{if(shown===r)return;shown=r;$('pv').innerHTML=cov(r);$('pv').onclick=()=>{load(r.id);scrollTo({top:0})};const L=$('look');L.querySelector('.one').textContent=r.one;L.querySelector('.by').textContent=r.by+'. '+r.stack+'.';
 L.querySelector('.acts').innerHTML=`<button class="btn">Play on the console</button>`+realBtn(r)+r.links.map(([l,u])=>`<a class="btn alt" href="${u}">${l}</a>`).join('');L.querySelector('button').onclick=()=>{load(r.id);scrollTo({top:0})};
 document.querySelectorAll('#names li').forEach((e,i)=>e.classList.toggle('on',T[i]===r))};
$('names').innerHTML=T.map(r=>`<li><button>${r.t}</button><div class="in">${cov(r)}<p>${r.one}</p><div class="acts">${realBtn(r)}${r.links.map(([l,u])=>`<a class="btn alt" href="${u}" aria-label="${l}, ${r.t}">${l}</a>`).join('')}</div></div></li>`).join('');
[...$('names').children].forEach((e,i)=>{const b=e.firstChild;b.onpointerenter=b.onfocus=()=>{if(innerWidth>760)pick(T[i])};b.onclick=()=>{load(T[i].id);scrollTo({top:0})}});
pick(T[0]);
$('early').innerHTML=EARLY.map(([t,u])=>`<li><a href="${gh+u}">${t}</a></li>`).join('');

// sound: original loops made here, off until asked for. Analyst is melodic techno, Builder is two-step.
let ac,ch={},hiss,sg,on=false,step=0,next=0,noise;const BPM=126,S16=60/BPM/4;
function mix(){if(!ac)return;const q=x/100*Math.PI/2;ch.A.g.gain.setTargetAtTime(Math.cos(q),ac.currentTime,.02);ch.B.g.gain.setTargetAtTime(Math.sin(q),ac.currentTime,.02)}
function tone(){if(!ac)return;['Data','AI','Product'].forEach((k,i)=>ch.eq[i].gain.setTargetAtTime((eq[k]-50)*.24,ac.currentTime,.03))}
function boot(ctx){ac=ctx||new(window.AudioContext||webkitAudioContext)();const G=v=>{const g=ac.createGain();g.gain.value=v;return g},out=G(.62),comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.attack.value=.006;comp.release.value=.16;
 ch.eq=[['lowshelf',180],['peaking',1000],['highshelf',4500]].map(([t,f])=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=f;return b});
 ch.eq[0].connect(ch.eq[1]).connect(ch.eq[2]).connect(comp).connect(out).connect(ac.destination);
 const sr=ac.sampleRate,ir=ac.createBuffer(2,sr*2.6,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){l+=((Math.random()*2-1)-l)*.45;d[i]=l*Math.pow(1-i/d.length,2.6)}}
 noise=ac.createBuffer(1,sr,sr);const n=noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
 for(const s of'AB'){const g=G(1),an=ac.createAnalyser();an.fftSize=512;g.connect(ch.eq[0]);g.connect(an);
  const duck=G(1),dry=G(1),wet=G(s==='A'?.55:.4),rv=ac.createConvolver(),dl=ac.createDelay(1),fb=G(.42),ds=G(.34),lp=ac.createBiquadFilter();rv.buffer=ir;dl.delayTime.value=S16*3;lp.frequency.value=2600;
  duck.connect(g);dry.connect(duck);dry.connect(wet).connect(rv).connect(duck);dry.connect(ds).connect(dl).connect(lp).connect(duck);lp.connect(fb).connect(dl);
  ch[s]={g,an,buf:new Float32Array(512),duck,mus:dry}}
 hiss=ac.createBufferSource();hiss.buffer=noise;hiss.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=2;sg=G(0);sg.f=f;hiss.connect(f).connect(sg).connect(ch.eq[0]);hiss.start();mix();tone()}
function scratch(k){if(!on)return;const t=ac.currentTime,v=Math.min(1,Math.abs(k)/12);sg.f.frequency.setTargetAtTime(500+2600*v,t,.01);sg.gain.cancelScheduledValues(t);sg.gain.setTargetAtTime(v*.5,t,.008);sg.gain.setTargetAtTime(0,t+.05,.03)}
const hz=n=>440*2**((n-69)/12);
// one note: oscillators through a closing low-pass filter
function note(to,type,ns,t,l,v,{f0=8000,f1=f0,q=.7,a=.006,det=0,pan=0,bend=0}={}){const g=ac.createGain(),f=ac.createBiquadFilter(),p=ac.createStereoPanner();f.type='lowpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+l*.8);p.pan.value=pan;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+Math.max(a,l*.45),l*.2);f.connect(g).connect(p).connect(to);
 for(const n of[ns].flat())for(const d of det?[-det,det]:[0]){const o=ac.createOscillator();o.type=type;o.detune.value=d;o.frequency.setValueAtTime(hz(n),t);if(bend){o.frequency.setValueAtTime(hz(n+bend),t);o.frequency.exponentialRampToValueAtTime(hz(n),t+.07)}o.connect(f);o.start(t);o.stop(t+l*1.7+.1)}}
function kick(c,t,v=1){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(165,t);o.frequency.exponentialRampToValueAtTime(48,t+.09);g.gain.setValueAtTime(v*.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g).connect(c.g);o.start(t);o.stop(t+.36);hit(c.g,t,.012,.25,3000);c.duck.gain.setTargetAtTime(.22,t,.006);c.duck.gain.setTargetAtTime(1,t+.07,.09)}
function hit(to,t,l,v,f,type='highpass',q=.7){const s=ac.createBufferSource(),g=ac.createGain(),b=ac.createBiquadFilter();s.buffer=noise;b.type=type;b.Q.value=q;b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(b).connect(g).connect(to);s.start(t,Math.random()*.5);s.stop(t+l)}
// a sung-like vowel: a saw through three narrow bands
function vox(to,n,t,l,v,w){const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(hz(n-1),t);o.frequency.exponentialRampToValueAtTime(hz(n),t+.06);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setTargetAtTime(0,t+l*.6,l*.18);
 [[700,1150,2800],[400,1900,2600],[450,850,2700]][w].forEach((f,i)=>{const b=ac.createBiquadFilter(),m=ac.createGain();b.type='bandpass';b.Q.value=9;b.frequency.value=f;m.gain.value=[1,.6,.22][i];o.connect(b).connect(m).connect(g)});g.connect(to);o.start(t);o.stop(t+l*2)}
function play16(s,i,bar,q,t){const c=ch[s],M=c.mus,long=(step>>4)%16;
 if(s==='A'){const root=[45,41,48,43][bar%4],chord=[[57,60,64,71],[57,60,65,67],[55,60,64,71],[55,59,62,69]][bar%4];
  if(i%4===0)kick(c,t);if(i%4===2)hit(c.g,t,.07,.13,8500);if(i%2)hit(c.g,t,.025,.05,10000);if(i%8===4)hit(M,t,.13,.14,1700,'bandpass',.9);
  if(i%4)note(c.duck,'sawtooth',root-12+(i===14?12:0),t,.11,.3,{f0:620,f1:150,q:5});if(i===0)note(c.duck,'sine',root-12,t,1.7,.24);
  if(i===0)note(M,'sawtooth',chord,t,1.9,.035,{f0:500+long*70,f1:1500+long*90,a:.35,det:9});
  const arp=[0,2,1,3,2,0,3,1][(i+q)%8];if(i%2===0||i%8===3)note(M,'sawtooth',chord[arp]+12+(i>8&&q%2?12:0),t,.17,.075,{f0:900+long*170,f1:420,q:6,det:6,pan:i%4?.45:-.45});
  if((bar%2)&&(i===0||i===6||i===12))note(M,'triangle',chord[3]+12-(i===12?2:0),t,.6,.085,{f0:3200,a:.03})}
 else{const root=[41,43,45,40][bar%4],chord=[[57,60,64,67],[59,62,67,69],[60,64,67,71],[59,62,64,67]][bar%4],sw=i%2?t+S16*.22:t;
  if(i===0||i===10||(i===7&&bar%2))kick(c,sw,.9);if(i===4||i===12){hit(M,t,.16,.42,1900,'bandpass',.8);hit(c.g,t,.09,.16,5200)}
  if(i%2===0)hit(c.g,t,i%4===2?.1:.035,i%4===2?.15:.08,8800);else if(i!==9)hit(c.g,sw,.03,.09,9500);if(i===15&&bar%2)hit(c.g,sw,.05,.18,2600,'bandpass',2);
  if([0,3,10,(q%2?13:14)].includes(i))note(c.duck,'sine',root-(i===10?0:12),sw,.3,.5,{bend:i===10?-3:0});
  if([0,3,6,11].includes(i))note(M,'triangle',chord,sw,i===11?.42:.26,.1,{f0:2100,f1:700,det:4,a:.01});if(i===0)note(M,'sawtooth',chord.map(n=>n-12),t,1.8,.018,{f0:700,a:.4,det:8});
  const v={0:[3,0],3:[2,1],6:[3,2],8:[1,0],14:[2,0]}[(i+(bar%2)*2+q)%16];if(v&&long>1)vox(M,chord[v[0]]+(q%3===2?12:0),sw,.16,.34,v[1])}}
function seq(){if(!on||mus!=='loops')return;if(next<ac.currentTime-.2)next=ac.currentTime+.05;
 while(next<ac.currentTime+.14){const i=step%16,bar=step>>4;for(const s of'AB'){const d=D[s];if(!d.play||held===s)continue;play16(s,i,bar,T.indexOf(d.r)%5,next)}next+=S16;step++}}
snd.onclick=async()=>{try{if(!ac)boot();on=!on;if(on&&!mus)scBoot();if(on)await ac.resume();else await ac.suspend()}catch{on=false}sndUI()};
function sndUI(){snd.setAttribute('aria-pressed',on);snd.setAttribute('aria-label',on?'Turn music off':'Turn music on');$('msnd').textContent=on?'Stop music':'Play music';$('bsnd').textContent=on?'Sound off':'Sound on';$('bar').classList.toggle('on',on);songUI()}
$('msnd').onclick=()=>snd.click();setInterval(seq,30);

// ---- music from SoundCloud ----
// the official uploads, played by SoundCloud's own player. If it can't load, the loops above play instead.
let away=false,gap=0,heard=new Map;
// iPhones ignore volume set from a page, so songs can't be warmed up silently there
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,lean=navigator.connection?.saveData,ROOM=matchMedia('(max-width:760px)').matches?4:7;
const songOf=k=>{const g=SONG[D[k].r.id];return POOL.get(g[2])?.dead?SPARE[k]:g},mixing=()=>!glide&&x>35&&x<65;
// ---- one clock for the film and its song ----
// film second 0 is o.base in the song. The film follows the song; a jump on the deck moves the song.
const deckOf=o=>[...'AB'].find(k=>o.key!=='S'&&songOf(k)[2]===o.key),aim=o=>{const k=deckOf(o),d=D[k];return!k?o.from:d.real?null:o.base+Math.min(.999,d.p)*d.dur*1000};
const songAt=o=>o.pos+Math.min(400,performance.now()-o.posAt);
function cue(s,fresh){const o=POOL.get(songOf(s)[2]);if(!o)return;if(fresh)o.base=o.from;const to=aim(o);if(to===null||Math.abs(o.pos-to)<700)return;o.cue=true;o.live=false;o.sk=0;o.tries=0}
// how far the film moves in k seconds: a little faster or slower until it sits on the song
function pace(s,k){const o=mus==='sc'&&on&&POOL.get(songOf(s)[2]),d=D[s];if(!o||!o.live||o.cue||!o.playing||performance.now()-o.posAt>1500)return k;
 const e=(songAt(o)-o.base)/1000-d.p*d.dur;if(e>1.2)return e;if(e<-1.2){cue(s);return k}return k*(1+Math.max(-.6,Math.min(.6,e*1.5)))}

function songUI(){const g=songOf(live),sc=mus==='sc'&&on;$('song').innerHTML=mus==='loops'?'Playing my own loop instead':`<b>${g[0]}</b> ${g[1]}`;$('song').hidden=sc;$('scD').classList.toggle('off',!sc);for(const o of POOL.values())if(o.key!=='S')o.f.classList.toggle('see',o.key===g[2]);$('both').hidden=!on;$('both').textContent=mixing()?'Play one deck':'Mix both decks'}
function scBoot(){if(mus)return;mus='wait';const fail=()=>{if(mus==='wait'){mus='loops';songUI()}},t=setTimeout(fail,12000);
 const go=()=>{player(songOf(live),()=>{clearTimeout(t);if(mus==='wait'){mus='sc';songUI()}});player(SITE,()=>player(songOf(live==='A'?'B':'A')),'S')};
 if(window.SC?.Widget)return go();const j=document.createElement('script');j.src='https://w.soundcloud.com/player/api.js';j.onerror=()=>{clearTimeout(t);fail()};j.onload=go;document.head.append(j)}
const SCQ={color:'ff5500',auto_play:false,hide_related:true,show_comments:false,show_reposts:false,show_teaser:false,buying:false,sharing:false,download:false,visual:false,single_active:false};
// get the player for a song, loading it if needed; the longest unused one makes room
function player(g,ready,key=g[2]){let o=POOL.get(key);if(o){o.used=performance.now();return o}
 if(POOL.size>=ROOM){const keep=[...'AB'].map(k=>songOf(k)[2]),old=[...POOL.values()].filter(p=>p.key!=='S'&&!keep.includes(p.key)&&!p.playing&&!p.dead).sort((p,q)=>p.used-q.used)[0];if(old){old.f.remove();POOL.delete(old.key)}}
 const f=document.createElement('iframe'),from=g[3]*1000-3000;o={key,f,from,base:from,cue:true,pos:0,posAt:0,sk:0,cmd:0,busy:true,live:false,playing:false,warm:false,warming:false,dead:false,vol:0,sent:-1,tries:0,at:0,since:0,used:performance.now()};POOL.set(key,o);
 f.title=`${g[1]}, SoundCloud player`;f.allow='autoplay; encrypted-media';f.src='https://w.soundcloud.com/player/?url='+encodeURIComponent('https://soundcloud.com/'+g[2])+'&'+new URLSearchParams(SCQ);$(key==='S'?'scS':'scD').append(f);
 const w=o.w=SC.Widget(f),E=SC.Widget.Events,quiet=()=>performance.now()-Math.max(o.cmd,o.sk)>1500;
 w.bind(E.READY,()=>{if(!o.busy)return;o.busy=false;ready?.()});w.bind(E.FINISH,()=>{o.live=o.playing=o.warm=false;o.cue=true;o.base=from;o.tries=0;o.cmd=performance.now()});
 // someone used SoundCloud's own buttons: the deck does the same
 w.bind(E.PAUSE,()=>{if(!o.live||!o.playing||o.warming||!quiet()||document.hidden)return;w.isPaused(p=>{if(!p||!o.playing||!quiet())return;const k=deckOf(o);o.playing=o.live=false;if(k){D[k].play=false;paint(k)}else if(on)snd.click()})});
 w.bind(E.PLAY,()=>{o.hand=!o.playing&&performance.now()-o.cmd>300});
 // stay silent until the song is where the film is
 w.bind(E.PLAY_PROGRESS,e=>{const p=e.currentPosition,now=performance.now();
  // playing though the deck is stopped: follow the person who pressed it, or else stop it
  if(!o.playing&&now-o.cmd>600&&p>0){const k=deckOf(o);if(o.hand&&k&&heardAt(k)&&!away&&on){D[k].play=true;paint(k)}else{o.cmd=now;w.pause()}o.hand=false;return}
  if(!(p>0)||!o.playing||now-o.since<120)return;
  // a jump also reports a position, so wait until time really moves
  const d=p-o.lp;o.lp=p;if(o.live&&!o.cue&&Math.abs(d)>2500&&quiet()&&!document.hidden){const k=deckOf(o);if(k)o.base=p-D[k].p*D[k].dur*1000}
  if(!(d>5&&d<2500))return;o.tries=0;o.pos=p;o.posAt=now;if(!o.cue){o.live=true;return}const to=aim(o);if(to===null||Math.abs(p-to)<900){o.cue=false;o.live=true}else if(now-o.sk>1200){o.sk=now;w.seekTo(to)}});
 songUI();return o}
// load a song before it is needed
function ahead(id){if(lean||mus!=='sc'||!SONG[id])return;player(SONG[id])}
function next2(){const o=D[other(live)].r;ahead(o.id);if(ROOM>4){ahead(after(D[live].r).id);ahead(after(o).id)}}
// 14 times a second: which songs should be heard, and how loud
function scSync(){const b=$('top').getBoundingClientRect().bottom/innerHeight;if(b<(away?.5:.35)!==away){away=!away;$('bar').classList.toggle('in',away)}
 if(mus!=='sc')return;const now=performance.now(),want=new Map;
 if(on){if(away)want.set(player(SITE,null,'S'),60);else for(const k of'AB'){if(!D[k].play||held===k)continue;const v=Math.round(100*Math.sin(Math.min(1,Math.max(0,(k==='A'?65-x:x-35)/30))*Math.PI/2));if(v)want.set(player(songOf(k)),v)}}
 // until the new song is ready, the one before it plays on
 const list=[...want.keys()];if(list.length&&!list.some(o=>o.live)){gap||=now;if(now-gap<7000)for(const[o,v]of heard)if(o.live&&!want.has(o))want.set(o,v)}else{gap=0;heard=new Map(want)}
 const calm=on&&!gap&&!ios&&!lean;if(calm&&![...POOL.values()].some(o=>o.warming||o.busy)){const o=[...POOL.values()].find(o=>!o.warm&&!o.playing&&!want.has(o)&&!o.dead);if(o){o.warming=true;o.tries=0;o.at=0}else{const n=D.A.r.id+D.B.r.id+live;if(nexted!==n){nexted=n;next2()}}}
 for(const o of POOL.values()){if(o.busy)continue;const v=want.get(o)||0,run=v>0||o.warming;
  if(run&&!o.playing){o.playing=true;o.live=false;o.lp=NaN;o.since=o.cmd=now;o.tries=0;o.at=0}
  // repeat play until sound moves; a song that never starts gives way to the spare
  if(run&&!o.live&&now-o.at>1300){o.at=now;if(o.tries++<4){const to=o.cue&&aim(o);if(to&&!o.sk){o.sk=now;o.w.seekTo(to)}o.w.play()}else if(v&&o.key!=='S'){if(!o.dead){o.dead=true;o.playing=false;o.w.pause();songUI();continue}}else{o.warming=false;o.warm=true}}
  if(run&&o.cue&&!o.sk&&o.warm){const to=aim(o);if(to!==null){o.sk=now;o.w.seekTo(to)}}
  if(o.warming&&o.live&&!v){o.warming=false;o.warm=true}
  const mute=held&&!away&&o.key===songOf(held)[2];o.vol=mute?0:o.live||o.warm&&v?o.vol+Math.max(-12,Math.min(14,v-o.vol)):0;const n=Math.round(o.vol);if(n!==o.sent){o.sent=n;o.w.setVolume(n)}
  if(!v&&!o.warming&&o.playing&&n===0){o.playing=o.live=false;o.cmd=now;o.w.pause()}
  // a waiting song sits at its starting point, loaded
  if(!o.playing&&o.warm&&o.key!=='S'&&now-o.cmd>250){const to=aim(o);if(to!==null&&Math.abs(o.pos-to)>700){o.pos=to;o.cue=true;o.sk=o.cmd=now;o.w.seekTo(to)}}}}
let nexted='';
// pointing at a record or a project name is enough to start loading its song
{let t;const near=(e,id,ms)=>{e.addEventListener('pointerenter',()=>{clearTimeout(t);t=setTimeout(()=>ahead(id),ms)});e.addEventListener('pointerdown',()=>ahead(id))};
 document.querySelectorAll('.sleeve').forEach(e=>near(e,e.dataset.id,70));document.querySelectorAll('#names li>button').forEach((e,i)=>near(e,T[i].id,250))}
$('both').onclick=()=>{setX(live==='A'?(mixing()?20:49):mixing()?80:51);songUI()};$('bsnd').onclick=()=>snd.click();

// ---- welcome: browsers only allow sound after a click, so ask for it once ----
// a needle touching the record, to fill the moment before the song arrives
function needle(){if(!ac)return;const t=ac.currentTime+.03;hit(ac.destination,t,.09,.35,240,'lowpass');for(let i=0;i<16;i++)hit(ac.destination,t+.12+Math.random()*1.3,.012,.05+Math.random()*.09,2600,'bandpass',1.5)}
function welcome(){const d=$('hello'),seen=k=>{try{return k?sessionStorage.setItem('quiet',1):sessionStorage.getItem('quiet')}catch{}};if(seen()||!d.showModal)return;
 document.body.classList.add('dark');d.showModal();scBoot();const go=yes=>{if(d.open)d.close();document.body.classList.remove('dark');D[live].p=0;cue(live);tick();if(yes&&!on){snd.click();needle()}if(!yes)seen(1)};
 $('yes').onclick=()=>go(true);$('no').onclick=()=>go(false);d.oncancel=()=>go(false)}

const names=[...document.querySelectorAll('.sleeve')].map(e=>e.dataset.id);
function route(){const i=location.hash.slice(1);if(names.includes(i)&&D[live].r.id!==i)load(i,true)}
addEventListener('hashchange',route);
function start(d){if(d?.a&&by(d.a)&&by(d.b)){D.A.r=by(d.a);D.B.r=by(d.b);for(const k in eq)eq[k]=d.eq?.[k]??50;x=d.x;live=x<50?'A':'B';xf.value=x}for(const k in eq)turn(k,eq[k]);show();fit();if(!d?.a)route();sndUI();if(!d?.a)welcome();requestAnimationFrame(frame)}
const h=window.claude?.hot;h?.snapshot?.(()=>({a:D.A.r.id,b:D.B.r.id,x,eq}));h?.ready?h.ready(start):start(h?.data);
}
