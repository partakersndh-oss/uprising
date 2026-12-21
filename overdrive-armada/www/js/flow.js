/* 오버드라이브 아마다 — 보스/중간보스, 스테이지 연출, 메타(격납고·임무·광고 슬롯), 메인 루프 */
'use strict';
let state='title',run=null,boss=null,mid=null,clock=0,bossDelay=0;

/* ================= 보스 ================= */
function initParts(bb){const s=bb.g.scale.x;bb.parts.forEach(p=>{p.wp=V3();p.alive=true;p.owner=bb;p.r*=s;p.max=p.hp;p.ft=rnd(1.5,3);});}
function updParts(bb){bb.g.updateMatrixWorld(true);for(const p of bb.parts){if(p.off){_v.copy(p.off);p.wp.copy(p.obj.localToWorld(_v));}else p.obj.getWorldPosition(p.wp);}}
const gunsOf=bb=>bb.parts.filter(p=>p.alive&&p.obj.userData&&p.obj.userData.ch);
function aimTurrets(bb){for(const p of bb.parts){const y=p.obj.userData&&p.obj.userData.yaw;if(!y||!p.alive)continue;_v.set(P.x,P.y,0);y.parent.worldToLocal(_v);y.rotation.y=Math.atan2(_v.x,_v.z);}}
const POSE={valkyrie:{s:2.1,y:1,yaw:0,front:-30},specter:{s:2.2,y:.6,yaw:.12,front:-32},helios:{s:2,y:-3.4,yaw:.34,front:-28},nemesis:{s:1.6,y:-1.6,yaw:.24,front:-34},charon:{s:2,y:1,yaw:0,front:-40},omega:{s:1.7,y:-1.2,yaw:.26,front:-34}};
const ENG={valkyrie:'VALKYRIE SQUADRON LEADER',specter:'SPECTER STEALTH COMMAND',helios:'HELIOS-CLASS BATTLESHIP',nemesis:'NEMESIS-CLASS CARRIER',charon:'CHARON ORBITAL FORTRESS',omega:'OMEGA FLAGSHIP'};
function spawnBoss(forced){const def=forced||BOSSES[(stage-1)%BOSSES.length],b=def.build(),early=loop?1:stage===1?.5:stage===2?.7:stage===3?.85:1,hm=hpMul()*early,pose=POSE[def.key];b.g.scale.setScalar(pose.s);b.parts.forEach(p=>{p.hp=p.kind==='core'?def.hp*hm:p.hp*hm;});b.g.position.set(0,1.5,-330);scene.add(b.g);
 boss={def,...b,pose,st:'enter',t:0,atk:2.2,cur:null,ct:0,a:0,n:0,pi:-1,zEnd:pose.front-b.front*pose.s};initParts(boss);boss.core=boss.parts.find(p=>p.kind==='core');boss.shieldUp=true;
 const sh=new THREE.Group();sh.add(mesh(GEO.ico1,new THREE.MeshBasicMaterial({color:0x60d0ff,wireframe:true,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));sh.add(mesh(GEO.sph,basicAdd(0x3090ff,.08)));scene.add(sh);boss.shell=sh;
 boss.pulse=[];const seen=new Set();b.g.traverse(o=>{const m=o.material;if(m&&m.emissiveIntensity>=2.5&&!seen.has(m)){seen.add(m);m.userData.ph=rnd(0,6);boss.pulse.push(m);}});
 flare(0,pose.y,-260,140,0x9ad8ff,1.2);ring(0,pose.y,-260,12,0x9ad8ff,1);run.warpT=1.4;SFX.warp();
 $('lb').classList.add('on');$('bcEng').textContent=ENG[def.key];$('bcName').textContent=def.name;$('bcSub').textContent=def.sub;const bc=$('bcard');bc.classList.remove('go');void bc.offsetWidth;bc.classList.add('go');setTimeout(()=>$('lb').classList.remove('on'),4300);
 $('bossbar').hidden=false;$('bossname').textContent=def.name;$('bosssub').textContent=def.sub;musMode('boss',2);SFX.roar();}
function passiveGuns(bb,d,rate){for(const p of gunsOf(bb)){const ch=p.obj.userData.ch;if(p.cw>0){p.cw-=d;ch.material.opacity=1-p.cw/.75;ch.scale.setScalar(1+(1-p.cw/.75)*2.5);if(p.cw<=0){ch.material.opacity=0;aimAt(p.wp,p.lx,p.ly,24+stage*1.5,'b',1);}continue;}
  p.ft-=d*rate;if(p.ft<=0){p.ft=rnd(2.2,3.4);p.cw=.75;p.lx=P.x;p.ly=P.y;teleLine(p.wp,V3(P.x,P.y,0),.75,0xff7030,.04);}}}
const arcs=[];
function arcMissile(from,tx,ty,dur){const m=new THREE.Mesh(misGeo,misMat);m.scale.setScalar(2);scene.add(m);arcs.push({m,a:from.clone(),b:V3(tx,ty,0),t:0,dur,h:rnd(8,14)});}
function updateArcs(d){for(let i=arcs.length-1;i>=0;i--){const a=arcs[i];a.t+=d;const k=Math.min(1,a.t/a.dur);_v.lerpVectors(a.a,a.b,k);_v.y+=Math.sin(k*PI)*a.h;a.m.lookAt(_v);a.m.rotateY(PI);a.m.position.copy(_v);fire.spawn(_v.x,_v.y,_v.z,0,0,0,1.2,.5,.15,.3,1,0);if(k>=1){scene.remove(a.m);arcs.splice(i,1);}}}
function impactAt(x,y,r,dmg=26){explode(x,y,0,1.8,[1,.5,.2],0xff6a30);if(P.alive&&Math.hypot(P.x-x,P.y-y)<r)hurt(dmg);for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(Math.hypot(m.x-x,m.y-y)<r)removeWing(j);}}
const PAT={
 volley(b,d,ph){const gs=gunsOf(b);if(!gs.length)return true;if(b.n===0){b.n=1;b.ct=0;b.lx=P.x;b.ly=P.y;gs.forEach(p=>teleLine(p.wp,V3(P.x,P.y,0),.95,0xff6030,.06));SFX.charge(.95,0,.08);}
  b.ct+=d;gs.forEach(p=>{const ch=p.obj.userData.ch;ch.material.opacity=Math.min(1,b.ct/.95);ch.scale.setScalar(1+b.ct*3);});
  if(b.ct>=.95){gs.forEach(p=>{p.obj.userData.ch.material.opacity=0;aimAt(p.wp,b.lx,b.ly,(20+stage*1.5)*Math.min(1.2,diff()),'b',diff()<.8?3:ph?7:5,2.3);});return true;}},
 spiral(b,d,ph){b.ct+=d;b.tt+=d;if(b.tt<.6){if(!b.n){b.n=1;ring(b.core.wp.x,b.core.wp.y,b.core.wp.z+3,2,0xff3060,.6);SFX.charge(.6,0,.07);}return;}
  const iv=.075/Math.min(1.2,diff());while(b.ct>=iv){b.ct-=iv;b.a+=.4;const arms=ph?3:2;for(let k=0;k<arms;k++){const a=b.a+k*TAU/arms,w=b.core.wp;fireEB(w.x,w.y,w.z+3,Math.cos(a)*9,Math.sin(a)*7,19+stage*1.5,'b');}}if(b.tt>3.6)return true;},
 megaBeam(b,d,ph){b.ct+=d;const mc=b.g.userData.mc;mc.material.opacity=Math.min(1,b.ct/1.5);mc.scale.setScalar(3+b.ct*6);if(Math.random()<.6){const w=mc.getWorldPosition(_v2);rndDir(_v);sparks.spawn(w.x+_v.x*6,w.y+_v.y*6,w.z+_v.z*6,-_v.x*14,-_v.y*14,-_v.z*14,1.6,1.1,.5,.4,.8,0);}
  if(b.n===0){b.n=1;SFX.charge(2.2,0,.12);toast('주포 충전 — 조준원을 벗어나세요!',true);const from=mc.getWorldPosition(V3());teleCircle(P.x,P.y,2.4,2.4,t=>{bigBeam(from,t.x,t.y,2.4,.8,0xffb060);mc.material.opacity=0;},t=>{if(t.t<1.1){t.x+=(P.x-t.x)*.1;t.y+=(P.y-t.y)*.1;}else if(!t.locked){t.locked=true;(t.ring.material.color&&t.ring.material.color.setHex(0xffffff));toast('조준 고정! 지금 이동!',true);}});}
  if(b.ct>3.4){return true;}},
 flak(b,d,ph){if(b.n)return b.ct+=d,b.ct>.8;b.n=1;const gs=gunsOf(b);const src=gs.length?gs:[b.core];for(let k=0;k<(ph?8:5);k++){const p=pick(src);aimAt(p.wp,P.x+rnd(-5,5),P.y+rnd(-3,3),20,'f',1,0,{burst:rnd(.9,1.3)});}},
 impact(b,d,ph){if(b.n===0){b.n=1;b.ct=0;const n=diff()<.8?4:ph?7:5;const from=b.core.wp.clone();for(let k=0;k<n;k++){const x=clamp(P.x+(k?rnd(-6,6):0),-BX,BX),y=clamp(P.y+(k?rnd(-3,3):0),BYL,BYH);teleCircle(x,y,1.9,1.5+k*.12,t=>impactAt(t.x,t.y,1.9));arcMissile(from,x,y,1.5+k*.12);}toast('미사일 낙하 지점 경고!',true);}b.ct+=d;return b.ct>2.3;},
 zones(b,d,ph){if(b.n===0){b.n=1;b.ct=0;const n=diff()<.8?2:ph?4:3;for(let k=0;k<n;k++){const x=k?rnd(-8,8):P.x,y=k?rnd(-2,4):P.y;teleZone(clamp(x,-8,8),clamp(y,-2,4.5),6,5,1.6,t=>{for(let e=0;e<4;e++)explode(t.x+rnd(-2.6,2.6),t.y+rnd(-2.2,2.2),rnd(-2,0),1.4,[1,.45,.2],0xff6a30);if(P.alive&&Math.abs(P.x-t.x)<3.1&&Math.abs(P.y-t.y)<2.6)hurt(28);});}toast('융단 폭격 구역!',true);}b.ct+=d;return b.ct>2.2;},
 launch(b,d,ph){const hs=b.parts.filter(p=>p.alive&&p.kind==='hangar');if(!hs.length)return true;if(b.n)return b.ct+=d,b.ct>1.2;b.n=1;for(const h of hs){for(let k=0;k<(ph?4:3);k++)addEnemy('interceptor',h.wp.x+rnd(-1.5,1.5),h.wp.y+rnd(-1,1),h.wp.z+2,{hold:rnd(-48,-36),scale:1.3});flare(h.wp.x,h.wp.y,h.wp.z,10,0xffc090);}toast('함재기 사출!',true);},
 laserV(b,d){if(!b.n){b.n=1;laserWall(b.core.wp,true);}return walls.length===0&&(b.ct+=d)>.3;},
 laserH(b,d){if(!b.n){b.n=1;laserWall(b.core.wp,false);}return walls.length===0&&(b.ct+=d)>.3;},
 cross(b,d){if(!b.n){b.n=1;laserWall(b.core.wp,true,{spd:4});laserWall(b.core.wp,false,{spd:3,tele:1.6});}return walls.length===0&&(b.ct+=d)>.3;},
 nova(b,d,ph){b.ct+=d;const w=b.core.wp;if(b.n===0){b.n=1;ring(w.x,w.y,w.z+3,3,0xff3060,.9);SFX.charge(.9,0,.08);}
  if(b.ct>.9&&b.n<(ph?4:3)){b.n++;b.ct=.4;const ga=Math.atan2(P.y-w.y,P.x-w.x)+rnd(-.3,.3);for(let k=0;k<30;k++){const a=k/30*TAU;let da=Math.abs(((a-ga+PI*3)%TAU)-PI);if(da<.42)continue;fireEB(w.x,w.y,w.z+3,Math.cos(a)*8,Math.sin(a)*6.5,18,'b');}}return b.n>=(ph?4:3)&&b.ct>.8;},
 rail(b,d,ph){const rail=b.g.userData.rail;b.ct+=d;rail.material.opacity=Math.min(1,b.ct);rail.scale.setScalar(2+b.ct*7);
  const pr=b.parts.filter(p=>p.kind==='prong'&&p.alive);pr.forEach(p=>{const em=p.obj.userData.em;em.material.opacity=Math.min(1,b.ct*1.2);em.scale.setScalar(2+b.ct*2);});
  if(b.n===0){b.n=1;SFX.charge(1.9,0,.12);b.lx=P.x;b.ly=P.y;const src=pr.length?pr.map(p=>p.wp):[b.core.wp];b.tls=src.map(w=>teleLine(w,V3(P.x,P.y,0),1.9,0x60d0ff,.07,null,t=>{if(t.t<.95){b.lx+=(P.x-b.lx)*.06;b.ly+=(P.y-b.ly)*.06;}else if(!t.lk){t.lk=1;t.m.material.color.setHex(0xffffff);}t.b.set(b.lx,b.ly,0);}));teleCircle(P.x,P.y,1.6,1.9,null,t=>{if(t.t<.95){t.x=b.lx;t.y=b.ly;}else if(!t.locked){t.locked=true;(t.ring.material.color&&t.ring.material.color.setHex(0xffffff));}},0x60d0ff);}
  if(b.ct>=1.9&&b.n===1){b.n=2;const w=rail.getWorldPosition(V3());bigBeam(w,b.lx,b.ly,1.3,.45,0x60d0ff);rail.material.opacity=0;pr.forEach(p=>p.obj.userData.em.material.opacity=0);}return b.ct>2.6;},
 homing(b,d,ph){const pods=b.parts.filter(p=>p.alive&&p.kind==='pod');const src=pods.length?pods:[b.core];if(b.n===0){b.n=1;b.ct=0;teleCircle(P.x,P.y,1.2,.95,null,t=>{t.x=P.x;t.y=P.y;},0xb04aff);SFX.charge(.95,0,.06);toast('락온 경보!',true);}
  b.ct+=d;if(b.ct>=.95&&b.n===1){b.n=2;for(const p of src)for(let k=0;k<(ph?5:3);k++)fireEB(p.wp.x+rnd(-1,1),p.wp.y+rnd(-1,1),p.wp.z+1,rnd(-10,10),rnd(-4,10),9,'v',{home:2.4});}return b.ct>1.6;},
 curtain(b,d,ph){if(b.n===0){b.n=1;b.ct=0;b.gx=clamp(P.x+rnd(-5,5),-8,8);teleZone(b.gx,1,4.4,11,1.3,null,0x40ffc0);toast('포열 탄막 — 틈을 찾아라!',true);}b.ct+=d;
  if(b.ct>=1.3&&b.n===1){b.n=2;const z=b.core.wp.z+4;for(let x=-12;x<=12;x+=1.5){if(Math.abs(x-b.gx)<2.4)continue;for(let y=-4;y<=6.5;y+=2.1)fireEB(x,y,z,0,0,17,'v');}}return b.ct>2;},
 lattice(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const step=4.6,off=rnd(0,step);for(let x=-13+off;x<=13;x+=step)beamLine(b.core.wp,x,1,PI/2,{tele:1.7/Math.min(1.2,D),fire:.9,w:.42});toast('레이저 포대 격자 사격 — 광선 사이 틈으로!',true);SFX.charge(1.5,0,.07);b.off=off;}
  if(ph&&b.n===1&&b.ct>2.9/Math.min(1.2,D)){b.n=2;const step=4.6;for(let x=-13+b.off+step/2;x<=13;x+=step)beamLine(b.core.wp,x,1,PI/2,{tele:1.3,fire:.9,w:.42});}
  return beams.length===0&&b.ct>.5;},
 latticeH(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const ys=Math.random()<.5?[-2.6,1.6,5.8]:[-4.6,-.4,3.8];for(const y of ys)beamLine(b.core.wp,0,y,0,{tele:1.7/Math.min(1.2,D),fire:.9,w:.42});toast('수평 레이저 — 위아래 틈으로!',true);SFX.charge(1.5,0,.07);b.ys=ys;}
  if(ph&&b.n===1&&b.ct>2.9/Math.min(1.2,D)){b.n=2;for(const y of b.ys)beamLine(b.core.wp,0,y+2.1,0,{tele:1.3,fire:.9,w:.42});}
  return beams.length===0&&b.ct>.5;},
 sweep(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const side=P.x<0?-1:1,tt=1.6/Math.min(1.2,D),ft=1.3;teleZone(side*6.2,1,12.4,13,tt,null,0xff2050);beamLine(b.core.wp,side*12.5,1,PI/2,{tele:tt,fire:ft,w:.7,vx:-side*12.5/(ft*.75),stopX:0});
   toast('주포 광역 레이저 — 반대편으로 피하세요!',true);SFX.charge(tt,side*8,.08);}return beams.length===0&&b.ct>.5;},
 spokes(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const n=ph?4:3,a0=rnd(0,PI),dir=Math.random()<.5?-1:1,rot=dir*(ph?.42:.28)*Math.min(1.3,D);const cx=b.g.position.x,cy=b.pose?b.pose.y+2.5:1.5;
   for(let k=0;k<n;k++)beamLine(b.core.wp,clamp(cx,-3,3),clamp(cy,0,3),a0+k*PI/n,{tele:1.8,fire:3.4,w:.4,rot,rotTele:true,color:0xff5a2a});toast('회전 광선 — 광선 사이 틈을 따라 도세요!',true);SFX.charge(1.8,0,.08);}
  return beams.length===0&&b.ct>.5;},
 phantom(b,d,ph){b.ct+=d;const z=b.g.position.z+3;if(b.n===0){b.n=1;b.ct=0;b.cloak=true;const w=b.core.wp;flare(w.x,w.y,w.z,40,0x30f0d0,.6);ring(w.x,w.y,w.z,4,0x30f0d0,.6);b.g.visible=false;SFX.warp();
   b.xs=[-7,0,7].sort(()=>Math.random()-.5);SFX.teleport(0);b.ghosts=b.xs.map(x=>{const s=glow(0x30f0d0,9,.0,true);s.position.set(x,b.pose.y+1,z);scene.add(s);return s;});toast('광학 위장 — 분신들이 사격합니다!',true);}
  if(b.ghosts)b.ghosts.forEach((s,k)=>{s.material.opacity=Math.min(.8,b.ct*1.5)*(.6+.4*Math.sin(b.ct*20+k));});
  if(b.ct>.5&&b.n===1){b.n=2;b.lx=P.x;b.ly=P.y;b.ghosts.forEach(s=>teleLine(s.position,V3(P.x,P.y,0),.9,0x30f0d0,.06));SFX.charge(.9,0,.06);}
  if(b.ct>1.4&&b.n===2){b.n=3;b.ghosts.forEach(s=>aimAt(s.position,b.lx,b.ly,22*Math.min(1.2,diff()),'v',diff()<.8?3:5,2.6));}
  if(b.ct>2.4){b.ghosts.forEach(s=>scene.remove(s));b.ghosts=null;b.cloak=false;b.g.visible=true;b.g.position.x=b.xs[0];const w=b.core.wp;flare(b.xs[0],b.pose.y,z,50,0x30f0d0,.6);ring(b.xs[0],b.pose.y,z,3,0xffffff,.5);return true;}},
 minefield(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.gx=clamp(P.x+rnd(-4,4),-7,7);teleZone(b.gx,1,5.2,12,1.4,null,0x40ffc0);toast('기뢰 지대 — 통로를 찾아 빠져나가세요!',true);SFX.charge(1.2,0,.06);}
  if(b.ct>1.4&&b.n===1){b.n=2;const z=b.g.position.z+3;for(let x=-12;x<=12;x+=2.3){if(Math.abs(x-b.gx)<2.9)continue;for(const y of[-3,.6,4.2])addEnemy('mine',x,y,z,{scale:1,nopop:true,vz:20});}}return b.ct>2.2;},
 /* 중간보스 전용 */
 broadside(b,d,ph){const gs=gunsOf(b);if(!gs.length)return PAT.impact(b,d,ph);if(b.n===0){b.n=1;b.ct=0;b.lx=P.x;b.ly=P.y;gs.forEach(p=>teleLine(p.wp,V3(P.x,P.y,0),1,0xff6030,.05));SFX.charge(1,0,.08);}
  b.ct+=d;gs.forEach(p=>{const ch=p.obj.userData.ch;ch.material.opacity=Math.min(1,b.ct);ch.scale.setScalar(1+b.ct*2.5);});
  if(b.ct>=1&&b.n<4){b.n++;b.ct=.85;gs.forEach(p=>aimAt(p.wp,b.lx+rnd(-1,1),b.ly,26,'b'));if(b.n===4)gs.forEach(p=>p.obj.userData.ch.material.opacity=0);}return b.n>=4;},
 dash(b,d){if(b.n===0){b.n=1;b.ct=0;b.sx=b.g.position.x;b.tx=clamp(P.x+(P.x>b.sx?4:-4),-9,9);teleLine(V3(b.sx,b.g.position.y,b.g.position.z),V3(b.tx,b.g.position.y,b.g.position.z),.6,0xb04aff,.12);}
  b.ct+=d;if(b.ct>.6){const k=Math.min(1,(b.ct-.6)/.4);b.g.position.x=lerp(b.sx,b.tx,k*k*(3-2*k));b.hx=b.g.position.x;if(Math.random()<.5)fireEB(b.g.position.x,b.g.position.y,b.g.position.z,rnd(-2,2),rnd(-2,2),24,'v');}return b.ct>1.1;},
 needles(b,d,ph){if(b.n)return(b.ct+=d)>1;b.n=1;const w=b.core.wp;for(let k=0;k<(ph?7:5);k++)fireEB(w.x,w.y,w.z+1,(k-2)*4,rnd(-2,4),11,'v',{home:1.8});SFX.charge(.3,0,.05);},
 fan(b,d,ph){if(b.n===0){b.n=1;b.ct=0;b.lx=P.x;b.ly=P.y;teleLine(b.core.wp,V3(P.x,P.y,0),.6,0xb04aff,.08);}b.ct+=d;if(b.ct>=.6&&b.n===1){b.n=2;aimAt(b.core.wp,b.lx,b.ly,26,'v',ph?9:7,2);}return b.ct>1;},
 burst(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;ring(b.core.wp.x,b.core.wp.y,b.core.wp.z+2,2,0xb04aff,.6);SFX.charge(.6,0,.06);}if(b.ct>.6&&b.n<3){b.n++;b.ct=.3;const w=b.core.wp,o=b.n*.2;for(let k=0;k<18;k++){const a=k/18*TAU+o;fireEB(w.x,w.y,w.z+2,Math.cos(a)*8,Math.sin(a)*6,17,'v');}}return b.n>=3&&b.ct>.6;},
};
const PATLIST={helios:['volley','megaBeam','sweep','volley','impact','lattice','flak','megaBeam'],nemesis:['launch','zones','latticeH','volley','launch','sweep','spiral'],charon:['spokes','lattice','nova','latticeH','spiral','spokes','sweep'],omega:['rail','homing','spokes','curtain','rail','sweep','spiral'],
 cruiser:['broadside','impact','broadside'],ace:['dash','needles','dash','fan'],beamer:['lattice','burst','sweep','burst','latticeH'],valkyrie:['volley','dash','needles','sweep','dash','fan','lattice'],specter:['phantom','spokes','needles','latticeH','phantom','curtain','sweep'],
 gemini:['broadside','latticeH','fan','sweep'],arachne:['minefield','broadside','burst','minefield','spokes'],hive:['launch','burst','spokes','launch','fan']};
