/* 오버드라이브 아마다 — v16.2
   ① 경로 선택 전략화: 섹터 + 항로 유형(안전 / 표준 / 위험 / 특수: 보급 기지 · 함대 지원 · 수리 도크) — 위험과 보상을 카드에 명시
   ② 빌드 시너지 카드 12종 (레이저 관통 · 미사일 · 방어 · 편대 · 폭격 · 연쇄) — 같은 계열을 가질수록 그 계열 카드가 더 자주 등장
   ③ 스테이지 임무 4종 (정예 사냥 · 보급 회수 · 수송선 호위 · 위성 복구) — 일부 스테이지에 선택 목표로 등장, HUD 표시, 성공 보상
   ④ 보스 고유 부위 효과: 헤르메스 엔진 파괴 → 회피 기동 상실, 발키리 호위기 전멸 → 회피 둔화 */
'use strict';
/* ================= 공통 ================= */
function v162reset(){P.build={pierce:0,partDmg:0,weakBonus:0,misSwarm:0,misRate:0,armor:0,lastStand:0,lsUsed:false,link:0,shieldWing:0,bombChg:0,bombT:0,bombDoc:0,chain:0,comboOD:0,tags:{}};}
v162reset();
{const _nr=newRun;newRun=function(){v162reset();const r=_nr.apply(this,arguments);if(run){run.route='std';run.bonusCred=0;run.msn=null;run.msnDone=0;}return r;};}
{const st=document.createElement('style');st.textContent=`
#route .panel{background:#070b13;border:1px solid #1d2a3d;border-radius:4px}
#route .route.v162{border-radius:0;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);background:#0c1320;border:1px solid #1f2c40;border-left:3px solid var(--tc);min-height:0;gap:5px;padding:14px 16px}
#route .route.v162:hover,#route .route.v162:focus-visible{background:#111b2c;transform:translateY(-2px)}
#route .route.v162 .tp{display:flex;justify-content:space-between;align-items:center;font:700 11px "Noto Sans KR",sans-serif;letter-spacing:.08em}
#route .route.v162 .tp em{font-style:normal;padding:2px 8px;border:1px solid var(--tc);color:var(--tc)}#route .route.v162 .tp i{font-style:normal;color:#ff9ab8;letter-spacing:0}
#route .route.v162 b{font:800 20px "Noto Sans KR",sans-serif;color:#eef3f9}
#route .route.v162 .ds{font:500 12px "Noto Sans KR",sans-serif;color:#7f93ab}
#route .route.v162 .ef{font:600 12.5px "Noto Sans KR",sans-serif;line-height:1.45}#route .route.v162 .ef.r{color:#ff8aa0}#route .route.v162 .ef.g{color:#ffd27a}#route .route.v162 .ef.s{color:#7ff6ff}
#msnBox{position:fixed;left:max(16px,env(safe-area-inset-left));top:118px;z-index:6;pointer-events:none;min-width:150px;max-width:56vw;padding:7px 11px;background:rgba(4,10,24,.62);border:1px solid rgba(110,150,190,.3);border-left:3px solid #ffd040;opacity:0;transition:opacity .3s}
#msnBox.on{opacity:1}#msnBox .k{font:700 10px "Chakra Petch",monospace;letter-spacing:.2em;color:#ffd040}#msnBox .t{font:700 13px "Noto Sans KR",sans-serif;color:#eaf3ff;margin-top:2px}#msnBox .p{font:600 12px "Noto Sans KR",sans-serif;color:#9fb2c8;margin-top:1px}
#msnBox.ok{border-left-color:#5aff8a}#msnBox.ok .k{color:#5aff8a}#msnBox.ng{border-left-color:#ff4a6a}#msnBox.ng .k{color:#ff4a6a}
#rtTag{text-align:right;margin-top:3px}#rtTag .rt{font:700 11px "Noto Sans KR",sans-serif;padding:1px 6px;border:1px solid currentColor}
@media(max-width:640px){#msnBox{top:96px}}`;document.head.appendChild(st);
 const m=document.createElement('div');m.id='msnBox';m.innerHTML='<div class="k"></div><div class="t"></div><div class="p"></div>';document.body.appendChild(m);}

