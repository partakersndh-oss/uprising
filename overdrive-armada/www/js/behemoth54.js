/* 오버드라이브 아마다 v19.2 — 신규 스테이지 ① '초거대 전함 베헤모스' (선체 왕복 전투)
   · 길이 1.6km(40구획)의 전함 선체 위를 함미 → 함수로 비행하며 구획마다 다른 방어 구조물과 싸운다
     함미(추진 노즐·방열판) → 대공 갑판(포탑열·플랙 포드) → 격납 갑판(격납고 문이 열리며 요격기 발진) → 중앙(실드 돔·센서 마스트·미사일 포드)
     → 함교 구역(양쪽 탑 협곡·벽면 포대) → 주포 갑판(3연장 거포가 갑판을 가로지르는 광선 사격) → 함수
   · 함수 도달 시 '임멜만 선회' — 전함이 반격 태세로 전환(붉은 경보등)되고, 반대 방향으로 함미까지 돌아가며 재전투
   · 섹터 보스 '베헤모스 함교' — 갑판에서 솟아오른 지휘탑: 현측 일제포 · 플랙 · 주포 삼중 광선 · 격자 레이저 · 요격기 발진 · 수평 격자
     2단계(50%) '함교 방벽 붕괴' — 방사 레이저 · 주포 과충전 · 격납고 전량 발진 */
