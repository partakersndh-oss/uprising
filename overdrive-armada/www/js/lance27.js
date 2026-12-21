/* 오버드라이브 아마다 — v17.7 보스 전용 '중탄(헤비 랜스)'
   · 일반 탄과 한눈에 구분: 굵은 백열 코어 + 진홍 외피 + 회전하는 압력 링 2개 + 붉은 잔상 꼬리 + 전방 섬광
   · 빠름: 초속 46~58 (일반 적탄 15~30의 2배 이상), 직전 0.4초 충전 섬광 + 붉은 조준선 경고
   · 강력: 피해 30 (일반 탄 11~14의 2~2.7배), 호위기도 관통
   · 모든 보스가 주기적으로 발사 (스테이지가 오를수록 발수·속도 증가), 중간 보스는 스테이지 3부터 */
'use strict';
const LANCE={dmg:30};
const LN_G={core:new THREE.CylinderGeometry(.16,.16,3.2,8,1),sheath:new THREE.CylinderGeometry(.42,.2,4.6,10,1,true),tip:new THREE.ConeGeometry(.3,.9,10)};
LN_G.core.rotateX(PI/2);LN_G.sheath.rotateX(PI/2);LN_G.tip.rotateX(PI/2);LN_G.tip.translate(0,0,2.1);
const LN_M={core:new THREE.MeshBasicMaterial({color:0xfff4e8,fog:false}),sheath:new THREE.MeshBasicMaterial({color:0xff2040,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),
 tip:new THREE.MeshBasicMaterial({color:0xffd0c0,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),ring:new THREE.MeshBasicMaterial({color:0xff5060,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})};
function mkLance(p,v){const g=new THREE.Group();g.add(new THREE.Mesh(LN_G.core,LN_M.core),new THREE.Mesh(LN_G.sheath,LN_M.sheath),new THREE.Mesh(LN_G.tip,LN_M.tip));
 const r1=new THREE.Mesh(GEO.tor,LN_M.ring);r1.scale.setScalar(1.15);r1.position.z=.8;const r2=r1.clone();r2.position.z=-.9;r2.scale.setScalar(.85);g.add(r1,r2);
 const fl=glow(0xff2a48,4.8,1,true);g.add(fl);const hot=glow(0xffffff,1.9,1,true);hot.position.z=1.8;g.add(hot);const hot2=glow(0xffb0a0,2.8,1,true);hot2.position.z=.6;g.add(hot2);
 g.position.copy(p);g.lookAt(p.x+v.x,p.y+v.y,p.z+v.z);return hvAdd({type:'needle',lance:true,g,v:v.clone(),life:4,dmg:LANCE.dmg,r:1.0,r1,r2,lfl:fl});}
{const _hk=hvKill;const shared=new Set(Object.values(LN_M));hvKill=function(h){if(h&&h.lance){scene.remove(h.g);h.g.children.forEach(c=>{if(c.material&&!shared.has(c.material)&&c.material!==HV_M.needle)c.material.dispose();});return;}return _hk(h);};}
/* 꼬리 · 회전 · 근접 경고음 */
{const _hu=hvUpdate;hvUpdate=function(d,play){if(play)for(const h of HV){if(!h.lance)continue;const p=h.g.position;h.r1.rotation.z+=d*14;h.r2.rotation.z-=d*18;h.lfl.material.opacity=.7+.3*Math.sin(clock*40);
   for(let k=0;k<2;k++){const t=Math.random()*.06;sparks.spawn(p.x-h.v.x*t,p.y-h.v.y*t,p.z-h.v.z*t,rnd(-1,1),rnd(-1,1),0,1.6,.25,.3,.28,.55,1.2);}
   if(!h.near&&p.z>-14){h.near=1;if(AU.ctx)nz(.25,.05,3000,600,'bandpass',{q:2,pan:clamp(p.x/12,-1,1)});}}
  return _hu(d,play);};}
/* 히트 연출 강화 */
{const _hh=hvHit;hvHit=function(h){const s0=P.shield;const r=_hh.apply(this,arguments);if(h&&h.lance&&P.shield<s0){flash(.3);shake(.9);ring(P.x,P.y,0,2.4,0xff3050,.6);pop(P.x,P.y+1.8,0,'중탄 직격 −'+Math.round(s0-P.shield),'#ff5a6a');}return r;};}
/* 발사: 충전 섬광 + 조준선 → 랜스 */
function fireLance(src,n,spd){const m=src.core&&src.core.wp;if(!m||!P.alive)return;const o=m.clone();
 flare(o.x,o.y,o.z,14,0xff3050,.45);ring(o.x,o.y,o.z,2.2,0xff5060,.4);
 if(AU.ctx){const t=AU.ctx.currentTime;vo('sawtooth',90,240,.4,.05,{lp:900,lp1:3000,rev:.3});nz(.4,.04,600,4000,'bandpass',{q:2});}
 for(let k=0;k<n;k++){const lead=[.8,0,1.5,-.5][k%4];const L=leadPoint(o,spd,lead);teleLine(o,V3(L.x,L.y,0),.4,0xff3050,.06);
  sched(.4+k*.14,()=>{if(!src||(src!==boss&&src!==mid)||src.st!=='fight'||!P.alive)return;const L2=k===0?leadPoint(o,spd,.9):L;_v.set(L2.x-o.x,L2.y-o.y,-o.z).normalize().multiplyScalar(spd);mkLance(o,_v);
   if(AU.ctx){const t=AU.ctx.currentTime;vo('sine',70,34,.35,.14,{rev:.25});nz(.12,.08,5000,1500,'bandpass',{q:1.2});vo('sawtooth',1200,300,.12,.025,{lp:4000});}flare(o.x,o.y,o.z,10,0xffd0c0,.2);});}}
{const _ub=updateBoss;updateBoss=function(d){_ub(d);const b=boss;if(!b||b.st!=='fight'||b.tf||b.preCine||(typeof ULT!=='undefined'&&ULT.on))return;
  if(b.lanceT===undefined)b.lanceT=4;b.lanceT-=d;if(b.lanceT<=0){b.lanceT=Math.max(3.6,6.8-stage*.25)+rnd(0,1.6);const ph=b.hp!==undefined&&b.core&&b.core.hp<b.core.max*.5;
   fireLance(b,Math.min(4,1+Math.floor(stage/3)+(ph?1:0)),Math.min(58,44+stage*1.2));}};}
{const _um=updateMid;updateMid=function(d){_um(d);const b=mid;if(!b||b.st!=='fight'||stage<3||b.key==='legend'||(typeof ULT!=='undefined'&&ULT.on))return;
  if(b.lanceT===undefined)b.lanceT=6;b.lanceT-=d;if(b.lanceT<=0){b.lanceT=Math.max(5,8.5-stage*.25)+rnd(0,1.5);fireLance(b,stage>=6?2:1,Math.min(52,42+stage));}};}
window.__armada.fireLance=fireLance;
