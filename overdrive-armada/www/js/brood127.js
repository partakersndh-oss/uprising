/* v27.1 — 군체 모신 티아맷: 「천 개의 알」 부화
   · 모신이 반투명한 분홍 알 5~8개를 포물선으로 낳아 주인공 앞 공중에 매달아 둠 (알 속에 꿈틀거리는 배아가 비침)
   · 알은 점점 빨리 맥동하고, 부화 직전에는 떨리며 금이 가고 밝아짐 → 그 전에 쏘아 깨면 보상
   · 부화: 껍질 조각·점액이 터지며 작은 유충이 나옴. 유충은 몸을 꿈틀거리며 다가와 산성을 뱉거나, 몸을 움츠렸다가(예고) 달려듦
   · 도형은 전부 공용 캐시를 써서 알·유충이 아무리 많이 나와도 새 도형을 만들지 않음 */
'use strict';
const BRD={mats:null,said:0};
function brdMats(){if(BRD.mats)return BRD.mats;
 BRD.mats={shell:new THREE.MeshStandardMaterial({color:0xffb0e0,emissive:0xff4fb0,emissiveIntensity:.9,roughness:.25,metalness:0,transparent:true,opacity:.72,depthWrite:false}),
  vein:new THREE.MeshBasicMaterial({color:0xff70d0,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,wireframe:true}),
  emb:new THREE.MeshBasicMaterial({color:0x3a0a2a,transparent:true,opacity:.85}),
  flesh:new THREE.MeshStandardMaterial({color:0x4a2a48,emissive:0x40ffb0,emissiveIntensity:.55,roughness:.45,metalness:.05}),
  head:new THREE.MeshStandardMaterial({color:0x5a2440,emissive:0xff40a0,emissiveIntensity:.9,roughness:.35}),
  fang:new THREE.MeshStandardMaterial({color:0xe8e0d0,emissive:0x302018,roughness:.3})};return BRD.mats;}
ENEMY.egg={r:1.15,hp:5,score:150,xp:1,build(){const M=brdMats(),g=E0();
  const sh=mesh(cachedG('brdEgg',()=>new THREE.SphereGeometry(1,18,14)),M.shell,0,0,0,0,0,0,[.85,1.1,.85]);g.add(sh);
  g.add(mesh(cachedG('brdVein',()=>new THREE.IcosahedronGeometry(1,1)),M.vein,0,0,0,0,0,0,[.88,1.13,.88]));
  const em=mesh(cachedG('brdEmb',()=>new THREE.SphereGeometry(.5,10,8)),M.emb,0,-.1,0,0,0,0,[.7,.95,.6]);g.add(em);
  const core=glow(0xff60c8,2.4,.75,true);g.add(core);g.userData={...g.userData,sh,em,core};g.userData.mz=g.userData.mz||[];g.userData.mz.push(V3(0,0,1));return g;},
 upd(e,d){const u=e.m.userData,A=e.arc;
  if(A&&A.t<A.dur){A.t+=d;const k=Math.min(1,A.t/A.dur),q=k*(2-k);e.pos.set(A.fx+(A.tx-A.fx)*q,A.fy+(A.ty-A.fy)*q+Math.sin(k*PI)*A.h,A.fz+(A.tz-A.fz)*q);e.m.rotation.z+=d*4;if(k>=1){e.hatchT=A.hatch;e.land=true;ring(e.pos.x,e.pos.y,e.pos.z,1.4,0xff70d0,.35);}return;}
  if(!e.land){e.land=true;e.hatchT=3;}
  e.hatchT-=d;const k=clamp(1-e.hatchT/3.2,0,1),pulse=.5+.5*Math.sin(e.t*(4+k*22));
  e.pos.y+=Math.sin(e.t*1.6+e.ph)*.012;e.pos.z+=sector.spd*1.5*d;e.m.rotation.z=Math.sin(e.t*1.3+e.ph)*.15;
  u.core.material.opacity=.45+.55*pulse*(.4+.6*k);u.core.scale.setScalar(2+k*2.4+pulse*.6);
  u.em.position.x=Math.sin(e.t*7)*.08*(1+k*2);u.em.rotation.z=Math.sin(e.t*5)*.4;u.em.scale.set(.7+.12*k,.95+.1*Math.sin(e.t*9),.6);
  if(e.hatchT<.8){const j=(.8-e.hatchT)*.18;e.m.position.x+=rnd(-j,j);u.sh.scale.set(.85+(.8-e.hatchT)*.15,1.1+(.8-e.hatchT)*.12,.85);if(Math.random()<.3)sparks.spawn(e.pos.x+rnd(-.6,.6),e.pos.y+rnd(-.6,.8),e.pos.z,rnd(-2,2),rnd(0,3),rnd(-1,2),1.4,.5,1,.18,.4,1);}
  if(e.hatchT<=0)brdHatch(e);},
 onKill(e){const p=e.pos;smBurst&&smBurst(p.x,p.y,p.z,'bio',{n:6,size:.45,up:5,spread:4,gy:p.y-6,h:1,dust:2,life:1.1});ring(p.x,p.y,p.z,1.6,0xffffff,.3);}};
