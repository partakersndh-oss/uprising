/* 오버드라이브 아마다 — v16.1 (기획서 P0~P6 + 보스 부위 파괴 전략화)
   P0 탄 실루엣 차별화 · 안내 밀도(tipsDetail) · 토스트/팝 우측 고정 영역 · 보스 무기 경고 12자 이내
   P1 초반(1~2스테이지) 일반 적 소폭 강화 · 1~3스테이지 실드/폭탄 드롭 보정
   P2 그래픽 성능 프리셋 고/중/저 (파티클·호위기 표시·블러·보이스 상한·해상도)
   P3 출격 결과 숙련 지표 (최대 링 콤보 · 근접 회피 · 피격) + 최고 기록
   P4 보스 2단계 전환 1.5초 예고 (HP 바 경고 점멸 · ⚠ 2단계 진입 · 저음 경보, 예고 중 신규 패턴 없음)
   P5 기체 역할 HUD 한 줄 + 역할별 이펙트(고기동 잔상 · 중장갑 포구 섬광/큰 실드 파동 · 은밀 잔영)
   P6 전투 도감(보스 격파·섹터 클리어 기록) 타이틀 메뉴
   +  보스 부위 파괴: 부위별 공격 실제 중단 · 파괴 피드백 · 약점 노출(코어 피해 ×1.6, 3.5초) · 보스 부위 HUD */
'use strict';
const V16K={tips:'oa_v16_tips',perf:'oa_v16_perf',codex:'oa_v16_codex'};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const OPT={tips:ls.get(V16K.tips,true),perf:ls.get(V16K.perf,'high')};

/* ================= P0-1 탄 실루엣 ================= */
HV_M.needle.color.setHex(0x7ff6ff);HV_M.needleC.color.setHex(0x3fb8ff);HV_M.needleC.opacity=.45;
HV_G.needle=new THREE.BoxGeometry(.055,.055,4.4);HV_G.needleC=new THREE.BoxGeometry(.2,.2,3);
HV_M.shellR.color.setHex(0xff9a40);
mkShell=function(p,v){const g=new THREE.Group();const s1=glow(0xff9a40,2.85,1,true),s2=glow(0xfff0c0,1.05,1,true);const rg=new THREE.Mesh(GEO.tor,HV_M.shellR);rg.scale.setScalar(1.05);g.add(s1,s2,rg);g.position.copy(p);return hvAdd({type:'shell',g,v:v.clone(),life:7,dmg:32,r:1.35,rg,s1});};
/* 중포 포구 충전 구 */
const CHG=[];for(let i=0;i<4;i++){const s=glow(0xff9a40,1,0,true);s.visible=false;scene.add(s);CHG.push({s,t:0,d:.7,p:null});}
function muzzleCharge(p,d=.7){const c=CHG.find(x=>x.t<=0);if(!c)return;c.p=p.clone();c.t=d;c.d=d;c.s.position.copy(p);c.s.visible=true;}
wHeavy=function(b){const m=muzzle(b);muzzleCharge(m,.7);SFX.charge&&SFX.charge(.7,m.x,.07);firstNote('heavy','중포탄 — 느리지만 피해가 큽니다');bwarn('⚠ 중포','#ff9a40');
 const n=1+(stage>=4?1:0)+(loop>0?1:0);for(let k=0;k<n;k++)sched(.7+k*.5,()=>{if(!arsReady(boss))return;if(k>0)muzzleCharge(m,.35);const sp=21+stage*.6;const L=leadPoint(m,sp,.8);_v.set(L.x-m.x,L.y-m.y,-m.z).normalize().multiplyScalar(sp);mkShell(m,_v);muzzleFlash&&muzzleFlash(m,0xffa040,4.5);SFX.heavy(m.x);shake(.25);});};
