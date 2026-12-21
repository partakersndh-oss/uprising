/* 오버드라이브 아마다 — v8 플레이 강화
   · 소행성대: 크고 작은 소행성 지대(회피·파괴·분열), 소행성 뒤 매복 적
   · 오버드라이브 초가속 구간(전 스테이지): 속도 2.8배, 화각·블러·잔상, 가속 링 보너스
   · 선택 게이트: 무기 선택지 확대, 나쁜 선택지 다양화, "?" 미확인 게이트, 실시간으로 바뀌는 게이트(타이밍 선택)
   · 호위기: 체력·무적시간·자동수리, 화력·연사 강화, 호위기 미사일·탄 요격 + 격납고 연구 7종 + 출격 중 강화 카드 */
'use strict';
/* ================= 호위기 시스템 ================= */
UPG.push(
 {k:'wingHp',n:'호위기 장갑',d:l=>`호위기 내구 ${3+l}회 피격`,max:5,c:l=>300+l*220},
 {k:'wingDmg',n:'호위기 화력',d:l=>`호위기 공격력 +${l*25}%`,max:6,c:l=>350+l*260},
 {k:'wingRate',n:'호위기 연사',d:l=>`호위기 연사 +${l*12}%`,max:5,c:l=>300+l*240},
 {k:'wingRegen',n:'자동 수리 드론',d:l=>`호위기 수리 간격 ${Math.max(3,9-l*1.5)}초`,max:4,c:l=>500+l*350},
 {k:'wingMis',n:'호위기 미사일',d:l=>l?`호위기 유도 미사일 Lv${l}`:'호위기 유도 미사일 장착',max:3,c:l=>900+l*700},
 {k:'wingInt',n:'탄 요격 프로토콜',d:l=>l?`호위기가 적 탄 요격 Lv${l}`:'호위기가 주변 적 탄을 요격',max:3,c:l=>1000+l*800},
 {k:'wingCap',n:'편대 지휘 체계',d:l=>`최대 호위기 ${20+l*2}기`,max:5,c:l=>600+l*400});
UPG.forEach(u=>save.up[u.k]=save.up[u.k]||0);
const WST={hp:3,dmg:1.8,rate:1.25,regen:9,mis:0,int:0};
function calcWST(){const u=save.up;WST.hp=3+u.wingHp;WST.dmg=1.8*(1+u.wingDmg*.25);WST.rate=1.25*(1+u.wingRate*.12);WST.regen=Math.max(3,9-u.wingRegen*1.5);WST.mis=u.wingMis;WST.int=u.wingInt;MAXW=20+u.wingCap*2;}
const _newRunV8=newRun;newRun=function(){calcWST();_newRunV8();};calcWST();
const _addWingV8=addWing;addWing=function(n){const k=wing.length;_addWingV8(n);for(let i=k;i<wing.length;i++){const w=wing[i];w.hp=WST.hp;w.inv=.8;w.reg=0;w.misT=rnd(1,3);w.intT=rnd(0,1);}};
let wingForce=0;const _removeWingV8=removeWing;
removeWing=function(i,dmg=1){const w=wing[i];if(!w)return;if(wingForce||w.hp===undefined)return _removeWingV8(i);if(w.inv>0)return;w.hp-=dmg;w.inv=.7;w.reg=0;const p=w.m.position;
 if(w.hp<=0)return _removeWingV8(i);for(let k=0;k<10;k++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*8,_v.y*8,_v.z*8,1.6,.6,.3,.4,.4,2);}flare(p.x,p.y,p.z,2.5,0xff6040,.5);SFX.clank&&SFX.clank(p.x);};
