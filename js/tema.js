/* Dört arayüz tasarımı. Ayarlardan değiştirilir (S.ui). */
const role=(a,b,c,ink)=>({a,b,c,ink});
const UI=[
{id:'seker',name:'Şeker Patlaması',style:'candy',font:'Lilita One',fw:400,k:1.02,dy:.04,ink:'#fff',sub:'#ffffffe0',dim:'#ffffff55',edge:'#4a1470',t1:'#fff',t2:'#ffe23d',panel:'#3d1a72',pink:'#e3d2ff',pin:'#fff',row:'#3d0f6390',light:false,
 r:{primary:role('#8cf25a','#2cab1d','#156b0c','#fff'),accent:role('#ffb52e','#ff7a00','#a34f00','#fff'),pink:role('#ff6fb5','#e0228a','#8a0f55','#fff'),blue:role('#45c9ff','#1180e0','#0a4b8c','#fff'),purple:role('#b98bff','#7a39e0','#461c8c','#fff'),neutral:role('#9d6bf0','#6d31c9','#3d1a72','#fff'),selected:role('#ffe45c','#ffb800','#a36f00','#4a1470'),off:role('#b9aecb','#9588ac','#6b5f85','#ffffffaa')},
 world:w=>{const h=(265+w*47)%360;return{rim:'#fff',rimEdge:'#e0449b',floor:`hsl(${h} 58% 34%)`,wall:`hsl(${(h+150)%360} 82% 62%)`,hi:'#ffffff66',light:false}}},
{id:'baski',name:'Japon Baskı',style:'print',font:'Dela Gothic One',fw:400,k:.84,dy:.04,ink:'#1d2b53',sub:'#1d2b53cc',dim:'#1d2b5333',t1:'#1d2b53',t2:'#e23d28',panel:'#f3e9d2',pink:'#1d2b53bb',pin:'#1d2b53',row:'#fbf5e6',light:true,
 r:{primary:role('#1d2b53','#e23d28','','#f3e9d2'),accent:role('#e23d28','','','#f3e9d2'),pink:role('#e23d28','','','#f3e9d2'),blue:role('#2f4d8a','','','#f3e9d2'),purple:role('#1d2b53','','','#f3e9d2'),neutral:role('#f3e9d2','','','#1d2b53'),selected:role('#f2c14e','','','#1d2b53'),off:role('#ddd3bd','','','#1d2b5366')},
 world:w=>({rim:['#1d2b53','#e23d28','#1f5f5b','#6b2d5c'][w%4],rimEdge:'#1d2b53',floor:'#f7efdc',wall:['#1d2b53','#c0392b','#1f5f5b','#6b2d5c'][(w+(w%4===0?0:3))%4],hi:'#ffffff22',light:true})},
{id:'hamur',name:'Oyun Hamuru',style:'clay',font:'Baloo 2',fw:800,k:1.04,dy:.06,ink:'#5a3522',sub:'#5a3522cc',dim:'#5a352233',t1:'#fff1d6',t2:'#ffca28',shadow:'#d08a55',panel:'#fff1d6',pink:'#8a6048',pin:'#5a3522',row:'#fff1d6',light:true,
 r:{primary:role('#ff8a65','#e8663f','','#fff'),accent:role('#ffca28','#e5a800','','#5a3522'),pink:role('#f06292','#d23f72','','#fff'),blue:role('#4db6ac','#2f968c','','#fff'),purple:role('#9575cd','#7453b0','','#fff'),neutral:role('#fff1d6','#e3c59a','','#5a3522'),selected:role('#ffd54f','#e5a800','','#5a3522'),off:role('#d9cdb8','#bfb098','','#5a352266')},
 world:w=>({rim:['#ff8a65','#f06292','#9575cd','#ffb74d','#81c784'][w%5],rimEdge:'#0000001f',floor:'#fff1d6',wall:['#4db6ac','#7986cb','#f06292','#ff8a65','#8d6e63'][w%5],hi:'#ffffff77',light:true})},
{id:'korsan',name:'Korsan Haritası',style:'map',font:'Pirata One',fw:400,k:1.2,dy:.03,ink:'#3a2208',sub:'#3a2208cc',dim:'#3a220833',t1:'#3a2208',t2:'#8c2417',panel:'#ecd9a8',pink:'#3a2208bb',pin:'#3a2208',row:'#ecd9a8',light:true,
 r:{primary:role('#8c2417','#d9a441','','#f4e3b5'),accent:role('#a8661a','#3a2208','','#fbeec6'),pink:role('#8c2417','#d9a441','','#f4e3b5'),blue:role('#2f5d62','#d9a441','','#f4e3b5'),purple:role('#5a3717','#d9a441','','#f4e3b5'),neutral:role('#ecd9a8','#3a2208','','#3a2208'),selected:role('#d9a441','#3a2208','','#2a1804'),off:role('#cbb585','#8a7550','','#3a220866')},
 world:w=>({rim:['#6b3f1d','#4a3b22','#7a2e1c','#2f4f4a'][w%4],rimEdge:'#2e1906',floor:'#efdcab',wall:['#5a3717','#6e2a1a','#3d4a2a','#274b52'][w%4],hi:'#ffffff22',light:true})}];
