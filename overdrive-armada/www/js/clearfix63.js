/* v20.2 — 보스 격파 후 스테이지가 끝나지 않는 버그 수정
   원인: 격파 3.2초 뒤 setTimeout 이 그 순간 state==='play' 일 때만 stageCleared() 호출
        → 그때 레벨업 카드·일시정지·광고·부활 화면이 떠 있으면 클리어가 영영 누락됨
   수정: 격파를 감지해 대기 타이머를 두고, 플레이 상태로 돌아오면 반드시 클리어 처리 */
'use strict';
{const _ub=updateBoss;updateBoss=function(d){const b=boss;const r=_ub.apply(this,arguments);if(b&&b.st==='dying'&&!boss&&run){run.pendClear=3.6;run.pendStage=stage;}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!run||!(run.pendClear>0))return;if(run.clearing||run.pendStage!==stage){run.pendClear=0;return;}
  if(state!=='play'||!P.alive)return;run.pendClear-=d;if(run.pendClear<=0&&!boss){run.pendClear=0;stageCleared();}};}
{const _ss=startStage;startStage=function(sc){if(run)run.pendClear=0;return _ss.apply(this,arguments);};}