for(const fn of['setFleet','playerDie','clearWorld']){const o=window[fn];window[fn]=function(...a){wingForce++;try{return o.apply(this,a);}finally{wingForce--;}};}
setFleet=window.setFleet;playerDie=window.playerDie;clearWorld=window.clearWorld;
const _firePBV8=firePB;firePB=function(type,x,y,z,vx,vy,dmg,pierce,vz){return _firePBV8(type,x,y,z,vx,vy,type==='wg'?dmg*WST.dmg:dmg,pierce,vz);};
const zapPool=[];for(let i=0;i<14;i++){const m=mesh(GEO.box,basicAdd(0x9af0ff,.9));m.visible=false;scene.add(m);zapPool.push({m,t:0});}
function zap(a,b,c=0x9af0ff){const o=zapPool.find(x=>x.t<=0);if(!o)return;o.m.material.color.setHex(c);const L=a.distanceTo(b);o.m.position.copy(a).lerp(b,.5);o.m.lookAt(b);o.m.scale.set(.07,.07,L);o.m.visible=true;o.t=.12;}
function updWings(d){for(const o of zapPool){if(o.t<=0)continue;o.t-=d;o.m.material.opacity=Math.max(0,o.t/.12);if(o.t<=0)o.m.visible=false;}
 if(!run||state!=='play')return;
 for(const w of wing){if(w.hp===undefined)continue;w.inv-=d;
  if(w._lft!==undefined&&w.ft>w._lft+.05)w.ft/=WST.rate;w._lft=w.ft;
  if(w.hp<WST.hp){w.reg+=d;if(w.reg>=WST.regen){w.reg=0;w.hp++;const p=w.m.position;for(let k=0;k<8;k++)sparks.spawn(p.x+rnd(-.4,.4),p.y+rnd(-.4,.4),p.z,0,rnd(1,3),0,.4,1.6,.6,.35,.5,0);}}
  if(w.hp<=1&&Math.random()<d*14){const p=w.m.position;smoke.spawn(p.x,p.y,p.z+.3,0,.5,3,.35,.35,.35,.5,.8,0);}
  if(WST.mis>0){w.misT-=d;if(w.misT<=0){w.misT=Math.max(1.4,4.2-WST.mis*.9)+rnd(0,.6);const p=w.m.position;fireMissile(p.x,p.y,p.z-.6,p.x<P.x?-1:1);}}
  if(WST.int>0){w.intT-=d;if(w.intT<=0){w.intT=Math.max(.35,1.1-WST.int*.25);const p=w.m.position,R2=(3+WST.int)**2;let best=null,bd=R2;for(const b of ebs){if(!b.on)continue;const q=b.s.position;const dd=(q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2;if(dd<bd){bd=dd;best=b;}}
   if(best){zap(p,best.s.position);const q=best.s.position;for(let k=0;k<5;k++)sparks.spawn(q.x,q.y,q.z,rnd(-3,3),rnd(-3,3),rnd(-3,3),.6,1.4,1.6,.3,.3,1);best.on=false;best.s.visible=false;}}}}}
/* 출격 중 호위기 강화 카드 */
const _cardPoolV8=cardPool;cardPool=function(){const c=_cardPoolV8();c.push(
 {n:'호위기 장갑판',d:'호위기 내구 +1 · 전 호위기 즉시 수리',r:1,ok:true,f:()=>{WST.hp++;wing.forEach(w=>w.hp=WST.hp);}},
 {n:'편대 화력 증폭',d:'호위기 공격력 +35%',r:1,ok:true,f:()=>{WST.dmg*=1.35;}},
 {n:'호위기 유도 미사일',d:WST.mis?`호위기 미사일 Lv${WST.mis+1}`:'호위기가 유도 미사일 발사',r:2,ok:WST.mis<4,f:()=>{WST.mis++;}},
 {n:'탄 요격 프로토콜',d:WST.int?`요격 Lv${WST.int+1}`:'호위기가 주변 적 탄을 격추',r:2,ok:WST.int<4,f:()=>{WST.int++;}},
 {n:'긴급 편대 재건',d:'호위기 +5기 · 수리 간격 −1.5초',r:1,ok:wing.length<MAXW,f:()=>{setFleet(wing.length+5);WST.regen=Math.max(2.5,WST.regen-1.5);}});return c;};

/* ================= 선택 게이트 강화 ================= */
const _gateSpecV8=gateSpec;
function anyWeapon(){const ws=Object.keys(WEAPONS).filter(w=>w!==P.weapon);return pick(ws);}
gateSpec=function(good){if(good){const r=Math.random();if(r<.22)return{t:'swap',w:anyWeapon(),v:1};return _gateSpecV8(true);}
 return pick([{t:'add',v:-(1+rint(3))},{t:'add',v:-(2+rint(4))},{t:'pow',v:-1},{t:'pow',v:-2},{t:'half',v:-1},{t:'shd',v:-30},{t:'xp',v:-60}]);};
const _gateLabelV8=gateLabel;gateLabel=function(s){if(s.t==='half')return['×½','편대 절반'];if(s.t==='mystery')return['?','미확인 신호'];if(s.t==='shd'&&s.v<0)return[String(s.v),'실드 손상'];if(s.t==='xp'&&s.v<0)return[String(s.v),'경험치 손실'];return _gateLabelV8(s);};
const _gateGoodV8=gateGood;gateGood=function(s){if(s.t==='half')return false;if(s.t==='mystery')return true;return _gateGoodV8(s);};
const _drawGateV8=drawGate;drawGate=function(s){if(s.t!=='mystery')return _drawGateV8(s);const g=s.ctx,W=256,H=212;g.clearRect(0,0,W,H);const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'rgba(170,80,255,.55)');gr.addColorStop(1,'rgba(255,60,200,.12)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);g.textAlign='center';g.fillStyle='#fff';g.shadowColor='#c060ff';g.shadowBlur=26;g.font='900 128px "Chakra Petch",sans-serif';g.fillText('?',W/2,132);g.shadowBlur=8;g.font='700 26px "Noto Sans KR",sans-serif';g.fillText('미확인 신호',W/2,184);s.tex.needsUpdate=true;s.frame.forEach(f=>f.material=frameMat.good);};
const _applyGateV8=applyGate;applyGate=function(s){
 if(s.t==='mystery'){const good=Math.random()<.62;const r=good?(Math.random()<.35?pick([{t:'mul',v:2},{t:'add',v:6+stage},{t:'pow',v:3},{t:'swap',w:anyWeapon(),v:1}]):gateSpec(true)):gateSpec(false);toast('? → '+gateLabel(r).join(' '),!good);return applyGate(Object.assign({},r));}
 if(s.t==='half'){const n=Math.max(0,Math.floor(wing.length/2));_applyGateV8({t:'add',v:n-wing.length});return;}
 if(s.t==='shd'&&s.v<0){P.shield=Math.max(1,P.shield+s.v);P.inv=Math.max(P.inv,.5);}
 if(s.t==='xp'&&s.v<0){P.xp=Math.max(0,P.xp+s.v);}
 return _applyGateV8(s);};
/* 게이트 생성: 미확인·순환 게이트 */
const _spawnGateV8=spawnGate;spawnGate=function(){_spawnGateV8();const g=gates[gates.length-1];if(!g)return;const r=Math.random();
 if(r<.22){const s=pick(g.sides);Object.assign(s,{t:'mystery',v:1});delete s.w;drawGate(s);}
 if(Math.random()<.45){g.cycle=true;g.ct=0;g.civ=rnd(.65,.95);for(const s of g.sides){if(s.t==='mystery')continue;s.cyc=[{t:s.t,v:s.v,w:s.w},gateSpec(true),gateSpec(false),gateSpec(Math.random()<.5)];s.ci=0;}
  for(const s of g.sides){if(!s.cyc)continue;s.ind=new THREE.Group();for(let k=0;k<4;k++){const d=mesh(GEO.sph,basicAdd(0xffffff,.35),-1.2+k*.8,-4.6,0,0,0,0,.16);s.ind.add(d);}s.grp.add(s.ind);}}};
const _updateGatesV8=updateGates;updateGates=function(d,spd){for(const g of gates){if(!g.cycle||g.used||g.g.position.z>-7)continue;g.ct+=d;if(g.ct>=g.civ){g.ct=0;for(const s of g.sides){if(!s.cyc)continue;s.ci=(s.ci+1)%s.cyc.length;const c=s.cyc[s.ci];s.t=c.t;s.v=c.v;s.w=c.w;if(c.t==='swap'&&!c.w)s.w=anyWeapon();drawGate(s);s.grp.scale.setScalar(1.08);s.ind&&s.ind.children.forEach((m,k)=>m.material.opacity=k===s.ci?1:.25);}if(g.g.position.z>-90)SFX.click&&SFX.click();}
  for(const s of g.sides)s.grp.scale.setScalar(1+(s.grp.scale.x-1)*.85);}_updateGatesV8(d,spd);};

/* ================= 소행성 지대 + 매복 적 ================= */
const ROCK_M=[M.rock,new THREE.MeshStandardMaterial({color:0x5a4a40,roughness:.95,metalness:.15,flatShading:true}),new THREE.MeshStandardMaterial({color:0x6a7a8a,roughness:.6,metalness:.3,flatShading:true,emissive:0x0a2030,emissiveIntensity:.4}),new THREE.MeshStandardMaterial({color:0x3a3036,roughness:.8,metalness:.4,flatShading:true,emissive:0xff5a20,emissiveIntensity:.25})];
const VEIN_M=glowM(0xff7a30,2.4),CRY_M=glowM(0x60e0ff,2.6);
function spawnRock(x,y,z,sc,amp=0,o={}){const e=addEnemy('rock',x,y,z,{scale:sc,amp,nopop:true});const m=e.m.children[0];const mt=pick(ROCK_M);if(m){m.material=mt;if(mt===ROCK_M[3]&&sc>1.5)for(let k=0;k<3;k++){const v=mesh(GEO.box,VEIN_M,rnd(-1,1),rnd(-1,1),rnd(-1,1),rnd(0,3),rnd(0,3),0,[.08,.08,rnd(1,2.2)]);m.add(v);}
 if(mt===ROCK_M[2]&&sc>1.2)for(let k=0;k<4;k++){const c=mesh(GEO.oct,CRY_M,rnd(-.9,.9),rnd(-.9,.9),rnd(-.9,.9),rnd(0,3),rnd(0,3),0,[.18,rnd(.4,.8),.18]);m.add(c);}}
 e.hp=e.max=Math.max(4,16*sc*sc*.55)*hpMul();e.rsc=sc;e.spinV=V3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(1.4/sc);e.score=Math.round(60*sc);return e;}
ENEMY.rock.onKill=e=>{if(!e.rsc||e.rsc<2.2)return;const p=e.pos,n=e.rsc>3.5?3:2;for(let k=0;k<n;k++)spawnRock(p.x+rnd(-1.5,1.5),p.y+rnd(-1.2,1.2),p.z-rnd(0,2),e.rsc*rnd(.35,.5),rnd(-5,5));spawnDebris(p.x,p.y,p.z,10,e.rsc);shake(.25);};
const lurkers=[];
function spawnField(dens=1){const r=Math.random(),sc=r<.56?rnd(.45,1.1):r<.86?rnd(1.3,2.3):rnd(3,5.2);const x=rnd(-15,15),y=rnd(-4,7.5);if(sc>3&&lurkers.length>3)return;const e=spawnRock(x,y,rnd(-250,-220),sc,rnd(-1.4,1.4));
 if(sc>=3&&stage+loop>=1&&Math.random()<.55){const n=Math.random()<.4?2:1;for(let k=0;k<n;k++){const type=pick(stage>=2?['fighter','dart','rockgun','ram']:['fighter','dart']);const l=addEnemy(type,x,y,e.pos.z-e.r-1.5,{hold:-50});l.lurk={rock:e,side:k?-Math.sign(x||1):(Math.sign(-x)||1),dy:rnd(-1,1)};lurkers.push(l);}}}
function updLurk(){for(let i=lurkers.length-1;i>=0;i--){const l=lurkers[i];if(!l.alive){lurkers.splice(i,1);continue;}const L=l.lurk;if(!L){lurkers.splice(i,1);continue;}const rk=L.rock;
  if(rk.alive&&rk.pos.z<-38-rnd(0,8)){l.pos.set(rk.pos.x,rk.pos.y+L.dy*.3,rk.pos.z-rk.r*.6-1);l.st=0;l.t=0;continue;}
  const from=l.pos.clone(),to=V3(clamp(from.x+L.side*(rk.r+3.5),-12,12),clamp(from.y+L.dy*2,-3,6),clamp(from.z+6,-46,-28));l.fm={a:from,c:V3((from.x+to.x)/2+L.side*2,from.y+2,(from.z+to.z)/2),b:to,t:0,dur:.55};l.hold=to.z;l.lurk=null;
  flare(to.x,to.y,to.z,6,0xff4060,.6);ring(from.x,from.y,from.z,2,0xff4060,.6);SFX.whoosh(to.x);pop(to.x,to.y+1.2,to.z,'매복!','#ff6a8a');}}
const _updateEnemiesV8=updateEnemies;updateEnemies=function(d){_updateEnemiesV8(d);for(const e of enemies){if(e.spinV&&e.m.children[0]){const m=e.m.children[0];m.rotation.x+=e.spinV.x*d;m.rotation.y+=e.spinV.y*d;}}updLurk();};
const FIELD={asteroid:1,wreck:.35,orbit:.25,canyon:0,nebula:.12,storm:.15};
const _extDirectorV8=extDirector;extDirector=function(d){_extDirectorV8(d);const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);const f=(FIELD[k]||0)*(boss?.25:1)*(BOOST.on?2.2:1);
 if(f>0){run.fieldT=(run.fieldT??1)-d*f;if(run.fieldT<=0){run.fieldT=rnd(.24,.42);spawnField(f);}}};

/* ================= 오버드라이브 초가속 구간 ================= */
var boostMul=1;const BOOST={on:false,t:0,ph:0};
{const st=document.createElement('style');st.textContent=`#odHud{position:fixed;left:50%;top:24%;transform:translateX(-50%);z-index:6;pointer-events:none;text-align:center;opacity:0;transition:opacity .3s}#odHud.on{opacity:1}
#odHud b{display:block;font:900 46px/1 "Chakra Petch",system-ui,sans-serif;letter-spacing:10px;color:#fff;text-shadow:0 0 16px #ff9a2a,0 0 40px #ff5a10;font-style:italic}
#odHud small{display:block;margin-top:8px;font:700 13px/1 system-ui,sans-serif;letter-spacing:6px;color:#ffd0a0}
#odBar{position:fixed;left:50%;bottom:92px;width:240px;height:5px;transform:translateX(-50%);background:rgba(255,255,255,.12);border-radius:3px;z-index:6;opacity:0;transition:opacity .3s;pointer-events:none}#odBar.on{opacity:1}#odBar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ffb040,#ff3a20);border-radius:3px;box-shadow:0 0 10px #ff7a20}`;document.head.appendChild(st);
 const h=document.createElement('div');h.id='odHud';h.innerHTML='<b>OVERDRIVE</b><small>초가속 구간 진입</small>';document.body.appendChild(h);const b=document.createElement('div');b.id='odBar';b.innerHTML='<i></i>';document.body.appendChild(b);}
const boostRings=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.add(mesh(GEO.tor,basicAdd(0xffb040,.9),0,0,0,0,0,0,[3.2,3.2,3.2]));g.add(mesh(GEO.tor,basicAdd(0xffffff,.6),0,0,0,0,0,0,[2.6,2.6,2.6]));g.visible=false;scene.add(g);boostRings.push({g,on:false});}
function startBoost(){if(BOOST.on||boss||mid)return;BOOST.on=true;BOOST.t=0;BOOST.ph=0;BOOST.dur=7.5;BOOST.ringT=1;$('odHud').classList.add('on');SFX.alarm();SFX.charge(1.6,0,.08);}
function updBoost(d,rd){if(!BOOST.on){boostMul+=(1-boostMul)*Math.min(1,d*2);return;}BOOST.t+=rd;const t=BOOST.t;
 if(t<1.6){boostMul+=(1-boostMul)*Math.min(1,d*2);if(Math.random()<.4)fovKick=Math.max(fovKick,2);return;}
 if(BOOST.ph===0){BOOST.ph=1;$('odHud').classList.remove('on');$('odBar').classList.add('on');SFX.warp&&SFX.warp();SFX.turn&&SFX.turn();flash(.25);shake(.6);ring(P.x,P.y,-2,4,0xffb040,1);}
 const k=(t-1.6)/BOOST.dur;$('odBar').firstChild.style.width=Math.max(0,(1-k)*100)+'%';
 if(k<1){boostMul+=(2.8-boostMul)*Math.min(1,d*1.6);fovKick=Math.max(fovKick,16);FX.uBlur.value=Math.max(FX.uBlur.value,.55);if(Math.random()<rd*8)shake(.12);run.waveT=Math.max(run.waveT||0,.8);
  BOOST.ringT-=d;if(BOOST.ringT<=0){BOOST.ringT=rnd(.9,1.4);const r=boostRings.find(x=>!x.on);if(r){r.on=true;r.g.visible=true;r.g.position.set(rnd(-8,8),rnd(-2,5),-230);}}}
 else{BOOST.on=false;$('odBar').classList.remove('on');ring(P.x,P.y,-4,6,0xffffff,1.2);ring(P.x,P.y,-8,9,0xffb040,1);SFX.boom(3,0);shake(.8);toast('오버드라이브 종료',false);}}
