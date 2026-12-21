/* v20.8 — 신규 중간보스 '공성 드릴함 테라 보어' + 재시작 시 첫 스테이지 무작위
   [테라 보어] 거대한 회전 드릴을 단 중장갑 공성함. 양옆 추진 엔진 2기를 부수면 드릴 돌진이 멈춘다
     · 드릴 돌진: 예고선을 따라 내 쪽으로 돌진했다 돌아감 · 파편 분사: 부서진 암석 산탄 · 드릴 어뢰: 땅을 파고드는 유도 드릴 3발
   [첫 스테이지] 한 번 클리어한 스테이지(위험도 3 이하)는 기록되고, 다시 출격하면 그중에서 무작위로 시작 */
'use strict';
MIDS.driller={name:'공성 드릴함 테라 보어',hp:340,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x3a3428,0xff8a30),Mk=bossMat(0x26282e,0xffd040);
 g.add(B(5.4,3,7,Mt.D,0,0,-1.2,0,0,0,4));g.add(B(4.2,1.6,5,Mt.H,0,1.9,-1.6));g.add(B(1.8,.9,1.6,Mk.H,0,3,-2.6));g.add(B(1.4,.1,.05,Mk.G,0,3.1,-1.78));
 for(const s of[-1,1]){g.add(B(.6,3.4,7.4,Mk.D,s*2.95,0,-1.2,0,0,s*.06));for(let k=0;k<4;k++)g.add(B(.08,2.6,.12,Mt.G,s*3.27,0,-3.8+k*1.8));}
 /* 드릴 */const drill=new THREE.Group();drill.position.z=2.4;const dm=hullMat(0x9aa2ae,TX_CAP,{m:.95,r:.25});const cone=mesh(new THREE.ConeGeometry(2.4,6.5,10,6),dm,0,0,3.2,PI/2,0,0);drill.add(cone);
 for(let k=0;k<7;k++){const r=2.2-k*.3;const t=mesh(new THREE.TorusGeometry(r,.13,6,24),k%3===0?Mk.G:dm,0,0,.7+k*.85);t.rotation.z=k*.4;t.scale.set(1,1,1);drill.add(t);}
 for(let k=0;k<6;k++){const a=k/6*TAU;drill.add(mesh(GEO.pyr,dm,Math.cos(a)*1.6,Math.sin(a)*1.6,2.4,PI/2,0,a,[.35,1.6,.35]));}
 drill.add(Cz(2.6,2.6,1,Mk.D,0,0,.2,12));g.add(drill);const hub=mesh(GEO.sph,glowM(0xffa040,3.2),0,0,1.6,0,0,0,1.1);g.add(hub);const hg=glow(0xffb060,2.6,.6,true);hg.position.z=2;g.add(hg);
 for(const s of[-1,1]){const en=new THREE.Group();en.position.set(s*4.3,-.4,-2.6);en.add(Cz(1.1,1.3,4,Mk.D,0,0,0,12));en.add(mesh(GEO.torT,Mt.G,0,0,1.6,0,0,0,[1.05,1.05,1]));const f=glow(0xff7020,3.2,.9,true);f.position.z=-2.3;en.add(f);en.add(B(1.2,.3,.6,Mt.H,-s*.9,0,0));g.add(en);parts.push({kind:'engine',obj:en,r:1.8,hp:110,off:V3(0,0,1)});}
 parts.push({kind:'core',obj:hub,r:2.2,hp:1});g.userData={drill,hg};return{g,parts};}};
