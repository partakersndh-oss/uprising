/* 오버드라이브 아마다 — v18.3 초거대 요새 모나크: 실제 요새 내부 + 자연스러운 돌입
   [돌입] 암전·순간이동 제거 → 참호 끝 거대 격납 관문(속이 빈 구조물)이 실제로 다가오며 장갑문이 좌우로 열리고,
          문 너머로 내부 회랑이 보이는 상태에서 그대로 관문을 통과 (경고등·증기·흔들림·저음)
   [내부] 큰 통로 → 함선 내부 요새
     · 하단 갑판(트랙·해치·유도등), 벽면 기계실·발전기·배관 다발·격납 베이(계류된 함재기),
       상부 캣워크 다리, 격벽 관문(경고 줄무늬), 화물 컨테이너
     · 지상 유닛 '요새 전차': 하단 갑판을 달리며 포탑으로 조준 사격 (아래로 내려가야 격파 가능)
     · 벽면 포대 '격벽 포대': 좌우 벽에 붙어 3연사 (가장자리로 붙어야 격파 가능) */
'use strict';
/* ---------- 재질 ---------- */
const C8_H=hullMat(0x2e3038,TX_CAP,{m:.55,r:.55}),C8_D=hullMat(0x17181d,TX_CAP,{m:.5,r:.6}),C8_Y=glowM(0xffb020,.9),C8_R=glowM(0xff3a2a,1.1),C8_B=glowM(0x4aa8ff,.8),C8_W=glowM(0xfff0d0,.7);
C8_H.envMapIntensity=.2;C8_D.envMapIntensity=.15;
/* ---------- 내부 장식 (회랑 늑골 세그먼트에 부착 · 베이크) ---------- */
function c8Deco(k){const g=new THREE.Group();
 g.add(B(34,1,14.4,C8_D,0,-7.6,0,0,0,0,3));for(const x of[-9,-3,3,9])g.add(B(.5,.12,14.4,C8_H,x,-7.05,0));
 g.add(B(.25,.08,3,k%2?C8_Y:C8_B,-13.6,-7,rnd(-5,5)));g.add(B(.25,.08,3,k%2?C8_Y:C8_B,13.6,-7,rnd(-5,5)));
 if(k%3===0)g.add(B(4,.2,4,C8_H,rnd(-8,8),-7,rnd(-4,4)));
 for(const s of[-1,1]){
  const mx=s*15.2;g.add(B(3.2,rnd(4,7),rnd(4,8),C8_H,mx,-4.6,rnd(-4,4),0,0,0,2));
  g.add(Cy(1,1,9,C8_D,mx+s*.6,1.5,-4,0,0,0,10));g.add(Cy(.4,.4,16,C8_H,mx+s*1.5,0,3,0,0,0,8));
  if(k%2===0){g.add(B(.2,3.6,.3,C8_W,mx-s*1.5,0,rnd(-6,6)));}
  if(k%4===s+2){const bay=new THREE.Group();bay.position.set(s*15.5,4.5,0);bay.add(B(2.4,3.6,8,C8_D,0,0,0));bay.add(B(.2,.15,7.6,C8_Y,-s*1.25,-1.8,0));
   const f=new THREE.Group();f.add(B(2.6,.3,.8,C8_H,0,0,0));f.add(B(.6,.4,2.4,C8_H,0,.1,0));f.rotation.y=PI/2;f.position.set(-s*.3,-.6,0);bay.add(f);g.add(bay);}
  if(k%5===1){for(let i=0;i<3;i++)g.add(B(2.2,2.2,4.4,i%2?C8_H:C8_D,s*rnd(9,11),-5.9,rnd(-5,5)));}}
 if(k%5===2){g.add(B(34,.5,2.2,C8_H,0,9.4,0));for(const z of[-1,1])g.add(B(34,.9,.1,C8_D,0,10.1,z));g.add(B(34,.08,.08,C8_R,0,9.15,1.1));}
 if(k%7===3){for(const s of[-1,1]){g.add(B(5,26,2.4,C8_D,s*16.5,1,0,0,0,0,2));for(let i=0;i<6;i++)g.add(B(.6,1.6,.2,i%2?C8_Y:C8_D,s*14.2,-6+i*2.6,1.25,0,0,s*.5));}g.add(B(38,3,2.4,C8_D,0,13.2,0));}
 return g;}
