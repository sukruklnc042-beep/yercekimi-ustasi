/* ekranlar, ödüller, döngü */
let albumPage=0,screen='cover',G=null,buttons=[],intro=null,fade=0,paused=false,page=0,shopTab=0,shopPage=0,sel=0,endless=null,gift=null,toast=[];
const held={};
/* kind: tema rolü. null ise yalnızca dokunma alanı */
function btn(a,b,w,h,label,fn,kind='neutral',sz=16,round){let ink=th().ink;if(kind){ink=skin(a,b,w,h,kind,round)}if(label)txt(label,a+w/2,b+h/2,sz,ink,'center',w-10);buttons.push({a,b,w,h,fn});return ink}
function go(s){screen=s;sheet=false;fade=12;paused=false;parts=[];floats=[];gift=null}
const overlay=()=>{x.fillStyle='#000000b0';x.fillRect(0,0,W,H);buttons=[]};
const say=s=>{toast.push({s,t:150})};
function chip(a,value,draw){const ink=skin(a,14,92,32,'neutral');draw(a+18,30);txt(value,a+80,30,15,ink,'right',56)}
const coinsBar=()=>chip(254,S.coins,(a,b)=>coinIcon(a,b,9));
const starsBar=()=>chip(14,totalStars(),(a,b)=>starShape(a,b,10,'#ffb800'));
const back=(to='menu',label='‹ Menü')=>btn(12,14,80,34,label,()=>go(to),'neutral',14);
/* kaldığın bölüm */
const resume=()=>S.cur&&S.cur<=reached()?S.cur:reached();
function play(n,opt={}){if(!opt.kind){S.cur=n;persist()}go('play');fade=0;iris=30;flyers=[];if(tilt)tilt.zero=null;G=makeGame(n,opt);intro=(!opt.kind||opt.kind==='normal')&&G.L.news&&!S.seen[n]&&n>3?G.L.news:null}
/* bölüm geçişi: daire kapanır, yeni bölümde açılır */
let iris=0,closing=null;
const transition=fn=>{if(!closing){closing={t:0,fn};beep(500,.3,'sine',.08,500)}};
function playWeek(){const w=weekState(),i=Math.min(9,w.done),s=weekSpec(i);play(s.n,{kind:'week',spec:s,i})}
/* günlük bölüm: her gün herkes için aynı */
function playDaily(){const d=dayNo(),R=rng(d),modes=['yildiz','hazine','sure','karanlik','ayna','hayalet','anahtar'];play(5000+d%3000,{kind:'daily',spec:{n:5000+d%3000,w:d%20,mode:modes[d%7],layout:LAYOUTS[Math.floor(R()*5)][0],N:11}})}
function playEndless(first){if(first)endless={count:0,hearts:3};const i=endless.count,n=Math.min(990,8+i*14+Math.floor(Math.random()*12));play(n,{kind:'endless',hearts:endless.hearts})}