wRail=function(b){const m=muzzle(b);const L=leadPoint(m,56,1);teleLine(m,V3(L.x,L.y,0),.25,0x7ff6ff,.045);SFX.lockon&&SFX.lockon(.25);firstNote('rail','레일 니들 — 하늘색 조준선이 보이면 옆으로');bwarn('⚠ 레일 니들','#7ff6ff');
 for(let k=0;k<3;k++)sched(.25+k*.12,()=>{if(!arsReady(boss))return;const L2=k===0?L:leadPoint(m,56,1);_v.set(L2.x-m.x+rnd(-.3,.3),L2.y-m.y+rnd(-.3,.3),-m.z).normalize().multiplyScalar(56);mkNeedle(m,_v);muzzleFlash&&muzzleFlash(m,0x9ff0ff,2.6);SFX.rail(m.x);});};
{const _wm=wMissile;wMissile=function(b,camp){bwarn('⚠ 유도 미사일','#ff4040');return _wm(b,camp);};}
function v16proj(d){for(const c of CHG){if(c.t>0){c.t-=d;const k=1-c.t/c.d;c.s.scale.setScalar(.6+k*3.2);c.s.material.opacity=.4+.6*k;if(c.t<=0)c.s.visible=false;}}
 for(const h of HV){const p=h.g.position;
  if(h.type==='mis'){if(Math.random()<.8)sparks.spawn(p.x-h.v.x*.03,p.y-h.v.y*.03,p.z-h.v.z*.03,0,0,0,1.6,.2,.2,.35,.5,0);}       /* 빨간 꼬리 */
  else if(h.type==='glob'){sparks.spawn(p.x,p.y,p.z,0,0,0,.45,1,.35,.28,.9,0);}                                                     /* 연두 잔상 */
  else if(h.type==='spore'&&h.bz!==undefined){const near=h.bz-p.z;if(near<4&&!h.sw){h.sw=1;}if(h.sw&&h.a)h.a.scale.setScalar(1.8*1.2*(1+Math.sin(clock*30)*.06));}}}  /* 터지기 직전 1.2배 */

/* ================= P0-2 안내 밀도 · 경고 · 우측 고정 영역 ================= */
{const st=document.createElement('style');st.textContent=`
#toast{left:auto!important;right:max(14px,env(safe-area-inset-right));top:44%!important;transform:translateX(10px)!important;max-width:min(70vw,420px);white-space:normal!important;text-align:right;font-size:13px;border-radius:4px!important;padding:7px 12px!important}
#toast.show{transform:none!important}
#bwarn{position:fixed;right:max(14px,env(safe-area-inset-right));top:calc(44% - 40px);z-index:7;pointer-events:none;font:800 13px "Noto Sans KR",system-ui,sans-serif;letter-spacing:.04em;padding:5px 11px;border:1px solid currentColor;background:rgba(20,4,8,.6);opacity:0;transition:opacity .2s}
#bwarn.on{opacity:1}
#popFeed{position:fixed;right:max(14px,env(safe-area-inset-right));top:calc(44% + 44px);z-index:6;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:3px}
#popFeed div{font:800 13px "Noto Sans KR",system-ui,sans-serif;text-shadow:0 0 8px rgba(0,0,0,.8);animation:pfIn 1.5s ease forwards}
@keyframes pfIn{0%{opacity:0;transform:translateX(8px)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}
#bossParts{margin-top:4px;font:600 11px "Noto Sans KR",system-ui,sans-serif;color:#9fb2c8;letter-spacing:.02em;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
#bossParts span b{color:#eaf3ff}#bossParts span.z{color:#56d48a;text-decoration:line-through}#bossParts .wk{color:#ffd040;font-weight:800;animation:wkB .35s steps(2) infinite}
@keyframes wkB{50%{opacity:.45}}
#bossbar.ph .bar.boss{animation:phB .18s steps(2) infinite}@keyframes phB{50%{filter:hue-rotate(-40deg) brightness(1.8)}}
#troleTag{display:block;font:600 11px "Noto Sans KR",system-ui,sans-serif;color:#8fb0c8;letter-spacing:.04em;margin-top:1px}
#oSkill{margin:10px 0 4px;font:700 14px "Noto Sans KR",system-ui,sans-serif;color:#cfe0f0;letter-spacing:.02em}#oSkill b{color:#7ff6ff}#oSkill .nb{color:#ffd040;font-size:12px;margin-left:4px}
.v16seg{display:flex;gap:4px}.v16seg button{flex:1;padding:7px 0;border:1px solid rgba(70,230,255,.35);background:transparent;color:#9fb2c8;font:700 13px system-ui,sans-serif;cursor:pointer}.v16seg button.on{background:rgba(70,230,255,.22);color:#fff;border-color:#46e6ff}
#codexP{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(0,2,10,.6)}#codexP.on{display:flex}
#codexP .cp{width:min(460px,92vw);max-height:82vh;overflow:auto;padding:20px 20px 16px;background:#070b13;border:1px solid #1d2a3d;color:#dfe9f4;font:500 13px "Noto Sans KR",system-ui,sans-serif}
#codexP h3{margin:0 0 4px;font:800 20px "Noto Sans KR",sans-serif}#codexP .sub{font:600 11px "Chakra Petch",monospace;letter-spacing:.2em;color:#5f7391;margin-bottom:12px}
#codexP h4{margin:14px 0 6px;font:700 12px "Chakra Petch",monospace;letter-spacing:.18em;color:#6fd8ff}
#codexP .it{display:flex;justify-content:space-between;padding:6px 8px;border-bottom:1px solid #141e2c}#codexP .it.no{color:#4f6280}#codexP .it b{color:#ffd27a}
#codexP button.cl{margin-top:14px;width:100%;padding:10px;background:rgba(20,60,90,.6);border:1px solid rgba(70,230,255,.4);color:#bff8ff;font:700 14px system-ui;cursor:pointer}`;document.head.appendChild(st);
 const w=document.createElement('div');w.id='bwarn';document.body.appendChild(w);const f=document.createElement('div');f.id='popFeed';document.body.appendChild(f);
 const bp=document.createElement('div');bp.id='bossParts';$('bossbar').appendChild(bp);}
