/* Yeni toplar: Çini, Mochi, Cam Misket, Cam Küre. Her biri bir kez resme çizilip saklanır.
   Kayıtlı top numaraları kaymasın diye listenin sonuna eklenir. */
(()=>{
const KURE=['tilki','panda','kurbaga','kedi','kaplan','koala','cilek','karpuz'].map(n=>{const i=new Image();i.src='kure/'+n+'.png';return i});
function paint(x){
const C=(a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill()};
const rad=(a,b,r,stops,fx=-.35,fy=-.4,r1=1.25)=>{const g=x.createRadialGradient(a+fx*r,b+fy*r,0,a+fx*r*.4,b+fy*r*.4,r*r1);stops.forEach(s=>g.addColorStop(...s));return g};
const clip=(r,fn)=>{x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();fn();x.restore()};
const gloss=(r,a=.75)=>{x.save();x.translate(-r*.32,-r*.5);x.rotate(-.6);x.beginPath();x.ellipse(0,0,r*.34,r*.17,0,0,7);x.fillStyle=`rgba(255,255,255,${a})`;x.fill();x.restore();C(-r*.56,-r*.2,r*.06,`rgba(255,255,255,${a})`)};
const shade=r=>C(0,0,r,rad(0,0,r,[[0,'#ffffff00'],[.6,'#00000000'],[1,'#2a103055']]));
const petal=(r,len,w,col)=>{x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(w*r,-len*r*.5,0,-len*r);x.quadraticCurveTo(-w*r,-len*r*.5,0,0);x.fillStyle=col;x.fill()};
const ring=(r,n,fn)=>{for(let i=0;i<n;i++){x.save();x.rotate(i*2*Math.PI/n);fn(i);x.restore()}};
/* çini */
const COB='#1f4fa3',TUR='#1aa6a0',RED='#d2432f',CRM='#fbf3e4';
const cini=[
 ['Lale',r=>{C(0,0,r,CRM);ring(r,6,()=>{x.save();x.translate(0,-r*.22);petal(r,.62,.34,RED);x.restore();x.rotate(Math.PI/6);x.save();x.translate(0,-r*.5);petal(r,.34,.14,TUR);x.restore()});C(0,0,r*.2,COB);C(0,0,r*.08,CRM)}],
 ['Yıldız',r=>{C(0,0,r,COB);for(const k of[0,Math.PI/4]){x.save();x.rotate(k);x.fillStyle=CRM;x.fillRect(-r*.5,-r*.5,r,r);x.restore()}C(0,0,r*.42,TUR);ring(r,8,()=>C(0,-r*.27,r*.08,CRM));C(0,0,r*.13,RED);ring(r,16,()=>C(0,-r*.86,r*.05,CRM))}],
 ['Karanfil',r=>{C(0,0,r,TUR);ring(r,8,()=>petal(r,.85,.36,CRM));ring(r,8,()=>{x.rotate(Math.PI/8);petal(r,.58,.24,COB)});C(0,0,r*.2,RED)}],
 ['Nazar',r=>{C(0,0,r,'#163a8c');C(0,0,r*.62,CRM);C(0,0,r*.44,'#4db7e8');C(0,0,r*.21,'#101830')}],
 ['Nar',r=>{C(0,0,r,RED);C(0,0,r*.74,CRM);ring(r,7,()=>{C(0,-r*.42,r*.14,RED);C(0,-r*.18,r*.07,RED)});C(0,0,r*.08,RED);ring(r,14,()=>C(0,-r*.87,r*.055,CRM))}],
 ['Dalga',r=>{C(0,0,r,CRM);x.lineWidth=r*.15;x.lineCap='round';[-.55,-.18,.19,.56].forEach((k,i)=>{x.beginPath();for(let a=-1;a<=1.01;a+=.1)x.lineTo(a*r,k*r+Math.sin(a*6)*r*.11);x.strokeStyle=[COB,TUR,COB,TUR][i];x.stroke()})}],
 ['Rumi',r=>{C(0,0,r,CRM);ring(r,4,()=>{x.save();x.translate(0,-r*.1);petal(r,.86,.52,COB);x.translate(0,-r*.2);petal(r,.46,.2,TUR);x.restore()});ring(r,4,()=>{x.rotate(Math.PI/4);C(0,-r*.66,r*.12,RED)});C(0,0,r*.17,RED)}],
 ['Altın Çini',r=>{C(0,0,r,'#123a5c');ring(r,10,()=>petal(r,.8,.22,'#f2c14e'));C(0,0,r*.34,'#123a5c');ring(r,10,()=>C(0,-r*.22,r*.06,'#f2c14e'));C(0,0,r*.09,'#f2c14e')}]
].map(([n,f])=>[n,r=>{clip(r,()=>{f(r);shade(r)});gloss(r,.6)}]);
/* cam misket */
const marble=(n,base,s1,s2,k)=>[n,r=>{C(0,0,r,rad(0,0,r,[[0,'#ffffff'],[.35,base],[1,s2]]));clip(r,()=>{x.rotate(k);x.lineCap='round';[[s1,.3,-.1],['#ffffffcc',.1,.18],[s2,.18,.38]].forEach(([c,w,o])=>{x.beginPath();x.moveTo(-r,o*r+r*.35);x.bezierCurveTo(-r*.3,o*r-r*.75,r*.3,o*r+r*.75,r,o*r-r*.35);x.strokeStyle=c;x.lineWidth=w*r;x.stroke()});shade(r)});x.beginPath();x.arc(0,0,r*.84,.35,1.9);x.strokeStyle='#ffffff99';x.lineWidth=r*.09;x.stroke();gloss(r,.9)}];
const cam=[marble('Okyanus','#6fd3f2','#0b62b8','#063a73',.3),marble('Mercan','#ffb199','#e63a5f','#8c1238',-.5),marble('Zümrüt','#9ff0c4','#0a9a64','#06503a',1),marble('Ametist','#d3bcff','#6a3fd0','#33176e',-1.1),marble('Kehribar','#ffe08a','#ef7d12','#8a3d04',.6),marble('Gece','#6d6fae','#f2c14e','#171640',-.2),marble('Buz','#eafcff','#63c7dd','#2b7b9c',1.4),marble('Lav','#ffb13d','#2a0d12','#b3200f',-.8)];
/* gezegen */
const planet=(n,a,b,fn,rg)=>[n,r=>{if(rg){x.save();x.rotate(-.35);x.beginPath();x.ellipse(0,0,r*1.5,r*.42,0,Math.PI,2*Math.PI);x.strokeStyle=rg;x.lineWidth=r*.17;x.stroke();x.restore()}C(0,0,r,a);clip(r,()=>{fn(r,b);C(0,0,r,rad(0,0,r,[[0,'#ffffff33'],[.5,'#00000000'],[1,'#0a0625aa']],-.5,-.5,1.7))});if(rg){x.save();x.rotate(-.35);x.beginPath();x.ellipse(0,0,r*1.5,r*.42,0,0,Math.PI);x.strokeStyle=rg;x.lineWidth=r*.17;x.stroke();x.restore()}}];
const bands=(r,cs)=>cs.forEach(([c,y,h])=>{x.fillStyle=c;x.beginPath();x.ellipse(0,y*r,r*1.3,h*r,.08,0,7);x.fill()});
const spots=(r,c,l)=>l.forEach(([a,b,s])=>C(a*r,b*r,s*r,c));
const geze=[planet('Dünya','#2f8fe0','#55c36a',(r,c)=>{spots(r,c,[[-.45,-.3,.42],[-.2,-.1,.3],[.5,.35,.38],[.25,.6,.25],[.55,-.55,.2]]);spots(r,'#ffffffcc',[[0,-.95,.35],[.1,.98,.28]])}),
 planet('Mars','#e06a3f','#a8432c',(r,c)=>spots(r,c,[[-.4,.25,.24],[.35,-.35,.18],[.4,.4,.12],[-.15,-.55,.1]])),
 planet('Jüpiter','#e9c9a0','',r=>{bands(r,[['#b9805a',-.5,.14],['#f6e6cc',-.18,.1],['#c98d62',.14,.17],['#a96f4d',.6,.12]]);spots(r,'#c4563a',[[.38,.34,.17]])}),
 planet('Satürn','#f0d394','',r=>bands(r,[['#d9ab66',-.35,.13],['#fae6b8',.05,.12],['#c99a58',.45,.14]]),'#e8b96b'),
 planet('Neptün','#3d63d8','',r=>{bands(r,[['#5f8bf0',-.3,.12],['#2b47ad',.4,.16]]);spots(r,'#ffffff77',[[.3,-.05,.12]])}),
 planet('Ay','#cfd0da','#a6a8b8',(r,c)=>spots(r,c,[[-.42,-.2,.27],[.38,.35,.2],[.25,-.5,.14],[-.2,.55,.15],[.6,-.05,.08]])),
 planet('Güneşçik','#ffb52e','#ff7a1a',(r,c)=>{spots(r,c,[[.4,.4,.35],[-.5,.35,.2],[.3,-.5,.18]]);spots(r,'#ffe27a',[[-.3,-.35,.4]])}),
 planet('Mor Halka','#9a6fe0','',r=>bands(r,[['#c3a2f5',-.25,.13],['#6f45b8',.35,.18]]),'#f29bc1')];
/* mochi */
const mochi=(n,c,d,eye,mouth,extra)=>[n,r=>{if(extra==='leaf'){x.save();x.translate(0,-r*.85);x.rotate(.7);petal(r,.55,.3,'#5bb450');x.restore()}if(extra==='horn')for(const s of[-1,1]){x.beginPath();x.moveTo(s*r*.75,-r*.6);x.lineTo(s*r*.72,-r*1.18);x.lineTo(s*r*.3,-r*.9);x.fillStyle=d;x.fill()}
 C(0,0,r,rad(0,0,r,[[0,c],[.65,c],[1,d]],-.3,-.35));const ink='#3a1d33';x.strokeStyle=x.fillStyle=ink;x.lineWidth=r*.1;x.lineCap='round';
 for(const s of[-1,1]){const a=s*r*.34,b=-r*.04;if(eye==='dot'){C(a,b,r*.14,ink);C(a+r*.045,b-r*.05,r*.05,'#fff')}else if(eye==='happy'){x.beginPath();x.arc(a,b+r*.05,r*.15,Math.PI*1.1,Math.PI*1.9);x.stroke()}else if(eye==='sleep'){x.beginPath();x.arc(a,b-r*.04,r*.14,.15,Math.PI-.15);x.stroke()}else if(eye==='wink'){if(s<0)C(a,b,r*.14,ink);else{x.beginPath();x.arc(a,b+r*.05,r*.15,Math.PI*1.1,Math.PI*1.9);x.stroke()}}else if(eye==='cool'){x.fillStyle=ink;x.beginPath();x.roundRect(a-r*.27,b-r*.15,r*.54,r*.3,r*.12);x.fill()}}
 if(eye==='cool'){x.beginPath();x.moveTo(-r*.1,-r*.1);x.lineTo(r*.1,-r*.1);x.stroke()}
 x.fillStyle=x.strokeStyle=ink;if(mouth==='u'){x.beginPath();x.arc(0,r*.17,r*.16,.25,Math.PI-.25);x.stroke()}else if(mouth==='o')C(0,r*.28,r*.1,ink);else if(mouth==='D'){x.beginPath();x.arc(0,r*.2,r*.2,0,Math.PI);x.fill();C(0,r*.33,r*.08,'#ff8a8a')}else if(mouth==='w'){x.beginPath();x.arc(-r*.1,r*.2,r*.1,0,Math.PI);x.stroke();x.beginPath();x.arc(r*.1,r*.2,r*.1,0,Math.PI);x.stroke()}
 for(const s of[-1,1]){x.beginPath();x.ellipse(s*r*.6,r*.24,r*.15,r*.09,0,0,7);x.fillStyle='#ff5d7a55';x.fill()}gloss(r,.65)}];
const moc=[mochi('Pamuk','#fff4ec','#e9c9bd','dot','u'),mochi('Şeftali','#ffc29a','#f08763','happy','D','leaf'),mochi('Fıstık','#cdeb9a','#8fbf55','wink','u','leaf'),mochi('Lokum','#ffb4c8','#e8708f','sleep','w'),mochi('Gökçe','#b5e0ff','#6aaee0','dot','o'),mochi('Limon','#ffe873','#f0b72a','cool','u'),mochi('Yaramaz','#c9a8f5','#8a5fc9','wink','D','horn'),mochi('Kömür','#8d8499','#514a60','happy','w')];
const FACE=['#ffe3c4','#dbeafe','#dcf5d0','#ffe0ea','#ffeab8','#e5e1f5','#ffd9d9','#d8f3e4'],EDGE=['#e8a05a','#7ea3d8','#7cbf66','#e886a8','#e6ac3a','#9a8fc4','#e06a6a','#55ad86'];
const flu=KURE.map((im,i)=>['',r=>{C(0,0,r,rad(0,0,r,[[0,'#ffffff'],[.7,FACE[i]],[1,EDGE[i]]]));if(im.naturalWidth)x.drawImage(im,-r*.8,-r*.78,r*1.6,r*1.6);x.beginPath();x.arc(0,0,r-1.5,0,7);x.strokeStyle='#ffffffaa';x.lineWidth=r*.06;x.stroke();gloss(r,.6)}]);
return[...cini,...moc,...cam,...flu].map(q=>q[1])}
const R=64,SIZE=208,cache=[];let draws=null,pc=null;
function sprite(k){if(cache[k])return cache[k];const c=document.createElement('canvas');c.width=c.height=SIZE;const g=c.getContext('2d');g.translate(SIZE/2,SIZE/2);paint(g)[k](R);
 if(k<24||KURE[k-24].naturalWidth)cache[k]=c;return c}
/* [ad, fiyat, yetenek, ışıltı rengi] */
const LIST=[
['Lale',800,'heart','#d2432f'],['Yıldız',900,'magnet','#1f4fa3'],['Karanfil',900,'time','#1aa6a0'],['Nazar',1200,'shield','#4db7e8'],['Nar',1000,'coin','#d2432f'],['Dalga',1000,'swim','#1aa6a0'],['Rumi',1400,'calm','#1f4fa3'],['Altın Çini',2500,'coin','#f2c14e'],
['Pamuk',500,'heart','#fff4ec'],['Şeftali',600,'coin','#ffc29a'],['Fıstık',600,'magnet','#cdeb9a'],['Lokum',700,'calm','#ffb4c8'],['Gökçe',700,'swim','#b5e0ff'],['Limon',900,'time','#ffe873'],['Yaramaz',1100,'heavy','#c9a8f5'],['Kömür',1200,'shield','#8d8499'],
['Okyanus',600,'swim','#6fd3f2'],['Mercan',700,'heart','#ffb199'],['Zümrüt',800,'magnet','#9ff0c4'],['Ametist',900,'calm','#d3bcff'],['Kehribar',900,'coin','#ffe08a'],['Gece',1100,'time','#f2c14e'],['Buzul',1300,'skate','#63c7dd'],['Lav',1500,'heavy','#ffb13d'],
['Küre Tilki',1200,'time','#f5a25a'],['Küre Panda',1300,'heart','#9db8e8'],['Küre Kurbağa',1200,'swim','#8fd67a'],['Küre Kedi',1400,'magnet','#f29bc1'],['Küre Kaplan',1600,'calm','#f2c14e'],['Küre Koala',1500,'shield','#b3a8dc'],['Küre Çilek',1200,'heart','#f08080'],['Küre Karpuz',1300,'swim','#6fc69c']];
const NEW0=BALLS.length;
LIST.forEach(([name,price,perk,col],k)=>{PERK_OF[name]=perk;BALLS.push([name,price,r=>{const s=r/R*SIZE;x.drawImage(sprite(k),-s/2,-s/2,s,s)},col])});
/* mağazada yeniler önde görünür */
window.SHOP_ORDER=[...LIST.map((_,k)=>NEW0+k),...Array.from({length:NEW0},(_,i)=>i)];
[['Çini Bilyeler',1500,0],['Mochi Yüzler',1200,8],['Cam Misketler',1200,16],['Cam Küre',1500,24]].forEach(([name,prize,a])=>ALBUMS.push({name,prize,ids:Array.from({length:8},(_,i)=>NEW0+a+i)}));
})();
