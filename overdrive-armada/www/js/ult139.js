/* v27.8~v28.0 — 보스 필살기: 피할 곳 두 군데 + 통신 안내
   · 「섬멸 포격」(v28.0 새 연출): 붉은 조준 원이 화면 전체를 물결처럼 뒤덮고(원마다 맥동하며 조여 듦) → 보스가 모든 원에 붉은 레이저를 한꺼번에 발사
     원이 없는 빈 곳이 두 군데(화면 왼쪽·오른쪽 절반에 하나씩, 높이도 다름) 남고, 그곳에 있으면 회피 성공. 테두리·면 채움 없음
   · 필살기·대형 시그니처가 시작되면 아리아가 바로 통신(가장 우선)으로 어디로 피할지 알려 줌(같은 말 반복 없음) */
'use strict';
const U9={n:{},rings:[],beams:[],bomb:null};
const U9_LINE={
 annihilate:[['섬멸 포격입니다! 붉은 조준 원이 화면을 뒤덮습니다 — 원이 없는 빈 곳 두 군데 중 가까운 곳으로 피하세요!','Annihilation barrage! Red target rings are covering the screen — get to the nearer of the two empty gaps!'],
  ['전 구역 조준입니다! 원이 비어 있는 곳이 두 군데 남아 있어요. 그쪽으로, 조종사님!','Full-area lock-on! Two gaps are left without rings — go, pilot!'],
  ['다시 섬멸 포격입니다. 왼쪽과 오른쪽에 하나씩 비어 있습니다 — 가까운 쪽으로!','Annihilation again. One gap on the left, one on the right — take the closer one!']],
 cleave:[['궤도 절단 빔입니다! 표시된 쪽이 통째로 잘려 나갑니다 — 반대편 빈 곳으로 넘어가세요!','Orbital cleave! The marked side gets cut away — cross to the empty side!'],
  ['절단 빔 충전 중입니다. 분홍 구역에서 벗어나 반대쪽으로!','Cleave beam charging. Out of the pink zone, to the other side!']],
 collapse:[['중력 붕괴입니다! 보라색 원 밖의 빈 곳으로 빠져나가세요!','Gravity collapse! Get out of the purple circle into open space!'],
  ['원이 조여 옵니다 — 원 밖으로, 아무 쪽이나 빈 곳으로!','The circle is closing — out of it, any open side!']]};
const U9_SIG={helios:[['태양 십자포입니다! 가로·세로·X자 광선이 기체를 겨눕니다 — 광선 선에서 비켜서 빈 곳으로 피하세요!','Solar cross cannon! Beams lock on in lines — step off the line into the open!'],
  ['다시 십자포입니다. 광선이 지나가는 선을 피해서, 선과 선 사이 빈 곳으로!','Cross cannon again. Stay off the beam lines — into the gaps between them!']]};