/* ================= ① 경로 선택 ================= */
const RT={
 safe:{n:'안전 항로',c:'#5aff8a',risk:'적 체력 −15% · 적 수 감소',rew:'진입 시 실드 완전 회복 · 보상 ×0.85'},
 std:{n:'표준 항로',c:'#7fb8ff',risk:'표준 전투',rew:'진입 시 실드 35% 회복 · 표준 보상'},
 risk:{n:'위험 항로',c:'#ff4a6a',risk:'정예기 출현 ↑ · 적 체력 +20%',rew:'점수 ×1.25 · 크레딧 보너스 · 코어 +1 · 희귀 이상 보상 카드'},
 depot:{n:'특수 · 보급 기지',c:'#ffd040',sp:1,risk:'표준 전투',rew:'호위기 +3 · 폭탄 +1 · 강화 모듈 1개 즉시 지급'},
 fleet:{n:'특수 · 함대 지원',c:'#ffd040',sp:1,risk:'표준 전투',rew:'아군 주력함이 주기적으로 적을 포격 지원'},
 dock:{n:'특수 · 수리 도크',c:'#ffd040',sp:1,risk:'표준 전투',rew:'최대 실드 +20 · 실드 완전 회복'},
};
let routeTypes=[];
{const _or=openRoute;openRoute=function(){_or.apply(this,arguments);const t=['safe','std','risk'].sort(()=>Math.random()-.5);if(Math.random()<.45)t[t.indexOf('std')]=pick(['depot','fleet','dock']);routeTypes=t;
  $('routeCards').innerHTML=routeOpts.map((k,i)=>{const s=SECTORS[k],r=RT[t[i]];return`<button class="route v162" data-i="${i}" type="button" style="--tc:${r.c}"><div class="tp"><em>${r.n}</em><i>섹터 위험 ${'●'.repeat(s.risk)}${'○'.repeat(Math.max(0,3-s.risk))}</i></div><b>${esc(s.name)}</b><span class="ds">${esc(s.desc)}</span><span class="ef r">▲ ${r.risk}</span><span class="ef g">◆ ${r.rew}</span><span class="ef s">섹터 보상 · ${esc(s.reward)}</span></button>`;}).join('');};}
$('routeCards').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b||!run)return;run.route=routeTypes[+b.dataset.i]||'std';},true);
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);if(!run)return r;const rt=run.route||'std';run.fleetT=6;
  if(rt==='safe')P.shield=P.maxShield;
  if(rt==='dock'){P.maxShield+=20;P.shield=P.maxShield;}
  if(rt==='depot'){setTimeout(()=>{if(state!=='play'||!run)return;setFleet(Math.min(MAXW,wing.length+3));P.bombs=Math.min(9,P.bombs+1);const pool=cardPool().filter(c=>c.r<=1);const c=pick(pool);if(c){c.f();feed(`보급 기지 · ${c.n}`,'#ffd040');}},2600);}
  {let tg=$('rtTag');if(!tg){tg=document.createElement('div');tg.id='rtTag';$('sname').insertAdjacentElement('afterend',tg);}tg.innerHTML=rt==='std'?'':`<span class="rt" style="color:${RT[rt].c}">${RT[rt].n.replace('특수 · ','')}</span>`;}
  v162msnPlan();return r;};}
{const _ae=addEnemy;addEnemy=function(type,x,y,z,o={}){const rt=run&&run.route;if(rt==='risk'&&!o.elite&&!o.nopop&&type!=='rock'&&type!=='wreck'&&Math.random()<.14)o=Object.assign({},o,{elite:true});
  const e=_ae(type,x,y,z,o);if(e&&rt&&type!=='rock'&&type!=='wreck'){const f=rt==='safe'?.85:rt==='risk'?1.2:1;if(f!==1){e.hp*=f;e.max=e.hp;}}return e;};}