let bwT=null;function bwarn(t,c='#ff8aa0'){const el=$('bwarn');if(!el)return;el.textContent=t.slice(0,12);el.style.color=c;el.classList.add('on');clearTimeout(bwT);bwT=setTimeout(()=>el.classList.remove('on'),1300);}
function feed(t,c){const F=$('popFeed');if(!F)return;const d=document.createElement('div');d.textContent=t;d.style.color=c||'#fff';F.appendChild(d);while(F.children.length>4)F.firstChild.remove();setTimeout(()=>d.remove(),1600);}
/* 기체 근처에서 뜨는 점수 팝은 우측 고정 영역으로 */
{const _pop=pop;pop=function(x,y,z,text,color,big){if(state==='play'&&Math.abs(x-P.x)<5&&Math.abs(y-P.y)<4.5&&Math.abs(z)<6){feed(text,color);return;}return _pop.apply(this,arguments);};}
/* 안내: 상세 끄면 말풍선·장문 생략, 경고(⚠)만 유지 */
{const _co=callout;callout=function(obj,html,color,dur,dy){if(!OPT.tips&&!String(html).includes('⚠'))return;return _co.apply(this,arguments);};}
{const _ns=noteSeen;noteSeen=function(){if(!OPT.tips)return;return _ns.apply(this,arguments);};}
{const _t=toast;toast=function(t,warn){if(!OPT.tips&&typeof t==='string'&&t.includes('—'))t=t.split('—')[0].trim();return _t.call(this,t,warn);};}
/* 보스 패턴 경고 12자 이내 + 신규 패턴 이름 */
Object.assign(WNAME,{lattice:'레이저 격자',latticeH:'수평 레이저',sweep:'주포 레이저',spiral:'회전 포탑',spokes:'방사 레이저',homing:'유도 미사일',burst:'근접 산탄',
 petalStorm:'회전 일제사격',curtainWave:'파상 포격',streamAim:'저격 연사',broadFan:'부채 포격',mineDelay:'지연 기뢰',crossRain:'교차 탄우',
 acidArc:'산성 포물탄',sporeBloom:'포자 낭',tentacleWhip:'촉수 채찍',whipStorm:'쌍촉수 채찍',larvaSwarm:'유충 떼',pulseRing:'맥동 고리',
 deckSalvo:'수직 미사일',squadron:'함재기 발진',spiralBlades:'나선 레이저',slalomGates:'슬라럼 관문',mineGrid:'기뢰 격자',tailGuns:'후미 포 연사'});
for(const k in WNAME)if(WNAME[k].length>10)WNAME[k]=WNAME[k].slice(0,10);