'use strict';
SECTORS.behemoth={name:'초거대 전함 베헤모스',desc:'1.6km 전함의 함미·중앙·함수를 오가며 방어 포대와 구조물을 파괴 · 함수에서 선회해 재돌입 · 섹터 보스: 베헤모스 함교',risk:3,reward:'크레딧 ×1.7 · 코어 +2',spd:1.3,music:'stage',fog:0x0b0d14,bg:0x030408,neb:[0xff8a40,0x4070ff,0xffc080],pl:[0x3a3e4a,0xffc890],dens:.003,bossKey:'bridge',midKey:'bastion'};
LAYOUT.behemoth={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.behemoth=[.74,.4];if(typeof DUST_C!=='undefined')DUST_C.behemoth=[1,.8,.6];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.behemoth=1;
if(typeof MV_PLAN!=='undefined')MV_PLAN.behemoth=[[12,'right'],[26,'left'],[44,'immelmann'],[62,'scurve']];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.behemoth)return[{t:4,ev:'swarm'},{t:12,ev:'turn_right'},{t:16,ev:'gate'},{t:22,ev:'rush'},{t:26,ev:'turn_left'},{t:33,ev:'swarm'},{t:38,ev:'gate'},{t:44,ev:'turn_immelmann'},{t:52,ev:'rush'},{t:58,ev:'mid'},{t:62,ev:'turn_scurve'},{t:68,ev:'swarm'},{t:72,ev:'gate'},{t:80,ev:'boss'}];return _mp(sc);};}
const BH={on:false,pos:0,dir:1,segs:[],spawned:new Set(),alert:0,gunT:0,hangT:0,rev:false,doors:[]};
const BH_N=40,BH_L=56,BH_RATE=42*1.3/56,BH_TREV=44;
/* ---------- 재질 ---------- */
const BH_H=hullMat(0x2c3140,TX_CAP,{m:.78,r:.48}),BH_D=hullMat(0x15171e,TX_CAP,{m:.7,r:.6}),BH_P=hullMat(0x3a3028,TX_CAP,{m:.6,r:.55}),BH_AMB=glowM(0xffa850,1.0),BH_BLU=glowM(0x60b0ff,1.1),BH_RED=glowM(0xff3030,1.3),BH_ENG=glowM(0x80d0ff,2.6);BH_H.envMapIntensity=.25;
const bhG=(par,sp,x,y,z)=>{sp.position.set(x,y,z);par.add(sp);return sp;};
const bhType=i=>i<6?'eng':i<14?'aa':i<20?'hangar':i<26?'mid':i<32?'bridge':i<38?'gun':'bow';
/* ---------- 구획 빌더 ---------- */
function bhSeg(i){const g=new THREE.Group(),T=bhType(i),W=i>=38?20-(i-38)*6:26;
 g.add(B(W*2,2.4,BH_L+.4,BH_H,0,-12.2,0,0,0,0,3));/* 갑판 */
 for(let k=0;k<7;k++)g.add(B(rnd(2,7),rnd(.5,1.8),rnd(3,9),k%2?BH_D:BH_H,rnd(-W+4,W-4),-10.8,rnd(-17,17)));/* 그리블 */
 for(const s of[-1,1]){g.add(B(2.2,5,BH_L+.4,BH_D,s*(W+1),-9.5,0,0,0,0,3));g.add(B(.25,.25,BH_L*.8,T==='bow'||BH.alert?BH_RED:BH_AMB,s*(W-.5),-10.9,0));for(let w=0;w<3;w++)g.add(B(.6,.2,2,BH_BLU,s*(W+2.1),-8+w*1.2,-14+w*14));}
 if(T==='eng'){if(i<2){for(const x of[-17,0,17]){const y=-21;g.add(Cz(6.5,8,22,BH_D,x,y,4,22));g.add(Cz(5.6,7.2,21,BH_P,x,y,4.6,22));if(i===0){const disc=new THREE.Mesh(new THREE.CircleGeometry(6.6,26),BH_ENG);disc.position.set(x,y,15.5);g.add(disc);bhG(g,glow(0x80d0ff,26,.6,true),x,y,17);}}}
  for(const s of[-1,1])for(let f=0;f<4;f++)g.add(B(6,.4,8,f%2?BH_D:BH_BLU,s*(8+f*4),-10.9,-16+f*10));g.add(B(14,2.6,BH_L*.8,BH_D,0,-10.5,0));}
 if(T==='aa'){for(const s of[-1,1])for(let k=0;k<2;k++){g.add(B(3.4,1.4,3.4,BH_D,s*rnd(8,22),-10.5,-12+k*22));g.add(B(2.6,.3,2.6,BH_AMB,s*rnd(8,22),-9.7,-12+k*22));}g.add(B(8,3,14,BH_P,rnd(-6,6),-10.2,0));}
 if(T==='hangar'){for(const s of[-1,1]){const fr=B(3,12,26,BH_D,s*(W-4),-5,0,0,0,0,3);g.add(fr);const door=new THREE.Group();door.position.set(s*(W-5.6),-5.5,0);for(const h of[-1,1]){const half=B(.4,9,11,BH_H,0,0,h*5.5);half.userData.h=h;door.add(half);}door.userData.s=s;g.add(door);BH.doors.push(door);
   g.add(B(.3,7,22,BH_AMB,s*(W-5.8),-5,0));for(let k=0;k<4;k++)g.add(B(.5,.5,1.2,BH_BLU,s*(W-5.9),-9+k*2.4,-9+k*6));}}
 if(T==='mid'){for(const s of[-1,1]){const dm=mesh(GEO.sph,BH_P,s*14,-11,rnd(-8,8),0,0,0,[5,4,5]);g.add(dm);g.add(mesh(GEO.torT,BH_BLU,s*14,-9.5,dm.position.z,PI/2,0,0,5.2));}
  for(const s of[-1,1]){g.add(Cy(.3,.6,30,BH_D,s*21,3,12,0,0,0,8));g.add(B(6,.3,.3,BH_D,s*21,16,12));bhG(g,glow(0xff3030,3,.9,true),s*21,19,12);}g.add(B(10,2,6,BH_D,0,-10,12));}
 if(T==='bridge'){for(const s of[-1,1]){const h=rnd(22,40);g.add(B(9,h,16,BH_H,s*(W-6),h/2-12,rnd(-6,6),0,0,0,3));g.add(B(6,h*.6,8,BH_D,s*(W-10),h*.3-12,rnd(-10,10),0,0,0,3));
   for(let w=0;w<8;w++)g.add(B(.3,.5,2.2,w%3?BH_BLU:BH_AMB,s*(W-10.6),-9+w*3.2,rnd(-6,6)));}g.add(B(12,1.2,30,BH_D,0,-10.4,0));}
 if(T==='gun'){for(const s of[-1,1]){const t=new THREE.Group();t.position.set(s*13,-10,0);t.add(Cy(5,6,2.4,BH_D,0,0,0,0,0,0,18));const tur=new THREE.Group();tur.position.y=2.6;tur.add(B(8,3.4,10,BH_H,0,0,-1));for(let b=0;b<3;b++)tur.add(Cz(.55,.7,16,M.metal,(b-1)*2.1,.4,-10,12));for(let b=0;b<3;b++)bhG(tur,glow(0xff8040,2.2,.5,true),(b-1)*2.1,.4,-18.2);t.add(tur);g.add(t);}}
 if(T==='bow'){g.add(B(W*2-6,6,BH_L,BH_H,0,-9,0,0,0,0,3));g.add(B(.4,.4,BH_L,BH_RED,0,-5.8,0));if(i===BH_N-1)g.add(mesh(GEO.oct,BH_P,0,-8,-24,0,0,0,[8,4,22]));}
 return g;}
