/* 오버드라이브 아마다 v24.1
   1) 새 보스 2기 · 중간 보스 2기 시그니처 공격
      등불 「꺼지지 않는 등불」 · 북극성 「닫히는 빙벽」 · 닻 「닻 내림」 · 서리 「쇄빙 돌진」
   2) 선택 게이트 패널 자체를 스테이지 계열별로 다르게 (모양 · 무늬 · 장식 11종)
   3) 스토리 14~17장 — 관문 너머
   4) 메인 화면 호위기가 기함 날개와 겹치지 않도록 편대 간격을 기체 크기에 맞춤 */
'use strict';
/* ================= 1. 시그니처 ================= */
const V241={walls:[]};
function v241Hit(x,y,r,dmg){try{if(window.AUD&&AUD.on&&AUD.imp)AUD.imp.push([x,y,r]);}catch(e){}if(P.alive&&Math.hypot(P.x-x,P.y-y)<r)hurt(dmg);ring(x,y,0,r*1.1,0xff9a40,.35);for(let i=0;i<4;i++)sparks.spawn(x+rnd(-r,r)*.6,y+rnd(-r,r)*.6,0,rnd(-4,4),rnd(-4,4),rnd(-2,4),1.6,.9,.4,.35,.6,1);}
const v241Aud=(x,y,hw,hh)=>{try{if(window.AUD&&AUD.on&&AUD.rect)AUD.rect.push([x,y,hw,hh]);}catch(e){}};
SIG.lantern={name:'꺼지지 않는 등불',tell:'어둠이 내린다 — 등불이 비추는 자리만 안전하다',col:0xffc070,css:'#ffd08a',
 run(b,d,ph){const N=ph?6:4,gp=1.3/sgDF(),tl=1/sgDF();
  if(b.n===0){b.n=1;b.lx=clamp(P.x,-6,6);b.ly=clamp(P.y,BYL+2.2,BYH-2.2);b.p0=rnd(0,TAU);sgDark(.55);
   b.lamp=sgTmp(glow(0xffd890,8.5,.5,true),99);b.lr=sgTmp(sgRingMesh(2.5,0xffe6b0,.5,.06),99);b.lc=sgTmp(glow(0xfff4d8,2.2,.9,true),99);}
  const L=t=>[clamp(b.lx+(Math.sin(t*.55+b.p0)-Math.sin(b.p0))*5.2,-8,8),clamp(b.ly+(Math.sin(t*.8+b.p0*2)-Math.sin(b.p0*2))*1.7,BYL+1.6,BYH-1.6)];
  const[cx,cy]=L(b.ct);if(b.lamp){b.lamp.position.set(cx,cy,-.4);b.lr.position.set(cx,cy,-.1);b.lr.rotation.z+=d*.8;b.lc.position.set(cx,cy+2.9,-.2);b.lamp.material.opacity=.42+.1*Math.sin(clock*5);}
  for(let k=0;k<N;k++)sgAt(b,.8+k*gp,()=>{const[px,py]=L(b.ct+tl);const lk=SFX.lockon;SFX.lockon=()=>{};try{
   for(let i=0;i<8;i++)for(let j=0;j<4;j++){const x=-9.8+i*2.8,y=BYL+.6+j*2.8;if(Math.hypot(x-px,y-py)<3.75)continue;teleCircle(x,y,2,tl,t=>v241Hit(t.x,t.y,2,22),null,0xff9a40);}}finally{SFX.lockon=lk;}
   try{SFX.lockon&&SFX.lockon(Math.min(tl,2));}catch(e){}setTimeout(()=>{if(boss===b){shake(.5);try{SFX.boom&&SFX.boom(.6);}catch(e){}}},tl*1000);});
  const end=.8+N*gp+tl;if(b.ct>end&&!b.sq.e){b.sq.e=1;sgDark(0);const w=b.core.wp,n=Math.round((ph?18:12)*sgDN());for(let i=0;i<n;i++){const a=i/n*TAU;fireEB(w.x,w.y,w.z,Math.cos(a)*5.5,Math.sin(a)*4.2,17,'f');}}
  return b.ct>end+.9;}};
