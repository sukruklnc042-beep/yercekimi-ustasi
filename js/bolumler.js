/* Bölüm üretici: aynı numara her zaman aynı bölümü verir. Zorunlu yollar her zaman açıktır. */
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const MODES={klasik:['Klasik','Topu yeşil çıkışa götür.'],yildiz:['Yıldız Avı','3 yıldızın hepsini almadan çıkış açılmaz.'],hazine:['Hazine','Bütün mücevherleri topla.'],anahtar:['Kilitli Çıkış','Anahtarların hepsini bul, çıkış açılsın.'],sure:['Zamana Karşı','Süre bitmeden çıkışa ulaş.'],karanlik:['Karanlık','Yalnızca topun çevresini görebilirsin.'],ayna:['Ayna Dünya','Kontroller ters! Çark ters yöne döner.'],hayalet:['Hayalet Kovalamacası','Hayalet duvarlardan geçip seni kovalar. Soluk görünürken içinden geçebilirsin.'],ikiz:['İkiz Toplar','İki top aynı anda yuvarlanır. İkisini de çıkışa ulaştır.'],patron:['PATRON BÖLÜMÜ','Büyük labirent, hayalet ve kilitli çıkış bir arada!']};
const FEATURES={buz:['Buz zemin','Buzda top kayar, yön değiştirmek zorlaşır.',20],su:['Su','Suda top ağırlaşır ve yavaşlar.',35],miknatis:['Mıknatıs','Mıknatıs topu kendine çeker. Eğimi artırıp kurtul.',70],kayan:['Kayan duvar','Turkuaz blok iki yer arasında kayar.',120],ters:['Ters düğme','Basınca yerçekimi tersine döner. Tekrar basınca düzelir.',150]};
const UNLOCK={klasik:1,yildiz:6,hazine:11,anahtar:16,sure:26,karanlik:36,ayna:61,hayalet:81};
const LAYOUTS=[['labirent',1],['yol',8],['oda',14],['yilan',20],['sarmal',32]];
const NEWS={4:['Dikenler','Değersen bir kalp gider ve başa dönersin.'],12:['Çatlak duvar','Hızlı çarparsan kırılır.'],30:['Portal','Mor halkaya gir, diğerinden çık.'],45:['Yay duvar','Pembe duvar topu sertçe geri fırlatır.'],55:['Açılıp kapanan kapı','Turuncu kapının açılmasını bekle.'],100:['Testere','Yan yollarda testere gidip gelir.']};
const WNAMES=['Okyanus','Orman','Tapınak','Buzul','Volkan','Şeker Diyarı','Neon Şehir','Çöl','Bataklık','Gökyüzü','Kristal Mağara','Lunapark','Sonbahar','Derin Uzay','Korsan Koyu','Sakura','Fabrika','Rüya','Kutup Işıkları','Ustalar Zirvesi'];
const HUES=[200,130,38,195,12,330,275,45,95,210,250,300,25,235,185,345,215,285,160,48];
function theme(w){const h=HUES[w];return{name:WNAMES[w],c1:`hsl(${h} 60% 40%)`,c2:`hsl(${(h+40)%360} 55% 9%)`,wall:`hsl(${h} 65% 55%)`,rim:`hsl(${(h+25)%360} 95% 70%)`,floor:`hsl(${h} 45% 11%)`,deco:[0,3,0,1,4,0,2,4,3,1,2,0,3,2,0,3,2,0,2,2][w]}}

function levelSpec(n){const R=rng(n*7919),w=Math.floor((n-1)/50),k=(n-1)%50;
 let mode='klasik',layout='labirent';
 if(k===49)mode='patron';else if(n%10===8)mode='ikiz';else{const av=Object.keys(UNLOCK).filter(m=>n>=UNLOCK[m]);const fresh=av.find(m=>UNLOCK[m]===n);mode=fresh||(av.length>1?av[(n*5+w+Math.floor(R()*2))%av.length]:'klasik')}
 if(mode!=='patron'){const av=LAYOUTS.filter(l=>n>=l[1]);layout=(av.find(l=>l[1]===n)||av[Math.floor(R()*av.length)])[0]}
 let N=n<=8?7:n<=40?9:n<=150?11:n<=500?13:15;if(mode==='patron')N=Math.min(15,N+2);else if(k%10===0&&n>10)N-=2;else if(R()<.2&&n>40)N-=2;
 if(layout==='sarmal')N=Math.max(9,N);
 return{n,w,mode,layout,N}}