const bhHull=new THREE.Group();bhHull.visible=false;scene.add(bhHull);
for(let i=0;i<BH_N;i++){const s=bhSeg(i);s.userData.i=i;bhHull.add(s);BH.segs.push(s);}
if(!window.__nobake)BH.segs.forEach((s,k)=>bakeTree(s,BH.doors.filter(dr=>dr.parent===s),'BH'+k));
/* 원경: 전함 뒤편 함대 실루엣 + 거대 행성 */
const bhFar=new THREE.Group();bhFar.visible=false;scene.add(bhFar);
{for(let i=0;i<9;i++){const L=rnd(60,160);const s=B(L*.18,L*.08,L,BH_D,rnd(-420,420),rnd(-120,120),-900-rnd(0,300),0,0,0,3);bhFar.add(s);for(let k=0;k<5;k++)bhFar.add(B(L*.1,.6,.6,k%2?BH_AMB:BH_BLU,s.position.x,s.position.y+rnd(-3,3),s.position.z+rnd(-L/2,L/2)));}}
/* ---------- 구조물 적 ---------- */
ENEMY.flakpod={r:1.8,hp:18,score:420,xp:4,build(){const g=E0(),Mt=bossMat(0x5a4a3a,0xffa040);g.add(B(2.6,1.2,2.6,Mt.D,0,.2,0));const y=new THREE.Group();y.position.y=1.1;y.add(B(1.8,1,2,Mt.H));for(const [x,yy] of[[-.5,.2],[.5,.2],[-.5,-.3],[.5,-.3]])y.add(Cz(.14,.17,2,M.metal,x,yy,1.3,8));g.add(y);g.userData.tur=[y];g.userData.mz.push(V3(0,1.1,2.4));return g;}};
ENEMY.flakpod.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d;for(const h of e.m.userData.tur){_v.set(P.x,P.y,0);h.parent.worldToLocal(_v);h.rotation.y=Math.atan2(_v.x,_v.z);h.rotation.x=-Math.atan2(_v.y,Math.hypot(_v.x,_v.z))*.6;}
 if(e.wind<=0&&p.z>-140&&p.z<-24){e.fire-=d*Math.min(1.4,diff());if(e.fire<=0){e.fire=rnd(2.6,3.6);windup(e,.6,()=>{const m=muzzleW(e);for(let k=0;k<3;k++)aimAt(m,e.lockX+rnd(-3,3),e.lockY+rnd(-2,2),19,'f',1,0,{burst:rnd(.8,1.2)});});}}};
