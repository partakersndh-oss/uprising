/* 오버드라이브 아마다 v18.9 — 신규 스테이지 2종 · 보스 2종
   ① 결정 미궁 (prism) — 거대 결정 첨탑 사이를 비행. 떠다니는 '공명 결정'을 부수면 무지개 파편이 터져 주변 적을 함께 공격.
      보스 '결정 여왕 크리살리스': 분열 결정탄 · 결정 낙하 · 굴절 레이저 V · 결정 장벽 · (2단계) 거울 분신
   ② 시간 균열 (chrono) — 거대한 시계 고리가 도는 균열 공간. 파란 '정체장' 안에선 적 탄이 느려지고, 붉은 '가속장' 안에선 빨라진다.
      보스 '시간 포식자 크로노스': 회전 시곗바늘 레이저 · 시간 정지탄 · 잔상 폭격 · 모래시계 탄막 · (2단계) 되감기 탄 */
'use strict';
SECTORS.prism={name:'결정 미궁',desc:'거대 결정 첨탑 지대 · 공명 결정을 부수면 무지개 파편이 주변 적을 공격 · 섹터 보스: 크리살리스',risk:3,reward:'점수 ×1.6 · 코어 +1',spd:1.1,music:'stage',fog:0x07161e,bg:0x02060a,neb:[0x40f0ff,0xb070ff,0xffffff],pl:[0x3a7090,0xc8f4ff],dens:.004,bossKey:'crysalis'};
SECTORS.chrono={name:'시간 균열',desc:'시계 고리가 도는 균열 공간 · 파란 정체장은 적 탄을 늦추고 붉은 가속장은 빠르게 · 섹터 보스: 크로노스',risk:3,reward:'점수 ×1.7 · 코어 +1',spd:1,music:'stage',fog:0x0a0c24,bg:0x03030c,neb:[0x4080ff,0xffc860,0x8060ff],pl:[0x404a90,0xffe0a0],dens:.0045,bossKey:'kronos'};
for(const k of['prism','chrono']){LAYOUT[k]={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K[k]=[.75,.4];if(typeof DUST_C!=='undefined')DUST_C[k]=k==='prism'?[.7,1,1]:[1,.9,.6];}
if(typeof MV_PLAN!=='undefined'){MV_PLAN.prism=[[12,'left'],[30,'climb'],[46,'right']];MV_PLAN.chrono=[[14,'right'],[32,'scurve'],[48,'dive']];}
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.prism)return[{t:5,ev:'crystals'},{t:12,ev:'turn_left'},{t:14,ev:'gate'},{t:20,ev:'crystals'},{t:26,ev:'mid'},{t:30,ev:'turn_climb'},{t:36,ev:'crystals'},{t:40,ev:'gate'},{t:46,ev:'turn_right'},{t:48,ev:'crystals'},{t:58,ev:'boss'}];
 if(sc===SECTORS.chrono)return[{t:8,ev:'gate'},{t:14,ev:'turn_right'},{t:18,ev:'swarm'},{t:26,ev:'mid'},{t:32,ev:'turn_scurve'},{t:38,ev:'gate'},{t:44,ev:'swarm'},{t:48,ev:'turn_dive'},{t:58,ev:'boss'}];return _mp(sc);};}
{const _se=startEvent;startEvent=function(k){if(k==='crystals'){const n=3+Math.min(3,stage>>1);for(let i=0;i<n;i++)setTimeout(()=>{if(state==='play'&&sector===SECTORS.prism)addEnemy('crystal',rnd(-9,9),rnd(-3,5),-200-rnd(0,30),{amp:rnd(-.6,.6)});},i*380);return;}return _se.apply(this,arguments);};}
{const _rp=null;}
/* ---------- 공명 결정 ---------- */
ENEMY.crystal={r:1.6,hp:9,score:260,xp:3,build(){const g=E0();const m=new THREE.Mesh(GEO.oct,iriMat(0xbfefff,{em:0x60e0ff,ei:1.6,ii:1.5,m:.4,r:.15}));m.scale.set(1.1,1.9,1.1);g.add(m);
 for(let k=0;k<3;k++){const s=new THREE.Mesh(GEO.oct,m.material);const a=k/3*TAU;s.position.set(Math.cos(a)*.9,-.6,Math.sin(a)*.9);s.scale.set(.45,.9,.45);s.rotation.z=Math.cos(a)*.5;g.add(s);}g.add(glow(0x80f0ff,2.6,.45,true));return g;}};