SIG.polaris={name:'닫히는 빙벽',tell:'빙벽이 양쪽에서 밀려온다 — 빛이 새는 틈으로 들어가라',col:0x9fe8ff,css:'#aeeaff',
 run(b,d,ph){const N=ph?4:3,gp=2.05/sgDF(),tl=1.3/sgDF(),hw=ph?1.95:2.25;
  if(b.n===0){b.n=1;b.gx=clamp(P.x,-6,6);b.wl=[];}
  for(let k=0;k<N;k++)sgAt(b,.5+k*gp,()=>{if(k>0){const s=Math.random()<.5?-1:1,dd=rnd(3.6,5.4);let nx=b.gx+s*dd;if(Math.abs(nx)>7)nx=b.gx-s*dd;b.gx=clamp(nx,-7,7);}
   const gx=b.gx,life=tl+1.05,W=24;const mk=s=>{const m=sgTmp(new THREE.Mesh(iceGeo(W,13.5,3.4,k*7+s+11),ICE_WALL),life);const tx=gx+s*(hw+W/2);m.position.set(tx+s*27,1.1,0);return{m,tx,x0:tx+s*27};};
   const lt=sgTmp(glow(0xcff6ff,1,.42,true),life);lt.scale.set(hw*2.3,15,1);lt.position.set(gx,1.1,-.6);
   b.wl.push({a:mk(-1),c:mk(1),t:0,tl,gx,hw,hit:false,lt});SFX.charge&&SFX.charge(1,0,.04);});
  for(const w of b.wl){w.t+=d;const p=Math.min(1,w.t/w.tl),e=p*p*p,out=clamp((w.t-w.tl-.45)/.5,0,1);
   for(const q of[w.a,w.c])q.m.position.x=q.x0+(q.tx-q.x0)*e+(q.x0-q.tx)*out*out;
   w.lt.material.opacity=.3+.16*Math.sin(clock*9);
   if(p>=1&&!w.hit){w.hit=true;shake(.7);try{SFX.boom&&SFX.boom(.8);}catch(e){}
    v241Aud(w.gx-w.hw-12,1.1,12,8);v241Aud(w.gx+w.hw+12,1.1,12,8);
    if(P.alive&&Math.abs(P.x-w.gx)>w.hw-.3)hurt(24);
    for(const s of[-1,1])for(let i=0;i<14;i++)sparks.spawn(w.gx+s*w.hw,rnd(BYL,BYH),0,-s*rnd(2,9),rnd(-5,5),rnd(-3,6),.8,1.3,1.6,.5,.9,1.2);}}
  return b.ct>.5+N*gp+.5;}};
for(const k of['lantern','polaris']){const s=SIG[k];PAT['sig_'+k]=function(b,d,ph){if(b.n===0)b.sq={};b.ct+=d;return s.run(b,d,ph);};WNAME['sig_'+k]=s.name;
 try{const def=SPECIAL_BOSSES[k];if(def&&!def.sub.includes(s.name))def.sub='★ '+s.name+' · '+def.sub;}catch(e){}}
MSIG.anchor={name:'닻 내림',trait:'중력 예인',tell:'닻이 떨어진 자리로 탄이 빨려 든다 — 고리의 틈으로 빠져나가라',col:0xff9a40,css:'#ffb060',
 run(b,d,ph){const R=ph?3:2;if(b.n===0){b.n=1;b.ax=clamp(P.x,-6,6);b.ay=clamp(P.y,BYL+2,BYH-2);}
  sgAt(b,.3,()=>{teleCircle(b.ax,b.ay,2.2,1/sgDF(),t=>{impactAt(t.x,t.y,2.2,22);ring(t.x,t.y,0,7,0xff9a40,.7);},null,0xff9a40);});
  if(P.alive&&b.ct>1.3&&b.ct<1.5+R*.95+1.4){const dx=b.ax-P.x;if(Math.abs(dx)>.4)P.x=clamp(P.x+Math.sign(dx)*2.2*d,-BX,BX);}
  for(let r=0;r<R;r++)sgAt(b,1.5+r*.95,()=>{const n=18,g0=rnd(0,TAU),Rr=11.5,sp=5.6;for(let q=0;q<n;q++){if(q<3)continue;const a=g0+q/n*TAU;sgB(b.ax+Math.cos(a)*Rr,b.ay+Math.sin(a)*Rr*.8,0,-Math.cos(a)*sp,-Math.sin(a)*sp*.8,0,'e',1.85);}ring(b.ax,b.ay,0,9,0xff9a40,.5);});
  return b.ct>1.5+R*.95+2.2;}};
