/* Toplar ve izler: hepsi kodla çizilir */
function face(r,kind){const blink=(time|0)%200<7;const e=(dx,dy,s)=>{if(blink)seg(dx-s,dy,dx+s,dy,'#222',r*.08);else{circ(dx,dy,s,'#fff');circ(dx+s*.2,dy+s*.15,s*.55,'#222')}};
 if(kind==='one')e(0,-r*.1,r*.42);else if(kind!=='none'){e(-r*.36,-r*.15,r*.26);e(r*.36,-r*.15,r*.26)}}
const smile=r=>ring(0,r*.15,r*.35,'#222',r*.11,.4,2.74);
const base=(r,f)=>circ(0,0,r,f);
const clip=(r,fn)=>{x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();fn();x.restore()};
const ears=(r,f,inner)=>{for(const s of[-1,1]){poly([[s*r*.95,-r*.2],[s*r*.85,-r*1.25],[s*r*.2,-r*.9]],f);if(inner)poly([[s*r*.78,-r*.5],[s*r*.73,-r*.98],[s*r*.42,-r*.8]],inner)}};
const round=(r,f)=>{for(const s of[-1,1])circ(s*r*.7,-r*.72,r*.38,f)};
const solid=(c,d)=>r=>{base(r,d);circ(-r*.1,-r*.1,r*.86,c);face(r);smile(r)};
const stripes=(c,d)=>r=>{base(r,c);clip(r,()=>{for(let k=-2;k<3;k++)rr(k*r*.7-r*.17,-r,r*.34,r*2,0,d)});face(r)};
const dots=(c,d)=>r=>{base(r,c);for(const[a,b]of[[-.5,.45],[.45,.5],[0,.7],[0,-.7],[.65,-.1],[-.65,-.05]])circ(a*r,b*r,r*.17,d);face(r);smile(r)};
/* [ad, fiyat, çizim, ışıltı rengi] */
const BALLS=[
['Güneş',0,solid('#ffd93b','#ff9f1c'),'#ffd93b'],['Çilek',100,solid('#ff5d73','#c2255c'),'#ff5d73'],['Deniz',100,solid('#4dabf7','#1864ab'),'#4dabf7'],['Nane',100,solid('#63e6be','#099268'),'#63e6be'],['Üzüm',150,solid('#b197fc','#6741d9'),'#b197fc'],
['Şeker',200,stripes('#fff','#ff4d6d'),'#ff4d6d'],['Arı',300,r=>{stripes('#ffd43b','#222')(r);for(const s of[-1,1])circ(s*r*.6,-r*.95,r*.3,'#ffffffcc')},'#ffd43b'],['Benekli',250,dots('#ff922b','#fff'),'#ff922b'],
['Uğur Böceği',350,r=>{dots('#f03e3e','#222')(r);circ(0,-r*1.0,r*.25,'#222')},'#f03e3e'],
['Kedi',400,r=>{ears(r,'#f4a261','#ffc9c9');solid('#f4a261','#c96f2e')(r);for(const s of[-1,1])for(const k of[0,.22])seg(s*r*.4,r*(.2+k),s*r*1.15,r*(.1+k*1.6),'#5c3a1e',r*.06)},'#f4a261'],
['Panda',500,r=>{round(r,'#222');base(r,'#f8f9fa');for(const s of[-1,1])circ(s*r*.36,-r*.13,r*.36,'#222');face(r);smile(r)},'#fff'],
['Kurbağa',400,r=>{for(const s of[-1,1])circ(s*r*.5,-r*.75,r*.36,'#51cf66');base(r,'#51cf66');face(r);ring(0,0,r*.6,'#14532d',r*.1,.5,2.64)},'#51cf66'],
['Domuz',400,r=>{ears(r,'#f783ac','#c2255c');base(r,'#faa2c1');face(r);rr(-r*.35,r*.15,r*.7,r*.45,r*.22,'#e64980');for(const s of[-1,1])circ(s*r*.14,r*.37,r*.07,'#5c0f2d')},'#faa2c1'],
['Penguen',450,r=>{base(r,'#212529');circ(0,r*.22,r*.72,'#fff');face(r);poly([[-r*.18,r*.15],[r*.18,r*.15],[0,r*.45]],'#ff922b')},'#74c0fc'],
['Tilki',600,r=>{ears(r,'#e8590c','#222');base(r,'#f76707');poly([[-r*.9,r*.1],[0,r*.95],[r*.9,r*.1],[0,r*.3]],'#fff');face(r);circ(0,r*.35,r*.13,'#222')},'#f76707'],
['Kaplan',700,r=>{ears(r,'#ff922b','#fff');base(r,'#ffa94d');for(const a of[-2.3,-1.57,-.84,.2,2.94])seg(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a)*r*.55,Math.sin(a)*r*.55,'#3b1f0a',r*.18);face(r);smile(r)},'#ffa94d'],
['Sekiz Topu',500,r=>{base(r,'#111');circ(0,r*.3,r*.45,'#fff');txt('8',0,r*.33,r*.6,'#111');face(r)},'#adb5bd'],
['Futbol',600,r=>{base(r,'#fff');starShape(0,r*.35,r*.4,'#222');for(const a of[-2.7,-.45,1.57])circ(Math.cos(a)*r*.93,Math.sin(a)*r*.93,r*.22,'#222');face(r)},'#fff'],
['Basketbol',600,r=>{base(r,'#e8590c');seg(-r,0,r,0,'#3b1500',r*.08);seg(0,-r,0,r,'#3b1500',r*.08);ring(-r*1.15,0,r*.9,'#3b1500',r*.08,-.8,.8);ring(r*1.15,0,r*.9,'#3b1500',r*.08,2.34,3.94);face(r)},'#e8590c'],
['Karpuz',700,r=>{base(r,'#2b8a3e');circ(0,0,r*.82,'#d8f5a2');circ(0,0,r*.72,'#ff4d6d');for(const[a,b]of[[-.3,.35],[.3,.4],[0,.55]])circ(a*r,b*r,r*.08,'#222');face(r)},'#ff4d6d'],
['Donut',800,r=>{base(r,'#e8a15a');circ(0,0,r*.85,'#f06595');for(let k=0;k<10;k++){const a=k*.63;seg(Math.cos(a)*r*.55,Math.sin(a)*r*.55,Math.cos(a)*r*.7,Math.sin(a+.15)*r*.7,['#fff','#ffd43b','#4dabf7'][k%3],r*.1)}face(r);circ(0,r*.3,r*.2,'#7a4a1f')},'#f06595'],
['Dünya',900,r=>{base(r,'#339af0');clip(r,()=>{const o=(time*.3)%(r*4);for(const k of[0,r*4]){circ(-r*2+o+k-r*.6,-r*.3,r*.45,'#51cf66');circ(-r*2+o+k,r*.4,r*.55,'#51cf66');circ(-r*2+o+k+r*1.2,-r*.1,r*.4,'#51cf66')}});face(r);smile(r)},'#339af0'],
['Ay',900,r=>{base(r,'#ced4da');for(const[a,b,s]of[[-.45,.35,.25],[.4,.45,.18],[.55,-.45,.2],[-.2,-.65,.14]])circ(a*r,b*r,s*r,'#adb5bd');face(r)},'#dee2e6'],
['Balkabağı',800,r=>{base(r,'#f76707');ring(-r*.4,0,r*.75,'#d9480f',r*.1,-1,1);ring(r*.4,0,r*.75,'#d9480f',r*.1,2.14,4.14);rr(-r*.12,-r*1.3,r*.24,r*.4,r*.1,'#2b8a3e');face(r);poly([[-r*.5,r*.3],[-r*.2,r*.55],[0,r*.3],[r*.2,r*.55],[r*.5,r*.3],[0,r*.75]],'#3b1500')},'#f76707'],
['Kardan Adam',800,r=>{base(r,'#f1f3f5');rr(-r*.8,-r*1.05,r*1.6,r*.22,r*.1,'#222');rr(-r*.45,-r*1.65,r*.9,r*.7,r*.08,'#222');face(r);poly([[0,r*.05],[r*.75,r*.28],[0,r*.32]],'#ff922b')},'#a5d8ff'],
['Uzaylı',1000,r=>{for(const s of[-1,1]){seg(s*r*.3,-r*.8,s*r*.65,-r*1.35,'#69db7c',r*.12);circ(s*r*.65,-r*1.35,r*.18,'#d8f5a2')}base(r,'#69db7c');face(r,'one');smile(r)},'#69db7c'],
['Robot',1000,r=>{seg(0,-r,0,-r*1.35,'#adb5bd',r*.14);circ(0,-r*1.4,r*.18,time%40<20?'#ff4d6d':'#5c0f1d');rr(-r,-r,r*2,r*2,r*.45,'#adb5bd');rr(-r*.75,-r*.55,r*1.5,r*.65,r*.2,'#212529');for(const s of[-1,1])circ(s*r*.35,-r*.22,r*.18,'#22d3ee');for(let k=-2;k<3;k++)rr(k*r*.22-r*.06,r*.35,r*.12,r*.3,1,'#495057')},'#22d3ee'],
['Hayalet',900,r=>{circ(0,-r*.1,r,'#e7f5ff');poly([[-r,-r*.1],[-r,r*1.05],[-r*.5,r*.7],[0,r*1.05],[r*.5,r*.7],[r,r*1.05],[r,-r*.1]],'#e7f5ff');face(r);circ(0,r*.3,r*.17,'#222')},'#e7f5ff'],
['Ninja',1200,r=>{base(r,'#212529');rr(-r*.85,-r*.48,r*1.7,r*.6,r*.25,'#ffd8a8');face(r);seg(r*.85,-r*.55,r*1.45,-r*.85,'#f03e3e',r*.18)},'#f03e3e'],
['Canavar',1100,r=>{ears(r,'#845ef7');base(r,'#845ef7');face(r);rr(-r*.5,r*.25,r,r*.35,r*.15,'#2b0a4d');for(const s of[-1,0,1])poly([[s*r*.3-r*.12,r*.25],[s*r*.3+r*.12,r*.25],[s*r*.3,r*.48]],'#fff')},'#845ef7'],
['Bomba',1000,r=>{seg(0,-r,r*.4,-r*1.4,'#c99b5f',r*.15);circ(r*.45,-r*1.45,r*(.2+.07*Math.sin(time*.4)),'#ff922b');base(r,'#343a40');circ(-r*.4,-r*.5,r*.18,'#ffffff55');face(r)},'#ff922b'],
['Kral',1500,r=>{solid('#ffc9c9','#e8590c')(r);poly([[-r*.75,-r*.65],[-r*.8,-r*1.45],[-r*.35,-r*1.05],[0,-r*1.6],[r*.35,-r*1.05],[r*.8,-r*1.45],[r*.75,-r*.65]],'#ffd43b');circ(0,-r*1.0,r*.13,'#f03e3e')},'#ffd43b'],
['Ateş',1500,r=>{for(let k=-1;k<2;k++)poly([[k*r*.55-r*.4,-r*.4],[k*r*.5+Math.sin(time*.2+k)*r*.25,-r*(1.7-Math.abs(k)*.4)],[k*r*.55+r*.4,-r*.4]],'#ff6b00');base(r,'#ff922b');circ(0,r*.2,r*.65,'#ffd43b');face(r);smile(r)},'#ff6b00'],
['Buz',1500,r=>{base(r,'#99e9f2');for(let k=0;k<3;k++){const a=k*1.05+time*.01;seg(-Math.cos(a)*r*.85,-Math.sin(a)*r*.85,Math.cos(a)*r*.85,Math.sin(a)*r*.85,'#ffffffaa',r*.1)}face(r)},'#99e9f2'],
['Gökkuşağı',2000,r=>{for(let k=0;k<6;k++)circ(0,0,r*(1-k*.15),`hsl(${(k*55+time*3)%360} 90% 60%)`);face(r);smile(r)},'#ff6bd6'],
['Galaksi',2500,r=>{base(r,'#1c1045');for(let k=0;k<14;k++){const a=k*.9+time*.03,m=r*(.15+k*.055);circ(Math.cos(a)*m,Math.sin(a)*m,r*.09,`hsl(${250+k*9} 90% 75%)`)}face(r)},'#9775fa'],
['Disko',2500,r=>{base(r,'#adb5bd');clip(r,()=>{for(let i=-3;i<3;i++)for(let j=-3;j<3;j++)rr(i*r*.36,j*r*.36,r*.3,r*.3,1,`hsl(${(i*47+j*83+time*4)%360} 70% ${60+20*Math.sin(time*.1+i+j)}%)`)});face(r)},'#f783ac'],
['Altın',4000,r=>{base(r,'#e67700');circ(0,0,r*.85,'#ffd43b');clip(r,()=>{const o=(time*1.5)%(r*6)-r*3;seg(o-r,r,o+r,-r,'#ffffffaa',r*.3)});face(r);smile(r)},'#ffd43b'],
['Elmas',6000,r=>{poly([[0,-r*1.15],[r*1.1,-r*.25],[0,r*1.15],[-r*1.1,-r*.25]],'#66d9e8');poly([[-r*.55,-r*.25],[0,-r*1.15],[r*.55,-r*.25],[0,r*1.15]],'#c5f6fa');face(r);if(time%50<12)starShape(r*.7,-r*.75,r*.35,'#fff')},'#66d9e8']];
function drawBall(i,a,b,r,rot=0){x.save();x.translate(a,b);x.rotate(rot);(BALLS[i]||BALLS[0])[2](r);x.restore()}
/* [ad, fiyat, parça çizimi(x,y,r,oran 0..1,sıra)] */
const TRAILS=[
['Sade',0,(a,b,r,k,i,c)=>circ(a,b,r*k*.8,c)],['Baloncuk',300,(a,b,r,k)=>ring(a,b,r*k*.8,'#a5d8ff',1.5)],
['Yıldız tozu',500,(a,b,r,k,i)=>{if(i%2===0)starShape(a,b,r*k,'#ffd43b')}],['Kalpler',700,(a,b,r,k,i)=>{if(i%3===0)heart(a,b,r*k*.8,'#ff6b9d')}],
['Ateş izi',900,(a,b,r,k,i)=>circ(a+Math.sin(time*.5+i)*2,b,r*k,`hsl(${10+k*40} 100% 55%)`)],['Gökkuşağı',1500,(a,b,r,k,i)=>circ(a,b,r*k*.9,`hsl(${(i*30+time*4)%360} 95% 60%)`)],
['Konfeti',1200,(a,b,r,k,i)=>{x.save();x.translate(a,b);x.rotate(i+time*.1);rr(-r*k*.7,-r*k*.3,r*k*1.4,r*k*.6,1,`hsl(${i*67} 90% 65%)`);x.restore()}],['Neon',2000,(a,b,r,k)=>{circ(a,b,r*k*1.3,'#00ffd522');circ(a,b,r*k*.45,'#00ffd5')}]];