ENEMY.crystal.upd=(e,d)=>{const p=e.pos;p.z+=sector.spd*42*.8*d;p.x+=(e.amp||0)*d;e.m.rotation.y+=d*.7;};
{const _ke=killEnemy;killEnemy=function(e,reward){const was=e&&e.alive&&e.type==='crystal';const r=_ke.apply(this,arguments);if(was&&reward!==false){const p=e.pos;
  for(let i=0;i<8;i++){const a=i/8*TAU;const b=firePB('p'+(i%6),p.x,p.y,p.z,Math.cos(a)*22,Math.sin(a)*16,4+stage*1.5,1,-60);if(b)b.ap=1;}
  for(let i=0;i<14;i++){const c=RAINB[i%6];sparks.spawn(p.x,p.y,p.z,rnd(-14,14),rnd(-14,14),rnd(-8,8),c[0],c[1],c[2],.4,.8,1.2);}ring(p.x,p.y,p.z,2.2,0xbff6ff,.45);
  for(const t of targetsList()){const q=tpos(t);if(q.distanceTo(p)<7&&t!==e)damageTarget(t,8+stage*3,q.x,q.y,q.z,true);}}return r;};}
/* ---------- 결정 미궁 배경 ---------- */
const PR={on:false};const PR_N=110;
const prM=new THREE.MeshStandardMaterial({color:0x1a3a4a,emissive:0x2a8fb0,emissiveIntensity:.55,metalness:.3,roughness:.25,flatShading:true,transparent:true,opacity:.6,depthWrite:false});
const prSp=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),prM,PR_N);prSp.frustumCulled=false;prSp.visible=false;scene.add(prSp);
const prD=[];for(let i=0;i<PR_N;i++){const side=i%4;let x,y;if(side<2){x=(side?1:-1)*rnd(21,38);y=rnd(-14,16);}else if(side===2){x=rnd(-30,30);y=-rnd(14,20);}else{x=rnd(-30,30);y=rnd(18,26);}
 prD.push({x,y,z:-rnd(0,420),sx:rnd(1.4,3.2),sy:rnd(6,18),rz:side<2?(side?-1:1)*rnd(.1,.6):side===2?rnd(-.3,.3):PI+rnd(-.3,.3),ry:rnd(0,TAU),c:rnd(.6,1.2)});}
