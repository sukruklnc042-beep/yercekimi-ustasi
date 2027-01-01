/* Sıralama: lb/<oyuncu kimliği> = {s: yıldız, n: geçilen bölüm, b: top}. Ad saklanmaz, çizerken okunur. */
const rank={db:null,user:null,id:null,state:'idle',rows:[],names:{},nicks:{},sent:'',tab:'s'};
const rankScore=()=>({s:totalStars(),n:[...S.stars].filter(c=>c>'0').length,b:S.ball});
/* claude.ai listesi: takma ad ve haftalık yıldız kaydın içinde taşınır (kendi adresinde bunları sunucu hesaplar) */
const lbWeek=()=>Math.floor((dayNo()+3)/7);
function claudeEntry(e){if(!S.lbw||S.lbw.id!==lbWeek())S.lbw={id:lbWeek(),base:e.s};return{...e,name:S.nick,w:S.lbw.id,ws:Math.max(0,e.s-S.lbw.base)}}
async function postScore(){if(!rank.db||!rank.id)return;const e=rank.db.weekly?rankScore():claudeEntry(rankScore()),key=JSON.stringify(e);if(!e.n||key===rank.sent)return;rank.sent=key;
 try{await rank.db.doc('lb/'+rank.id).set(e)}catch(_){}}
async function loadRank(){if(rank.state==='loading')return;if(!rank.db){rank.state=cloud.state==='wait'?'idle':'none';return}rank.state='loading';
 try{await postScore();const q=await rank.db.collection('lb').orderBy(rank.db.weekly?rank.tab:'s','desc').limit(50).get();
  const num=v=>Math.max(0,Math.floor(+v||0)),week=!rank.db.weekly&&rank.tab==='w';
  let docs=q.docs.map(d=>({id:d.id,v:d.data()}));
  if(week)docs=docs.filter(d=>d.v.w===lbWeek()&&num(d.v.ws)>0).sort((a,c)=>num(c.v.ws)-num(a.v.ws)).map(d=>({id:d.id,v:{...d.v,s:d.v.ws}}));
  rank.rows=docs.map(({id,v})=>{if(!rank.db.weekly&&typeof v.name==='string'&&v.name)rank.nicks[id]=v.name.slice(0,16);return{id,s:Math.min(TOTAL*3,num(v.s)),n:Math.min(TOTAL,num(v.n)),b:num(v.b)<BALLS.length?num(v.b):0}}).filter(r=>!S.blocked.includes(r.id));
  try{const p=await rank.user.profiles(rank.rows.map(r=>r.id));for(const r of rank.rows)rank.names[r.id]=(rank.nicks[r.id]||p[r.id]?.name||'').slice(0,22)}catch(_){}
  rank.state='ok'}catch(_){rank.state='error'}}
function openRank(){go('rank');rank.state='idle';page=0;loadRank()}
function drawRank(){const t=th();background();back();coinsBar();panel(110,58,140,38,16);txt('Sıralama',180,77,19,t.pin);
 if(rank.state==='idle')loadRank();
 const web=!!rank.db?.weekly;
  [['s','Tüm zamanlar'],['w','Bu hafta']].forEach(([k,l],i)=>btn(36+i*148,102,140,32,l,()=>{if(rank.tab!==k&&rank.state!=='loading'){rank.tab=k;page=0;rank.state='idle'}},rank.tab===k?'selected':'neutral',13));
 const row=(y,no,r,me)=>{panel(16,y,328,52,16,me?'#ffe2a8':t.row);txt(no,40,y+26,15,t.pin);drawBall(r.b,76,y+26,14);
  txt(me?'Sen':rank.names[r.id]||'Oyuncu',100,y+19,15,t.pin,'left',140);txt(`${r.n} bölüm`,100,y+37,11,t.pink,'left');starShape(322,y+26,9,'#ffb800');txt(r.s,306,y+27,16,t.pin,'right')};
 const note=s=>{panel(30,250,300,64,18);txt(s,180,282,13,t.pin,'center',276)};
 if(WEB.declined()){note('Çevrimiçi özellikler kapalı');btn(120,330,120,40,'Aç',WEB.enable,'primary',14);return}
 if(rank.state!=='ok'){note(rank.state==='none'?'Sıralama için claude.ai hesabınla aç':rank.state==='error'?'Sıralama yüklenemedi':'Sıralama yükleniyor…');
  if(rank.state==='error')btn(120,330,120,40,'Tekrar dene',loadRank,'primary',14);return}
 const mine=rank.rows.findIndex(r=>r.id===rank.id),per=6,pages=Math.max(1,Math.ceil(rank.rows.length/per));page=Math.min(page,pages-1);
 if(!rank.rows.length)note('Henüz kimse yok. Bir bölüm bitir!');
 rank.rows.slice(page*per,page*per+per).forEach((r,k)=>{row(142+k*58,page*per+k+1,r,r.id===rank.id);if(r.id!==rank.id&&rank.names[r.id])btn(16,142+k*58,328,52,'',()=>WEB.reportBox(r.id,rank.names[r.id]),null)});
 if(rank.rows.some(r=>r.id!==rank.id))txt('Uygunsuz bir adı bildirmek için üstüne dokun',180,508,11,t.pink);
 const name=web?WEB.name():S.nick;
 btn(90,pages>1?540:560,180,38,name?`Adım: ${name}`:web?'Adını yaz, listeye gir':'Takma ad yaz',()=>WEB.askName(()=>{rank.state='idle'}),name?'neutral':'primary',13);
 if(pages>1){btn(60,590,60,34,'‹',()=>page=(page+pages-1)%pages,'neutral',20);txt(`${page+1}/${pages}`,180,607,13,t.pin);btn(240,590,60,34,'›',()=>page=(page+1)%pages,'neutral',20)}
 else if(!web)btn(70,604,220,30,'Herkesin sıralaması ›',WEB.publicBox,'accent',13);
 if(!web&&mine<0&&rankScore().n&&rank.rows.length<6)row(142+rank.rows.length*58,'–',{...rankScore(),id:rank.id},true)}