/* ================= P1 초반 강화 · 드롭 보정 ================= */
const early=()=>stage<=2&&loop===0;
{const _ae=addEnemy;addEnemy=function(type,x,y,z,o){const e=_ae(type,x,y,z,o);if(e&&early()&&type!=='rock'&&type!=='wreck'){e.hp*=1.12;e.max=e.hp;}return e;};}
{const _ue=updateEnemies;updateEnemies=function(d){if(early()&&!boss){for(const e of enemies)if(e.alive&&typeof e.fire==='number'&&e.wind<=0)e.fire-=d*.111;}return _ue.apply(this,arguments);};}
{const _fe=fireEB;fireEB=function(x,y,z,vx,vy,vz,kind,o){if(early()&&!boss&&!mid){vx*=1.06;vy*=1.06;vz*=1.06;}return _fe(x,y,z,vx,vy,vz,kind,o);};}
{const _dp=dropPickup;dropPickup=function(x,y,z,type){if(stage<=3&&loop===0&&(type==='P'||type==='F')){const r=Math.random();if(r<.05)type='S';else if(r<.083)type='B';}return _dp(x,y,z,type);};}

/* ================= P2 성능 프리셋 ================= */
const PERF={high:{pm:1,wing:99,blur:1,vmax:40,low:false,name:'고'},mid:{pm:.65,wing:8,blur:.5,vmax:38,low:false,name:'중'},low:{pm:.4,wing:4,blur:0,vmax:32,low:true,name:'저'}};
let PM=1;for(const ps of[sparks,fire,smoke]){const o=ps.spawn;ps.spawn=function(){if(PM<1&&Math.random()>PM)return;return o.apply(this,arguments);};}
function applyPerf(k,quiet){if(!PERF[k])k='high';OPT.perf=k;ls.set(V16K.perf,k);const p=PERF[k];PM=p.pm;A17.VMAX=p.vmax;if(lowQ!==p.low)setLowQuality(p.low);
 const q=$('btnQuality');if(q)q.textContent='그래픽: '+p.name;document.querySelectorAll('.v16seg button').forEach(b=>b.classList.toggle('on',b.dataset.p===k));if(!quiet)toast('그래픽 품질: '+p.name);}
{const _rf=renderFrame;renderFrame=function(){const p=PERF[OPT.perf]||PERF.high;const b0=FX.uBlur.value;FX.uBlur.value=b0*p.blur;try{return _rf.apply(this,arguments);}finally{FX.uBlur.value=b0;}};}
/* 설정 패널: 품질 3단 + 상세 안내 */
{const sp=document.querySelector('#setP .sp');const chk=sp&&sp.querySelector('.chk');if(chk){const low=$('sLow');if(low)low.closest('label').style.display='none';
  chk.insertAdjacentHTML('beforebegin','<div class="row"><span>그래픽 품질</span><div class="v16seg"><button data-p="high" type="button">고</button><button data-p="mid" type="button">중</button><button data-p="low" type="button">저</button></div><span></span></div>');
  chk.insertAdjacentHTML('beforeend','<label class="c"><input id="sTips" type="checkbox">상세 안내</label>');
  sp.querySelectorAll('.v16seg button').forEach(b=>b.addEventListener('click',()=>{applyPerf(b.dataset.p);SFX.click&&SFX.click();}));
  const t=$('sTips');t.checked=OPT.tips;t.addEventListener('change',()=>{OPT.tips=t.checked;ls.set(V16K.tips,OPT.tips);});}}
{const q=$('btnQuality');if(q){const n=q.cloneNode(true);q.replaceWith(n);n.addEventListener('click',()=>{const order=['high','mid','low'];applyPerf(order[(order.indexOf(OPT.perf)+1)%3]);});}}
applyPerf(OPT.perf,true);
function perfWings(){const p=PERF[OPT.perf]||PERF.high;wing.forEach((w,i)=>{const v=i<p.wing;if(w.m.visible!==v)w.m.visible=v;if(w.tr&&w.tr.mesh)w.tr.mesh.visible=v;});}