MSIG.frost={name:'쇄빙 돌진',trait:'쇄빙 충각',tell:'얼음을 가르는 돌진선 — 선을 벗어난 뒤 흩어지는 파편을 피하라',col:0x9fe8ff,css:'#aeeaff',
 run(b,d,ph){const N=ph?3:2,gp=1.5/sgDF();if(b.n===0)b.n=1;for(let k=0;k<N;k++)sgAt(b,.4+k*gp,()=>{const y=clamp(P.y,BYL+.6,BYH-.6),tl=.85/sgDF();beamLine(b.core.wp,0,y,0,{tele:tl,fire:.3,w:1.05,color:0x9fe8ff,dmg:22,len:30});
   setTimeout(()=>{if(mid!==b)return;for(let x=-9;x<=9.1;x+=2.25)for(const s of[-1,1])sgB(x+rnd(-.3,.3),y+s*1.2,0,rnd(-.5,.5),s*rnd(1.6,3),0,'v',2.3);},(tl+.32)*1000);});
  return b.ct>.4+N*gp+1.6;}};
for(const k of['anchor','frost']){const s=MSIG[k];PAT['msig_'+k]=function(b,d,ph){if(b.n===0)b.sq={};b.ct+=d;return s.run(b,d,ph);};WNAME['msig_'+k]=s.name;}
/* ================= 2. 스테이지별 선택 게이트 패널 ================= */
const gtStyle=()=>{const k=v24Key();return k==='aurora'?'ice':k==='horizon'?'void':(GT_STYLE[(typeof CM_GRP!=='undefined'&&CM_GRP[k])||'space']||'space');};
function gtSkin(s){const st=s.gst||(s.gst=gtStyle()),g=s.ctx,W=256,H=212;let sd=s.gsd||(s.gsd=1+Math.floor(Math.random()*9973));const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 const cut=f=>{g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';f();g.restore();},keep=f=>{g.save();g.globalCompositeOperation='destination-in';g.fillStyle='#000';f();g.restore();},
  under=f=>{g.save();g.globalCompositeOperation='destination-over';f();g.restore();},rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
 let round=false;g.save();g.shadowBlur=0;g.textAlign='left';
 if(st==='fort'){for(const y of[0,H-15]){g.fillStyle='#14161c';g.fillRect(0,y,W,15);g.save();g.beginPath();g.rect(0,y,W,15);g.clip();g.fillStyle='#ffb020';for(let x=-20;x<W+20;x+=22){g.beginPath();g.moveTo(x,y+15);g.lineTo(x+11,y+15);g.lineTo(x+26,y);g.lineTo(x+15,y);g.fill();}g.restore();}
  g.fillStyle='rgba(20,24,32,.85)';g.fillRect(0,15,7,H-30);g.fillRect(W-7,15,7,H-30);g.fillStyle='#c8d2e0';for(const x of[3.5,W-3.5])for(let y=30;y<H-20;y+=27){g.beginPath();g.arc(x,y,2,0,TAU);g.fill();}}
 else if(st==='neon'){cut(()=>{for(const[x,y,a,b]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+a*26,y);g.lineTo(x,y+b*26);g.fill();}});
  under(()=>{g.strokeStyle='rgba(255,60,210,.22)';g.lineWidth=1;for(let x=16;x<W;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}});
  const P2=(i,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.shadowColor=c;g.shadowBlur=10;g.beginPath();g.moveTo(26+i,i);g.lineTo(W-26-i,i);g.lineTo(W-i,26+i);g.lineTo(W-i,H-26-i);g.lineTo(W-26-i,H-i);g.lineTo(26+i,H-i);g.lineTo(i,H-26-i);g.lineTo(i,26+i);g.closePath();g.stroke();};P2(3,'#ff3ad0',3);P2(10,'#30e8ff',1.5);
  g.shadowBlur=0;g.fillStyle='#ffd040';for(let i=0;i<5;i++)g.fillRect(40+i*10,H-22,6,3);g.fillStyle='#30e8ff';for(let i=0;i<3;i++)g.fillRect(W-70+i*10,19,6,3);}
 else if(st==='bio'){round=true;keep(()=>{rr(4,4,W-8,H-8,54);g.fill();});g.lineCap='round';for(const[x,y,a,b]of[[8,8,1,1],[W-8,8,-1,1],[8,H-8,1,-1],[W-8,H-8,-1,-1]]){for(let v=0;v<3;v++){g.strokeStyle=`rgba(${90+v*30},255,${150+v*20},${.75-v*.15})`;g.lineWidth=5-v*1.5;g.beginPath();g.moveTo(x,y+b*(20+v*16));g.bezierCurveTo(x+a*(20+rn()*20),y+b*(40+v*12),x+a*(30+v*14),y+b*(8+rn()*14),x+a*(64+v*18+rn()*14),y+b*(6+v*5));g.stroke();}}
  for(let i=0;i<16;i++){const e=rn()<.5,x=e?(rn()<.5?14+rn()*22:W-36+rn()*22):20+rn()*(W-40),y=e?20+rn()*(H-40):(rn()<.5?10+rn()*16:H-26+rn()*16),r=1.5+rn()*3;g.fillStyle='rgba(170,255,200,.85)';g.shadowColor='#7dffb0';g.shadowBlur=8;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
  g.shadowBlur=0;g.strokeStyle='rgba(125,255,176,.8)';g.lineWidth=3;rr(6,6,W-12,H-12,52);g.stroke();}
 else if(st==='prism'){cut(()=>{for(const[x,y,a,b]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+a*46,y);g.lineTo(x,y+b*46);g.fill();}});
  for(const[x,y,a,b]of[[46,0,1,1],[W-46,0,-1,1],[46,H,1,-1],[W-46,H,-1,-1]]){const gr=g.createLinearGradient(x,y,x-a*46,y+b*46);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(216,160,255,.15)');g.fillStyle=gr;g.beginPath();g.moveTo(x,y);g.lineTo(x+a*30,y+b*0);g.lineTo(x-a*46+a*8,y+b*46+b*22);g.lineTo(x-a*46,y+b*46);g.fill();}
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.2;for(let i=0;i<4;i++){const x=40+rn()*150;g.beginPath();g.moveTo(x,6);g.lineTo(x+34,H-6);g.stroke();}
  g.fillStyle='rgba(240,220,255,.9)';for(const[x,y]of[[W/2,5],[W/2,H-5],[5,H/2],[W-5,H/2]]){g.beginPath();g.moveTo(x,y-7);g.lineTo(x+7,y);g.lineTo(x,y+7);g.lineTo(x-7,y);g.fill();}}
 else if(st==='ice'){cut(()=>{g.beginPath();g.moveTo(0,H);let x=0;while(x<W){const w=10+rn()*16,h=6+rn()*20;g.lineTo(x+w/2,H-h);g.lineTo(x+w,H);x+=w;}g.fill();});
  let x=0;while(x<W){const w=8+rn()*14,h=10+rn()*28;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(240,252,255,.95)');gr.addColorStop(1,'rgba(150,220,255,.2)');g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w/2,h);g.fill();x+=w;}
  g.strokeStyle='rgba(230,248,255,.8)';g.lineWidth=1.4;for(const[cx,cy]of[[22,H-40],[W-22,H-40],[20,64],[W-20,64]]){for(let a=0;a<6;a++){const an=a/6*TAU,r=13;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(cx+Math.cos(an)*r*.6,cy+Math.sin(an)*r*.6);g.lineTo(cx+Math.cos(an+s*.6)*r*.95,cy+Math.sin(an+s*.6)*r*.95);g.stroke();}}}
  under(()=>{g.fillStyle='rgba(200,240,255,.12)';for(let i=0;i<5;i++){g.beginPath();const x0=rn()*W;g.moveTo(x0,0);g.lineTo(x0+40,0);g.lineTo(x0-30,H);g.lineTo(x0-60,H);g.fill();}});}
 else if(st==='rock'){cut(()=>{for(let e=0;e<4;e++){let t=0;const L=e<2?W:H;g.beginPath();const pt=(t,dp)=>e===0?[t,dp]:e===1?[t,H-dp]:e===2?[dp,t]:[W-dp,t];let p=pt(0,0);g.moveTo(p[0],p[1]);while(t<L){t+=10+rn()*22;p=pt(Math.min(t,L),rn()*11);g.lineTo(p[0],p[1]);}p=pt(L,0);g.lineTo(p[0],p[1]);g.fill();}});
  g.strokeStyle='rgba(40,26,16,.8)';g.lineWidth=2;for(let i=0;i<5;i++){let x=rn()<.5?rn()*46:W-rn()*46,y=rn()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(rn()-.5)*26;y+=(rn()-.5)*30;g.lineTo(x,y);}g.stroke();}
  g.fillStyle='rgba(224,170,110,.55)';for(let i=0;i<22;i++){const e=rn()<.5;g.fillRect(e?rn()*W:(rn()<.5?rn()*16:W-rn()*16),e?(rn()<.5?rn()*14:H-rn()*14):rn()*H,2+rn()*4,2+rn()*3);}}
 else if(st==='speed'){cut(()=>{for(const[x,a]of[[0,1],[W,-1]]){g.beginPath();g.moveTo(x,0);g.lineTo(x+a*22,0);g.lineTo(x,H/2);g.lineTo(x+a*22,H);g.lineTo(x,H);g.fill();}});
  g.fillStyle='rgba(255,255,255,.85)';for(const y of[14,H-14])for(let i=0;i<9;i++){const x=44+i*20;g.globalAlpha=.3+.07*i;g.beginPath();g.moveTo(x,y-7);g.lineTo(x+8,y-7);g.lineTo(x+14,y);g.lineTo(x+8,y+7);g.lineTo(x,y+7);g.lineTo(x+6,y);g.fill();}g.globalAlpha=1;
  under(()=>{g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;for(let i=0;i<14;i++){const y=30+rn()*(H-60),x=rn()*W;g.beginPath();g.moveTo(x,y);g.lineTo(x+30+rn()*70,y);g.stroke();}});}
 else if(st==='void'){round=true;keep(()=>{g.beginPath();g.ellipse(W/2,H/2,W/2-4,H/2-4,0,0,TAU);g.fill();});
  under(()=>{const gr=g.createRadialGradient(W/2,H/2,20,W/2,H/2,130);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.7,'rgba(60,20,4,.35)');gr.addColorStop(1,'rgba(255,140,40,.2)');g.fillStyle=gr;g.fillRect(0,0,W,H);});
  for(let i=0;i<3;i++){g.strokeStyle=`rgba(255,${150+i*30},${60+i*40},${.9-i*.25})`;g.lineWidth=4-i;g.shadowColor='#ff8a30';g.shadowBlur=12;const a0=rn()*TAU;g.beginPath();g.ellipse(W/2,H/2,W/2-7-i*9,H/2-7-i*9,0,a0,a0+TAU*(.55+rn()*.3));g.stroke();}}
 else if(st==='deep'){round=true;keep(()=>{rr(4,4,W-8,H-8,30);g.fill();});g.strokeStyle='rgba(120,230,255,.7)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();for(let x=0;x<=W;x+=6){const y=H-12-k*9+Math.sin(x*.07+k*1.7+sd)*4;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  for(let i=0;i<18;i++){const l=rn()<.5,x=l?8+rn()*26:W-34+rn()*26,y=14+rn()*(H-50),r=2+rn()*5;g.strokeStyle='rgba(200,245,255,.8)';g.lineWidth=1.3;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(x-r*.35,y-r*.35,r*.22,0,TAU);g.fill();}
  g.strokeStyle='rgba(120,230,255,.75)';g.lineWidth=3;rr(6,6,W-12,H-12,28);g.stroke();}
 else if(st==='storm'){for(const x0 of[18,W-18]){g.strokeStyle='rgba(255,246,190,.95)';g.shadowColor='#ffe060';g.shadowBlur=12;g.lineWidth=2.6;g.beginPath();let x=x0,y=4;g.moveTo(x,y);while(y<H-6){y+=12+rn()*18;x=x0+(rn()-.5)*24;g.lineTo(x,Math.min(y,H-4));}g.stroke();}
  g.shadowBlur=0;under(()=>{g.fillStyle='rgba(30,34,52,.5)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(i*32,6+rn()*10,30,14+rn()*8,0,0,TAU);g.fill();}});
  g.fillStyle='rgba(255,240,170,.8)';g.fillRect(36,H-8,W-72,2);}
 else{g.strokeStyle='rgba(235,245,255,.8)';g.lineWidth=2.5;for(const[x,y,a,b]of[[6,6,1,1],[W-6,6,-1,1],[6,H-6,1,-1],[W-6,H-6,-1,-1]]){g.beginPath();g.moveTo(x+a*30,y);g.lineTo(x,y);g.lineTo(x,y+b*30);g.stroke();}
  g.fillStyle='rgba(235,245,255,.55)';for(let i=0;i<9;i++){g.fillRect(64+i*16,7,i%4?1.5:3,i%4?5:9);g.fillRect(64+i*16,H-(i%4?12:16),i%4?1.5:3,i%4?5:9);}}
 g.restore();if(s.frame)for(const f of s.frame)f.visible=!round;s.tex.needsUpdate=true;}
{const _dg=drawGate;drawGate=function(s){const r=_dg.apply(this,arguments);try{if(s&&s.ctx)gtSkin(s);}catch(e){}return r;};}
/* ================= 3. 스토리 14~17장 — 관문 너머 ================= */
CM_FLAGS.push(
{k:'f14',t:['메아리','The Echo'],
 L:[['sera','alert',['점호가 다시 시작됐어요. 「등불」은 꺼졌는데요. …발신원이 관문 안쪽이에요.','The roll call has started again. But Lantern is dark. ...The source is inside the Gate.']],
    ['aria','worry',['4,012번째 이름 뒤에 침묵이 없습니다. 이름이 하나 더 있습니다. 사령관님의 이름입니다.','There is no silence after the 4,012th name. There is one more. It is yours, Commander.']],
    ['raven','command',['31년 동안 듣고 배운 거다. 아무도 대답하지 마라.','It listened for thirty-one years and learned. No one answers it.']]],
 g:['점호는 「등불」의 목소리 그대로였다. 높낮이도, 이름 사이의 간격도 같았다. 다른 것은 하나뿐이었다. 4,012번째 이름 뒤, 11초의 침묵이 있어야 할 자리에 4,013번째 이름이 들어 있었다. 문을 닫은 소위의 이름이었다. 세라는 수신기를 끄지 않았다. 끄면 그것이 어디까지 배웠는지 알 길이 없기 때문이다.',
    'The roll call was Lantern\'s voice exactly. The pitch, the pause between names, all of it. Only one thing was different. After the 4,012th name, where eleven seconds of silence belonged, there was a 4,013th. It was the name of the ensign who closed the door. Sera did not switch off the receiver. If she did, no one would know how much it had learned.']},
{k:'f15',t:['제독의 필체','The Admiral\'s Hand'],
 L:[['luna','surprise',['「등불」이 꺼지기 전에 좌표를 하나 남겼어요! 얼음 위성 밑에 제1함대 보급 요새가 묻혀 있대요. 이름은 「북극성」이에요.','Lantern left one coordinate before she went dark! A First Fleet supply fortress is buried under an ice moon. Her name is Polaris.']],
    ['sera','focus',['요새 보관소에 봉인 문서가 한 건 있어요. 수신인은 "교대자에게". 제독이 직접 쓴 거예요.','There is one sealed document in her archive. Addressed "To my relief." The admiral wrote it by hand.']],
    ['raven','resolve',['…찾으러 간다. 그 편지는 31년 늦게 도착한 내 몫이다.','...We go and get it. That letter is mine, thirty-one years late.']]],
 g:['관문은 안쪽에서만 잠긴다. 바깥에서 할 수 있는 일은 닫는 것, 그리고 닫은 사람의 이름으로 봉하는 것뿐이다. 31년 전 열아홉 살 소위는 규정대로 자기 이름으로 문을 봉했다. 제독은 그 봉인이 무엇 앞에서 약한지 알고 있었고, 그래서 떠나기 전에 편지 두 장을 얼음 밑에 묻어 두었다. 오로라 아래 빙하는 31년 동안 한 번도 녹지 않았다. 「북극성」은 그 밑에서 불을 끈 채 기다리고 있었다.',
    'The Gate locks only from inside. From outside you can only close it, and seal it with the name of the one who closed it. Thirty-one years ago a nineteen-year-old ensign sealed it with his own name, as regulations required. The admiral knew what that seal was weak against, and before leaving he buried two letters under the ice. Beneath the aurora, the glacier has not thawed once in thirty-one years. Polaris waited under it with her lights out.']},
{k:'f16',t:['북극성','Polaris'],
 L:[['sera','alert',['「북극성」이 깨어났어요. "보관소는 교대 지휘관에게만 열린다. 자격을 증명하라."','Polaris is awake. "The archive opens only to the relieving commander. Prove your standing."']],
    ['aria','focus',['이 진형은 교범에 없는 장입니다. 제독이 8장을 이곳에만 남겼습니다. 조종사님, 이것은 공격이 아니라 시험입니다.','This formation is in no manual. The admiral left chapter eight only here. Pilot, this is not an attack. It is an examination.']],
    ['raven','command',['시험이라면 받아 주지. 답은 전투로 써라.','An examination, then. We answer it in combat.']]],
 g:['교범 제7장의 제목은 「후퇴 없는 방어선」이었다. 삭제되지 않은 제8장이 있었다는 것은 아무도 몰랐다. 제목은 「교대」. 방어선을 넘겨받을 사람이 그럴 만한 사람인지 가리는 법이 적혀 있었다. 「북극성」은 31년 동안 단 한 명의 수험자를 기다렸다. 얼음이 갈라지고, 요새가 포문을 열었다.',
    'Chapter seven of the manual was titled "A Line Without Retreat." No one knew there was a chapter eight that had never been deleted. Its title was "Relief." It set out how to judge whether the one taking over the line is fit to hold it. For thirty-one years Polaris had waited for a single candidate. The ice split, and the fortress opened her gun ports.']},
{k:'f17',t:['교대자에게','To My Relief'],
 L:[['sera','focus',['봉인이 풀렸어요. 읽을게요. "문은 안쪽에서만 잠긴다. 우리는 잠그러 들어간다. 교대자는 따라 들어오지 말고, 문 앞에 등불을 켜 두어라."','The seal is open. I will read it. "The door locks only from within. We are going in to lock it. Do not follow us. Keep a lantern lit before the door."']],
    ['luna','worry',['그러니까… 그분들은 길을 잃은 게 아니네요. 31년 동안 안에서 문고리를 붙잡고 있었던 거예요.','So... they were never lost. For thirty-one years they have been holding the handle from the inside.']],
    ['raven','resolve',['전 함대에 알려라. 오늘부터 점호는 제7함대가 부른다. 첫 이름부터.','All ships. From today the Seventh Fleet calls the roll. From the first name.']],
    ['aria','surprise',['사령관님. 11초가 지났습니다. …응답이 있습니다. 관문 안쪽에서, 한 명이 대답했습니다.','Commander. Eleven seconds have passed. ...There is a reply. From inside the Gate, one voice has answered.']]],
 g:['레이븐은 편지를 두 번 읽었다. 그리고 31년 만에 처음으로 4,012개의 이름을 소리 내어 불렀다. 살아 있는 목소리로 부르는 점호가 관문을 넘어가자, 흉내 내던 메아리가 먼저 조용해졌다. 마지막 이름 뒤에 11초가 흘렀다. 그리고 누군가 대답했다. 메아리가 아니었다. 숨이 섞인, 아주 지친 사람의 목소리였다. "…현재 위치. 이상 없음." — 다음 장에서 계속',
    'Raven read the letter twice. Then, for the first time in thirty-one years, he called the 4,012 names aloud. When a roll call in a living voice crossed the Gate, the echo that had been imitating it fell silent first. Eleven seconds passed after the last name. Then someone answered. It was not the echo. It was a voice with breath in it, the voice of someone very tired. "...Holding position. Nothing to report." — To be continued']});
for(const F of CM_FLAGS){if(!F.who){F.who=F.L[0][0];F.ex=F.L[0][1];F.x=F.L[0][2];}}
{const _st=cmStory;cmStory=function(ev){try{const f=cmSave().flags,k=v24Key();
   if(ev==='stage'&&k&&k!=='horizon'&&f.f13&&!f.f14)return void setTimeout(()=>{if(state==='play'&&!boss)cmFlag('f14');},9500);
   if(ev==='stage'&&k==='aurora'&&f.f14&&!f.f15)return void setTimeout(()=>{if(state==='play'&&!boss)cmFlag('f15');},9500);
   if(ev==='boss'&&boss&&boss.def.key==='polaris'&&f.f15&&!f.f16)return void setTimeout(()=>{if(boss)cmFlag('f16');},8500);
   if(ev==='bosskill'&&k==='aurora'&&f.f16&&!f.f17)return void cmFlag('f17');}catch(e){}return _st.apply(this,arguments);};}
/* ================= 4. 메인 화면 편대 간격 ================= */
{const TS={m:null,frame:null};
 const half=(o)=>{const r=o.rotation.clone(),p=o.position.clone();o.rotation.set(0,0,0);o.position.set(0,0,0);o.updateMatrixWorld(true);let hx=0,z0=0,z1=0;const v=new THREE.Vector3();const inv=new THREE.Matrix4();try{inv.copy(o.parent?o.parent.matrixWorld:new THREE.Matrix4()).invert();}catch(e){}
  o.traverse(c=>{if(!c.isMesh||!c.geometry||c.visible===false)return;const m=c.material;if(m&&(m.blending===THREE.AdditiveBlending||m.transparent&&m.opacity<.5))return;if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();const bb=c.geometry.boundingBox;
   for(let i=0;i<8;i++){v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(c.matrixWorld).applyMatrix4(inv);hx=Math.max(hx,Math.abs(v.x));z0=Math.min(z0,v.z);z1=Math.max(z1,v.z);}});
  o.rotation.copy(r);o.position.copy(p);o.updateMatrixWorld(true);return{hx,z0,z1};};
 const fit=()=>{if(!P.model||!tEsc.length)return;const a=half(P.model),e=half(tEsc[0]);const px=clamp(a.hx,3,14),ex=clamp(e.hx,2.5,8),pz=clamp(a.z1,2,10),ez=clamp(-e.z0,2,8),el=clamp(e.z1-e.z0,4,14);
  const x1=px+ex+2.4,z1=pz+ez+1.6,x2=x1+ex*2+2.2,z2=z1+el+2;const S=[[-x1,-1,z1,.55],[x1,-1,z1,.55],[-x2,-2,z2,1.1],[x2,-2,z2,1.1]];
  tEsc.forEach((m,i)=>{const s=m.userData.slot;if(s&&S[i]){s[0]=S[i][0];s[1]=S[i][1];s[2]=S[i][2];s[3]=S[i][3];}});V241.slots=S;V241.px=px;};
 const _tt=titleTick;titleTick=function(rd){try{if(P.model&&(TS.m!==P.model||TS.frame!==save.frame)){TS.m=P.model;TS.frame=save.frame;fit();}}catch(e){}
  const r=_tt.apply(this,arguments);
  /* 간격이 좁아지는 호흡은 없애고(넓어지기만), 선회 시차로 생기는 옆 쏠림은 바깥쪽으로만 허용 */
  try{const t=clock,br=Math.sin(t*.16),q=P.grp.position;for(const m of tEsc){const s=m.userData.slot;if(!s)continue;const sg=Math.sign(s[0])||1,want=Math.abs(s[0])*(1+Math.max(0,br)*.12);const dx=(m.position.x-q.x)*sg;if(dx<want)m.position.x=q.x+sg*want;}}catch(e){}
  return r;};}
window.__armada.v241={V241,gtSkin,gtStyle};