prD.forEach((p,i)=>prSp.setColorAt(i,new THREE.Color().setHSL(.5+p.c*.12,.6,.5*p.c)));
const _pm=new THREE.Matrix4(),_pq=new THREE.Quaternion(),_pe=new THREE.Euler(),_ps=V3(),_pp=V3();
function prUpdate(d,spd){prM.emissiveIntensity=.45+.15*Math.sin(clock*1.3);for(let i=0;i<PR_N;i++){const p=prD[i];p.z+=spd*d;if(p.z>30)p.z-=440;_pe.set(0,p.ry,p.rz);_pq.setFromEuler(_pe);_ps.set(p.sx,p.sy,p.sx);_pp.set(p.x,p.y,p.z);_pm.compose(_pp,_pq,_ps);prSp.setMatrixAt(i,_pm);}prSp.instanceMatrix.needsUpdate=true;}
/* ---------- 시간 균열 배경 + 정체장/가속장 ---------- */
const CH={on:false,zones:[],zt:3,hist:[],ht:0};
const chClock=new THREE.Group();chClock.visible=false;scene.add(chClock);
{const mk=(R,tube,col,ticks)=>{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TorusGeometry(R,tube,6,96),basicAdd(col,.55)));for(let k=0;k<ticks;k++){const a=k/ticks*TAU,big=k%(ticks/12)===0;const t=new THREE.Mesh(new THREE.BoxGeometry(big?R*.02:R*.008,big?R*.09:R*.04,1),basicAdd(col,big?.8:.4));t.position.set(Math.cos(a)*R*.93,Math.sin(a)*R*.93,0);t.rotation.z=a+PI/2;g.add(t);}return g;};
 const r1=mk(160,.8,0xffc860,24),r2=mk(118,.5,0x6aa0ff,12),r3=mk(80,.4,0xffe0a0,12);[r1,r2,r3].forEach((r,i)=>{r.userData.sp=[.04,-.07,.12][i];chClock.add(r);});
 const hand=(L,w,col)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,L,1),basicAdd(col,.5));m.geometry.translate(0,L/2,0);return m;};const h1=hand(130,3,0xffd890),h2=hand(90,5,0x8ab0ff);h1.userData.sp=-.05;h2.userData.sp=-.012;chClock.add(h1,h2);
 chClock.position.set(0,10,-620);}
const zG=new THREE.CircleGeometry(1,48),zR=new THREE.RingGeometry(.94,1,64);
function chZone(){const slow=Math.random()<.6,col=slow?0x4aa0ff:0xff4a6a;const g=new THREE.Group();const disc=new THREE.Mesh(zG,basicAdd(col,.1)),rim=new THREE.Mesh(zR,basicAdd(col,.7)),rim2=new THREE.Mesh(zR,basicAdd(0xffffff,.35));rim2.scale.setScalar(.6);g.add(disc,rim,rim2);
 const r=rnd(2.8,3.8),x=rnd(-8,8),y=rnd(-2.5,5);g.position.set(x,y,-3);g.scale.setScalar(.01);scene.add(g);CH.zones.push({g,slow,r,x,y,t:0,life:rnd(6,8)});}
function chUpdate(d,spd,play){chClock.children.forEach(c=>{c.rotation.z+=d*(c.userData.sp||0);});
 if(play){CH.zt-=d;if(CH.zt<=0&&CH.zones.length<3){CH.zt=rnd(4.5,7);chZone();}CH.ht-=d;if(CH.ht<=0){CH.ht=.1;CH.hist.push([P.x,P.y]);if(CH.hist.length>40)CH.hist.shift();}}
 for(let i=CH.zones.length-1;i>=0;i--){const z=CH.zones[i];z.t+=d;const k=Math.min(1,z.t/.5)*Math.min(1,(z.life-z.t)/.6);z.g.scale.setScalar(Math.max(.01,z.r*k));z.g.children[2].rotation.z+=d*(z.slow?-.8:2.4);z.g.children[0].material.opacity=(z.slow?.12:.1)+.05*Math.sin(clock*4);
  if(z.t>=z.life){scene.remove(z.g);CH.zones.splice(i,1);continue;}
  for(const b of ebs){if(!b.on)continue;const p=b.s.position;if(p.z<-45)continue;if((p.x-z.x)**2+(p.y-z.y)**2<z.r*z.r*k*k){p.addScaledVector(b.v,z.slow?-d*.68:d*.7);}}}}
