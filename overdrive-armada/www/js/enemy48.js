/* 오버드라이브 아마다 v18.9 — 특징 있는 일반 적 4종
   · 위상 도약기(blinker): 1.6초마다 순간이동, 잔상을 남기고 착지 직후 3갈래 사격
   · 산란 포드(brood): 느린 모함 포드, 자폭 드론을 연달아 방출 — 먼저 잡을수록 이득
   · 궤도 포격함(mortar): 멀리서 내 위치에 포격 원을 그리고 낙하탄 — 계속 움직여야 함
   · 레이저 소인함(sweeper): 화면 옆에서 내 높이로 수평 레이저를 긋는다 — 위아래로 회피 */
'use strict';
const lv48=()=>Math.min(1.35,diff());
const leave48=(e,d,v)=>{e.pos.z+=v*d;};
ENEMY.blinker={r:1.2,hp:7,score:420,xp:4,build(){const g=E0(),Mt=bossMat(0x3a2a5a,0xb070ff);g.add(mesh(GEO.oct,Mt.H,0,0,0,0,0,0,[.9,.9,1.4]));
 const r=mesh(GEO.torT||new THREE.TorusGeometry(1,.07,6,32),glowM(0xc890ff,2.6),0,0,0,PI/2,0,0,1.25);g.add(r);g.add(glow(0xb070ff,2.2,.7,true));g.userData.rr=r;g.userData.mz.push(V3(0,0,1.2));return g;}};
ENEMY.blinker.upd=(e,d)=>{const p=e.pos;e.m.userData.rr.rotation.z+=d*4;
 if(e.st===0){p.z+=62*d;if(p.z>=e.hold){e.st=1;e.t=0;e.bt=.8;}}
 else if(e.st===1){e.bt-=d;if(e.bt<=0){e.bt=rnd(1.4,1.9)/lv48();const ox=p.x,oy=p.y;for(let i=0;i<10;i++)sparks.spawn(ox,oy,p.z,rnd(-6,6),rnd(-6,6),rnd(-3,3),1.2,.6,2,.35,.7,1.5);ring(ox,oy,p.z,1.2,0xb070ff,.3);
   p.x=e.x0=clamp(P.x+rnd(-8,8),-10,10);p.y=e.y0=rnd(-2,5);ring(p.x,p.y,p.z,1.6,0xe0c0ff,.35);SFX.whoosh&&SFX.whoosh(p.x*.3);
   setTimeout(()=>{if(!e.alive||state!=='play')return;aimAt(muzzleW(e,V3()),P.x,P.y,26+stage,'v',3,2.6);},350);}
  if(e.t>9)e.st=2;}else leave48(e,d,50);};
ENEMY.brood={r:2.4,hp:30,score:900,xp:9,build(){const g=E0(),Mt=bossMat(0x3a5a3a,0x80ff60);g.add(mesh(GEO.sph,Mt.H,0,0,0,0,0,0,[1.5,1.15,2.1]));
 for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;g.add(mesh(GEO.sph,glowM(0x9aff70,1.6),Math.cos(a)*1.25,Math.sin(a)*.95,.2,0,0,0,.38));}
 g.add(Cz(.5,.8,1,Mt.D,0,0,-1.9,10));const c=glow(0x9aff70,3,.5,true);c.position.z=1.6;g.add(c);g.userData.c=c;g.userData.mz.push(V3(0,0,2));return g;}};
ENEMY.brood.upd=(e,d)=>{const p=e.pos;e.m.rotation.z+=d*.4;e.m.userData.c.material.opacity=.4+.3*Math.sin(e.t*5);
 if(e.st===0){p.z+=26*d;if(p.z>=Math.min(e.hold,-78)){e.st=1;e.t=0;e.sp=1.2;}}
 else if(e.st===1){p.x=e.x0+Math.sin(e.t*.5)*2.5;e.sp-=d;if(e.sp<=0&&enemies.length<44){e.sp=rnd(2.2,3)/lv48();windup(e,.5,()=>{for(const s of[-1,1]){const k=addEnemy('kami',p.x+s*1.6,p.y,p.z+2,{scale:1,hold:p.z+14});k.hp=k.max=Math.max(1,k.hp*.6);}},false);}
  if(e.t>13)e.st=2;}else leave48(e,d,30);};