function updBoostRings(d,spd){for(const r of boostRings){if(!r.on)continue;r.g.position.z+=spd*d;r.g.rotation.z+=d*2;const p=r.g.position;if(!r.hit&&p.z>-1&&p.z<1.5){if(Math.hypot(P.x-p.x,P.y-p.y)<3){r.hit=true;addScore&&addScore(500);pop(p.x,p.y+1,0,'가속 링 +500','#ffc847',true);SFX.pick&&SFX.pick('P');ring(p.x,p.y,0,4,0xffd060,.8);P.shield=Math.min(P.maxShield,P.shield+5);}}
  if(p.z>20){r.on=false;r.hit=false;r.g.visible=false;}}}
const _makePlanV8=makePlan;makePlan=function(sc){const p=_makePlanV8(sc);p.push({t:sc===SECTORS.hyper?38:33,ev:'boost'});if(sc===SECTORS.asteroid||sc===SECTORS.nebula)p.push({t:56,ev:'boost'});p.sort((a,b)=>a.t-b.t);return p;};
const _startEventV8=startEvent;startEvent=function(kind){if(kind==='boost'){startBoost();return;}return _startEventV8(kind);};
const _extUpdateV8=extUpdate;extUpdate=function(d,spd,play){_extUpdateV8(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));if(play){updBoost(d,rd);updBoostRings(d,spd);}updWings(d);};
const _clearWorldV8=clearWorld;clearWorld=function(){_clearWorldV8();BOOST.on=false;boostMul=1;$('odHud').classList.remove('on');$('odBar').classList.remove('on');boostRings.forEach(r=>{r.on=false;r.g.visible=false;});lurkers.length=0;};
window.__armada.v8={startBoost,spawnField,WST,get BOOST(){return BOOST;}};
/* 테스트 룸 이벤트 */
$('tEvent').insertAdjacentHTML('beforeend','<option value="boost">오버드라이브 초가속</option>');
/* ================= 대규모 편대 돌입: 편대 규모 2~3배 ================= */
for(const k of['vSide','pincer','encircle','behind','top','bottom']){const o=F[k];F[k]=function(...a){o.apply(F,a);const n=1+(stage>=2||loop?2:1);for(let i=1;i<n;i++)sched(i*.55,()=>{o.apply(F,a);});};}
{const oh=F.helix;F.helix=function(){oh();sched(.8,oh);};}