/* 5. tasarım: Yüzen Şehir. Renkleri bulunduğun dünyaya göre değişir */
UI.push({id:'sehir',name:'Yüzen Şehir',style:'iso',font:'Outfit',fw:600,k:1,dy:0,light:true,
 get ink(){return isoW().ink},get sub(){return isoW().ink+'cc'},get dim(){return isoW().ink+'33'},get t1(){return isoW().ink},get t2(){return isoW().sky[1]},
 panel:'#fffaf5',row:'#fffaf5',get pin(){return DARK(isoW())},get pink(){return DARK(isoW())+'aa'},
 get r(){const W=isoW(),d=DARK(W),line=W.line==='#F2B33D'?'#c98a14':W.line;return{primary:role(d,'','','#fff'),accent:role(line,'','','#fff'),pink:role(line,'','','#fff'),blue:role(W.r,'','','#fff'),purple:role(d,'','','#fff'),neutral:role('#ffffff','','',d),selected:role('#ffe2a8','','',d),off:role('#ffffffaa','','',d+'77')}},
 world:()=>{const W=isoW();return{rim:W.l,rimEdge:W.r,floor:SEHIR.mix(W.top,'#ffffff',.35),wall:W.l,hi:'#0000',light:true}}});
const th=()=>UI[S.ui]||UI[4];
for(const f of['300 20px Outfit','500 20px Outfit','600 20px Outfit','400 20px "Lilita One"','400 20px "Dela Gothic One"','800 20px "Baloo 2"','400 20px "Pirata One"'])document.fonts?.load(f,'AZŞĞİçü').catch(()=>{});