ENEMY.larva={r:.85,hp:3,score:200,xp:2,build(){const M=brdMats(),g=E0(),seg=[];const sg=cachedG('brdSeg',()=>new THREE.SphereGeometry(1,10,8));
  for(let i=0;i<5;i++){const s=mesh(sg,i?M.flesh:M.head,0,0,i*.42,0,0,0,[.42-i*.05,.36-i*.045,.5-i*.05]);g.add(s);seg.push(s);}
  const fg=cachedG('brdFang',()=>new THREE.ConeGeometry(.07,.42,5));for(const s of[-1,1]){const f=mesh(fg,M.fang,s*.17,-.05,-.32,-PI/2+.4*s*0,0,s*.5);f.rotation.x=-PI/2;g.add(f);}
  const eye=glow(0x9dffcf,.9,.95,true);eye.position.set(0,.12,-.25);g.add(eye);const tail=glow(0x40ffb0,1.4,.7,true);tail.position.z=2;g.add(tail);
  g.userData={...g.userData,seg,eye};g.userData.mz=g.userData.mz||[];g.userData.mz.push(V3(0,0,-.4));return g;},
 upd(e,d){const u=e.m.userData,p=e.pos;
  for(let i=0;i<u.seg.length;i++){const s=u.seg[i];s.position.x=Math.sin(e.t*13-i*.9)*.16*i;s.position.y=Math.cos(e.t*9-i*.7)*.06*i;}
  if(e.st===0){const k=Math.min(1,e.t/.45);e.m.scale.setScalar(1.35*(.25+.75*k));p.z+=d*6;if(k>=1){e.st=1;e.t=0;e.spit=rnd(.6,1.6);}return;}
  if(e.st===1){const tx=P.x+Math.sin(e.t*2.2+e.ph)*3.5,ty=P.y+Math.cos(e.t*1.7+e.ph)*1.6;p.x+=(tx-p.x)*Math.min(1,d*1.6);p.y+=(ty-p.y)*Math.min(1,d*1.4);p.z+=(12+stage*.6)*d;
   e.m.rotation.y=Math.atan2(-(tx-p.x),8)*.6;e.m.rotation.z=Math.sin(e.t*6)*.3;
   e.spit-=d;if(e.spit<=0&&p.z<-22&&!e.spat){e.spat=true;aimAt(p.clone(),P.x,P.y,20,'v');u.eye.scale.setScalar(2);}
   if(p.z>-17){e.st=2;e.t=0;e.lx=P.x;e.ly=P.y;u.eye.material.color.setHex(0xff3060);try{SFX.lockon&&SFX.lockon(.5);}catch(x){}}return;}
  if(e.st===2){const k=e.t/.45;e.m.scale.setScalar(1.35*(1+Math.sin(e.t*40)*.08));p.z-=d*4;u.eye.scale.setScalar(1+k*2.2);if(k>=1){e.st=3;e.t=0;e.dir=V3(e.lx-p.x,e.ly-p.y,-p.z).normalize();}return;}
  if(e.st===3){p.addScaledVector(e.dir,44*d);if(Math.random()<.6)sparks.spawn(p.x,p.y,p.z+.6,0,0,6,.4,1.2,.8,.2,.4,1);if(p.z>6)e.st=4;return;}
  p.z+=30*d;},
 onKill(e){const p=e.pos;for(let i=0;i<10;i++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*8,_v.y*8,_v.z*8,.4,1.4,.8,.3,.5,1.5);}}};
