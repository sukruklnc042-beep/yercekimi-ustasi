/* Telefonu eğerek oynama: yana yatırdıkça çark o yöne döner */
const tilt={raw:null,zero:null,seen:0};
addEventListener('deviceorientation',e=>{if(e.gamma===null||e.gamma===undefined)return;const a=screen_angle();tilt.raw=a===90?e.beta:a===270||a===-90?-e.beta:e.gamma;tilt.seen=Date.now()});
const screen_angle=()=>window.screen?.orientation?.angle??window.orientation??0;
/* dokunuştan çağrılır: izin ister, bir saniye veri gelmezse kullanılamaz sayar */
async function enableTilt(){const fail=()=>{S.tilt=false;persist();say('Eğme bu ekranda çalışmıyor');say('Telefonun tarayıcısından aç')};
 try{if(window.DeviceOrientationEvent?.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')return fail()}
  const perm=await window.claude?.use?.('permissions');if(perm){S.tilt=true;persist();await perm.request(['motion'])}}catch(e){return fail()}
 S.tilt=true;persist();tilt.zero=null;const t0=Date.now();setTimeout(()=>{if(tilt.seen<t0)fail();else say('Eğme açık')},1200)}
/* çarkın bu karede döneceği açı */
function tiltStep(){if(!S.tilt||tilt.raw===null||Date.now()-tilt.seen>800)return 0;if(tilt.zero===null)tilt.zero=Math.max(-20,Math.min(20,tilt.raw));
 let g=tilt.raw-tilt.zero;g=Math.sign(g)*Math.max(0,Math.abs(g)-4);return Math.max(-.07,Math.min(.07,g*.0019))*S.sens}
