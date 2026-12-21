/* v21.7 — 공격 표시가 화면에 남는 문제 수정
   원인: 기체가 격추되면(부활 화면·피닉스 코어 포함) 예약된 공격 마무리(필살기 종료 등)가 건너뛰어져
         '필살기 0.0' 표시·붉은 폭격 구역·레이저가 그대로 남고, 다음 필살기도 막혔다.
   · 격추 / 부활 / 재출격 / 런 종료 순간: 진행 중인 모든 공격 표시를 정리(경고·레이저·레이저 벽·대형 빔·포탄·폭격기·시그니처 연출·필살기 표시)
     → 부활 뒤 보스는 2.5초 숨을 고른 뒤 다시 공격
   · 필살기 감시: 시작 후 6초가 지나도 끝나지 않으면 강제 종료
   · 보스·중간보스 패턴에서 오류가 나도 게임 전체가 멈추지 않고 그 패턴만 중단 */
'use strict';
const SF87={err:{}};window.__armada&&(window.__armada.sf=SF87);
function sfClearAttacks(){try{if(typeof ULT!=='undefined'&&ULT.on)ultEnd();}catch(e){}try{clearTeles();}catch(e){}try{for(const b of beams)if(b.tlCh)scene.remove(b.tlCh);clearBeams();}catch(e){}try{clearWalls();}catch(e){}
 try{for(const b of bigBeams)scene.remove(b.g);bigBeams.length=0;}catch(e){}try{if(typeof jets!=='undefined'){for(const j of jets)scene.remove(j.g);jets.length=0;}}catch(e){}
 try{for(const s of T86.pend)scene.remove(s.g);T86.pend.length=0;}catch(e){}try{for(const m of NM.mv)scene.remove(m.o);NM.mv.length=0;}catch(e){}try{sgClean();}catch(e){}
 try{schedQ.length=0;}catch(e){}try{const u=document.getElementById('ultWarn');u&&u.classList.remove('on');}catch(e){}
 for(const b of[boss,mid])if(b&&b.st==='fight'&&!b.tf){b.cur=null;b.n=0;b.ct=0;b.atk=Math.max(b.atk||0,2.5);if(b.ultT!==undefined)b.ultT=Math.max(b.ultT,8);}}
{const _pd=playerDie;playerDie=function(){sfClearAttacks();return _pd.apply(this,arguments);};}
{const _rv=revive;revive=function(){const r=_rv.apply(this,arguments);sfClearAttacks();return r;};}
{const _er=endRun;endRun=function(){sfClearAttacks();return _er.apply(this,arguments);};}
/* 필살기 감시 */
{const _su=startUlt;startUlt=function(){const r=_su.apply(this,arguments);try{if(ULT.on&&!ULT.on.t0)ULT.on.t0=clock;}catch(e){}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{if(ULT.on){if(!ULT.on.t0)ULT.on.t0=clock;if(clock-ULT.on.t0>6)ultEnd();}}catch(e){}};}
/* 패턴 오류 격리 */
{const _rp=runPattern;runPattern=function(bb,d,ph,key){try{return _rp.apply(this,arguments);}catch(e){console.error('pattern',bb&&bb.cur,e);if(bb){bb.cur=null;bb.n=0;bb.atk=1;}return true;}};}
for(const fn of['updateBoss','updateMid','updateTeles','updateWalls','updateBeams','updateBigBeams','updateArcs','updateGates','updatePickups','updateObstacles','updateEnemies','updateBullets']){try{const f=window[fn]||eval(fn);const w=function(){try{return f.apply(this,arguments);}catch(e){SF87.err[fn]=(SF87.err[fn]||0)+1;if(SF87.err[fn]<4)console.error(fn,e);}};eval(fn+'=w');}catch(e){}}
