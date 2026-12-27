// Films: each is drawn from the time t in seconds, on a 1920x1080 stage, so the vinyl can scrub it.
const FILMS={};
{
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const out=k=>k>=1?1:1-Math.pow(2,-10*k),io=k=>k<.5?8*k**4:1-Math.pow(-2*k+2,4)/2,back=k=>k<=0?0:k>=1?1:1+2.3*(k-1)**3+1.3*(k-1)**2;
const add=(p,c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;p.append(e);return e};
const words=s=>s.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');
// words rise out of a mask, then leave upwards
const say=(e,t,a,b=1e9)=>{e.style.visibility=t>a-.05&&t<b+.6?'visible':'hidden';[...e.querySelectorAll('.w>span')].forEach((w,i)=>{const y=(1-out(seg(t,a+i*.055,a+i*.055+.7)))*110-io(seg(t,b+i*.02,b+i*.02+.4))*115;w.style.transform=`translateY(${y}%)`})};
const at=(e,x,y,s=1,o=1,r=0)=>{e.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;e.style.opacity=o;e.style.visibility=o<.004?'hidden':'visible'};

// Real reviews from the CXPilot demo data (Amazon Reviews 2023). hit = cited by the finding.
const RV=[
[5,'They fit very well in the ears and don’t fall out'],[1,'Quit working after a few months',1],[5,'I highly recommend this'],[2,'Stopped working after only 1 year'],[5,'It’s soooo super easy, super quick and compact!'],[1,'It has not produced a single ice cube'],
[5,'Great earbuds'],[5,'It makes 9 cubes every 8 minutes'],[1,'Stopped working after only six months.',2],[5,'Good earbuds'],[2,'The cooling element went up'],[2,'Very pleased with our purchase'],
[2,'It is a little loud'],[1,'Worked great for a few months then completely stopped working.',3],[5,'The sound quality was better on these'],[5,'It’s a worry free purchase'],[3,'I bought it in March and it Died in October.'],[5,'He’s in love with this ice maker now!!!'],
[2,'Small ice maker but produces a good amount of ice'],[2,'Heard a loud sound, then a slight burning smell'],[3,'It produced ice quickly'],[1,'Stopped working in less than a year',4],[3,'Loved having the ice available'],[3,'Then it worked poorly'],
[2,'It has served me well for about 4 months'],[5,'They are very secure'],[5,'My ice maker didn’t even last a year',5],[2,'So far NOT happy with the product'],[5,'Connected easily and sound great'],[2,'Would look to get more than a year of use from it']];
const star=n=>`<i class="st">${'★'.repeat(n)}<u>${'★'.repeat(5-n)}</u></i>`;
const GX=500,GY=262,CW=462,CH=226;
FILMS.cxpilot={dur:23,cues:[0,.27,.74],build(st){st.className='film cxf';const F=this;
 F.wall=add(st,'fwall');F.cards=[];
 for(let r=-2;r<8;r++)for(let c=-2;c<9;c++){const v=r>=0&&r<5&&c>=0&&c<6?RV[r*6+c]:null,e=add(F.wall,'rv'+(v?'':' bl'),v?star(v[0])+`<p>${v[1]}</p>`:'<b></b><b></b><b style="width:55%"></b>');F.cards.push({e,c,r,v,x:c*GX+(r&1?-150:60),y:r*GY,d:Math.abs((c*7+r*5)%9)/9})}
 F.lines=document.createElementNS('http://www.w3.org/2000/svg','svg');F.lines.setAttribute('viewBox','0 0 1920 1080');F.lines.setAttribute('class','ln');st.append(F.lines);F.lines.innerHTML='<path pathLength="1"/>'.repeat(5);
 F.n=add(st,'big','<b></b>');F.n1=add(st,'cap',words('reviews. Nobody can read them all.'));
 F.s2=add(st,'ttl',words('It finds the complaints that match'));
 F.c1=add(st,'claim',`<h4>${words('“Units stop working within the first year”')}</h4><div class="v ok">Backed by 5 reviews</div>`);
 F.c2=add(st,'claim two',`<h4>${words('“Failures are going up”')}<s></s></h4><div class="v no">No earlier data to compare. Not claimed.</div>`);
 F.s3=add(st,'ttl',words('Then it checks its own claims'));
 F.s4=add(st,'ttl',words('And waits for a person'));
 F.act=add(st,'act','<small>Proposed action</small><h4>Investigate reports of ice makers stopping after a few months</h4><div class="bt"><span class="ap"><em>Approve</em></span><span>Reject</span></div>');
 F.ring=add(st,'ring');F.cur=add(st,'cur','<svg viewBox="0 0 24 24"><path d="M4 2l15 12h-8l-4 7z"/></svg>');
 F.wipe=add(st,'wipe');F.end=add(st,'end',`<h3>${words('CXPilot')}</h3><p>${words('Finds the problem. Shows the proof.')}<br>${words('Waits for your yes.')}</p>`)},
draw(t){const F=this,
 pull=io(seg(t,1.35,3.5)),fx=1*GX+60+CW/2,fy=2*GY+CH/2,z=mix(3.05+t*.06,.66,pull),cx=mix(fx,2.72*GX,pull)+Math.max(0,t-3)*26,cy=mix(fy,2.2*GY,pull),dim=io(seg(t,3.1,3.9));
 const go=io(seg(t,6.15,7.0));
 F.cards.forEach(k=>{const{e,x,y,v,d}=k,hit=v&&v[2];
  let sx=960+(x-cx)*z,sy=540+(y-cy)*z,s=z,o=1,ro=0;
  if(hit){const i=hit-1,q=io(seg(t,6.75+i*.11,7.75+i*.11)),L=seg(t,13.900,14.7);sx=mix(sx,120,q)-io(L)*1100;sy=mix(sy,262+i*150,q);s=mix(s,1,q);
   const pop=Math.sin(seg(t,5.95+i*.09,6.45+i*.09)*Math.PI)*.12;s*=1+pop;e.style.setProperty('--lit',cl(1-dim+seg(t,5.95+i*.09,6.2+i*.09)));e.style.zIndex=5;e.classList.toggle('row',t>7.25+i*.11);
   const hot=t>9.55+i*.16&&t<11.6;e.classList.toggle('hot',hot)}
  else{const f=seg(t,6.35+d*.35,7.35+d*.35);sy+=f*f*1250;ro=f*(d-.5)*26;o=1-seg(f,.75,1);e.style.setProperty('--lit',1-dim)}
  at(e,sx,sy,s,t>16&&hit?0:o,ro)});
 F.n.firstChild.textContent=Math.round(154886*out(seg(t,3.3,5.0))).toLocaleString('en-US');
 {const a=out(seg(t,3.2,3.9)),b=io(seg(t,5.65,6.1));at(F.n,0,(1-a)*90-b*120,1,Math.min(seg(t,3.2,3.45),1-b))}
 say(F.n1,t,3.9,5.6);say(F.s2,t,6.6,9.0);say(F.s3,t,9.5,13.7);
 const L=io(seg(t,13.85,14.65))*-1300;
 {const h=F.c1;h.style.visibility=t>9.1&&t<14.7?'visible':'hidden';h.style.transform=`translate(${L}px,0)`;say(h.firstChild,t,9.2);if(t<9.1||t>14.7)h.firstChild.style.visibility='hidden';
  const nr=cl(Math.floor((t-10.0)/.16)+1,0,5),k=out(seg(t,9.95,10.5));h.children[1].textContent=`Backed by ${nr} review${nr===1?'':'s'}`;h.children[1].style.cssText=`opacity:${seg(t,9.95,10.1)};transform:translateX(${(1-k)*-40}px)`}
 {const h=F.c2;h.style.visibility=t>11.4&&t<14.7?'visible':'hidden';h.style.transform=`translate(${L}px,0)`;say(h.firstChild,t,11.5);if(t<11.4||t>14.7)h.firstChild.style.visibility='hidden';h.querySelector('s').style.transform=`scaleX(${io(seg(t,12.35,12.8))})`;h.firstChild.style.opacity=mix(1,.6,seg(t,12.5,12.9));
  const k=out(seg(t,12.75,13.25));h.children[1].style.cssText=`opacity:${seg(t,12.75,12.9)};transform:translateX(${(1-k)*-40}px)`}
 [...F.lines.children].forEach((p,i)=>{const y0=262+i*150+62;p.setAttribute('d',`M840 ${y0} C 925 ${y0}, 880 392, 978 392`);const k=io(seg(t,9.6+i*.16,10.15+i*.16));p.style.strokeDashoffset=1-k;p.style.opacity=k>0?1-seg(t,11.300,11.700):0});
 say(F.s4,t,14.5,17.9);
 {const k=out(seg(t,14.3,15.2)),press=Math.sin(seg(t,16.55,16.85)*Math.PI);at(F.act,(1-k)*1800,0,1-press*.012,t>14.25&&t<19.2?1:0);const ap=F.act.querySelector('.ap'),dn=t>16.7;ap.classList.toggle('dn',dn);ap.firstChild.textContent=dn?'Approved':'Approve';ap.style.transform=`scale(${1-press*.07})`;
  const m=io(seg(t,15.3,16.45));at(F.cur,mix(1680,455,m),mix(1130,800,m)-Math.sin(m*Math.PI)*70,1-press*.14,t>15.2&&t<18.6?1:0);
  const r=out(seg(t,16.7,17.6));at(F.ring,440,786,.2+r*2.6,t>16.7?1-r:0)}
 {const k=io(seg(t,18.2,19.1));F.wipe.style.transform=`translate(-50%,-50%) scale(${k})`;F.wipe.style.visibility=k?'visible':'hidden'}
 say(F.end.children[0],t,18.8);say(F.end.children[1],t,19.3)}};

// ---- toolkit for the other films: F.L holds one function of time per moving thing ----
const INK='#17181a';
function kit(st,F){const el=(c,h,css)=>{const e=add(st,c,h);e.style.cssText=css;return e},K={
 T(t,a,b=1e9,{x=120,y=84,w=1680,sz=88,c='',al='left',wt=700}={}){const e=el('tx',words(t),`left:${x}px;top:${y}px;width:${w}px;font-size:${sz}px;color:${c};text-align:${al};font-weight:${wt}`);F.L.push(t=>say(e,t,a,b));return e},
 B(h,[x,y,w,hh],css,init,tw){const e=el('bx',h,`left:${x}px;top:${y}px;width:${w}px;height:${hh}px;${css}`);F.L.push(t=>{const p={x:0,y:0,s:1,o:1,r:0,...init};for(const[a,b,to,es]of tw)if(t>=a){const k=(es||io)(seg(t,a,b));for(const q in to)p[q]=mix(p[q],to[q],k)}at(e,p.x,p.y,p.s,p.o,p.r)});return e},
 pop(h,box,css,a,b=1e9,tw=[]){return K.B(h,box,css,{s:.6,o:0},[[a,a+.5,{s:1},back],[a,a+.15,{o:1}],...tw,...(b<1e8?[[b,b+.35,{o:0,s:.92}]]:[])])},
 P(d,a,b,{c='#fff',w=6,z=1e9}={}){const e=el('pa',`<svg viewBox="0 0 1920 1080"><path pathLength="1" d="${d}"/></svg>`,'inset:0'),p=e.querySelector('path');p.style.cssText=`stroke:${c};stroke-width:${w};fill:none;stroke-dasharray:1;stroke-linecap:round;stroke-linejoin:round`;F.L.push(t=>{const k=io(seg(t,a,b));p.style.strokeDashoffset=1-k;p.style.opacity=k>0?1-seg(t,z,z+.3):0});return p},
 N(v0,v1,a,b,z,[x,y,w],css,f=v=>Math.round(v).toLocaleString('en-US')){const e=el('bx num','',`left:${x}px;top:${y}px;width:${w}px;${css}`);F.L.push(t=>{e.textContent=f(mix(v0,v1,out(seg(t,a,b))));const k=out(seg(t,a,a+.6)),q=io(seg(t,z,z+.4));at(e,0,(1-k)*80-q*90,1,Math.min(seg(t,a,a+.2),1-q))});return e},
 cv(f){const c=document.createElement('canvas');c.width=1920;c.height=1080;c.className='cv';st.append(c);const g=c.getContext('2d');F.L.push(t=>{g.clearRect(0,0,1920,1080);f(g,t)})},
 on(f){F.L.push(f)},
 cur(p,clicks=[],a,b){const e=el('cur','<svg viewBox="0 0 24 24"><path d="M4 2l15 12h-8l-4 7z"/></svg>','');F.L.push(t=>{let x=p[0][1],y=p[0][2];for(let i=1;i<p.length;i++){const k=io(seg(t,p[i-1][3]??p[i-1][0],p[i][0]));x=mix(x,p[i][1],k);y=mix(y,p[i][2],k)}const c=clicks.reduce((m,q)=>Math.max(m,Math.sin(seg(t,q-.14,q+.16)*Math.PI)),0);at(e,x,y,1-c*.18,t>a&&t<b?1:0)})},
 END(n,a,l1,l2,{x=960,y=540,bg=INK,fg='#fff',c2='#ffffffb0',sz=250}={}){const w=el('wipe','',`left:${x}px;top:${y}px;background:${bg}`),h=el('tx',words(n),`left:120px;top:330px;width:1700px;font-size:${sz}px;color:${fg};font-weight:700;letter-spacing:-.055em;line-height:1`),p=el('tx',words(l1)+'<br>'+words(l2),`left:120px;top:650px;width:1700px;font-size:74px;color:${c2};font-weight:600`);
  F.L.push(t=>{const k=io(seg(t,a,a+.9));w.style.transform=`translate(-50%,-50%) scale(${k})`;w.style.visibility=k?'visible':'hidden';say(h,t,a+.6);say(p,t,a+1)})}};return K}
const def=(id,dur,cues,bg,fg,glow,fn)=>FILMS[id]={dur:dur+1.8,cues:cues.map(c=>c*dur/(dur+1.8)),glow,build(st){this.L=[];st.className='film nf';st.style.background=bg;st.style.color=fg;fn(kit(st,this))},draw(t){for(const f of this.L)f(t)}};
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)},card='border-radius:14px;background:#fff;color:#17181a;',mid='display:grid;place-items:center;text-align:center;';
window.FILMKIT={def,cl,seg,mix,out,io,back,rnd,card,mid,INK};
window.film=(r)=>{const f=Object.create(FILMS[r.id]);f.r=r;return f};
}