function runPattern(bb,d,ph,key){if(bb.cur){if(PAT[bb.cur](bb,d,ph)){bb.cur=null;bb.atk=(ph?.8:1.6)/Math.min(1.3,diff());}}else{bb.atk-=d;if(bb.atk<=0){const l=PATLIST[key];bb.pi=(bb.pi+1)%l.length;bb.cur=l[bb.pi];bb.ct=0;bb.n=0;bb.tt=0;}}}
function updateBoss(d){const b=boss;b.t+=d;const u=b.g.userData;
 if(u.r1){u.r1.rotation.z+=d*.9;u.r2.rotation.z-=d*.6;}if(u.cg)u.cg.scale.setScalar((u.cg.userData.base||9)*(1+Math.sin(b.t*5)*.15));
 updParts(b);aimTurrets(b);
 if(b.st==='enter'){const k=Math.min(1,b.t/4.2),e=1-(1-k)**3;const z0=b.pose.z0??-330;b.g.position.set(0,b.pose.y-(b.pose.rise||0)*(1-e),z0+(b.zEnd-z0)*e);b.g.rotation.y=b.pose.yaw*(1-e)*2;if(k>=1){b.st='fight';b.t=0;}return;}
 if(b.st==='dying'){b.dt-=d;b.g.rotation.z+=d*.25;b.g.position.y-=d*1.6;if(b.dt<=0){b.dt=.09;const p=pick(b.parts);explode(p.wp.x+rnd(-4,4),p.wp.y+rnd(-3,3),p.wp.z+rnd(-6,6),rnd(1.6,3.2),[1,.45,.3],0xff6a40);if(Math.random()<.4)spawnDebris(p.wp.x,p.wp.y,p.wp.z,6,3);}
  if(b.t>3.4){const w=b.core.wp;explode(w.x,w.y,w.z+3,8,[1,.8,.5],0xffffff);for(let i=0;i<5;i++)ring(w.x,w.y,w.z+i,4+i*2.5,i%2?0xff2f74:0xffffff,1+i*.25);flare(w.x,w.y,w.z,80,0xffe0c0,1.2);spawnDebris(w.x,w.y,w.z,30,4);flash(1);shake(1.8);
   b.parts.forEach(p=>p.alive=false);scene.remove(b.g);if(b.shell)scene.remove(b.shell);boss=null;$('bossbar').hidden=true;$('lb').classList.remove('on');const bonus=25000*stage*(1+loop);addScore(bonus);SFX.fanfare();banner('보스 격파!',`+${bonus.toLocaleString()} · 코어 +${sector===SECTORS.void?2:1}`,'#ffc847');SFX.tierUp();
   run.bosses++;run.cores+=(sector===SECTORS.void?2:1)+(sector.bossKey?1:0);msProgress('bosses',1);if(sector===SECTORS.hyper)msProgress('hyper',1);slowT=0;tsTarget=1;setTimeout(()=>{if(state==='play'&&P.alive)stageCleared();},3200);}
  return;}
 const ph=b.core.hp<b.core.max*.5;if(ph&&!b.ph2){b.ph2=true;banner('함선 폭주','2단계 공격 패턴 개시','#ff2f74');SFX.alarm();}
 if(b.cur!=='dash')b.g.position.x+=(Math.sin(b.t*.33)*3.2-b.g.position.x)*Math.min(1,d*2);b.g.position.y=b.pose.y+Math.sin(b.t*.55)*1;b.g.rotation.y=b.pose.yaw*Math.sin(b.t*.21);
 if(u.esc){u.esc.forEach((e,k)=>{if(!e.visible)return;const a=b.t*.7+k*TAU/4;e.position.set(Math.cos(a)*4.6,Math.sin(a)*2.1,2+Math.sin(a*2)*.6);e.rotation.z=Math.sin(a)*.5;});u.lead.rotation.z=clamp(-(b.g.position.x-(b.px??b.g.position.x))/Math.max(d,1e-3)*.05,-.7,.7);b.px=b.g.position.x;}if(b.def.key==='charon')b.g.rotation.z=Math.sin(b.t*.25)*.15;
 if(!b.cur)passiveGuns(b,d,(ph?1.3:.9)*diff());runPattern(b,d,ph,b.def.key);
 if(b.shieldUp&&!b.parts.some(p=>p.alive&&p.kind!=='core'&&p.kind!=='flak')){b.shieldUp=false;const w=b.core.wp;for(let i=0;i<120;i++){rndDir(_v);sparks.spawn(w.x+_v.x*b.core.r*1.3,w.y+_v.y*b.core.r*1.3,w.z+_v.z*b.core.r*1.3,_v.x*14,_v.y*14,_v.z*14,.5,1.2,1.7,.8,.9,1.5);}ring(w.x,w.y,w.z+2,b.core.r,0x60d0ff,.6);scene.remove(b.shell);b.shell=null;banner('코어 실드 해제!','지금 코어를 집중 공격하세요','#60d0ff');SFX.nova();}
 if(b.shell){b.shell.position.copy(b.core.wp);b.shell.rotation.y+=d*.5;b.shell.rotation.x+=d*.3;b.shell.scale.setScalar(b.core.r*1.25*(1+Math.sin(b.t*4)*.03));}
 for(const m of b.pulse)m.emissiveIntensity=2.2+Math.sin(b.t*2.4+m.userData.ph)*1.1;}
