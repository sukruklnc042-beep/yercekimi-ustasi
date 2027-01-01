/* Premium kapak: oyunun açılış ekranı ve kapak görselleri aynı kodla çizilir */
function goldText(s,a,b,sz){x.font=`900 ${sz}px system-ui,-apple-system,Segoe UI,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 x.save();x.shadowColor='#000a';x.shadowBlur=sz*.3;x.shadowOffsetY=sz*.12;x.strokeStyle='#3a1c00';x.lineWidth=sz*.14;x.strokeText(s,a,b);x.restore();
 const g=x.createLinearGradient(0,b-sz*.5,0,b+sz*.5);g.addColorStop(0,'#fffbe0');g.addColorStop(.45,'#ffd45e');g.addColorStop(.55,'#c98314');g.addColorStop(1,'#ffe9a0');x.fillStyle=g;x.fillText(s,a,b)}
/* variant: 0 kraliyet moru, 1 okyanus, 2 lav */
function coverScene(w,h,cx,cy,R,variant=0,ball=0){const P=[['#3b1a78','#0a0420','#b47bff','#7df9ff'],['#0b5c8c','#020f24','#38d9ff','#8affc1'],['#8c1f2f','#1c0308','#ff8a3d','#ffd43b']][variant];
 let g=x.createRadialGradient(cx,cy,R*.1,cx,cy,Math.max(w,h));g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
 x.save();x.translate(cx,cy);x.rotate(time*.002);for(let k=0;k<18;k++){x.rotate(Math.PI/9);poly([[0,0],[Math.max(w,h),-R*.09],[Math.max(w,h),R*.09]],'#ffffff09')}x.restore();
 const rnd=rng(77+variant);for(let k=0;k<110;k++){const a=rnd()*w,b=rnd()*h,s=(rnd()*R*.012+.6)*(1+.4*Math.sin(time*.05+k));circ(a,b,s,'#ffffffaa');if(k%13===0){seg(a-s*5,b,a+s*5,b,'#ffffff66',1);seg(a,b-s*5,a,b+s*5,'#ffffff66',1)}}
 x.save();x.shadowColor=P[2];x.shadowBlur=R*.45;circ(cx,cy,R*1.04,P[1]);x.restore();
 g=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);g.addColorStop(0,'#fff3b0');g.addColorStop(.3,'#d99a24');g.addColorStop(.5,'#fff0a8');g.addColorStop(.75,'#9a5f0c');g.addColorStop(1,'#ffdf7a');
 circ(cx,cy,R,g);circ(cx,cy,R*.9,'#5a3606');g=x.createRadialGradient(cx,cy-R*.3,0,cx,cy,R*.9);g.addColorStop(0,P[0]);g.addColorStop(1,'#05020f');circ(cx,cy,R*.875,g);
 for(let k=0;k<20;k++){const a=k*Math.PI/10;circ(cx+Math.cos(a)*R*.95,cy+Math.sin(a)*R*.95,R*.022,'#fffbe0')}
 x.save();x.translate(cx,cy);x.rotate(-.35+Math.sin(time*.015)*.12);
 const bar=(a,b,l,t)=>{x.save();x.shadowColor=P[3];x.shadowBlur=R*.14;rr(a*R,b*R,l*R,t*R,t*R/2,P[3]);x.restore();rr(a*R+R*.03,b*R+R*.012,l*R-R*.06,t*R*.28,t*R*.14,'#ffffffaa')};
 bar(-.62,-.46,.8,.09);bar(-.1,-.14,.72,.09);bar(-.66,.2,.62,.09);bar(.14,.46,.34,.09);bar(-.3,.52,.09,.22);
 for(const[a,b]of[[.34,-.5],[-.48,-.06],[.44,.22]])starShape(a*R,b*R,R*.1,'#ffd93b');
 x.restore();
 const br=R*.21,bx=cx+R*.04,by=cy+R*.2+Math.sin(time*.04)*R*.025;
 for(let k=8;k>0;k--){x.globalAlpha=(9-k)/16;circ(bx-k*br*.42,by-k*br*.34,br*(1-k*.08),'#ffd93b')}x.globalAlpha=1;
 x.save();x.shadowColor='#ffd93b';x.shadowBlur=R*.35;circ(bx,by,br,'#ffb020');x.restore();drawBall(ball,bx,by,br,Math.sin(time*.02)*.25);
 ring(bx,by,br*.9,'#ffffff55',br*.07,3.6,4.7)}
function badge(s,a,b,sz){x.font=`800 ${sz}px system-ui,sans-serif`;const w=x.measureText(s).width+sz*2;rr(a-w/2,b-sz,w,sz*2,sz,'#00000088');x.strokeStyle='#ffd45e';x.lineWidth=Math.max(1,sz*.12);x.beginPath();x.roundRect(a-w/2,b-sz,w,sz*2,sz);x.stroke();txt(s,a,b+1,sz,'#ffe9a0')}
/* yatay, kare ve dikey kapak */
function drawCover(w,h,variant){if(w>h){coverScene(w,h,w*.73,h*.5,h*.4,variant);goldText('YERÇEKİMİ',w*.29,h*.34,w*.077);goldText('USTASI',w*.29,h*.52,w*.094);badge('1000 BÖLÜM · 39 TOP',w*.29,h*.72,w*.023)}
 else{const tall=h>w*1.3;coverScene(w,h,w*.5,h*(tall?.52:.61),w*(tall?.4:.27),variant);goldText('YERÇEKİMİ',w*.5,h*(tall?.11:.12),w*(tall?.135:.125));goldText('USTASI',w*.5,h*(tall?.195:.268),w*(tall?.165:.15));badge('1000 BÖLÜM',w*.5,h*(tall?.84:.935),w*.038);if(tall)txt('Dünyayı çevir, topu kurtar',w*.5,h*.9,w*.05,'#fff')}}