/* görevler ve başarımlar */
const MPOOL=[['wins',3,80,'3 bölüm bitir'],['wins',8,200,'8 bölüm bitir'],['coins',30,70,'30 altın topla'],['coins',80,180,'80 altın topla'],['three',2,120,'2 bölümden 3 yıldız al'],['three',5,250,'5 bölümden 3 yıldız al'],['wins',5,130,'5 bölüm bitir']];
function missions(){if(!S.missions||S.missions.day!==today()){const R=rng(dayNo()*31),list=[];for(const type of['wins','coins','three']){const o=MPOOL.filter(q=>q[0]===type);const q=o[Math.floor(R()*o.length)];list.push({type,need:q[1],prize:q[2],text:q[3],from:S.stat[type],got:false})}S.missions={day:today(),list};persist()}return S.missions.list}
const ACH=[['İlk adım','1 bölüm bitir',()=>S.stat.wins>=1,50],['Isındın','25 bölüm bitir',()=>S.stat.wins>=25,200],['Usta','100 bölüm bitir',()=>S.stat.wins>=100,600],['Efsane','500 bölüm bitir',()=>S.stat.wins>=500,3000],['Yıldız tozu','50 yıldız topla',()=>totalStars()>=50,200],['Takımyıldız','300 yıldız topla',()=>totalStars()>=300,900],['Galaksi','1500 yıldız topla',()=>totalStars()>=1500,4000],['Kumbara','500 altın topla',()=>S.stat.coins>=500,150],['Hazinedar','5000 altın topla',()=>S.stat.coins>=5000,1000],['Koleksiyoncu','10 top sahibi ol',()=>S.balls.length>=10,500],['Patron avcısı','1 patron bölümü geç',()=>S.stat.bosses>=1,300],['Patronların patronu','10 patron bölümü geç',()=>S.stat.bosses>=10,1500],['Sadık oyuncu','7 gün üst üste gel',()=>S.streak>=7,700],['Maratoncu','Sonsuz modda 10 bölüm',()=>S.best>=10,800],['İnatçı','50 kez yan ve devam et',()=>S.stat.deaths>=50,200]];
const albumReady=()=>ALBUMS.filter((a,i)=>!S.albums[i]&&a.ids.every(q=>S.balls.includes(q))).length;
const ready=()=>ACH.filter((a,i)=>!S.ach[i]&&a[2]()).length+missions().filter(q=>!q.got&&S.stat[q.type]-q.from>=q.need).length;
function onFinish(g){const d=g.done,kind=g.opt.kind||'normal';
 if(!d.win){beep(220,.45,'sawtooth',.1,-160);shake=18;buzz(120);if(kind==='endless'){S.best=Math.max(S.best,endless.count)}persist();return}
 [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle'),i*90));for(let i=0;i<5;i++)burst(50+Math.random()*260,130+Math.random()*220,['#ffd93b','#ff5d8f','#4cc3ff','#4ad97a','#b47bff'][i],20);
 S.stat.wins++;if(d.stars===3)S.stat.three++;
 d.first=kind==='normal'&&!starOf(g.L.n);
 let bonus=8+d.stars*4;
 if(kind==='week'){const w=weekState(),e=curEvent();if(g.opt.i===w.done){w.done++;bonus=30+g.opt.i*5;if(w.done===10){if(S.balls.includes(e.ball))bonus+=500;else{S.balls.push(e.ball);d.prize=BALLS[e.ball][0]}}}else bonus=10}
 if(kind==='normal'){S.cur=Math.min(TOTAL,g.L.n+1);const first=!starOf(g.L.n);if(!first)bonus=Math.ceil(bonus/3);setStars(g.L.n,d.stars);if(g.L.mode==='patron'&&first){bonus+=150;S.stat.bosses++}if(first)S.chest++}
 if(kind==='daily'){if(S.daily!==today()){bonus+=200;S.daily=today()}}
 if(kind==='endless'){endless.count++;endless.hearts=d.hearts;bonus=10+endless.count*3;S.best=Math.max(S.best,endless.count)}
 bonus=Math.round(bonus*d.boost);d.bonus=bonus;S.coins+=d.coins+bonus;S.stat.coins+=d.coins+bonus;persist()}

function drawCoverScreen(){if(isoOn())return drawMenu();const t=th();background(330);title(92,150,46,62);heroWheel(180,330,118,Math.floor((resume()-1)/50));
 const ink=btn(50,500,260,70,'',()=>go('menu'),'primary');txt(totalStars()?'DEVAM ET':'BAŞLA',180,525,27,ink);txt(`Bölüm ${resume()}`,180,553,12,ink);
 panel(40,590,280,30,15);txt(cloudText(),180,605,12,t.pin,'center',264)}
function claimGift(){const c=[50,75,100,125,150,200,350],k=['shield','slow','magnet'];S.streak=S.giftDay===dayNo()-1?S.streak+1:1;const v=c[(S.streak-1)%7],p=k[S.streak%3];S.lastGift=today();S.giftDay=dayNo();S.coins+=v;S.pow[p]++;persist();gift={title:`${S.streak}. gün serisi`,coins:v,extra:`+1 ${POW[p][0]}`};burst(180,300,'#ffd93b',40);beep(523,.4,'triangle',.12,500)}
function drawMenu(){if(isoOn()){drawSehirHome();if(gift&&!sheet)drawGift();return}const n=resume(),w=Math.floor((n-1)/50);background(232);starsBar();coinsBar();title(74,118,36,50);heroWheel(180,240,88,w);
 let ink=btn(50,344,260,66,'',()=>play(n),'primary');icon('play',98,377,26,ink,2.8);txt('OYNA',196,368,27,ink);txt(`Bölüm ${n} · ${WNAMES[w]}`,196,395,12,ink,'center',180);
 const tile=(a,b,kind,ic,label,sub,fn)=>{const k=btn(a,b,154,54,'',fn,kind);icon(ic,a+25,b+27,22,k);txt(label,a+93,b+(sub?20:27),14,k,'center',108);if(sub)txt(sub,a+93,b+39,11,k,'center',108)};
 tile(20,428,'accent','layout-grid','Harita','',()=>openMap(w));tile(186,428,'pink','shopping-bag','Mağaza','',()=>go('shop'));
 tile(20,494,'blue','calendar-days','Günün Bölümü',S.daily===today()?'✓ Tamam':'+200 altın',playDaily);tile(186,494,'purple','infinity','Sonsuz',`Rekor: ${S.best}`,()=>playEndless(true));
 const can=S.lastGift!==today(),round=(a,ic,label,kind,fn,dot)=>{const k=btn(a,562,52,48,'',fn,kind,16,true);icon(ic,a+26,585,23,k);panel(a-3,615,58,19,8);txt(label,a+26,624,10,th().pin);if(dot){circ(a+47,565,9,'#e0213f');txt(dot===true?'!':dot,a+47,565,11,'#fff')}};
 const ws=weekState();
 round(24,'trophy','Görev','neutral',()=>{shopTab=0;go('tasks')},ready()||0);
 round(89,'gift','Hediye',can?'accent':'off',()=>can?claimGift():say('Yarın yeni hediye var'),can);
 round(154,'sparkles','Etkinlik','pink',()=>go('event'),ws.done<10);
 round(219,'book-open','Albüm','neutral',()=>go('album'),albumReady()||0);
 round(284,'settings','Ayarlar','neutral',()=>go('settings'));
 if(gift)drawGift()}
function drawGift(){const t=th();overlay();panel(50,200,260,244,24);txt(gift.title,180,240,21,t.pin,'center',230);coinIcon(180,296,30);txt(`+${gift.coins} altın`,180,352,23,t.pin);if(gift.extra)txt(gift.extra,180,381,14,t.pink);btn(100,398,160,38,'Harika!',()=>gift=null,'primary')}
function drawShop(){const t=th();background();back();coinsBar();
 ['Toplar','İzler','Güçler'].forEach((s,i)=>btn(16+i*111,60,106,36,s,()=>{shopTab=i;shopPage=0;sel=i===0?S.ball:i===1?S.trail:0},i===shopTab?'selected':'neutral',15));
 if(shopTab===2){Object.entries(POW).forEach(([k,[name,price,desc]],i)=>{const y=120+i*118;panel(20,y,320,102,18);powIcon(k,56,y+40,t.pin);txt(name,90,y+27,19,t.pin,'left');txt(desc,90,y+51,11,t.pink,'left');txt(`Elinde: ${S.pow[k]}`,90,y+74,12,t.pin,'left');
    const ink=btn(246,y+58,82,32,'',()=>{if(S.coins<price)return say('Altın yetmiyor');S.coins-=price;S.pow[k]++;persist();beep(900,.2,'triangle',.1,400)},'primary');coinIcon(268,y+74,8);txt(price,298,y+74,15,ink)});return}
 const list=shopTab===0?BALLS:TRAILS,owned=shopTab===0?S.balls:S.trails,cur=shopTab===0?S.ball:S.trail,per=16,pages=Math.ceil(list.length/per),dot=th().light?'#d9480f':'#ffd93b';
 (shopTab===0?SHOP_ORDER:list.map((_,i)=>i)).slice(shopPage*per,shopPage*per+per).forEach((i,k)=>{const item=list[i],a=18+(k%4)*83,b=108+Math.floor(k/4)*86,has=owned.includes(i);
  const ink=btn(a,b,75,76,'',()=>sel=i,i===sel?'selected':'neutral');
  if(shopTab===0)drawBall(i,a+37,b+35,15);else for(let j=0;j<6;j++)item[2](a+14+j*9,b+42-Math.sin(j+time*.1)*7,8,(j+1)/6,j,dot);
  if(cur===i)txt('✓ Seçili',a+37,b+64,11,ink);else if(has)txt('Sende',a+37,b+64,11,ink);else if(item[1]===null)txt('Etkinlik',a+37,b+64,10,ink);else{coinIcon(a+20,b+63,6);txt(item[1],a+31,b+64,12,ink,'left')}});
 if(pages>1){btn(30,455,50,32,'‹',()=>shopPage=(shopPage+pages-1)%pages,'neutral',20);panel(150,457,60,28,12);txt(`${shopPage+1}/${pages}`,180,471,13,t.pin);btn(280,455,50,32,'›',()=>shopPage=(shopPage+1)%pages,'neutral',20)}
 const item=list[sel]||list[0],has=owned.includes(sel);panel(20,500,320,124,20);
 if(shopTab===0)drawBall(sel,70,562,28,Math.sin(time*.04)*.3);else for(let j=0;j<8;j++)item[2](36+j*9,562-Math.sin(j+time*.1)*9,11,(j+1)/8,j,dot);
 const pk=shopTab===0&&PERKS[perkOf(sel)];txt(item[0],226,522,18,t.pin,'center',160);if(pk){txt(`★ ${pk[0]}`,226,542,13,t.pin,'center',170);txt(pk[1],226,558,9,t.pink,'center',180)}else txt(`Koleksiyon: ${owned.length}/${list.length}`,226,548,11,t.pink);
 btn(146,568,160,40,cur===sel?'Kullanılıyor':has?'Kullan':item[1]===null?'Etkinlikte kazanılır':`Satın al · ${item[1]}`,()=>{if(!has){if(item[1]===null)return go('event');if(S.coins<item[1])return say(`${item[1]-S.coins} altın daha lazım`);S.coins-=item[1];owned.push(sel);burst(70,562,'#ffd93b',30);[659,880,1175].forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle'),i*80))}if(shopTab===0)S.ball=sel;else S.trail=sel;persist()},cur===sel?'off':has?'blue':S.coins>=item[1]?'primary':'off',15)}
function drawTasks(){const t=th();background();back();coinsBar();
 ['Günlük görevler','Başarımlar'].forEach((s,i)=>btn(16+i*166,60,162,36,s,()=>{shopTab=i;shopPage=0},i===(shopTab%2)?'selected':'neutral',13));
 const tab=shopTab%2,row=(y,name,sub,cur,need,prize,done,claim)=>{panel(16,y,328,60,14,t.row);txt(name,28,y+17,14,t.pin,'left',210);txt(sub,28,y+34,11,t.pink,'left',210);rr(28,y+45,200,7,4,'#00000033');rr(28,y+45,Math.max(7,200*Math.min(1,cur/need)),7,4,'#2fbf71');
   if(done)txt('✓',300,y+30,22,'#2fbf71');else if(cur>=need)btn(258,y+13,76,32,`Al ${prize}`,claim,'accent',13);else{coinIcon(280,y+30,8);txt(prize,294,y+31,14,t.pin,'left')}};
 const win=c=>{S.coins+=c;persist();burst(300,100,'#ffd93b',24);beep(880,.3,'triangle',.1,500)};
 if(tab===0){missions().forEach((q,i)=>{const cur=S.stat[q.type]-q.from;row(112+i*72,q.text,`${Math.min(cur,q.need)} / ${q.need}`,cur,q.need,q.prize,q.got,()=>{q.got=true;win(q.prize)})});panel(60,336,240,30,15);txt('Yeni görevler her gün gelir',180,351,12,t.pin)}
 else{const per=7,pages=Math.ceil(ACH.length/per);ACH.slice(shopPage*per,shopPage*per+per).forEach((a,k)=>{const i=shopPage*per+k,ok=a[2]();row(106+k*69,a[0],a[1],ok||S.ach[i]?1:0,1,a[3],S.ach[i],()=>{S.ach[i]=1;win(a[3])})});
  btn(60,594,60,32,'‹',()=>shopPage=(shopPage+pages-1)%pages,'neutral',20);panel(150,596,60,28,12);txt(`${shopPage+1}/${pages}`,180,610,13,t.pin);btn(240,594,60,32,'›',()=>shopPage=(shopPage+1)%pages,'neutral',20)}}
const sensName=()=>S.sens===1?'Normal':S.sens>1?'Hızlı':'Yavaş',nextSens=()=>{S.sens=S.sens===1?1.5:S.sens>1?.7:1;persist()};
function drawSettings(){background();back();panel(100,56,160,38,14);txt('Ayarlar',180,75,22,th().pin);
 [4,0,1,2,3].forEach((i,k)=>{const a=20+(k%3)*110,b=104+Math.floor(k/3)*82,keep=S.ui;
  S.ui=i;x.save();x.beginPath();x.roundRect(a,b,100,74,12);x.clip();
  if(isoOn()){isoSky(isoW());drawMonument(isoKey(),3,.27,a+50,b+36)}else{x.translate(a,b-40);x.scale(100/360,100/360);background()}x.restore();
  if(!isoOn()){x.save();x.translate(a,b);skin(48,16,46,18,'primary');skin(48,42,46,16,'neutral');heroWheel(25,37,18,0);x.restore()}
  S.ui=keep;x.strokeStyle=i===S.ui?'#2fbf71':'#0005';x.lineWidth=i===S.ui?5:1.5;x.beginPath();x.roundRect(a,b,100,74,12);x.stroke();
  btn(a,b,100,74,'',()=>{S.ui=i;persist()},null);if(i===S.ui){circ(a+88,b+10,10,'#2fbf71');txt('✓',a+88,b+10,12,'#fff')}});
 panel(70,272,220,26,11);txt('Tasarım: '+th().name,180,285,12,th().pin);
 btn(40,308,280,40,`Ses efektleri: ${S.sound?'Açık':'Kapalı'}`,()=>{S.sound=!S.sound;persist()},'neutral',15);
 btn(40,358,280,40,`Müzik: ${S.music?'Açık':'Kapalı'}`,()=>{S.music=!S.music;persist()},'neutral',15);
 btn(40,408,280,40,`Telefonu eğerek oynama: ${S.tilt?'Açık':'Kapalı'}`,()=>{if(S.tilt){S.tilt=false;persist()}else enableTilt()},S.tilt?'selected':'neutral',14);
 btn(40,458,280,40,`Döndürme hızı: ${sensName()}`,nextSens,'neutral',15);
 panel(30,504,300,46,14);txt(`Bölüm: ${[...S.stars].filter(c=>c>'0').length}/${TOTAL} · Yıldız: ${totalStars()}/${TOTAL*3}`,180,519,12,th().pin);txt(cloudText(),180,537,11,th().pink,'center',284);
 btn(40,556,136,36,'Kodu al',WEB.exportBox,'neutral',14);btn(184,556,136,36,'Kod ile yükle',WEB.importBox,'neutral',14);
 btn(40,598,136,36,'Gizlilik ve KVKK',WEB.privacyBox,'neutral',12);btn(184,598,136,36,'Verilerimi sil',WEB.deleteBox,'neutral',13)}
function drawEvent(){const t=th(),e=curEvent(),w=weekState();background();back();coinsBar();
 panel(30,60,300,78,18);txt('HAFTALIK ETKİNLİK',180,77,12,t.pink);txt(e.name,180,100,23,t.pin,'center',280);txt(`${e.desc} · ${daysLeft()} gün kaldı`,180,124,11,t.pink);
 panel(40,152,280,150,20);drawBall(e.ball,180,218,36,Math.sin(time*.03)*.3);txt(BALLS[e.ball][0],180,270,17,t.pin);txt(S.balls.includes(e.ball)?'✓ Koleksiyonunda':'10 bölümü bitir, bu top senin olsun',180,290,11,t.pink);
 for(let i=0;i<10;i++){const a=29+(i%5)*62,b=318+Math.floor(i/5)*62,done=i<w.done,next=i===w.done;const ink=btn(a,b,54,52,'',()=>{if(next)playWeek();else say(done?'Bu bölüm tamam':'Önce sıradakini bitir')},done?'selected':next?'primary':'off',18);txt(done?'✓':i+1,a+27,b+26,19,ink)}
 if(w.done<10)btn(80,456,200,52,`Oyna: ${w.done+1}/10`,playWeek,'primary',20);else{panel(60,456,240,52,16);txt('Bu haftayı tamamladın!',180,482,15,t.pin)}
 panel(50,530,260,48,14);txt(`Sahip olunan etkinlik topu: ${S.balls.filter(i=>i>=EVENT0&&i<EVENT0+6).length}/6`,180,547,11,t.pin);txt('Her pazartesi yeni tema gelir',180,564,11,t.pink)}
function drawAlbum(){const t=th();background();back();coinsBar();panel(110,56,140,36,14);txt('Top Albümü',180,74,19,t.pin);
 const per=4,pages=Math.ceil(ALBUMS.length/per);
 ALBUMS.slice(albumPage*per,albumPage*per+per).forEach((a,k)=>{const i=albumPage*per+k,y=102+k*120,have=a.ids.filter(q=>S.balls.includes(q)).length;panel(16,y,328,110,16);
  txt(a.name,30,y+19,16,t.pin,'left',170);txt(`${have}/${a.ids.length}`,30,y+40,11,t.pink,'left');
  a.ids.forEach((q,j)=>{const bx=40+j*(a.ids.length>7?40:a.ids.length>6?46:52),has=S.balls.includes(q);x.globalAlpha=has?1:.28;drawBall(q,bx,y+78,16);x.globalAlpha=1;if(!has)txt('?',bx,y+78,16,t.pin);
   btn(bx-18,y+60,36,36,'',()=>say(has?BALLS[q][0]:BALLS[q][1]===null?'Haftalık etkinlikte kazanılır':`${BALLS[q][0]}: mağazada`),null)});
  if(S.albums[i])txt('✓ Ödül alındı',330,y+22,12,t.pin,'right');else if(have===a.ids.length)btn(238,y+10,94,30,`Al ${a.prize}`,()=>{S.albums[i]=1;S.coins+=a.prize;persist();for(let c=0;c<14;c++)fly(285,y+25,290,30,c*3)},'accent',13);else{coinIcon(286,y+22,8);txt(a.prize,300,y+23,14,t.pin,'left')}});
 btn(60,592,60,32,'‹',()=>albumPage=(albumPage+pages-1)%pages,'neutral',20);panel(150,594,60,28,12);txt(`${albumPage+1}/${pages}`,180,608,13,t.pin);btn(240,592,60,32,'›',()=>albumPage=(albumPage+1)%pages,'neutral',20)}
/* ilk üç bölümde parmakla anlatım */
function hand(a,b,press){x.save();x.translate(a,b);x.rotate(-.35);const s=press?.9:1;x.scale(s,s);if(press)ring(0,0,16+(time%20),'#fff',3);
 const part=(o,c)=>{rr(-8-o,-6-o,16+o*2,36+o*2,8+o,c);rr(-16-o,18-o,36+o*2,28+o*2,13+o,c);for(let k=0;k<3;k++)rr(6+k*5-o,14+k*3-o,9+o*2,18+o*2,5+o,c);rr(-25-o,24-o,16+o*2,13+o*2,7+o,c)};
 part(3,'#33261c');part(0,'#ffe0bd');rr(-4,-3,8,9,4,'#fff3e2');x.restore()}
function tutorial(){const n=G.L.n;if((G.opt.kind&&G.opt.kind!=='normal')||n>3||starOf(n)||G.done||paused||intro)return;
 const tip=(a,b)=>{panel(30,478,300,54,14);txt(a,180,495,14,th().pin,'center',280);txt(b,180,516,11,th().pink,'center',280)};
 if(G.turned()<2.5){const q=-2.2+((time%150)/150)*3.4,a=180+Math.cos(q)*120,b=345+Math.sin(q)*120;x.setLineDash([6,8]);ring(180,345,120,'#ffffffcc',5,-2.2,1.2);x.setLineDash([]);hand(a,b,true);tip('Parmağını basılı tut ve daire çiz','Çark döner, top aşağı yuvarlanır')}
 else if(n===1)tip('Harika! Topu yeşil çıkışa götür','Yolda yıldız ve altın topla')
 else if(n===2){tip('Yıldızların hepsini toplarsan','3 yıldız alırsın');hand(312,96+Math.sin(time*.12)*6,false)}
 else{tip('Zorlanırsan güçlere dokun','Kalkan bir darbeyi engeller');hand(82,572+Math.sin(time*.15)*5,time%60<20)}}
const again=()=>{const k=G.opt.kind;k==='endless'?playEndless(true):k==='daily'?playDaily():k==='week'?playWeek():play(G.L.n)};
function drawPlay(){const t=th();x.save();if(shake>0)x.translate((Math.random()-.5)*shake*.7,(Math.random()-.5)*shake*.7);G.draw();x.restore();
 for(const p of parts){x.save();x.translate(p.a,p.b);x.rotate(p.r+=.15);rr(-p.t/12,-p.t/18,p.t/6,p.t/9,1,p.col);x.restore()}
 const kind=G.opt.kind||'normal',n=G.L.n;
 tutorial();
 if(isoOn()&&G.done?.win&&G.done.t>35)return drawSehirWin();
 const iso=isoOn();
 if(iso){const W=isoW(),d=DARK(W);disc(35,33,21,W);seg(30,26,30,40,d,4);seg(40,26,40,40,d,4);btn(12,10,46,46,'',()=>paused=true,null);
  disc(325,33,21,W);ring(325,33,8,d,2.6,-.2,5.1);poly([[330,22],[336,30],[326,30]],d);btn(302,10,46,46,'',()=>transition(again),null);
  if(kind==='normal'){seg(112,34,248,34,W.line,7);for(const a of[112,248]){circ(a,34,8,'#fff');ring(a,34,8,d,3)}circ(180,34,26,'#fff');ring(180,34,26,d,4);txt(n,180,35,n>999?16:n>99?19:22,d)}
  else{pill(90,16,180,36,'#fff');ring(0,0,0,d,0);txt(kind==='week'?`Etkinlik ${G.opt.i+1}/10`:kind==='daily'?'Günün Bölümü':`Sonsuz · ${endless.count+(G.done?.win?0:1)}`,180,34,15,d,'center',164)}}
 else{btn(12,14,46,38,'II',()=>paused=true,'neutral',16);btn(302,14,46,38,'↻',()=>transition(again),'neutral',21);
 const hi=skin(94,14,172,38,'accent');txt(kind==='week'?`ETKİNLİK ${G.opt.i+1}/10`:kind==='daily'?'GÜNÜN BÖLÜMÜ':kind==='endless'?`SONSUZ · ${endless.count+(G.done?.win?0:1)}`:'BÖLÜM '+n,180,33,kind==='normal'?18:14,hi,'center',160)}
 if(intro){overlay();panel(34,190,292,262,22);txt('YENİ',180,224,13,t.pink);txt(intro[0],180,258,21,t.pin,'center',270);wrap(intro[1],180,302,250,14,t.pin);btn(100,386,160,48,'Başla',()=>{S.seen[n]=1;persist();intro=null},'primary',19)}
 else if(paused){overlay();panel(50,190,260,292,22);txt('Duraklatıldı',180,228,22,t.pin);btn(80,256,200,44,'Devam et',()=>paused=false,'primary');btn(80,314,200,42,`Ses: ${S.sound?'Açık':'Kapalı'}`,()=>{S.sound=!S.sound;persist()},'neutral',15);btn(80,368,200,42,`Hız: ${sensName()}`,nextSens,'neutral',15);btn(80,422,200,42,'Ana menü',()=>go('menu'),'blue',15)}
 else if(G.done&&G.done.t>35){const d=G.done;overlay();panel(30,150,300,372,24);rr(42,162,276,56,14,d.win?'#2fbf71':'#e8425a');txt(d.win?(G.L.mode==='patron'?'PATRON YENİLDİ!':['Harika!','Süpersin!','Muhteşem!','Ustaca!'][n%4]):'Olmadı!',180,191,24,'#fff','center',260);
  if(d.win){for(let s=0;s<3;s++){const on=d.stars>s&&d.t>48+s*14,a=122+s*58,b=256-(s===1?8:0);starShape(a,b,on?28:23,on?'#8a5a00':'#8886');starShape(a,b,on?23:18,on?'#ffd93b':'#bbb5')}
   d.crit.forEach((c,i)=>txt(`${c[1]?'✓':'✗'} ${c[0]}`,180,300+i*20,12,c[1]?(t.light?'#1b7a3d':'#6dffa0'):t.pink));
   coinIcon(128,372,11);txt(`+${d.coins+(d.bonus||0)} altın`,146,373,18,t.pin,'left');
   if(kind==='normal'){const k=Math.min(5,S.chest);rr(80,393,200,10,5,'#00000033');rr(80,393,Math.max(10,k*40),10,5,'#f59f00');if(S.chest>=5)btn(110,410,140,28,'Sandığı aç',()=>{const c=60+Math.floor(Math.random()*120);S.chest=0;S.coins+=c;S.stat.coins+=c;persist();gift={title:'Sandık açıldı!',coins:c}},'accent',13);else txt(`Sandığa ${5-k} bölüm kaldı`,180,419,12,t.pink)}
   else if(kind==='endless')txt(`Seri: ${endless.count} · Kalp: ${d.hearts}`,180,410,14,t.pin);
   else if(kind==='week')txt(d.prize?`Yeni top: ${d.prize}!`:`Etkinlik: ${weekState().done}/10`,180,410,15,t.pin);
   const last=kind==='normal'&&n===TOTAL,stop=kind==='daily'||last||(kind==='week'&&weekState().done>=10);btn(46,450,108,46,'Menü',()=>go('menu'),'neutral');btn(166,450,148,46,stop?'Tamam':'Sonraki ›',()=>stop?go(kind==='week'?'event':'menu'):transition(()=>kind==='endless'?playEndless():kind==='week'?playWeek():play(n+1)),'primary',18);
   if(d.t===75)for(let c=0;c<Math.min(14,4+(d.coins+d.bonus>>2));c++)fly(130,372,22,104,c*3)}
  else{sawShape(180,262,30,'#e8425a');wrap(d.msg,180,316,260,14,t.pin);
   if(kind==='endless')txt(`${endless.count} bölüm geçtin · Rekor ${S.best}`,180,346,13,t.pin,'center',270);
   else btn(70,356,220,44,'Devam et · 80 altın',()=>{if(S.coins<80)return say('Altın yetmiyor');S.coins-=80;persist();G.revive()},S.coins>=80?'accent':'off',15);
   btn(46,450,108,46,'Menü',()=>go('menu'),'neutral');btn(166,450,148,46,'Tekrar dene',()=>transition(again),'primary',15)}
  if(gift)drawGift()}}
function draw(){buttons=[];({rank:drawRank,event:drawEvent,album:drawAlbum,cover:drawCoverScreen,menu:drawMenu,levels:drawLevels,shop:drawShop,tasks:drawTasks,settings:drawSettings,play:drawPlay})[screen]();
 for(const f of floats){x.globalAlpha=Math.min(1,f.t/20);outlined(f.s,f.a,f.b-(55-f.t)*.6,18,f.col,'#2a1233',4);x.globalAlpha=1}
 toast.forEach((t,i)=>{x.globalAlpha=Math.min(1,t.t/30);rr(60,300+i*44,240,36,18,'#000d');txt(t.s,180,319+i*44,14,'#fff','center',220);x.globalAlpha=1});
 for(const f of flyers){if(f.t<0)continue;const k=Math.min(1,f.t/32),e=k*k*(3-2*k);coinIcon(f.a+(f.ta-f.a)*e,f.b+(f.tb-f.b)*e-Math.sin(k*Math.PI)*60,9)}
 if(fade>0){x.fillStyle=`rgba(20,12,30,${fade/18})`;x.fillRect(0,0,W,H)}
 const r=closing?420*(1-closing.t/18):iris?420*(1-iris/30):null;
 if(r!==null){x.save();x.beginPath();x.rect(0,0,W,H);x.moveTo(180+Math.max(0,r),345);x.arc(180,345,Math.max(0,r),0,Math.PI*2,true);x.fillStyle=th().t2;x.fill();if(r>8){ring(180,345,r+5,th().t1,10)}x.restore()}}
const playing=()=>screen==='play'&&!G.done&&!intro&&!paused;
function tick(){time++;if(iris)iris--;if(closing&&++closing.t>=18){const f=closing.fn;closing=null;f()}
 for(const f of flyers){if(++f.t===32)beep(1500,.07,'square',.04,300)}flyers=flyers.filter(f=>f.t<32);if(fade>0)fade--;if(shake>0)shake--;musicTick();
 if(screen==='play'&&!intro&&!paused){G.step();if(G.done)G.done.t++}
 for(const p of parts){p.a+=p.u;p.b+=p.v;p.v+=.12;p.u*=.98;p.t--}parts=parts.filter(p=>p.t>0);for(const f of floats)f.t--;floats=floats.filter(f=>f.t>0);for(const t of toast)t.t--;toast=toast.filter(t=>t.t>0)}
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(S.music||S.sound){try{ac=ac||new AudioContext();ac.resume()}catch(_){}}if(closing)return;const[a,b]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
 for(let i=buttons.length-1;i>=0;i--){const k=buttons[i];if(a>=k.a&&a<=k.a+k.w&&b>=k.b&&b<=k.b+k.h){beep(600,.05,'triangle');k.fn();return}}
 if(playing())G.down(a,b)});
cv.addEventListener('pointermove',e=>{if(playing())G.move(...pos(e))});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{if(screen==='play')G.up()});
addEventListener('keydown',e=>{held[e.key]=true;if(e.key===' '||e.key.startsWith('Arrow'))e.preventDefault();if(e.key==='Escape'&&screen==='play')paused=!paused});
addEventListener('keyup',e=>held[e.key]=false);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&screen==='play'&&!G.done)paused=true});
function boot(){if(!S.m2){S.m2=true;S.music=true}if(!S.m3){S.m3=true;S.ui=4}
 let last=performance.now(),acc=0;
 function loop(now){acc=Math.min(acc+now-last,100);last=now;while(acc>=1000/60){tick();acc-=1000/60}draw();requestAnimationFrame(loop)}
 const run=d=>{if(d&&d.screen){if(d.screen==='play'&&d.n)play(d.n);else screen=d.screen==='play'?'menu':d.screen;page=d.page||0}requestAnimationFrame(loop);connectCloud()};
 window.claude?.hot?.snapshot(()=>({screen,page,n:screen==='play'&&!G.opt.kind?G.L.n:0}));
 window.claude?.hot?.ready?window.claude.hot.ready(run):run(window.claude?.hot?.data)}