function bossDown(){const b=boss;if(!b||b.st!=='fight')return;b.st='dying';$('lb').classList.add('on');if(b.shell){scene.remove(b.shell);b.shell=null;}b.t=0;b.dt=0;b.cur=null;clearWalls();clearTeles();bigBeams.forEach(x=>scene.remove(x.g));bigBeams.length=0;slowmo(.35,1.2);clearEB(true);enemies.forEach(e=>e.alive&&killEnemy(e,false));SFX.alarm();}
/* 중간보스 */
function spawnMid(k){const key=MIDS[k]?k:(sector.midKey||pick(Object.keys(MIDS).filter(x=>!MIDS[x].sector))),def=MIDS[key],b=def.build();b.g.scale.multiplyScalar(key==='ace'?1.2:1.5);b.g.position.set(0,1.5,-260);scene.add(b.g);const hp=def.hp*hpMul();
 mid={key,def,...b,st:'enter',t:0,hp,max:hp,atk:1.5,cur:null,ct:0,n:0,pi:-1,a:0,core:null,zEnd:key==='ace'?-38:-46,hx:0};b.parts.forEach(p=>{if(p.kind!=='core')p.hp*=hpMul();});initParts(mid);mid.core=mid.parts.find(p=>p.kind==='core');
 $('bossbar').hidden=false;$('bossname').textContent=def.name;$('bosssub').textContent='중간 보스';mid.pose={y:1.5};banner('중간 보스',def.name,'#b04aff');SFX.alarm();musMode('mid',2);
 if(key==='ace')for(let k=0;k<4;k++)addEnemy('interceptor',rnd(-8,8),rnd(-2,5),-230-k*8,{hold:-45});}
