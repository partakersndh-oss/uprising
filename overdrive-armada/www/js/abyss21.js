/* 오버드라이브 아마다 — v17.0 극한 항로 '사건의 지평선' + 초월 보스 '타나토스'
   · 희귀 등장: 스테이지 3 이후 항로 선택 시 12% 확률(직전 3스테이지 내 등장 시 제외), '☠ 극한 항로' 전용 카드
   · 고속(섹터 속도 2.4) · 고위험: 정예기 35% · 적 체력 ×1.55 · 사격 가속, 위험 요소 4종 상시
     - 중력 급류: 경고 후 기체가 한쪽으로 강하게 끌려감
     - 플라즈마 제트: 붉은 경고 띠 1.1초 후 관통 분출(피해 26)
     - 조석 고리: 빈틈이 하나뿐인 대형 탄 고리 3연속
     - 강착 파편: 단단한 대형 파편 다수 (충돌 시 튕김)
   · 초월 보스 타나토스: 체력 다른 보스의 약 2배, 3단계(사건의 지평선 확장 → 특이점 각성), 신규 패턴 3종 + 기존 정예 패턴 혼합
   · 보상: 점수 ×1.6, 클리어 시 코어 +3 · 크레딧 400×스테이지 · 점수 10만×스테이지 · 특급 카드만 3장, 도감 기록 */
'use strict';
/* ================= 섹터 ================= */
SECTORS.abyss={name:'사건의 지평선',desc:'초대형 블랙홀 강하 · 정예 75% · 사선 탄막 · 정예 강습 · 중력 급류 · 플라즈마 제트 · 섹터 보스: 타나토스',risk:5,reward:'코어 +3 · 크레딧 대량 · 특급 카드',spd:2.4,music:'speed',fog:0x140306,bg:0x050102,neb:[0xff3020,0xff8a30,0x8a1040],pl:[0x401010,0xffb080],dens:.0048,bossKey:'thanatos',rare:true};
LAYOUT.abyss={bh:[0,120,-820],meteor:0,comet:0,andro:[-380,240,-1150]};
if(typeof SECT_K!=='undefined')SECT_K.abyss=[.78,.55];if(typeof DUST_C!=='undefined')DUST_C.abyss=[1,.45,.3];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.abyss)return[{t:9,ev:'gate'},{t:16,ev:'event'},{t:26,ev:'mid'},{t:36,ev:'boost'},{t:44,ev:'event'},{t:55,ev:'boss'}];return _mp(sc);};}
{const _as=applySector;applySector=function(sc){_as(sc);const on=sc===SECTORS.abyss;bh.scale.setScalar(on?1.75:1);if(on){rimL.color.setHex(0xff4020);rimL.userData.t16=true;scenery.forEach(m=>m.visible=false);}};}
SCN_HIDE.abyss=1;
/* ================= 희귀 등장 (항로 선택) ================= */
RT.extreme={n:'☠ 극한 항로 · 위험도 최고',c:'#ff2a3a',risk:'적 체력 ×2.2 · 정예기 75% · 출현 2배 · 사선 탄막 · 정예 강습 · 중간 보스 ×2.2 · 초월 보스',rew:'점수 ×1.6 · 코어 +3 · 크레딧 400×스테이지 · 특급 카드 3장'};
{const st=document.createElement('style');st.textContent=`
#route .route.v162.xt{background:linear-gradient(135deg,#1a0508,#0c0306);border-color:#ff2a3a;border-left:4px solid #ff2a3a;box-shadow:0 0 24px rgba(255,40,60,.25) inset;animation:xtB 1.6s ease-in-out infinite}
#route .route.v162.xt b{color:#ffd0d4}#route .route.v162.xt .tp em{background:#ff2a3a;color:#1a0204}
#route .route.v162.xt::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:repeating-linear-gradient(-45deg,#ff2a3a 0 8px,transparent 8px 16px);opacity:.7}
@keyframes xtB{50%{box-shadow:0 0 34px rgba(255,40,60,.45) inset}}
#abyssV{position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(120,0,10,.38) 100%);opacity:0;transition:opacity .8s}#abyssV.on{opacity:1}`;document.head.appendChild(st);
 const v=document.createElement('div');v.id='abyssV';document.body.appendChild(v);}
