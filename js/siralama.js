/* Sıralama: lb/<oyuncu kimliği> = {s: yıldız, n: geçilen bölüm, b: top}. Ad saklanmaz, çizerken okunur. */
const rank={db:null,user:null,id:null,state:'idle',rows:[],names:{},sent:'',tab:'s'};
const rankScore=()=>({s:totalStars(),n:[...S.stars].filter(c=>c>'0').length,b:S.ball});
async function postScore(){if(!rank.db||!rank.id)return;const e=rankScore(),key=JSON.stringify(e);if(!e.n||key===rank.sent)return;rank.sent=key;
 try{await rank.db.doc('lb/'+rank.id).set(e)}catch(_){}}
async function loadRank(){if(rank.state==='loading')return;if(!rank.db){rank.state=cloud.state==='wait'?'idle':'none';return}rank.state='loading';
 try{await postScore();const q=await rank.db.collection('lb').orderBy(rank.db.weekly?rank.tab:'s','desc').limit(50).get();
  const num=v=>Math.max(0,Math.floor(+v||0));
  rank.rows=q.docs.map(d=>{const v=d.data();return{id:d.id,s:Math.min(TOTAL*3,num(v.s)),n:Math.min(TOTAL,num(v.n)),b:num(v.b)<BALLS.length?num(v.b):0}});
  try{const p=await rank.user.profiles(rank.rows.map(r=>r.id));for(const r of rank.rows)rank.names[r.id]=(p[r.id]?.name||'').slice(0,22)}catch(_){}
  rank.state='ok'}catch(_){rank.state='error'}}
function openRank(){go('rank');rank.state='idle';page=0;loadRank()}
function drawRank(){const t=th();background();back();coinsBar();panel(110,58,140,38,16);txt('Sıralama',180,77,19,t.pin);
 if(rank.state==='idle')loadRank();
 const web=!!rank.db?.weekly;
 if(web)[['s','Tüm zamanlar'],['w','Bu hafta']].forEach(([k,l],i)=>btn(36+i*148,102,140,32,l,()=>{if(rank.tab!==k&&rank.state!=='loading'){rank.tab=k;page=0;rank.state='idle'}},rank.tab===k?'selected':'neutral',13));
 const row=(y,no,r,me)=>{panel(16,y,328,52,16,me?'#ffe2a8':t.row);txt(no,40,y+26,15,t.pin);drawBall(r.b,76,y+26,14);
  txt(me?'Sen':rank.names[r.id]||'Oyuncu',100,y+19,15,t.pin,'left',140);txt(`${r.n} bölüm`,100,y+37,11,t.pink,'left');starShape(322,y+26,9,'#ffb800');txt(r.s,306,y+27,16,t.pin,'right')};
 const note=s=>{panel(30,250,300,64,18);txt(s,180,282,13,t.pin,'center',276)};
 if(rank.state!=='ok'){note(rank.state==='none'?'Sıralama için claude.ai hesabınla aç':rank.state==='error'?'Sıralama yüklenemedi':'Sıralama yükleniyor…');
  if(rank.state==='error')btn(120,330,120,40,'Tekrar dene',loadRank,'primary',14);return}
 const mine=rank.rows.findIndex(r=>r.id===rank.id),per=web?6:8,pages=Math.max(1,Math.ceil(rank.rows.length/per));page=Math.min(page,pages-1);
 if(!rank.rows.length)note('Henüz kimse yok. Bir bölüm bitir!');
 rank.rows.slice(page*per,page*per+per).forEach((r,k)=>row((web?142:108)+k*58,page*per+k+1,r,r.id===rank.id));
 if(web){btn(90,586-(pages>1?46:0),180,38,WEB.name()?`Adım: ${WEB.name()}`:'Adını yaz, listeye gir',()=>WEB.askName(()=>{rank.state='idle'}),WEB.name()?'neutral':'primary',13);
  if(pages>1){btn(60,590,60,34,'‹',()=>page=(page+pages-1)%pages,'neutral',20);txt(`${page+1}/${pages}`,180,607,13,t.pin);btn(240,590,60,34,'›',()=>page=(page+1)%pages,'neutral',20)}return}
 if(rank.rows.length===1&&mine===0){panel(30,180,300,48,16);txt('Şimdilik listede yalnız sen varsın',180,204,12,t.pin,'center',280)}
 if(pages>1){btn(60,586,60,36,'‹',()=>page=(page+pages-1)%pages,'neutral',20);txt(`${page+1}/${pages}`,180,604,13,t.pin);btn(240,586,60,36,'›',()=>page=(page+1)%pages,'neutral',20)}
 else if(mine<0&&rankScore().n)row(572,'–',{...rankScore(),id:rank.id},true)}