function updateMid(d){const b=mid;b.t+=d;updParts(b);if(b.g.userData.rot)b.g.userData.rot.rotation.z+=d*.8;
 if(b.st==='enter'){const k=Math.min(1,b.t/2.6),e=1-(1-k)**3;b.g.position.set(0,1.5,-260+(260+b.zEnd)*e);if(k>=1){b.st='fight';b.t=0;}return;}
 const ph=b.hp<b.max*.5;if(b.key!=='ace'||b.cur!=='dash'){b.hx=b.key==='ace'?b.hx+(Math.sin(b.t*.8)*6-b.hx)*d:Math.sin(b.t*.4)*3;b.g.position.x=b.hx;}b.g.position.y=1.5+Math.sin(b.t*.7)*1;
 if(b.key==='ace'){b.g.rotation.z=clamp((b.g.position.x-(b.px??b.g.position.x))*-2,-.6,.6);b.px=b.g.position.x;if(b.t%10<d&&b.t>1)for(let k=0;k<3;k++)addEnemy('interceptor',rnd(-8,8),rnd(-2,5),-220,{hold:-45});}
 if((b.key==='cruiser'||b.key==='gemini')&&!b.cur)passiveGuns(b,d,.8*diff());if(b.g.userData.teth){const t=b.g.userData.teth;t.scale.set(10.4,.12+Math.sin(b.t*20)*.05,.12);}runPattern(b,d,ph,b.key);}
function midDown(){const b=mid;if(!b)return;b.st='dead';b.parts.forEach(p=>p.alive=false);clearWalls();clearTeles();const w=b.core.wp;explode(w.x,w.y,w.z,5,[1,.6,.9],0xc060ff);for(let i=0;i<3;i++)ring(w.x,w.y,w.z,3+i*2,0xb04aff,.8+i*.2);spawnDebris(w.x,w.y,w.z,18,3);flare(w.x,w.y,w.z,50,0xd0a0ff,.9);flash(.6);shake(1.2);
 scene.remove(b.g);mid=null;$('bossbar').hidden=true;run.mids++;msProgress('mids',1);addScore(8000*stage);banner('중간 보스 격파!','강화 모듈 선택','#b04aff');clearEB(true);musMode(sector.music,1);slowmo(.4,.8);setTimeout(()=>{if(state==='play'&&P.alive)openCards('중간 보스 격파 보상');},1300);}

/* ================= 스테이지 연출 ================= */
const W={
 line(){const y=rnd(-2,4);for(let i=0;i<6;i++)addEnemy('drone',-8+i*3.2,y,-210-i*4,{amp:.6,ph:i});},
 snake(){const x=rnd(-6,6);for(let i=0;i<8;i++)addEnemy('drone',x,rnd(0,3),-210-i*7,{amp:4,ph:i*.6});},
 ring(){for(let i=0;i<8;i++){const a=i/8*TAU;addEnemy('drone',Math.cos(a)*5,1+Math.sin(a)*3.5,-210,{amp:.5,ph:a});}},
 fighterV(){const c=rnd(-3,3);for(let i=0;i<5;i++){const o=i-2;addEnemy('fighter',c+o*3,2-Math.abs(o)*.6,-220-Math.abs(o)*8,{ph:i,hold:-58-Math.abs(o)*5});}},
 intercept(){for(let i=0;i<6;i++)addEnemy('interceptor',rnd(-9,9),rnd(-2,5),-220-i*5,{hold:rnd(-60,-45)});},
 behind(){toast('후방에서 적 접근!',true);for(let i=0;i<5;i++)addEnemy('interceptor',rnd(-9,9),rnd(-2,5),30+i*4,{from:'back',hold:rnd(-55,-40)});},
 gunship(){addEnemy('gunship',rnd(-4,4),rnd(0,3),-230,{hold:-78});for(let i=0;i<4;i++)addEnemy('drone',rnd(-9,9),rnd(-3,5),-210-i*6,{amp:2,ph:i});},
 kami(){for(let i=0;i<3+Math.min(3,stage);i++)addEnemy('kami',rnd(-8,8),rnd(-3,5),-210-i*10,{hold:rnd(-55,-40)});},
 sniper(){for(let i=0;i<(stage>=3?2:1);i++)addEnemy('sniper',rnd(-7,7),rnd(-1,5),-240,{});W.line();},
 bomber(){addEnemy('bomber',rnd(-4,4),rnd(1,4),-230,{hold:-70});for(let i=0;i<4;i++)addEnemy('interceptor',rnd(-9,9),rnd(-2,5),-220-i*5,{hold:-50});},
 frigate(){addEnemy('frigate',rnd(-4,4),rnd(0,2),-240,{hold:-80});},
 rocks(){for(let i=0;i<3;i++)addEnemy(Math.random()<.25?'rockgun':'rock',rnd(-10,10),rnd(-3,5),-230-i*14,{amp:rnd(-1.5,1.5),scale:1.3});},
};
function wavePool(){const s=stage+loop*4,p=['line','snake','ring','fighterV','intercept'];if(s>=1&&run.st>20)p.push('gunship','kami');if(s>=2)p.push('sniper','behind','bomber');if(s>=3)p.push('frigate','sniper');
 if(sector===SECTORS.asteroid)p.push('rocks','rocks','rocks');if(sector===SECTORS.void)p.push('frigate','sniper');return p;}
function makePlan(sc){if(sc===SECTORS.hyper)return[{t:12,ev:'gate'},{t:20,ev:'rush'},{t:34,ev:'gate'},{t:42,ev:'swarm'},{t:56,ev:'boss'}];
 return[{t:15,ev:'gate'},{t:24,ev:'event'},{t:33,ev:'mid'},{t:41,ev:'gate'},{t:50,ev:'event'},{t:57,ev:'gate'},{t:68,ev:'boss'}];}
function startEvent(kind){if(kind==='event')kind=sector===SECTORS.void?pick(['ambush','elite','swarm']):sector===SECTORS.fleet?pick(['swarm','bombers','elite']):pick(['swarm','bombers','ambush','elite']);
 SFX.alarm();run.event={kind,t:0,n:0};
 const T={swarm:['대편대 습격','적 요격기 대편대가 사방에서 몰려온다'],bombers:['폭격기 편대','기뢰 투하 전 격추하라'],ambush:['매복','공간 도약 반응 다수 감지'],elite:['정예 함대','강화된 적 함선 접근'],rush:['차단벽 연속 구간','레이저 차단벽 밀집 지대']}[kind];banner(T[0],T[1],'#ff7a40');}
