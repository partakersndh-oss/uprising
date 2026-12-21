/* v23.0 — 데일리 루프: 일일 임무 5칸 · 연속 출격 · 주간 챌린지 · 섹터 단기 목표 · 격추 원인 · 시그니처 여유 시간
   · 일일 임무: 기존 3개(전투·성장) + 새 2개(탐험·기술) = 5개. 수령 방식·미수령 표시는 기존 그대로
   · 5개를 모두 완료하면 일일 완수 상자(크레딧 300 + 코어 1) 자동 지급
   · 연속 출격: 하루 한 판이면 인정. 보너스 100 + 50×연속일(최대 7일), 7일째마다 코어 1
   · 주간 챌린지: 주마다 1개(로컬 기록), 완료 시 크레딧 800 + 코어 3
   · 섹터 단기 목표: 스테이지 시작 때 1~2개 3.5초 안내, 달성 시 점수 500 + 크레딧 40, 결과 화면에 요약
   · 시그니처 공격: 카드가 뜬 뒤 0.35초 지나서 공격 시작(공통)
   · 격추 시 원인 한 줄 표시 */
'use strict';
const dyCr=n=>Math.round(n*(typeof ECO!=='undefined'&&ECO.gain?ECO.gain:1));/* 크레딧 획득에는 게임 공통 배율(ECO.gain)이 적용되므로 표시는 실제 지급액 기준 */
const DY={goals:[],nohit:0,best:0,sig:null,lastSrc:'',mods:0,done:[]};
function d2Save(){const s=save.d2=save.d2||{};s.streak=s.streak||0;s.last=s.last||'';s.off=s.off||0;s.sec=s.sec||{d:'',k:[]};s.sigOk=s.sigOk||{};s.week=s.week||{};return s;}
const d2Date=(o=0)=>{const d=new Date(Date.now()+((d2Save().off||0)+o)*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
/* 날짜 시뮬레이션(테스트 룸)을 위해 today()에 보정 적용 */
{const _td=today;today=function(){return d2Save().off?d2Date(0):_td();};}
/* ---------- 일일 임무 5칸 ---------- */
const D2_POOL=[{k:'x_sig',n:'보스 시그니처 무피격 회피 {n}회',v:[1,2],r:[260,420],core:1},{k:'x_risk',n:'갈림길 위험 구간 통과 {n}회',v:[1,2],r:[220,380],core:0},
 {k:'x_near',n:'아슬아슬 통과 {n}회',v:[2,4],r:[200,340],core:0},{k:'x_sec',n:'서로 다른 섹터 {n}곳 진입',v:[2,3],r:[180,300],core:0},
 {k:'x_nohit',n:'무피격 {n}초 유지',v:[30,45],r:[220,340],core:0},{k:'x_mod',n:'강화 모듈 {n}개 선택',v:[3,5],r:[160,260],core:0}];
function d2Roll(){try{const ms=save.ms||[];if(!ms.length||ms.some(m=>String(m.k).startsWith('x_')))return;const p=D2_POOL.slice().sort(()=>Math.random()-.5);const a=p.find(q=>['x_sig','x_risk','x_near'].includes(q.k)),b=p.find(q=>['x_sec','x_nohit','x_mod'].includes(q.k));
  for(const q of[a,b]){const i=rint(q.v.length);ms.push({k:q.k,n:q.n.replace('{n}',q.v[i]),goal:q.v[i],prog:0,rew:q.r[i],core:q.core||0,done:false,claimed:false});}save.d2.box='';persist();}catch(e){}}
{const _rm=rollMissions;rollMissions=function(){const r=_rm.apply(this,arguments);d2Save();d2Roll();return r;};}
d2Save();rollMissions();
function d2Box(){const s=d2Save();if(s.box===save.day)return;if((save.ms||[]).length>=5&&save.ms.every(m=>m.done)){s.box=save.day;save.credits+=300;save.cores+=1;persist();toast(tr('일일 임무 완수 — 보급 상자')+`: ${tr('크레딧')} +${dyCr(300)} · ${tr('코어')} +1`,true);SFX.tierUp&&SFX.tierUp();}}
{const _mp=msProgress;msProgress=function(){const r=_mp.apply(this,arguments);try{d2Box();}catch(e){}return r;};}
/* ---------- 연속 출격 ---------- */
function d2Attend(){const s=d2Save(),t=d2Date(0);if(s.last===t)return null;const y=d2Date(-1);s.streak=s.last===y?s.streak+1:1;s.last=t;const cr=100+50*Math.min(7,s.streak),co=s.streak%7===0?1:0;save.credits+=cr;save.cores+=co;persist();return{n:s.streak,cr:dyCr(cr),co};}
/* ---------- 주간 챌린지 ---------- */
const D2_WEEK=[{k:'w_nobomb',n:'폭탄 없이 스테이지 3 클리어'},{k:'w_boss3',n:'한 출격에서 보스 3기 격파'},{k:'w_score',n:'한 출격에서 150000점 달성'},{k:'w_neon',n:'네온 메갈로폴리스 클리어',sec:'neon'},{k:'w_deep',n:'심해 행성 탈라사 클리어',sec:'deep'},{k:'w_perfect',n:'보스 시그니처 3회 무피격 회피(한 출격)'}];
function d2WeekId(){const d=new Date(Date.now()+(d2Save().off||0)*864e5);const a=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-W'+Math.ceil(((d-a)/864e5+a.getDay()+1)/7);}
function d2Week(){const s=d2Save(),id=d2WeekId();if(s.week.id!==id){let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;s.week={id,k:D2_WEEK[h%D2_WEEK.length].k,done:false,best:0};persist();}return Object.assign({},D2_WEEK.find(w=>w.k===s.week.k)||D2_WEEK[0],s.week);}
function d2WeekDone(k){const s=d2Save();d2Week();if(s.week.k!==k||s.week.done)return;s.week.done=true;save.credits+=800;save.cores+=3;persist();banner(tr('주간 챌린지 달성'),`${tr('크레딧')} +${dyCr(800)} · ${tr('코어')} +3`,'#ffd760');SFX.tierUp&&SFX.tierUp();}
/* ---------- 섹터 단기 목표 ---------- */
const D2_GOALS={g_nohit:{n:'20초 동안 피격 없이 비행',t:()=>DY.nohit>=20},g_kill:{n:'적 25기 격추',t:()=>run.kills-DY.k0>=25},g_mid:{n:'중간 보스 격파',t:()=>run.mids>DY.m0},
 g_risk:{n:'갈림길에서 위험 구간 선택',ev:1},g_near:{n:'장애물 아슬아슬 통과 1회',ev:1},g_sky:{n:'빌딩 협곡 무충돌 통과',ev:1},g_whale:{n:'거대 고래 회피',ev:1},g_sig:{n:'시그니처 공격 무피격 회피',ev:1}};
(function(){const st=document.createElement('style');st.textContent=`
#d2G{position:fixed;right:70px;top:96px;z-index:6;pointer-events:none;font:600 12.5px/1.5 "Noto Sans KR","Chakra Petch",sans-serif;color:#eaf2ff;background:rgba(6,12,26,.72);border:1px solid rgba(255,215,96,.55);border-right-width:3px;border-radius:8px 2px 2px 8px;padding:7px 11px;opacity:0;transform:translateX(12px);transition:opacity .3s,transform .3s;max-width:min(300px,56vw)}
#d2G.on{opacity:1;transform:none}#d2G b{display:block;font:700 10px "Chakra Petch",sans-serif;letter-spacing:.24em;color:#ffd760;margin-bottom:2px}#d2G i{font-style:normal;display:block}#d2G i.ok{color:#7fffc0}
#d2C{position:fixed;right:14px;bottom:30px;z-index:5;font-family:"Chakra Petch","Noto Sans KR",sans-serif;color:#e8f0ff;background:linear-gradient(140deg,rgba(8,16,36,.88),rgba(6,10,22,.8));border:1px solid rgba(90,170,255,.5);border-radius:12px;padding:10px 13px;width:min(300px,78vw);cursor:pointer;display:none}
#d2C.on{display:block}#d2C h5{margin:0 0 5px;font-size:11px;letter-spacing:.24em;color:#7fd0ff}#d2C .r{display:flex;justify-content:space-between;align-items:center;font:600 12.5px "Noto Sans KR",sans-serif;margin-top:3px;gap:8px}
#d2C .dots{display:flex;gap:4px}#d2C .dots i{width:11px;height:11px;border-radius:3px;border:1px solid rgba(255,255,255,.4)}#d2C .dots i.d{background:#ffd760;border-color:#ffd760}#d2C .dots i.c{background:#5a6a8a;border-color:#5a6a8a}
#d2C .wk{font-size:11.5px;color:#c8d6f0;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,.12);line-height:1.4}#d2C .wk b{color:#ffd760}
.d2x{margin:10px 0 0;padding:9px 11px;border:1px solid rgba(255,215,96,.4);border-radius:10px;background:rgba(30,24,6,.35);font:600 12.5px/1.5 "Noto Sans KR",sans-serif;text-align:left}.d2x b{color:#ffd760}.d2x .ok{color:#7fffc0}.d2x .no{color:#8fa2c4}`;document.head.appendChild(st);
 const g=document.createElement('div');g.id='d2G';document.body.appendChild(g);const c=document.createElement('div');c.id='d2C';document.body.appendChild(c);c.addEventListener('click',()=>{const b=$('btnMissions');b&&b.click();});})();
function d2GoalUI(show){const g=$('d2G');g.innerHTML='<b>'+tr('섹터 목표')+'</b>'+DY.goals.map(k=>`<i class="${DY.done.includes(k)?'ok':''}">${DY.done.includes(k)?'✔':'◇'} ${tr(D2_GOALS[k].n)}</i>`).join('');g.classList.add('on');clearTimeout(d2GoalUI.t);d2GoalUI.t=setTimeout(()=>g.classList.remove('on'),show||3500);}
function d2GoalDone(k){if(!run||run.test||!DY.goals.includes(k)||DY.done.includes(k))return;DY.done.push(k);run.score+=500;run.coins+=40;(run.goalsDone=run.goalsDone||[]).push(D2_GOALS[k].n);d2GoalUI(2400);SFX.pickup&&SFX.pickup();}
function d2PickGoals(){const key=typeof s79Key==='function'?s79Key():'';const pool=['g_nohit','g_kill','g_near'];if(run.plan&&run.plan.some(e=>e.ev==='mid'))pool.push('g_mid');if(run.plan&&run.plan.some(e=>e.ev==='fork'))pool.push('g_risk');if(run.plan&&run.plan.some(e=>e.ev==='boss'))pool.push('g_sig');
 const sp=key==='neon'?'g_sky':key==='deep'?'g_whale':null;const a=sp||pick(pool);let b;do{b=pick(pool);}while(b===a);DY.goals=[a,b];DY.done=[];DY.k0=run.kills;DY.m0=run.mids;DY.nohit=0;DY.skyHit=false;DY.skyOn=false;}
/* ---------- 이벤트 연결 ---------- */
{const _nr=newRun;newRun=function(){DY.att=null;DY.best=0;DY.mods=0;DY.sigN=0;DY.bomb=false;DY.lastSrc='';return _nr.apply(this,arguments);};}
{const _ss=startStage;startStage=function(){const r=_ss.apply(this,arguments);try{if(run&&!run.test){const s=d2Save(),t=d2Date(0),key=typeof s79Key==='function'?s79Key():'';if(s.sec.d!==t)s.sec={d:t,k:[]};if(key&&!s.sec.k.includes(key)){s.sec.k.push(key);msProgress('x_sec',s.sec.k.length,true);}
   if(!DY.att&&(stage||1)===1){DY.att=d2Attend()||{same:1};const A=DY.att;if(A.n)setTimeout(()=>toast(tr('연속 출격')+` ${A.n}`+tr('일')+` — ${tr('크레딧')} +${A.cr}`+(A.co?` · ${tr('코어')} +1`:''),true),2600);}
   d2PickGoals();setTimeout(()=>{if(state==='play')d2GoalUI();},5200);}}catch(e){console.warn(e);}return r;};}
{const _h=hurt;hurt=function(){const can=P.inv<=0&&P.alive&&state==='play';const r=_h.apply(this,arguments);if(can){DY.nohit=0;if(DY.sig)DY.sig.hit=true;if(DY.skyOn)DY.skyHit=true;
   try{const src=boss&&boss.cur?boss:(mid&&mid.cur?mid:null);DY.lastSrc=DY.ctx?tr(DY.ctx):(typeof ULT!=='undefined'&&ULT.on)?tr('필살기'):src&&WNAME[src.cur]?tr((src.def&&src.def.name)||'')+' — '+tr(WNAME[src.cur]):tr('적 탄환 · 충돌');}catch(e){}}return r;};}
if(typeof sgCard==='function'){const _c=sgCard;sgCard=function(def){const r=_c.apply(this,arguments);const b=def.mid?mid:boss;if(b){b.sgLead=.35;DY.sig={b,hit:false,mid:!!def.mid,key:def.mid?b.key:(b.def&&b.def.key)};}return r;};}
/* 시그니처 여유 시간: 카드 후 0.35초 동안 패턴 시작 보류 */
for(const k of Object.keys(PAT)){if(!/^m?sig_/.test(k))continue;const f=PAT[k];PAT[k]=function(b,d,ph){if(b.sgLead>0){b.sgLead-=d;return false;}return f.apply(this,arguments);};}
try{const _fe=fkEnd;fkEnd=function(){let cat='';try{const side=FK.acc<0?'L':'R';cat=FK.rt&&FK.rt[side]?FK.rt[side].cat:'';}catch(e){}const r=_fe.apply(this,arguments);if(run&&!run.test&&['risk','trap','myst'].includes(cat)){msProgress('x_risk',1);d2GoalDone('g_risk');}return r;};}catch(e){}
try{const _np=SFX.nearPass;SFX.nearPass=function(){if(run&&!run.test&&state==='play'){msProgress('x_near',1);d2GoalDone('g_near');}return _np&&_np.apply(this,arguments);};}catch(e){}
{const _sh=showScreen;let prev=null;showScreen=function(id){const r=_sh.apply(this,arguments);try{if(prev==='cards'&&id===null&&run&&!run.test){DY.mods++;msProgress('x_mod',1);}d2Card();if(id==='over')d2Result();}catch(e){}prev=id;return r;};}
{const _bm=bomb;bomb=function(){if(state==='play'&&P.alive&&P.bombs>0)DY.bomb=true;return _bm.apply(this,arguments);};}
{const _sc=stageCleared;stageCleared=function(){try{if(run&&!run.test){const key=typeof s79Key==='function'?s79Key():'';if((stage||1)>=3&&!DY.bomb)d2WeekDone('w_nobomb');if(run.bosses+1>=3)d2WeekDone('w_boss3');if(key==='neon')d2WeekDone('w_neon');if(key==='deep')d2WeekDone('w_deep');}}catch(e){}return _sc.apply(this,arguments);};}
{const _er=endRun;endRun=function(){try{if(run&&!run.test){if(run.score>=150000)d2WeekDone('w_score');const s=d2Save();d2Week();s.week.best=Math.max(s.week.best||0,Math.round(run.score));if(!DY.att)DY.att=d2Attend()||{same:1};}}catch(e){}return _er.apply(this,arguments);};}
/* 격추 원인: 지형·장애물 충돌은 해당 갱신 함수 안에서 일어난 피격으로 구분 */
for(const[fn,nm]of[['ctObsUpd','빌딩 충돌'],['stWhaleUpdate','거대 고래 충돌'],['fkUpdate','갈림길 벽 · 포대'],['pfUpdate','솟아오른 구조물 충돌']]){try{const f=window[fn]||eval(fn);if(typeof f!=='function')continue;const w=function(){DY.ctx=nm;try{return f.apply(this,arguments);}finally{DY.ctx='';}};eval(fn+'=w');}catch(e){}}
/* 상태 확인(0.25초 간격) */
{const _ex=extUpdate;let acc=0;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||!run||run.test)return;DY.nohit+=d;acc+=d;if(acc<.25)return;acc=0;
  if(DY.nohit>DY.best){DY.best=DY.nohit;msProgress('x_nohit',Math.floor(DY.best),true);}
  for(const k of DY.goals){const G=D2_GOALS[k];if(G.t&&!DY.done.includes(k)){try{if(G.t())d2GoalDone(k);}catch(e){}}}
  /* 시그니처 종료 판정 */
  const S=DY.sig;if(S){const b=S.b,live=(S.mid?mid:boss)===b&&b.st==='fight';if(!live)DY.sig=null;else if(!/^m?sig_/.test(String(b.cur))&&!(b.sgLead>0)){DY.sig=null;if(!S.hit){msProgress('x_sig',1);d2GoalDone('g_sig');DY.sigN=(DY.sigN||0)+1;if(DY.sigN>=3)d2WeekDone('w_perfect');
     const sv=d2Save();if(S.key&&!sv.sigOk[S.key]){sv.sigOk[S.key]=1;save.cores+=1;run.score+=1500;persist();pop(P.x,P.y+2.2,0,tr('시그니처 완전 회피 — 첫 보너스 코어 +1'),'#ffd760',true);}else pop(P.x,P.y+2.2,0,tr('시그니처 완전 회피'),'#7fffc0');}}}
  if(typeof CT!=='undefined'){if(CT.obs.length&&!DY.skyOn){DY.skyOn=true;DY.skyHit=false;}else if(!CT.obs.length&&DY.skyOn){DY.skyOn=false;if(!DY.skyHit)d2GoalDone('g_sky');}}
  if(typeof ST!=='undefined'){if(ST.big)DY.wh=ST.big;if(DY.wh&&DY.wh.done){if(!DY.wh.hit)d2GoalDone('g_whale');DY.wh=null;}}};}
/* ---------- 타이틀 카드 · 임무 화면 · 결과 화면 ---------- */
function d2Card(){const c=$('d2C');if(!c)return;const on=state==='title'&&!$('title').hidden;c.classList.toggle('on',on);if(!on)return;const s=d2Save(),w=d2Week(),ms=save.ms||[];const t=d2Date(0),alive=s.last===t||s.last===d2Date(-1);
 c.innerHTML=`<h5>${tr('일일 출격 보드')}</h5><div class="r"><span>${tr('오늘의 임무')}</span><span class="dots">${ms.map(m=>`<i class="${m.claimed?'c':m.done?'d':''}"></i>`).join('')}</span></div><div class="r"><span>${tr('연속 출격')}</span><span><b style="color:#ffd760">${alive?s.streak:0}</b> ${tr('일')}${s.last===t?' ✔':''}</span></div><div class="wk"><b>${tr('주간 챌린지')}</b> ${w.done?'✔ ':''}${tr(w.n)}${w.best?` · ${tr('최고')} ${w.best.toLocaleString()}`:''}</div>`;}
{const _rm=renderMissions;renderMissions=function(){const r=_rm.apply(this,arguments);try{const L=$('msList');let x=$('d2X');if(!x){x=document.createElement('div');x.id='d2X';x.className='d2x';L.parentNode.insertBefore(x,L.nextSibling);}const s=d2Save(),w=d2Week(),all=(save.ms||[]).length>=5&&save.ms.every(m=>m.done);
   x.innerHTML=`<b>${tr('연속 출격')}</b> ${s.streak} ${tr('일')} · ${tr('하루 한 판이면 인정')}<br><b>${tr('일일 완수 상자')}</b> ${all?'<span class="ok">✔ '+tr('지급 완료')+'</span>':tr('5개 모두 완료 시')+` ${tr('크레딧')} +${dyCr(300)} · ${tr('코어')} +1`}<br><b>${tr('주간 챌린지')}</b> ${w.done?'<span class="ok">✔</span> ':''}${tr(w.n)} — ${tr('크레딧')} +${dyCr(800)} · ${tr('코어')} +3`;}catch(e){}return r;};}
function d2Result(){try{const p=document.querySelector('#over .panel');let x=$('d2R');if(!x){x=document.createElement('div');x.id='d2R';x.className='d2x';p.insertBefore(x,p.querySelector('.menu'));}if(!run||run.test){x.style.display='none';return;}x.style.display='';
  const gd=run.goalsDone||[];let h='';if(DY.lastSrc&&!P.alive)h+=`<b>${tr('격추 원인')}</b> ✖ ${esc(DY.lastSrc)}<br>`;h+=`<b>${tr('이번 출격 목표')}</b> `+(gd.length?gd.map(n=>'<span class="ok">✔ '+tr(n)+'</span>').join(' · '):'<span class="no">'+tr('달성한 목표 없음')+'</span>');
  if(DY.att&&DY.att.n)h+=`<br><b>${tr('연속 출격')}</b> ${DY.att.n} ${tr('일')} — ${tr('크레딧')} +${DY.att.cr}${DY.att.co?' · '+tr('코어')+' +1':''}`;const rd=(save.ms||[]).filter(m=>m.done&&!m.claimed).length;if(rd)h+=`<br><b>${tr('일일 임무')}</b> ${tr('수령 대기')} ${rd}`;x.innerHTML=h;}catch(e){}}
{const _pd=playerDie;playerDie=function(){const r=_pd.apply(this,arguments);try{if(DY.lastSrc&&run&&!run.test)toast('✖ '+tr('격추 원인')+': '+DY.lastSrc,true);}catch(e){}return r;};}
setInterval(()=>{try{d2Card();}catch(e){}},1500);
/* ---------- 테스트 룸 ---------- */
(function(){const p=document.querySelector('#testroom .panel');if(!p)return;const box=document.createElement('div');box.style.cssText='margin-top:10px;display:flex;gap:8px;flex-wrap:wrap';const mk=(t,f)=>{const b=document.createElement('button');b.type='button';b.className='btn2';b.textContent=t;b.addEventListener('click',f);box.appendChild(b);};
 mk('일일 임무 강제 완료',()=>{for(const m of save.ms){m.prog=m.goal;m.done=true;}d2Box();persist();refreshMeta&&refreshMeta();toast('일일 임무 5개 완료 처리',true);});
 mk('날짜 +1일',()=>{const s=d2Save();s.off=(s.off||0)+1;persist();rollMissions();refreshMeta&&refreshMeta();toast('날짜 시뮬레이션: '+d2Date(0),true);});
 mk('날짜 초기화',()=>{d2Save().off=0;persist();toast('날짜 보정 해제',true);});
 mk('통신 테스트',()=>{const ids=Object.keys(CREW);ids.forEach((id,i)=>setTimeout(()=>cmSay('t'+Date.now()+i,id,CREW[id].quote,{pri:3,cd:0,ex:CREW[id].ex[i%6],cat:'info'}),i*3300));});
 mk('스토리 다음 플래그',()=>{const c=cmSave();const F=CM_FLAGS.find(f=>!c.flags[f.k]);if(F)cmFlag(F.k);});p.appendChild(box);})();
window.__armada.d2=DY;
