/* 오버드라이브 아마다 — v17.8 신규 스테이지 ② '초거대 요새 모나크' (내부 돌입전)
   1막 외곽 참호: 길이 수 km급 요새의 장갑 표면을 스치듯 비행 — 양옆으로 솟은 장갑벽·탑·포대, 저 멀리 다가오는 함교 탑군
   2막 돌파: 27초 무렵 거대 격납고 문이 열리며 '외곽 장갑 돌파 — 요새 내부 진입' (암전 0.5초 전환)
   3막 내부: 팔각 늑골 회랑 · 배관 · 붉은 경보등 · 보안 차단막 · 경비 드론
   보스: 요새 심장 '모나크 코어' — 지금까지의 어떤 보스보다 거대 (화면을 가득 메우는 반응로 + 회전 격납 고리 3중)
     반응로 맥동 · 격납 레이저 · 천장 붕괴 · 파일런 중탄 · 플라즈마 배출 · 경비 드론
     2단계(50%) '노심 과부하' — 붉은 반응로, 파일런 재생 / 3단계(20%) '자폭 시퀀스' — 상시 나선 탄막 */
'use strict';
SECTORS.colossus={name:'초거대 요새 모나크',desc:'행성급 요새 외곽 참호 → 내부 돌입 · 반응로실 결전 · 섹터 보스: 모나크 코어',risk:3,reward:'크레딧 ×1.6 · 코어 +2',spd:1.9,music:'stage',fog:0x0a0c12,bg:0x020306,neb:[0xff7040,0x4060ff,0xffb060],pl:[0x3a3a44,0xffc080],dens:.006,bossKey:'monarch'};
LAYOUT.colossus={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.colossus=[.72,.4];if(typeof DUST_C!=='undefined')DUST_C.colossus=[1,.75,.5];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.colossus=1;
if(typeof MV_PLAN!=='undefined')MV_PLAN.colossus=[[10,'right'],[20,'left'],[44,'scurve']];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.colossus)return[{t:5,ev:'swarm'},{t:10,ev:'turn_right'},{t:14,ev:'gate'},{t:20,ev:'turn_left'},{t:33,ev:'rush'},{t:40,ev:'mid'},{t:46,ev:'turn_scurve'},{t:50,ev:'rush'},{t:56,ev:'swarm'},{t:64,ev:'boss'}];return _mp(sc);};}
const C30={on:false,phase:0,breachT:27,tw:0,tY:0,turT:3,fade:0,red:0};
/* ---------- 재질 ---------- */
const C_HULL=hullMat(0x2a2d36,TX_CAP,{m:.78,r:.5}),C_DARK=hullMat(0x141519,TX_CAP,{m:.7,r:.6}),C_AMB=glowM(0xffa040,1.0),C_RED=glowM(0xff3030,1.2),C_BLU=glowM(0x60a0ff,.9);C_HULL.envMapIntensity=.22;C_DARK.envMapIntensity=.18;C_HULL.metalness=.5;
/* ---------- 1막: 외곽 참호 ---------- */
function cTrenchSeg(k){const g=new THREE.Group();g.add(B(48,2,16.4,C_HULL,0,-13,0,0,0,0,3));
 for(let i=0;i<6;i++)g.add(B(rnd(2,6),rnd(.6,2.4),rnd(2,6),i%2?C_DARK:C_HULL,rnd(-18,18),-11.6,rnd(-7,7)));
 g.add(B(46,.12,.3,k%3===0?C_AMB:C_BLU,0,-11.9,7.6));
 for(const s of[-1,1]){g.add(B(4,34,16.4,C_HULL,s*24,4,0,0,0,0,3));g.add(B(.3,26,.4,C_AMB,s*21.9,3,rnd(-6,6)));
  for(let w=0;w<4;w++)g.add(B(.2,.6,2.4,C_BLU,s*21.95,-6+w*6+rnd(-1,1),rnd(-6,6)));
  if(k%2===0)g.add(B(5,rnd(8,20),5,C_DARK,s*rnd(28,34),rnd(10,20),rnd(-5,5)));if(k%4===1){const t=B(2.4,2,3.4,C_DARK,s*19.6,-10.6,0);g.add(t);g.add(B(.3,.3,3.6,M.metal,s*19.6,-10,2));}}
 return g;}