function chClear(){CH.zones.forEach(z=>scene.remove(z.g));CH.zones.length=0;CH.hist.length=0;}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);PR.on=sc===SECTORS.prism;CH.on=sc===SECTORS.chrono;prSp.visible=PR.on;chClock.visible=CH.on;if(!CH.on)chClear();};}
{const _cw=clearWorld;clearWorld=function(){chClear();return _cw.apply(this,arguments);};}
/* ---------- 특수 탄 (시간 정지 · 되감기) ---------- */
{const _fe=fireEB;fireEB=function(){const b=_fe.apply(this,arguments);if(b)b.k49=null;return b;};}
function ebUpdate49(d){for(const b of ebs){if(!b.on||!b.k49)continue;const k=b.k49;
 if(k.frz){if(!k.st&&b.life>=k.frz){k.st=1;k.v0=b.v.clone();b.v.set(0,0,0);b.s.scale.setScalar(2.2);}else if(k.st===1&&b.life>=k.frz+k.dur){k.st=2;const p=b.s.position;_v.set(P.x+rnd(-1.2,1.2)-p.x,P.y+rnd(-1,1)-p.y,-p.z).normalize().multiplyScalar(k.spd);b.v.copy(_v);b.s.scale.setScalar(1.55);}}
 if(k.rev&&!k.done&&b.s.position.z>k.rev){k.done=1;b.v.multiplyScalar(-1.05);b.s.material=ebMat.f;}}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);if(PR.on)prUpdate(d,spd);if(CH.on||CH.zones.length)chUpdate(d,spd,play);if(play)ebUpdate49(d);};}

/* ================= 보스 ① 결정 여왕 크리살리스 ================= */
const CRYSALIS={key:'crysalis',name:'결정 여왕 크리살리스',sub:'거대 결정 생명체 · 분열 결정탄 · 결정 낙하 · 굴절 레이저',hp:1400,special:'prism',build(){
 const g=new THREE.Group(),parts=[],i=new THREE.Group();g.add(i);const cm=iriMat(0xbfefff,{em:0x40d0ff,ei:1.4,ii:1.6,m:.35,r:.12}),dm=iriMat(0x5a4a90,{em:0xb070ff,ei:1.6,ii:1,m:.5,r:.2});
 const geo=new THREE.Mesh(new THREE.IcosahedronGeometry(4.2,0),dm);i.add(geo);const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(5,0),new THREE.MeshBasicMaterial({color:0x80e8ff,wireframe:true,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false}));i.add(shell);
 for(let k=0;k<6;k++){const a=k/6*TAU+PI/6;const sp=new THREE.Group();sp.position.set(Math.cos(a)*4.6,Math.sin(a)*3.4,.5);sp.rotation.z=a-PI/2;const c=new THREE.Mesh(GEO.oct,cm);c.scale.set(1.1,3.6,1.1);c.position.y=2.2;sp.add(c);const tg=glow(0x80f0ff,1.4,0,true);tg.position.y=4.6;sp.add(tg);i.add(sp);parts.push({kind:'turret',obj:sp,r:1.6,hp:90});}
 const orb=new THREE.Group();i.add(orb);for(const s of[-1,1]){const o=new THREE.Group();o.position.set(s*8.5,0,1);const c=new THREE.Mesh(GEO.oct,cm);c.scale.set(1.4,2.2,1.4);o.add(c);o.add(glow(0xb070ff,3,.6,true));orb.add(o);parts.push({kind:'gun',obj:o,r:1.9,hp:120});}
 const core=mesh(GEO.sph,glowM(0xeaffff,3.4),0,0,4.4,0,0,0,1.5);i.add(core);const cg=glow(0x9ff4ff,4,0,true);cg.position.z=4.6;i.add(cg);parts.push({kind:'core',obj:core,r:2.4,hp:1});
 g.userData={i,shell,orb,geo,cg};return{g,parts,front:5};}};