/* ================= P3 숙련 지표 ================= */
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);if(run){run.maxRing=0;run.nearN=0;run.hitN=0;}return r;};}
{const _dk=dodgeOK;dodgeOK=function(b){if(run)run.nearN=(run.nearN||0)+1;return _dk.apply(this,arguments);};}
{const _h=hurt;hurt=function(dmg){const s0=P.shield;const r=_h.apply(this,arguments);if(run&&P.shield<s0)run.hitN=(run.hitN||0)+1;return r;};}
{const ov=document.querySelector('#over .res');if(ov)ov.insertAdjacentHTML('afterend','<div id="oSkill"></div>');}
{const _er=endRun;endRun=function(){const r=_er.apply(this,arguments);if(run){const mr=run.maxRing||0,nn=run.nearN||0,hn=run.hitN||0;let nb='';
  if(!run.test){if(mr>(save.bestRing||0)){save.bestRing=mr;nb+=' 링 신기록';}if(nn>(save.bestNear||0)){save.bestNear=nn;nb+=' 회피 신기록';}persist();}
  $('oSkill').innerHTML=`숙련 · 링 콤보 최대 <b>×${mr}</b> · 근접 회피 <b>${nn}</b> · 피격 <b>${hn}</b>`+(nb?`<span class="nb">★${nb}</span>`:'');}return r;};}

/* ================= P4 보스 2단계 예고 ================= */
{const _bc=bossCine;bossCine=function(b,o){if(!b||b.preCine)return;if(b.preDone){b.preDone=false;return _bc(b,o);}
  b.preCine=true;b.cur='hold';const bar=$('bossbar');bar.classList.add('ph');bwarn('⚠ 2단계 진입','#ff4060');toast('⚠ 에너지 과부하',true);SFX.alarm&&SFX.alarm();
  setTimeout(()=>{bar.classList.remove('ph');if(!boss||boss!==b||b.st!=='fight'){b.preCine=false;return;}b.preCine=false;b.preDone=true;bossCine(b,o);},1500);};}
{const _ar=arsReady;arsReady=function(b){return _ar(b)&&!b.preCine;};}

/* ================= P5 기체 역할 ================= */
const ROLE_HUD={falcon:'균형 · 다목적',lancer:'고기동 · 회피 특화',titan:'중장갑 · 화력',phantom:'은밀 · 순간 이동 회피',atlas:'모함 · 편대 지휘'};
{const tn=$('tname');if(tn){const s=document.createElement('span');s.id='troleTag';tn.parentNode.parentNode.appendChild(s);}}
function roleHud(){const el=$('troleTag');if(!el)return;const t='역할 · '+(ROLE_HUD[P.frame]||(FRAMES[P.frame]||{}).role||'');if(el.textContent!==t)el.textContent=t;}
const GH5=[];for(let i=0;i<8;i++){const s=glow(0x7ff6ff,2,0,true);s.visible=false;scene.add(s);GH5.push({s,t:0});}
let roleT=0;
function roleFx(d){if(!run||!P.alive||state!=='play')return;roleT-=d;const sp=Math.hypot(PV.x,PV.y);const f=P.frame,acc=(FRAMES[f]||{}).accent||0x7ff6ff;
 if((f==='lancer'||f==='phantom')&&sp>9&&roleT<=0){roleT=.06;const g=GH5.find(x=>x.t<=0);if(g){g.s.position.copy(P.grp.position);g.s.material.color.setHex(acc);g.t=.22;g.s.visible=true;}
  if(f==='lancer')sparks.spawn(P.x,P.y,1.2,-PV.x*.2,-PV.y*.2,6,.6,.9,1.6,.2,.5,1);}
 if((f==='titan'||f==='atlas')&&roleT<=0&&(enemies.length||boss||mid)){roleT=.14;const z=-2.2;sparks.spawn(P.x,P.y+.1,z,rnd(-1,1),rnd(-1,1),-14,1.6,1.1,.5,.08,.9,0);P.grp.position.z+=.06;}
 for(const g of GH5)if(g.t>0){g.t-=d;g.s.material.opacity=Math.max(0,g.t/.22)*.5;g.s.scale.setScalar(2.4);if(g.t<=0)g.s.visible=false;}}
{const _h2=hurt;hurt=function(dmg){const s0=P.shield;const r=_h2.apply(this,arguments);if(P.shield<s0&&(P.frame==='titan'||P.frame==='atlas')){ring(P.x,P.y,0,2.6,0x8fd8ff,.45);ring(P.x,P.y,0,3.6,0xffffff,.35);}return r;};}