const cTrench=new THREE.Group();cTrench.visible=false;scene.add(cTrench);const cTS=[];for(let k=0;k<26;k++){const s=cTrenchSeg(k);s.position.z=20-k*16;s.userData.z=s.position.z;cTrench.add(s);cTS.push(s);}
/* 함교 탑군 (원경 — 거대함 연출) */
const cTowers=new THREE.Group();cTowers.visible=false;scene.add(cTowers);
{for(let i=0;i<14;i++){const h=rnd(80,260),w=rnd(18,50);const t=B(w,h,w*.8,i%3?C_HULL:C_DARK,rnd(-260,260),h/2-30,rnd(-80,80),0,0,0,3);cTowers.add(t);for(let k=0;k<6;k++)cTowers.add(B(w*.6,.8,.5,k%2?C_AMB:C_BLU,t.position.x,rnd(-20,h-40),t.position.z+w*.41));}
 const door=new THREE.Group();door.add(B(90,70,6,C_DARK,0,10,40,0,0,0,3));for(const s of[-1,1]){const half=B(22,34,3,C_HULL,s*11,4,44,0,0,0,3);half.userData.s=s;door.add(half);}door.add(B(46,.8,.6,C_AMB,0,22,46));door.add(B(46,.8,.6,C_AMB,0,-14,46));cTowers.add(door);cTowers.userData.door=door;}
/* ---------- 3막: 내부 회랑 ---------- */
function cRibSeg(k){const g=new THREE.Group(),N=8,RX=19,RY=14;
 for(let s=0;s<N;s++){const a=s/N*TAU+PI/N,a2=(s+1)/N*TAU+PI/N;const x1=Math.cos(a)*RX,y1=Math.sin(a)*RY+1,x2=Math.cos(a2)*RX,y2=Math.sin(a2)*RY+1;const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1),ang=Math.atan2(y2-y1,x2-x1);
  g.add(B(L+.4,1.4,2.2,C_DARK,mx,my,0,0,0,ang,3));g.add(B(L*.9,3,.6,C_HULL,mx*1.06,my*1.06,-5,0,0,ang));if(s%2===0)g.add(B(L*.6,.16,.3,k%4===0?C_RED:C_AMB,mx*.97,my*.97,1.2,0,0,ang));}
 for(const [x,y] of[[-17,-6],[17,-6],[-17,8],[17,8],[0,-12]]){g.add(Cz(.7,.7,14.4,C_HULL,x,y,0,10));if(Math.random()<.5)g.add(Cz(.35,.35,14.4,C_DARK,x+(x>0?-1.6:1.6),y+1,0,8));}
 return g;}