const c8D=[];
cIS.forEach((s,k)=>{const d=c8Deco(k);d.position.copy(s.position);cInner.add(d);c8D.push(d);if(!window.__nobake)bakeTree(d,null,'C38D'+k);});
/* ---------- 속이 빈 격납 관문으로 교체 ---------- */
{const door=cTowers.userData.door;while(door.children.length)door.remove(door.children[0]);door.position.set(0,37,0);const W=44,H=34,cy=4,F=10;
 door.add(B(W+F*2,F,8,C8_D,0,cy+H/2+F/2,40,0,0,0,3));door.add(B(W+F*2,F,8,C8_D,0,cy-H/2-F/2,40,0,0,0,3));
 for(const s of[-1,1]){door.add(B(F,H,8,C8_D,s*(W/2+F/2),cy,40,0,0,0,3));door.add(B(.6,H,.3,C8_Y,s*(W/2+.3),cy,44.2));for(let i=0;i<7;i++)door.add(B(F*.8,.9,.3,i%2?C8_Y:C8_D,s*(W/2+F/2),cy-H/2+2.5+i*4.6,44.2,0,0,s*.6));}
 door.add(B(W,.6,.3,C8_Y,0,cy+H/2+.3,44.2));door.add(B(W,.6,.3,C8_Y,0,cy-H/2-.3,44.2));
 const halves=[];for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*W/4,cy,42);h.add(B(W/2,H,2.5,C8_H,0,0,0,0,0,0,2));for(let i=0;i<5;i++)h.add(B(W/2-2,.3,.3,C8_D,0,-H/2+4+i*6.5,1.4));h.add(B(.4,H,.3,C8_R,-s*(W/4-.3),0,1.4));h.userData.s=s;door.add(h);halves.push(h);}
 const lights=[];for(const s of[-1,1])for(const yy of[cy+H/2+3,cy-H/2-3]){const l=glow(0xffa020,7,.8,true);l.position.set(s*(W/2+F/2),yy,45);door.add(l);lights.push(l);}
 cTowers.userData.halves=halves;cTowers.userData.lights=lights;}
/* ---------- 지상 유닛 · 벽면 포대 ---------- */
ENEMY.ftank={r:2,hp:16,score:450,xp:5,build(){const g=E0(),Mt=bossMat(0x4a4e44,0xffa040);g.add(B(3.2,1,4.4,Mt.H,0,0,0,0,0,0,2));for(const s of[-1,1]){g.add(B(.8,1.1,4.8,M.metal,s*1.9,-.2,0));for(let i=0;i<4;i++)g.add(Cy(.42,.42,.9,M.dark||M.metal,s*1.9,-.4,-1.6+i*1.07,0,0,PI/2,8));}
  const tur=new THREE.Group();tur.position.y=.9;tur.add(B(2,.8,2.2,Mt.H,0,0,0,0,0,0,2));tur.add(Cz(.18,.22,2.8,M.metal,0,.1,1.6,8));const c=glow(0xffa040,1.2,.8,true);c.position.set(0,.1,3);tur.add(c);g.add(tur);g.userData.tur=[tur];g.userData.mz.push(V3(0,1,3));return g;}};
ENEMY.ftank.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*.72*d;p.x+=Math.sin(e.t*.8+e.ph)*d*1.2;const tur=e.m.userData.tur[0];_v.set(P.x,P.y,0);tur.parent.worldToLocal(_v);tur.rotation.y=Math.atan2(_v.x,_v.z);
 if(p.z>-120&&p.z<-14&&e.wind<=0){e.fire-=d;if(e.fire<=0){e.fire=rnd(1.8,2.6)/Math.min(1.3,diff());windup(e,.45,()=>aimAt(muzzleW(e),e.lockX,e.lockY,26,'b',2,1.6),false);}}};
ENEMY.wallgun={r:1.7,hp:11,score:380,xp:4,build(){const g=E0(),Mt=bossMat(0x3c4048,0xff5040);g.add(B(.8,3,3,Mt.D,0,0,0,0,0,0,2));const y=new THREE.Group();y.position.x=-.8;y.add(mesh(GEO.sph,Mt.H,0,0,0,0,0,0,1.1));for(const z of[-.3,.3])y.add(Cz(.12,.14,2.4,M.metal,0,z,1.2,8));const c=glow(0xff5040,1,.8,true);c.position.z=2.6;y.add(c);g.add(y);g.userData.tur=[y];g.userData.mz.push(V3(-.8,0,2.6));return g;}};
ENEMY.wallgun.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d;const s=Math.sign(p.x)||1;e.m.rotation.y=s>0?0:PI;const tur=e.m.userData.tur[0];_v.set(P.x,P.y,0);tur.parent.worldToLocal(_v);tur.rotation.y=Math.atan2(_v.x,_v.z);tur.rotation.x=-Math.atan2(_v.y,Math.hypot(_v.x,_v.z))*.7;
 if(p.z>-110&&p.z<-12&&e.wind<=0){e.fire-=d;if(e.fire<=0){e.fire=rnd(2.2,3)/Math.min(1.3,diff());windup(e,.4,()=>{for(let k=0;k<3;k++)setTimeout(()=>{if(e.alive)aimAt(muzzleW(e,V3()),P.x,P.y,30,'v');},k*110);},false);}}};
