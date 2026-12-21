/* v28.1 — 공성 드릴함 테라 보어: 돌진이 이 중간 보스의 상징이 되도록
   · 엔진 두 기를 부숴도 돌진을 멈추지 않음 — 엔진이 없으면 연기를 뿜으며 더 길게 예고한 뒤 돌진(조금 느림)
   · 공격 순서의 절반이 드릴 돌진 (돌진 → 암석 분사 → 돌진 → 드릴 어뢰 → 돌진 → 측면 포격)
   · 시그니처를 「지각 붕괴」 → 「천공 돌격」으로 교체: 3연속(2단계 4연속) 돌진. 돌진마다 다시 조준(주황 예고선 + 표적 고리),
     드릴이 비명처럼 빨라지고, 마지막 돌진은 더 크게 — 충격파 고리와 암석 파편이 사방으로 */
'use strict';
PATLIST.driller=['drillCharge','rockSpray','drillCharge','drillTorpedo','drillCharge','broadside'];
function dr140Step(b,d,last){const C=b.sq,p=b.g.position,df=Math.min(1.3,diff()),TW=(C.i===0?1.05:.78)/df*(b.slow140?1.25:1),TL=.34,TR=last?.9:.42;C.t+=d;b.drillT=clock;
 if(C.st===0){if(C.t===d||!C.aim){C.aim=1;C.tx=clamp(P.x,-8.5,8.5);C.ty=clamp(P.y,-2.2,5);C.sx=p.x;C.sy=p.y;C.sz=p.z;
   teleLine(V3(C.tx,C.ty,p.z),V3(C.tx,C.ty,2),TW,last?0xff4020:0xff8a30,last?.2:.13);ring(C.tx,C.ty,0,last?3.8:3.2,last?0xff5020:0xffa040,TW);try{SFX.charge&&SFX.charge(1,C.tx,.07);SFX.driller&&SFX.driller();}catch(e){}}
  const e=Math.min(1,C.t/TW),q=e*(2-e);p.x=C.sx+(C.tx-C.sx)*q;p.y=C.sy+(C.ty-C.sy)*q;p.z=C.sz+((b.zh||-38)-4-C.sz)*q;b.g.rotation.z=Math.sin(clock*40)*.04*e;
  if(b.slow140&&Math.random()<.5)smoke&&smoke.spawn&&smoke.spawn(p.x+rnd(-3,3),p.y,p.z-2,rnd(-1,1),rnd(1,3),-4,.6,1.2);
  if(Math.random()<.5)sparks.spawn(p.x+rnd(-2.4,2.4),p.y+rnd(-2.4,2.4),p.z+5.5,rnd(-6,6),rnd(-6,6),rnd(2,8),1,.6,.2,.3,.4,1);
  if(C.t>=TW){C.st=1;C.t=0;C.lz=p.z;}return false;}
 if(C.st===1){const e=Math.min(1,C.t/TL);p.x=C.tx;p.y=C.ty;p.z=C.lz+(-6-C.lz)*e*e;for(let k=0;k<3;k++)sparks.spawn(p.x+rnd(-2,2),p.y+rnd(-2,2),p.z+5,rnd(-10,10),rnd(-10,10),rnd(6,16),1,.6,.2,.4,.6,1);
  if(C.t>=TL){C.st=2;C.t=0;impactAt(C.tx,C.ty,last?3.8:3.1,last?30:24);shake(last?1.4:.9);explode(C.tx,C.ty,-2,last?2.6:1.7,[1,.6,.3],0xffa040);flash(last?.25:.1);
   if(last){ring(C.tx,C.ty,0,9,0xffa040,.6);ring(C.tx,C.ty,0,14,0xff6020,.9);for(let k=0;k<16;k++){const a=k/16*TAU;fireEB(C.tx,C.ty,-4,Math.cos(a)*11,Math.sin(a)*9,6,'b');}try{SFX.megaBoom&&SFX.megaBoom();}catch(e){}}}
  return false;}
 const e=Math.min(1,C.t/TR);p.z=-6+((b.zh||-38)-6+6)*e;if(C.t>=TR){C.i++;C.st=0;C.t=0;C.aim=0;return true;}return false;}
try{const S=MSIG.driller;S.name='천공 돌격';S.trait='굴착 돌진';S.tell='드릴이 연달아 돌진한다 — 주황 예고선이 뜨면 옆으로 비켜라';
 S.run=function(b,d,ph){const N=ph?4:3;if(!b.sq.init){b.sq.init=1;b.sq.i=0;b.sq.st=0;b.sq.t=0;b.zh=b.g.position.z;b.slow140=!b.parts.some(p=>p.kind==='engine'&&p.alive);}
  if(b.sq.i<N){const done=dr140Step(b,d,b.sq.i===N-1);return false;}
  b.sq.end=(b.sq.end||0)+d;const p=b.g.position,e=Math.min(1,b.sq.end/.8);p.x+=(0-p.x)*e*.2;p.y+=(1.5-p.y)*e*.2;p.z+=((b.zh||-38)-p.z)*e*.3;return b.sq.end>.9;};
 WNAME.msig_driller=S.name;}catch(e){console.warn('dr140',e);}
window.__armada&&(window.__armada.dr140=1);
