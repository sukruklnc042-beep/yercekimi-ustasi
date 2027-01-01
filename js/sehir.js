/* Yüzen Şehir tasarımı: izometrik anıt, küçük yapılar, ana sayfa ve bölüm sonu.
   Yapılar SVG olarak bir kez üretilip resim gibi çizilir. */
const SEHIR=(()=>{
const WORLDS={
 gul:{name:'Gül Kulesi',sky:['#F8EBDF','#EDC9BE'],top:'#FCE6D0',l:'#E39C9B',r:'#A96C83',ink:'#47294A',line:'#D9503F',leaf:['#7E9B82','#55766A'],sun:'#FFF6EA',dome:'#C85A62'},
 liman:{name:'Liman Feneri',sky:['#E4EFEF','#A9CBD4'],top:'#F6F1E2',l:'#85ABBC',r:'#4C6D8D',ink:'#1F3450',line:'#E0803A',leaf:['#8FB5A0','#5E8B7E'],sun:'#FFFCF0',dome:'#D96C4A'},
 bahce:{name:'Zeytin Avlusu',sky:['#F1F0DF','#C3D6BC'],top:'#F7EFCB',l:'#9DB88F',r:'#587A6B',ink:'#233D35',line:'#C4553D',leaf:['#5F8F6B','#3D6653'],sun:'#FFFBE6',dome:'#E0A44A'},
 gece:{name:'Çöl Gecesi',sky:['#2E2A4F','#8C5F81'],top:'#F7D6A8',l:'#CE8964',r:'#8A5063',ink:'#FFF1DE',line:'#F2B33D',leaf:['#6F8F83','#46625F'],sun:'#FFF0CF',dome:'#4E8C8A'}};
const BALL='#FFB52E';
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
let uid=0;
const T=(x,y,s,sz,f,w=500,ex='')=>`<text x="${x}" y="${y}" font-family="Ou" font-weight="${w}" font-size="${sz}" fill="${f}" text-anchor="middle" dominant-baseline="central" ${ex}>${s}</text>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
const R=(x,y,w,h,rx,f,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`;
const P=(d,f='none',s='none',w=0,ex='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const poly=(pts,f,ex='')=>`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}Z" fill="${f}" ${ex}/>`;
const ball=(x,y,r,ink)=>`<ellipse cx="${x+1}" cy="${y+r*.95}" rx="${r*.85}" ry="${r*.26}" fill="#00000026"/>`+C(x,y,r,BALL,`stroke="${mix('#7a3d00',ink[0]==='#F'?'#000000':ink,.3)}" stroke-width="${Math.max(1,r*.12)}"`)+C(x-r*.33,y-r*.36,r*.28,'#FFF3D1')+P(`M${x-r*.5} ${y+r*.55}q${r*.6} ${r*.25} ${r*1.1} ${-r*.2}`,'none','#E8890c',r*.16,'opacity=".6"');
/* ---------- izometrik motor ---------- */
function Iso(W,ox,oy,a,fade){const id='f'+(uid++);
 const p=(x,y,z)=>[ox+(x-y)*a,oy+(x+y)*a*.5-z*a];
 const skyAt=y=>mix(W.sky[0],W.sky[1],Math.max(0,Math.min(1,y/640)));
 const grad=(n,c)=>`<linearGradient id="${id}${n}" gradientUnits="userSpaceOnUse" x1="0" y1="${fade[0]}" x2="0" y2="${fade[1]}"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,skyAt(fade[1]),.78)}"/></linearGradient>`;
 const defs=`<defs>${grad('l',W.l)}${grad('r',W.r)}</defs>`,L=`url(#${id}l)`,Rr=`url(#${id}r)`;
 const objs=[];
 const box=(x,y,z,dx,dy,dz,o={})=>{const q={x,y,z,dx,dy,dz};q.draw=()=>{const X=x+dx,Y=y+dy,Z=z+dz;
   let s=poly([p(x,Y,z),p(X,Y,z),p(X,Y,Z),p(x,Y,Z)],o.l||L)+poly([p(X,y,z),p(X,Y,z),p(X,Y,Z),p(X,y,Z)],o.r||Rr)+poly([p(x,y,Z),p(X,y,Z),p(X,Y,Z),p(x,Y,Z)],o.t||W.top);
   const h=[p(x,Y,Z),p(X,Y,Z),p(X,y,Z)];s+=P('M'+h.map(v=>v.join(' ')).join('L'),'none','#fff',.9,'opacity=".65"');
   return s+(o.deco?o.deco():'')};objs.push(q);return q};
 const obj=(x,y,z,dx,dy,dz,draw)=>objs.push({x,y,z,dx,dy,dz,draw});
 /* yüz üzerine kemer: side 'l' (y sabit) ya da 'r' (x sabit) */
 const arch=(side,fixed,from,z,w,h,col=W.ink==='#FFF1DE'?'#2A1F38':mix(W.ink,'#000000',.05))=>{const pt=(u,v)=>side==='l'?p(from+u,fixed,z+v):p(fixed,from+w-u,z+v);
  const shape=(ins)=>{const r=w/2-ins,pts=[pt(ins,0),pt(ins,h-w/2)];for(let i=0;i<=12;i++){const t=Math.PI-i*Math.PI/12;pts.push(pt(w/2+Math.cos(t)*r,h-w/2+Math.sin(t)*r))}pts.push(pt(w-ins,0));return pts};
  return poly(shape(-w*.16),W.top,'opacity=".9"')+poly(shape(0),side==='l'?mix(W.r,'#000000',.12):mix(W.l,'#000000',.05))+poly(shape(w*.17),col)};
 const slit=(side,fixed,at,z,h=.55)=>{const pt=(u,v)=>side==='l'?p(at+u,fixed,z+v):p(fixed,at+u,z+v);return poly([pt(0,0),pt(.16,0),pt(.16,h),pt(0,h)],mix(W.ink==='#FFF1DE'?'#ffd98a':W.ink,W.r,W.ink==='#FFF1DE'?0:.25))};
 const stairs=(x,y,z,n,dir,wid=1.4,step=.5,rise=.34)=>{for(let i=0;i<n;i++){if(dir==='x')box(x+i*step,y,z,step,wid,(n-i)*rise);else box(x,y+i*step,z,wid,step,(n-i)*rise)}};
 const cyl=(cx,cy,z,r,h,o={})=>{obj(cx-r,cy-r,z,2*r,2*r,h+(o.dome?r*1.6:0),()=>{const[sx,sy]=p(cx,cy,z),rx=r*a*1.24,ry=rx*.5,H=h*a,g='c'+(uid++);
   let s=`<linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${mix(W.l,W.top,.45)}"/><stop offset=".45" stop-color="${W.l}"/><stop offset="1" stop-color="${W.r}"/></linearGradient>`;
   s+=P(`M${sx-rx} ${sy}v${-H}h${2*rx}v${H}a${rx} ${ry} 0 0 1 ${-2*rx} 0z`,`url(#${g})`);
   s+=`<ellipse cx="${sx}" cy="${sy-H}" rx="${rx+3}" ry="${ry+1.5}" fill="${W.top}"/>`;
   if(o.dome){const d=W.dome,ty=sy-H-2;s+=P(`M${sx-rx+2} ${ty}C${sx-rx+2} ${ty-rx*1.25} ${sx+rx-2} ${ty-rx*1.25} ${sx+rx-2} ${ty}a${rx-2} ${ry-1} 0 0 1 ${-2*rx+4} 0z`,d)+P(`M${sx} ${ty-rx*.94}C${sx+rx*.8} ${ty-rx*.9} ${sx+rx-2} ${ty-rx*.4} ${sx+rx-2} ${ty}q-${rx*.3} ${ry*.7} -${rx*.9} ${ry*.9}C${sx+rx*.55} ${ty-rx*.3} ${sx+rx*.4} ${ty-rx*.75} ${sx} ${ty-rx*.94}`,mix(d,'#000000',.18))+P(`M${sx} ${ty-rx*.93}v-14`,'none',mix(W.r,'#000000',.2),1.6)+C(sx,ty-rx*.93-16,3,BALL)}
   for(const k of(o.win||[]))s+=P(`M${sx-rx*.45} ${sy-H*k}v-7a3 3 0 0 1 6 0v7z`,mix(W.r,'#000000',.4));
   return s})};
 const tree=(cx,cy,z,h=2.4)=>obj(cx-.35,cy-.35,z,.7,.7,h,()=>{const[sx,sy]=p(cx,cy,z),H=h*a,w=a*.52;return `<ellipse cx="${sx+w*.7}" cy="${sy+1}" rx="${w*1.1}" ry="${w*.4}" fill="#00000022"/>`+R(sx-1,sy-5,2,6,0,mix(W.r,'#000000',.3))+P(`M${sx} ${sy-H}C${sx+w*1.25} ${sy-H*.52} ${sx+w} ${sy-4} ${sx} ${sy-3}C${sx-w} ${sy-4} ${sx-w*1.25} ${sy-H*.52} ${sx} ${sy-H}z`,W.leaf[0])+P(`M${sx} ${sy-H}C${sx+w*1.25} ${sy-H*.52} ${sx+w} ${sy-4} ${sx} ${sy-3}z`,W.leaf[1])});
 const shadow=(x,y,z,dx,dy,len)=>poly([p(x+dx,y,z),p(x+dx+len,y+len*.25,z),p(x+dx+len,y+dy+len*.25,z),p(x+dx,y+dy,z)],'#3a1535','opacity=".16"');
 const render=(ground,after='')=>{const behind=(A,B)=>A.x+A.dx<=B.x+1e-6||A.y+A.dy<=B.y+1e-6||A.z+A.dz<=B.z+1e-6;
   const list=objs.filter(o=>!ground.includes(o)),done=new Set(),out=[];
   const visit=o=>{if(done.has(o))return;done.add(o);for(const q of list)if(q!==o&&behind(q,o)&&!behind(o,q))visit(q);out.push(o)};
   list.sort((m,n)=>(m.x+m.y+m.z)-(n.x+n.y+n.z)).forEach(visit);
   return defs+ground.map(o=>o.draw()).join('')+after+out.map(o=>o.draw()).join('')};
 return{p,box,obj,arch,slit,stairs,cyl,tree,shadow,render}}
/* ---------- sahne: yüzen anıt ---------- */
function monument(W,kind,ox,oy,a,o={}){const I=Iso(W,ox,oy,a,[oy+10,oy+(o.deep||250)]);const{box,arch,slit,stairs,cyl,tree,shadow,p}=I;
 /* ada: üst teras + aşağı doğru daralan kaide */
 const g=[];
 g.push(box(2.4,2.4,-11,2.2,2.2,3.2));g.push(box(1.4,1.4,-7.8,4.2,4.2,2.6));g.push(box(.5,.5,-5.2,6,6,1.8,{deco:()=>arch('l',6.5,2.6,-5.2,1.1,1.5)}));
 g.push(box(0,0,-3.4,7,7,3.4,{deco:()=>arch('l',7,1,-3.4,1.5,2.5)+arch('l',7,4.4,-3.4,1.5,2.5)+arch('r',7,2.7,-3.4,1.6,2.7)+slit('l',7,3.4,-1.6)+slit('r',7,1,-1.8)+slit('r',7,5.6,-1.8)}));
 /* kule bölüm geçtikçe yükselir: stage 0..5 */
 const H={gul:3.7,liman:4.7,bahce:3,gece:4.1}[kind]+(o.stage??3)*.55;
 /* arka kule */
 if(kind==='liman'){cyl(1.4,1.4,0,1.05,H,{dome:true,win:[.25,.5,.75]});box(3,.2,0,1.6,1.6,2.2,{deco:()=>arch('l',1.8,3.4,0,.8,1.4)})}
 else if(kind==='bahce'){box(.2,.2,0,2.6,2.6,H,{deco:()=>arch('l',2.8,.8,H-2.2,1,1.7)+arch('r',2.8,.8,H-2.2,1,1.7)});box(.5,.5,H,2,2,.6);cyl(1.5,1.5,H+.6,.8,.5,{dome:true})}
 else{box(.2,.2,0,2.4,2.4,H,{deco:()=>slit('l',2.6,1.1,H*.35)+slit('l',2.6,1.1,H*.62)+slit('r',2.6,1.2,H*.5)+arch('r',2.6,.7,H-1.9,1,1.6)});cyl(1.4,1.4,H,1,.9,{dome:true,win:[.15]})}
 /* yan kule ve köprü */
 box(5,.2,0,1.8,1.8,kind==='gece'?4:3.4,{deco:()=>arch('l',2,5.4,0,1,1.7)+slit('r',6.8,.9,1.8)});
 box(5.15,.35,kind==='gece'?4:3.4,1.5,1.5,.35);
 box(2.6,.5,kind==='liman'?2.9:2.4,2.4,1,.45,{deco:()=>''});
 /* merdivenler ve ön teras */
 stairs(2.6,2.9,0,6,'x',1.3,.42,.3);box(.3,2.9,0,2.3,1.9,1.8,{deco:()=>arch('l',4.8,.9,0,1,1.5)+slit('r',2.6,3.2,.5)});
 tree(.6,5.5,0,2.5);tree(2,6.5,0,1.7);tree(6.2,2.9,0,2.9);if(kind!=='gece')tree(6.4,6.2,0,1.5);else tree(5.9,3.8,0,2);
 box(4.4,5.4,0,1.2,1.2,.5);
 const sh=shadow(.2,.2,0,2.4,2.4,1.8)+shadow(5,.2,0,1.8,1.8,1.4)+shadow(.3,2.9,0,2.3,1.9,1);
 let s=I.render(g,sh);
 /* bayrak */
 const[fx,fy]=p(6,1.1,kind==='gece'?4.35:3.75);s+=P(`M${fx} ${fy}v-30`,'none',mix(W.r,'#000000',.2),1.5)+P(`M${fx} ${fy-30}q10 -2 17 4q-8 2 -17 8z`,W.line);
 return{svg:s,p}}

function landmark(W,kind,x,y){const I=Iso(W,x,y,9,[y+10,y+60]),{box,arch,cyl,tree}=I;const g=[box(0,0,-1.6,4,4,1.6)];
 if(kind==='arch'){box(.5,1.5,0,.9,.9,2.6);box(2.6,1.5,0,.9,.9,2.6);box(.3,1.3,2.6,3.4,1.3,.7)}
 else if(kind==='dome'){box(.9,.9,0,2.2,2.2,1.8,{deco:()=>arch('l',3.1,1.5,0,1,1.4)});cyl(2,2,1.8,.9,.5,{dome:true})}
 else{for(let i=0;i<4;i++)box(.4+i*.7,1,0,.7,1.8,(i+1)*.5);tree(1,3.3,0,2)}
 return I.render(g)}
const cache={};
function pic(key,make,vb,w,h){let i=cache[key];if(!i){i=cache[key]=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${make()}</svg>`)}return i}
const KEYS=Object.keys(WORLDS);
return{WORLDS,KEYS,mix,
 monument:(k,stage)=>pic('m'+k+stage,()=>monument(WORLDS[k],k,180,330,19,{deep:238,stage}).svg,'0 0 360 640',1080,1920),
 landmark:(k,kind)=>pic('l'+k+kind,()=>landmark(WORLDS[k],kind,40,40),'0 0 80 110',240,330)}})();

const isoOn=()=>th().id==='sehir';
/* her 50 bölümde bir dünya: Gül → Liman → Zeytin → Çöl Gecesi */
const isoLevel=()=>screen==='levels'?page*50+1:screen==='play'&&G&&(!G.opt.kind||G.opt.kind==='normal')?G.L.n:resume();
const isoKey=(n=isoLevel())=>SEHIR.KEYS[Math.floor((n-1)/50)%4];
const isoW=n=>SEHIR.WORLDS[isoKey(n)];
const DARK=W=>W.ink==='#FFF1DE'?'#2A1F38':W.ink;
const worldDoneCount=n=>{const b=Math.floor((n-1)/50)*50;let c=0;for(let i=b+1;i<=b+50;i++)if(starOf(i))c++;return c};
const towerStage=n=>Math.min(5,Math.floor(worldDoneCount(n)/10));
const pill=(a,b,w,h,f,al=1)=>{x.globalAlpha=al;rr(a,b,w,h,h/2,f);x.globalAlpha=1};
function puff(a,b,w,al,col='#fff'){x.globalAlpha=al;rr(a,b,w,12,6,col);rr(a+w*.18,b-8,w*.5,12,6,col);x.globalAlpha=1}
function isoSky(W){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,W.sky[0]);g.addColorStop(1,W.sky[1]);x.fillStyle=g;x.fillRect(0,0,360,640);
 if(W.ink==='#FFF1DE')for(let i=0;i<34;i++)circ((i*97)%360,(i*53)%330,i%6?.9:1.6,`rgba(255,255,255,${.3+(i%4)*.15})`)}
function sunMoon(W,a,b,r){if(W.ink!=='#FFF1DE')return circ(a,b,r,W.sun+'e6');
 x.save();x.beginPath();x.rect(0,0,360,640);x.arc(a+r*.33,b-r*.24,r*.62,0,7);x.clip('evenodd');circ(a,b,r*.7,W.sun);x.restore()}
function diamond(a,b,r,f,st,lw=1.5){x.beginPath();x.moveTo(a,b-r);x.lineTo(a+r*.8,b);x.lineTo(a,b+r);x.lineTo(a-r*.8,b);x.closePath();x.fillStyle=f;x.fill();if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function spaced(s,a,b,sz,weight,col,gap){x.font=`${weight} ${sz}px Outfit,system-ui,sans-serif`;x.textAlign='left';x.textBaseline='middle';x.fillStyle=col;
 const w=[...s].reduce((q,c)=>q+x.measureText(c).width+gap,-gap);let p=a-w/2;for(const c of s){x.fillText(c,p,b);p+=x.measureText(c).width+gap}}
function disc(a,b,r,W){circ(a,b+3,r,'#3a153526');circ(a,b,r,W.ink==='#FFF1DE'?'#FFF1DE':'#fff')}
function drawMonument(k,stage,s=1,cx=180,cy=330){const i=SEHIR.monument(k,stage);if(i.complete&&i.naturalWidth)x.drawImage(i,cx-180*s,cy-330*s,360*s,640*s)}

/* ana sayfa: sade; diğer her şey sol üstteki menüde */
let sheet=false;
function drawSehirHome(){const n=resume(),k=isoKey(n),W=SEHIR.WORLDS[k],dark=k==='gece',ink=DARK(W),bob=Math.sin(time*.025)*3,sc=.76,cy=290+bob;
 isoSky(W);sunMoon(W,284,176,46);puff(20+Math.sin(time*.006)*14,214,88,dark?.14:.55);puff(270-Math.sin(time*.005)*16,290,72,dark?.12:.5);
 drawMonument(k,towerStage(n),sc,180,cy);
 drawBall(S.ball,180+34*sc,cy-(k==='liman'?38:28)*sc,11*sc,Math.sin(time*.03)*.25);
 spaced('YERÇEKİMİ',180,74,28,300,W.ink,8);spaced('USTASI',180,106,13,500,W.ink,13);
 btn(0,130,360,394,'',()=>play(n),null);
 spaced('Bölüm '+n,180,474,23,500,W.ink,0);x.globalAlpha=.7+Math.sin(time*.06)*.3;spaced('başlamak için dokun',180,502,13,300,W.ink,2.5);x.globalAlpha=1;
 const dot=(a,b,s)=>{circ(a,b,8,W.line==='#F2B33D'?'#c98a14':W.line);txt(s,a,b+1,10,'#fff')};
 const round=(a,fn,draw,mark)=>{disc(a,31,19,W);draw(a,31);btn(a-22,9,44,44,'',fn,null);if(mark)dot(a+14,18,mark)};
 round(34,()=>sheet=true,(a,b)=>{for(const d of[-6,0,6])seg(a-7,b+d,a+7,b+d,ink,2)},ready()?'!':'');
 round(82,()=>openMap(Math.floor((n-1)/50)),(a,b)=>{seg(a-7,b+7,a-7,b,W.line,3);seg(a-7,b,a+7,b-7,W.line,3);circ(a-7,b+7,3.5,ink);circ(a+7,b-7,3.5,ink)});
 pill(254,14,92,34,'#fff');coinIcon(272,31,9);txt(S.coins,312,32,14,ink,'center',52);
 /* alt raf */
 rr(14,548,332,82,26,'#3a15351f');rr(14,544,332,82,26,'#fffaf5');
 const can=S.lastGift!==today();
 const item=(i,label,fn,draw,mark)=>{const a=47+i*66.5;draw(a,573);txt(label,a,605,11,ink,'center',62);btn(a-31,548,62,74,'',fn,null);if(mark)dot(a+15,560,mark)};
 const ic=name=>(a,b)=>icon(name,a,b,24,ink,2);
 item(0,'Mağaza',()=>go('shop'),ic('shopping-bag'));
 item(1,'Ödül',()=>can?claimGift():say('Yarın yeni ödül var'),ic('gift'),can?'!':'');
 item(3,'Sıralama',openRank,(a,b)=>{for(const[dx,h]of[[-9,10],[0,18],[9,7]])rr(a+dx-3.5,b+10-h,7,h,2,ink)});
 item(4,'Albüm',()=>go('album'),ic('book-open'),albumReady()||'');
 circ(180,548,38,W.sky[1]);circ(180,548,32,ink);icon('play',182,548,28,'#fff',2.6);txt('Oyna',180,602,12,ink);btn(142,514,76,100,'',()=>play(n),null);
 if(sheet)drawSheet(n,W)}
function drawSheet(n,W){overlay();const t=th();panel(16,260,328,340,28);txt('Menü',180,290,20,t.pin);btn(298,272,36,36,'✕',()=>sheet=false,'neutral',15);
 btn(0,0,360,254,'',()=>sheet=false,null);
 const ws=weekState();
 [['Harita',()=>openMap(Math.floor((n-1)/50))],['Sıralama',openRank],['Günün Bölümü',playDaily,S.daily===today()?'✓':''],['Sonsuz',()=>playEndless(true),`${S.best}`],
  ['Görevler',()=>{shopTab=0;go('tasks')},ready()||''],['Etkinlik',()=>go('event'),ws.done<10?`${ws.done}/10`:'✓'],['Ayarlar',()=>go('settings')]].forEach(([name,fn,tag],i)=>{
  const a=i%2&&i!==6?184:32,b=318+Math.floor(i/2)*64,w=i===6?296:144;rr(a,b,w,52,16,'#f4ece6');txt(name,a+w/2,b+(tag!==undefined&&tag!==''?20:26),15,t.pin,'center',w-14);if(tag!==undefined&&tag!=='')txt(String(tag),a+w/2,b+39,11,W.line==='#F2B33D'?'#a8700f':W.line);btn(a,b,w,52,'',()=>{sheet=false;fn()},null)});
 if(gift)drawGift()}

/* bölüm sonu: kule ve sandık */
function drawSehirWin(){const d=G.done,kind=G.opt.kind||'normal',n=G.L.n,ln=kind==='normal'?n:resume(),k=isoKey(ln),W=SEHIR.WORLDS[k],t=th(),age=d.t-35;
 buttons=[];isoSky(W);circ(180,296,150,W.sun+(k==='gece'?'22':'bb'));puff(20,206,80,.6);puff(268,244,76,.6);
 drawMonument(k,towerStage(ln),.78,180,296-Math.max(0,20-age)*1.5);
 drawBall(S.ball,206,274-Math.abs(Math.sin(time*.07))*14,10);
 txt(G.L.mode==='patron'?'Patron yenildi!':['Harika!','Süpersin!','Muhteşem!','Ustaca!'][n%4],180,56,34,W.ink,'center',330);
 let sub='';if(kind==='normal'){const c=worldDoneCount(n);sub=c>=50?'Kule tamamlandı':c%10===0&&d.first?'Kuleye yeni bir kat eklendi!':`Yeni kat için ${10-c%10} bölüm`}
 else sub=kind==='endless'?`Seri: ${endless.count} · Kalp: ${d.hearts}`:kind==='week'?(d.prize?`Yeni top: ${d.prize}!`:`Etkinlik: ${weekState().done}/10`):'Günün bölümü tamam';
 txt(sub,180,88,13,W.ink,'center',320);
 for(let s=0;s<3;s++){const on=d.stars>s&&d.t>48+s*14;diamond(132+s*48,124-(s===1?6:0),(s===1?19:15)*(on?1:.9),on?'#FFB52E':'#ffffffaa',DARK(W),1.8)}
 d.crit.forEach((c,i)=>txt(`${c[1]?'✓':'✗'} ${c[0]}`,60+i*120,156,10,W.ink,'center',116));
 pill(126,440,108,30,'#fff',.85);coinIcon(144,455,9);txt(`+${d.coins+(d.bonus||0)}`,188,455,16,DARK(W));
 if(kind==='normal'){rr(40,478,280,64,18,'#ffffffcc');const c=Math.min(5,S.chest);
  if(S.chest>=5)btn(100,490,160,40,'Sandığı aç',()=>{const v=60+Math.floor(Math.random()*120);S.chest=0;S.coins+=v;S.stat.coins+=v;persist();gift={title:'Sandık açıldı!',coins:v}},'accent',15);
  else{txt('Sandık',100,498,13,DARK(W));txt(`${c} / 5`,284,498,13,DARK(W));rr(60,516,240,10,5,'#00000018');rr(60,516,Math.max(10,c*48),10,5,W.line)}}
 const last=kind==='normal'&&n===TOTAL,stop=kind==='daily'||last||(kind==='week'&&weekState().done>=10);
 btn(40,556,80,56,'Menü',()=>go('menu'),'neutral',14);
 btn(132,556,188,56,stop?'Tamam':'Devam',()=>stop?go(kind==='week'?'event':'menu'):transition(()=>kind==='endless'?playEndless():kind==='week'?playWeek():play(n+1)),'primary',20);
 pill(12,89,76,30,'#fff',.8);coinIcon(28,104,8);txt(S.coins,58,104,13,DARK(W),'center',52);
 if(d.t===75)for(let c=0;c<Math.min(14,4+(d.coins+d.bonus>>2));c++)fly(150,455,28,104,c*3);
 if(gift)drawGift()}

/* yol haritası: metro hattı */
function drawSehirRoute(sc){const k=isoKey(),W=SEHIR.WORLDS[k],dark=k==='gece',base=page*50,cur=resume(),ink=DARK(W);
 isoSky(W);puff(240,((180-sc*.3)%700+700)%700,110,dark?.1:.45);puff(-20,((420-sc*.3)%700+700)%700,120,dark?.1:.45);
 /* arka plandaki soluk hatlar */
 x.lineJoin=x.lineCap='round';
 for(const[col,ox,period,al]of[[W.leaf[0],40,640,.26],[W.l,250,760,.3]]){x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=9;x.beginPath();for(let y=-(sc*.7%period)-period;y<H+period;y+=period){x.moveTo(ox,y);x.lineTo(ox,y+period*.25);x.lineTo(ox+70,y+period*.25+70);x.lineTo(ox+70,y+period*.65);x.lineTo(ox,y+period*.65+70);x.lineTo(ox,y+period)}x.stroke();x.globalAlpha=1}
 const trace=(dx,dy)=>{x.beginPath();x.moveTo(nodeX(0)+dx,nodeY(0)+80-sc+dy);x.lineTo(nodeX(0)+dx,nodeY(0)-sc+dy);
  for(let i=1;i<=50;i++){const ax=nodeX(i-1),ay=nodeY(i-1),bx=i<50?nodeX(i):180,by=i<50?nodeY(i):nodeY(49)-110,diag=Math.abs(bx-ax),pad=Math.max(0,(ay-by-diag)/2);
   x.lineTo(ax+dx,ay-pad-sc+dy);x.lineTo(bx+dx,by+pad-sc+dy);x.lineTo(bx+dx,by-sc+dy)}x.stroke()};
 x.lineWidth=14;x.strokeStyle='#3a153524';trace(3,6);x.lineWidth=13;x.strokeStyle=W.line;trace(0,0);
 /* her dört durakta bir küçük yapı */
 for(let i=2;i<49;i+=4){const y=nodeY(i)-sc;if(y<-90||y>H+90)continue;const img=SEHIR.landmark(k,['dome','arch','stair'][((i-2)/4)%3]),px=nodeX(i)>180?58:302;if(img.complete&&img.naturalWidth)x.drawImage(img,px-40,y-52,80,110)}
 for(let i=0;i<50;i++){const y=nodeY(i)-sc;if(y<-50||y>H+50)continue;const a=nodeX(i),n=base+i+1,st=starOf(n),now=n===cur,open=openLevel(n)||now,boss=i===49,r=now?23:boss?22:17;
  circ(a+2,y+4,r,'#3a15352e');circ(a,y,r,open?'#fff':SEHIR.mix(W.sky[1],'#ffffff',.55));ring(a,y,r,open?(boss?W.line:ink):SEHIR.mix(W.r,'#ffffff',.25),now?4:3.5);
  txt(n,a,y+1,now?18:n>99?12:14,open?ink:SEHIR.mix(W.r,'#000000',.15));
  if(boss)poly([[a-13,y-r-2],[a-15,y-r-18],[a-6,y-r-9],[a,y-r-20],[a+6,y-r-9],[a+15,y-r-18],[a+13,y-r-2]],'#FFB52E');
  if(st)for(let j=0;j<3;j++)diamond(a-12+j*12,y+r+12,6,j<st?'#FFB52E':'#ffffffaa',ink,1.2);
  if(now){x.globalAlpha=.6;ring(a,y,32+Math.sin(time*.09)*2,W.ink,2);x.globalAlpha=1;drawBall(S.ball,a,y-43+Math.sin(time*.08)*3,13);
   const lx=a>110?a-104:a+46;pill(lx,y-16,58,32,dark?'#FFF1DE':W.ink);txt('SEN',lx+29,y,13,dark?ink:'#fff')}}
 const cy=nodeY(49)-110-sc,got=S.chests[page],done=worldDone(page);
 if(cy>-60&&cy<H+60){if(done&&!got)circ(180,cy+6,44+Math.sin(time*.12)*5,'#fff6a888');chestShape(180,cy,got);
  pill(100,cy+32,160,26,'#fff',.9);txt(got?'Sandık açıldı':done?'Dokun ve aç!':'50 bölümü bitir',180,cy+45,11,ink)}}