ENEMY.mispod={r:1.6,hp:14,score:380,xp:4,build(){const g=E0(),Mt=bossMat(0x3a4a5a,0x60b0ff);g.add(B(2.4,1,2.4,Mt.D,0,.2,0));const bx=B(2,1.4,2.2,Mt.H,0,1.1,0);g.add(bx);for(let r=0;r<2;r++)for(let c=0;c<3;c++)g.add(Cz(.22,.22,.6,BH_D,(c-1)*.6,.8+r*.6,1.1,8));g.userData.mz.push(V3(0,1.1,1.6));return g;}};
ENEMY.mispod.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d;if(e.wind<=0&&p.z>-150&&p.z<-30){e.fire-=d*Math.min(1.3,diff());if(e.fire<=0){e.fire=rnd(3.2,4.4);windup(e,.5,()=>{const m=muzzleW(e);for(const s of[-1,1]){fireEB(m.x+s*.6,m.y,m.z,s*6,9,10,'b',{home:1.8});}SFX.missile&&SFX.missile(m.x);toast('미사일 포드 — 계속 움직여!',true);},false);}}};
ENEMY.dome={r:3.2,hp:70,score:1400,xp:9,build(){const g=E0(),Mt=bossMat(0x4a3a30,0xffb060);g.add(mesh(GEO.sph,Mt.H,0,0,0,0,0,0,[2.6,2.1,2.6]));g.add(mesh(GEO.torT,Mt.G,0,.9,0,PI/2,0,0,2.4));g.add(mesh(GEO.sph,glowM(0x60b0ff,2.6),0,2.1,0,0,0,0,.5));bhG(g,glow(0x80c0ff,6,.5,true),0,2.1,0);g.userData.mz.push(V3(0,2.1,0));return g;}};
ENEMY.dome.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d;e.m.children[1].rotation.z+=d*1.2;e.pt=(e.pt||0)-d;if(e.pt<=0&&p.z>-120&&p.z<-20){e.pt=2.4;ring(p.x,p.y+2,p.z,3,0x80c0ff,.6,true);
  for(const b of ebs){if(!b.on)continue;}for(let k=0;k<10;k++){const a=k/10*TAU;fireEB(p.x,p.y+2,p.z,Math.cos(a)*7,Math.sin(a)*4,16,'v');}}};
ENEMY.dome.onKill=e=>{const p=e.pos;for(let k=0;k<6;k++)setTimeout(()=>{if(state!=='play')return;explode(p.x+rnd(-5,5),p.y+rnd(-1,3),p.z+rnd(-6,6)+k*3,rnd(1.4,2.6),[1,.55,.25],0xff8040);shake(.25);},k*140);spawnDebris(p.x,p.y,p.z,16,3);SFX.bigBoom&&SFX.bigBoom();pop(p.x,p.y+3,p.z,'실드 돔 파괴!','#80c0ff',true);};
/* ---------- 섹터 적용 ---------- */
{const _as=applySector;applySector=function(sc){_as(sc);BH.on=sc===SECTORS.behemoth;bhHull.visible=BH.on;bhFar.visible=BH.on;if(BH.on){bgG.visible=true;stars.visible=true;scenery.forEach(m=>m.visible=false);BH.pos=-6;BH.dir=1;BH.rev=false;BH.alert=0;BH.spawned.clear();bhHull.rotation.y=0;BH.doors.forEach(dr=>dr.children.forEach(c=>{if(c.userData.h)c.position.z=c.userData.h*5.5;}));
  scene.fog.color.setHex(0x0b0d14);scene.fog.density=.0042;rimL.color.setHex(0x80a0ff);banner('함미 접근','추진 노즐 지대 — 전함 선체를 따라 함수로','#ffb060');setTimeout(()=>{if(BH.on&&state==='play')toast('구조물을 파괴하면 보상 · 함수까지 돌파 후 선회',true);},2500);}};}