const cInner=new THREE.Group();cInner.visible=false;scene.add(cInner);const cIS=[];for(let k=0;k<28;k++){const s=cRibSeg(k);s.position.z=20-k*14;s.userData.z=s.position.z;cInner.add(s);cIS.push(s);}
const cCore=glow(0xff8040,260,.25,true);cCore.position.set(0,1,-380);cInner.add(cCore);
if(!window.__nobake){cTS.forEach((s,k)=>bakeTree(s,null,'C30T'+k));cIS.forEach((s,k)=>bakeTree(s,null,'C30I'+k));}
/* 암전 오버레이 */
{const st=document.createElement('style');st.textContent='#cFade{position:fixed;inset:0;background:#000;pointer-events:none;z-index:5;opacity:0;transition:opacity .45s}#cFade.on{opacity:1}';document.head.appendChild(st);const f=document.createElement('div');f.id='cFade';document.body.appendChild(f);}
/* ---------- 섹터 적용 ---------- */
function cSetPhase(p){C30.phase=p;cTrench.visible=C30.on&&p===0;cTowers.visible=C30.on&&p===0;cInner.visible=C30.on&&p===1;
 if(C30.on&&p===1){scene.fog.color.setHex(0x1a0806);scene.fog.density=.0075;scene.background.setHex(0x060202);rimL.color.setHex(0xff6a40);}
 if(C30.on&&p===0){scene.fog.color.setHex(0x0a0c12);scene.fog.density=.0045;rimL.color.setHex(0x80a0ff);}}
{const _as=applySector;applySector=function(sc){_as(sc);C30.on=sc===SECTORS.colossus;if(C30.on){bgG.visible=true;stars.visible=true;scenery.forEach(m=>m.visible=false);rimL.userData.t16=true;C30.tw=0;cTowers.position.set(0,-40,-1150);cTowers.userData.door.children.forEach(c=>{if(c.userData.s)c.position.x=c.userData.s*11;});cSetPhase(0);}else{cTrench.visible=cTowers.visible=cInner.visible=false;}};}
function cBreach(){if(C30.phase!==0)return;banner('외곽 장갑 돌파','요새 내부 진입 — 반응로를 향해','#ffa040');toast('격납고 문 개방 — 내부로 돌입!',true);
 if(AU.ctx){const t=AU.ctx.currentTime;vo('sawtooth',55,40,2.6,.12,{at:t,atk:.4,lp:500,rev:.7,must:true});nz(2.4,.1,400,90,'lowpass',{at:t,atk:.6,rev:.7,must:true});}
 const door=cTowers.userData.door;let t0=0;const iv=setInterval(()=>{t0+=.05;door.children.forEach(c=>{if(c.userData.s)c.position.x=c.userData.s*(11+t0*14);});if(t0>1.4)clearInterval(iv);},50);
 setTimeout(()=>{$('cFade').classList.add('on');},1200);setTimeout(()=>{cSetPhase(1);shake(.6);fovKick+=10;},1700);setTimeout(()=>{$('cFade').classList.remove('on');},1900);}
/* ---------- 갱신 ---------- */
function colossusUpdate(d,spd,play){if(!C30.on)return;const f=42*SECTORS.colossus.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);
 C30.tw+=d;const wy=Math.sin(C30.tw*.35)*.6,wx=Math.sin(C30.tw*.27)*.9;
 if(C30.phase===0){for(const s of cTS){s.userData.z+=f*d;if(s.userData.z>24)s.userData.z-=26*16;s.position.z=s.userData.z;const q=Math.max(0,-s.userData.z)/300;s.position.x=wx*30*q*q;s.position.y=wy*10*q*q;}
  if(run&&state==='play'&&!boss){cTowers.position.z=Math.min(-260,-1150+run.st*30);if(run.st>=C30.breachT&&C30.phase===0&&!C30.br){C30.br=1;cBreach();}}
  if(play&&run&&!boss&&!mid&&state==='play'){C30.turT-=d;if(C30.turT<=0){C30.turT=rnd(3,5);const s=Math.random()<.5?-1:1;addEnemy('hullgun',s*rnd(7,15),-10.6,-200,{scale:1.3});}}}
 else{const wide=boss&&boss.def.key==='monarch'?2.7:1;C30.wide=(C30.wide||1)+(wide-(C30.wide||1))*Math.min(1,d*.8);for(const s of cIS){s.scale.set(C30.wide,C30.wide,1);s.userData.z+=f*d;if(s.userData.z>24)s.userData.z-=28*14;s.position.z=s.userData.z;const q=Math.max(0,-s.userData.z)/250;s.position.x=wx*22*q*q;s.position.y=wy*8*q*q;s.rotation.z=Math.sin(C30.tw*.2)*.05;}
  const red=boss&&boss.def.key==='monarch'&&boss.form>=2?1:0;C30.red+=(red-C30.red)*Math.min(1,d*1.5);C_AMB.emissive.setRGB(1,.63*(1-C30.red)+.15,.25*(1-C30.red));C_AMB.color.copy(C_AMB.emissive);
  cCore.material.opacity=.18+.1*Math.sin(clock*2)+C30.red*.12;if(Math.random()<d*2)C_RED.emissiveIntensity=Math.random()<.5?1.6:.9;}
 if(!TURN&&play){camRoll+=((-wx*.12)-camRoll)*Math.min(1,d*2);}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);colossusUpdate(d,spd,play);};}
{const _ss=startStage;startStage=function(sc){C30.br=0;return _ss(sc);};}

