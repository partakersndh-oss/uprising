/* 오버드라이브 아마다 — 확장 로직: 신규 무기·기체 능력·적·스테이지·보스 패턴·테스트 룸·최적화 */
'use strict';
/* ================= 섹터 ================= */
SECTORS.dread={name:'거함 강습',desc:'초거대 전함의 갑판 위를 저공 비행 · 갑판 포대 제압 · 섹터 보스: 레비아탄',risk:3,reward:'크레딧 ×1.3 · 코어 +1',spd:1.1,music:'stage',fog:0x120c0a,bg:0x050304,neb:[0xff7a3a,0x8a5a4a,0xffb070],pl:[0x6a3a2a,0xffc090],dens:.0032,bossKey:'leviathan',midKey:'bastion'};
SECTORS.solar={name:'항성 코로나',desc:'불타는 항성 표면 근접 · 태양 플레어를 피하라 · 섹터 보스: 아스트레아',risk:3,reward:'경험치 ×1.4 · 코어 +1',spd:1,music:'mid',fog:0x1c0e04,bg:0x0a0402,neb:[0xff8a20,0xffc040,0xff4a10],pl:[0xff8a30,0xffe0a0],dens:.0042,bossKey:'astrea',midKey:'prism'};
LAYOUT.dread={sun:[-420,170,-1300],sunC:0xffc090,red:[400,-60,-1100],meteor:.2,comet:0};
LAYOUT.solar={meteor:0,comet:0};
WEAPONS.arc={name:'아크 캐스터',desc:'자동 조준 연쇄 번개 · 근거리 적 무리에 강함, 멀수록 약해짐',cost:2200,col:'#a0e0ff'};
WEAPONS.wave={name:'파동포',desc:'넓게 퍼지는 관통 파동 · 경로의 적 탄을 지움',cost:2600,col:'#c890ff'};
Object.assign(POSE,{leviathan:{s:1,y:-10,yaw:0,front:-18,z0:240,rise:35},astrea:{s:1.6,y:1.2,yaw:0,front:-40}});
Object.assign(ENG,{leviathan:'LEVIATHAN-CLASS SUPERDREADNOUGHT',astrea:'ASTREA STELLAR HARVESTER'});
Object.assign(PATLIST,{leviathan:['volley','deckLattice','megaBeam','launch2','barrage','volley','sweep'],astrea:['focus','prismLattice','spokes','solarWind','focus','sweep','volley'],
 bastion:['broadside','barrage','latticeH','impact'],prism:['prismLattice','burst','spokes','fan']});
/* 갑판 배경 */
const deckG=new THREE.Group();scene.add(deckG);deckG.visible=false;const decks=[];for(let k=0;k<9;k++){const m=deckModule();m.position.z=40-k*40;deckG.add(m);decks.push(m);}
/* 항성 배경 */
const solarG=new THREE.Group();SKY.add(solarG);solarG.visible=false;
{const st=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#ffb040';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${255},${rint(120)+120},${rint(60)},${rnd(.1,.5)})`;g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(1,5),0,TAU);g.fill();}for(let i=0;i<30;i++){g.fillStyle='rgba(120,30,0,.35)';g.beginPath();g.arc(rnd(0,w),rnd(30,h-30),rnd(3,10),0,TAU);g.fill();}});
 const sm=new THREE.MeshBasicMaterial({map:st,fog:false});sm.color.setRGB(1.7,1.05,.55);const sunB=new THREE.Mesh(new THREE.SphereGeometry(420,64,40),sm);sunB.position.set(380,-260,-1400);solarG.add(sunB);solarG.userData.body=sunB;
 for(const[s,o,c]of[[1250,.32,0xffa030],[1900,.16,0xff6a10],[2600,.08,0xff4010]]){const g=glow(c,s,o,true);g.position.set(380,-260,-1380);solarG.add(g);}
 const arcs=[];for(let k=0;k<7;k++){const a=new THREE.Mesh(new THREE.TorusGeometry(rnd(40,90),rnd(3,7),8,40,PI),basicAdd(0xffb050,.5));const t=rnd(-1.3,1.3);a.position.set(380+Math.sin(t)*420,-260+Math.cos(t)*420,-1400);a.rotation.z=-t+rnd(-.3,.3);solarG.add(a);arcs.push(a);}solarG.userData.arcs=arcs;}