/* 안전 항로: 일반 편대 일부 생략 */
function routeWaves(){if(!run)return;const w=run.waveT;if(run._pw!==undefined&&w>run._pw+.2){if(run.route==='safe')run.waveT*=1.22;else if(run.route==='risk')run.waveT*=.92;}run._pw=run.waveT;}
{const _as=addScore;addScore=function(n){const rt=run&&run.route;return _as.call(this,n*(rt==='risk'?1.25:rt==='safe'?.85:1));};}
{const _sc=stageCleared;stageCleared=function(){if(run){const rt=run.route;if(rt==='risk'){run.cores+=1;run.bonusCred+=80*stage;run.riskCard=true;feed(`위험 항로 돌파 · 코어 +1 · 크레딧 +${80*stage}`,'#ff8aa0');}}return _sc.apply(this,arguments);};}
{const _cp=cardPool;cardPool=function(){let c=_cp.apply(this,arguments);if(run&&run.riskCard){const hi=c.filter(x=>x.r>=1);if(hi.length>=3)c=hi;}return c;};}
{const _oc=openCards;openCards=function(t,cb){const r=_oc.apply(this,arguments);if(run)run.riskCard=false;return r;};}
{const _er=endRun;endRun=function(){const bc=run?run.bonusCred||0:0;const r=_er.apply(this,arguments);if(bc>0&&run&&!run.test){save.credits+=bc;persist();run.credits=(run.credits||0)+bc;const el=$('oCred');if(el)el.textContent='+'+run.credits.toLocaleString();}return r;};}
function fleetSupport(d){if(!run||run.route!=='fleet'||state!=='play')return;run.fleetT-=d;if(run.fleetT>0)return;run.fleetT=rnd(5,7.5);
 const tg=enemies.filter(e=>e.alive&&e.pos.z>-150&&e.pos.z<-20);const from=V3(rnd(-60,60),rnd(25,45),-260);
 if(boss&&boss.st==='fight'){const p=pick(boss.parts.filter(x=>x.alive&&x.kind!=='core'))||boss.core;fleetBeam(from,p.wp.clone(),0x60c0ff);damageTarget(p,(p.max||100)*.06,p.wp.x,p.wp.y,p.wp.z);feed('아군 함대 포격 지원','#7fb8ff');return;}
 for(const e of tg.sort(()=>Math.random()-.5).slice(0,3)){fleetBeam(from,e.pos.clone(),0x60c0ff);killEnemy(e,true);}if(tg.length)feed('아군 함대 포격 지원','#7fb8ff');SFX.zap&&SFX.zap(0);}