let lastAbyss=-9;
{const _or=openRoute;openRoute=function(){_or.apply(this,arguments);let ai=routeOpts.indexOf('abyss');const roll=stage>=3&&stage-lastAbyss>3&&Math.random()<(window.__forceAbyss?1:.12);
  if(ai>=0&&!roll){const pool=Object.keys(SECTORS).filter(k=>k!=='abyss'&&!routeOpts.includes(k));routeOpts[ai]=pick(pool);ai=-1;}
  if(roll&&ai<0){ai=Math.max(0,routeTypes.indexOf('risk'));routeOpts[ai]='abyss';}
  if(ai>=0)routeTypes[ai]='extreme';
  $('routeCards').innerHTML=routeOpts.map((k,i)=>{const s=SECTORS[k],r=RT[routeTypes[i]]||RT.std,xt=routeTypes[i]==='extreme';return`<button class="route v162${xt?' xt':''}" data-i="${i}" type="button" style="--tc:${r.c}"><div class="tp"><em>${r.n}</em><i>${xt?'희귀 출현':'섹터 위험 '+(s.risk>3?'<b style="color:#ff4a5a;text-shadow:0 0 8px #ff2040">'+'●'.repeat(s.risk)+' 극한</b>':'●'.repeat(s.risk)+'○'.repeat(Math.max(0,3-s.risk)))}</i></div><b>${esc(s.name)}</b><span class="ds">${esc(s.desc)}</span><span class="ef r">▲ ${r.risk}</span><span class="ef g">◆ ${r.rew}</span>${xt?'':`<span class="ef s">섹터 보상 · ${esc(s.reward)}</span>`}</button>`;}).join('');
  if(ai>=0){SFX.alarm&&setTimeout(()=>SFX.alarm(),200);toast('☠ 극한 항로 감지 — 희귀 고보상 구역',true);}};}
/* ================= 극한 항로 규칙 ================= */
const XT=()=>run&&run.route==='extreme';
{const _ae=addEnemy;addEnemy=function(type,x,y,z,o={}){if(XT()&&!o.elite&&!o.nopop&&type!=='rock'&&type!=='wreck'&&Math.random()<.35)o=Object.assign({},o,{elite:true});const e=_ae(type,x,y,z,o);if(e&&XT()&&type!=='rock'&&type!=='wreck'){e.hp*=1.55;e.max=e.hp;}return e;};}
{const _ue=updateEnemies;updateEnemies=function(d){if(XT()&&!boss){for(const e of enemies)if(e.alive&&typeof e.fire==='number'&&e.wind<=0)e.fire-=d*.25;}return _ue.apply(this,arguments);};}
{const _sc=addScore;addScore=function(n){return _sc.call(this,n*(XT()?1.6:1));};}
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);if(sc===SECTORS.abyss){lastAbyss=stage;if(run){run.route='extreme';run.msnPend=null;run.xh={grav:7,jet:5,ring:9,deb:3,gdir:0,gT:0};}
  const tg=$('rtTag');if(tg)tg.innerHTML=`<span class="rt" style="color:#ff2a3a">☠ 극한 항로 · 위험 ●●●●●</span>`;setTimeout(()=>{if(state==='play'&&sector===SECTORS.abyss){banner('☠ 극한 항로 — 사건의 지평선','중력에 저항하며 블랙홀 강하 · 생존하면 막대한 보상','#ff2a3a');SFX.roar&&SFX.roar();}},1200);}
  $('abyssV').classList.toggle('on',sc===SECTORS.abyss);return r;};}
{const _scl=stageCleared;stageCleared=function(){if(run&&sector===SECTORS.abyss){run.cores+=3;run.bonusCred=(run.bonusCred||0)+400*stage;run.score+=100000*stage;run.xtCard=true;
  banner('☠ 극한 항로 돌파!',`코어 +3 · 크레딧 +${400*stage} · 점수 +${(100000*stage).toLocaleString()}`,'#ff2a3a');if(typeof codexAdd==='function')codexAdd('extreme','abyss');run.route='std';}return _scl.apply(this,arguments);};}
{const _cp=cardPool;cardPool=function(){let c=_cp.apply(this,arguments);if(run&&run.xtCard){const hi=c.filter(x=>x.r>=2);if(hi.length>=3)c=hi;else c=c.filter(x=>x.r>=1);}return c;};}
{const _oc=openCards;openCards=function(t,cb){const xt=run&&run.xtCard;const r=_oc.call(this,xt?'☠ 극한 항로 보상 — 특급 모듈':t,cb);if(run)run.xtCard=false;return r;};}
{const _cw=clearWorld;clearWorld=function(){$('abyssV').classList.remove('on');return _cw.apply(this,arguments);};}