const _applySector=applySector;applySector=function(sc){_applySector(sc);const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sc);deckG.visible=k==='dread';deckG.position.y=0;solarG.visible=k==='solar';
 sun.color.setHex(k==='solar'?0xffb070:0xfff2e0);sun.intensity=k==='solar'?3:2.1;if(k==='solar')milky.visible=false;};
/* ================= 바깥 루프 훅 ================= */
let shLinks=null;{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(60*6),3));shLinks=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x60c0ff,blending:THREE.AdditiveBlending,transparent:true,opacity:.7,fog:false}));shLinks.frustumCulled=false;scene.add(shLinks);}
function extUpdate(d,spd,play){
 if(deckG.visible){const lev=boss&&boss.def.key==='leviathan';if(lev)deckG.position.y-=d*14;for(const m of decks){m.position.z+=spd*d;if(m.position.z>60)m.position.z-=360;}if(deckG.position.y<-60)deckG.visible=false;}
 if(solarG.visible){solarG.userData.body.rotation.y+=d*.01;solarG.userData.arcs.forEach((a,i)=>{a.scale.setScalar(1+Math.sin(clock*.6+i)*.12);a.material.opacity=.35+.2*Math.sin(clock*1.3+i*2);});}
 FX.uWave.value+=((sector===SECTORS.solar?1:0)-FX.uWave.value)*Math.min(1,d*2);
 updateArcBolts(d);updateWaves(d);
 if(boss&&boss.def.key==='astrea'&&boss.g.userData.ring){boss.g.userData.ring.rotation.z+=d*.12;boss.g.userData.gl.material.opacity=.45+.2*Math.sin(clock*3);}
 if(boss&&boss.def.key==='leviathan'&&boss.ph2&&boss.st==='fight'){boss.decoT=(boss.decoT||0)-d;if(boss.decoT<=0){boss.decoT=rnd(.3,.7);const w=boss.g.position;explode(w.x+rnd(-17,17),w.y+rnd(1,6),w.z-rnd(20,190),rnd(1.5,3),[1,.5,.25],0xff7040);}}
 /* 실드 드론 */
 const pos=shLinks.geometry.attributes.position;let n=0;for(const e of enemies)e.shielded=false;
 for(const s of enemies){if(!s.alive||s.type!=='shieldDrone')continue;let c=0;for(const e of enemies){if(c>=3||!e.alive||e===s||e.type==='shieldDrone')continue;if(e.pos.distanceToSquared(s.pos)<110){e.shielded=true;c++;if(n<60){pos.setXYZ(n*2,s.pos.x,s.pos.y,s.pos.z);pos.setXYZ(n*2+1,e.pos.x,e.pos.y,e.pos.z);n++;}}}}
 for(let i=n*2;i<120;i++)pos.setXYZ(i,0,0,1e5);pos.needsUpdate=true;
 for(const e of enemies){if(!e.alive)continue;if(e.shielded&&!e.shB){e.shB=glow(0x60c0ff,e.r*2.6,.5,true);e.m.add(e.shB);}if(e.shB)e.shB.visible=!!e.shielded;}
 if(P.frame==='phantom'&&P.blinkT>0)P.blinkT-=d;
 if(window.__perf){perfF++;perfT+=d;if(perfT>.5){$('perf').textContent=`FPS ${Math.round(perfF/perfT)} · 드로우콜 ${R.info.render.calls} · 삼각형 ${(R.info.render.triangles/1000).toFixed(0)}k · 적 ${enemies.length} · 해상도 ×${DPR}`;perfF=0;perfT=0;}}}
let perfF=0,perfT=0;
function extDirector(d){
 if(sector===SECTORS.dread&&!boss){run.hgT=(run.hgT??3)-d;if(run.hgT<=0){run.hgT=rnd(2.2,3.6)/Math.min(1.2,diff());for(let k=0;k<(Math.random()<.4?2:1);k++)addEnemy('hullgun',rnd(-15,15),-9.2,-200,{scale:1.3});}}
 if(sector===SECTORS.solar){run.flT=(run.flT??6)-d;if(run.flT<=0&&!boss){run.flT=rnd(6.5,9)/Math.min(1.2,diff());solarFlare();}}}