/* ================= 보스: 모나크 코어 ================= */
const MONARCH={key:'monarch',name:'요새 심장 모나크 코어',sub:'초거대 반응로 · 3중 격납 고리 · 파일런 방벽 · 자폭 시퀀스',hp:2600,special:'colossus',build(){
 const Mt=bossMat(0x5a5e6a,0xff9040),Mx=bossMat(0x26282e,0xff4030),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 const core=mesh(GEO.sph,glowM(0xffc080,2),0,0,0,0,0,0,4.2);i.add(core);const cg=glow(0xff9040,22,.3,true);i.add(cg);
 const shell=new THREE.Group();for(let k=0;k<8;k++){const a=k/8*TAU;shell.add(B(1.2,7,1.2,Mx.H,Math.cos(a)*5.4,Math.sin(a)*5.4,0,0,0,a,3));}i.add(shell);
 const rings=[];for(const [r,c,th] of[[9,Mt,0],[12.5,Mx,.6],[16,Mt,1.2]]){const rg=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(r,.7,8,64),c.H);rg.add(t);for(let k=0;k<12;k++){const a=k/12*TAU;rg.add(B(1.6,1.6,1.8,Mx.H,Math.cos(a)*r,Math.sin(a)*r,0,0,0,a));if(k%3===0)rg.add(B(.5,.5,2,c.G,Math.cos(a)*r,Math.sin(a)*r,.8));}
  rg.rotation.x=th;rg.rotation.y=th*.7;i.add(rg);rings.push(rg);}
 for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;const py=new THREE.Group();py.position.set(Math.cos(a)*20,Math.sin(a)*14,2);py.add(Cy(1.2,1.6,6,Mx.H,0,0,0,0,0,a+PI/2,10));py.add(mesh(GEO.sph,glowM(0x60c0ff,2.4),0,0,1.4,0,0,0,1.2));const ch=glow(0x60c0ff,3,0,true);ch.position.z=1.6;py.add(ch);py.userData={ch};i.add(py);parts.push({kind:'pod',obj:py,r:2.4,hp:150});
  i.add(B(1,1,Math.hypot(Math.cos(a)*20,Math.sin(a)*14)-5,Mx.D,Math.cos(a)*11,Math.sin(a)*7.6,1,0,0,0));}
 for(const s of[-1,1]){const gun=new THREE.Group();gun.position.set(s*27,0,3);gun.add(B(6,5,9,Mt.H,0,0,0,0,0,0,3));gun.add(Cz(1.1,1.4,9,M.metal,0,.6,6,12));gun.add(Cz(.7,.9,7,M.metal,0,-1.4,5,10));const ch=glow(0xff6030,2.6,0,true);ch.position.z=10.6;gun.add(ch);gun.userData={ch};i.add(gun);parts.push({kind:'gun',obj:gun,r:3.2,hp:170});
  i.add(B(10,3,4,Mx.H,s*20,0,1,0,0,0,3));}
 for(const s of[-1,1])i.add(B(3,18,3,Mx.H,0,s*22,0,0,0,0,3));
 parts.push({kind:'core',obj:core,r:4.6,hp:1});g.userData={i,rings,cg,shell};return{g,parts,front:4};}};