function bhReverse(){if(BH.rev)return;BH.rev=true;BH.dir=-1;BH.alert=1;banner('선회 — 함미로 귀환','베헤모스가 반격 태세로 전환한다','#ff6060');toast('전함 경보 발령 — 포대 화력 증가!',true);
 bhHull.rotation.y=PI;BH.spawned.clear();BH_AMB.emissive.setHex(0xff4030);BH_AMB.color.setHex(0xff4030);SFX.alarm();SFX.braam&&SFX.braam();
 BH.doors.forEach(dr=>dr.children.forEach(c=>{if(c.userData.h)c.position.z=c.userData.h*5.5;}));}
function bhOpenDoors(seg){const z=seg.position.z;for(const dr of BH.doors){if(dr.parent!==seg)continue;if(dr.userData.open)continue;dr.userData.open=1;let t=0;const iv=setInterval(()=>{t+=.05;dr.children.forEach(c=>{if(c.userData.h)c.position.z=c.userData.h*(5.5+t*9);});if(t>1)clearInterval(iv);},50);
  const s=dr.userData.s;for(let k=0;k<3;k++)setTimeout(()=>{if(!BH.on||state!=='play')return;addEnemy('interceptor',s*(24-k*2),rnd(-5,0),-170-k*8,{hold:rnd(-50,-38)});},600+k*260);}}
function bhSpawnFor(i,seg){const T=bhType(i),k=i+(BH.rev?1000:0);if(BH.spawned.has(k))return;BH.spawned.add(k);const zz=-(i-BH.pos)*BH_L;const D=Math.min(1.5,diff())*(BH.alert?1.3:1);
 if(T==='aa'){for(const s of[-1,1])addEnemy('hullgun',s*rnd(8,20),-10.6,zz-rnd(-12,12),{scale:1.3});if(BH.alert||i%2)addEnemy('flakpod',rnd(-6,6),-10.4,zz,{scale:1.3});}
 if(T==='hangar'){bhOpenDoors(seg);if(BH.alert)addEnemy('hullgun',rnd(-10,10),-10.6,zz,{scale:1.3});}
 if(T==='mid'){if(i%2===0)addEnemy('dome',rnd(-9,9),-10.8,zz,{scale:1.3});else{addEnemy('mispod',-8,-10.4,zz,{scale:1.3});addEnemy('mispod',8,-10.4,zz+8,{scale:1.3});}}
 if(T==='bridge'){for(const s of[-1,1])addEnemy('wallgun',s*22,rnd(-6,4),zz,{scale:1.3});if(BH.alert)addEnemy('flakpod',rnd(-6,6),-10.4,zz,{scale:1.3});}
 if(T==='gun'){addEnemy('flakpod',rnd(-10,10),-10.4,zz+10,{scale:1.3});BH.gunT=Math.min(BH.gunT,.6);}
 if(T==='eng'&&BH.rev){addEnemy('hullgun',rnd(-20,20),-10.6,zz,{scale:1.3});}}
function bhMainGun(){const n=BH.alert?3:2;const base=clamp(P.x,-7,7);toast('주포 사격 — 광선 사이로!',true);SFX.charge(1.3,0,.08);
 for(let k=0;k<n;k++){const x=clamp(base+(k-(n-1)/2)*6.5+rnd(-1,1),-12,12);beamLine(V3(x,-10,-70),x,1,PI/2,{tele:1.4/Math.min(1.3,diff()),fire:.8,w:.65,color:0xff8040,dmg:22});}}