function solarFlare(){const side=P.x<0?-1:1,tt=1.8/Math.min(1.2,diff()),src=V3(0,30,-260);teleZone(side*6.2,1,12.4,13,tt,null,0xffa020);beamLine(src,side*12.5,1,PI/2,{tele:tt,fire:1.3,w:.85,vx:-side*12.5/(1.3*.75),stopX:0,color:0xffb030,dmg:20});toast('태양 플레어 — 반대편으로!',true);SFX.charge(tt,side*8,.08);}
/* 이벤트 확장 */
const _startEvent=startEvent;startEvent=function(kind){if(kind==='event'){if(sector===SECTORS.dread)kind=pick(['barrage','deckguns','swarm']);else if(sector===SECTORS.solar)kind=pick(['flare','swarm','prismfield']);}
 const T={barrage:['함포 일제사격','거함 주포 착탄 지점을 피하라'],deckguns:['갑판 포대 기동','갑판 포탑이 일제히 솟아오른다'],flare:['대형 플레어','연속 태양 플레어 경보'],prismfield:['결정 폭풍','분열 결정체 무리 접근']}[kind];
 if(!T)return _startEvent(kind);SFX.alarm();run.event={kind,t:0,n:0};banner(T[0],T[1],'#ff9a40');};
const _updateEvent=updateEvent;updateEvent=function(d){const e=run.event;if(!e)return;
 if(e.kind==='barrage'){e.t+=d;if(e.t>e.n*.6&&e.n<7){e.n++;const x=clamp(e.n%2?P.x+rnd(-1,1):rnd(-8,8),-8,8),y=clamp(e.n%2?P.y:rnd(-2,4.5),-2,4.5);arcMissile(V3(x+rnd(-20,20),40,-80),x,y,1.6);teleZone(x,y,5,4.4,1.6,t=>{for(let k=0;k<3;k++)explode(t.x+rnd(-2,2),t.y+rnd(-1.8,1.8),rnd(-1,0),1.6,[1,.5,.2],0xff7030);if(P.alive&&Math.abs(P.x-t.x)<2.6&&Math.abs(P.y-t.y)<2.3)hurt(24);});}if(e.t>6)run.event=null;}
 else if(e.kind==='deckguns'){e.t+=d;if(e.n===0){e.n=1;for(let k=0;k<7;k++)addEnemy('hullgun',-15+k*5,-9.2,-180-k*6,{scale:1.3});}if(e.t>8)run.event=null;}
 else if(e.kind==='flare'){e.t+=d;if(e.t>e.n*3.4&&e.n<3){e.n++;solarFlare();}if(e.t>11)run.event=null;}
 else if(e.kind==='prismfield'){e.t+=d;if(e.t>e.n*1.2&&e.n<6){e.n++;for(let k=0;k<2;k++)addEnemy('splitter',rnd(-9,9),rnd(-2,5),-210,{hold:-50});if(e.n%2)addEnemy('shieldDrone',rnd(-6,6),rnd(0,4),-215,{hold:-55});}if(e.t>9)run.event=null;}
 else _updateEvent(d);};
const _wavePool=wavePool;wavePool=function(){const p=_wavePool();if(stage+loop*4>=2)p.push('shieldSq');if(stage+loop*4>=2)p.push('splitters');if(sector===SECTORS.solar)p.push('splitters','splitters','shieldSq');if(sector===SECTORS.dread)p.push('fighterV','frigate');return p;};
W.splitters=()=>{for(let i=0;i<3;i++)addEnemy('splitter',-6+i*6,rnd(0,4),-215-i*6,{hold:rnd(-60,-45)});};
W.shieldSq=()=>{addEnemy('shieldDrone',rnd(-4,4),rnd(1,4),-220,{hold:-58});const c=rnd(-3,3);for(let i=0;i<4;i++)addEnemy('fighter',c+(i-1.5)*3,2,-215,{hold:-55});};
/* ================= 신규 적 행동 ================= */
ENEMY.hullgun.upd=(e,d)=>{const p=e.pos;p.z+=42*sector.spd*d-(e.st?0:0);for(const h of e.m.userData.tur){_v.set(P.x,P.y,0);h.parent.worldToLocal(_v);h.rotation.y=Math.atan2(_v.x,_v.z);h.rotation.x=-Math.atan2(_v.y,Math.hypot(_v.x,_v.z))*.6;}
 if(e.wind<=0&&p.z>-130&&p.z<-22){e.fire-=d*Math.min(1.4,diff()*1.2);if(e.fire<=0){e.fire=rnd(2,3);windup(e,.7,()=>aimAt(muzzleW(e),e.lockX,e.lockY,24,'b'));}}};
