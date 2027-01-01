/* Dünya haritası: 50 bölümlük her dünya bir yol. Görünüm sırayla Adalar → Gezegenler → Hazine Haritası */
const map={sc:null,page:-1,vel:0,drag:null};
const STEP=82,MAPH=50*STEP+330,MAXSC=MAPH-H;
const METRO=[90,90,162,234,306,306,234,162];
const nodeY=i=>MAPH-100-i*STEP,nodeX=i=>isoOn()?METRO[i%8]:180+Math.sin(i*.82)*108;
const MAPS_UI=[
 {kind:'Ada',bg:'#2aa5d8',path:'#fff8e1',dash:[2,16],lw:9,node:'#ffb52e',ink:'#5a2d00',names:'Adası'},
 {kind:'Gezegen',bg:'#120a2e',path:'#7df9ff',dash:[10,9],lw:4,node:'#845ef7',ink:'#fff',names:'Yolu'},
 {kind:'Bölge',bg:'#e4c88a',path:'#8c2417',dash:[11,10],lw:5,node:'#5a3717',ink:'#f4e3b5',names:'Körfezi'}];
const openMap=w=>{page=w;map.sc=null;go('levels')};
const clampSc=v=>Math.max(0,Math.min(MAXSC,v));
const openLevel=l=>starOf(l)||l<=reached();
function scenery(s,sc){const R=rng(page*91+5);
 if(s===0){for(let i=0;i<60;i++){const a=R()*330,b=(R()*MAPH-sc*.9+MAPH)%MAPH;if(b<H+20){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+8,b-7+Math.sin(time*.05+i)*3,a+16,b);x.quadraticCurveTo(a+24,b+7,a+32,b);x.strokeStyle='#ffffff55';x.lineWidth=2.5;x.stroke()}}}
 else if(s===1){for(let i=0;i<110;i++){const a=R()*W,b=(R()*H*3-sc*.3+H*9)%(H*3);if(b<H)circ(a,b,i%9?1:2,`rgba(255,255,255,${.4+.4*Math.sin(time*.04+i)})`)}}
 else{for(let i=0;i<40;i++){const a=R()*W,b=R()*MAPH-sc,r=30+R()*60;if(b>-r&&b<H+r)circ(a,b,r,'#8a5a1c12')}}
 /* her dört bölümde bir büyük süs: ada, gezegen ya da dağ */
 for(let k=0;k<13;k++){const i=k*4+1,y=nodeY(i)-sc,side=nodeX(i)>180?-1:1,a=180+side*(105+R()*30),v=R(),r=34+R()*26;
  if(s===0){const lx=nodeX(i),ly=y;if(ly<-140||ly>H+140)continue;const col=['#5cc462','#e9c46a','#5cc462','#dfeaf5'][Math.floor(page/3+k/4)%4];
   for(const[dy,rx,ry,f]of[[8,112,66,'#e8d29a'],[0,103,57,col]]){x.beginPath();x.ellipse(lx,ly+dy-30,rx,ry,0,0,7);x.fillStyle=f;x.fill()}
   const tx=lx+side*66;rr(tx-3,ly-40,6,18,2,'#7a4a1f');circ(tx,ly-46,15,'#2b8a3e');circ(tx-9,ly-38,10,'#37b24d');circ(tx+9,ly-37,9,'#37b24d')}
  else if(y<-90||y>H+90)continue;
  else if(s===1){const col=['#e8590c','#1c7ed6','#ae3ec9','#ced4da','#f59f00','#12b886'][(k+page)%6];circ(a,y,r,col);circ(a-r*.35,y-r*.3,r*.26,'#ffffff33');circ(a+r*.3,y+r*.25,r*.18,'#00000022');if(k%3===0){x.save();x.translate(a,y);x.rotate(-.3);x.beginPath();x.ellipse(0,0,r*1.55,r*.34,0,0,7);x.strokeStyle='#ffd8a8';x.lineWidth=6;x.stroke();x.restore()}}
  else{if(v<.55)for(const[dx,dy]of[[-22,6],[6,-10],[30,8]]){poly([[a+dx-26,y+dy+22],[a+dx,y+dy-20],[a+dx+26,y+dy+22]],'#c9a05c');seg(a+dx-26,y+dy+22,a+dx,y+dy-20,'#5a3717',2.5);seg(a+dx,y+dy-20,a+dx+26,y+dy+22,'#5a3717',2.5)}
   else if(v<.8){ring(a,y,26,'#3a2208',2);starShape4(a,y,36,'#8c2417')}else{seg(a-16,y-16,a+16,y+16,'#8c2417',7);seg(a+16,y-16,a-16,y+16,'#8c2417',7)}}}}