/* ================= ② 빌드 시너지 카드 ================= */
const TAGN={LASER:['fire','관통 빌드'],MIS:['sub','미사일 빌드'],GUARD:['def','방어 빌드'],FLEET:['fleet','편대 빌드'],BOMB:['sub','폭격 빌드'],CHAIN:['fire','연쇄 빌드']};
function bcard(tag,n,d,r,ok,f){return{n,d,r,ok,tag,f:()=>{P.build.tags[tag]=(P.build.tags[tag]||0)+1;f();}};}
{const _cp2=cardPool;cardPool=function(){const c=_cp2.apply(this,arguments);const B=P.build;const add=[
  bcard('LASER','집속 관통탄','주무기 탄 관통 +1 · 보스 부위 피해 +25%',1,!B.pierce,()=>{B.pierce=1;B.partDmg+=.25;}),
  bcard('LASER','부위 정밀 조준','보스 부위 피해 +40% · 약점 노출 +1.5초',2,B.pierce&&B.partDmg<.6,()=>{B.partDmg+=.4;B.weakBonus=1.5;}),
  bcard('MIS','미사일 군집','유도 미사일 발사 수 +2',1,P.subs.missile>0&&!B.misSwarm,()=>{B.misSwarm=1;}),
  bcard('MIS','고속 장전기','유도 미사일 발사 간격 −30%',2,P.subs.missile>0&&!B.misRate,()=>{B.misRate=1;}),
  bcard('GUARD','반응 장갑','받는 피해 −15%',1,!B.armor,()=>{B.armor=1;}),
  bcard('GUARD','최후의 방벽','실드가 0이 되는 피격을 출격당 1회 버팀 · 2초 무적',2,!B.lastStand,()=>{B.lastStand=1;B.lsUsed=false;}),
  bcard('FLEET','전술 데이터 링크','호위기 1기당 주무기 피해 +2% (최대 +30%)',1,!B.link,()=>{B.link=1;}),
  bcard('FLEET','방패 편대','적 탄이 닿을 때 25% 확률로 호위기가 대신 막음',2,B.link&&!B.shieldWing,()=>{B.shieldWing=1;}),
  bcard('BOMB','폭탄 재충전기','20초마다 폭탄 +1 (최대 9)',1,!B.bombChg,()=>{B.bombChg=1;B.bombT=20;}),
  bcard('BOMB','폭격 교리','폭탄이 보스 부위에 큰 피해 · 약점 3초 노출',2,!B.bombDoc,()=>{B.bombDoc=1;}),
  bcard('CHAIN','연쇄 반응','격추한 적이 25% 확률로 폭발해 주변 적에게 피해',1,!B.chain,()=>{B.chain=1;}),
  bcard('CHAIN','콤보 과부하','콤보 20 이상일 때 주무기 피해 +20%',1,!B.comboOD,()=>{B.comboOD=1;}),
 ].filter(x=>x.ok);
 const out=c.concat(add);for(const x of add)if(B.tags[x.tag])out.push(x);   /* 보유 계열 카드는 등장 확률 2배 */
 return out;};}
{const _cc=cardCat;cardCat=function(c){if(c&&c.tag&&TAGN[c.tag])return TAGN[c.tag];return _cc(c);};}
/* 카드 중복 제거 (가중치 복제분이 한 화면에 두 번 뜨지 않게) */
{const _oc2=openCards;openCards=function(title,cb){const _p=cardPool;cardPool=function(){const a=_p();const seen=new Set();return a.sort(()=>Math.random()-.5).filter(x=>{if(seen.has(x.n))return false;seen.add(x.n);return true;});};try{return _oc2.call(this,title,cb);}finally{cardPool=_p;}};}
/* 효과 */
{const _fp=firePB;firePB=function(type,x,y,z,vx,vy,dmg,pierce,vz){const B=P.build;if(type!=='wg'&&B){let k=1;if(B.link)k+=Math.min(.3,wing.length*.02);if(B.comboOD&&run&&run.combo>=20)k+=.2;dmg*=k;if(B.pierce)pierce=(pierce||0)+1;}return _fp(type,x,y,z,vx,vy,dmg,pierce,vz);};}
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){const B=P.build;if(B&&B.partDmg&&t&&t.kind&&t.kind!=='core'&&boss&&t.owner===boss)dmg*=1+B.partDmg;return _dt.call(this,t,dmg,x,y,z,q);};}
{const _pd=partDown;partDown=function(t){const r=_pd.apply(this,arguments);const B=P.build;if(B&&B.weakBonus&&boss&&t.owner===boss)boss.weakT+=B.weakBonus;return r;};}
{const _fm=fireMissile;fireMissile=function(x,y,z,side){const r=_fm.apply(this,arguments);if(P.build&&P.build.misSwarm&&Math.abs(x-P.x)<4&&Math.abs(y-P.y)<4)_fm(x+side*.4,y+.3,z,side);return r;};}
{const _h=hurt;hurt=function(dmg){const B=P.build;if(B&&state==='play'&&P.alive&&P.inv<=0){
  if(B.shieldWing&&dmg<=14&&wing.length&&Math.random()<.25){const w=wing.length-1;const p=wing[w].m.position;explode(p.x,p.y,p.z,.8,[1,.6,.3],0xffc040);removeWing(w);feed('방패 편대 · 호위기가 대신 막음','#ffd27a');P.inv=Math.max(P.inv,.3);return;}
  if(B.armor)dmg*=.85;
  if(B.lastStand&&!B.lsUsed&&P.shield-dmg<=0){B.lsUsed=true;P.shield=1;P.inv=2;flash(.5);ring(P.x,P.y,0,3,0xffd040,.6);bwarn('✔ 최후의 방벽','#ffd040');SFX.shield&&SFX.shield();return;}}
 return _h.call(this,dmg);};}
{const _ke=killEnemy;killEnemy=function(e,reward){const was=e&&e.alive;const r=_ke.apply(this,arguments);if(was&&reward&&P.build&&P.build.chain&&Math.random()<.25&&state==='play'){const p=e.pos;explode(p.x,p.y,p.z,1.6,[1,.7,.3],0xffa040);
  for(const o of enemies){if(o===e||!o.alive)continue;const q=o.pos;if((q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2<20)damageTarget(o,5+P.wlv*1.5,q.x,q.y,q.z,true);}}
 if(was&&e.msn&&run&&run.msn&&run.msn.type==='hunt'){run.msn.n++;feed(`정예기 격추 ${run.msn.n}/${run.msn.goal}`,'#ffd040');}return r;};}
{const _bm=bomb;bomb=function(){const can=state==='play'&&P.alive&&P.bombs>0;const r=_bm.apply(this,arguments);if(can&&P.build&&P.build.bombDoc&&boss&&boss.st==='fight'){for(const p of boss.parts){if(p.alive&&p.kind!=='core')damageTarget(p,(p.max||100)*.35,p.wp.x,p.wp.y,p.wp.z,true);}boss.weakT=Math.max(boss.weakT||0,3);feed('폭격 교리 · 보스 부위 강타','#ff9a40');}return r;};}
function buildTick(d){const B=P.build;if(!B||state!=='play')return;if(B.bombChg){B.bombT-=d;if(B.bombT<=0){B.bombT=20;if(P.bombs<9){P.bombs++;feed('폭탄 재충전 +1','#ff9a40');}}}if(B.misRate&&P.subs.missile)P.misT-=d*.43;}

/* ================= ③ 스테이지 임무 ================= */
const MSN={hunt:{n:'정예 사냥',d:'정예기를 격추하라'},supply:{n:'보급 회수',d:'보급 캡슐을 회수하라'},escort:{n:'수송선 호위',d:'아군 수송선을 지켜라'},sat:{n:'위성 복구',d:'통신 위성 아래에 머물러 복구하라'}};
function v162msnPlan(){if(!run)return;run.msn=null;const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);if(k==='hyper'||k==='vortex')return;if(Math.random()>.6)return;
 const type=pick(['hunt','supply','escort','sat']);run.msnPend={type,at:9};}