ENEMY.splitter.upd=(e,d)=>{const p=e.pos;if(e.st===0){p.z+=48*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*1.4+e.ph)*3;if(e.t>7)e.st=2;}else p.z+=40*d;e.m.rotation.y+=d*2;};
ENEMY.splitter.onKill=e=>{for(let k=0;k<3;k++){const a=k*TAU/3+rnd(0,1);const s=addEnemy('shard',e.pos.x+Math.cos(a),e.pos.y+Math.sin(a),e.pos.z,{scale:1.2});s.dir=V3(P.x+Math.cos(a)*3-e.pos.x,P.y+Math.sin(a)*2-e.pos.y,-e.pos.z).normalize();}};
ENEMY.shard.upd=(e,d)=>{if(e.dir)e.pos.addScaledVector(e.dir,30*d);e.m.rotation.x+=d*6;if(Math.random()<.4)sparks.spawn(e.pos.x,e.pos.y,e.pos.z,0,0,0,1.6,1,.3,.25,.6,0);};
ENEMY.shieldDrone.upd=(e,d)=>{const p=e.pos;if(e.st===0){p.z+=40*d;if(p.z>=e.hold){e.st=1;e.t=0;}}else if(e.st===1){p.x=e.x0+Math.sin(e.t*.7)*2;p.y=e.y0+Math.sin(e.t*1.1)*.8;if(e.t>12)e.st=2;}else p.z+=35*d;};
/* ================= 신규 무기 ================= */
const arcPool=[];for(let i=0;i<18;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12*3),3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xb0e8ff,blending:THREE.AdditiveBlending,transparent:true,fog:false}));l.visible=false;l.frustumCulled=false;scene.add(l);arcPool.push({l,t:0});}
let arcI=0;function arcBolt(a,b,j=.7){const o=arcPool[arcI++%arcPool.length],p=o.l.geometry.attributes.position;for(let i=0;i<12;i++){const k=i/11,jj=i&&i<11?j:0;p.setXYZ(i,lerp(a.x,b.x,k)+rnd(-jj,jj),lerp(a.y,b.y,k)+rnd(-jj,jj),lerp(a.z,b.z,k)+rnd(-jj,jj));}p.needsUpdate=true;o.l.visible=true;o.t=.1;}
function updateArcBolts(d){for(const o of arcPool){if(!o.l.visible)continue;o.t-=d;o.l.material.opacity=Math.max(0,o.t*10)*(Math.random()<.5?1:.5);if(o.t<=0)o.l.visible=false;}}
const wavePoolM=[];{const g1=new THREE.TorusGeometry(1,.07,6,40,PI*.8).rotateZ(PI*.1).translate(0,-.75,0),g2=new THREE.TorusGeometry(1,.025,4,40,PI*.8).rotateZ(PI*.1).translate(0,-.75,0);
 for(let i=0;i<14;i++){const g=new THREE.Group();g.add(new THREE.Mesh(g1,basicAdd(0xa070ff,.85)),new THREE.Mesh(g2,basicAdd(0xffffff,.95)));g.visible=false;scene.add(g);wavePoolM.push({g,on:false,hits:[],w:6,dmg:10,pz:0});}}
function fireWave(x,y,dmg){const o=wavePoolM.find(w=>!w.on);if(!o)return;o.on=true;o.g.visible=true;o.g.position.set(x,y,-2);o.hits.length=0;o.w=5;o.dmg=dmg;o.pz=-2;}
function updateWaves(d){for(const o of wavePoolM){if(!o.on)continue;const p=o.g.position;o.pz=p.z;p.z-=82*d;o.w=Math.min(15,o.w+d*14);o.g.scale.set(o.w/2,o.w/2*.45,1);o.g.children[0].material.opacity=.85*Math.min(1,(p.z+240)/60);
  for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(q.z<=o.pz+1&&q.z>=p.z-1&&Math.abs(q.x-p.x)<o.w/2&&Math.abs(q.y-p.y)<1.6){b.on=false;b.s.visible=false;sparks.spawn(q.x,q.y,q.z,0,0,0,1,.7,1.6,.3,.8,0);}}
  for(const t of targetsList()){if(o.hits.includes(t))continue;const tp=tpos(t);if(tp.z+t.r<p.z||tp.z-t.r>o.pz+1)continue;if(Math.abs(tp.x-p.x)<o.w/2+t.r*.6&&Math.abs(tp.y-p.y)<1.6+t.r*.6){o.hits.push(t);damageTarget(t,o.dmg,tp.x,tp.y,tp.z);}}
  if(p.z<-240){o.on=false;o.g.visible=false;}}}