function starShape4(a,b,r,f){const p=[];for(let k=0;k<8;k++){const q=k*Math.PI/4,m=k%2?r*.2:r;p.push([a+Math.cos(q)*m,b+Math.sin(q)*m])}poly(p,f)}
function chestShape(a,b,open){rr(a-24,b-4,48,28,4,'#a8661a');x.save();x.translate(a,b-4);if(open)x.translate(0,-14);x.beginPath();x.moveTo(-24,2);x.quadraticCurveTo(-24,-18,0,-18);x.quadraticCurveTo(24,-18,24,2);x.closePath();x.fillStyle='#c98b2e';x.fill();x.strokeStyle='#4a2805';x.lineWidth=2.5;x.stroke();x.restore();
 if(open)for(const d of[-12,0,12])coinIcon(a+d,b-7,7);x.strokeStyle='#4a2805';x.lineWidth=2.5;x.strokeRect(a-24,b-4,48,28);rr(a-5,b-6,10,14,2,'#ffd43b')}
const worldDone=w=>{for(let n=w*50+1;n<=w*50+50;n++)if(!starOf(n))return false;return true};
function drawLevels(){const s=page%3,M=MAPS_UI[s],t=th(),cur=resume(),base=page*50;
 if(map.sc===null||map.page!==page){const i=Math.floor((cur-1)/50)===page?(cur-1)%50:0;map.sc=clampSc(nodeY(i)-H*.6);map.page=page;map.vel=0}
 if(!map.drag){map.sc=clampSc(map.sc+map.vel);map.vel*=.93}
 const sc=map.sc;if(isoOn())drawSehirRoute(sc);else{x.fillStyle=M.bg;x.fillRect(0,0,W,H);scenery(s,sc);
 x.setLineDash(M.dash);x.lineCap='round';x.beginPath();x.moveTo(nodeX(0),nodeY(0)-sc);
 for(let i=1;i<=50;i++){const y=(i<50?nodeY(i):nodeY(49)-110)-sc,px=i<50?nodeX(i):180;x.quadraticCurveTo(i<50?nodeX(i-1):nodeX(49),y,px,y)}
 x.strokeStyle=M.path;x.lineWidth=M.lw;x.stroke();x.setLineDash([]);
 for(let i=0;i<50;i++){const y=nodeY(i)-sc;if(y<-50||y>H+50)continue;const a=nodeX(i),n=base+i+1,st=starOf(n),open=openLevel(n),boss=i===49,r=boss?29:23;
  circ(a,y+5,r,'#00000044');circ(a,y,r,!open?'#adb5bd':n===cur?'#2fbf71':boss?'#e8425a':M.node);ring(a,y,r,'#fff',3);
  if(n===cur)ring(a,y,r+7+Math.sin(time*.1)*3,'#ffffffaa',3);
  txt(n,a,y+1,boss?20:n>99?16:19,!open||n===cur||boss?'#fff':M.ink);
  if(boss)poly([[a-17,y-r+3],[a-19,y-r-17],[a-8,y-r-7],[a,y-r-21],[a+8,y-r-7],[a+19,y-r-17],[a+17,y-r+3]],'#ffd43b');
  if(st)for(let k=0;k<3;k++){starShape(a-15+k*15,y+r+9,8,'#4a2c00');starShape(a-15+k*15,y+r+9,5.8,st>k?'#ffd93b':'#ffffffaa')}
  if(n===cur){const by=y-r-22+Math.sin(time*.08)*4;drawBall(S.ball,a,by,14)}}
 /* yolun sonu: dünya sandığı */
 const cy=nodeY(49)-110-sc,got=S.chests[page],ready=worldDone(page);
 if(cy>-60&&cy<H+60){if(ready&&!got)circ(180,cy+6,44+Math.sin(time*.12)*5,'#fff6a855');chestShape(180,cy,got);
  panel(100,cy+32,160,24,10);txt(got?'Sandık açıldı':ready?'Dokun ve aç!':'50 bölümü bitir',180,cy+44,11,t.pin)}}
 back();coinsBar();
 btn(12,58,42,38,'‹',()=>{page=(page+19)%20},'neutral',22);btn(306,58,42,38,'›',()=>{page=(page+1)%20},'neutral',22);
 panel(66,56,228,44,14);txt(isoOn()?isoW().name+(page>3?' '+(Math.floor(page/4)+1):''):`${WNAMES[page]} ${M.names}`,180,70,17,t.pin,'center',210);txt(`${isoOn()?'Dünya':M.kind} ${page+1}/20 · ★ ${[...S.stars.slice(base,base+50)].reduce((q,c)=>q+ +c,0)}/150`,180,90,11,t.pink);
 /* üst şerit yola dokunuş geçirmesin: listenin başında durur ki düğmelerin önüne geçmesin */
 buttons.unshift({a:0,b:0,w:W,h:106,fn:()=>{}});
 if(Math.floor((cur-1)/50)!==page||Math.abs(map.sc-clampSc(nodeY((cur-1)%50)-H*.6))>260)btn(98,590,164,38,`⌖ Bölüm ${cur}`,()=>{page=Math.floor((cur-1)/50);map.sc=null},'primary',15)}