SPECIAL_BOSSES.monarch=MONARCH;POSE.monarch={s:2.35,y:2.4,yaw:0,front:-74};ENG.monarch='MONARCH FORTRESS CORE';
if(typeof STYLE!=='undefined')STYLE.monarch={tag:'초거대 요새형',sig:[],amb:.7};if(typeof ULT_KIND!=='undefined')ULT_KIND.monarch='annihilate';
if(typeof ARS_OVR!=='undefined')ARS_OVR.monarch=function(b,camp,x){if(camp||x<.35)wMissile(b,camp);else if(x<.55)wRail(b);else wHeavy(b);};
const mDk=()=>1+.05*Math.max(0,stage-3)+(loop||0)*.15;
Object.assign(PAT,{
 reactorPulse(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.ga=Math.atan2(P.y-b.core.wp.y,P.x-b.core.wp.x);toast('반응로 맥동 — 틈을 따라 회전하라',true);}
  const N=ph?5:4;if(b.k<N&&b.ct>b.k*.5/mDk()+.35){const w=b.core.wp,n=34;b.ga+=(b.k%2?.55:-.55);for(let i=0;i<n;i++){const a=i/n*TAU;let da=Math.abs(((a-b.ga)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.4)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*10,Math.sin(a)*7.5,15*mDk(),'f');}ring(w.x,w.y,w.z+2,8,0xff9040,.5);shake(.3);b.k++;}
  return b.k>=N&&b.ct>N*.5+1;},
 containment(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const nb=ph?3:2,a0=rnd(0,PI),dir=Math.random()<.5?-1:1;for(let k=0;k<nb;k++)beamLine(b.core.wp,0,1.5,a0+k*PI/nb,{rot:dir*(ph?.5:.38)*mDk(),tele:1.2,fire:ph?3.2:2.6,len:36,color:0xff7040});toast('격납 레이저 — 회전을 따라 돌아라!',true);SFX.charge(1.2,0,.07);}return b.ct>(ph?4.6:4);},
 ceiling(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const n=ph?6:5;toast('천장 붕괴 — 낙하 구역을 피하라',true);const xs=[];for(let k=0;k<n;k++)xs.push(clamp(rnd(-9,9),-9.5,9.5));if(!xs.some(x=>Math.abs(x-P.x)<2.5))xs[0]=P.x;
   xs.forEach((x,k)=>{const y=rnd(-2,5);sched(k*.18,()=>{if(!ok25(b))return;teleZone(x,y,3.4,3.4,1.1/mDk(),t=>{explode(t.x,t.y,0,1.8,[1,.6,.3],0xa08060);spawnDebris(t.x,t.y,0,10,2.4);shake(.3);if(P.alive&&Math.abs(P.x-t.x)<1.7&&Math.abs(P.y-t.y)<1.7)hurt(24);},0xffa040);});});}
  return b.ct>2.6;},
 pylonLances(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const py=b.parts.filter(p=>p.kind==='pod'&&p.alive);if(!py.length){b.cur='reactorPulse';b.n=0;return false;}
   py.forEach((p,k)=>{const m=p.wp.clone();const L=leadPoint(m,52,[.9,0,1.5,-.4][k%4]);teleLine(m,V3(L.x,L.y,0),.45,0xff3050,.06);sched(.45+k*.12,()=>{if(!ok25(b)||!p.alive)return;_v.set(L.x-m.x,L.y-m.y,-m.z).normalize().multiplyScalar(52*Math.min(1.15,mDk()));if(typeof mkLance==='function')mkLance(m,_v);else mkNeedle(m,_v);});});toast('파일런 중탄 일제 사격',true);}
  return b.ct>1.8;},
 plasmaVent(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;toast('플라즈마 배출 — 좌우 벽에서 분사!',true);}
  if(b.tt>.06/mDk()&&b.ct<2.4){b.tt=0;const y=1.5+Math.sin(b.ct*2.2)*4.8,y2=1.5+Math.sin(b.ct*2.2+PI)*4.8;fireEB(-16,y,-2,20,0,0,'b');fireEB(16,y2,-2,-20,0,0,'b');}
  return b.ct>2.8;},
 security(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;for(let k=0;k<(ph?6:4);k++)addEnemy('drone',rnd(-9,9),rnd(-2,6),-90-k*6,{amp:2,ph:k});toast('경비 드론 출격',true);}return b.ct>1.2;},
 selfDestruct(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.a=0;}const w=b.core.wp;if(b.tt>.07/mDk()){b.tt=0;b.a+=.33;for(let s=0;s<3;s++){const a=b.a+s*TAU/3;fireEB(w.x,w.y,w.z,Math.cos(a)*8,Math.sin(a)*6,16,'e');}}return b.ct>2.4;},
});
Object.assign(WNAME,{reactorPulse:'반응로 맥동',containment:'격납 레이저',ceiling:'천장 붕괴',pylonLances:'파일런 중탄',plasmaVent:'플라즈마 배출',security:'경비 드론',selfDestruct:'자폭 탄막'});
const PL_M1=['reactorPulse','pylonLances','ceiling','containment','plasmaVent','security','reactorPulse','pylonLances','ceiling'];
const PL_M2=['containment','reactorPulse','pylonLances','plasmaVent','ceiling','security','containment','reactorPulse'];
const PL_M3=['selfDestruct','reactorPulse','containment','selfDestruct','plasmaVent','ceiling','pylonLances'];
PATLIST.monarch=PL_M1.slice();
{const _ubM=updateBoss;updateBoss=function(d){const b=boss;if(!b||b.def.key!=='monarch')return _ubM(d);_ubM(d);if(boss!==b||!b.g.parent)return;const u=b.g.userData;const sp=b.form>=2?2:1;
  u.rings.forEach((r,k)=>{r.rotation.z+=d*(.25+k*.12)*sp*(k%2?-1:1);r.rotation.x+=d*.05*sp;});u.shell.rotation.z-=d*.4*sp;u.cg.material.opacity=.24+.1*Math.sin(clock*(b.form>=2?8:3));
  if(b.form>=2)u.cg.material.color.setHex(b.form>=3?0xff2020:0xff5020);
  if(b.st!=='fight'||b.tf)return;
  if(b.form===1&&b.core.hp<b.core.max*.5){bossCine(b,{title:'노심 과부하',sub:'반응로가 붉게 달아오르고 파일런이 재가동된다',dur:3,anim:k=>{},onMid:()=>{b.form=2;shake(1.4);flash(.25);},
   done:()=>{PATLIST.monarch=PL_M2.slice();b.parts.forEach(p=>{if(p.kind==='pod'&&!p.alive){p.alive=true;p.hp=p.max*.7;p.obj.visible=true;}});reShield(b);}});}
  else if(b.form===2&&b.core.hp<b.core.max*.2){bossCine(b,{title:'자폭 시퀀스 가동',sub:'노심 붕괴까지 — 지금 끝내라!',dur:2.6,anim:k=>{},onMid:()=>{b.form=3;shake(1.6);},done:()=>{PATLIST.monarch=PL_M3.slice();}});}};}
{const _sbM=spawnBoss;spawnBoss=function(f){const r=_sbM(f);if(boss&&boss.def.key==='monarch'){PATLIST.monarch=PL_M1.slice();boss.form=1;if(C30.phase!==1)cSetPhase(1);}return r;};}
if(!window.__nobake){const ob=MONARCH.build;MONARCH.build=function(){const r=ob.call(MONARCH);bakeTree(r.g,r.parts.map(p=>p.obj).concat(r.g.userData.rings,[r.g.userData.shell,r.g.userData.cg]),'B30_monarch');return r;};}
window.__armada.C30=C30;window.__armada.cBreach=cBreach;

{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','jet',SECTORS.jet.name);add('tBoss','boreas',BOREAS.name);add('tSector','colossus',SECTORS.colossus.name);add('tBoss','monarch',MONARCH.name);}
/* 특수 보스 시네마틱 진행 (보레아스 · 모나크) */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(boss&&boss.tf&&(boss.def.key==='boreas'||boss.def.key==='monarch'))updBossCine(boss,Math.min(.1,d/Math.max(.05,timeScale)));};}