function carve(layout,N,R){const m=Array.from({length:N},()=>Array(N).fill('#')),shuf=a=>{for(let k=a.length-1;k>0;k--){const j=Math.floor(R()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
 const inner=()=>{for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++)m[j][i]=' '};
 if(layout==='labirent'||layout==='yol'){const st=[[1,1]];m[1][1]=' ';
  while(st.length){const[a,b]=st.at(-1),d=shuf(DIRS.slice()).find(([u,v])=>m[b+v*2]?.[a+u*2]==='#');if(!d){st.pop();continue}m[b+d[1]][a+d[0]]=' ';m[b+d[1]*2][a+d[0]*2]=' ';st.push([a+d[0]*2,b+d[1]*2])}
  if(layout==='yol')for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++)if(m[j][i]==='#'&&(i+j)%2===1&&R()<.28)m[j][i]=' '}
 else if(layout==='oda'){inner();for(let j=2;j<N-2;j+=2)for(let i=2;i<N-2;i+=2)if(R()<.8){m[j][i]='#';if(R()<.55){const[u,v]=DIRS[Math.floor(R()*4)];if(j+v>0&&j+v<N-1&&i+u>0&&i+u<N-1)m[j+v][i+u]='#'}}m[1][1]=' '}
 else if(layout==='yilan'){inner();let left=R()<.5;for(let j=2;j<N-2;j+=2){for(let i=1;i<N-1;i++)m[j][i]='#';m[j][left?1:N-2]=' ';if(R()<.4)m[j][2+Math.floor(R()*(N-4))]=' ';left=!left}}
 else{inner();for(let r=2;r<(N-1)/2;r+=2){for(let j=r;j<N-r;j++)for(let i=r;i<N-r;i++)if(Math.min(i,j,N-1-i,N-1-j)===r)m[j][i]='#';
   const mid=r+1+Math.floor(R()*Math.max(1,N-2*r-2)),side=(r/2+Math.floor(R()*2))%4;if(side===0)m[r][mid]=' ';else if(side===1)m[mid][N-1-r]=' ';else if(side===2)m[N-1-r][mid]=' ';else m[mid][r]=' '}}
 return{m,shuf}}

function bfs(m,from,avoid){const key=c=>c[1]*32+c[0],prev=new Map([[key(from),null]]),q=[from];for(let h=0;h<q.length;h++){const c=q[h];for(const[u,v]of DIRS){const a=c[0]+u,b=c[1]+v,ch=m[b]?.[a],k=b*32+a;if(ch===undefined||ch==='#'||ch==='C'||ch==='B'||prev.has(k)||(avoid&&avoid.includes(ch)))continue;prev.set(k,c);q.push([a,b])}}
 return{order:q,path(to){if(!prev.has(key(to)))return null;const p=[];for(let c=to;c;c=prev.get(key(c)))p.unshift(c);return p}}}

function buildLevel(n,spec){const{w,mode,layout,N}=spec||levelSpec(n),R=rng(n*104729+17),{m,shuf}=carve(layout,N,R);
 const dn=spec?.dn||n,twin=mode==='ikiz';
 const tier=Math.min(19,w),diff=Math.min(1,dn/600),easy=dn%10===1&&dn>20;
 const start=[1,1],tree=bfs(m,start),E=tree.order.at(-1);
 const used=new Set(),K=c=>c[0]+','+c[1],set=(c,ch)=>{m[c[1]][c[0]]=ch;used.add(K(c))};used.add(K(start));
 const cells=()=>shuf(tree.order.filter(c=>m[c[1]][c[0]]===' '&&!used.has(K(c))));
 const dead=c=>DIRS.filter(([u,v])=>m[c[1]+v]?.[c[0]+u]!=='#').length===1;
 const prefer=()=>{const o=cells();return o.filter(dead).concat(o.filter(c=>!dead(c)))};
 const noExit=mode==='hazine';if(!noExit)set(E,'E');
 const req=noExit?[]:[E];
 const place=(ch,count,pool)=>{const out=[];for(const c of pool){if(out.length>=count)break;if(used.has(K(c))||out.some(o=>Math.abs(o[0]-c[0])+Math.abs(o[1]-c[1])<3))continue;set(c,ch);out.push(c)}return out};
 let keys=0;
 if(mode==='anahtar'||mode==='patron'){const l=place('K',n<150?1:n<500?2:3,prefer());keys=l.length;req.push(...l)}
 if(mode==='hazine')req.push(...place('G',Math.min(9,3+Math.floor(N/3)),prefer()));
 else{const s=place('o',3,prefer());if(mode==='yildiz')req.push(...s)}
 /* zorunlu yollar: tehlikeler buraya konmaz */
 const route=new Set(),main=[];for(const t of req){const p=tree.path(t);if(p){main.push(...p);p.forEach(c=>route.add(K(c)))}}
 const off=()=>cells().filter(c=>!route.has(K(c))&&Math.abs(c[0]-1)+Math.abs(c[1]-1)>2);
 const spikes=twin||n<4||easy?0:Math.min(2+Math.floor(diff*9)+(tier%3),Math.floor(N*N/16));
 place2('X',spikes,off().sort((a,b)=>dead(b)-dead(a)));
 function place2(ch,count,pool){for(const c of pool.slice(0,count))set(c,ch)}
 if(!twin&&dn>=30&&(n===30||R()<.35)){const o=off(),a=o[0],b=a&&o.find(c=>Math.abs(c[0]-a[0])+Math.abs(c[1]-a[1])>N/2);if(b){set(a,'P');set(b,'P')}}
 if(dn>=8&&R()<.25)place2('H',1,off());
 const gates=[];if(!twin&&dn>=55&&mode!=='sure'&&(n===55||R()<.45)){const g=shuf(main.filter(c=>!used.has(K(c))&&Math.abs(c[0]-1)+Math.abs(c[1]-1)>2&&!dead(c)));for(const c of g.slice(0,1+Math.floor(diff*3))){if(used.has(K(c)))continue;used.add(K(c));gates.push({c,phase:gates.length*1.3})}}
 const saws=[];if(!twin&&dn>=100&&(n===100||R()<.4)){const runs=[];for(const[u,v]of[[1,0],[0,1]])for(let b=1;b<N-1;b++)for(let a=1;a<N-1;a++){const r=[0,1,2].map(k=>[a+u*k,b+v*k]);if(r.every(c=>m[c[1]]?.[c[0]]===' '&&!used.has(K(c))&&!route.has(K(c))&&c[0]+c[1]>5))runs.push(r)}saws.push(...shuf(runs).slice(0,1+Math.floor(diff*2)))}
 /* kırılan ve yaylı duvarlar */
 const inner=[];for(let b=1;b<N-1;b++)for(let a=1;a<N-1;a++)if(m[b][a]==='#')inner.push([a,b]);shuf(inner);
 let ni=0;if(dn>=12)for(let k=0;k<(n===12?4:2);k++){const c=inner[ni++];if(c)m[c[1]][c[0]]='C'}
 if(dn>=45&&(n===45||R()<.4))for(let k=0;k<4+Math.floor(diff*5);k++){const c=inner[ni++];if(c)m[c[1]][c[0]]='B'}
 /* altınlar */
 place2('$',5+Math.floor(R()*5),cells().filter(c=>Math.abs(c[0]-1)+Math.abs(c[1]-1)>1));
 let len=0,at=start;const left=req.slice();while(left.length){const t=bfs(m,at,'X');let bi=0,bl=1e9;left.forEach((c,i)=>{const p=t.path(c);if(p&&p.length<bl){bl=p.length;bi=i}});len+=bl<1e9?bl:N;at=left.splice(bi,1)[0]}
 const extra=decorate();
 const ghost=mode==='hayalet'||mode==='patron';
 return{n,dn,w,mode,layout,N,m,S:start,E,gates,saws,keys,ghost,...extra,limit:mode==='sure'?Math.round(len*1.15+25):0,par:Math.round(len*.55+8),
  news:(n===8?MODES.ikiz:null)||NEWS[n]||Object.values(FEATURES).find(f=>f[2]===n)||(UNLOCK[mode]===n&&n>1?MODES[mode]:n===1?['Yerçekimi Ustası','Parmağınla çarkı döndür, top yuvarlansın. Yeşil çıkışa ulaş.']:null)}
 /* yeni engeller ayrı bir rastgele diziyle eklenir: eski haritaların duvarları değişmez */
 function decorate(){const Q=rng(n*31337+5),pick=a=>a[Math.floor(Q()*a.length)],force=spec?.feature,out={S2:null,movers:[]};
  const free=()=>tree.order.filter(c=>m[c[1]][c[0]]===' '&&!used.has(K(c))&&c[0]+c[1]>3);
  if(twin){const far=free().filter(c=>Math.abs(c[0]-E[0])+Math.abs(c[1]-E[1])>N/2);out.S2=pick(far.length?far:free());used.add(K(out.S2))}
  const want=k=>force===k||FEATURES[k][2]===n||(dn>FEATURES[k][2]&&Q()<(force?0:.22));
  const patch=(ch,len)=>{let c=pick(free());for(let i=0;i<len&&c;i++){m[c[1]][c[0]]=ch;used.add(K(c));c=pick(DIRS.map(([u,v])=>[c[0]+u,c[1]+v]).filter(q=>m[q[1]]?.[q[0]]===' '&&!used.has(K(q))))}};
  const ice=want('buz'),water=want('su');if(ice)for(let i=0;i<(force?4:2);i++)patch('i',3);if(water&&!ice||force==='su')for(let i=0;i<(force?4:2);i++)patch('w',3);
  if(want('miknatis'))for(let i=0;i<(force?3:1+Math.floor(diff*2));i++)patch('M',1);
  if(!twin&&want('ters')){const c=pick(free().filter(c=>!route.has(K(c))||Q()<.3));if(c){m[c[1]][c[0]]='F';used.add(K(c))}}
  if(!twin&&want('kayan')){const pairs=[];for(const c of free())if(!route.has(K(c)))for(const[u,v]of[[1,0],[0,1]]){const d=[c[0]+u,c[1]+v];if(m[d[1]]?.[d[0]]===' '&&!used.has(K(d))&&!route.has(K(d)))pairs.push([c,d])}
   for(let i=0;i<(force?3:2)&&pairs.length;i++){const r=pick(pairs);if(used.has(K(r[0]))||used.has(K(r[1])))continue;used.add(K(r[0]));used.add(K(r[1]));out.movers.push(r)}}
  return out}}