/* ================= 보스 ② 시간 포식자 크로노스 ================= */
const KRONOS={key:'kronos',name:'시간 포식자 크로노스',sub:'시계 고리 요새 · 시곗바늘 레이저 · 시간 정지탄 · 잔상 폭격',hp:1450,special:'chrono',build(){
 const g=new THREE.Group(),parts=[],i=new THREE.Group();g.add(i);const Mt=bossMat(0x4a4436,0xffc860),Mx=bossMat(0x2a2e48,0x6aa0ff);
 i.add(new THREE.Mesh(new THREE.TorusGeometry(8,.9,10,64),Mt.H));i.add(new THREE.Mesh(new THREE.TorusGeometry(6.6,.25,6,64),glowM(0xffd890,2.2)));
 for(let k=0;k<12;k++){const a=k/12*TAU;i.add(B(.4,k%3?1:1.8,.6,Mt.G,Math.cos(a)*7.4,Math.sin(a)*7.4,.6,0,0,a+PI/2));}
 const face=new THREE.Mesh(new THREE.CircleGeometry(6.4,48),new THREE.MeshStandardMaterial({color:0x0c1030,emissive:0x1a2a60,emissiveIntensity:.6,metalness:.6,roughness:.4,side:THREE.DoubleSide}));face.position.z=-.3;i.add(face);
 const hands=new THREE.Group();hands.position.z=.6;const h1=B(.5,6,.3,Mt.G,0,3,0),h2=B(.8,4.2,.3,glowM(0x8ab0ff,2.4),0,2.1,0);const p1=new THREE.Group(),p2=new THREE.Group();p1.add(h1);p2.add(h2);hands.add(p1,p2);i.add(hands);
 for(let k=0;k<4;k++){const a=k/4*TAU;const n=new THREE.Group();n.position.set(Math.cos(a)*8,Math.sin(a)*8,1);n.add(mesh(GEO.sph,Mx.H,0,0,0,0,0,0,1.3));n.add(Cz(.3,.36,2.4,M.metal,0,0,1.4,8));const c=glow(0x8ab0ff,1.4,0,true);c.position.z=2.8;n.add(c);i.add(n);parts.push({kind:'gun',obj:n,r:1.9,hp:110});}
 const core=mesh(GEO.sph,glowM(0xffe6b0,3.4),0,0,1.2,0,0,0,1.6);i.add(core);const cg=glow(0xffd070,4,0,true);cg.position.z=1.6;i.add(cg);parts.push({kind:'core',obj:core,r:2.5,hp:1});
 g.userData={i,p1,p2,cg};return{g,parts,front:3};}};