const MSN_OBJ=[];const capM=glowM(0x40e0ff,2.4),satM=hullMat(0x8a96a8,TX_CAP,{m:.7,r:.4,em:0x60d0ff,ei:1.2});
function msnStart(type){const m={type,t:0,n:0,goal:type==='hunt'?3+(stage>=4?1:0):type==='supply'?5:type==='sat'?3:1,lim:type==='escort'?30:45,spT:2,hp:100,ok:false,objs:[]};run.msn=m;
 if(type==='escort'){const g=capShip(0x6a8090,0x60e0ff,14);g.scale.setScalar(.55);g.position.set(-9,-4.2,-26);g.rotation.y=PI;scene.add(g);m.ship=g;}
 bwarn('◆ 임무 · '+MSN[type].n,'#ffd040');SFX.select&&SFX.select();msnHud();}
function msnSpawn(m){if(m.type==='hunt'){const e=addEnemy(pick(['gunship','frigate','fighter']),rnd(-9,9),rnd(0,5),-210,{elite:true,hold:rnd(-62,-46)});if(e){e.msn=true;const mk=glow(0xffd040,3,.9,true);mk.position.y=3;e.m.add(mk);}m.spT=6.5;}
 else if(m.type==='supply'){const g=new THREE.Group();g.add(mesh(GEO.box,capM,0,0,0,0,0,0,[.9,.9,.9]));g.add(mesh(GEO.torT,capM,0,0,0,PI/2,0,0,1.1));const s=glow(0x40e0ff,3,.8,true);g.add(s);g.position.set(rnd(-10,10),rnd(-2.5,6.5),-150);scene.add(g);m.objs.push({g,k:'cap'});m.spT=3.2;}
 else if(m.type==='sat'){let g;if(typeof satModel==='function')g=satModel();else{g=new THREE.Group();g.add(mesh(GEO.box,satM,0,0,0,0,0,0,[1.4,1.4,2]));for(const s of[-1,1])g.add(mesh(GEO.box,glowM(0x3060ff,1.4),s*2.6,0,0,0,0,0,[3,.1,1.6]));}const rg=mesh(GEO.tor,basicAdd(0xffd040,.8),0,0,0,0,0,0,2.8);g.add(rg);const pr=mesh(GEO.tor,basicAdd(0x5aff8a,.9),0,0,.1,0,0,0,.01);g.add(pr);
  g.position.set(rnd(-9,9),rnd(-2,6),-140);scene.add(g);m.objs.push({g,k:'sat',rg,pr,prog:0,hold:7});m.spT=7.5;}}