/* sürükleyerek kaydır; kıpırdatmadan dokunursan bölüm açılır */
function mapTap(a,b){const wy=b+map.sc;
 for(let i=0;i<50;i++)if(Math.hypot(a-nodeX(i),wy-nodeY(i))<32){const n=page*50+i+1;if(openLevel(n)){beep(700,.08,'triangle');transition(()=>play(n))}else say('Önce önceki bölümleri bitir');return}
 if(Math.hypot(a-180,wy-(nodeY(49)-102))<50){if(S.chests[page])return;if(!worldDone(page))return say('Sandık için 50 bölümü bitir');
  const c=500+page*25;S.chests[page]=1;S.coins+=c;S.stat.coins+=c;persist();burst(180,b,'#ffd93b',40);for(let k=0;k<14;k++)fly(a,b,290,30,k*3);say(`Dünya sandığı: +${c} altın`);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle'),i*90))}}
cv.addEventListener('pointerdown',e=>{if(screen!=='levels'||closing)return;const[a,b]=pos(e);if(buttons.some(k=>a>=k.a&&a<=k.a+k.w&&b>=k.b&&b<=k.b+k.h))return;map.drag={a,b,y:b,moved:0,stop:Math.abs(map.vel)>1.5};map.vel=0});
cv.addEventListener('pointermove',e=>{const d=map.drag;if(!d||screen!=='levels')return;const y=pos(e)[1],dy=y-d.y;d.y=y;d.moved+=Math.abs(dy);map.sc=clampSc(map.sc-dy);map.vel=-dy});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{const d=map.drag;map.drag=null;if(!d||screen!=='levels')return;if(d.moved<9){map.vel=0;if(!d.stop&&n==='pointerup')mapTap(d.a,d.b)}});
cv.addEventListener('wheel',e=>{if(screen==='levels'){e.preventDefault();map.sc=clampSc(map.sc+e.deltaY*.8)}},{passive:false});
