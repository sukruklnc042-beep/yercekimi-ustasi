/* Kendi internet adresinde çalışırken: Supabase'i oyunun beklediği db/user arayüzüne çevirir.
   claude.ai içinde (window.claude varken) hiçbir şey yapmaz. Ayrıca takma ad ve ilerleme taşıma kutuları. */
const WEB=(()=>{
const cfg=window.SUPA||{},on=!window.claude?.use&&!!(cfg.url&&cfg.key),SKEY='yercekimi-oturum';
let ses=null,pending=null,myName='';const names={};
try{ses=JSON.parse(localStorage.getItem(SKEY))}catch(e){}
const keep=d=>{ses={access:d.access_token,refresh:d.refresh_token,id:d.user.id,exp:Date.now()+(d.expires_in-60)*1000};try{localStorage.setItem(SKEY,JSON.stringify(ses))}catch(e){}return ses};
async function call(path,{method='GET',body,token,prefer}={}){const h={apikey:cfg.key,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;if(prefer)h.Prefer=prefer;
 const r=await fetch(cfg.url+path,{method,headers:h,body:body&&JSON.stringify(body)}),t=await r.text(),d=t?JSON.parse(t):null;
 if(!r.ok){const e=new Error(d?.message||d?.msg||r.status);e.status=r.status;throw e}return d}
/* üyeliksiz (anonim) oturum; süresi dolunca yenilenir. Aynı anda tek istek. */
function session(){if(ses&&Date.now()<ses.exp)return Promise.resolve(ses);
 return pending=pending||(async()=>{try{if(ses){try{return keep(await call('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:ses.refresh}}))}catch(e){if(!e.status||e.status>=500)throw e}}
  return keep(await call('/auth/v1/signup',{method:'POST',body:{}}))}finally{pending=null}})()}
const rest=async(path,o={})=>call('/rest/v1/'+path,{...o,token:(await session()).access});
const upsert=(table,row)=>rest(table+'?on_conflict=id',{method:'POST',body:row,prefer:'resolution=merge-duplicates,return=minimal'});
const weekNow=()=>Math.floor((Math.floor(Date.now()/864e5)+3)/7);
const db={weekly:true,
 doc(path){const board=path.startsWith('lb/');return{
  async get(){const s=await session(),rows=await rest(`saves?id=eq.${s.id}&select=data`);
   try{const p=await rest(`players?id=eq.${s.id}&select=name`);myName=p[0]?.name||''}catch(e){}
   return{exists:!!rows.length,data:()=>rows[0]?.data}},
  async set(v){const s=await session();if(board)await upsert('players',{id:s.id,stars:v.s,levels:v.n,ball:v.b});else await upsert('saves',{id:s.id,data:v,updated_at:new Date().toISOString()})}}},
 collection(){let field='s';return{orderBy(f){field=f;return this},limit(n){this.n=n;return this},
  async get(){const col=field==='w'?'week_stars':'stars',week=field==='w'?`&week=eq.${weekNow()}&week_stars=gt.0`:'';
   const rows=await rest(`players?select=id,name,stars,levels,ball,week_stars&name=not.is.null${week}&order=${col}.desc,updated_at.asc&limit=${this.n||50}`);
   for(const r of rows)names[r.id]=r.name;
   return{docs:rows.map(r=>({id:r.id,data:()=>({s:r[col],n:r.levels,b:r.ball})}))}}}}};
const user={id:async()=>(await session()).id,profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:names[i]||''}]))};
if(on)window.claude={use:async n=>n==='db'?db:n==='user'?user:null};

/* küçük pencere: metin kutusu ve iki düğme */
function box({title,note,value='',area,ok,onOk,link}){const bg=document.createElement('div');bg.id='kutu';bg.style.cssText='position:fixed;inset:0;background:#000a;display:flex;align-items:center;justify-content:center;z-index:9;font-family:Outfit,system-ui,sans-serif';
 bg.innerHTML='<div style="background:#fffaf5;color:#47294a;border-radius:24px;padding:20px;width:min(86vw,340px);box-sizing:border-box"><h2 style="margin:0 0 8px;font-size:20px"></h2><p style="margin:0 0 12px;font-size:14px;opacity:.75"></p><div></div><p style="color:#d9503f;font-size:13px;margin:8px 0;min-height:16px"></p><div style="display:flex;gap:10px"></div></div>';
 const card=bg.firstChild,[h,p,slot,err,row]=card.children,input=document.createElement(area?'textarea':'input');h.textContent=title;p.textContent=note;input.value=value;
 input.style.cssText='width:100%;box-sizing:border-box;font:16px Outfit,system-ui;padding:10px;border:2px solid #e39c9b;border-radius:12px;color:#47294a;background:#fff;user-select:text;-webkit-user-select:text'+(area?';height:110px;font-size:12px':'');slot.append(input);
 if(link){input.remove();const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.textContent=link.replace('https://','');a.style.cssText='display:block;word-break:break-all;color:#d9503f;font-weight:600;user-select:text;-webkit-user-select:text';slot.append(a)}
 const button=(label,main,fn)=>{const b=document.createElement('button');b.textContent=label;b.style.cssText=`flex:1;padding:12px;border:0;border-radius:14px;font:600 15px Outfit,system-ui;background:${main?'#47294a':'#f1e4de'};color:${main?'#fff':'#47294a'}`;b.onclick=fn;row.append(b)};
 button('Kapat',false,()=>bg.remove());if(ok)button(ok,true,async()=>{err.textContent='';const m=await onOk(input.value,input);if(m)err.textContent=m;else bg.remove()});
 for(const n of['pointerdown','keydown'])bg.addEventListener(n,e=>e.stopPropagation());
 document.body.append(bg);input.focus();if(value)input.select()}

const askName=done=>box({title:'Sıralamadaki adın',note:'2-16 karakter. Herkes görecek; gerçek adını yazmak zorunda değilsin.',value:on?myName:S.nick,ok:'Kaydet',onOk:async v=>{v=v.replace(/[<>\x00-\x1f]/g,'').trim();if(v.length<2||v.length>16)return 'Ad 2-16 karakter olmalı';
 if(!on){S.nick=v;persist();await postScore();done?.();return}
 try{const s=await session(),e=rankScore();await upsert('players',{id:s.id,name:v,stars:e.s,levels:e.n,ball:e.b});myName=v;done?.()}catch(e){return /uygunsuz/.test(e.message)?'Bu ad uygun değil':'Kaydedilemedi, tekrar dene'}}});

/* ilerleme taşıma: kayıt bir metin koduna çevrilir */
const encode=()=>'YU1.'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S))));
function decode(code){const c=code.replace(/\s/g,'');if(!c.startsWith('YU1.'))return null;
 try{const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(4)),q=>q.charCodeAt(0))));
  if(typeof d.stars!=='string'||!/^[0-3]{0,1000}$/.test(d.stars))return null;
  const clean={};for(const k in S){const v=d[k];if(v===undefined)continue;if(S[k]===null?typeof v==='object':typeof v===typeof S[k]&&Array.isArray(v)===Array.isArray(S[k]))clean[k]=v}return clean}catch(e){return null}}
