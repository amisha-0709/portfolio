// The other twenty films. Times in seconds, positions on a 1920x1080 stage.
{const{def,cl,seg,mix,out,io,back,rnd,card,mid,INK}=FILMKIT,R=n=>[...Array(n).keys()];

def('reviews',19,[0,.27,.72],'#1d4fd8','#fff','#3f7bff',k=>{
 const hot=i=>i%11===4,H=R(330).filter(hot);
 k.cv((g,t)=>{for(let i=0;i<330;i++){const c=i%30,r=i/30|0,x0=75+c*61,y0=70+r*94,f=out(seg(t,.1+rnd(i)*1.5,.9+rnd(i)*1.5));if(f<=0)continue;let x=x0,y=mix(-60,y0,f),a=1,s=17;
  if(!hot(i)){a=mix(1,.22,seg(t,1.9,2.4))*(1-seg(t,5.4+rnd(i)*.5,6.2+rnd(i)*.5));y+=seg(t,5.4+rnd(i)*.5,6.4+rnd(i)*.5)**2*500}
  else{const j=H.indexOf(i),q=io(seg(t,5.6+j*.02,6.8+j*.02)),an=j/H.length*6.283,rr=j%2?150:235;a=mix(1,.22,seg(t,1.9,2.4)*(1-seg(t,5.0,5.4)));x=mix(x,960+Math.cos(an+t*.35)*rr,q);y=mix(y,610+Math.sin(an+t*.35)*rr,q);s=mix(17,24,q);
   const z=io(seg(t,9.3+(j%10)*.05,10.3+(j%10)*.05)),b=j%3;x=mix(x,410+b*550+((j/3|0)%5-2)*62,z);y=mix(y,700+((j/15|0)-.5)*66,z);a*=1-seg(t,13.0,13.4)}
  g.globalAlpha=a;g.fillStyle=hot(i)&&t>5?'#ffb020':'#fff';g.beginPath();g.arc(x,y,s,0,7);g.fill()}});
 k.N(0,47000,2.0,3.6,5.0,[0,300,1920],'font-size:360px;text-align:center',v=>Math.round(v/100)*100>=47000?'47,000+':(Math.round(v/100)*100).toLocaleString('en-US'));k.T('customer reviews, every quarter',2.7,5.0,{y:690,sz:74,al:'center',x:0,w:1920});
 k.T('I look for the complaint that keeps coming back',5.7,9.0);
 k.T('and take it to the team that can fix it',9.3,12.9);
 ['Product','Services','Technical'].forEach((n,i)=>k.pop(n,[170+i*550,470,480,400],'border-radius:20px;box-shadow:inset 0 0 0 6px #fff;font-size:62px;font-weight:700;padding:34px 40px;',9.5+i*.15,13));
 k.T('43 initiatives run with them',10.9,12.9,{y:920,sz:62});
 k.T('One regional rating went up',13.4,16.6);
 k.N(4.1,4.37,13.7,15.6,16.6,[120,300,1000],'font-size:420px',v=>v.toFixed(2));
 k.B('<i class="stars">★★★★★</i>',[1010,430,800,200],'',{o:0},[[13.7,14,{o:.3}],[16.6,16.9,{o:0}]]);const s=k.B('<i class="stars">★★★★★</i>',[1010,430,800,200],'width:max-content;color:#ffb020',{},[[16.6,16.9,{o:0}]]);k.on(t=>s.style.clipPath=`inset(0 ${100-(t<13.7?0:mix(82,87.4,out(seg(t,13.7,15.6))))}% 0 0)`);
 k.END('Ratings & Reviews',16.5,'Read what customers say.','Fix what keeps going wrong.',{sz:190})});

def('veltrix',21,[0,.26,.77],'#00695f','#fff','#12b3a2',k=>{
 k.B('<small>News</small><h4>Fire at semiconductor plant in Penang</h4>',[330,300,1260,430],card+'padding:56px 70px;border-radius:4px',{y:-900,r:-14},[[.2,1.2,{y:0,r:-3},out],[4.6,5.5,{x:-700,y:25,s:.32,r:0}],[10.4,10.9,{o:0}]]);
 k.T('The warning is often in the news first',1.3,4.7,{y:850,sz:84});
 k.T('Veltrix traces it through the business',5.4,10.2,{y:84});
 const cols=[[['Penang',540]],[['Sensor IC',420],['Semiconductor',680]],R(9).map(i=>['',250+i*78]),R(5).map(i=>['',320+i*110])],X=[290,730,1180,1600];
 const link=(a,b,ta,i)=>k.P(`M${a[0]} ${a[1]} C ${(a[0]+b[0])/2} ${a[1]}, ${(a[0]+b[0])/2} ${b[1]}, ${b[0]} ${b[1]}`,ta,ta+.7,{c:'#ffc14d',w:4,z:10.4});
 cols[1].forEach((n,j)=>link([430,540],[X[1]-130,n[1]],6.2+j*.1));cols[2].forEach((n,j)=>link([X[1]+130,cols[1][j%2][1]],[X[2]-70,n[1]],6.9+j*.05));cols[3].forEach((n,j)=>link([X[2]+70,cols[2][j*2][1]],[X[3]-60,n[1]],7.7+j*.06));
 cols[1].forEach((n,j)=>k.pop(n[0],[X[1]-130,n[1]-45,260,90],card+mid+'font-size:32px;font-weight:600',6.6+j*.1,10.4));cols[2].forEach((n,j)=>k.pop('',[X[2]-60,n[1]-27,120,54],card+'background:#ffc14d',7.3+j*.05,10.4));cols[3].forEach((n,j)=>k.pop('',[X[3]-40,n[1]-40,80,80],card+'border-radius:50%',8.1+j*.06,10.4));
 [['2 parts',X[1]],['9 products',X[2]],['5 customers',X[3]]].forEach(([n,x],i)=>k.T(n,6.8+i*.7,10.2,{x:x-200,w:400,y:955,sz:46,al:'center'}));
 k.N(0,55.45,10.7,12.1,13.0,[0,330,1920],'font-size:330px;text-align:center',v=>'₹'+v.toFixed(2)+' cr');k.T('of sales at risk',11.2,13.0,{x:0,w:1920,y:710,sz:80,al:'center'});
 k.T('It ranks the answers. A person decides.',13.1,16.2);
 [['Switch to an approved supplier','Costs ₹1.2 lakh'],['Move stock to the best products','Costs nothing']].forEach(([a,b],i)=>k.pop(`<h4>${a}</h4><p>${b}</p>`,[120+i*860,330,820,430],card+'padding:52px 60px',13.4+i*.15,16.3));
 k.pop('Head of Supply Chain: approved',[120,820,980,120],mid+'border-radius:14px;background:#ffc14d;color:#17181a;font-size:50px;font-weight:700',14.9,16.3);
 k.T('Replayed on 18 made-up disruptions',16.4,19);
 k.B('',[120,430,1680,210],'border-radius:12px;background:#003f39',{o:0},[[16.5,16.8,{o:1}],[19,19.2,{o:0}]]);const b=k.B('',[120,430,1680,210],'border-radius:12px;background:#ffc14d',{},[[19,19.2,{o:0}]]);k.on(t=>b.style.width=1680*.347*out(seg(t,17.0,18.3))+'px');
 k.T('₹170.3 cr lost',16.7,19,{y:680,sz:66,x:1220,w:580,al:'right'});k.T('₹59.1 cr could have been protected',17.4,19,{y:680,sz:58,w:1120});
 k.END('Veltrix',19,'Sees the risk early.','Prices the way out.')});

def('voiceplay',19,[0,.24,.78],'#5426c9','#fff','#8a5cff',k=>{
 k.T('Most games need your hands',.2,4.0,{y:230,sz:160,w:1200});k.pop('TAP',[1460,390,300,300],mid+'border-radius:50%;background:#fff;color:#5426c9;font-size:80px;font-weight:700',.9,4.0);k.P('M1460 390 L1760 690',1.9,2.4,{c:'#ffb020',w:26,z:4});k.T('Many people can’t rely on theirs.',2.0,4.0,{y:800,sz:66,w:1100});
 const Q=112,bx=940,by=92;k.B(R(64).map(i=>`<u style="left:${i%8*Q}px;top:${(i/8|0)*Q}px;background:${(i+(i/8|0))%2?'#8d66ee':'#c8b6f8'}"></u>`).join(''),[bx,by,Q*8,Q*8],'overflow:hidden;border-radius:16px',{x:1100},[[4.2,5.2,{x:0},out],[14.9,15.7,{x:1100}]]).classList.add('board');
 const pc=(g,c,r,tw,col)=>k.B(g,[bx+c*Q,by+r*Q,Q,Q],mid+`font-size:98px;line-height:1;color:${col}`,{x:1100},[[4.3,5.3,{x:0},out],...tw,[14.9,15.7,{x:1100}]]);
 '♜♞♝♛♚♝♞♜'.split('').forEach((g,c)=>pc(g,c,0,[],INK));R(8).forEach(c=>pc('♟',c,1,c===2?[[10.0,10.7,{y:2*Q}]]:[],INK));
 R(8).forEach(c=>pc('♟',c,6,c===4?[[8.3,9.1,{y:-2*Q}]]:[],'#fff'));'♜♞♝♛♚♝♞♜'.split('').forEach((g,c)=>pc(g,c,7,c===6?[[13.2,13.6,{y:-2*Q}],[13.6,14,{x:-Q}]]:[],'#fff'));
 k.T('Here you just talk',4.7,14.6,{w:760,sz:104});
 const mouth=[[6.2,8.2],[11,13]];k.cv((g,t)=>{g.fillStyle='#fff';const a=mouth.some(([p,q])=>t>p&&t<q);if(t<4.9||t>14.8)return;for(let i=0;i<26;i++){const h=a?30+150*Math.abs(Math.sin(i*1.7+t*9)*Math.sin(i*.6+t*5)):14;g.beginPath();g.roundRect(120+i*28,560-h/2,16,h,8);g.fill()}});
 k.T('“e2 se e4”',6.4,10.6,{y:720,sz:120,w:780});k.T('“ghoda f3”',11.2,14.7,{y:720,sz:120,w:780});k.T('Hindi, English or a mix of both',7.4,14.6,{y:900,sz:46,w:780,wt:600});
 k.T('One tap to allow the microphone.',15.2,17.4,{y:360,sz:100});k.T('After that, no hands at all.',15.7,17.4,{y:520,sz:100});
 k.END('VoicePlay',17.2,'Ludo and chess,','played entirely by voice.')});

def('launch-pulse',19,[0,.27,.74],'#0f7a46','#fff','#22c074',k=>{
 k.T('A new product gets 90 days',.2,4.6,{y:150,sz:124});k.T('while its problems can still be fixed',.8,4.6,{y:330,sz:84});
 k.cv((g,t)=>{const o=seg(t,.5,.8)*(1-seg(t,4.6,5));g.globalAlpha=o;const p=out(seg(t,.9,4.4))*90;for(let i=0;i<=90;i++){const h=i%30===0?190:i%10===0?130:80;g.fillStyle=i<=p?'#fff':'#ffffff45';g.fillRect(120+i*18.6,760-h,8,h)}g.fillStyle='#ffd23f';g.fillRect(120+p*18.6-3,540,14,250)});
 k.N(0,90,.9,4.4,4.6,[120,810,1000],'font-size:130px',v=>'Day '+Math.round(v));
 const S=['Reviews','Testing','Marketing','Sales','Sentiment'],P=[[150,360,-7],[1370,300,6],[260,790,5],[1290,800,-5],[760,560,3]];
 k.T('The signals lived in five places',4.9,7.7);
 S.forEach((n,i)=>k.B(n,[P[i][0],P[i][1],440,130],card+'padding:0 40px;display:flex;align-items:center;font-size:52px;font-weight:700',{o:0,s:.6,r:P[i][2]},[[5+i*.12,5.5+i*.12,{o:1,s:1},back],[7.7+i*.08,8.7+i*.08,{x:120-P[i][0],y:270+i*146-P[i][1],r:0}],[13.6,14,{o:0}]]));
 k.T('So I built one scorecard',8.2,13.5);
 [.82,.62,.34,.74,.68].forEach((v,i)=>{k.B('',[600,270+i*146,1200,130],'border-radius:14px;background:#0a5a33',{o:0},[[8.7,9,{o:1}],[13.6,14,{o:0}]]);const b=k.B('',[600,270+i*146,1200,130],'border-radius:14px;background:#fff',{},[[13.6,14,{o:0}]]);k.on(t=>{b.style.width=1200*v*out(seg(t,9+i*.12,10.4+i*.12))+'px';b.style.background=i===2&&t>10.9?'#ffd23f':'#fff'})});
 k.pop('Gap found early',[1030,575,560,104],mid+'font-size:52px;font-weight:700;color:#ffd23f',11.1,13.5);
 k.T('Updated by hand, once a week',14.0,15.5);k.T('Now it refreshes every day',15.6,17.2);
 R(7).forEach(i=>k.pop('',[120+i*244,380,216,380],'border-radius:16px;background:#0a5a33',14.1+i*.05,17.2));k.pop('',[120,380,216,380],'border-radius:16px;background:#ffd23f',14.5,17.2);R(6).forEach(i=>k.pop('',[364+i*244,380,216,380],'border-radius:16px;background:#ffd23f',15.7+i*.11,17.2));
 k.END('90-Day Launch Pulse',17,'One view of every launch,','while there’s time to act.',{sz:172})});

def('mystery-class',20,[0,.27,.78],'#14110b','#f4ead2','#d9a441',k=>{const G='#e2ad4b';
 k.P('M960 150 A390 390 0 1 1 959 150',.1,1.2,{c:G,w:10,z:4.3});k.on(()=>{});
 const hand=(l,w,f)=>{const e=k.B('',[960-w/2,540-l,w,l],`background:${G};border-radius:${w}px;transform-origin:50% 100%`,{o:0},[]);k.on(t=>{e.style.opacity=seg(t,.5,.8)*(1-seg(t,4.2,4.5));e.style.visibility=t<4.6?'visible':'hidden';e.style.transform=`rotate(${f(io(seg(t,.6,2.4)))}deg)`})};hand(210,20,q=>240+q*22.5);hand(310,12,q=>q*270);
 k.T('8:45. The exam paper is gone.',2.2,4.3,{y:950,sz:84,al:'center',x:0,w:1920});
 k.T('Four people were in the building',4.7,8.2);
 [['Prof. Mehta','Set the paper'],['Riya','Had a deadline'],['Kabir','Had a lot to lose'],['Ramesh','Guards the gate']].forEach(([n,d],i)=>k.B(`<svg viewBox="0 0 100 80"><circle cx="50" cy="27" r="17"/><path d="M16 80c2-24 16-32 34-32s32 8 34 32"/></svg><h5>${n}</h5><p>${d}</p>`,[120+i*430,280,390,640],`border-radius:8px;background:#231d12;box-shadow:inset 0 0 0 3px #6d5526;padding:40px;color:#f4ead2`,{y:900,r:(i-1.5)*6},[[4.9+i*.13,5.8+i*.13,{y:0,r:0},out],...(i===3?[[8.2,9.2,{x:-1290}],[14.9,15.4,{o:0}]]:[[8.2,9,{y:1000}]])]).classList.add('sus'));
 k.T('Ask them anything, out loud',8.6,11.4,{x:620,w:1200,sz:80});
 k.cv((g,t)=>{if(t<8.9||t>11.4)return;g.fillStyle=G;for(let i=0;i<40;i++){const h=20+170*Math.abs(Math.sin(i*1.3+t*8)*Math.sin(i*.5+t*4));g.beginPath();g.roundRect(640+i*28,430-h/2,15,h,7);g.fill()}});
 k.T('“Did anyone go upstairs?”',9.1,11.4,{x:640,y:600,w:1200,sz:76});
 k.pop('<h4>“After Professor sahab came down, nobody went up. Nobody.”</h4>',[640,300,1160,330],'border-radius:14px;background:#f4ead2;color:#17130a;padding:44px 54px',11.6,15);
 k.pop('<h5>Lobby Security Register</h5>',[930,760,870,170],`border-radius:14px;background:${G};color:#17130a;padding:46px 54px`,12.6,15);
 k.P('M760 610 C 720 760, 800 860, 940 850',13.1,13.8,{c:'#e2483a',w:9,z:15});k.T('Does the story hold?',13.6,14.9,{x:640,w:1200});
 k.T('One accusation, scored out of 100',15.6,18.2);k.N(0,100,15.8,17.3,18.2,[120,310,1700],'font-size:430px',v=>''+Math.round(v));k.T('Every point is explained.',16.5,18.2,{y:850,sz:74});
 k.END('Mystery Class',18.1,'Everyone has a story.','Not everyone is telling the truth.',{bg:G,fg:'#17130a',c2:'#17130ac0',sz:230})});

def('findthat',19,[0,.29,.77],'#e7e2fb','#17181a','#8b72f0',k=>{const V='#5a3fd0',W='that purple project website I saw last week';
 const e=k.B('<span></span>',[210,430,1500,190],card+'border-radius:95px;padding:0 70px;display:flex;align-items:center;font-size:62px;font-weight:600',{s:.8,o:0},[[.2,.8,{s:1,o:1},out],[4.7,5.6,{y:-370,s:.82}],[14.4,14.8,{o:0}]]);k.on(t=>{const n=Math.floor(seg(t,.8,3.4)*W.length),s=W.slice(0,n),w=[['purple',6.1],['website',7.7],['last week',9.3]];e.firstChild.innerHTML=w.reduce((h,[x,a])=>t>a?h.replace(x,`<b style="background:${V};color:#fff;border-radius:10px;padding:0 12px">${x}</b>`):h,s)+(t<3.6&&Math.sin(t*9)>-.3?'|':'')});
 k.T('You remember it. Not what it was called.',1.6,4.6,{y:720,sz:84,al:'center',x:0,w:1920});
 const N=66,win=38;k.cv((g,t)=>{for(let i=0;i<N;i++){const c=i%11,r=i/11|0,f=out(seg(t,4.9+rnd(i)*.7,5.7+rnd(i)*.7));if(f<=0)continue;const pu=i===win||i%4===2,we=i===win||i%3===2,la=i===win,go=pu?we?la?99:9.6:8.0:6.4,q=seg(t,go+rnd(i)*.3,go+.6+rnd(i)*.3);let x=105+c*157,y=300+r*122,w=138,h=100,a=f*(1-q),z=io(seg(t,10.9,11.9));if(la){x=mix(x,460,z);y=mix(y,280,z);w=mix(w,1000,z);h=mix(h,620,z);a*=1-seg(t,14.4,14.8)}else a*=1-seg(t,10.7,11);
   y+=(1-f)*80+q*70;g.globalAlpha=a;g.fillStyle=pu?'#7b5cf0':['#fff','#cfe0d6','#f5d7a8'][i%3];g.beginPath();g.roundRect(x,y,w,h,mix(12,24,la?z:0));g.fill();g.fillStyle='#ffffffb0';if(!pu)g.fillStyle='#17181a30';if(we){g.fillRect(x+w*.08,y+h*.14,w*.84,h*.08);g.fillRect(x+w*.08,y+h*.34,w*.38,h*.5);g.fillRect(x+w*.54,y+h*.34,w*.38,h*.22);g.fillRect(x+w*.54,y+h*.62,w*.38,h*.22)}else for(let l=0;l<4;l++)g.fillRect(x+w*.12,y+h*(.18+l*.18),w*(l===3?.4:.76),h*.08)}});
 k.T('Found.',11.9,14.3,{y:920,sz:100,al:'center',x:0,w:1920});
 k.T('A right answer in the top five',14.8,17.2);k.T('for 100 of 115 test searches',15.1,17.2,{y:185});
 k.cv((g,t)=>{const o=1-seg(t,17.1,17.4);for(let i=0;i<115;i++){const f=back(seg(t,15+i*.008,15.4+i*.008));if(!f)continue;const x=150+i%23*74,y=440+(i/23|0)*110;g.globalAlpha=o;g.fillStyle=i<100&&t>15.7+i*.01?V:'#c9bff2';g.beginPath();g.arc(x,y,28*Math.max(0,f),0,7);g.fill()}});
 k.END('FindThat',17.1,'Search by what you remember.','It stays on your computer.',{bg:V})});

def('sprinto',21,[0,.24,.78],'#f4e8d2','#2a1a08','#e98a3a',k=>{const O='#e0651b',D='#2a1a08';
 R(6).forEach(i=>k.B(['raises Series A','new round closes','raises $30M Series B','secures funding','Series C announced','seed to Series A'][i],[60+(i%2)*930,90+i*155,860,120],card+`border-radius:6px;padding:0 40px;display:flex;align-items:center;font-size:50px;font-weight:600;color:${i===2?D:'#a89a84'}`,{x:i%2?1100:-1100},[[.1+i*.12,1+i*.12,{x:0},out],...(i===2?[[3.9,4.5,{o:0}]]:[[3.7,4.4,{x:i%2?1100:-1100}]])]));
 k.pop('Who should we write to?',[960,400,840,420],`border-radius:20px;background:${O};color:#fff;padding:60px;font-size:108px;line-height:1.04;font-weight:700;letter-spacing:-.04em`,1.7,3.8);
 k.T('It reads the news, then the company’s own site',4.3,8.6,{sz:78});
 k.pop('<h4>Ledgerly</h4><p>Raised $30M, Series B</p>',[120,270,640,260],card+'padding:46px 54px',4.6,8.7);k.T('Demo company, not a real one',5,8.6,{y:560,sz:38,wt:600,w:640});
 const seg5=[['Hiring for compliance',.25],['Growing fast',.15],['No certificate yet',.15],['Security-minded buyers',.1],['Runs in the cloud',.1]],cs=['#7a4a1a',O,'#2f7d57','#e6b32e','#2f55c9'];let ac=0;seg5.forEach(([n,w],i)=>{const x=860+ac*940;ac+=w;const b=k.B('',[x,300,w*940,150],`background:${cs[i]}`,{},[[8.7,9,{o:0}]]);b.style.transformOrigin='0 0';k.on(t=>b.style.width=w*940*out(seg(t,5.6+i*.35,6.1+i*.35))+'px');k.pop(`<i style="background:${cs[i]}"></i>${n}`,[860,620+i*76,700,66],'display:flex;align-items:center;gap:22px;font-size:46px;font-weight:600',5.7+i*.35,8.7)});k.P('M860 480 H1800',5.3,5.7,{c:'#2a1a0840',w:6,z:8.7});
 k.N(0,75,5.6,7.6,8.7,[1530,640,300],'font-size:230px;text-align:right',v=>''+Math.round(75*Math.min(1,-Math.log2(Math.max(1e-9,1-v/75))/10)));
 k.T('Finds the person. Drafts the email.',9.1,16.0,{sz:84});
 k.pop('<h5>Mira Shah</h5><p>Head of Security</p>',[120,300,480,220],`border-radius:14px;background:${D};color:#fff;padding:44px 48px`,9.4,16);
 const tx='Hi Mira, I noticed you’re hiring a GRC Manager to own the SOC 2 program. Worth a 30-minute call next week?',m=k.pop('<p></p>',[680,300,1120,430],card+'padding:54px 60px;font-size:60px;line-height:1.25;font-weight:500',9.9,16);k.on(t=>{const s=tx.slice(0,Math.floor(seg(t,10.2,12.4)*tx.length));m.firstChild.innerHTML=t>13.2?s.replace('30-minute',`<s style="color:${O}">30</s> <b style="color:${O}">15-minute</b>`):s});
 k.pop('Your edit teaches the next draft',[680,790,1120,120],mid+`border-radius:14px;background:${O};color:#fff;font-size:52px;font-weight:700`,13.8,16);
 k.T('Nothing is sent',16.4,18.9,{y:330,sz:200});k.T('until you say so.',16.8,18.9,{y:550,sz:200,c:O});
 k.END('Lead Discovery',18.8,'From funding news','to a first email worth sending.',{bg:D,sz:220,c2:'#f0b98a'})});

def('claimguard',20,[0,.24,.8],'#14224a','#fff','#4a78ff',k=>{const X='#ff5a4a',Y='#43d19a',A=['“The #1 note app”','“2x faster”','“$4.99/month”'];
 k.T('Fernpad Pro is the #1 note app for busy people.',.2,4.2,{y:250,sz:124,w:1650});k.T('Capture ideas 2x faster with AI. $4.99/month.',1,4.2,{y:550,sz:124,w:1650});k.T('Can you publish this ad?',2.6,4.2,{y:910,sz:66,c:'#9fb8ff'});
 k.T('It depends where',4.6,11.4);
 ['UK','US','India'].forEach((n,i)=>k.pop(n,[900+i*310,250,280,110],mid+'font-size:66px;font-weight:700',4.8+i*.12,11.5));
 const ok=[[0,0,0],[0,0,0],[0,1,0]];A.forEach((n,r)=>{k.pop(n,[120,400+r*190,740,160],card+'padding:0 44px;display:flex;align-items:center;font-size:58px;font-weight:700',5.1+r*.14,11.5);R(3).forEach(c=>k.pop(ok[r][c]?'✓':'✕',[900+c*310,400+r*190,280,160],mid+`border-radius:14px;font-size:100px;font-weight:700;color:#14224a;background:${ok[r][c]?Y:X}`,6.3+r*.75+c*.2,11.5))});
 k.T('A price can pass in one country and fail in the next',9,11.4,{y:975,sz:50,wt:600,c:'#c3d2ff'});
 k.T('Then it checks the proof',11.9,15.8);
 k.pop('The ad says',[120,300,760,80],'font-size:50px;font-weight:600;color:#9fb8ff',12.1,15.9);k.N(0,2,12.2,12.8,15.9,[120,380,760],'font-size:400px',v=>Math.round(v)+'x');
 k.pop('The evidence says',[1000,300,800,80],'font-size:50px;font-weight:600;color:#9fb8ff',13,15.9);k.N(0,30,13.1,14,15.9,[1000,380,880],`font-size:400px;color:${Y}`,v=>Math.round(v)+'%');k.P('M110 610 H560',14.2,14.7,{c:X,w:22,z:15.9});
 k.T('A person approves this exact version',16.1,18.3,{});k.pop('<h4>Version 2</h4>',[120,330,900,230],card+'padding:66px 60px',16.3,18.4);k.pop('Approved',[1080,330,560,230],mid+`border-radius:14px;background:${Y};color:#14224a;font-size:90px;font-weight:700`,17,18.4);k.T('Change one word and it needs approval again.',17,18.3,{y:680,sz:66});
 k.END('ClaimGuard',18.2,'Catches risky claims','before the ad goes out.',{bg:'#4a78ff'})});

def('vi-prepaid',20,[0,.3,.78],'#f2a900','#17181a','#ffb91f',k=>{const g0=[[1,0],[0,1],[1,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[0,3],[2,3],[4,3],[5,3],[6,3],[0,4],[1,4],[2,4],[1,5],[2,5],[1,6]];
 k.T('Vi’s biggest circle is losing people',.2,5.8);
 g0.forEach(([c,r],i)=>k.B('',[120+c*122,250+r*112,110,100],`border-radius:10px;background:${i===17?'#d3202f':'#17181a'}`,{s:0},[[.4+(c+r)*.09,.9+(c+r)*.09,{s:1},back],...(i===17?[[2.2,2.5,{s:1.35}],[2.5,2.8,{s:1.12}],[5.7,6,{o:0}]]:[[2.2,2.7,{o:.35}],[5.7,6,{o:0}]])]));
 k.N(0,20545,2.5,4.0,5.8,[1150,420,740],'font-size:170px',v=>'−'+Math.round(v).toLocaleString('en-US'));k.T('lines in Maharashtra, October 2026',3,5.8,{x:1155,y:630,w:660,sz:56,wt:600});
 k.T('So who might switch to Vi?',6.1,9.2);k.pop('Pune',[200,340,560,560],mid+'border-radius:50%;background:#17181a;color:#fff;font-size:92px;font-weight:700',6.4,14.9);k.pop('Home',[1160,340,560,560],mid+'border-radius:50%;background:#fff;font-size:92px;font-weight:700',7.4,14.9);
 k.T('First job, new city',6.7,14.7,{x:200,w:560,y:930,sz:50,al:'center',wt:600});k.T('Family already on Vi',7.7,14.7,{x:1160,w:560,y:930,sz:50,al:'center',wt:600});
 k.T('Someone whose family can share data',9.5,14.7);k.P('M1160 620 H760',9.6,10.4,{c:INK,w:10,z:14.9});R(4).forEach(i=>k.B('500 MB',[860,565,220,110],mid+'border-radius:55px;background:#d3202f;color:#fff;font-size:44px;font-weight:700',{x:280,o:0,s:.7},[[10.5+i*1.05,10.7+i*1.05,{o:1,s:1}],[10.6+i*1.05,11.4+i*1.05,{x:-330}],[11.3+i*1.05,11.5+i*1.05,{o:0}]]));
 k.T('The plan: a small test in Pune',15.1,18.2);['Check the signal first','Show the data sharing','Then ask them to switch'].forEach((n,i)=>k.pop(`<b>${i+1}</b>${n}`,[120,280+i*200,1300,170],card+'padding:0 50px;display:flex;align-items:center;gap:44px;font-size:70px;font-weight:700',15.3+i*.4,18.3));k.T('A proposal from public data. It hasn’t run.',16.7,18.2,{y:930,sz:50,wt:600});
 k.END('Vi Prepaid Case',18.1,'Find who has a reason to switch.','Test it before spending.',{sz:210,c2:'#f2a900'})});

def('decaymarket',19,[0,.26,.75],'#cfe05a','#17181a','#d3ec3f',k=>{
 k.T('Roses don’t wait for a sale',.2,4.5,{y:110,sz:130});
 const fl=(x,i)=>{const e=k.B('<svg viewBox="0 0 100 200"><path d="M50 80V195M50 140q24-22 34-4M50 160q-24-22-34-4" stroke="#2f6b3a" stroke-width="6" fill="none"/><g><circle cx="50" cy="28" r="17"/><circle cx="32" cy="46" r="17"/><circle cx="68" cy="46" r="17"/><circle cx="41" cy="66" r="17"/><circle cx="59" cy="66" r="17"/></g><circle cx="50" cy="49" r="12" fill="#7a0f24"/></svg>',[x,400,300,600],'transform-origin:50% 100%',{o:0,y:200},[]);e.classList.add('rose');k.on(t=>{const a=out(seg(t,.4+i*.15,1.2+i*.15)),w=io(seg(t,1.8+i*.2,4.2));e.style.transform=`translateY(${(1-a)*600}px) rotate(${w*(i-1.5)*9}deg) scaleY(${1-w*.13})`;e.style.opacity=1-seg(t,4.5,4.9);e.style.visibility=a&&t<5?'visible':'hidden';e.querySelector('g').style.fill=`color-mix(in srgb,#7d5a3c ${w*85}%,#d81f45)`})};R(4).forEach(i=>fl(250+i*370,i));
 k.T('So the price falls as the value does',5.0,9.6);
 k.P('M200 290 V900 H1780',5.1,5.8,{c:INK,w:8,z:14});
 const cu=(f,c,a,lab,p0,p1,ly)=>{const pt=R(61).map(i=>[200+i*25.5,330+(1-f(i/60))*520]);k.P('M'+pt.map(p=>p.join(' ')).join('L'),a,a+3,{c,w:16,z:14});const e=k.B('',[0,0,330,104],mid+`border-radius:52px;background:${c};color:#fff;font-size:56px;font-weight:700`,{},[]);k.on(t=>{const q=io(seg(t,a,a+3)),i=q*60,j=Math.min(59,i|0),y=mix(pt[j][1],pt[j+1][1],i-j),x=mix(pt[j][0],pt[j+1][0],i-j);e.textContent='₹'+Math.round(p1+(p0-p1)*f(q)).toLocaleString('en-US');e.style.transform=`translate(${Math.min(x-165,1450)}px,${y-130}px)`;e.style.opacity=t>a?1-seg(t,9.8,10.1):0});k.T(lab,a+.3,9.6,{x:ly[0],y:ly[1],w:800,sz:50,c})};
 cu(q=>Math.exp(-3.4*q),'#d81f45',5.8,'Cut roses: hours',1400,140,[330,790]);cu(q=>1-q*.72,'#2a56c6',6.5,'Cotton off-cuts: a whole day',2200,220,[1010,350]);
 k.T('AI picks the curve that fits the item',10.0,13.8);[['Flowers','#d81f45',250,765],['Fabric','#2a56c6',1010,330],['Paint','#2a56c6',1310,330]].forEach(([n,c,x,y],i)=>k.pop(n,[x,y,270,110],mid+`border-radius:14px;background:${c};color:#fff;font-size:52px;font-weight:700`,10.3+i*.2,14));
 k.T('See a price you like? Lock it.',14.2,17.2);k.pop('<h4>Mixed roses, 40 stems</h4>',[120,300,1100,480],card+'padding:60px 70px',14.4,17.3);const pr=k.pop('',[190,430,700,150],'font-size:150px;font-weight:700;letter-spacing:-.05em',14.6,17.3);k.on(t=>pr.textContent='₹'+Math.round(mix(975,932,cl((t-14.6)/1.3))));
 const bt=k.pop('Claim it',[190,620,480,110],mid+'border-radius:14px;background:#17181a;color:#fff;font-size:52px;font-weight:700',14.7,17.3);k.on(t=>{const d=t>15.9;bt.textContent=d?'Locked':'Claim it';bt.style.background=d?'#d81f45':'#17181a'});k.cur([[14.8,1600,1000],[15.8,520,670]],[15.9],14.8,17.1);
 k.END('Decay Market',17.2,'Surplus finds a buyer','before it becomes waste.',{x:430,y:675,c2:'#cfe05a'})});

def('focusmate',19,[0,.26,.77],'#a5e3c5','#17181a','#5fe0a8',k=>{
 k.N(0,3,.3,1.8,4.4,[120,180,1500],'font-size:380px',v=>Math.floor(v)+'h '+String(Math.round(v%1*60)).padStart(2,0));k.T('of studying. What stuck?',1.6,4.4,{y:640,sz:150});
 k.T('One quest at a time',4.9,13.9);
 const Q=[['Plan','from your own notes'],['Focus','against a timer'],['Ask','the AI tutor'],['Quiz','to see what stuck']],c=['#17181a','#ff8a2b','#2a56c6','#d81f45'];
 k.cv((g,t)=>{const o=seg(t,5,5.3)*(1-seg(t,14,14.3));g.globalAlpha=o;g.lineWidth=74;g.lineCap='butt';g.strokeStyle='#ffffff80';g.beginPath();g.arc(560,620,310,0,7);g.stroke();for(let i=0;i<4;i++){const q=io(seg(t,5.5+i*2,7.2+i*2));if(q<.03)continue;g.strokeStyle=c[i];g.beginPath();g.arc(560,620,310,-1.571+i*1.571+.03,-1.571+(i+q)*1.571-.03*q);g.stroke()}});
 Q.forEach(([n,d],i)=>{const a=5.5+i*2,z=i<3?a+1.75:13.9;k.T(n,a,z,{x:1050,y:420,w:800,sz:240,c:c[i]});k.T(d,a+.2,z,{x:1060,y:700,w:800,sz:72,wt:600})});k.N(0,50,5.6,13,14,[310,545,500],'font-size:130px;text-align:center',v=>Math.round(50*Math.min(1,-Math.log2(Math.max(1e-9,1-v/50))/10))+' min');
 k.T('Then you can see what to fix',14.2,17.2);R(20).forEach(i=>{const e=k.pop('',[120+i%10*170,300+(i/10|0)*230,150,205],'border-radius:16px;background:#fff',14.4+i*.03,17.3);k.on(t=>{if(t>15+i*.05)e.style.background=i<10?'#0f7a46':i===13||i===16?'#d81f45':'#fff';else e.style.background='#fff'})});
 k.T('10 mastered',15.5,17.2,{y:800,sz:80,c:'#0b5e36',w:700});k.T('2 gaps to close',15.9,17.2,{x:760,y:800,sz:80,c:'#b3122f',w:800});k.T('Sample student data',16,17.2,{y:940,sz:44,wt:600});
 k.END('FocusMate',17.1,'Turns study time','into something you can measure.',{c2:'#a5e3c5'})});

def('life-inbox',19,[0,.26,.76],'#125a40','#fff','#2fc48d',k=>{
 const N=[['Call the bank about the card on Friday',0,90,250,-7],['Book idea: a cafe that runs on surplus food',1,1130,210,5],['Recipe link from Mum',2,170,640,4],['Lecture notes, PDF',2,1240,650,-6],['Buy a birthday card',0,650,430,3],['Voice note: trip plan',1,680,840,-4]],col=[120,690,1260],yy=[0,0,0];
 k.T('Things to remember end up everywhere',.2,4.3);k.T('One box for all of it',4.5,7.6);
 k.B('',[460,420,1000,420],'border-radius:36px;box-shadow:inset 0 0 0 12px #fff',{s:.5,o:0},[[4.5,5.1,{s:1,o:1},back],[7.4,7.8,{o:0,s:1.1}]]);
 ['Tasks','Ideas','Saved'].forEach((n,i)=>k.pop(n,[col[i],250,540,90],'font-size:66px;font-weight:700',8.2+i*.12,14.3));
 N.forEach(([n,c,x,y,r],i)=>{const ty=370+yy[c]++*220;k.B(n,[x,y,540,190],card+'padding:0 40px;display:flex;align-items:center;font-size:46px;line-height:1.12;font-weight:600',{o:0,s:.5,r:r*3},[[.4+i*.2,.9+i*.2,{o:1,s:1,r},back],[4.9+i*.12,5.7+i*.12,{x:960-270-x,y:630-95-y,s:.3,r:0}],[7.7+i*.08,8.7+i*.08,{x:col[c]-x,y:ty-y,s:1,r:0}],...(i===0?[[14.2,14.9,{x:120-x,y:760-y}],[17,17.3,{o:0}]]:[[14.1,14.5,{o:0}]])])});
 k.T('It sorts everything for you',8.3,10.9);k.T('so nothing gets lost in the pile',11.1,14.0);
 k.pop('What did I need to do on Friday?',[760,250,1040,150],'border-radius:30px;background:#2fc48d;color:#0a2f21;padding:0 50px;display:flex;align-items:center;font-size:58px;font-weight:700',14.5,17);k.T('Ask, and it answers',14.4,16.9);
 k.pop('<h5>Call the bank about your card.</h5>',[760,450,1040,180],card+'padding:60px 50px;border-radius:30px',15.3,17);k.P('M670 855 C 860 855, 860 720, 950 655',15.9,16.5,{c:'#ffd23f',w:9,z:17});k.T('From your own note',16.0,16.9,{x:900,y:790,sz:54,wt:600,w:800});
 k.END('Life Inbox',17,'Save it once.','Find it when you need it.',{c2:'#7fe3bb'})});

def('soultied',20,[0,.25,.78],'#b81f55','#fff','#ff4f8d',k=>{
 const s1=k.B('',[420,330,420,420],'border-radius:50%;background:#fff',{s:0},[[.3,.9,{s:1},back],[4.6,5.4,{x:-300,y:-20,s:.62}],[13.6,14,{o:0}]]);k.B('',[1080,330,420,420],'border-radius:50%;border:12px dashed #ffffffb0',{s:0},[[.9,1.5,{s:1},back],[4.6,5.4,{x:420,y:-20,s:.62}],[13.6,14,{o:0}]]);
 k.T('One person joins. Their partner never does.',1.4,4.5,{y:860,sz:80,al:'center',x:0,w:1920});
 k.T('A nudge, but only to the one who joined',5,10.6);k.P('M400 520 H1530',5.4,8.8,{c:'#ffffff70',w:10,z:13.6});
 [['20 hours',.3],['Still waiting',.62]].forEach(([n,f],i)=>{k.pop('<svg viewBox="0 0 24 24"><path d="M3 5h18v13H9l-5 4v-4H3z"/></svg>',[400+1130*f-60,460,120,120],mid+'border-radius:50%;background:#ffd23f;color:#17181a',6.2+i*1.4,13.6);k.T(n,6.3+i*1.4,13.4,{x:400+1130*f-250,w:500,y:620,sz:50,al:'center'})});
 k.T('Two reminders at most. A person approves the wording.',8.6,10.6,{y:860,sz:60,wt:600});
 k.B('',[1080,330,420,420],'border-radius:50%;background:#ffd23f',{x:420,y:-20,s:0},[[10.8,11.4,{s:.62},back],[13.6,14,{o:0}]]);k.T('The partner joins. The reminders stop.',10.9,13.4);k.T('Then the first week together begins.',11.9,13.4,{y:860,sz:66,wt:600});
 k.T('4,300 messages checked against the rules',14,17.9,{sz:84});k.cv((g,t)=>{if(t<13.9)return;const o=1-seg(t,17.9,18.2);for(let i=0;i<697;i++){const x=130+i%41*41.5,y=290+(i/41|0)*37,f=seg(t,14+rnd(i)*.7,14.3+rnd(i)*.7),c=t>15+(i%41)/41*1.6;g.globalAlpha=f*o;g.fillStyle=c?'#ffd23f':'#ffffff55';g.beginPath();g.arc(x,y,13,0,7);g.fill()}});k.T('697 simulated rooms',14.6,17.9,{y:955,sz:56,wt:600});
 k.END('Second Seat Engine',18,'Don’t acquire users.','Complete rooms.',{sz:180,c2:'#ff9fc0'})});

def('pakka-note',20,[0,.27,.78],'#3a34c8','#fff','#716bff',k=>{const D='9876543210'.split(''),X=i=>130+i*168;
 k.T('Say it once.',.2,2.3,{y:150,sz:130});k.cv((g,t)=>{if(t>4.7)return;g.globalAlpha=1-seg(t,2.2,2.7);g.fillStyle='#fff';for(let i=0;i<60;i++){const h=24+290*Math.abs(Math.sin(i*1.9+t*7)*Math.sin(i*.37+t*3));g.beginPath();g.roundRect(130+i*28,600-h/2,16,h,8);g.fill()}});
 k.T('One digit is heard wrong',2.6,5.1);
 D.forEach((d,i)=>{const e=k.B(d,[X(i),420,150,260],mid+'border-radius:18px;background:#fff;color:#17181a;font-size:190px;font-weight:700;letter-spacing:-.04em',{y:500,o:0},[[2.5+i*.06,3.1+i*.06,{y:0,o:1},out],[5.1+i*.03,5.5+i*.03,{y:-60,o:0}]]);if(i===6)k.on(t=>{const w=t>3.8;e.textContent=w?'9':'4';e.style.background=w?'#ff5a4a':'#fff'})});k.T('and everything after it breaks.',3.8,5.1,{y:820,sz:84});
 k.T('So it counts and checks',5.7,9.2);R(10).forEach(i=>k.pop('',[X(i),420,150,260],'border-radius:18px;box-shadow:inset 0 0 0 7px #ffffff80',5.8+i*.03,13.6));
 const row=(ds,a,z,bad)=>ds.forEach((d,i)=>{const e=k.B(d,[X(i),420,150,260],mid+'border-radius:18px;background:#fff;color:#17181a;font-size:190px;font-weight:700;letter-spacing:-.04em',{y:400,o:0},[[a+i*.05,a+.5+i*.05,{y:0,o:1},out],[z,z+.35,{o:0}]]);if(bad)k.on(t=>{if(t>a+1&&t<z){e.style.marginLeft=Math.sin(t*45)*18*(1-seg(t,a+1,a+1.5))+'px';e.style.background='#ff5a4a'}else e.style.background='#fff'})});
 row(D.slice(0,8),6.2,9.1,true);k.T('8 digits. Not a phone number.',7.3,9.1,{y:820,sz:84});
 k.T('Then it reads the number back',9.5,13.4);row(D,9.6,13.6,false);k.P('M130 730 H930',10.7,11.5,{c:'#ffd23f',w:18,z:13.6});k.P('M970 730 H1790',11.7,12.5,{c:'#ffd23f',w:18,z:13.6});k.T('“98765”',10.7,13.4,{x:130,w:800,y:790,sz:96,al:'center'});k.T('“43210”',11.7,13.4,{x:970,w:820,y:790,sz:96,al:'center'});
 k.T('Is that right?',14,17.8,{y:200,sz:180});k.pop('Yes',[120,520,620,280],mid+'border-radius:28px;background:#ffd23f;color:#17181a;font-size:170px;font-weight:700',14.9,17.9);k.T('Only now is it saved.',15.8,17.8,{x:820,y:590,sz:104,w:1000});
 k.END('Pakka Note',17.8,'Hears it. Checks it.','Asks before it saves.',{x:430,y:660,c2:'#ffd23f'})});

def('telecom',18,[0,.27,.74],'#0b7197','#fff','#1fb0e0',k=>{const bad=i=>rnd(i*3.3)>.83;
 k.cv((g,t)=>{const go=1-seg(t,8.9,9.3);if(go<=0)return;const sx=mix(-80,2000,io(seg(t,5.1,7.7)));for(let i=0;i<720;i++){const c=i%40,r=i/40|0,x=60+c*46.2,y=250+r*44,f=seg(t,.2+rnd(i)*1.2,.5+rnd(i)*1.2),b=bad(i),h=t>5.1&&x<sx;g.globalAlpha=f*go*(t>2.1&&t<5?mix(1,.25,seg(t,2.1,2.5)):h&&!b?.28:1);g.fillStyle=h&&b?'#ffb020':'#fff';g.beginPath();g.arc(x,y,h&&b?18:14,0,7);g.fill()}if(t>5.1&&t<7.8){g.globalAlpha=go;g.fillStyle='#ffb020';g.fillRect(sx,230,8,800)}});
 k.N(0,11260,2.1,3.5,4.7,[0,350,1920],'font-size:360px;text-align:center');k.T('customers. Who will complain next?',2.6,4.7,{x:0,w:1920,y:750,sz:80,al:'center'});
 k.T('The pattern is already in the data',5.1,8.8);
 k.T('Four models, compared side by side',9.3,13.2);[['Logistic regression',.45],['Decision tree',.6],['XGBoost',.75],['Random forest',.923]].forEach(([n,v],i)=>{const e=k.pop(n,[120,290+i*180,i===3?1550:1100,150],`border-radius:14px;background:${i===3?'#ffb020':'#fff'};color:#17181a;padding:0 48px;display:flex;align-items:center;font-size:66px;font-weight:700`,9.5+(i===3?1.2:i*.15),13.3)});k.pop('Best',[1390,830,240,150],mid+'font-size:66px;font-weight:700;color:#17181a',11.2,13.3);
 k.N(0,92.3,13.5,15.1,16.4,[120,230,1700],'font-size:460px',v=>v.toFixed(1)+'%');k.T('of test customers predicted correctly',14.1,16.4,{y:780,sz:88});
 k.END('Telecom Complaints',16.3,'See the complaint coming','while you can still help.',{sz:185,c2:'#8fdcf5'})});

def('deletion-audit',20,[0,.24,.78],'#1b1c22','#fff','#b9c4ff',k=>{const G='#c3ccff',P=[['Database',150,300],['Search index',1290,320],['Logs',620,600],['Exports',180,780],['Backups',1240,770]];
 k.pop('Delete my data',[120,240,1100,190],card+'padding:0 60px;display:flex;align-items:center;font-size:92px;font-weight:700;border-radius:30px',.2,4.3);k.B('COMPLETE',[700,560,900,220],mid+'border-radius:14px;box-shadow:inset 0 0 0 14px #43d19a;color:#43d19a;font-size:140px;font-weight:700',{s:2.4,o:0,r:-8},[[1.3,1.7,{s:1,o:1},out],[4.3,4.6,{o:0}]]);k.T('Is it, though?',2.6,4.3,{y:880,sz:110});
 k.T('It searches every place a copy can hide',4.8,10.8);
 const path=t=>{const s=[[4.9,960,560],[6,360,400],[7,830,700],[7.9,390,860],[8.8,1450,860],[9.8,1500,420]];let x=960,y=560;for(let i=1;i<s.length;i++){const q=io(seg(t,s[i-1][0]+.25,s[i][0]));x=mix(x,s[i][1],q);y=mix(y,s[i][2],q)}return[x,y]};
 const lit=k.B('',[0,0,1920,1080],`background:${G}`,{o:0},[[4.8,5.2,{o:1}],[11,11.3,{o:0}]]);k.on(t=>{const[x,y]=path(t);lit.style.clipPath=`circle(${230*out(seg(t,4.8,5.4))}px at ${x}px ${y}px)`});
 P.forEach(([n,x,y],i)=>{const hit=i===1,e=k.B(`<h5>${n}</h5>`,[x,y,500,170],'border-radius:16px;box-shadow:inset 0 0 0 5px #ffffff30;padding:55px 46px;color:#ffffff50',{o:0},[[5+i*.1,5.4+i*.1,{o:1}],[11,11.3,{o:0}]]);k.on(t=>{const[lx,ly]=path(t),d=Math.hypot(lx-x-250,ly-y-85)<290;e.style.color=hit&&t>9.9?'#17181a':d?'#1b1c22':'#ffffff60';e.style.background=hit&&t>9.9?'#ff5a4a':'none'})});
 k.T('One copy is still there',9.9,10.9,{y:960,sz:60});
 k.T('The verdict changes',11.3,17.9);k.B('COMPLETE',[120,280,900,200],'font-size:170px;font-weight:700;letter-spacing:-.04em;color:#43d19a',{},[[0,.01,{o:0}],[11.4,11.7,{o:1}],[12.2,12.6,{o:0,y:-80}]]);k.B('INCOMPLETE',[120,280,1300,200],'font-size:170px;font-weight:700;letter-spacing:-.04em;color:#ff5a4a',{o:0,y:90},[[12.3,12.8,{o:1,y:0},out],[18,18.2,{o:0}]]);
 k.T('and you get the steps to finish safely',13.2,17.9,{y:510,sz:66,wt:600});['Find the copy','Delete it','Check it’s gone'].forEach((n,i)=>{k.pop(`<b>${i+1}</b>${n}`,[120+i*570,680,530,230],card+'padding:0 40px;display:flex;align-items:center;gap:32px;font-size:56px;line-height:1.05;font-weight:700',13.8+i*.6,18)});
 k.END('Deletion Auditor',18,'“Deleted” should mean','every last copy.',{bg:G,fg:INK,c2:'#17181ab0',sz:200})});

def('sign-language',19,[0,.24,.76],'#ffb627','#17181a','#ffc34d',k=>{
 k.T('Most people can’t read this',.3,4.2,{sz:100,w:900,y:380});
 const L=[[960,930],[840,860],[745,760],[675,670],[610,590],[860,600],[835,470],[820,380],[810,300],[955,575],[950,425],[948,325],[946,235],[1050,600],[1066,460],[1074,370],[1080,290],[1140,650],[1180,550],[1205,480],[1225,415]].map(([x,y])=>[x+430,y]),E=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
 k.cv((g,t)=>{const o=1-seg(t,11,11.4);if(o<=0)return;const sh=io(seg(t,8.6,9.5))*-1000,sw=Math.sin(t*2.2)*10*(1-seg(t,4.2,4.8)),p=([x,y])=>[x+sh+(930-y)/600*sw,y];g.globalAlpha=o;g.lineCap=g.lineJoin='round';const f=out(seg(t,.2,1.1));g.strokeStyle=g.fillStyle='#17181a';g.globalAlpha=o*f*mix(1,.18,seg(t,4.4,5));g.lineWidth=92;[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].forEach(q=>{g.beginPath();q.forEach((i,j)=>g[j?'lineTo':'moveTo'](...p(L[i])));g.stroke()});g.lineWidth=70;g.beginPath();[0,1,5,9,13,17].forEach((i,j)=>g[j?'lineTo':'moveTo'](...p(L[i])));g.closePath();g.stroke();g.fill();
  g.globalAlpha=o;g.strokeStyle='#d81f45';g.lineWidth=10;E.forEach(([a,b],i)=>{const q=io(seg(t,4.9+i*.05,5.3+i*.05));if(!q)return;const A=p(L[a]),B=p(L[b]);g.beginPath();g.moveTo(...A);g.lineTo(mix(A[0],B[0],q),mix(A[1],B[1],q));g.stroke()});g.fillStyle='#fff';L.forEach((q,i)=>{const s=back(seg(t,4.7+i*.05,5.1+i*.05));if(s<=0)return;g.beginPath();g.arc(...p(q),19*s,0,7);g.fill();g.lineWidth=7;g.stroke()})});
 k.T('The camera finds 21 points on your hand',4.7,8.3,{w:800,y:330,sz:100});
 k.T('A neural network names the sign',8.9,11.1,{x:1000,w:840,y:330,sz:100});
 k.T('Trained on about 1,700 images',11.5,14.3);k.cv((g,t)=>{if(t<11.4||t>14.8)return;for(let i=0;i<340;i++){const x=126+i%34*49.5,y=300+(i/34|0)*62,f=seg(t,11.5+rnd(i)*1.1,11.8+rnd(i)*1.1);g.globalAlpha=f*(1-seg(t,14.3,14.7));g.fillStyle=i%34===Math.floor((t*9)%34)?'#d81f45':'#17181a';g.beginPath();g.roundRect(x,y,41,53,7);g.fill()}});k.T('34 gestures',12.4,14.3,{y:940,sz:70});
 k.T('So a sign becomes a word,',14.6,17.1,{y:270,sz:120});k.T('said out loud.',15.2,17.1,{y:410,sz:120,c:'#c01238'});k.cv((g,t)=>{if(t<15.4||t>17.3)return;g.fillStyle='#c01238';g.globalAlpha=1-seg(t,17,17.3);for(let i=0;i<58;i++){const h=(20+200*Math.abs(Math.sin(i*1.5+t*8)*Math.sin(i*.4+t*4)))*seg(t,15.4,15.9);g.beginPath();g.roundRect(126+i*29,800-h/2,17,h,8);g.fill()}});
 k.END('Sign to Speech',17.1,'Indian Sign Language,','heard by everyone.',{sz:220,c2:'#ffb627'})});

def('healthtwin',19,[0,.25,.72],'#cfe2ff','#11285a','#6ba6ff',k=>{const Bl='#1f5be0',S=[['Blood report',150,240,-6],['Medicines',1330,230,5],['Sleep',120,700,5],['Doctor visits',1350,720,-5],['Steps',690,820,3]];
 k.T('Your health lives in five different places',.2,4.4);S.forEach(([n,x,y,r],i)=>k.B(n,[x,y,430,170],card+`color:#11285a;${mid}font-size:56px;font-weight:700`,{o:0,s:.5,r:r*3},[[.4+i*.17,.9+i*.17,{o:1,s:1,r},back],[4.6+i*.1,5.6+i*.1,{x:960-215-x,y:600-85-y,s:.15,r:0}],[5.5+i*.1,5.7+i*.1,{o:0}]]));
 k.T('HealthTwin builds one picture of you',5,9.9);k.B('You',[770,410,380,380],mid+`border-radius:50%;background:${Bl};color:#fff;font-size:110px;font-weight:700`,{s:0},[[5.1,5.8,{s:1},back],[10,10.4,{s:0}]]);
 k.cv((g,t)=>{const o=seg(t,6.2,6.5)*(1-seg(t,9.9,10.2));if(!o)return;for(let i=0;i<6;i++){const f=back(seg(t,6.3+i*.12,6.8+i*.12)),a=i/6*6.283+t*.25,x=960+Math.cos(a)*560*f,y=610+Math.sin(a)*275*f;g.globalAlpha=o;g.strokeStyle=Bl;g.lineWidth=6;g.beginPath();g.moveTo(960+Math.cos(a)*195,600+Math.sin(a)*195);g.lineTo(x,y);g.stroke();g.fillStyle='#11285a';g.beginPath();g.arc(x,y,Math.max(0,58*f),0,7);g.fill();const q=(t*.8+i*.37)%1;g.fillStyle='#ffb020';g.beginPath();g.arc(mix(x,960+Math.cos(a)*195,q),mix(y,600+Math.sin(a)*195,q),13,0,7);g.fill()}});k.T('Six AI agents share it',7.2,9.9,{y:975,sz:60,x:0,w:1920,al:'center'});
 k.T('It spots what’s getting better',10.4,13.4);k.T('Vitamin D',10.6,13.4,{y:250,sz:66,wt:600});k.P('M160 860 C 500 850, 700 640, 1050 560 S 1500 420, 1740 400',10.8,12.3,{c:Bl,w:18,z:13.6});k.N(18,35,10.8,12.3,13.5,[120,320,900],`font-size:300px;color:${Bl}`);k.T('ng/mL, in 30 days',11.4,13.4,{y:660,sz:50,wt:600,w:560});
 k.T('and what needs attention',13.7,17.1);[['Sleep','Less than 7 hours a night'],['Water','Below 2 litres a day']].forEach(([a,b],i)=>k.pop(`<h4>${a}</h4><p>${b}</p>`,[120+i*860,300,820,340],card+`color:#11285a;padding:60px;border-left:26px solid #ffb020`,13.9+i*.25,17.2));k.T('Sample patient, not a real person',14.6,17.1,{y:740,sz:50,wt:600});
 k.END('HealthTwin AI',17,'Reports, medicines and habits,','read together.',{bg:Bl,sz:220})});

def('career-ops',19,[0,.26,.77],'#ff7a1f','#17181a','#ff8d3d',k=>{
 k.T('Good people get filtered out',.2,4.4);R(5).forEach(i=>{const no=i!==2;k.B('<b></b><b></b><b></b><b></b>',[150+i*340,330,280,380],card+'padding:44px 36px',{y:-700},[[.4+i*.15,1.2+i*.15,{y:0},out],...(no?[[2.2+i*.15,3.2+i*.15,{y:900,r:(i-2)*9}]]:[[4.3,4.6,{o:0}]])]).classList.add('doc')});k.P('M100 770 H1820',1.6,2.1,{c:INK,w:16,z:4.4});k.T('for missing the exact words in the job post.',2.4,4.4,{y:870,sz:72,wt:600});
 k.T('First, it cuts the noise from the job post',4.8,8.7,{sz:84});
 [['Dynamic go-getter',1],['SQL',0],['Self-starter',1],['Excellent communication skills',1],['Dashboards',0],['Python',0]].forEach(([n,x],i)=>{const px=[120,900,1150,120,1090,120][i],py=[290,290,290,490,490,690][i],w=[740,210,600,930,520,340][i];k.B(n,[px,py,w,150],mid+`border-radius:75px;background:${x?'#fff':'#17181a'};color:${x?'#17181a':'#fff'};font-size:58px;font-weight:700`,{s:0},[[5+i*.1,5.5+i*.1,{s:1},back],...(x?[[6.6+i*.12,7.2+i*.12,{y:500,o:0,r:12}]]:[]),[8.8,9.1,{o:0}]])});
 k.T('Then seven agents build your application',9.1,14.1,{sz:84});k.P('M200 520 H1720',9.4,10,{c:'#17181a50',w:12,z:14.2});R(7).forEach(i=>{const e=k.pop(i+1,[140+i*253,460,120,120],mid+'border-radius:50%;background:#fff;font-size:62px;font-weight:700',9.4+i*.07,14.2);k.on(t=>{const d=t>9.9+i*.6;e.style.background=d?'#17181a':'#fff';e.style.color=d?'#fff':'#17181a'})});
 ['Clean the job post','Score the fit','Rewrite the bullets','Rebuild the CV','Score it again','Write the cover letter','Prepare interview answers'].forEach((n,i)=>k.T(n,9.9+i*.6,i<6?10.38+i*.6:14.1,{y:700,sz:120,x:120}));
 k.T('4 real applications',14.5,17.2,{y:120,sz:110});R(4).forEach(i=>{const e=k.pop(i<3?'✓':'',[120+i*430,340,390,390],mid+'border-radius:28px;background:#fff;font-size:240px;font-weight:700',14.7+i*.12,17.3);k.on(t=>{const d=i<3&&t>15.3+i*.2;e.style.background=d?'#17181a':'#fff';e.style.color=d?'#ffb98a':'#fff'})});k.T('3 reached a high pass rate, for about $0.005 a run',15.9,17.2,{y:800,sz:70});
 k.END('Career-Ops India',17.1,'Your real experience,','in the words they search for.',{sz:200,c2:'#ff9d5c'})});

def('ar-lenses',18,[0,.26,.7],'#fff200','#17181a','#fff200',k=>{
 k.T('An idea for a face',.2,4.4,{w:760,y:350,sz:150});
 const M=[1300,560];k.B('',[960,110,680,860],'border-radius:70px;background:#17181a',{y:1100},[[.2,1.1,{y:0},out],[9.6,10.4,{x:-340,s:.8}],[10.3,10.6,{o:0}]]);k.B('',[990,140,620,800],'border-radius:46px;background:#8fd3ff',{y:1100},[[.2,1.1,{y:0},out],[9.6,10.4,{x:-340,s:.8}],[10.3,10.6,{o:0}]]);
 const face='<svg viewBox="0 0 620 800"><path d="M120 800c10-150 90-190 190-190s180 40 190 190z" fill="#17181a"/><circle cx="310" cy="400" r="190" fill="#f4b58a"/><circle cx="240" cy="385" r="20"/><circle cx="380" cy="385" r="20"/><path d="M235 480q75 70 150 0" fill="none" stroke="#17181a" stroke-width="16" stroke-linecap="round"/>LENS</svg>',lens=['','<g><circle cx="230" cy="385" r="78" fill="#17181a"/><circle cx="390" cy="385" r="78" fill="#17181a"/><path d="M290 375h40" stroke="#17181a" stroke-width="22"/><path d="M185 360l40-30M345 360l40-30" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>','<g><path d="M150 270L110 90l150 90zM470 270L510 90l-150 90z" fill="#ff5a36"/><path d="M165 235l-22-95 78 50zM455 235l22-95-78 50z" fill="#ffd0c2"/><circle cx="310" cy="435" r="24" fill="#17181a"/><path d="M60 430l140 14M60 490l140-14M560 430l-140 14M560 490l-140-14" stroke="#17181a" stroke-width="9"/></g>','<g fill="#ff2f7d"><path d="M310 60l38 80 88 10-66 60 18 88-78-44-78 44 18-88-66-60 88-10z"/><circle cx="185" cy="450" r="36" opacity=".6"/><circle cx="435" cy="450" r="36" opacity=".6"/></g>'];
 lens.forEach((l,i)=>{const a=[0,2.2,5.6,7.4][i],z=[2.2,5.6,7.4,1e9][i],e=k.B(face.replace('LENS',l),[990,140,620,800],'',{y:1100},[[.2,1.1,{y:0},out],[9.6,10.4,{x:-340,s:.8}],[10.3,10.6,{o:0}]]);k.on(t=>{e.classList.add('face');e.style.visibility=t>=a&&t<z&&t<10.7?'visible':'hidden';const q=e.querySelector('g');if(q){const s=back(seg(t,a,a+.45));q.style.cssText=`transform-origin:310px 400px;transform:scale(${.6+.4*s})`}})});
 k.cv((g,t)=>{for(const a of[2.2,5.6,7.4]){const o=1-seg(t,a,a+.28);if(t>=a&&o>0){g.globalAlpha=o*.9;g.fillStyle='#fff';g.fillRect(990,140,620,800)}}});
 k.T('becomes a lens',4.7,7.2,{w:800,y:350,sz:150});k.T('people want to wear',7.5,9.5,{w:800,y:350,sz:150});
 k.N(0,57,10.4,11.6,12.4,[0,270,1920],'font-size:480px;text-align:center',v=>Math.round(v)+(v>56.5?'+':''));k.T('lenses, for communities and brands',10.8,12.4,{x:0,w:1920,y:790,sz:76,al:'center'});
 k.cv((g,t)=>{if(t<12.3)return;const n=Math.floor(Math.pow(seg(t,12.5,14.6),2)*510)+1,o=1-seg(t,16.1,16.4);for(let i=0;i<n;i++){const j=(i*167)%510,x=20+j%34*56,y=20+(j/34|0)*71;g.globalAlpha=o*mix(1,.16,seg(t,14.0,14.6));g.fillStyle='#17181a';g.beginPath();g.roundRect(x,y,42,58,9);g.fill()}});
 k.N(0,17.5,14.1,15.3,16.1,[0,300,1920],'font-size:430px;text-align:center',v=>v.toFixed(1)+'M'+(v>17.45?'+':''));k.T('people reached in four months',14.6,16.1,{x:0,w:1920,y:770,sz:88,al:'center'});
 k.END('Snapchat Lenses',16.2,'Made in Lens Studio.','Shared by millions.',{sz:200,c2:'#fff200'})});
}