function u9Say(key,L){const i=(U9.n[key]=(U9.n[key]||0)+1)-1;try{cmSay('u9_'+key+'_'+i+'_'+Math.round(clock),'aria',L[i%L.length],{pri:9,dur:3.2,ex:'alert',cat:'mission',cd:1,crit:true});}catch(e){}}
function u9Mats(){if(U9.M)return U9.M;U9.M={ro:new THREE.MeshBasicMaterial({color:0xff2a30,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),
 ri:new THREE.MeshBasicMaterial({color:0xff5040,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),
 dot:new THREE.MeshBasicMaterial({color:0xff6050,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
 bo:new THREE.MeshBasicMaterial({color:0xff2030,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
 bc:new THREE.MeshBasicMaterial({color:0xffd0c8,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
 gO:new THREE.RingGeometry(.9,1,40),gI:new THREE.RingGeometry(.55,.62,32),gD:new THREE.CircleGeometry(.12,12)};return U9.M;}
function u9Clear(){for(const r of U9.rings)scene.remove(r.g);U9.rings.length=0;for(const b of U9.beams)scene.remove(b);U9.beams.length=0;U9.bomb=null;}
function u9Annihilate(src){const D=2.6,M=u9Mats();u9Clear();ULT.on={kind:'annihilate',src,t:0,t0:clock};src.atk=Math.max(src.atk||0,D+1.4);ultUI('annihilate',D);
 const yA=rnd(BYL+1.6,BYH-1.6);let yB=rnd(BYL+1.6,BYH-1.6);if(Math.abs(yB-yA)<2.6)yB=yA>(BYL+BYH)/2?BYL+1.8:BYH-1.8;
 const S=[[rnd(-BX+2,-3.2),yA],[rnd(3.2,BX-2),yB]],R=1.9,SP=2.6,CLR=4.3;const wx=src&&src.core&&src.core.wp?src.core.wp.x:0;
 let row=0;for(let gy=BYL-.8;gy<=BYH+1.01;gy+=SP*.9,row++)for(let gx=-BX-1;gx<=BX+1.01;gx+=SP){const x=gx+(row%2?SP/2:0),y=gy;if(x>BX+1.6)continue;
   if(S.some(s=>Math.hypot(x-s[0],y-s[1])<CLR))continue;const g=new THREE.Group();g.position.set(x,y,-.3);const o=new THREE.Mesh(M.gO,M.ro),i=new THREE.Mesh(M.gI,M.ri),dt=new THREE.Mesh(M.gD,M.dot);g.add(o,i,dt);g.visible=false;scene.add(g);
   U9.rings.push({g,o,i,x,y,dl:Math.hypot(x-wx*.2,y-1)*.05+rnd(0,.12),r:R});}
 U9.bomb={t:0,D,S,R,src,fired:false};u9Say('annihilate',U9_LINE.annihilate);
 sched(D,()=>{if(U9.bomb&&!U9.bomb.fired)u9Fire();});}
function u9Fire(){const B=U9.bomb,M=u9Mats();B.fired=true;B.ft=0;const w=B.src&&B.src.core&&B.src.core.wp?B.src.core.wp:V3(0,3,-50);
 for(const r of U9.rings){const a=V3(w.x+rnd(-2,2),w.y+rnd(-1,1),w.z+2),b=V3(r.x,r.y,-.2);_v.subVectors(b,a).normalize();const e=b.clone().addScaledVector(_v,6);
  const m1=new THREE.Mesh(lineGeo,M.bo);placeLine(m1,a,e,.32);scene.add(m1);U9.beams.push(m1);const m2=new THREE.Mesh(lineGeo,M.bc);placeLine(m2,a,e,.1);scene.add(m2);U9.beams.push(m2);
  if(Math.random()<.5)ultBlast(r.x,r.y,1.8,1.8,0xff4030);else explode(r.x,r.y,-.4,1.1,[1,.35,.3],0xff3030);}
 flare(w.x,w.y,w.z,34,0xff4040,.55);flash(.22);shake(1.3);try{SFX.beam&&SFX.beam(.6,0);SFX.boom&&SFX.boom(6,0,0);}catch(e){}
 const hit=U9.rings.some(r=>Math.hypot(P.x-r.x,P.y-r.y)<r.r*.98);if(hit)ultHurt();else pop(P.x,P.y+1.6,0,cmKo()?'필살기 회피!':'Ultimate dodged!','#7fffc0');
 ultEnd();}
function u9Tick(d){const B=U9.bomb;if(!B)return;const M=u9Mats();B.t+=d;
 if(!B.fired){const k=Math.min(1,B.t/B.D);M.ro.opacity=.55+.4*Math.abs(Math.sin(clock*(8+k*22)));M.ri.opacity=.4+.4*k;M.dot.opacity=.5+.5*k;
  for(const r of U9.rings){const lt=B.t-r.dl;if(lt<0)continue;if(!r.g.visible){r.g.visible=true;if(Math.random()<.25)flare(r.x,r.y,-.3,1.6,0xff4040,.15);}
   const p2=Math.min(1,lt/.18),sc=r.r*(p2<1?.4+p2*.75:1.15-.15*k);r.o.scale.setScalar(sc);r.i.scale.setScalar(r.r*(.7+.3*Math.sin(clock*12+r.x)));r.g.rotation.z+=d*(1+k*3);}
  if(Math.random()<d*8)shake(.05+.1*k);if(Math.random()<d*10){const w=B.src&&B.src.core&&B.src.core.wp;if(w)flare(w.x+rnd(-3,3),w.y+rnd(-1,2),w.z,rnd(3,6),0xff5040,.25);}}
 else{B.ft+=d;const f=Math.max(0,1-B.ft/.55);M.bo.opacity=.9*f;M.bc.opacity=.95*f;M.ro.opacity=.9*f;M.ri.opacity=.7*f;M.dot.opacity=.8*f;for(const r of U9.rings)r.o.scale.setScalar(r.r*(1+B.ft*1.6));
  if(B.ft>.6){u9Clear();M.bo.opacity=.9;M.bc.opacity=.95;}}}
{const _su=startUlt;startUlt=function(src,kind){if(ULT.on||state!=='play')return;if(kind==='annihilate')return u9Annihilate(src);const r=_su.apply(this,arguments);if(ULT.on&&U9_LINE[kind])u9Say(kind,U9_LINE[kind]);return r;};}
try{if(typeof nmUlt==='function'){nmUlt=function(src){return u9Annihilate(src);};}}catch(e){}
try{for(const k in U9_SIG){const S=(typeof SIG!=='undefined'&&SIG[k])||(typeof SIGS!=='undefined'&&SIGS[k]);if(!S||!S.run)continue;const _r=S.run;S.run=function(b,d,ph){if(b.n===0)u9Say('sig_'+k,U9_SIG[k]);return _r.apply(this,arguments);};}}catch(e){}
{const _cw=clearWorld;clearWorld=function(){u9Clear();return _cw.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(U9.bomb){if(state!=='play'&&state!=='pause'){u9Clear();return;}if(!U9.bomb.fired&&!ULT.on){u9Clear();return;}if(play)u9Tick(d);}};}
window.__armada&&(window.__armada.u9=U9);