/* ================= 보스 부위 파괴 전략화 ================= */
const PART_INFO={gun:['포탑','포대 사격 중단'],hangar:['격납고','함재기 사출 감소'],pod:['미사일 포대','유도 미사일 감소'],sac:['포자 낭','포자 공격 감소'],escort:['호위기','호위 사격 중단'],
 seg:['분절체','분절 포 중단'],arm:['주포 팔','주포 사격 중단'],wingcore:['분리 동력로','분리 유닛 약화'],flak:['대공포','대공 산탄 감소'],armor:['장갑','장갑 해제'],turret:['포탑','포대 사격 중단'],mirror:['반사경','반사 레이저 중단'],prong:['포신','주포 약화'],dome:['방어 돔','방어막 약화']};
const PART_ALL={pod:'유도 미사일 완전 중단',hangar:'함재기 사출 중단',sac:'포자 공격 중단',gun:'포탑 사격 전면 중단'};
function bossHas(b,kind){return b.parts.some(p=>p.kind===kind);}
function bossAlive(b,kind){return b.parts.some(p=>p.kind===kind&&p.alive);}
{const _pd=partDown;partDown=function(t){const b=t.owner;_pd.apply(this,arguments);if(!b||b!==boss)return;const inf=PART_INFO[t.kind]||['부위','공격 약화'];
  b.weakT=3.5;b.atk=Math.max(b.atk||0,.9);shake(.45);slowmo&&slowmo(.5,.18);feed(`${inf[0]} 파괴 — ${inf[1]}`,'#ffc847');
  if(!bossAlive(b,t.kind)&&PART_ALL[t.kind]&&bossHas(b,t.kind)){setTimeout(()=>{if(boss===b)bwarn('✔ '+PART_ALL[t.kind].slice(0,11),'#5aff8a');},250);addScore(5000);}
  const w=b.core.wp;ring(w.x,w.y,w.z+2,b.core.r*1.1,0xffd040,.5);updBossParts(true);if(run)run.partsN=(run.partsN||0)+1;codexAdd('parts',b.def.key);};}
/* 부위 파괴 → 공격 실제 중단 */
{const need=(k,fn)=>function(){const b=boss;if(b&&bossHas(b,k)&&!bossAlive(b,k))return;return fn.apply(this,arguments);};
 wMissile=(()=>{const f=wMissile;return function(b,camp){if(b&&(bossHas(b,'pod')||bossHas(b,'hangar')||bossHas(b,'sac'))&&!(bossAlive(b,'pod')||bossAlive(b,'hangar')||bossAlive(b,'sac')))return wRail(b);return f(b,camp);};})();
 wRail=need('gun',wRail);wHeavy=need('gun',wHeavy);
 for(const [pat,k] of[['homing','pod'],['deckSalvo','pod'],['squadron','hangar'],['sporeBloom','sac'],['tailGuns','gun']]){const o=PAT[pat];if(!o)continue;PAT[pat]=function(b,d,ph){if(bossHas(b,k)&&!bossAlive(b,k))return true;return o.call(this,b,d,ph);};}}
/* 약점 노출: 코어 피해 증가 */
let wkPopT=0;
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){if(t&&t.kind==='core'&&boss&&t.owner===boss&&boss.weakT>0&&!boss.shieldUp){dmg*=1.6;if(clock-wkPopT>.9){wkPopT=clock;pop(x,y+1.5,z,'약점 명중','#ffd040');addScore(200);}}return _dt.call(this,t,dmg,x,y,z,q);};}
let bpT=0;
function updBossParts(force){const el=$('bossParts');if(!el)return;const b=boss;if(!b||b.st==='dying'){if(el.innerHTML)el.innerHTML='';return;}
 const grp={};for(const p of b.parts){if(p.kind==='core')continue;const n=(PART_INFO[p.kind]||['부위'])[0];grp[n]=grp[n]||[0,0];grp[n][1]++;if(p.alive)grp[n][0]++;}
 let h=Object.entries(grp).map(([n,[a,t]])=>`<span class="${a?'':'z'}">${n} <b>${a}/${t}</b></span>`).join('');if(b.weakT>0&&!b.shieldUp)h+='<span class="wk">◆ 약점 노출</span>';else if(b.shieldUp)h+='<span>코어 실드</span>';if(el.innerHTML!==h)el.innerHTML=h;}

