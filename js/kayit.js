/* Kalıcı kayıt: cihaz + oyuncunun hesabına özel bulut belgesi. Bulut okunmadan üzerine yazılmaz. */
const cloud={state:'wait',ref:null,dirty:false,busy:false,timer:0};
const cloudText=()=>({wait:'Kayıt kontrol ediliyor…',ok:'✓ İlerlemen hesabına kaydedildi',saving:'Kaydediliyor…',local:'Yalnızca bu cihaza kaydediliyor',error:'Kaydedilemedi, tekrar denenecek'})[cloud.state];
function persist(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}cloud.dirty=true;schedule(700)}
function schedule(ms){clearTimeout(cloud.timer);cloud.timer=setTimeout(flush,ms)}
async function flush(){if(!cloud.ref||cloud.busy||!cloud.dirty)return;cloud.busy=true;cloud.dirty=false;cloud.state='saving';
 try{await cloud.ref.set(JSON.parse(JSON.stringify(S)));cloud.state='ok';await postScore()}catch(e){cloud.dirty=true;cloud.state='error'}
 cloud.busy=false;if(cloud.dirty)schedule(cloud.state==='error'?8000:700)}
/* iki kaydı birleştir: yıldız ve koleksiyon hiç kaybolmaz; altın gibi değerler daha ileride olandan alınır */
function merge(c){const local={...S},n=Math.max(local.stars.length,(c.stars||'').length);let stars='';for(let i=0;i<n;i++)stars+=Math.max(+(local.stars[i]||0),+((c.stars||'')[i]||0));
 const cw=c.stat?.wins||0,lw=local.stat.wins,newer=cw>lw||(cw===lw&&(c.at||0)>(local.at||0));
 if(newer)for(const k in S)if(c[k]!==undefined)S[k]=c[k]&&typeof c[k]==='object'&&!Array.isArray(c[k])?{...S[k],...c[k]}:c[k];
 if(!c.m3)S.ui=local.ui;S.stars=stars;S.balls=[...new Set([...local.balls,...(c.balls||[])])];S.trails=[...new Set([...local.trails,...(c.trails||[])])];S.blocked=[...new Set([...local.blocked,...(c.blocked||[])])];S.ach={...local.ach,...c.ach};S.albums={...local.albums,...c.albums};S.chests={...local.chests,...c.chests};
 if(local.week&&(!S.week||local.week.id>S.week.id||(local.week.id===S.week.id&&local.week.done>S.week.done)))S.week=local.week;S.seen={...local.seen,...c.seen};S.best=Math.max(local.best,c.best||0)}
/* eski sürüm yıldızları yazmıyordu: açıklaması görülen en ileri bölümden öncesi geçilmiş demektir */
function recover(){const far=Math.max(0,...Object.keys(S.seen).map(Number));if(S.stat.wins&&far>1&&!/[1-3]/.test(S.stars)){for(let n=1;n<far;n++)setStars(n,1);S.cur=far;persist()}}
async function connectCloud(){
 recover();
 try{const use=window.claude?.use;if(!use){cloud.state='local';return}
  const[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]),id=db&&user?await user.id():null;
  if(!id){cloud.state='local';return}
  const ref=db.doc(`data/users/${id}/save`),snap=await ref.get();
  if(snap.exists)merge(JSON.parse(JSON.stringify(snap.data())));
  cloud.ref=ref;cloud.state='ok';rank.db=db;rank.user=user;rank.id=id;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(S.stat.wins||S.coins){cloud.dirty=true;flush()}}
 catch(e){cloud.state='error';setTimeout(connectCloud,8000)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