function brdHatch(e){if(!e.alive)return;const p=e.pos.clone();e.alive=false;scene.remove(e.m);
 smBurst&&smBurst(p.x,p.y,p.z,'bio',{n:9,size:.5,up:7,spread:5,gy:p.y-7,h:1,dust:3,life:1.3});
 for(let i=0;i<22;i++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*11,_v.y*11+2,_v.z*11,i%2?1.5:.4,i%2?.5:1.4,i%2?1.1:.8,.4,.7,2);}
 ring(p.x,p.y,p.z,1.9,0xff70d0,.45);flare(p.x,p.y,p.z,9,0xff80d0,.25);try{SFX.splat?SFX.splat():SFX.eshot&&SFX.eshot(p.x);}catch(x){}
 const n=Math.random()<.35+.08*Math.min(5,stage)?2:1;for(let i=0;i<n;i++)addEnemy('larva',p.x+(i?rnd(-1,1):0),p.y+(i?rnd(-.6,.6):0),p.z,{scale:1.35,nopop:1});}
PAT.eggHatch=function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const w=b.core.wp,n=(ph?7:5)+Math.min(1,stage>>3);
  for(let k=0;k<n;k++){const f=(k+.5)/n,tx=-10.5+21*f+rnd(-.8,.8),ty=rnd(-1.5,5),tz=rnd(-44,-30);const e=addEnemy('egg',w.x,w.y,w.z+3,{scale:1.35,nopop:1});
   e.arc={t:-k*.07,dur:.95,fx:w.x+rnd(-2,2),fy:w.y+rnd(-1,1),fz:w.z+3,tx,ty,tz,h:rnd(5,9),hatch:rnd(2.6,3.3)+k*.06};}
  const ko=cmKo();toast(ko?'알 산란 — 부화하기 전에 깨뜨려라!':'Eggs laid — break them before they hatch!',true);
  const w2=b.core.wp;for(let k=0;k<36;k++){rndDir(_v);sparks.spawn(w2.x,w2.y,w2.z+3,_v.x*12,_v.y*12,Math.abs(_v.z)*12,1.5,.5,1.1,.6,.8,1.5);}ring(w2.x,w2.y,w2.z+3,4,0xff70d0,.5);try{SFX.boom&&SFX.boom(.5);}catch(x){}
  try{if(typeof AL!=='undefined'&&AL.pb&&AL.pb.p==='mother'){const L=[['아이들아, 깨어나라. 어미가 지켜보고 있다.',"Wake, my children. Mother is watching."],['천 개 중의 몇 개다. 남은 것은 네가 세어 보아라.',"A few of the thousand. Count the rest yourself."],['하늘을 보여 주마, 아이들아. 저 배 너머의 하늘을.',"I will show you the sky, children. The sky beyond that ship."]];alSay('egg','mother',L[BRD.said++%L.length],'angry',{pri:5,dur:3.6});}}catch(x){}}
 return b.ct>2.4;};
/* 티아맷의 「유충 떼」를 「천 개의 알」로 바꾸고, 2단계에서는 한 번 더 */
try{for(const A of[PL_T1,PL_T2,PATLIST.tiamat]){if(!A)continue;for(let i=0;i<A.length;i++)if(A[i]==='larvaSwarm')A[i]='eggHatch';}if(PL_T2.indexOf('eggHatch')<0)PL_T2.splice(4,0,'eggHatch');else PL_T2.splice(6,0,'eggHatch');}catch(e){}
try{if(typeof WNAME!=='undefined')WNAME.eggHatch='천 개의 알';}catch(e){}
window.__armada&&(window.__armada.brd=BRD);