function updateEvent(d){const e=run.event;e.t+=d;
 if(e.kind==='swarm'){if(e.t>e.n*1.6&&e.n<6){const back=e.n%2===1;if(back)toast('후방 편대 접근!',true);const cx=rnd(-5,5);for(let k=0;k<7;k++){const a=k/7*TAU;addEnemy('interceptor',cx+Math.cos(a)*3.5,1.5+Math.sin(a)*2.5,back?16+k*.4:-210-k*3,{from:back?'back':null,hold:rnd(-62,-40)});}e.n++;}if(e.t>11)run.event=null;}
 else if(e.kind==='bombers'){if(e.n===0){for(let k=0;k<3;k++)addEnemy('bomber',-6+k*6,rnd(1,4),-230-k*10,{hold:-70-k*4});for(let k=0;k<6;k++)addEnemy('interceptor',rnd(-9,9),rnd(-2,5),-220,{hold:-50});e.n=1;}if(e.t>8)run.event=null;}
 else if(e.kind==='ambush'){if(e.t>e.n*.5&&e.n<10){const a=rnd(0,TAU);addEnemy(Math.random()<.3?'gunship':'fighter',clamp(P.x+Math.cos(a)*8,-10,10),clamp(P.y+Math.sin(a)*4,-3,6),rnd(-55,-35),{warp:true,hold:-40});e.n++;}if(e.t>7)run.event=null;}
 else if(e.kind==='elite'){if(e.n===0){addEnemy('frigate',0,1,-240,{hold:-80,elite:true});addEnemy('gunship',-6,2,-230,{hold:-72,elite:true});addEnemy('gunship',6,2,-230,{hold:-72,elite:true});e.n=1;}if(e.t>9)run.event=null;}
 else if(e.kind==='rush'){if(e.t>e.n*.85&&e.n<10){spawnObstacle();e.n++;}if(e.t>10)run.event=null;}}
function director(d){if(boss||mid||bossDelay>0||run.clearing)return;run.st+=d;
 const ev=run.plan[run.pi];if(ev&&run.st>=ev.t){run.pi++;if(ev.ev==='gate')spawnGate();else if(ev.ev==='mid')spawnMid();else if(ev.ev==='boss'){bossDelay=3;banner('경고',`${tr((sector.bossKey?SPECIAL_BOSSES[sector.bossKey]:BOSSES[(stage-1)%BOSSES.length]).name)} ${tr('접근 중')}`,'#ff2f74');SFX.alarm();if(sector===SECTORS.hyper){toast('회랑 이탈 — 감속');}}else startEvent(ev.ev);}
 if(run.event)updateEvent(d);
 run.waveT-=d;if(run.waveT<=0){const busy=run.event?.5:1;if(Math.random()<busy)W[pick(wavePool())]();run.waveT=Math.max(1.3,3.2-stage*.22-loop*.4)*rnd(.8,1.2)*(sector===SECTORS.fleet?.7:sector===SECTORS.hyper?1.6:1);}
 if(sector===SECTORS.hyper){run.obsT=(run.obsT??2)-d;if(run.obsT<=0){spawnObstacle();run.obsT=rnd(1.8,2.8);}}
 if(typeof extDirector==="function")extDirector(d);
 if(sector===SECTORS.storm){run.boltT=(run.boltT??3)-d;if(run.boltT<=0){run.boltT=rnd(3,4.6)/Math.min(1.3,diff());const x=clamp(P.x+rnd(-3,3),-BX,BX),y=clamp(P.y+rnd(-2,2),BYL,BYH);teleCircle(x,y,2,1.4,t=>lightning(t.x,t.y,2),null,0x80a0ff);SFX.charge(1.2,x,.04);}}
 if(sector===SECTORS.wreck){run.wrT=(run.wrT??2)-d;if(run.wrT<=0){addEnemy('wreck',rnd(-11,11),rnd(-4,6),-240,{amp:rnd(-1,1),scale:rnd(1.1,1.6)});run.wrT=rnd(1.6,2.8);}}
 if(sector===SECTORS.asteroid){run.rockT=(run.rockT??1)-d;if(run.rockT<=0){addEnemy('rock',rnd(-11,11),rnd(-4,6),-240,{amp:rnd(-1,1),scale:rnd(1,1.7)});run.rockT=rnd(.9,1.8);}}}
function updateProgress(){const end=run.plan[run.plan.length-1].t;$('progFill').style.width=Math.min(100,run.st/end*100)+'%';}

/* ================= 런 흐름 ================= */
function clearWorld(){enemies.forEach(e=>scene.remove(e.m));enemies.length=0;clearEB(false);pbs.forEach(killPB);gates.forEach(g=>{scene.remove(g.g);g.sides.forEach(s=>{s.tex.dispose();s.plane.material.dispose();});});gates.length=0;pickups.forEach(k=>scene.remove(k.g));pickups.length=0;missiles.forEach(m=>scene.remove(m.m));missiles.length=0;
 obstacles.forEach(o=>scene.remove(o.g));obstacles.length=0;arcs.forEach(a=>scene.remove(a.m));arcs.length=0;clearTeles();clearWalls();bigBeams.forEach(b=>scene.remove(b.g));bigBeams.length=0;
 if(boss){scene.remove(boss.g);if(boss.shell)scene.remove(boss.shell);boss=null;}$('lb').classList.remove('on');if(mid){scene.remove(mid.g);mid=null;}$('bossbar').hidden=true;bossDelay=0;while(wing.length){const w=wing.pop();scene.remove(w.m);w.tr.dispose();}laserBeams.forEach(b=>b.visible=false);SFX.laser(false);}
function newRun(){auInit();run={score:0,kills:0,coins:0,combo:0,comboT:0,gates:0,mids:0,bosses:0,cores:0,st:0,revived:false,freeRev:false,doubled:false,plan:[],pi:0,waveT:2};stage=1;loop=0;
 const F=FRAMES[save.frame];Object.assign(P,{lastHit:0,frame:save.frame,weapon:save.weapon,spd:F.spd,maxShield:F.shield+save.up.shield*10,wlv:1+save.up.power,bombs:3+save.up.bomb,magnet:1+save.up.magnet*.2,xpMul:1+save.up.xp*.1,subs:{missile:0,orbit:0,nova:0},wingLv:1,xp:0,alive:true,inv:2.5,x:0,y:0,fireT:0,misT:1,novaT:5,megaT:3});
 P.shield=P.maxShield;clearWorld();setTier(1);P.grp.visible=true;setTimeout(()=>{if(state==='play')addWing(2+save.up.fleet);},700);showScreen(null);$('hud').hidden=false;startStage(SECTORS.nebula);}
function startStage(sc){obstacles.forEach(o=>scene.remove(o.g));obstacles.length=0;applySector(sc);run.st=0;run.waveT=2.2;run.plan=makePlan(sc);run.pi=0;run.event=null;run.clearing=false;run.obsT=2;state='play';
 banner(`스테이지 ${stage}${loop?` · ${loop+1}회차`:''}`,sc.name,sc===SECTORS.hyper?'#40e0ff':'#46e6ff');musMode(sc.music,1);AU.ambSet&&AU.ambSet(Object.keys(SECTORS).find(k=>SECTORS[k]===sc));if(sc===SECTORS.hyper)SFX.warp();msProgress('stage',stage,true);}
function stageCleared(){run.clearing=true;openCards('보스 격파 보상',()=>openRoute());}
function bomb(){if(state!=='play'||!P.alive||P.bombs<=0)return;P.bombs--;clearEB(true);clearWalls();flash(.8);shake(1.3);SFX.bomb();for(let i=0;i<6;i++)ring(P.x,P.y,-i*8,3+i*3,i%2?0xffffff:0xff8a40,.8+i*.15);flare(P.x,P.y,-10,60,0xffd0a0,.8);
 for(let i=0;i<260;i++){rndDir(_v);sparks.spawn(P.x,P.y,-2,_v.x*32,_v.y*32,-Math.abs(_v.z)*70,1.7,1,.5,rnd(.6,1.2),.8,1.2);}
 for(const t of targetsList()){const p=tpos(t);damageTarget(t,t.kind==='core'?150:t.kind?70:45,p.x,p.y,p.z);}P.inv=Math.max(P.inv,1.2);}
function playerDie(){P.alive=false;explode(P.x,P.y,0,5,[.6,.9,1.4],0x46e6ff);spawnDebris(P.x,P.y,0,14,2);for(let i=wing.length-1;i>=0;i--)removeWing(i);P.grp.visible=false;pTrails.forEach(t=>t.reset());laserBeams.forEach(b=>b.visible=false);SFX.laser(false);slowmo(.25,1.6);
 setTimeout(()=>{tsTarget=1;if(!run.revived)openRevive();else endRun();},1700);}