function msnKill(o){scene.remove(o.g);}
function msnEnd(ok){const m=run.msn;if(!m||m.done)return;m.done=true;m.ok=ok;m.objs.forEach(msnKill);m.objs.length=0;if(m.ship){if(!ok){const p=m.ship.position;explode(p.x,p.y,p.z,3,[1,.5,.3],0xff6a40);}setTimeout(()=>scene.remove(m.ship),ok?2500:200);}
 const el=$('msnBox');el.classList.toggle('ok',ok);el.classList.toggle('ng',!ok);
 if(ok){const sc=2500*stage;addScore(sc);run.bonusCred=(run.bonusCred||0)+60*stage;gainXP(100);P.shield=Math.min(P.maxShield,P.shield+P.maxShield*.25);run.msnDone=(run.msnDone||0)+1;bwarn('✔ 임무 완료','#5aff8a');feed(`임무 완료 · +${sc} · 크레딧 +${60*stage} · 실드 회복`,'#5aff8a');SFX.good&&SFX.good();if(typeof codexAdd==='function')codexAdd('missions',m.type);}
 else{bwarn('✖ 임무 실패','#ff4a6a');}
 msnHud();setTimeout(()=>{if(run&&run.msn===m){run.msn=null;$('msnBox').classList.remove('on','ok','ng');}},3000);}
function msnHud(){const el=$('msnBox'),m=run&&run.msn;if(!m){el.classList.remove('on');return;}el.classList.add('on');const T=MSN[m.type];
 el.querySelector('.k').textContent=m.done?(m.ok?'MISSION COMPLETE':'MISSION FAILED'):'MISSION · '+Math.max(0,Math.ceil(m.lim-m.t))+'s';el.querySelector('.t').textContent=T.n;
 el.querySelector('.p').textContent=m.type==='escort'?`수송선 내구 ${Math.max(0,Math.round(m.hp))}%`:`${T.d} ${m.n}/${m.goal}`;}