/* yazı: büyükler temanın yazı tipi, küçükler okunaklı */
function txt(s,a,b,sz=16,f,al='center',max){const t=th(),big=sz>=13&&!(t.id==='korsan'&&/\d/.test(s));x.font=big?`${t.fw} ${sz*t.k}px "${t.font}",system-ui,sans-serif`:t.style==='iso'?`500 ${sz}px Outfit,system-ui,sans-serif`:`800 ${sz}px "Baloo 2",system-ui,sans-serif`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=f||t.ink;x.fillText(s,a,b+(big?sz*t.dy:1),max)}
function wrap(s,a,b,wmax,sz,f){x.font=th().style==='iso'?`500 ${sz}px Outfit,system-ui,sans-serif`:`800 ${sz}px "Baloo 2",system-ui,sans-serif`;let l='',y=b;for(const w of s.split(' ')){if(x.measureText(l+w).width>wmax&&l){x.textAlign='center';x.fillStyle=f;x.fillText(l.trim(),a,y);l='';y+=sz*1.4}l+=w+' '}x.textAlign='center';x.textBaseline='middle';x.fillStyle=f;x.fillText(l.trim(),a,y)}
/* kenarlı yazı: her zeminde okunur */
function outlined(s,a,b,sz,fill,line,lw){const t=th();x.font=`${t.fw} ${sz*t.k}px "${t.font}",system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=line;x.lineWidth=lw;x.strokeText(s,a,b+sz*t.dy,340);x.fillStyle=fill;x.fillText(s,a,b+sz*t.dy,340)}
function title(y1,y2,s1,s2){const t=th();for(const[s,y,sz,col]of[['YERÇEKİMİ',y1,s1,t.t1],['USTASI',y2,s2,t.t2]]){
 if(t.style==='candy'){outlined(s,180,y+4,sz,'#3d0f63','#3d0f63',10);outlined(s,180,y,sz,col,'#5a1a8a',8)}
 else if(t.style==='print'){txt(s,183,y+3,sz,col===t.t1?'#e23d2855':'#1d2b53');txt(s,180,y,sz,col)}
 else if(t.style==='clay'){txt(s,180,y+5,sz,'#00000022');txt(s,180,y+3,sz,t.shadow);txt(s,180,y,sz,col)}
 else outlined(s,180,y,sz,col,'#efdcab',5)}}

/* dokulu zeminler bir kez çizilip saklanır */
const BG={};
function paper(t){if(BG[t.id])return BG[t.id];const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d'),R=rng(31);g.scale(2,2);
 g.fillStyle=t.id==='baski'?'#f3e9d2':t.id==='korsan'?'#dcc083':'#8ed1c6';g.fillRect(0,0,W,H);
 const blob=(a,b,r,col)=>{const q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,col);q.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=q;g.fillRect(a-r,b-r,r*2,r*2)};
 if(t.id==='korsan'){for(let i=0;i<46;i++)blob(R()*W,R()*H,20+R()*90,R()<.5?'#8a5a1c30':'#fff0c040');const v=g.createRadialGradient(180,320,150,180,320,400);v.addColorStop(0,'#5a330900');v.addColorStop(1,'#4a2805d0');g.fillStyle=v;g.fillRect(0,0,W,H);
  g.strokeStyle='#3a220822';g.lineWidth=1.5;for(const r of[120,150]){g.beginPath();g.arc(180,240,r,0,7);g.stroke()}for(let k=0;k<16;k++){const a=k*Math.PI/8;g.beginPath();g.moveTo(180,240);g.lineTo(180+Math.cos(a)*260,240+Math.sin(a)*260);g.stroke()}
  g.setLineDash([6,8]);g.strokeStyle='#8c241755';g.lineWidth=2.5;g.beginPath();g.moveTo(-10,600);g.bezierCurveTo(100,520,200,660,380,540);g.stroke()}
 if(t.id==='hamur')for(let i=0;i<14;i++)blob(R()*W,R()*H,40+R()*80,'#ffffff30');
 if(t.id!=='hamur')for(let i=0;i<14000;i++){g.fillStyle=R()<.5?'#3a220816':'#ffffff30';g.fillRect(R()*W,R()*H,1,1)}
 return BG[t.id]=c}
/* hero: ana ekranda çarkın arkasındaki süs */
function background(hero){const t=th();
 if(t.style==='iso'){const W=isoW();isoSky(W);if(screen!=='play'){puff(232,120,100,W.ink==='#FFF1DE'?.1:.45);puff(-26,560,130,W.ink==='#FFF1DE'?.1:.45)}return}
 if(t.style==='candy'){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4cc4f5');g.addColorStop(.55,'#9a5cf0');g.addColorStop(1,'#f0559f');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.translate(180,260);x.rotate(time*.0025);for(let k=0;k<18;k++){x.rotate(Math.PI/9);poly([[0,0],[600,-42],[600,42]],'#ffffff1f')}x.restore();return}
 x.drawImage(paper(t),0,0,W,H);
 if(hero&&t.style==='print')circ(180,hero,128,'#e23d28')}
function panel(a,b,w,h,r=20,fill){const t=th(),f=fill||t.panel;
 if(t.style==='iso'){rr(a,b+4,w,h,r,'#3a15351f');rr(a,b,w,h,r,f)}
 else if(t.style==='candy'){rr(a,b+6,w,h,r,'#00000040');rr(a,b,w,h,r,f);x.strokeStyle='#ffffffaa';x.lineWidth=3;x.beginPath();x.roundRect(a,b,w,h,r);x.stroke()}
 else if(t.style==='print'){rr(a+6,b+6,w,h,6,'#1d2b5333');rr(a,b,w,h,6,f);x.strokeStyle='#1d2b53';x.lineWidth=3;x.beginPath();x.roundRect(a,b,w,h,6);x.stroke()}
 else if(t.style==='clay'){x.save();x.shadowColor='#1c5f5566';x.shadowBlur=14;x.shadowOffsetY=8;rr(a,b,w,h,r+6,f);x.restore();rr(a+8,b+4,w-16,Math.min(10,h*.14),6,'#ffffff99')}
 else{rr(a,b+5,w,h,6,'#3a220855');rr(a,b,w,h,6,f);x.strokeStyle='#3a2208';x.lineWidth=2;x.beginPath();x.roundRect(a,b,w,h,6);x.stroke();x.lineWidth=1;x.beginPath();x.roundRect(a+4,b+4,w-8,h-8,3);x.stroke()}}
/* düğme çizer, üstündeki yazının rengini döndürür */
function skin(a,b,w,h,kind,round){const t=th(),c=t.r[kind]||t.r.neutral,path=(dx,dy,ww,hh,r)=>{x.beginPath();x.roundRect(a+dx,b+dy,ww,hh,r)};
 if(t.style==='iso'){const r=round?99:Math.min(18,h/2);if(kind!=='off')rr(a,b+4,w,h,r,'#3a153526');rr(a,b,w,h,r,c.a);return c.ink}
 const grad=()=>{const g=x.createLinearGradient(0,b,0,b+h);g.addColorStop(0,c.a);g.addColorStop(1,c.b);return g};
 if(t.style==='candy'){const r=round?99:Math.min(22,h/2);rr(a,b+6,w,h,r,c.c);rr(a,b,w,h,r,grad());rr(a+w*.1,b+4,w*.8,h*.28,h*.14,'#ffffff55');x.strokeStyle='#fff';x.lineWidth=h>40?3:2;path(0,0,w,h,r);x.stroke()}
 else if(t.style==='print'){const r=round?99:3;if(kind==='primary')rr(a+7,b+7,w,h,r,c.b);rr(a,b,w,h,r,c.a);x.strokeStyle='#1d2b53';x.lineWidth=h>36?3:2;path(0,0,w,h,r);x.stroke()}
 else if(t.style==='clay'){const r=round?99:Math.min(24,h/2);x.save();x.shadowColor='#1c5f5560';x.shadowBlur=10;x.shadowOffsetY=7;rr(a,b,w,h,r,c.b);x.restore();rr(a,b,w,h-Math.min(6,h*.12),r,c.a);rr(a+w*.14,b+3,w*.72,Math.max(3,h*.14),h*.08,'#ffffff77')}
 else{const r=round?99:5;rr(a,b+5,w,h,r,'#3a220866');rr(a,b,w,h,r,c.a);x.strokeStyle=kind==='neutral'||kind==='selected'||kind==='off'?'#3a2208':'#3a1208';x.lineWidth=2.5;path(0,0,w,h,r);x.stroke();x.strokeStyle=c.b;x.lineWidth=1.2;path(4,4,w-8,h-8,round?99:3);x.stroke()}
 return c.ink}
function icon(n,a,b,s,col,lw=2.4){x.save();x.translate(a-s/2,b-s/2);x.scale(s/24,s/24);x.strokeStyle=col;x.lineWidth=lw;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(ICONS[n]));x.restore()}
/* dekor çark */
function heroWheel(cx,cy,R,w){const t=th(),c=t.world(w),a=Math.sin(time*.018)*.5;
 if(t.style==='clay'){x.save();x.shadowColor='#1c5f5566';x.shadowBlur=18;x.shadowOffsetY=10;circ(cx,cy,R,c.rim);x.restore()}else{circ(cx,cy+6,R,'#00000030');circ(cx,cy,R,c.rim)}
 ring(cx,cy,R-2,c.rimEdge,4);circ(cx,cy,R*.83,c.floor);
 if(t.style==='map')for(let k=0;k<8;k++){const q=k*Math.PI/4+a;seg(cx+Math.cos(q)*R*.9,cy+Math.sin(q)*R*.9,cx+Math.cos(q)*R*1.07,cy+Math.sin(q)*R*1.07,'#d9a441',8)}
 else for(let k=0;k<20;k++){const q=k*Math.PI/10+a;circ(cx+Math.cos(q)*R*.915,cy+Math.sin(q)*R*.915,2.4,'#ffffffaa')}
 x.save();x.translate(cx,cy);x.rotate(a-.25);for(const[u,v,l]of[[-.62,-.44,.78],[-.1,-.1,.68],[-.66,.28,.6],[.16,.48,.36]]){rr(u*R,v*R,l*R,R*.12,R*.06,c.wall);rr(u*R+4,v*R+2,l*R-8,R*.035,2,c.hi)}x.restore();
 circ(cx+R*.12,cy+R*.14+4,R*.2,'#0002');drawBall(S.ball,cx+R*.12,cy+R*.1+Math.sin(time*.05)*2,R*.2,Math.sin(time*.03)*.3)}