ENEMY.mortar={r:2,hp:20,score:650,xp:6,build(){const g=E0(),Mt=bossMat(0x5a4a3a,0xff9040);g.add(B(3,1.1,3.6,Mt.H,0,0,0,0,0,0,2));
 const t=new THREE.Group();t.position.y=.8;t.add(mesh(GEO.sph,Mt.D,0,0,0,0,0,0,.9));t.add(Cz(.32,.42,2.2,M.metal,0,.6,.9,10));t.children[1].rotation.x=-.9;g.add(t);
 const c=glow(0xff9040,1.4,.8,true);c.position.set(0,1.6,1.6);g.add(c);g.userData.mz.push(V3(0,1.6,1.6));return g;}};
ENEMY.mortar.upd=(e,d)=>{const p=e.pos;
 if(e.st===0){p.z+=40*d;if(p.z>=-96){e.st=1;e.t=0;e.fire=1.2;}}
 else if(e.st===1){p.x=e.x0+Math.sin(e.t*.35)*2;e.fire-=d;if(e.fire<=0){e.fire=rnd(2.6,3.4)/lv48();const n=stage>=4?2:1;const mw=muzzleW(e,V3());ring(mw.x,mw.y,mw.z,.8,0xff9040,.3);SFX.boom&&SFX.boom(1,mw.x,mw.z);
   for(let k=0;k<n;k++){const x=clamp(P.x+(k?rnd(-4,4):PV.x*.5),-BX,BX),y=clamp(P.y+(k?rnd(-2,2):PV.y*.5),BYL,BYH);teleCircle(x,y,1.8,1.35+k*.2,tt=>impactAt(tt.x,tt.y,1.8,22),null,0xff9040);}}
  if(e.t>14)e.st=2;}else leave48(e,d,35);};
ENEMY.sweeper={r:1.6,hp:14,score:560,xp:5,build(){const g=E0(),Mt=bossMat(0x2a4a50,0x40ffd0);g.add(B(1.2,.8,5,Mt.H,0,0,0,0,0,0,2));g.add(B(3.4,.18,1.6,Mt.D,0,0,-.8));
 const em=mesh(GEO.sph,glowM(0x40ffd0,2.6),0,0,2.6,0,0,0,.45);g.add(em);g.add(glow(0x40ffd0,1.8,.6,true));g.userData.mz.push(V3(0,0,2.7));return g;}};
ENEMY.sweeper.upd=(e,d)=>{const p=e.pos;
 if(e.st===0){p.z+=55*d;p.x+=(e.x0-p.x)*Math.min(1,d*2);if(p.z>=-84){e.st=1;e.t=0;e.fire=.9;}}
 else if(e.st===1){p.y+=(P.y-p.y)*Math.min(1,d*.8);e.fire-=d;if(e.fire<=0&&e.wind<=0){e.fire=rnd(3.6,4.4)/lv48();beamLine(muzzleW(e,V3()),0,P.y,0,{tele:1.05/lv48(),fire:.45,w:.45,color:0x40ffd0,dmg:20});}
  if(e.t>12)e.st=2;}else leave48(e,d,45);};
Object.assign(W,{
 blinkers(){for(let i=0;i<3;i++)addEnemy('blinker',-6+i*6,rnd(0,4),-210-i*8,{hold:rnd(-62,-50)});},
 brood(){addEnemy('brood',rnd(-4,4),rnd(1,3),-220,{hold:-80});for(let i=0;i<2;i++)addEnemy('fighter',(i?5:-5),2,-215,{hold:-55});},
 mortars(){const n=stage>=4?2:1;for(let i=0;i<n;i++)addEnemy('mortar',n>1?(i?6:-6):rnd(-5,5),-2.5,-230-i*10);},
 sweepers(){const s=Math.random()<.5?-1:1;addEnemy('sweeper',s*9.5,rnd(0,3),-220,{});if(stage>=4)addEnemy('sweeper',-s*9.5,rnd(0,3),-240,{});},
});
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);const s=stage+(loop||0)*4;if(s>=1&&run&&run.st>14)p.push('blinkers');if(s>=2)p.push('brood','sweepers');if(s>=3)p.push('mortars','blinkers');return p;};}
window.__armada.enemy48=['blinker','brood','mortar','sweeper'];