SPECIAL_BOSSES.crysalis=CRYSALIS;SPECIAL_BOSSES.kronos=KRONOS;POSE.crysalis={s:1.9,y:2.6,yaw:0,front:-42};POSE.kronos={s:1.8,y:2.8,yaw:0,front:-44};
ENG.crysalis='CRYSALIS PRISM QUEEN';ENG.kronos='KRONOS TIME DEVOURER';
if(typeof STYLE!=='undefined'){STYLE.crysalis={tag:'결정 생명체',sig:[],amb:.8};STYLE.kronos={tag:'시간 요새',sig:[],amb:.8};}
if(typeof ULT_KIND!=='undefined'){ULT_KIND.crysalis='collapse';ULT_KIND.kronos='annihilate';}
const rDk=()=>1+.05*Math.max(0,stage-3)+(loop||0)*.15;
Object.assign(PAT,{
 prismBurst(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('분열 결정탄 — 터지기 전에 거리를!',true);}
  if(b.k<(ph?4:3)&&b.ct>b.k*.55/rDk()){b.k++;const w=b.core.wp;for(let j=0;j<3;j++){const a=Math.atan2(P.y-w.y,P.x-w.x)+(j-1)*.5;const e=fireEB(w.x,w.y,w.z,Math.cos(a)*6,Math.sin(a)*4,16*rDk(),'v',{burst:rnd(.9,1.3)});}ring(w.x,w.y,w.z+2,3,0xbff6ff,.4);}
  return b.ct>(ph?3:2.5);},
 shardRain(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.n2=ph?9:7;toast('결정 낙하 — 원 밖으로!',true);}
  if(b.k<b.n2&&b.ct>b.k*.24/rDk()){b.k++;const x=clamp(P.x+rnd(-5,5)+(b.k===1?0:PV.x*.4),-BX,BX),y=clamp(P.y+rnd(-2.5,2.5),BYL,BYH);teleCircle(x,y,1.7,1.1/rDk(),t=>{impactAt(t.x,t.y,1.7,22);for(let i=0;i<6;i++){const c=RAINB[i];sparks.spawn(t.x,t.y,0,rnd(-8,8),rnd(-8,8),rnd(-4,4),c[0],c[1],c[2],.3,.6,1);}},null,0x80f0ff);}
  return b.k>=b.n2&&b.ct>b.n2*.24+1.3;},
 refract(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const x=P.x,y=P.y,w=b.core.wp;for(const s of[-1,1])beamLine(w,x,y,s*.85,{tele:1.1/rDk(),fire:.6,w:.5,color:0x9ff4ff});if(ph)beamLine(w,x,y,PI/2,{tele:1.3/rDk(),fire:.5,w:.45,color:0xd0b0ff});toast('굴절 레이저 — 교차점을 피해라',true);}
  return b.ct>2.1;},
 prismWall(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.gap=clamp(P.x,-7,7);toast('결정 장벽 — 틈을 찾아라',true);}
  if(b.k<3&&b.ct>b.k*.75/rDk()){b.k++;b.gap=clamp(b.gap+rnd(-5,5),-8,8);const w=b.core.wp;for(let x=-11;x<=11;x+=1.25){if(Math.abs(x-b.gap)<2.1)continue;for(const y of[-2.5,1,4.5])fireEB(x,y,w.z+2,0,0,17*rDk(),'e');}}
  return b.k>=3&&b.ct>2.6;},
 mirrorClone(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;banner('거울 분신','결정 분신이 나타났다','#9ff4ff');for(const s of[-1,1]){const e=addEnemy('blinker',s*7,2,b.core.wp.z+8,{hold:-55});e.hp*=1.6;e.max=e.hp;}}return b.ct>1.4;},
 clockHands(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const dir=Math.random()<.5?1:-1,c=b.core.wp;const cx=clamp(c.x,-4,4),cy=1;const a0=Math.atan2(P.y-cy,P.x-cx)+PI/2;
   beamLine(c,cx,cy,a0,{rot:dir*(ph?.95:.75)*rDk(),tele:1.2,fire:2.6,len:32,w:.5,color:0xffd060,rotTele:false});beamLine(c,cx,cy,a0+PI/2,{rot:dir*(ph?.95:.75)*rDk(),tele:1.2,fire:2.6,len:32,w:.4,color:0x8ab0ff});toast('시곗바늘 레이저 — 바늘을 따라 돌아라!',true);}
  return b.ct>4.2;},
 timeStop(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('시간 정지 — 멈춘 탄이 다시 날아온다',true);}
  if(b.k<(ph?2:1)&&b.ct>b.k*1.1){b.k++;const w=b.core.wp,n=ph?26:22;for(let i=0;i<n;i++){const a=i/n*TAU+b.k*.12;const e=fireEB(w.x,w.y,w.z,Math.cos(a)*12,Math.sin(a)*8,12,'f');if(e)e.k49={frz:.55,dur:1.05,spd:(19+stage)*rDk()};}ring(w.x,w.y,w.z+2,5,0xffd060,.5);vo('sine',880,220,.6,.06,{rev:.7});}
  return b.ct>3.4;},
 echoStrike(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.pts=CH.hist.slice(-30).filter((_,i)=>i%4===0);if(b.pts.length<4)b.pts=[[P.x,P.y],[P.x-3,P.y],[P.x+3,P.y],[P.x,P.y+2]];toast('잔상 폭격 — 지나온 자리가 터진다',true);}
  if(b.k<b.pts.length&&b.ct>b.k*.2){const [x,y]=b.pts[b.k++];teleCircle(x,y,1.6,.8/rDk(),t=>impactAt(t.x,t.y,1.6,20),null,0xffd060);}
  return b.k>=b.pts.length&&b.ct>b.pts.length*.2+1.1;},
 hourglass(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;b.gx=clamp(P.x,-7,7);toast('모래시계 — 위아래에서 쏟아진다',true);}
  if(b.tt>.11/rDk()){b.tt=0;b.gx=clamp(b.gx+Math.sin(b.ct*1.7)*.6,-8,8);for(let x=-10;x<=10;x+=2.2){if(Math.abs(x-b.gx)<2.2)continue;fireEB(x,9,-24,0,-11,6,'b');fireEB(x+1.1,-7,-24,0,9,6,'b');}}
  return b.ct>(ph?3.2:2.6);},
 rewind(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('되감기 탄 — 지나간 탄이 되돌아온다!',true);}
  if(b.k<3&&b.ct>b.k*.5){b.k++;const w=b.core.wp;for(let i=0;i<9;i++){const tx=clamp(P.x+(i-4)*2.2,-11,11);_v.set(tx-w.x,P.y+rnd(-2,2)-w.y,-w.z).normalize().multiplyScalar(18*rDk());const e=fireEB(w.x,w.y,w.z,_v.x,_v.y,_v.z,'v');if(e)e.k49={rev:5+rnd(0,3)};}}
  return b.ct>3;},
});
Object.assign(WNAME,{prismBurst:'분열 결정탄',shardRain:'결정 낙하',refract:'굴절 레이저',prismWall:'결정 장벽',mirrorClone:'거울 분신',clockHands:'시곗바늘 레이저',timeStop:'시간 정지',echoStrike:'잔상 폭격',hourglass:'모래시계',rewind:'되감기 탄'});
const PL_C1=['prismBurst','shardRain','refract','prismWall','shardRain','prismBurst'],PL_C2=['mirrorClone','prismBurst','refract','prismWall','shardRain','refract','prismBurst'];
const PL_K1=['timeStop','clockHands','echoStrike','hourglass','timeStop','echoStrike'],PL_K2=['rewind','clockHands','timeStop','echoStrike','rewind','hourglass','clockHands'];
PATLIST.crysalis=PL_C1.slice();PATLIST.kronos=PL_K1.slice();
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb.apply(this,arguments);if(boss&&boss.def){if(boss.def.key==='crysalis'){PATLIST.crysalis=PL_C1.slice();boss.form=1;}if(boss.def.key==='kronos'){PATLIST.kronos=PL_K1.slice();boss.form=1;}}return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss;const k=b&&b.def&&b.def.key;_ub.apply(this,arguments);if(!b||boss!==b||(k!=='crysalis'&&k!=='kronos'))return;const u=b.g.userData;
 if(k==='crysalis'){u.shell.rotation.y+=d*.4;u.shell.rotation.x+=d*.25;u.orb.rotation.z+=d*(b.form===2?1.2:.6);u.geo.rotation.y+=d*.2;u.cg.material.opacity=.6+.4*Math.sin(clock*7);}
 else{u.p1.rotation.z-=d*(b.form===2?2.4:1.2);u.p2.rotation.z-=d*(b.form===2?.4:.15);u.cg.material.opacity=.6+.4*Math.sin(clock*6);}
 if(b.st==='fight'&&b.form===1&&b.core.hp<b.core.max*.5){b.form=2;clearEB(true);shake(1);ring(b.core.wp.x,b.core.wp.y,b.core.wp.z,14,k==='crysalis'?0xbff6ff:0xffd060,.9);
  if(k==='crysalis'){banner('결정 각성','크리살리스의 결정이 폭주한다','#9ff4ff');PATLIST.crysalis=PL_C2.slice();}else{banner('시간 가속','크로노스가 시간을 되감는다','#ffd060');PATLIST.kronos=PL_K2.slice();}
  if(typeof reShield==='function')reShield(b);}};}
/* 테스트 룸 */
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','prism',SECTORS.prism.name);add('tSector','chrono',SECTORS.chrono.name);add('tBoss','crysalis',CRYSALIS.name);add('tBoss','kronos',KRONOS.name);}
window.__armada.rift={PR,CH,CRYSALIS,KRONOS};