function revive(){run.revived=true;P.alive=true;P.grp.visible=true;P.shield=P.maxShield*.6;P.inv=3;clearEB(true);clearWalls();addWing(3);ring(P.x,P.y,0,3,0x46e6ff,.8);flash(.6);SFX.tierUp();showScreen(null);$('hud').hidden=false;state='play';banner('재출격','비상 재건 완료','#46e6ff');}
function endRun(){state='over';clearWalls();clearTeles();let c=Math.round((Math.floor(run.score/80)+run.kills+run.coins+run.bosses*200+run.mids*80+(stage-1)*60)*(1+save.up.credit*.1)*(sector===SECTORS.fleet?1.2:(sector===SECTORS.orbit||sector===SECTORS.dread)?1.3:1));if(!save.firstBonus){save.firstBonus=1;c+=200;toast('첫 출격 보너스 +200 크레딧');}run.credits=c;
 let nb=false;if(!run.test){save.credits+=c;save.cores+=run.cores;save.runs++;save.total.kills+=run.kills;save.total.bosses+=run.bosses;nb=run.score>save.best;if(nb)save.best=run.score;save.bestStage=Math.max(save.bestStage,stage);persist();}
 $('oScore').textContent=run.score.toLocaleString();$('oStage').textContent=stage+(loop?` (${loop+1}회차)`:'');$('oKills').textContent=run.kills;$('oCred').textContent='+'+c.toLocaleString();$('oCore').textContent='+'+run.cores;$('oBest').textContent=nb?'신기록!':save.best.toLocaleString();
 $('btnDouble').disabled=false;$('btnDouble').textContent='광고 보고 크레딧 2배';$('hud').hidden=true;musMode('title',0);showScreen('over');}

/* ================= 화면 / 메타 UI ================= */
const SCREENS=['title','hangar','missions','route','cards','pause','revive','over','ad'];
function showScreen(id){SCREENS.forEach(s=>$(s).hidden=s!==id);$('pauseBtn').hidden=!(id===null&&run);$('bombBtn').classList.toggle('on',id===null&&!!run);if(id==='title'||id==='hangar'||id==='missions')refreshMeta();}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function refreshMeta(){document.querySelectorAll('.cr').forEach(e=>e.textContent=save.credits.toLocaleString());document.querySelectorAll('.co').forEach(e=>e.textContent=save.cores);
 $('tBest').textContent=save.best.toLocaleString();$('tStage').textContent=save.bestStage;const left=4*3600e3-(Date.now()-save.adBox);$('btnAdBox').disabled=left>0;$('adBoxTxt').textContent=left>0?`${Math.ceil(left/60000)}분 후 다시 열림`:'광고 시청 시 크레딧 지급';
 const ready=save.ms.filter(m=>m.done&&!m.claimed).length;$('msDot').hidden=!ready;$('msDot').textContent=ready;renderHangar();renderMissions();}
let hgTab='frames';
function renderHangar(){const el=$('hgBody');let h='';
 if(hgTab==='frames')h=Object.entries(FRAMES).map(([k,f])=>{const own=save.frames[k],sel=save.frame===k;return`<div class="item${sel?' sel':''}"><div class="sw" style="--c:#${f.accent.toString(16).padStart(6,'0')}"></div><div class="it"><b>${f.name} <small>${f.role}</small></b><span>${f.desc}</span><span class="st">실드 ${f.shield} · 속도 ${f.spd}</span></div>${own?`<button class="mini" data-act="frame" data-k="${k}" ${sel?'disabled':''}>${sel?'선택됨':'선택'}</button>`:`<button class="mini buy" data-act="bframe" data-k="${k}" ${save.cores<FRAME_COST[k]?'disabled':''}>코어 ${FRAME_COST[k]}</button>`}</div>`;}).join('');
 else if(hgTab==='weapons')h=Object.entries(WEAPONS).map(([k,w])=>{const own=save.weapons[k],sel=save.weapon===k;return`<div class="item${sel?' sel':''}"><div class="sw" style="--c:${w.col}"></div><div class="it"><b>${w.name}</b><span>${w.desc}</span></div>${own?`<button class="mini" data-act="weapon" data-k="${k}" ${sel?'disabled':''}>${sel?'장착됨':'장착'}</button>`:`<button class="mini buy" data-act="bweapon" data-k="${k}" ${save.credits<w.cost?'disabled':''}>${w.cost.toLocaleString()} CR</button>`}</div>`;}).join('');
 else h=UPG.map(u=>{const l=save.up[u.k],mx=l>=u.max,c=u.c(l);return`<div class="item"><div class="lv">${'<i class="on"></i>'.repeat(l)}${'<i></i>'.repeat(u.max-l)}</div><div class="it"><b>${u.n} <small>Lv ${l}/${u.max}</small></b><span>${mx?u.d(l):'다음: '+u.d(l+1)}</span></div><button class="mini buy" data-act="up" data-k="${u.k}" ${mx||save.credits<c?'disabled':''}>${mx?'최대':c.toLocaleString()+' CR'}</button></div>`;}).join('');
 el.innerHTML=h;document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.tab===hgTab));
 if(state==='hangar'||state==='title'){P.frame=save.frame;if(!P.model||P.model.userData.frame!==save.frame){setTier(4);}}}
$('hangar').addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-act]');if(!t)return;SFX.click();
 if(t.dataset.tab){hgTab=t.dataset.tab;renderHangar();return;}const k=t.dataset.k,a=t.dataset.act;
 if(a==='frame')save.frame=k;else if(a==='weapon')save.weapon=k;else if(a==='bframe'&&save.cores>=FRAME_COST[k]){save.cores-=FRAME_COST[k];save.frames[k]=1;save.frame=k;SFX.good();}
 else if(a==='bweapon'&&save.credits>=WEAPONS[k].cost){save.credits-=WEAPONS[k].cost;save.weapons[k]=1;save.weapon=k;SFX.good();}
 else if(a==='up'){const u=UPG.find(x=>x.k===k),c=u.c(save.up[k]);if(save.up[k]<u.max&&save.credits>=c){save.credits-=c;save.up[k]++;SFX.pickup();}}
 persist();refreshMeta();});
function renderMissions(){$('msList').innerHTML=save.ms.map((m,i)=>`<div class="item"><div class="it"><b>${esc(m.n)}</b><div class="pbar"><i style="width:${m.prog/m.goal*100}%"></i></div><span class="st">${m.prog}/${m.goal} · 보상 ${m.rew} CR${m.core?` + 코어 ${m.core}`:''}</span></div><button class="mini buy" data-i="${i}" ${!m.done||m.claimed?'disabled':''}>${m.claimed?'수령함':m.done?'받기':'진행 중'}</button></div>`).join('');}
$('msList').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const m=save.ms[+b.dataset.i];if(m.done&&!m.claimed){m.claimed=true;save.credits+=m.rew;save.cores+=m.core;SFX.pickup();persist();refreshMeta();}});
/* 광고 자리표시자 (보상형 광고 SDK 연결 지점) */
let adCb=null,adIv=null;
function showAd(cb,label){adCb=cb;const prev=state;state='ad';$('adWhat').textContent=label;let n=5;$('adCount').textContent=n;$('adBtn').disabled=true;$('adBtn').textContent=`${n}초 후 보상`;$('ad').hidden=false;
 clearInterval(adIv);adIv=setInterval(()=>{n--;$('adCount').textContent=Math.max(0,n);if(n<=0){clearInterval(adIv);$('adBtn').disabled=false;$('adBtn').textContent='보상 받기';}else $('adBtn').textContent=`${n}초 후 보상`;},1000);$('ad').dataset.prev=prev;}
$('adBtn').addEventListener('click',()=>{$('ad').hidden=true;state=$('ad').dataset.prev;const cb=adCb;adCb=null;if(cb)cb();});
/* 카드 */
function cardPool(){const c=[{n:'주무기 강화',d:'화력 레벨 +2',r:1,ok:P.wlv<10,f:()=>P.wlv=Math.min(10,P.wlv+2)},{n:'편대 증원',d:'호위기 +4기 즉시 합류',r:0,ok:wing.length<MAXW,f:()=>setFleet(wing.length+4)},
 {n:'편대 화력 강화',d:'호위기 연사 증가 · 추가탄',r:1,ok:P.wingLv<3,f:()=>P.wingLv++},{n:'실드 확장',d:'최대 실드 +25 · 완전 회복',r:0,ok:true,f:()=>{P.maxShield+=25;P.shield=P.maxShield;}},
 {n:'폭탄 보급',d:'폭탄 +2',r:0,ok:P.bombs<9,f:()=>P.bombs=Math.min(9,P.bombs+2)},{n:'전술 데이터',d:'경험치 +150 · 함급 승격 가속',r:0,ok:P.tier<4,f:()=>gainXP(150)},{n:'수집 자석',d:'아이템 흡수 범위 +40%',r:0,ok:P.magnet<3,f:()=>P.magnet+=.4}];
 for(const k in SUBS){const l=P.subs[k];if(l<3)c.push({n:`${SUBS[k].name} ${l?'Lv'+(l+1):'장착'}`,d:SUBS[k].d(l+1),r:l?2:1,ok:true,f:()=>P.subs[k]++});}
 for(const w in save.weapons)if(w!==P.weapon)c.push({n:`${WEAPONS[w].name} 교체`,d:WEAPONS[w].desc+' (화력 레벨 유지)',r:2,ok:true,f:()=>P.weapon=w});
 return c.filter(x=>x.ok);}