function extFire(d){const lv=P.wlv,x=P.x,y=P.y;P.fireT-=d;if(P.fireT>0)return;
 if(P.weapon==='arc'){P.fireT=Math.max(.085,.17-lv*.008);const from=V3(x,y,-1.5);const all=targetsList();let best=null,bd=1e9;
  for(const t of all){const p=tpos(t);if(p.z>0)continue;const lat=Math.hypot(p.x-x,p.y-y),boss=!!t.kind;if(!boss&&(p.z<-95||lat>6+Math.abs(p.z)*.12))continue;const dd=lat*3+Math.abs(p.z)*.4;if(dd<bd){bd=dd;best=t;}}
  if(!best){arcBolt(from,V3(x+rnd(-1,1),y+rnd(-1,1),-14),.5);return;}
  const n=2+Math.floor(lv/3),hit=[best];let cur=best,a=from,base=(2.6+lv*.5)*(1+P.tier*.1);
  for(let i=0;i<=n&&cur;i++){const p=tpos(cur);const fall=Math.pow(.8,i)*(cur.kind&&p.z<-95?.6:1);arcBolt(a,p,i?.5:.9);damageTarget(cur,base*fall,p.x,p.y,p.z);for(let s=0;s<3;s++)sparks.spawn(p.x,p.y,p.z,rnd(-6,6),rnd(-6,6),rnd(-6,6),.7,1.2,1.8,.25,.6,2);
   a=p.clone();let nx=null,nd=196;for(const t of all){if(hit.includes(t))continue;const q=tpos(t);const dd=q.distanceToSquared(p);if(dd<nd){nd=dd;nx=t;}}if(nx)hit.push(nx);cur=nx;}
  SFX.arc(x);}
 else{P.fireT=Math.max(.4,.74-lv*.03);const dm=(9+lv*2.4)*(1+P.tier*.1);fireWave(x,y,dm);if(lv>=5){fireWave(x,y+1.7,dm*.6);fireWave(x,y-1.7,dm*.6);}SFX.wave(x);}}
SFX.arc=x=>{if(!throttle('arc',80))return;nz(.08,.07,5000,2500,'bandpass',{q:5,pan:panX(x)});vo('sawtooth',rnd(900,1400),200,.06,.025,{pan:panX(x)});};
SFX.wave=x=>{vo('sine',220,520,.35,.08,{pan:panX(x),rev:.3});nz(.35,.06,600,3000,'bandpass',{q:2,pan:panX(x)});vo('triangle',1320,1760,.15,.03,{pan:panX(x),rev:.4});};
/* ================= 팬텀 순간 회피 ================= */
function blink(){if(state!=='play'||!P.alive||P.frame!=='phantom'||P.blinkT>0)return;P.blinkT=2.4;let dx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),dy=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0);
 if(!dx&&!dy){dx=Math.abs(P.vx)>1?Math.sign(P.vx):(P.x>0?-1:1);}const L=Math.hypot(dx,dy);const ox=P.x,oy=P.y;P.x=clamp(P.x+dx/L*4.8,-BX,BX);P.y=clamp(P.y+dy/L*4.8,BYL,BYH);P.inv=Math.max(P.inv,.45);
 for(let k=0;k<5;k++){const t=k/4,g=glow(0x30f0d0,2.6*(1-t*.5),.7*(1-t),true);g.position.set(lerp(ox,P.x,t),lerp(oy,P.y,t),0);scene.add(g);setTimeout(()=>scene.remove(g),260);}
 for(let k=0;k<30;k++)sparks.spawn(ox,oy,0,rnd(-6,6),rnd(-6,6),rnd(-4,4),.3,1.4,1.3,.4,.6,2);ring(P.x,P.y,0,.6,0x30f0d0,.3);SFX.teleport(P.x);}