function msnTick(d){if(!run||state!=='play')return;if(run.msnPend&&!boss&&!mid){run.msnPend.at-=d;if(run.msnPend.at<=0){const t=run.msnPend.type;run.msnPend=null;msnStart(t);}}
 const m=run.msn;if(!m||m.done)return;if(boss||bossDelay>0){msnEnd(false);return;}m.t+=d;
 if(m.type!=='escort'){m.spT-=d;const live=m.type==='hunt'?enemies.filter(e=>e.alive&&e.msn).length:m.objs.length;if(m.spT<=0&&live<2&&m.n+live<m.goal+1)msnSpawn(m);}
 const spd=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1);
 for(let i=m.objs.length-1;i>=0;i--){const o=m.objs[i],p=o.g.position;
  if(o.k==='cap'){p.z+=spd*.55*d;o.g.rotation.y+=d*2;o.g.rotation.x+=d;if(Math.abs(p.z)<2.2&&Math.hypot(p.x-P.x,p.y-P.y)<2.4){m.n++;msnKill(o);m.objs.splice(i,1);absorbFX&&absorbFX(0x40e0ff,1);SFX.pick&&SFX.pick('S');feed(`보급 캡슐 ${m.n}/${m.goal}`,'#40e0ff');continue;}if(p.z>6){msnKill(o);m.objs.splice(i,1);}}
  else if(o.k==='sat'){if(p.z<-16)p.z+=22*d;else{o.hold-=d;if(o.hold<=0)p.z+=30*d;}o.g.rotation.z+=d*.3;o.rg.rotation.z-=d*1.5;
   const under=p.z>-20&&Math.abs(p.x-P.x)<3.2&&Math.abs(p.y-P.y)<2.8;if(under){o.prog+=d/1.8;if(Math.random()<.4)sparks.spawn(p.x,p.y,p.z+1,rnd(-2,2),rnd(-2,2),4,.4,1,.6,.3,.5,1);}
   o.pr.scale.setScalar(.01+2.8*Math.min(1,o.prog));o.rg.material.color.setHex(under?0x5aff8a:0xffd040);
   if(o.prog>=1){m.n++;ring(p.x,p.y,p.z,3,0x5aff8a,.5);feed(`위성 복구 ${m.n}/${m.goal}`,'#5aff8a');SFX.pick&&SFX.pick('P');msnKill(o);m.objs.splice(i,1);continue;}if(p.z>6){msnKill(o);m.objs.splice(i,1);}}}
 if(m.type==='escort'&&m.ship){const g=m.ship;g.position.x=-9+Math.sin(m.t*.4)*3;g.position.y=-4.2+Math.sin(m.t*.6)*1.2;const sp=g.position;
  for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z-sp.z)<3&&Math.abs(q.x-sp.x)<4&&Math.abs(q.y-sp.y)<2.2){b.on=false;b.s.visible=false;m.hp-=4;sparks.spawn(q.x,q.y,q.z,0,3,0,1.6,.8,.4,.3,.6,1);}}
  if(Math.random()<d*.8&&enemies.length){const e=pick(enemies.filter(x=>x.alive&&x.pos.z<-30&&x.pos.z>-90));if(e)aimAt(e.pos,sp.x,sp.y+.5,18,'e');}
  if(m.hp<=0){msnEnd(false);return;}if(m.t>=m.lim){m.n=1;msnEnd(true);return;}}
 if(m.type!=='escort'&&m.n>=m.goal){msnEnd(true);return;}
 if(m.t>=m.lim){msnEnd(false);return;}}
{const _cw=clearWorld;clearWorld=function(){if(run&&run.msn){const m=run.msn;m.objs.forEach(msnKill);if(m.ship)scene.remove(m.ship);run.msn=null;}const el=$('msnBox');if(el)el.classList.remove('on','ok','ng');return _cw.apply(this,arguments);};}
/* 결과 화면에 임무 수 */
{const _er2=endRun;endRun=function(){const r=_er2.apply(this,arguments);const el=$('oSkill');if(el&&run)el.insertAdjacentHTML('beforeend',` · 임무 <b>${run.msnDone||0}</b>`);return r;};}

/* ================= ④ 보스 고유 부위 효과 ================= */
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);if(typeof AGILE!=='undefined'){AGILE.hermes=1;AGILE.valkyrie=1;}if(boss)boss.v162fx={};return r;};}
function bossFx(){const b=boss;if(!b||b.st!=='fight'||!b.v162fx)return;const F=b.v162fx;
 if(b.def.key==='hermes'&&!F.eng&&b.parts.some(p=>p.kind==='pod')&&!b.parts.some(p=>p.kind==='pod'&&p.alive)){F.eng=1;AGILE.hermes=0;bwarn('✔ 회피 기동 상실','#5aff8a');feed('헤르메스 엔진 파괴 — 회피 기동 불가','#ffc847');}
 if(b.def.key==='hermes'&&F.eng&&b.parts.some(p=>p.kind==='pod'&&p.alive)){F.eng=0;AGILE.hermes=1;}
 if(b.def.key==='valkyrie'&&!F.esc&&!b.parts.some(p=>p.kind==='escort'&&p.alive)){F.esc=1;feed('호위 편대 전멸 — 편대장 회피 둔화','#ffc847');}
 if(F.esc&&b.ev&&b.ev.cd<1.4)b.ev.cd=1.4;}

/* ================= 훅 ================= */
const _extUpdate162=extUpdate;extUpdate=function(d,spd,play){_extUpdate162(d,spd,play);if(!play)return;const rd=Math.min(.1,d);fleetSupport(rd);buildTick(rd);routeWaves();msnTick(rd);bossFx();
 if(run&&run.msn){run.msnHudT=(run.msnHudT||0)-rd;if(run.msnHudT<=0){run.msnHudT=.25;msnHud();}}};
window.__armada.v162={RT,MSN,msnStart};