/* ================= 위험 요소 ================= */
const JET_M=basicAdd(0xff5030,.9),JET_C=basicAdd(0xfff0d0,.95);
const jets=[];
function plasmaJet(){const vert=Math.random()<.6;const pos=vert?clamp(P.x+rnd(-3,3),-BX+1,BX-1):clamp(P.y+rnd(-2,2),BYL+.5,BYH-.5);const w=3.4;
 teleZone(vert?pos:0,vert?1:pos,vert?w:26,vert?14:w,1.1,()=>{if(state!=='play')return;const g=new THREE.Group();g.add(mesh(GEO.box,JET_M,0,0,0,0,0,0,vert?[w*.8,30,4]:[34,w*.8,4]),mesh(GEO.box,JET_C,0,0,0,0,0,0,vert?[w*.3,30,4.2]:[34,w*.3,4.2]));g.position.set(vert?pos:0,vert?1:pos,0);scene.add(g);jets.push({g,t:.45});
  shake(.5);SFX.beam&&SFX.beam(.5,vert?pos:0);for(let i=0;i<30;i++)sparks.spawn(vert?pos:rnd(-12,12),vert?rnd(-6,8):pos,0,rnd(-6,6),rnd(-6,6),rnd(-4,4),1.7,.6,.3,.5,.8,1.5);
  if(P.alive&&P.inv<=0&&(vert?Math.abs(P.x-pos)<w/2:Math.abs(P.y-pos)<w/2))hurt(26);},0xff3020);bwarn('⚠ 플라즈마 제트','#ff5030');}
