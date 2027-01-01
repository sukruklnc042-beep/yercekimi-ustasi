/* oynanış */
const POW={shield:['Kalkan',60,'Bir darbeyi engeller'],slow:['Yavaşlat',50,'Tehlikeler ve süre yavaşlar'],magnet:['Mıknatıs',40,'Altınları kendine çeker']};
let parts=[],floats=[],flyers=[],shake=0;
function burst(a,b,col,n=14){for(let i=0;i<n;i++){const q=Math.random()*7,s=1+Math.random()*4;parts.push({a,b,u:Math.cos(q)*s,v:Math.sin(q)*s,t:42,col,r:Math.random()*7})}}
function pop(s,a,b,col='#fff'){floats.push({s,a,b,t:55,col})}
/* altın, toplandığı yerden sayaca uçar */
function fly(a,b,ta,tb,delay=0){flyers.push({a,b,ta,tb,t:-delay})}

/* opt: {kind:'normal'|'daily'|'endless'|'week', hearts, spec, i} */
function makeGame(n,opt={}){
 const L=buildLevel(n,opt.spec),{N,mode}=L,W0=L.w,C=225/N,O=-112.5,RB=C*.34,cx=180,cy=345,perk=perkOf(S.ball),k0=C/25;
 const m=L.m.map(r=>r.slice()),mid=([a,b])=>({x:O+a*C+C/2,y:O+b*C+C/2});
 const items=[];m.forEach((r,j)=>r.forEach((ch,i)=>{if('EXoKPGH$MF'.includes(ch))items.push({ch,i,j,...mid([i,j])})}));
 const portals=items.filter(q=>q.ch==='P'),gems=items.filter(q=>q.ch==='G').length;
 const gates=L.gates.map(g=>({...g,i:g.c[0],j:g.c[1],shut:false}));
 const movers=(L.movers||[]).map((r,k)=>({r,k,at:r[0],x:0,y:0}));
 const balls=[L.S,L.S2].filter(Boolean).map(c=>({start:c,p:mid(c),v:{x:0,y:0},tp:0,flip:0,trail:[],done:false}));
 let ang=0,tg=0,drag=null,turned=0,got=0,keys=0,gem=0,coins=0,hearts=(opt.hearts||3)+(perk==='heart'&&opt.kind!=='endless'?1:0),hurtCount=0,t=0,clock=0,inv=0,flip=1,shield=perk==='shield',slow=0,magnet=0;
 let gh=L.ghost?{...mid(L.E),wait:260}:null;
 const limit=L.limit&&L.limit+(perk==='time'?15:0);
 const ghostSolid=()=>gh.wait<=0&&clock%390<240;
 const sawPos=(s,k)=>{const f=(Math.sin(clock*.022+k*2)+1)/2,a=mid(s[0]),b=mid(s[2]);return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}};
 const locked=()=>mode==='yildiz'?got<3:keys<L.keys;
 const solid=(i,j)=>{const ch=m[j]?.[i]??'#';return ch==='#'||ch==='C'||ch==='B'||gates.some(g=>g.shut&&g.i===i&&g.j===j)||movers.some(q=>q.at[0]===i&&q.at[1]===j&&!q.hold)};
 const cell=q=>[Math.floor((q.x-O)/C),Math.floor((q.y-O)/C)];
 const scr=q=>[cx+q.x*Math.cos(ang)-q.y*Math.sin(ang),cy+q.x*Math.sin(ang)+q.y*Math.cos(ang)];
 const pang=(a,b)=>Math.atan2(b-cy,a-cx);
 const active=()=>balls.find(b=>!b.done)||balls[0];
 const occupied=(c,r=.5)=>{const q=mid(c);return balls.some(b=>!b.done&&Math.hypot(b.p.x-q.x,b.p.y-q.y)<C*r+RB)};
 const reset=b=>{b.p=mid(b.start);b.v={x:0,y:0};b.trail=[]};
 function hurt(b,why){if(inv||api.god)return;const[a,c]=scr(b.p);
  if(shield){shield=false;inv=80;beep(500,.3,'square',.08,600);pop('Kalkan korudu!',cx,500,'#7df9ff');return}
  hearts--;hurtCount++;S.stat.deaths++;shake=14;buzz(80);beep(180,.3,'sawtooth',.1,-100);burst(a,c,BALLS[S.ball][3],22);reset(b);inv=70;flip=1;if(gh){Object.assign(gh,mid(L.E));gh.wait=180}
  if(hearts<=0)api.end(false,why)}
 function moveBall(b){
  const ch=m[cell(b.p)[1]]?.[cell(b.p)[0]],ice=ch==='i'&&perk!=='skate',water=ch==='w'&&perk!=='swim';
  const power=(ice?.45:water?.6:1)*.17*k0*flip,max=(ice?5.2:water?1.8:4)*k0,drag_=ice?1:water?.95:.998;
  let gx=Math.sin(ang)*power,gy=Math.cos(ang)*power;
  for(const it of items)if(it.ch==='M'){const dx=it.x-b.p.x,dy=it.y-b.p.y,d=Math.hypot(dx,dy);if(d<C*2.4&&d>C*.2){const f=.07*k0*(1-d/(C*2.4));gx+=dx/d*f;gy+=dy/d*f}}
  for(let s=0;s<4;s++){const v=b.v,p=b.p;v.x=(v.x+gx/4)*drag_;v.y=(v.y+gy/4)*drag_;const sp=Math.hypot(v.x,v.y);if(sp>max){v.x*=max/sp;v.y*=max/sp}
   p.x+=v.x/4;p.y+=v.y/4;const[ci,cj]=cell(p);
   for(let j=cj-1;j<=cj+1;j++)for(let i=ci-1;i<=ci+1;i++){if(!solid(i,j))continue;
    const nx=Math.max(O+i*C,Math.min(p.x,O+i*C+C)),ny=Math.max(O+j*C,Math.min(p.y,O+j*C+C)),dx=p.x-nx,dy=p.y-ny,d=Math.hypot(dx,dy);
    if(d<RB&&d>0){const ux=dx/d,uy=dy/d;p.x+=ux*(RB-d);p.y+=uy*(RB-d);const vn=v.x*ux+v.y*uy;if(vn<0){const w=m[j]?.[i];
      if(w==='B'&&vn<-.6*k0){v.x+=(-vn*.9+1.6*k0)*ux-vn*ux;v.y+=(-vn*.9+1.6*k0)*uy-vn*uy;beep(300,.12,'sine',.08,500);continue}
      if(w==='C'&&vn<-(perk==='heavy'?1.1:2.3)*k0){m[j][i]=' ';beep(110,.25,'square',.08);shake=8;pop('Kırıldı!',cx,500,'#ffd93b')}else if(vn<-1.8*k0)beep(230,.05);
      v.x-=1.25*vn*ux;v.y-=1.25*vn*uy}}}}
  b.trail.push({x:b.p.x,y:b.p.y});if(b.trail.length>14)b.trail.shift()}
 function touch(b){if(b.flip)b.flip--;if(b.tp)b.tp--;
  for(const it of items){if(it.gone)continue;const p=b.p,d=Math.hypot(p.x-it.x,p.y-it.y);
   if(it.ch==='$'){const reach=magnet?2.8:perk==='magnet'?1.8:0;if(reach&&d<C*reach&&d>1){it.x+=(p.x-it.x)/d*2;it.y+=(p.y-it.y)/d*2}
    if(d<RB+C*.22){it.gone=true;coins++;const[a,c]=scr(it);fly(a,c,34,104);beep(1200,.09,'square',.05,400)}continue}
   if(it.ch==='o'&&d<RB+C*.28){it.gone=true;got++;beep(880+got*120,.16,'triangle');const[a,c]=scr(it);burst(a,c,'#ffd93b',10);pop('★',cx,170,'#ffd93b')}
   else if(it.ch==='G'&&d<RB+C*.28){it.gone=true;gem++;beep(700+gem*80,.18,'triangle');pop(`${gem}/${gems}`,cx,170,'#7df9ff');if(gem===gems)return api.end(true,'Bütün hazine senin!')}
   else if(it.ch==='K'&&d<RB+C*.3){it.gone=true;keys++;beep(660,.25,'square',.07,500);pop(keys===L.keys?'Çıkış açıldı!':'Anahtar!',cx,500,'#ffd93b')}
   else if(it.ch==='H'&&d<RB+C*.3){it.gone=true;hearts=Math.min(5,hearts+1);beep(520,.3,'sine',.12,500);pop('+1 kalp',cx,500,'#ff6b9d')}
   else if(it.ch==='F'&&d<C*.4){if(!b.flip){flip=-flip;beep(flip<0?900:450,.35,'sine',.1,flip<0?-600:600);pop(flip<0?'Ters yerçekimi!':'Düzeldi',cx,500,'#d0bfff');shake=8}b.flip=20}
   else if(it.ch==='P'&&d<C*.3&&!b.tp){const o=portals.find(q=>q!==it);b.p={x:o.x,y:o.y};b.v={x:b.v.x*.4,y:b.v.y*.4};b.trail=[];b.tp=70;beep(300,.3,'sine',.1,700);break}
   else if(it.ch==='X'&&d<RB+C*.22){hurt(b,'Dikenlere yakalandın.');break}
   else if(it.ch==='E'&&d<C*.45&&!locked()){b.done=true;const[a,c]=scr(it);burst(a,c,'#35e08a',18);if(balls.every(q=>q.done))return api.end(true,balls.length>1?'İki top da kurtuldu!':'Çıkışa ulaştın!');beep(700,.2,'triangle',.1,300);pop('Sıra diğerinde!',cx,500,'#35e08a');return}}
  L.saws.forEach((s,i)=>{const q=sawPos(s,i);if(Math.hypot(b.p.x-q.x,b.p.y-q.y)<RB+C*.24)hurt(b,'Testereye değdin.')})}
 const api={
  L,opt,god:false,done:null,items,pos:()=>active().p,cellOf:()=>cell(active().p),flipped:()=>flip<0,hearts:()=>hearts,ticks:()=>t,turned:()=>turned,balls,
  use(k){if(api.done||!S.pow[k]||(k==='shield'&&shield)||(k==='slow'&&slow)||(k==='magnet'&&magnet))return;S.pow[k]--;persist();if(k==='shield')shield=true;else if(k==='slow')slow=600;else magnet=900;beep(700,.25,'triangle',.1,500);pop(POW[k][0]+'!',cx,500,'#7df9ff')},
  powState:k=>k==='shield'?shield:k==='slow'?slow>0:magnet>0,
  revive(){hearts=2;api.done=null;flip=1;balls.filter(b=>!b.done).forEach(reset);inv=120;if(limit)clock=Math.min(clock,limit*60-1200);if(gh){Object.assign(gh,mid(L.E));gh.wait=240}},
  end(win,msg){if(api.done)return;const secs=t/60,crit=[['Bölümü bitir',win],['Kalp kaybetme',win&&!hurtCount],mode==='yildiz'||mode==='hazine'?[`${L.par} sn altında bitir`,win&&secs<=L.par]:['3 yıldızı topla',win&&got===3]];
   api.done={win,msg,crit,stars:win?crit.filter(c=>c[1]).length:0,coins:perk==='coin'?Math.ceil(coins*1.5):coins,boost:perk==='coin'?1.5:1,hearts,t:0};onFinish(api)},
  down(a,b){drag=pang(a,b)},
  move(a,b){if(drag===null)return;const q=pang(a,b),d=Math.atan2(Math.sin(q-drag),Math.cos(q-drag));tg+=d*S.sens*(mode==='ayna'?-1:1);turned+=Math.abs(d);drag=q},
  up(){drag=null},
  step(){if(api.done)return;t++;const slowF=slow?.4:1;clock+=slowF;if(inv)inv--;if(slow)slow--;if(magnet)magnet--;
   for(const g of gates){const shut=((clock/60+g.phase)%3.4)>1.9;g.shut=shut&&(g.shut||!occupied(g.c))}
   for(const q of movers){const want=q.r[Math.floor(clock/110+q.k)%2];if(want!==q.at){q.at=want;q.hold=true}if(q.hold&&!occupied(q.at))q.hold=false;const to=mid(q.at);if(!q.x&&!q.y){q.x=to.x;q.y=to.y}q.x+=(to.x-q.x)*.2;q.y+=(to.y-q.y)*.2}
   const dir=mode==='ayna'?-1:1;if(held.ArrowLeft)tg-=.036*dir*S.sens;if(held.ArrowRight)tg+=.036*dir*S.sens;const tl=tiltStep();tg+=tl*dir;turned+=Math.abs(tl);ang+=(tg-ang)*.25;
   for(const b of balls){if(b.done||api.done)continue;moveBall(b);touch(b)}
   /* hayalet duvarlardan geçer; soluklaşınca zararsızdır, böylece yol hiç kapanmaz */
   if(gh&&!api.done&&!api.god){const p=active().p;if(gh.wait>0)gh.wait-=slowF;else{const d=Math.hypot(p.x-gh.x,p.y-gh.y),sp=C*(.009+Math.min(.008,L.dn/90000))*slowF*(perk==='calm'?.6:1);if(d>.5){gh.x+=(p.x-gh.x)/d*Math.min(sp,d);gh.y+=(p.y-gh.y)/d*Math.min(sp,d)}
      if(ghostSolid()&&d<RB+C*.3)hurt(active(),'Hayalet yakaladı!')}}
   if(limit&&clock>=limit*60&&!api.god&&!api.done){hearts=0;api.end(false,'Süre bitti!')}},
  draw(){const U=th(),iso=U.style==='iso',T=U.world(W0),IW=iso?isoW(L.n<=TOTAL?L.n:resume()):null;background();
   if(iso){circ(cx+6,cy+20,170,'#3a153522');for(let k=11;k>0;k--)circ(cx,cy+k,170,SEHIR.mix(IW.r,'#000000',.08));circ(cx,cy,170,IW.l);ring(cx,cy,169,'#ffffff99',1.5);circ(cx,cy,163,SEHIR.mix(IW.r,'#000000',.05));circ(cx,cy+3,160,T.floor);
    for(let k=0;k<24;k++){const a=k*Math.PI/12+ang;circ(cx+Math.cos(a)*166.5,cy+Math.sin(a)*166.5,2,k%6?SEHIR.mix(IW.r,'#000000',.15):IW.top)}}
   else{circ(cx,cy+8,170,'#00000038');circ(cx,cy,170,T.rim);ring(cx,cy,168,T.rimEdge,3);circ(cx,cy,161,T.floor);
   for(let k=0;k<24;k++){const a=k*Math.PI/12+ang;circ(cx+Math.cos(a)*165,cy+Math.sin(a)*165,2.2,'#00000055')}}
   x.save();x.translate(cx,cy);x.rotate(ang);
   /* duvar kalınlığı: ekranda hep aşağı doğru */
   if(iso){const u=Math.sin(ang),v=Math.cos(ang),layer=(d,col,gx=0)=>m.forEach((r,j)=>r.forEach((ch,i)=>{if(ch==='#'||ch==='C')rr(O+i*C+u*d+v*gx-.3,O+j*C+v*d-u*gx-.3,C+.6,C+.6,C*.16,col)}));
    x.globalAlpha=.13;layer(9,'#5a2a4a',3);x.globalAlpha=1;const side=SEHIR.mix(IW.r,'#000000',.02);for(let d=5;d>0;d-=1.25)layer(d,side)}
   m.forEach((r,j)=>r.forEach((ch,i)=>{const a=O+i*C,b=O+j*C;
    if(ch==='#'){rr(a-.3,b-.3,C+.6,C+.6,C*.14,T.wall);if(!iso)rr(a+2,b+1.5,C-4,C*.2,2,T.hi)}
    else if(ch==='C'){rr(a,b,C,C,3,T.wall);rr(a,b,C,C,3,'#0006');seg(a+C*.2,b+C*.1,a+C*.55,b+C*.5,'#fff',1.3);seg(a+C*.55,b+C*.5,a+C*.35,b+C*.9,'#fff',1.3);seg(a+C*.55,b+C*.5,a+C*.85,b+C*.65,'#fff',1.3)}
    else if(ch==='B'){rr(a,b,C,C,C*.35,'#ff4fa3');rr(a+C*.2,b+C*.2,C*.6,C*.6,C*.25,'#ffc2de')}
    else if(ch==='i'){rr(a,b,C,C,2,'#a5e3ffcc');seg(a+C*.2,b+C*.6,a+C*.6,b+C*.2,'#fff',1.5);seg(a+C*.55,b+C*.8,a+C*.8,b+C*.55,'#fff',1.5)}
    else if(ch==='w'){rr(a,b,C,C,2,'#2f9fe6aa');for(const f of[.32,.68]){x.beginPath();for(let u=0;u<=C;u+=3)x.lineTo(a+u,b+C*f+Math.sin(u*.5+time*.1+i)*1.6);x.strokeStyle='#ffffffaa';x.lineWidth=1.2;x.stroke()}}}));
   for(const g of gates){const a=O+g.i*C,b=O+g.j*C;if(g.shut){rr(a,b,C,C,3,'#ff8c1a');seg(a+3,b+3,a+C-3,b+C-3,'#fff8',2);seg(a+C-3,b+3,a+3,b+C-3,'#fff8',2)}else{x.strokeStyle='#ff8c1a88';x.lineWidth=2;x.strokeRect(a+2,b+2,C-4,C-4)}}
   for(const q of movers){for(const c of q.r){const o=mid(c);x.setLineDash([3,3]);x.strokeStyle='#12b886aa';x.lineWidth=1.5;x.strokeRect(o.x-C/2+2,o.y-C/2+2,C-4,C-4);x.setLineDash([])}x.globalAlpha=q.hold?.35:1;rr(q.x-C/2,q.y-C/2,C,C,4,'#12b886');rr(q.x-C*.25,q.y-C*.08,C*.5,C*.16,2,'#c3fae8');x.globalAlpha=1}
   for(const it of items){if(it.gone)continue;x.save();x.translate(it.x,it.y);x.rotate(-ang);
    if(it.ch==='o'){const s=1+Math.sin(time*.1+it.i)*.12;if(T.light)starShape(0,0,C*.5*s,'#7a4a00');starShape(0,0,C*.4*s,'#ffd93b')}
    else if(it.ch==='$'){const s=Math.abs(Math.cos(time*.06+it.i+it.j));x.scale(.35+.65*s,1);coinIcon(0,0,C*.22)}
    else if(it.ch==='G'){poly([[0,-C*.42],[C*.36,-C*.08],[0,C*.42],[-C*.36,-C*.08]],'#4dd4ff');poly([[0,-C*.42],[C*.14,-C*.08],[0,C*.42],[-C*.14,-C*.08]],'#c8f3ff')}
    else if(it.ch==='E'&&iso){const w=C*.74,door=(q,f)=>{x.beginPath();x.moveTo(-q/2,C*.42);x.lineTo(-q/2,-C*.08);x.arc(0,-C*.08,q/2,Math.PI,0);x.lineTo(q/2,C*.42);x.closePath();x.fillStyle=f;x.fill()};
     door(w+6,locked()?'#868e96':IW.line);door(w,locked()?'#ced4da':SEHIR.mix(IW.r,'#000000',.55));if(locked()){ring(0,-C*.04,C*.12,'#495057',2,Math.PI,0);rr(-C*.18,-C*.04,C*.36,C*.28,2,'#495057')}}
    else if(it.ch==='E'){if(locked()){circ(0,0,C*.44,'#868e96');ring(0,-C*.08,C*.14,'#fff',2,Math.PI,0);rr(-C*.2,-C*.08,C*.4,C*.3,2,'#fff')}else{circ(0,0,C*.44,'#35e08a');ring(0,0,C*(.16+(time%40)/150),'#eafff3',2)}}
    else if(it.ch==='K'){ring(-C*.15,0,C*.17,'#ffb800',3);seg(0,0,C*.34,0,'#ffb800',3);seg(C*.24,0,C*.24,C*.16,'#ffb800',3)}
    else if(it.ch==='H')heart(0,0,C*.34,'#ff3b6b');
    else if(it.ch==='P'){for(let k=0;k<3;k++)ring(0,0,C*(.42-k*.12),['#d08bff','#8a4fff','#ff4fd8'][k],2.5,time*.08*(k+1),time*.08*(k+1)+4.5)}
    else if(it.ch==='M'){ring(0,0,C*(1.2-(time%40)/40),'#ff525255',1.5);ring(0,-C*.02,C*.24,'#e03131',C*.2,0,Math.PI);for(const s of[-1,1]){rr(s*C*.24-C*.1,-C*.34,C*.2,C*.34,1,'#e03131');rr(s*C*.24-C*.1,-C*.4,C*.2,C*.14,1,'#f1f3f5')}}
    else if(it.ch==='F'){circ(0,0,C*.42,'#7048e8');const u=flip<0?-1:1;poly([[0,u*C*.28],[C*.22,u*C*.02],[-C*.22,u*C*.02]],'#fff');rr(-C*.07,u>0?-C*.26:0,C*.14,C*.26,1,'#fff')}
    else sawShape(0,0,C*.38,T.light?'#d6204a':'#ff5470');x.restore()}
   L.saws.forEach((s,i)=>{const a=mid(s[0]),b=mid(s[2]),o=sawPos(s,i);x.setLineDash([3,5]);seg(a.x,a.y,b.x,b.y,T.light?'#00000044':'#ffffff55',1.5);x.setLineDash([]);sawShape(o.x,o.y,C*.42,T.light?'#495057':'#dfe4ee')});
   balls.forEach((b,bi)=>{if(b.done)return;b.trail.forEach((o,i)=>{if(i<b.trail.length-2){x.globalAlpha=.25+.6*i/14;TRAILS[S.trail][2](o.x,o.y,RB*.8,i/b.trail.length,i,BALLS[S.ball][3]);x.globalAlpha=1}});
    x.globalAlpha=inv%10>5?.35:1;drawBall(S.ball,b.p.x,b.p.y,RB,-ang);x.globalAlpha=1;if(bi)ring(b.p.x,b.p.y,RB*1.35,'#22b8cf',2);
    if(shield)ring(b.p.x,b.p.y,RB*1.7,'#22d3ee',2.5);if(magnet)ring(b.p.x,b.p.y,RB*(2+(time%30)/15),'#ffd43b88',1.5)});
   if(gh){x.save();x.translate(gh.x,gh.y);x.rotate(-ang);x.globalAlpha=ghostSolid()?.95:.28;const r=C*.34;if(T.light)circ(0,-r*.2,r*1.18,'#343a40');circ(0,-r*.2,r,'#e7f5ff');poly([[-r,-r*.2],[-r,r],[-r*.5,r*.6],[0,r],[r*.5,r*.6],[r,r],[r,-r*.2]],'#e7f5ff');circ(-r*.35,-r*.3,r*.22,'#e03131');circ(r*.35,-r*.3,r*.22,'#e03131');x.globalAlpha=1;x.restore()}
   x.restore();
   if(mode==='karanlik'){const[a,b]=scr(active().p),g=x.createRadialGradient(a,b,C*1.6,a,b,C*3.4);g.addColorStop(0,'#0000');g.addColorStop(1,'#000f');x.save();x.beginPath();x.arc(cx,cy,161,0,7);x.clip();x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
    for(const it of items)if(!it.gone&&'EKG'.includes(it.ch)){const[u,w]=scr(it);circ(u,w,2+Math.sin(time*.1),'#ffffffaa')}}
   if(mode==='ayna')txt('⇆ TERS KONTROL',cx,158,12,U.ink);else if(flip<0)txt('⇅ TERS YERÇEKİMİ',cx,158,12,U.ink);
   for(let i=0;i<Math.max(3,hearts);i++)heart(22+i*21,76,9,i<hearts?'#ff3b6b':U.dim);
   for(let i=0;i<3;i++)if(iso)diamond(286+i*27,76,12,got>i?'#FFB52E':'#ffffffaa',IW.ink,1.5);else starShape(286+i*27,76,11,got>i?'#ffb800':U.dim);
   coinIcon(22,104,8);txt(coins,34,105,14,U.ink,'left');
   if(limit){const left=Math.max(0,Math.ceil(limit-clock/60));txt(`⏱ ${left}`,cx,92,24,left<=10?'#e0213f':U.ink)}else txt(`${Math.floor(t/60)} sn`,cx,88,14,U.sub);
   txt(MODES[mode][0]+(L.keys?`  ${keys}/${L.keys}`:gems?`  ${gem}/${gems}`:balls.length>1?`  ${balls.filter(b=>b.done).length}/2`:''),cx,122,15,U.ink);
   if(iso){Object.keys(POW).forEach((k,i)=>{const a=80+i*100,on=api.powState(k),d=DARK(IW);x.globalAlpha=on||S.pow[k]?1:.5;disc(a,564,28,IW);if(on)ring(a,564,31,IW.line,3);powIcon(k,a,564,d);x.globalAlpha=1;circ(a+21,544,10,IW.line);txt(S.pow[k],a+21,545,11,'#fff');txt(POW[k][0],a,604,12,IW.ink);btn(a-34,534,68,80,'',()=>api.use(k),null)})}
   else Object.keys(POW).forEach((k,i)=>{const a=40+i*100,on=api.powState(k),ink=skin(a,546,80,58,on?'primary':S.pow[k]?'neutral':'off');btn(a,546,80,58,'',()=>api.use(k),null);powIcon(k,a+40,567,ink);txt(`${POW[k][0]} ${S.pow[k]}`,a+40,592,11,ink)});
   txt(S.tilt?'Telefonu yana yatır ya da parmağınla döndür':'Çarkı parmağınla döndür',cx,627,12,U.sub)}};
 return api}
function sawShape(a,b,r,col){const p=[];for(let k=0;k<16;k++){const q=k*Math.PI/8+time*.05,m=k%2?r*.6:r;p.push([a+Math.cos(q)*m,b+Math.sin(q)*m])}poly(p,col);circ(a,b,r*.22,'#fff')}
function powIcon(k,a,b,c){if(k==='shield'){poly([[a-11,b-11],[a+11,b-11],[a+10,b+3],[a,b+12],[a-10,b+3]],c);poly([[a-5,b-6],[a+5,b-6],[a+4,b+2],[a,b+6],[a-4,b+2]],'#3bc9db')}
 else if(k==='slow'){ring(a,b,11,c,3);seg(a,b,a,b-6,c,2.5);seg(a,b,a+5,b+2,c,2.5)}
 else{ring(a,b+1,8,'#ff5252',6,0,Math.PI);rr(a-11,b-10,6,11,1,'#ff5252');rr(a+5,b-10,6,11,1,'#ff5252');rr(a-11,b-11,6,4,1,c);rr(a+5,b-11,6,4,1,c)}}