function behemothUpdate(d,spd,play){if(!BH.on)return;const f=42*SECTORS.behemoth.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.3:1);
 if(run&&state==='play'&&!boss){const st=run.st||0;if(st<BH_TREV)BH.pos=-6+st*BH_RATE;else{if(!BH.rev)bhReverse();BH.pos=Math.max(-2,(-6+BH_TREV*BH_RATE)-(st-BH_TREV)*BH_RATE);}}
 const sway=Math.sin(clock*.3)*.8;
 for(const s of BH.segs){const i=s.userData.i;const z=-(i-BH.pos)*BH_L*BH.dir;s.position.z=-(i-BH.pos)*BH_L;s.visible=z<60&&z>-760;s.position.x=sway*Math.min(1,Math.max(0,-z)/400);
  if(s.visible&&play&&state==='play'&&!boss&&!mid&&z<-150&&z>-220)bhSpawnFor(i,s);}
 bhFar.position.y=-40+Math.sin(clock*.1)*4;
 if(play&&state==='play'&&!boss&&!mid){const seg=Math.floor(BH.pos);const T=bhType(clamp(seg,0,BH_N-1));if(T==='gun'||(BH.alert&&T==='bridge')){BH.gunT-=d;if(BH.gunT<=0){BH.gunT=rnd(3.2,4.6)/(BH.alert?1.3:1);bhMainGun();}}
  if(BH.rev&&T==='aa'){BH.hangT-=d;if(BH.hangT<=0){BH.hangT=rnd(6,8);for(let k=0;k<3;k++)addEnemy('fighter',(k-1)*5,rnd(1,4),-215,{hold:-55});}}}
 if(BH.alert){const k=.75+.25*Math.sin(clock*6);BH_RED.emissiveIntensity=1.3*k;BH_AMB.emissiveIntensity=.8+.4*k;}
 if(!TURN&&play)camRoll+=((-sway*.05)-camRoll)*Math.min(1,d*2);}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);behemothUpdate(d,spd,play);};}
{const _ss=startStage;startStage=function(sc){BH.doors.forEach(dr=>dr.userData.open=0);BH_AMB.emissive.setHex(0xffa850);BH_AMB.color.setHex(0xffa850);return _ss(sc);};}
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);if(sector===SECTORS.behemoth)p.push('fighterV','frigate','bomber');return p;};}

/* ================= 보스: 베헤모스 함교 ================= */
const BRIDGE={key:'bridge',name:'베헤모스 함교',sub:'지휘탑 요새 · 현측 일제포 · 주포 삼중 광선 · 요격기 발진 · 격자 레이저',hp:1500,special:'behemoth',build(){
 const g=new THREE.Group(),parts=[],i=new THREE.Group();g.add(i);const Mt=bossMat(0x3a4050,0xffb060),Mx=bossMat(0x2a2e3a,0x60b0ff);
 i.add(B(26,4,16,Mt.D,0,-6,0,0,0,0,3));i.add(B(18,14,12,Mt.H,0,2,0,0,0,0,3));i.add(B(12,10,9,Mt.D,0,13,-1,0,0,0,3));i.add(B(14,2.2,10,Mt.H,0,9.2,2,0,0,0,3));
 for(const y of[4,6.4,8.8])i.add(B(16.4,.5,.4,glowM(0x9ad0ff,2.2),0,y,6.1));i.add(B(.5,.5,10.4,Mt.G,-9.2,16,0));i.add(B(.5,.5,10.4,Mt.G,9.2,16,0));
 i.add(B(.5,14,.5,Mt.D,0,20,0));i.add(B(.3,10,.3,M.metal,0,23,0));bhG(i,glow(0xff3030,3,1,true),0,28.5,0);
 for(const s of[-1,1])for(const y of[-3.5,3]){const t=turretT(Mt,3,.95);t.position.set(s*10.5,y,4.5);i.add(t);parts.push({kind:'gun',obj:t,r:1.7,hp:95});}
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*14.5,-4,2);h.add(B(5,5,7,Mx.H,0,0,0,0,0,0,3));h.add(B(3.6,3.6,.4,glowM(0x40c0ff,1.4),0,0,3.6));i.add(h);parts.push({kind:'hangar',obj:h,r:2.6,hp:140});}
 for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*7,15,4.8);e.add(mesh(GEO.sph,Mx.H,0,0,0,0,0,0,1.4));e.add(mesh(GEO.torT,Mx.G,0,0,0,0,0,0,1.6));i.add(e);parts.push({kind:'gun',obj:e,r:1.7,hp:110});}
 const core=mesh(GEO.sph,glowM(0xffe0b0,3.2),0,6.5,6.4,0,0,0,1.7);i.add(core);const cg=glow(0xffc880,5,0,true);cg.position.set(0,6.5,6.8);i.add(cg);parts.push({kind:'core',obj:core,r:2.5,hp:1});
 const mc=glow(0xff8040,1,0,true);mc.position.set(0,-2,9);i.add(mc);
 g.userData={i,cg,mc};return{g,parts,front:6};}};
