/* 오버드라이브 아마다 v18.7 — 전면 광고 (자연스러운 쉬는 지점에만)
   · 보스 격파 후 보상 카드 선택 → 항로 선택 직전 (한 판에서 두 번째 클리어부터)
   · 출격 결과 화면에서 '재출격'/'격납고로'를 누를 때 (1분 이상 플레이한 판만)
   · 공통 규칙: 광고 사이 최소 3분 · 신규 지휘관 첫 2판 면제 · 보상형 광고를 본 직후 면제
     광고 제거 구매자·테스트 룸·전설 에이스 교전 중에는 나오지 않음 · 5초 뒤 닫기 가능
   · 실제 광고 SDK 연결 지점: IAD.sdkShow() */
'use strict';
const IAD={gap:180e3,last:0,graceRuns:2,minRun:60e3,skipAfter:5,
 /* 광고 SDK 연결 시 이 함수만 교체: done()은 광고가 닫힌 뒤 반드시 호출 */
 sdkShow(where,done){iadOpen(where,done);}};
IAD.last=Date.now()-IAD.gap+60e3; /* 게임을 켜고 1분 동안은 광고 없음 */
function iadOK(where){if(save.adFree)return false;if((save.runs||0)<IAD.graceRuns)return false;if(Date.now()-IAD.last<IAD.gap)return false;
 if(run&&run.test)return false;if(typeof mid!=='undefined'&&mid&&mid.key==='legend')return false;
 if(where==='clear')return!!run&&(run.clears||0)>=2;
 if(where==='over')return!!run&&Date.now()-(run.t0w||Date.now())>=IAD.minRun;return false;}
{const st=document.createElement('style');st.textContent=`
#iad{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,6,.92);color:#e8f0ff;font-family:"Noto Sans KR",system-ui,sans-serif}
#iad.on{display:flex}
#iad .bx{width:min(560px,92vw);text-align:center}
#iad .tag{display:inline-block;padding:3px 10px;border:1px solid rgba(255,255,255,.3);border-radius:10px;font:700 11px "Chakra Petch",monospace;letter-spacing:.2em;color:#9fb2cc}
#iad .scr{margin:14px 0;aspect-ratio:16/9;border-radius:12px;border:1px dashed rgba(140,180,230,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:linear-gradient(135deg,#0d1730,#16102c);font-size:14px;color:#7f93b4;line-height:1.7}
#iad .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
#iad button{padding:11px 18px;border-radius:9px;border:0;font:800 14px "Noto Sans KR",sans-serif;cursor:pointer}
#iad .cl{background:#1c2540;color:#c8d4f0;min-width:150px}#iad .cl:disabled{opacity:.55;cursor:default}
#iad .rm{background:linear-gradient(90deg,#ffd27a,#ff9a50);color:#1a1006}
#iad .nt{margin-top:12px;font-size:11px;color:#6f7ea0}`;document.head.appendChild(st);
 const d=document.createElement('div');d.id='iad';d.innerHTML='<div class="bx"><span class="tag">AD · 광고</span><div class="scr">광고 영역<br><small>스폰서 광고가 표시되는 자리입니다</small></div><div class="row"><button class="cl" type="button" disabled></button><button class="rm" type="button">광고 제거 ₩4,400</button></div><div class="nt">광고 제거를 구매하면 모든 광고가 사라지고 광고 보상은 즉시 지급돼요</div></div>';document.body.appendChild(d);}
let iadDone=null,iadIv=null,iadPrev=null,iadMute=false;
function iadOpen(where,done){const el=$('iad'),cl=el.querySelector('.cl');iadDone=done;iadPrev=state;state='ad';iadMute=!!AU.paused;AU.paused=true;el.classList.add('on');
 let n=IAD.skipAfter;cl.disabled=true;cl.textContent=`${n}초 후 닫기`;clearInterval(iadIv);iadIv=setInterval(()=>{n--;if(n<=0){clearInterval(iadIv);cl.disabled=false;cl.textContent='닫기 ✕';}else cl.textContent=`${n}초 후 닫기`;},1000);}
function iadClose(){const el=$('iad');if(!el.classList.contains('on'))return;clearInterval(iadIv);el.classList.remove('on');AU.paused=iadMute;state=iadPrev;IAD.last=Date.now();const cb=iadDone;iadDone=null;if(cb)cb();}
$('iad').querySelector('.cl').addEventListener('click',()=>{SFX.click&&SFX.click();iadClose();});
$('iad').querySelector('.rm').addEventListener('click',()=>{SFX.click&&SFX.click();const it=SHOP_SPECIAL.find(x=>x.kind==='adfree');
 PAY.request(it,ok=>{if(!ok)return;grant(it);SFX.good&&SFX.good();toast('광고 제거 완료 · 크리스탈 +200');iadClose();});});
function iadMaybe(where,go){if(!iadOK(where))return go();IAD.sdkShow(where,go);}
/* 보상형 광고를 본 직후엔 전면 광고를 미룸 */
{const _sa=showAd;showAd=function(){if(!save.adFree)IAD.last=Date.now();return _sa.apply(this,arguments);};}
/* 판 단위 기록 */
{const _nr=newRun;newRun=function(){_nr.apply(this,arguments);if(run){run.t0w=Date.now();run.clears=0;}};}
{const _sc=stageCleared;stageCleared=function(){if(run)run.clears=(run.clears||0)+1;return _sc.apply(this,arguments);};}
/* ① 보스 격파 → 보상 카드 → [광고] → 항로 선택 */
{const _or=openRoute;openRoute=function(){const a=arguments,self=this;iadMaybe('clear',()=>_or.apply(self,a));};}
/* ② 출격 결과 → [광고] → 재출격 / 격납고 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#btnAgain,#btnToTitle');if(!b)return;if(b.dataset.iadPass){delete b.dataset.iadPass;return;}if(!iadOK('over'))return;
 e.stopImmediatePropagation();e.preventDefault();IAD.sdkShow('over',()=>{b.dataset.iadPass='1';b.click();});},true);
window.__armada.iad={IAD,iadOK,iadOpen,iadClose};