let cardCb=null,cardOpts=[];
function openCards(title,cb){state='cards';cardCb=cb||null;$('cardTitle').textContent=title;const pool=cardPool().sort(()=>Math.random()-.5);cardOpts=pool.slice(0,3);
 $('cardList').innerHTML=cardOpts.map((c,i)=>`<button class="card r${c.r}" data-i="${i}"><small>${['일반','희귀','특급'][c.r]}</small><b>${esc(c.n)}</b><span>${esc(c.d)}</span></button>`).join('');showScreen('cards');SFX.select();}
$('cardList').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const c=cardOpts[+b.dataset.i];c.f();SFX.good();if(typeof cardFX==='function')setTimeout(()=>cardFX(c),60);const cb=cardCb;cardCb=null;showScreen(null);state='play';if(cb)cb();});
/* 루트 */
let routeOpts=[];
function openRoute(){state='route';stage++;if((stage-1)%BOSSES.length===0){loop++;}const keys=Object.keys(SECTORS).sort(()=>Math.random()-.5);routeOpts=keys.slice(0,3);
 $('routeNext').textContent=`다음 보스: ${BOSSES[(stage-1)%BOSSES.length].name}${loop?` · ${loop+1}회차 (적 강화)`:''}`;
 $('routeCards').innerHTML=routeOpts.map((k,i)=>{const s=SECTORS[k];return`<button class="route" data-i="${i}" style="--c:#${s.neb[0].toString(16).padStart(6,'0')}"><b>${s.name}</b><span>${s.desc}</span><span class="risk">위험 ${'●'.repeat(s.risk)}${'○'.repeat(Math.max(0,3-s.risk))}</span><span class="rw">${s.reward}</span></button>`;}).join('');showScreen('route');}
$('routeCards').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;SFX.select();const k=routeOpts[+b.dataset.i];P.shield=Math.min(P.maxShield,P.shield+P.maxShield*.35);showScreen(null);startStage(SECTORS[k]);});
function openRevive(){state='revive';$('btnReviveFree').hidden=!(save.up.revive&&!run.freeRev);showScreen('revive');let n=8;$('revCount').textContent=n;clearInterval(openRevive.iv);openRevive.iv=setInterval(()=>{n--;$('revCount').textContent=n;if(n<=0||state!=='revive'){clearInterval(openRevive.iv);if(state==='revive')endRun();}},1000);}
$('btnReviveAd').addEventListener('click',()=>{clearInterval(openRevive.iv);showAd(()=>revive(),'부활 보상');});
$('btnReviveFree').addEventListener('click',()=>{clearInterval(openRevive.iv);run.freeRev=true;revive();});
$('btnReviveNo').addEventListener('click',()=>{clearInterval(openRevive.iv);endRun();});
$('btnDouble').addEventListener('click',()=>{if(run.doubled)return;showAd(()=>{run.doubled=true;save.credits+=run.credits;persist();$('oCred').textContent='+'+(run.credits*2).toLocaleString();$('btnDouble').disabled=true;$('btnDouble').textContent='2배 지급 완료';SFX.pickup();showScreen('over');state='over';},'크레딧 2배');});
$('btnAdBox').addEventListener('click',()=>showAd(()=>{const c=200+rint(5)*50;save.credits+=c;save.adBox=Date.now();persist();toast(`보급 상자 · ${c} 크레딧 획득`);showScreen('title');state='title';},'무료 보급 상자'));
const goTitle=()=>{clearWorld();run=null;state='title';applySector(SECTORS.nebula);P.alive=true;P.grp.visible=true;P.x=0;P.y=0;setTier(4);addWing(8);musMode('title',0);showScreen('title');};
$('btnPlay').addEventListener('click',()=>{SFX.select();newRun();});
$('btnHangar').addEventListener('click',()=>{SFX.click();state='hangar';showScreen('hangar');});
$('btnMissions').addEventListener('click',()=>{SFX.click();state='missions';showScreen('missions');});
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>{SFX.click();state='title';showScreen('title');}));
$('btnHangarPlay').addEventListener('click',()=>{SFX.select();newRun();});
$('btnAgain').addEventListener('click',()=>{SFX.select();newRun();});
$('btnToTitle').addEventListener('click',goTitle);
$('btnResume').addEventListener('click',()=>togglePause());$('btnQuit').addEventListener('click',()=>{AU.paused=false;endRun();});
$('btnSound').addEventListener('click',()=>{auInit();auMute(!AU.muted);$('btnSound').textContent=AU.muted?'소리 켜기':'소리 끄기';});
$('btnQuality').addEventListener('click',()=>{setLowQuality(!lowQ);$('btnQuality').textContent=lowQ?'그래픽: 절전':'그래픽: 고품질';});