/* ---------- 돌입 시퀀스 ---------- */
cBreach=function(){if(C30.phase!==0||C30.tr)return;C30.tr={t:0,z:cTowers.position.z,open:0};banner('외곽 장갑 돌파','격납 관문 개방 — 요새 내부로 돌입','#ffa040');toast('격납 관문이 열린다 — 정면으로 돌입!',true);
 if(AU.ctx){const t=AU.ctx.currentTime;vo('sawtooth',48,36,3.2,.12,{at:t,atk:.5,lp:420,rev:.7,must:true});nz(3,.1,500,90,'lowpass',{at:t,atk:.8,rev:.7,must:true});for(let i=0;i<5;i++)vo('square',420,420,.18,.03,{at:t+i*.5,must:true});}
 cInner.visible=true;};
function c8Update(d,play){if(!C30.on)return;const f=42*SECTORS.colossus.spd*(typeof boostMul==='number'?boostMul:1);
 /* 장식은 늑골 세그먼트를 그대로 따라감 */
 for(let i=0;i<cIS.length;i++){const s=cIS[i],dd=c8D[i];dd.position.copy(s.position);dd.rotation.copy(s.rotation);dd.scale.copy(s.scale);dd.visible=s.visible!==false;}
 const T=C30.tr;if(T){T.t+=d;T.z+=f*d;cTowers.position.z=T.z;const doorZ=T.z+44;
  T.open=Math.min(1,T.open+d*.75);const u=cTowers.userData;u.halves.forEach(h=>h.position.x=h.userData.s*(11+T.open*24));u.lights.forEach((l,i)=>l.material.opacity=Math.sin(clock*8+i)>0?.95:.25);
  if(Math.random()<d*10)smoke.spawn(rnd(-22,22),rnd(-12,20),doorZ+rnd(0,4),rnd(-3,3),rnd(-1,2),rnd(8,20),.55,.5,.48,3,.6,.5,4,.3);
  for(let k=0;k<cIS.length;k++){const s=cIS[k];s.userData.z=doorZ-12-k*14;s.position.z=s.userData.z;s.position.x=0;s.position.y=0;s.visible=true;}
  for(const s of cTS){s.position.x*=.9;s.position.y*=.9;s.visible=s.position.z>doorZ-2;}
  const k=clamp((doorZ+260)/260,0,1);scene.fog.color.setRGB(.04+k*.06,.047-k*.02,.07-k*.05);
  if(doorZ>-40&&!T.rum){T.rum=1;shake(.8);fovKick+=8;SFX.whoosh&&SFX.whoosh(0);}
  if(doorZ>16){C30.tr=null;cSetPhase(1);cTowers.visible=false;shake(.5);toast('요새 내부 진입 — 반응로까지 돌파하라',true);}}
 /* 내부 유닛 */
 if(C30.phase===1&&play&&run&&state==='play'&&!boss){C30.tk=(C30.tk??2)-d;if(C30.tk<=0){C30.tk=rnd(2.6,3.8);const n=Math.random()<.45?2:1;for(let i=0;i<n;i++)addEnemy('ftank',rnd(-8,8),-5.9,-200-i*10,{scale:1.35});}
  C30.wg=(C30.wg??3)-d;if(C30.wg<=0){C30.wg=rnd(3,4.4);const s=Math.random()<.5?-1:1;addEnemy('wallgun',s*12.3,rnd(-2.5,5.5),-200,{scale:1.25});if(Math.random()<.5)addEnemy('wallgun',-s*12.3,rnd(-2.5,5.5),-214,{scale:1.25});}}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);c8Update(d,play);};}
{const _as=applySector;applySector=function(sc){C30.tr=null;C30.tk=2;C30.wg=3;const r=_as(sc);if(SECTORS.colossus&&sc===SECTORS.colossus){const u=cTowers.userData;u.halves.forEach(h=>h.position.x=h.userData.s*11);cTowers.visible=true;}return r;};}
window.__armada.C38={c8D};