function tidalRings(){for(let r=0;r<3;r++)sched(r*.7,()=>{if(state!=='play'||!run)return;const ga=Math.atan2(P.y-1.5,P.x)+rnd(-1,1),n=30;for(let k=0;k<n;k++){const a=k/n*TAU;let da=Math.abs(((a-ga)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.38)continue;fireEB(Math.cos(a)*11.5,1.5+Math.sin(a)*8.5,-120,0,0,32,'f');}});bwarn('⚠ 조석 고리','#ff8a30');}
function abyssHaz(d){const h=run&&run.xh;if(!h||sector!==SECTORS.abyss||state!=='play')return;
 for(let i=jets.length-1;i>=0;i--){const j=jets[i];j.t-=d;j.g.children.forEach(m=>m.material.opacity=Math.max(0,j.t/.45));if(j.t<=0){scene.remove(j.g);jets.splice(i,1);}}
 /* 블랙홀 상시 중력: 화면 중앙 쪽으로 약하게 끌림 */
 if(P.alive){P.x+=(0-P.x)*d*.12;}
 if(h.gT>0){h.gT-=d;KV.x+=h.gdir*30*d;for(const s of strData){s.x+=h.gdir*d*40;}if(Math.random()<.5)sparks.spawn(P.x-h.gdir*3,P.y+rnd(-2,2),rnd(-4,2),h.gdir*20,0,0,1.4,.5,.3,.25,.6,1);}
 if(boss&&boss.def.key!=='thanatos')return;const bt=boss?.6:1;
 h.grav-=d;if(h.grav<=0){h.grav=rnd(9,12);h.gdir=Math.random()<.5?-1:1;bwarn(h.gdir<0?'⚠ 중력 급류 ◀':'⚠ 중력 급류 ▶','#ff8a30');setTimeout(()=>{if(run&&run.xh){run.xh.gT=2.2;SFX.whoosh&&SFX.whoosh(run.xh.gdir*6);}},900);}
 if(boss)return;
 h.jet-=d;if(h.jet<=0){h.jet=rnd(4.5,6.5)/bt;plasmaJet();if(stage>=5&&Math.random()<.4)setTimeout(plasmaJet,600);}
 h.ring-=d;if(h.ring<=0){h.ring=rnd(10,13);tidalRings();}
 h.deb-=d;if(h.deb<=0){h.deb=rnd(2.2,3.4);for(let k=0;k<1+Math.floor(stage/3);k++)addEnemy('wreck',rnd(-11,11),rnd(-3,7),-170-k*16,{scale:rnd(1.2,1.9),amp:rnd(-3,3)});}}

/* ================= 초월 보스 타나토스 ================= */
const THANATOS={key:'thanatos',name:'초월 보스 · 타나토스',sub:'특이점 드레드노트 · 3단계 · 중력 렌즈 탄막 · 지평선 붕괴',hp:2100,special:'abyss',build(){
 const Mt=bossMat(0x2a2228,0xff3020),Mx=bossMat(0x161216,0xff8a30),g=new THREE.Group(),parts=[];const i=new THREE.Group();g.add(i);
 i.add(Cz(2.6,1.2,16,Mt.H,0,0,0,12));i.add(Cz(3.4,3.4,4,Mx.H,0,0,-2,16));for(let k=0;k<6;k++){const a=k/6*TAU;i.add(B(.5,5.2,10,Mt.H,Math.cos(a)*3.2,Math.sin(a)*3.2,-1,0,0,a+PI/2,3));i.add(B(.12,.12,9,Mt.G,Math.cos(a)*3.75,Math.sin(a)*3.75,-1,0,0,a));}
 const r1=new THREE.Group();r1.add(mesh(GEO.torT,Mx.G,0,0,0,0,0,0,9));for(let k=0;k<8;k++){const a=k/8*TAU;r1.add(B(1.6,1.6,1.6,Mt.D,Math.cos(a)*9,Math.sin(a)*9,0,0,0,a));}r1.position.z=1;i.add(r1);
 const r2=new THREE.Group();r2.add(mesh(GEO.tor,Mt.G,0,0,0,0,0,0,12.5));r2.add(mesh(GEO.tor,Mx.G,0,0,0,0,0,0,13.4));r2.position.z=-3;i.add(r2);
 const halo=glow(0xff4020,24,.1,true);halo.position.z=-4;i.add(halo);
 for(const [x,y] of[[-6.4,3.4],[6.4,3.4],[-6.4,-3.4],[6.4,-3.4]]){i.add(B(Math.abs(x)-2,.8,1.4,Mt.D,x/2,y*.6,1.6,0,0,Math.atan2(y*.6,x/2)*0));const t=turretT(Mt,3,.85);t.position.set(x,y,2);t.rotation.x=-PI/2;i.add(t);parts.push({kind:'gun',obj:t,r:1.6,hp:120});}
 for(const y of[5.2,-5.2]){const dm=new THREE.Group();dm.position.set(0,y,-1);dm.add(mesh(GEO.sph,Mx.H,0,0,0,0,0,0,[2.2,1.3,2.2]));dm.add(mesh(GEO.sph,glowM(0xff6040,2.6),0,y>0?.6:-.6,0,0,0,0,[1.2,.6,1.2]));const ch=glow(0xff7050,2,0,true);ch.position.z=1.6;dm.add(ch);dm.userData={ch};i.add(dm);parts.push({kind:'dome',obj:dm,r:2.2,hp:160});}
 for(const x of[-3.8,3.8]){const pd=new THREE.Group();pd.position.set(x,0,4.5);pd.add(B(1.6,2.2,3,Mx.H,0,0,0));for(let k=0;k<4;k++)pd.add(B(.5,.5,.1,Mt.G,(k%2-.5)*.7,(Math.floor(k/2)-.5)*.9,1.55));const ch=glow(0xff9050,1.6,0,true);ch.position.z=1.8;pd.add(ch);pd.userData={ch};i.add(pd);parts.push({kind:'pod',obj:pd,r:1.8,hp:130});}
 const hid=[];for(const x of[-5,5]){const dm=new THREE.Group();dm.position.set(x,0,-2);dm.add(mesh(GEO.sph,glowM(0xffa040,2.8),0,0,0,0,0,0,1.5));const ch=glow(0xffb060,2,0,true);ch.position.z=1.6;dm.add(ch);dm.userData={ch};dm.visible=false;i.add(dm);hid.push(dm);}
 const core=mesh(GEO.sph,glowM(0xff2a20,3.6),0,0,8.4,0,0,0,1.5);i.add(core);i.add(mesh(GEO.torT,Mt.G,0,0,8.2,0,0,0,2));const cg=glow(0xff4030,5,0,true);cg.position.z=9;i.add(cg);
 parts.push({kind:'core',obj:core,r:2.6,hp:1});g.userData={i,r1,r2,halo,hid,cg};return{g,parts,front:9.5};}};
SPECIAL_BOSSES.thanatos=THANATOS;POSE.thanatos={s:2.3,y:2,yaw:0,front:-44};ENG.thanatos='THANATOS · SINGULARITY DREADNOUGHT';
if(!window.__nobake){const ob=THANATOS.build;THANATOS.build=function(){const r=ob.call(THANATOS);bakeTree(r.g,r.parts.map(p=>p.obj),'B21_thanatos');return r;};}
if(typeof STYLE!=='undefined')STYLE.thanatos={tag:'초월형',sig:[],amb:1.2};
const GRAV_M=glowMat(0xff60a0,1),GRAV_C=glowMat(0xffe0f0,1);
function mkGrav(p,v,gx,gy){const g=new THREE.Group();const a=new THREE.Sprite(GRAV_M);a.scale.setScalar(1.4);const c=new THREE.Sprite(GRAV_C);c.scale.setScalar(.5);g.add(a,c);g.position.copy(p);return hvAdd({type:'grav',g,v:v.clone(),life:7,dmg:14,r:.85,gx,gy});}
function gravTick(d){if(typeof HV==='undefined')return;for(const h of HV){if(h.type!=='grav')continue;const p=h.g.position;const ax=h.gx-p.x,ay=h.gy-p.y;h.v.x+=ax*d*1.6;h.v.y+=ay*d*1.6;h.v.x*=1-d*.4;h.v.y*=1-d*.4;if(Math.random()<.3)sparks.spawn(p.x,p.y,p.z,0,0,0,1.4,.4,.8,.2,.5,0);}}
Object.assign(PAT,{
 horizonCollapse(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;toast('사건의 지평선 붕괴 — 수렴하는 고리는 중앙을 피하고, 퍼지는 고리는 중앙으로!',true);SFX.charge(.8,0,.08);}
  b.k+=d;if(b.k>=.9&&b.cnt<(ph?4:3)){b.k=0;b.cnt++;const w=b.core.wp,n=Math.round(28*Math.min(1.4,bulletDens())),T=-w.z/20,inward=b.cnt%2===1;const cx=clamp(P.x,-6,6),cy=clamp(P.y,0,4);
   for(let k=0;k<n;k++){const a=k/n*TAU;const R0=inward?13:0,R1=inward?0:12;const sx=cx+Math.cos(a)*R0,sy=cy+Math.sin(a)*R0*.72,ex=cx+Math.cos(a)*R1,ey=cy+Math.sin(a)*R1*.72;fireEB(sx,sy,w.z+2,(ex-sx)/T,(ey-sy)/T,20,inward?'f':'v');}
   ring(cx,cy,w.z+2,inward?6:1,inward?0xff3020:0xff9040,.5);SFX.eshot(0);}return b.cnt>=(ph?4:3)&&b.k>.8;},
 gravLens(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.cnt=0;b.ga=0;if(!b.sGL){b.sGL=1;toast('중력 렌즈 탄막 — 탄이 붉은 특이점 쪽으로 휘어집니다',true);}}b.k+=d;b.ga+=d*1.4;
  if(b.k>=.09&&b.cnt<(ph?44:30)){b.k=0;b.cnt++;const w=b.core.wp,a=b.ga+b.cnt*.4;const L=leadPoint(w,18,.6);_v.set(Math.cos(a)*6,Math.sin(a)*4.5,16);mkGrav(w.clone().add(V3(0,0,2)),_v,L.x,L.y);if(b.cnt%4===0)SFX.eshot(w.x);}return b.cnt>=(ph?44:30)&&b.ct>3.4;},
 singularityBeam(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;const nb=ph?4:3,a0=rnd(0,PI),dir=Math.random()<.5?-1:1;for(let k=0;k<nb;k++)beamLine(b.core.wp,0,1.5,a0+k*PI/nb,{rot:dir*(ph?.7:.5),tele:1.2,fire:3,len:34,color:0xff3020});SFX.charge(1.2,0,.08);}return b.ct>4.6;},
});
const PL_T=[null,['gravLens','petalStorm','horizonCollapse','streamAim','flak','gravLens','mineDelay'],['singularityBeam','gravLens','horizonCollapse','homing','curtainWave','singularityBeam','petalStorm'],['singularityBeam','horizonCollapse','gravLens','petalStorm','singularityBeam','streamAim','horizonCollapse']];
PATLIST.thanatos=PL_T[1].slice();
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);const b=boss;if(b&&b.def.key==='thanatos'){b.form=1;PATLIST.thanatos=PL_T[1].slice();const k=1.45;b.core.hp*=k;b.core.max*=k;}return r;};}
function thanUpdate(b,d,rd){const u=b.g.userData;u.r1.rotation.z+=d*(.5+b.form*.25);u.r2.rotation.z-=d*(.3+b.form*.2);u.halo.material.opacity=.08+.04*Math.sin(clock*2)+b.form*.03;u.cg.material.opacity=b.cur?.6+.4*Math.sin(clock*16):.3;
 if(b.form===3&&b.st==='fight'&&!b.tf){b.sp3=(b.sp3||0)+d;b.spA=(b.spA||0)+d*1.8;if(b.sp3>.16){b.sp3=0;const w=b.core.wp;for(let k=0;k<3;k++){const a=b.spA+k*TAU/3;fireEB(w.x,w.y,w.z+2,Math.cos(a)*5.5,Math.sin(a)*4.2,15,'v');}}
  if(P.alive){P.x+=(b.core.wp.x-P.x)*rd*.18;P.y+=(b.core.wp.y-P.y)*rd*.1;}}
 if(b.st!=='fight'||b.tf)return;
 if(b.form===1&&b.core.hp<b.core.max*.62){bossCine(b,{title:'사건의 지평선 확장',sub:'중력이 폭주한다 · 재생된 방어 돔을 먼저 파괴하라',dur:3.2,anim:k=>{u.halo.scale.setScalar(24+k*10);},onMid:()=>{b.form=2;flash(.5);},
  done:()=>{PATLIST.thanatos=PL_T[2].slice();b.parts.filter(p=>p.kind==='dome').forEach(p=>{p.alive=true;p.hp=p.max*.8;p.obj.visible=true;});reShield(b);}});}
 else if(b.form===2&&b.core.hp<b.core.max*.3){bossCine(b,{title:'특이점 각성',sub:'코어 실드 소멸 · 끌려가지 마라 · 최후의 공세',dur:3.2,anim:k=>{u.halo.material.color.setRGB(1,.25+.5*k,.2);},onMid:()=>{b.form=3;flash(.7);shake(1.4);u.hid.forEach(h=>h.visible=true);},
  done:()=>{PATLIST.thanatos=PL_T[3].slice();addBossParts(b,u.hid.map(h=>({kind:'pod',obj:h,r:1.8,hp:140})));b.shieldUp=false;if(b.shell){scene.remove(b.shell);b.shell=null;}}});}}
{const add=(id,v,t)=>{const s=$(id);if(s&&![...s.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o);}};add('tSector','abyss',SECTORS.abyss.name+' (극한)');add('tBoss','thanatos',THANATOS.name);}
/* 테스트 룸에서 극한 섹터를 고르면 극한 규칙 적용 */
{const _ts=testStart;testStart=function(mode){const sec=$('tSector').value;const r=_ts.apply(this,arguments);if(sec==='abyss'&&run){run.route='extreme';run.xh={grav:7,jet:5,ring:9,deb:3,gdir:0,gT:0};}return r;};}
if(typeof PART_INFO!=='undefined'){PART_INFO.dome=['방어 돔','코어 방어 약화'];}

/* ================= 훅 ================= */
const _extUpdate21=extUpdate;extUpdate=function(d,spd,play){_extUpdate21(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));
 if(sector===SECTORS.abyss){FX.uWave.value+=((boss&&boss.form===3?1.6:.7)-FX.uWave.value)*Math.min(1,rd*2);bh.rotation.z+=rd*.08;}
 if(play){abyssHaz(rd);gravTick(d);}
 if(boss&&boss.def.key==='thanatos'){thanUpdate(boss,d,rd);if(boss&&boss.tf)updBossCine(boss,rd);}};
window.__armada.THANATOS=THANATOS;window.__armada.testStart=testStart;