/* ================= 입력 ================= */
const keys={};let drag=null;
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.code==='Space'||e.code==='KeyB')bomb();if(e.code==='KeyP'||e.code==='Escape')togglePause();if(e.code==='KeyM'){auInit();auMute(!AU.muted);}});
addEventListener('keyup',e=>{keys[e.code]=false;});
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId};try{canvas.setPointerCapture(e.pointerId);}catch(_){}auInit();});
canvas.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||state!=='play'||!P.alive)return;const k=26/Math.min(innerWidth,innerHeight*1.4)*(e.pointerType==='touch'?1.5:1.15)*(P.spd/15);P.x=clamp(P.x+(e.clientX-drag.x)*k,-BX,BX);P.y=clamp(P.y-(e.clientY-drag.y)*k,BYL,BYH);drag.x=e.clientX;drag.y=e.clientY;});
const endDrag=e=>{if(drag&&e.pointerId===drag.id)drag=null;};canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
$('bombBtn').addEventListener('pointerdown',e=>{e.preventDefault();bomb();});$('pauseBtn').addEventListener('click',()=>togglePause());
function togglePause(){if(state==='play'){state='pause';AU.paused=true;SFX.laser(false);showScreen('pause');}else if(state==='pause'){state='play';AU.paused=false;showScreen(null);last=performance.now();}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')togglePause();});

/* ================= 메인 루프 ================= */
let last=performance.now(),hudT=0,perfAcc=0,perfN=0;
const b0y=bp=>boss&&boss.def.key==='leviathan'?-4:bp.y+5;const camPos=V3(0,4,12),look=V3(),lookT=V3();
function updateHUD(){$('score').textContent=run.score.toLocaleString();$('combo').textContent=run.combo>2?`콤보 ×${run.combo}`:'';$('stg').textContent=stage;$('sname').textContent=sector.name;
 const sh=$('shd');sh.style.width=(P.shield/P.maxShield*100)+'%';sh.classList.toggle('low',P.shield<P.maxShield*.3);$('tname').textContent=TIER_NAME[P.tier-1];$('tier').textContent=P.tier;
 $('xp').style.width=(P.tier>=4?100:clamp((P.xp-TIER_XP[P.tier-1])/(TIER_XP[P.tier]-TIER_XP[P.tier-1])*100,0,100))+'%';$('fleet').textContent=wing.length;$('wlv').textContent=P.wlv;$('bombs').textContent=P.bombs;$('wname').textContent=WEAPONS[P.weapon].name;
 $('subs').textContent=Object.entries(P.subs).filter(([,l])=>l).map(([k,l])=>`${SUBS[k].name} ${l}`).join(' · ')||'보조 무기 없음';
 const bb=boss||mid;if(bb){const v=boss?boss.core.hp/boss.core.max:mid.hp/mid.max;$('bhp').style.width=Math.max(0,v*100)+'%';}updateProgress();}
function update(d,rd){clock+=d;const play=state==='play';
 const decel=boss||bossDelay>0;const hyper=sector===SECTORS.hyper&&!decel;const spd=42*(hyper?sector.spd:decel?1:sector.spd)*(run&&run.clearing?2:1)*(typeof boostMul==='number'?boostMul:1);
 /* 배경 */
 for(let i=0;i<STARN;i++){const k=i*3+2;starPos[k]+=spd*.5*d;if(starPos[k]>40)starPos[k]-=1040;}starGeo.attributes.position.needsUpdate=true;
 const sl=hyper?7.5:3;for(let i=0;i<STRN;i++){const s=strData[i];s.z+=spd*2.7*d;if(s.z>25)s.z=rnd(-440,-300);const k=i*6;strPos[k]=s.x;strPos[k+1]=s.y;strPos[k+2]=s.z;strPos[k+3]=s.x;strPos[k+4]=s.y;strPos[k+5]=s.z-sl*(4+spd*.08);}strGeo.attributes.position.needsUpdate=true;
 for(const m of scenery){m.position.z+=spd*.9*d;m.rotation.x+=m.userData.sp.x*d;m.rotation.y+=m.userData.sp.y*d;if(m.position.z>30){m.position.z=rnd(-740,-620);m.position.y=rnd(-50,50);}}
 tunnel.visible=sector===SECTORS.hyper&&!boss;
 if(tunnel.visible){for(const r of tunRings){r.position.z+=spd*d;if(r.position.z>20)r.position.z-=26*14;r.rotation.z+=d*.05;}tunnel.position.x=0;}
 if(fleetG.visible){for(const s of fleetShips){s.position.z+=spd*.15*d;if(s.position.z>-100)s.position.z=-rnd(380,460);s.position.y+=Math.sin(clock*.3+s.userData.ph)*.02;}
  if(Math.random()<d*3){const a=pick(fleetShips.filter(s=>s.userData.ally)),b=pick(fleetShips.filter(s=>!s.userData.ally));const pa=a.position.clone().add(V3(rnd(-5,5),3,rnd(-10,10))),pb=b.position.clone().add(V3(rnd(-5,5),2,rnd(-10,10)));const al=Math.random()<.5;fleetBeam(al?pa:pb,al?pb:pa,al?0x60c0ff:0xff4050);explode((al?pb:pa).x,(al?pb:pa).y,(al?pb:pa).z,3,[1,.5,.3],0xffa060);}
  for(const f of fBeams){if(!f.m.visible)continue;f.t-=d;f.m.material.opacity=Math.max(0,f.t/.35);if(f.t<=0)f.m.visible=false;}}
 bgG.position.set(camPos.x*.9,camPos.y*.9,0);skyUpdate(d,spd,camPos);
 /* 플레이어 */
 const ox=P.x,oy=P.y;
 if(play&&P.alive){const ix=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),iy=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0);P.x=clamp(P.x+ix*P.spd*rd,-BX,BX);P.y=clamp(P.y+iy*P.spd*.86*rd,BYL,BYH);}
 else if(!run){if(typeof titlePath==='function'){const q=titlePath(clock);P.x=q.x;P.y=q.y;}else{P.x=Math.sin(clock*.45)*3;P.y=1+Math.sin(clock*.7)*1.1;}}
 P.vx+=((P.x-ox)/Math.max(rd,1e-4)-P.vx)*Math.min(1,rd*10);P.vy+=((P.y-oy)/Math.max(rd,1e-4)-P.vy)*Math.min(1,rd*10);
 P.grp.position.set(P.x,P.y,0);const md=P.model;
 if(md){if(run||typeof titlePath!=='function'){md.rotation.z+=(clamp(-P.vx*.045,-.8,.8)-md.rotation.z)*Math.min(1,rd*8);md.rotation.x+=(clamp(P.vy*.03,-.4,.4)-md.rotation.x)*Math.min(1,rd*8);}
  for(const s of md.userData.eng)s.scale.setScalar(s.userData.base*rnd(.85,1.15)*(hyper?1.5:1));if(md.userData.ring)md.userData.ring.rotation.z+=d*3;if(md.userData.nav)md.userData.nav.forEach((n,i)=>n.material.opacity=Math.sin(clock*6+i*PI)>.6?1:.1);
  const sc=md.scale.x;md.userData.tr.slice(0,6).forEach((a,i)=>{_v.set(P.x+a.x*sc,P.y+a.y*sc,a.z*sc);if(pTrails[i])pTrails[i].update(_v,spd*.35,d,P.alive?(hyper?1.6:1):0);});}
 if(P.inv>0)P.inv-=d;P.grp.visible=P.alive&&(P.inv<=0||Math.floor(clock*20)%2===0||!play);shieldBub.material.opacity=P.inv>0&&play?.04+.03*Math.sin(clock*20):0;shieldBub.scale.setScalar(1.8+P.tier*.6);
 wing.forEach((w,i)=>{const s=slot(i),m=w.m;const f=Math.min(1,rd*6);const vx=(P.x+s[0]-m.position.x)*f;m.position.x+=vx;m.position.y+=(P.y+s[1]-m.position.y)*f;m.position.z+=(s[2]-m.position.z)*f;m.rotation.z=clamp(-vx*2,-.7,.7);
  _v.set(m.position.x,m.position.y,m.position.z+.65);w.tr.update(_v,spd*.35,d);});
 if(play){if(P.alive){playerFire(d);director(d);}
  if(bossDelay>0){bossDelay-=d;if(bossDelay<=0)spawnBoss();}
  updateEnemies(d);if(boss)updateBoss(d);if(mid)updateMid(d);updateBullets(d);updateGates(d,spd);updatePickups(d,spd);updateObstacles(d,spd);updateTeles(d);updateWalls(d);updateBeams(d);if(P.alive&&clock-(P.lastHit||0)>4+Math.min(4,(stage-1)*.7+loop*1.5)&&P.shield<P.maxShield)P.shield=Math.min(P.maxShield,P.shield+P.maxShield*(stage+loop*3>=4?.015:stage>=2?.02:.03)*d);if(run.warpT>0)run.warpT-=rd;updateBigBeams(d);updateArcs(d);
  if(run.comboT>0){run.comboT-=d;if(run.comboT<=0)run.combo=0;}
  if(megaVis>0){megaVis-=d;megaBeam.position.set(P.x,P.y-.3,-100);megaBeam.scale.set(1.6+megaVis*3,1.6+megaVis*3,200);megaBeam.children.forEach(c=>c.material.opacity=Math.min(1,megaVis*4));if(megaVis<=0)megaBeam.visible=false;}
  engineSet(spd/42,hyper);}
 updateFX(d,spd*.15);if(typeof extUpdate==="function")extUpdate(d,spd,play);
 /* 카메라 */
 const cz=10.5+P.tier*1.7+(boss?2:0),cy=3.2+P.tier*.55;const f=1-Math.exp(-rd*5);
 if(!run){const a=clock*.15;camPos.x+=(Math.sin(a)*6-camPos.x)*f;camPos.y+=(4.5-camPos.y)*f;camPos.z+=(cz+2-camPos.z)*f;lookT.set(P.x*.5,P.y*.5,-20);}
 else if(boss&&boss.st==='enter'){const bp=boss.g.position;camPos.x+=(P.x*.3-camPos.x)*f;camPos.y+=(cy-1.8-camPos.y)*f;camPos.z+=(cz+5-camPos.z)*f;lookT.set(bp.x*.4,b0y(bp),Math.min(Math.max(bp.z*.6,-90),-30));}
 else{camPos.x+=(P.x*.55-camPos.x)*f;camPos.y+=(cy+P.y*.42-camPos.y)*f;camPos.z+=(cz-camPos.z)*f;lookT.set(P.x*.72,P.y*.55+.4,-32);}
 if(typeof cineCamHook==='function')cineCamHook(rd);look.lerp(lookT,f);shakeA*=Math.pow(.04,rd);const sa=shakeA*.6;cam.position.set(camPos.x+rnd(-sa,sa),camPos.y+rnd(-sa,sa),camPos.z);cam.lookAt(look);cam.rotateZ(clamp(-P.vx*.005,-.12,.12));
 fovKick*=Math.pow(.08,rd);cam.fov=baseFov+fovKick+(hyper?14:0)+(run&&run.clearing?8:0);cam.updateProjectionMatrix();ptScale=innerHeight*DPR/(2*Math.tan(cam.fov*PI/360));
 flashA*=Math.pow(.03,rd);hurtA*=Math.pow(.02,rd);caKick*=Math.pow(.05,rd);
 FX.uFlash.value=flashA;FX.uHurt.value=hurtA*.8;FX.uCA.value=.002+caKick+(hyper?.0012:0);FX.uBlur.value+=((hyper?1:run&&(run.clearing||run.warpT>0)?.9:0)-FX.uBlur.value)*Math.min(1,rd*3);FX.uTime.value=clock%100;
 if(slowT>0){slowT-=rd;if(slowT<=0)tsTarget=1;}
 if(!play)SFX.laser(false);
 if(play){hudT-=rd;if(hudT<=0){hudT=.08;updateHUD();}}}
function frame(now){requestAnimationFrame(frame);let rd=Math.min(.05,(now-last)/1000);last=now;
 perfAcc+=rd;perfN++;if(perfN>=120){const avg=perfAcc/perfN;if(avg>.026&&DPR>.8){DPR=Math.max(.75,DPR-.25);resize();}perfAcc=0;perfN=0;}
 if(state==='pause'||state==='ad'){renderFrame();return;}
 timeScale+=(tsTarget-timeScale)*Math.min(1,rd*6);const freeze=state==='cards'||state==='route'||state==='revive'||state==='over';
 try{update(freeze?rd*.15:rd*timeScale,rd);}catch(e){window.__errs=(window.__errs||0)+1;if(window.__errs<5)console.error('update error',e&&e.stack||e);}
 renderFrame();}
applySector(SECTORS.nebula);P.frame=FRAMES[save.frame]?save.frame:'falcon';try{setTier(4);}catch(e){console.warn('boot ship',e);P.frame='falcon';setTier(4);}addWing(8);showScreen('title');musMode('title',0);
window.__armada={get state(){return state;},P,enemies,wing,get boss(){return boss;},get mid(){return mid;},get run(){return run;},save,
 skipTo(t){run.st=t;run.pi=run.plan.findIndex(e=>e.t>=t);if(run.pi<0)run.pi=run.plan.length;},spawnBoss(i){stage=i+1;bossDelay=.1;},spawnMid,startStage:k=>startStage(SECTORS[k]),openRoute,openCards,W,startEvent,setTier,bomb,killBoss(){if(boss){boss.parts.forEach(p=>{if(p.kind!=='core'){p.alive=false;p.obj.visible=false;}});damageTarget(boss.core,1e9,0,0,-40);}},killMid(){if(mid)damageTarget(mid.core,1e9,0,0,-40);}};
requestAnimationFrame(frame);