/* ================= P6 전투 도감 ================= */
const CODEX=Object.assign({bossesKilled:{},sectorsCleared:{},parts:{}},ls.get(V16K.codex,{}));
function codexAdd(cat,key){if(!run||run.test)return;CODEX[cat]=CODEX[cat]||{};CODEX[cat][key]=(CODEX[cat][key]||0)+1;ls.set(V16K.codex,CODEX);}
{const _sc=stageCleared;stageCleared=function(){const k=Object.keys(SECTORS).find(x=>SECTORS[x]===sector);if(k)codexAdd('sectorsCleared',k);if(lastBossKey)codexAdd('bossesKilled',lastBossKey);return _sc.apply(this,arguments);};}
let lastBossKey=null;
{const p=document.createElement('div');p.id='codexP';p.innerHTML='<div class="cp"><h3>전투 도감</h3><div class="sub">ARMADA CODEX</div><div id="codexB"></div><button class="cl" type="button">닫기</button></div>';document.body.appendChild(p);
 p.querySelector('.cl').addEventListener('click',()=>p.classList.remove('on'));p.addEventListener('click',e=>{if(e.target===p)p.classList.remove('on');});
 const menu=$('tMenu');if(menu){const b=document.createElement('button');b.type='button';b.className='t-item rv';b.id='btnCodex';b.style.animationDelay='1.32s';b.innerHTML='<em>06</em><span class="l">전투 도감</span><span class="e">CODEX</span><small>격파한 보스 · 개척한 섹터 · 숙련 기록</small>';menu.appendChild(b);b.addEventListener('click',()=>{SFX.click&&SFX.click();openCodex();});}}
function openCodex(){const all=[...BOSSES,...Object.values(SPECIAL_BOSSES)];const kb=all.filter(b=>CODEX.bossesKilled[b.key]).length;const secs=Object.keys(SECTORS);const ks=secs.filter(k=>CODEX.sectorsCleared[k]).length;
 let h=`<h4>보스 ${kb} / ${all.length}</h4>`+all.map(b=>{const n=CODEX.bossesKilled[b.key]||0;return n?`<div class="it"><span>${esc(b.name)}</span><b>격파 ${n}</b></div>`:`<div class="it no"><span>??? 미확인 표적</span><span>-</span></div>`;}).join('');
 h+=`<h4>섹터 ${ks} / ${secs.length}</h4>`+secs.map(k=>{const n=CODEX.sectorsCleared[k]||0;return `<div class="it${n?'':' no'}"><span>${n?esc(SECTORS[k].name):'??? 미개척 섹터'}</span>${n?`<b>클리어 ${n}</b>`:'<span>-</span>'}</div>`;}).join('');
 h+=`<h4>숙련 기록</h4><div class="it"><span>최대 링 콤보</span><b>×${save.bestRing||0}</b></div><div class="it"><span>최다 근접 회피</span><b>${save.bestNear||0}</b></div><div class="it"><span>보스 부위 파괴</span><b>${Object.values(CODEX.parts||{}).reduce((a,v)=>a+v,0)}</b></div>`;
 $('codexB').innerHTML=h;$('codexP').classList.add('on');}

/* ================= 프레임 훅 ================= */
const _extUpdate161=extUpdate;extUpdate=function(d,spd,play){_extUpdate161(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));
 v16proj(rd);perfWings();
 if(play&&run){run.maxRing=Math.max(run.maxRing||0,run.ringC||0);roleFx(rd);}
 if(boss){lastBossKey=boss.def.key;if(boss.weakT>0)boss.weakT-=d;}
 bpT-=rd;if(bpT<=0){bpT=.25;updBossParts();roleHud();}};
window.__armada.v161={OPT,applyPerf,CODEX,openCodex,PERF};