SPECIAL_BOSSES.bridge=BRIDGE;POSE.bridge={s:1.5,y:-4,yaw:0,front:-46};ENG.bridge='BEHEMOTH COMMAND BRIDGE';
if(typeof STYLE!=='undefined')STYLE.bridge={tag:'지휘탑 요새',sig:[],amb:.85};if(typeof ULT_KIND!=='undefined')ULT_KIND.bridge='annihilate';
Object.assign(PAT,{
 mainGuns(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.n2=ph?3:2;}
  if(b.k<b.n2&&b.ct>b.k*1.6){b.k++;const n=ph?3:2,base=clamp(P.x,-7,7);toast('주포 사격 — 광선 사이로!',true);SFX.charge(1.2,0,.08);for(let j=0;j<n;j++){const x=clamp(base+(j-(n-1)/2)*6.5,-12,12);beamLine(b.core.wp,x,1,PI/2,{tele:1.3/Math.min(1.3,diff()),fire:.8,w:.65,color:0xff8040,dmg:22});}}
  return b.k>=b.n2&&b.ct>b.n2*1.6+1.2;},
 overcharge(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;banner('주포 과충전','갑판 전체 소사 — 탄막의 틈을 찾아라!','#ff8040');const gx=clamp(P.x+rnd(-4,4),-8,8);b.gx=gx;teleZone(gx,1,4.6,11,1.8,null,0x40ffc0);SFX.charge(1.8,0,.1);
   for(let x=-12;x<=12;x+=3){if(Math.abs(x-gx)<2.6)continue;beamLine(b.core.wp,x,1,PI/2,{tele:1.8,fire:1.1,w:.5,color:0xff6030,dmg:24});}}
  return b.ct>3.4;},
});
Object.assign(WNAME,{mainGuns:'주포 삼중 광선',overcharge:'주포 과충전'});
const PL_BR1=['broadside','flak','mainGuns','lattice','launch','latticeH','curtain','broadside'],PL_BR2=['spokes','overcharge','flak','launch','mainGuns','latticeH','broadside','curtain'];
PATLIST.bridge=PL_BR1.slice();
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);if(boss&&boss.def&&boss.def.key==='bridge'){PATLIST.bridge=PL_BR1.slice();boss.form=1;}return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss;const k=b&&b.def&&b.def.key;_ub.apply(this,arguments);if(!b||boss!==b||k!=='bridge')return;const u=b.g.userData;u.cg.material.opacity=.5+.4*Math.sin(clock*5);
 if(b.st==='fight'&&b.form===1&&b.core.hp<b.core.max*.5){b.form=2;clearEB(true);shake(1);ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,14,0xff8040,.9);banner('함교 방벽 붕괴','베헤모스가 전 화력을 쏟아붓는다','#ff8040');PATLIST.bridge=PL_BR2.slice();BH.alert=1;if(typeof reShield==='function')reShield(b);}};}
/* 테스트 룸 */
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','behemoth',SECTORS.behemoth.name);add('tBoss','bridge',BRIDGE.name);}
window.__armada.behemoth={BH,BRIDGE};
