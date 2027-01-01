/* Her tasarımın kendi sesi ve ezgisi: hepsi kodla üretilir */
function tone(f,d,type,v,slide=0,at=0){try{ac=ac||new AudioContext();ac.resume();const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
/* efekt tınısı: [dalga, perde, süre, ses] */
const VOICE={seker:['square',1.12,1,.55],baski:['triangle',.84,1.6,1],hamur:['sine',.92,1.4,1.2],korsan:['triangle',.7,1.2,1.1],sehir:['sine',1,1.6,1.2]};
function beep(f,d=.09,type='sine',v=.1,slide=0){if(!S.sound)return;const q=VOICE[th().id];
 if(type==='sawtooth')return tone(f,d,type,v*.8,slide);tone(f*q[1],d*q[2],q[0],v*q[3],slide*q[1])}
/* nota: yarım ses (A4=0), '.' sus. step: vuruş süresi (kare) */
const SONGS={
sehir:{step:21,lead:'sine',v:.05,bass:[-21,-14,-17,-19],notes:'7 . . 10 . . 14 . 12 . . . 10 . . . 3 . . 7 . . 12 . 10 . . . . . . .'},
seker:{step:11,lead:'square',v:.018,bass:[-21,-16,-14,-19],notes:'3 7 10 7 12 . 10 . 8 12 15 12 10 . . . 5 8 12 8 14 . 12 . 10 7 5 7 3 . . .'},
baski:{step:19,lead:'triangle',v:.05,bass:[-24,-17,-23,-17],notes:'0 . 1 5 . . 7 . 8 . 7 . 5 . . . 12 . 8 7 . . 5 . 1 . 0 . . . . .'},
hamur:{step:14,lead:'sine',v:.055,bass:[-21,-19,-16,-14],notes:'3 . 7 . 10 7 . . 5 . 8 . 12 . . . 10 . 7 . 3 5 7 . 5 . 2 . 3 . . .'},
korsan:{step:10,lead:'triangle',v:.045,bass:[-24,-24,-26,-29],notes:'0 . 0 0 . 0 0 . 5 3 . 2 0 . 0 2 . 3 3 . 5 2 . . 0 . -2 0 . . . .'}};
let beat=0,songId='';
function musicTick(){if(!S.music||!ac)return;const id=th().id,q=SONGS[id];if(id!==songId){songId=id;beat=0}if(time%q.step)return;
 const n=q.notes.split(' '),k=beat%n.length,freq=s=>440*2**(s/12);
 if(n[k]!=='.')tone(freq(+n[k]),q.step/60*1.8,q.lead,q.v);
 if(k%8===0)tone(freq(q.bass[(k/8)%4]),q.step/60*6,'triangle',.05);
 if(k%4===2)tone(freq(q.bass[Math.floor(k/8)%4]+19),q.step/60,'sine',.02);
 beat++}
