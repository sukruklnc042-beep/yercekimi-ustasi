/* Top özellikleri, albüm setleri ve haftalık etkinlik */
const PERKS={heart:['+1 kalp','Bölüme fazladan kalple başlar'],coin:['Altın avcısı','Bölüm ödülü yarı yarıya fazla'],magnet:['Çekim gücü','Yakındaki altınları kendine çeker'],heavy:['Ağır top','Çatlak duvarı hafif vuruşla kırar'],skate:['Buz pateni','Buzda kaymaz'],swim:['Yüzücü','Suda yavaşlamaz'],shield:['Zırhlı','Her bölüme kalkanla başlar'],time:['Zamancı','Süreli bölümlerde +15 saniye'],calm:['Korkutucu','Hayalet daha yavaş kovalar']};
/* haftalık etkinliğe özel toplar: satılmaz */
const star5=(r,f)=>starShape(0,r*.45,r*.38,f);
BALLS.push(
 ['Kar Tanesi',null,r=>{solid('#e7f5ff','#74c0fc')(r);for(let k=0;k<6;k++)seg(Math.cos(k*1.05)*r*.95,Math.sin(k*1.05)*r*.95,Math.cos(k*1.05)*r*1.3,Math.sin(k*1.05)*r*1.3,'#d0ebff',r*.14)},'#d0ebff'],
 ['Denizanası',null,r=>{for(let k=-2;k<3;k++)seg(k*r*.35,r*.6,k*r*.35+Math.sin(time*.15+k)*r*.25,r*1.45,'#f783ac',r*.14);solid('#faa2c1','#d6336c')(r)},'#faa2c1'],
 ['Pusula',null,r=>{base(r,'#8a5a22');circ(0,0,r*.82,'#f8e9c4');poly([[0,-r*.75],[r*.15,0],[-r*.15,0]],'#c92a2a');poly([[0,r*.75],[r*.15,0],[-r*.15,0]],'#495057');face(r)},'#d9a441'],
 ['Kuyruklu Yıldız',null,r=>{poly([[-r*.7,-r*.7],[-r*2,-r*1.6],[-r,-r*.2]],'#ffd43b88');solid('#fff3bf','#fab005')(r);star5(r,'#fff')},'#ffe066'],
 ['İkiz Ruh',null,r=>{base(r,'#845ef7');clip(r,()=>rr(0,-r,r,r*2,0,'#22b8cf'));face(r);smile(r)},'#845ef7'],
 ['Gece Bekçisi',null,r=>{ears(r,'#343a40');base(r,'#343a40');for(const s of[-1,1]){circ(s*r*.36,-r*.15,r*.3,'#ffd43b');circ(s*r*.36,-r*.15,r*.09,'#111')}poly([[-r*.14,r*.15],[r*.14,r*.15],[0,r*.42]],'#ff922b')},'#ffd43b']);
const EVENT0=BALLS.length-6;
const PERK_OF={'Çilek':'heart','Deniz':'swim','Nane':'skate','Üzüm':'magnet','Şeker':'coin','Arı':'magnet','Uğur Böceği':'heart','Kedi':'heart','Panda':'heart','Kurbağa':'swim','Domuz':'coin','Penguen':'skate','Tilki':'time','Kaplan':'calm','Sekiz Topu':'heavy','Futbol':'heavy','Basketbol':'heavy','Karpuz':'swim','Donut':'coin','Dünya':'time','Ay':'time','Balkabağı':'calm','Kardan Adam':'skate','Uzaylı':'magnet','Robot':'shield','Hayalet':'calm','Ninja':'shield','Canavar':'calm','Bomba':'heavy','Kral':'coin','Ateş':'heavy','Buz':'skate','Gökkuşağı':'heart','Galaksi':'magnet','Disko':'coin','Altın':'coin','Elmas':'shield','Kar Tanesi':'skate','Denizanası':'swim','Pusula':'time','Kuyruklu Yıldız':'magnet','İkiz Ruh':'heart','Gece Bekçisi':'calm'};
const perkOf=i=>PERK_OF[BALLS[i]?.[0]]||null;
const ALBUMS=[['Hayvan Dostlar',600,['Kedi','Panda','Kurbağa','Domuz','Penguen','Tilki','Kaplan']],['Manav & Pasta',400,['Çilek','Üzüm','Karpuz','Donut','Şeker','Nane']],['Spor Salonu',300,['Sekiz Topu','Futbol','Basketbol']],['Gökyüzü',700,['Güneş','Ay','Dünya','Gökkuşağı','Galaksi']],['Korku Gecesi',700,['Balkabağı','Hayalet','Canavar','Bomba','Ninja']],['Teknoloji',500,['Uzaylı','Robot','Disko']],['Hazine Odası',2000,['Altın','Elmas','Kral']],['Etkinlik Hatırası',3000,['Kar Tanesi','Denizanası','Pusula','Kuyruklu Yıldız','İkiz Ruh','Gece Bekçisi']]].map(([name,prize,list])=>({name,prize,ids:list.map(n=>BALLS.findIndex(b=>b[0]===n))}));

/* her hafta pazartesi değişir: [ad, açıklama, engel, mod, renk dünyası] */
const EVENTS=[['Buz Festivali','Her yer kaygan','buz',null,3],['Sualtı Haftası','Dalgaların altında','su',null,0],['Mıknatıs Çılgınlığı','Çekime kapılma','miknatis',null,16],['Ters Dünya','Yukarı artık aşağı','ters',null,13],['İkizler Haftası','Her bölümde iki top',null,'ikiz',11],['Gece Nöbeti','Karanlıkta yol bul','kayan','karanlik',19]];
const weekNo=()=>Math.floor((dayNo()+3)/7),daysLeft=()=>7-((dayNo()+3)%7);
function weekState(){const id=weekNo();if(!S.week||S.week.id!==id){S.week={id,done:0};persist()}return S.week}
const curEvent=(wk=weekNo())=>{const i=wk%EVENTS.length,[name,desc,feature,mode,w]=EVENTS[i];return{name,desc,feature,mode,w,ball:EVENT0+i}};
function weekSpec(i,wk=weekNo()){const e=curEvent(wk),R=rng(wk*100+i),modes=['klasik','yildiz','klasik','hazine','anahtar','klasik','yildiz','sure','anahtar','patron'];
 return{n:20000+wk%400*10+i,dn:40+i*28,w:e.w,feature:e.feature,mode:e.mode||modes[i],layout:LAYOUTS[Math.floor(R()*5)][0],N:i<3?9:i<8?11:13}}
