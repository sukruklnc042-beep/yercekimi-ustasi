'use strict';
/* çizim, ses, kayıt */
const W=360,H=640,cv=document.getElementById('c'),x=cv.getContext('2d');
function resize(){const s=Math.min(innerWidth/W,innerHeight/H),d=Math.min(devicePixelRatio||1,3);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.width=W*s*d;cv.height=H*s*d;x.setTransform(s*d,0,0,s*d,0,0)}
addEventListener('resize',resize);resize();
const TOTAL=1000,KEY='yercekimi-v1';
const S={stars:'',coins:0,ball:0,trail:0,balls:[0],trails:[0],pow:{shield:1,slow:1,magnet:1},sound:true,music:false,sens:1,streak:0,lastGift:'',giftDay:0,daily:'',missions:null,ach:{},stat:{wins:0,coins:0,three:0,deaths:0,bosses:0},chest:0,best:0,seen:{},cur:0,at:0,ui:4,m3:false,nick:'',lbw:null,blocked:[],tilt:false,week:null,albums:{},chests:{},m2:false};
try{const d=JSON.parse(localStorage.getItem(KEY));if(d)for(const k in S)if(d[k]!==undefined)S[k]=d[k]&&typeof S[k]==='object'&&!Array.isArray(S[k])&&S[k]?{...S[k],...d[k]}:d[k]}catch(e){}
const starOf=n=>+(S.stars[n-1]||0);
function setStars(n,v){const a=S.stars.padEnd(n,'0').split('');a[n-1]=Math.max(+a[n-1],v);S.stars=a.join('')}
const totalStars=()=>[...S.stars].reduce((s,c)=>s+ +c,0);
const reached=()=>{let n=1;while(n<TOTAL&&starOf(n))n++;return n};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dayNo=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};

let ac,time=0;
const buzz=ms=>{try{navigator.vibrate?.(ms)}catch(e){}};

function rng(s){s=(Math.abs(s*48271+12345))%2147483646+1;return()=>(s=(s*16807)%2147483647)/2147483647}
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()}
function circ(a,b,r,f){x.beginPath();x.arc(a,b,Math.max(0,r),0,7);x.fillStyle=f;x.fill()}
function ring(a,b,r,f,w=3,from=0,to=7){x.beginPath();x.arc(a,b,Math.max(0,r),from,to);x.strokeStyle=f;x.lineWidth=w;x.stroke()}
function seg(a,b,c,d,f,w=3){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.strokeStyle=f;x.lineWidth=w;x.lineCap='round';x.stroke()}
function poly(pts,f){x.beginPath();for(const[a,b]of pts)x.lineTo(a,b);x.closePath();x.fillStyle=f;x.fill()}
function starShape(a,b,r,f){const p=[];for(let k=0;k<10;k++){const q=-Math.PI/2+k*Math.PI/5,m=k%2?r*.45:r;p.push([a+Math.cos(q)*m,b+Math.sin(q)*m])}poly(p,f)}
function coinIcon(a,b,r){circ(a,b,r,'#f08c00');circ(a,b,r*.78,'#ffd43b');rr(a-r*.14,b-r*.45,r*.28,r*.9,r*.1,'#f08c00')}
function heart(a,b,r,f){circ(a-r*.48,b-r*.2,r*.55,f);circ(a+r*.48,b-r*.2,r*.55,f);poly([[a-r,b],[a,b+r],[a+r,b]],f)}