PATLIST.driller=['drillCharge','rockSpray','broadside','drillTorpedo','drillCharge','fan'];
Object.assign(PAT,{
 drillCharge(b,d,ph){const eng=b.parts.filter(p=>p.kind==='engine'&&p.alive).length;if(b.n===0){b.slow=!eng;b.n=1;b.ct=0;b.z0=b.g.position.z;b.x0=b.g.position.x;b.tx=clamp(P.x,-8,8);b.ty=clamp(P.y,-2,5);
   teleLine(V3(b.tx,b.ty,b.z0),V3(b.tx,b.ty,2),(b.slow?1.6:1.1)/Math.min(1.3,diff()),0xff8a30,.12);banner('드릴 돌진','주황 예고선에서 벗어나라','#ffb060');SFX.charge&&SFX.charge(1,b.tx,.07);}
  b.ct+=d;b.drillT=clock;const p=b.g.position,T1=(b.slow?1.6:1.1)/Math.min(1.3,diff()),T2=T1+.45,T3=T2+1.1;
  if(b.ct<T1){p.x=b.x0+(b.tx-b.x0)*(b.ct/T1);p.y=1.5+(b.ty-1.5)*(b.ct/T1);p.z=b.z0-4*Math.sin(b.ct/T1*PI/2);}
  else if(b.ct<T2){const e=(b.ct-T1)/(T2-T1);p.x=b.tx;p.y=b.ty;p.z=b.z0-4+(-6-(b.z0-4))*e*e;if(Math.random()<.8)sparks.spawn(p.x+rnd(-2,2),p.y+rnd(-2,2),p.z+5,rnd(-8,8),rnd(-8,8),rnd(4,12),1,.6,.2,.4,.6,1);}
  else{if(!b.hit){b.hit=1;impactAt(b.tx,b.ty,3.2,26);shake(1);explode(b.tx,b.ty,-2,1.8,[1,.6,.3],0xffa040);}const e=Math.min(1,(b.ct-T2)/(T3-T2));p.z=-6+(b.z0+6)*e;p.x=b.tx+(b.x0-b.tx)*e;p.y=b.ty+(1.5-b.ty)*e;}
  if(b.ct>=T3){b.hit=0;p.z=b.z0;return true;}return false;},
 rockSpray(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;}const N=ph?4:3;if(b.k<N&&b.ct>b.k*.55){b.k++;const w=b.core.wp;for(let k=0;k<9;k++){const a=(k-4)*.13+rnd(-.04,.04);_v.set(P.x-w.x,P.y-w.y,-w.z).normalize();fireEB(w.x,w.y,w.z+3,(_v.x+a)*15,(_v.y+rnd(-.08,.08))*15,_v.z*15,'b');}for(let k=0;k<10;k++)fire.spawn(w.x,w.y,w.z+3,rnd(-6,6),rnd(-6,6),rnd(6,14),1,.5,.2,.5,.6,0);shake(.2);SFX.eshot&&SFX.eshot(w.x);}return b.ct>N*.55+.8;},
 drillTorpedo(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;toast('드릴 어뢰 — 쏴서 떨어뜨릴 수 있다!',true);}const N=ph?4:3;
  if(b.k<N&&b.ct>.3+b.k*.35){b.k++;const w=b.core.wp;const e=addEnemy('emis',w.x+(b.k%2?-2:2),w.y-1,w.z+4,{hold:0,scale:1.6});if(e){e.hp=e.max=3;e.v=V3(rnd(-8,8),rnd(-4,4),14);e.home=2.2;const s=glow(0xffa040,1.4,.9,true);e.m.add(s);}SFX.missile&&SFX.missile(w.x);}return b.k>=N&&b.ct>2;}
});
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const b=mid;if(b&&b.key==='driller'&&b.g.userData.drill){const fast=clock-(b.drillT||-9)<.1;b.g.userData.drill.rotation.z+=d*(fast?22:6);b.g.userData.hg.material.opacity=.5+.4*Math.sin(clock*8);
  if(Math.random()<(fast?.9:.25)){const w=b.core.wp;sparks.spawn(w.x+rnd(-2,2),w.y+rnd(-2,2),w.z+rnd(4,8),rnd(-6,6),rnd(-6,6),rnd(2,8),1,.7,.3,.3,.4,1);}}};}
/* 중간보스 목록에 추가(모든 섹터에서 무작위로 등장 가능) — 네온 메갈로폴리스 전용 지정 */

/* ---------- 재시작 시 첫 스테이지 무작위 ---------- */
const RS75={pending:null};
{const _sc=stageCleared;stageCleared=function(){try{const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);if(k&&k!=='hyper'){save.clearedSec=save.clearedSec||[];if(!save.clearedSec.includes(k)){save.clearedSec.push(k);persist();}}}catch(e){}return _sc.apply(this,arguments);};}
function rsPickFirst(){const C=(save.clearedSec||[]).filter(k=>SECTORS[k]&&(SECTORS[k].risk||1)<=3&&!['hyper','vortex','abyss','colossus'].includes(k));if(!C.length||(save.runs||0)<2)return null;
 const pool=[...new Set(['nebula',...C])];const last=save.lastFirst;let k;let tries=0;do{k=pick(pool);tries++;}while(k===last&&pool.length>1&&tries<10);save.lastFirst=k;try{persist();}catch(e){}return k;}
{const _nr=newRun;newRun=function(){RS75.pending=rsPickFirst();return _nr.apply(this,arguments);};}
{const _ss=startStage;startStage=function(sc){if(RS75.pending&&sc===SECTORS.nebula&&stage===1){const k=RS75.pending;RS75.pending=null;if(SECTORS[k]&&k!=='nebula'){sc=SECTORS[k];setTimeout(()=>{if(state==='play')toast(`출격 지점: ${SECTORS[k].name}`,true);},1200);}}else RS75.pending=null;return _ss.call(this,sc);};}
window.__armada.rs75={rsPickFirst};
try{initTestRoom();}catch(e){}