addEventListener('keydown',e=>{if(e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyX')blink();});
$('blinkBtn').addEventListener('pointerdown',e=>{e.preventDefault();blink();});
/* ================= 기존 흐름 확장 ================= */
const _newRun=newRun;newRun=function(){_newRun();MAXW=P.frame==='atlas'?26:20;P.blinkT=0;if(P.frame==='atlas')setTimeout(()=>{if(state==='play')addWing(4);},950);$('blinkBtn').classList.toggle('on',P.frame==='phantom');};
const _updateHUD=updateHUD;updateHUD=function(){_updateHUD();if(P.frame==='phantom')$('subs').textContent+=P.blinkT>0?` · 회피 ${P.blinkT.toFixed(1)}초`:' · 회피 준비(Shift)';if(run&&run.god)$('subs').textContent+=' · 무적';};
/* ================= 보스 패턴 확장 ================= */
Object.assign(PAT,{
 deckLattice(b,d,ph){const D=diff();b.ct+=d;const fireSet=off=>{for(let x=-13+off;x<=13;x+=4.6)beamLine(V3(x,-9.6,-16),x,1,PI/2,{tele:1.7/Math.min(1.2,D),fire:.9,w:.42,color:0xffa030});};
  if(b.n===0){b.n=1;b.ct=0;b.off=rnd(0,4.6);fireSet(b.off);toast('갑판 포대 레이저 — 빛줄기 사이로!',true);SFX.charge(1.5,0,.07);}if(ph&&b.n===1&&b.ct>2.9/Math.min(1.2,D)){b.n=2;fireSet(b.off+2.3);}return beams.length===0&&b.ct>.5;},
 barrage(b,d,ph){b.ct+=d;const n=diff()<.8?4:ph?7:5;if(b.ct>b.n*.55&&b.n<n){b.n++;const x=clamp(b.n%2?P.x:rnd(-8,8),-8,8),y=clamp(b.n%2?P.y:rnd(-2,4.5),-2,4.5);arcMissile(b.core.wp,x,y,1.6);
   teleZone(x,y,5,4.4,1.6,t=>{for(let k=0;k<3;k++)explode(t.x+rnd(-2,2),t.y+rnd(-1.8,1.8),rnd(-1,0),1.6,[1,.5,.2],0xff7030);if(P.alive&&Math.abs(P.x-t.x)<2.6&&Math.abs(P.y-t.y)<2.3)hurt(24);});if(b.n===1)toast('함포 일제사격 — 착탄 구역 회피!',true);}return b.n>=n&&b.ct>n*.55+1.8;},
 launch2(b,d,ph){if(b.n)return(b.ct+=d)>1.2;b.n=1;for(const s of[-1,1])for(let k=0;k<(ph?4:3);k++){addEnemy('interceptor',s*13,rnd(-2,4),-60-k*6,{hold:rnd(-50,-38),scale:1.3});}flare(-13,0,-60,12,0xffc090);flare(13,0,-60,12,0xffc090);toast('측면 격납고 함재기 출격!',true);},
 focus(b,d,ph){const ms=b.parts.filter(p=>p.alive&&p.kind==='mirror'),mc=b.g.userData.mc;b.ct+=d;if(mc){mc.material.opacity=Math.min(1,b.ct/1.6);mc.scale.setScalar(2+b.ct*5);}
  if(b.n===0){b.n=1;b.lx=P.x;b.ly=P.y;SFX.charge(2.2,0,.12);toast('집속 태양광 — 조준 고정 후 회피!',true);(ms.length?ms.map(p=>p.wp):[b.core.wp]).forEach(w=>teleLine(w,V3(P.x,P.y,0),2.2,0xffd040,.06,null,t=>{t.b.set(b.lx,b.ly,0);}));
   teleCircle(P.x,P.y,2.3,2.2,t=>{bigBeam(b.core.wp.clone(),t.x,t.y,2.3,.8,0xffc040);if(mc)mc.material.opacity=0;},t=>{if(t.t<1.15){b.lx+=(P.x-b.lx)*.08;b.ly+=(P.y-b.ly)*.08;t.x=b.lx;t.y=b.ly;}else if(!t.locked){t.locked=true;if(t.ring&&t.ring.material&&t.ring.material.color)t.ring.material.color.setHex(0xffffff);}},0xffb020);}
  ms.forEach(p=>{const ch=p.obj.userData.ch;ch.material.opacity=Math.min(1,b.ct/1.5);ch.scale.setScalar(2+b.ct*2);});if(b.ct>3.2){ms.forEach(p=>p.obj.userData.ch.material.opacity=0);return true;}},
 prismLattice(b,d,ph){const D=diff();b.ct+=d;const cols=[0xff4060,0x40ff90,0x4090ff];if(b.n===0){b.n=1;b.ct=0;b.off=rnd(0,4.6);let k=0;for(let x=-13+b.off;x<=13;x+=4.6)beamLine(b.core.wp,x,1,PI/2,{tele:1.7/Math.min(1.2,D),fire:.9,w:.42,color:cols[k++%3]});toast('굴절 레이저 격자!',true);SFX.charge(1.5,0,.07);}
  if(b.n===1&&b.ct>2.9/Math.min(1.2,D)&&ph){b.n=2;const ys=[-2.6,1.6,5.8];ys.forEach((y,k)=>beamLine(b.core.wp,0,y,0,{tele:1.4,fire:.9,w:.42,color:cols[k]}));}return beams.length===0&&b.ct>.5;},
 solarWind(b,d,ph){if(b.n===0){b.n=1;b.ct=0;b.gx=clamp(P.x+rnd(-5,5),-8,8);teleZone(b.gx,1,4.6,11,1.4,null,0x40ffc0);toast('태양풍 탄막 — 틈을 찾아라!',true);}b.ct+=d;
  if(b.ct>=1.4&&b.n===1){b.n=2;const z=b.core.wp.z+4;for(let x=-12;x<=12;x+=1.5){if(Math.abs(x-b.gx)<2.5)continue;for(let y=-4;y<=6.5;y+=2.2)fireEB(x,y,z,0,0,16,'f');}}return b.ct>2.1;},
});
/* ================= 피해 판정 확장 (실드 드론, 무적 테스트) ================= */
const _damageTarget=damageTarget;damageTarget=function(t,dmg,x,y,z,q){if(!t.kind&&t.shielded){if(Math.random()<.3)sparkHit(x,y,z,[.4,.9,1.9]);return;}return _damageTarget(t,dmg,x,y,z,q);};
const _hurt=hurt;hurt=function(dmg){if(run&&run.god&&P.alive&&state==='play'){if(P.inv<=0){P.inv=.3;sparkHit(P.x,P.y,0,[.5,1,1.6]);}return;}return _hurt(dmg);};
const _msProgress=msProgress;msProgress=function(...a){if(run&&run.test)return;return _msProgress(...a);};
/* ================= 최적화: 정적 메시 병합 ================= */
const BAKE_CACHE=new Map();
const matSig=m=>m.type+'_'+(m.color?m.color.getHexString():'')+'_'+(m.emissive?m.emissive.getHexString():'')+'_'+(m.emissiveIntensity||0)+'_'+(m.map?m.map.uuid:'')+'_'+m.opacity+'_'+(m.metalness??'')+'_'+(m.roughness??'');
function refsOf(root,extra){const s=new Set();const add=v=>{if(!v)return;if(v.isObject3D){s.add(v);return;}if(Array.isArray(v)){v.forEach(add);return;}if(typeof v==='object'&&!v.isVector3&&!v.isMaterial&&!v.isTexture)for(const k in v){const x=v[k];if(x&&(x.isObject3D||Array.isArray(x)))add(x);}};root.traverse(o=>add(o.userData));(extra||[]).forEach(add);return s;}
function bake(root,refs,key,path=''){const groups=new Map();const kids=root.children.slice();let idx=0;
 for(const c of kids){idx++;if(c.isMesh&&!refs.has(c)&&!c.children.length&&c.material&&!Array.isArray(c.material)){const mk=c.material.uuid;if(!groups.has(mk))groups.set(mk,{m:c.material,cs:[]});groups.get(mk).cs.push(c);}
  else if(c.children&&c.children.length&&!c.isSprite)bake(c,refs,key,path+'/'+idx);}
 let gi=0;for(const{m,cs}of groups.values()){gi++;if(cs.length<2)continue;const ck=key?key+path+'#'+gi+'_'+matSig(m):null;let geo=ck&&BAKE_CACHE.get(ck);
  if(!geo){const gs=cs.map(c=>{c.updateMatrix();let g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();g.applyMatrix4(c.matrix);for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));return g;});
   geo=THREE.BufferGeometryUtils.mergeBufferGeometries(gs,false);gs.forEach(g=>g.dispose());if(!geo)continue;if(ck){BAKE_CACHE.set(ck,geo);geo.__shared=1;}}
  cs.forEach(c=>root.remove(c));root.add(new THREE.Mesh(geo,m));}}
function bakeTree(root,extra,key){try{bake(root,refsOf(root,extra),key);}catch(e){console.warn('bake fail',e);}return root;}
if(!window.__nobake){for(const k of Object.keys(ENEMY)){if(['rock','rockgun','wreck','mine'].includes(k))continue;const ob=ENEMY[k].build;ENEMY[k].build=function(){return bakeTree(ob(),null,'E_'+k);};}
const wrapBoss=def=>{const ob=def.build;def.build=function(){const r=ob.call(def);bakeTree(r.g,r.parts.map(p=>p.obj),'B_'+(def.key||def.name));return r;};};
BOSSES.forEach(wrapBoss);Object.values(SPECIAL_BOSSES).forEach(wrapBoss);Object.values(MIDS).forEach(wrapBoss);
const _buildShip=buildShip;buildShip=function(f,t,w){return bakeTree(_buildShip(f,t,w),null,'S_'+f+t+(w?'w':''));};
tunRings.forEach(r=>bakeTree(r));fleetShips.forEach(s=>bakeTree(s));wrecks.children.forEach(s=>bakeTree(s));decks.forEach(m=>bakeTree(m));}
R.info.autoReset=false;const _renderFrame=renderFrame;renderFrame=function(){R.info.reset();_renderFrame();};
/* ================= 테스트 룸 ================= */
const ALL_BOSS=()=>[...BOSSES,...Object.values(SPECIAL_BOSSES)];
function fillSel(id,items){$(id).innerHTML=items.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('');}
function initTestRoom(){fillSel('tSector',Object.entries(SECTORS).map(([k,s])=>[k,s.name]));fillSel('tBoss',ALL_BOSS().map(b=>[b.key,b.name]));fillSel('tMid',Object.entries(MIDS).map(([k,m])=>[k,m.name]));
 fillSel('tFrame',Object.entries(FRAMES).map(([k,f])=>[k,f.name+' · '+f.role]));fillSel('tWeapon',Object.entries(WEAPONS).map(([k,w])=>[k,w.name]));fillSel('tEvent',[['swarm','대편대 습격'],['bombers','폭격기 편대'],['ambush','매복'],['elite','정예 함대'],['rush','차단벽 연속(회랑)'],['barrage','함포 일제사격'],['deckguns','갑판 포대 기동'],['flare','대형 플레어'],['prismfield','결정 폭풍']]);}
initTestRoom();
function testCfg(){return{sector:$('tSector').value,boss:$('tBoss').value,mid:$('tMid').value,frame:$('tFrame').value,weapon:$('tWeapon').value,event:$('tEvent').value,tier:+$('tTier').value,wlv:+$('tWlv').value,fleet:+$('tFleet').value,stage:+$('tDiff').value||1,god:$('tGod').checked,subs:$('tSubs').checked,perf:$('tPerf').checked};}
let forcedBoss=null;
function testStart(mode){const c=testCfg();const sf=save.frame,sw=save.weapon;save.frame=c.frame;save.weapon=c.weapon;newRun();save.frame=sf;save.weapon=sw;
 run.test=true;run.god=c.god;window.__perf=c.perf;$('perf').hidden=!c.perf;stage=c.stage;loop=0;P.wlv=c.wlv;setTier(c.tier);P.xp=TIER_XP[c.tier-1];if(c.subs)P.subs={missile:2,orbit:2,nova:2};
 setTimeout(()=>{if(state==='play')setFleet(c.fleet);},1000);startStage(SECTORS[c.sector]);
 if(mode==='boss'){forcedBoss=ALL_BOSS().find(b=>b.key===c.boss);run.st=999;bossDelay=1.2;}else if(mode==='mid'){setTimeout(()=>{if(state==='play')spawnMid(c.mid);},900);}else if(mode==='event'){setTimeout(()=>{if(state==='play')startEvent(c.event);},900);}}
const _spawnBoss=spawnBoss;spawnBoss=function(){const f=forcedBoss||(sector.bossKey?SPECIAL_BOSSES[sector.bossKey]:null);forcedBoss=null;return _spawnBoss(f);};
document.querySelectorAll('[data-test]').forEach(b=>b.addEventListener('click',()=>{SFX.select();testStart(b.dataset.test);}));
$('btnTest').addEventListener('click',()=>{SFX.click();state='testroom';showScreen('testroom');});
$('btnPauseTest').addEventListener('click',()=>{AU.paused=false;clearWorld();run=null;state='testroom';$('hud').hidden=true;showScreen('testroom');});
SCREENS.push('testroom');
const _showScreen=showScreen;showScreen=function(id){_showScreen(id);$('btnPauseTest').hidden=!(run&&run.test);if(id!==null)$('blinkBtn').classList.remove('on');else if(run&&P.frame==='phantom')$('blinkBtn').classList.add('on');};
if(location.hash==='#test'){state='testroom';showScreen('testroom');}
addEventListener('hashchange',()=>{if(location.hash==='#test'&&state!=='play'){state='testroom';showScreen('testroom');}});
window.__armada.testStart=testStart;window.__armada.SPECIAL_BOSSES=SPECIAL_BOSSES;