const exportBox=()=>box({title:'İlerleme kodun',note:'Kodun tamamını kopyala, yeni adreste "Kod ile yükle" kutusuna yapıştır.',value:encode(),area:true,ok:'Kopyala',onOk:async(v,el)=>{el.select();try{await navigator.clipboard.writeText(v)}catch(e){if(!document.execCommand('copy'))return 'Elle seçip kopyala'}}});
const importBox=()=>box({title:'Kod ile yükle',note:'Yıldızların ve topların buradakilerle birleşir.',area:true,ok:'Yükle',onOk:v=>{const d=decode(v);if(!d)return 'Kod geçersiz ya da eksik';const coins=Math.max(S.coins,+d.coins||0),cur=d.cur;merge(d);S.coins=coins;if(cur)S.cur=cur;persist();say('İlerlemen yüklendi')}});
const publicBox=()=>box({title:'Herkesin sıralaması',note:'Herkese açık sürüm ayrı bir adreste. Orada yarışmak için önce Ayarlar > Kodu al ile ilerlemeni kopyala, sonra o adreste Kod ile yükle.',link:'https://sukruklnc042-beep.github.io/yercekimi-ustasi/'});
/* Android geri tuşu: bir adım geri gidildiyse true */
window.onAndroidBack=()=>{const k=document.getElementById('kutu');if(k){k.remove();return true}
 if(gift){gift=null;return true}if(sheet){sheet=false;return true}
 if(screen==='play'){if(G.done)go('menu');else if(intro)intro=null;else paused=!paused;return true}
 if(screen!=='menu'&&screen!=='cover'){go('menu');return true}return false};
return{on,publicBox,askName,exportBox,importBox,encode,decode,name:()=>myName}})();
