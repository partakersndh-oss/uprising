/* 오버드라이브 아마다 — v18.0 영구 업그레이드 반영 전력 지수 + 프로필 초기화
   · 영구 업그레이드 진척도(가중 평균 0~1)를 전력 지수에 최대 +0.5 반영, 상한 1.6 → 2.0
     가중치: 실드 .25 · 기본 화력 .20 · 시작 편대 .12 · 비상 재건 .08 · 폭탄/자석/전투 데이터/전리품 각 .04 · 호위기 업그레이드 7종 합계 .19
   · 적이 주는 피해도 영구 진척도에 비례해 최대 +30% (필살기의 '최대 실드 50%' 판정은 그대로)
   · 출격 직후부터 반영 — 새로 시작해도 쉽지 않도록
   · 설정 → '프로필 초기화': 크레딧·업그레이드·기록·도감·전설 에이스 기록 삭제 (화면·소리 설정은 유지), 2단계 확인 */
'use strict';
const UPW={shield:.25,power:.20,fleet:.12,revive:.08,bomb:.04,magnet:.04,xp:.04,credit:.04,wingHp:.03,wingDmg:.04,wingRate:.03,wingRegen:.02,wingMis:.03,wingInt:.02,wingCap:.02};
function permProgress(){let s=0,tw=0;for(const u of UPG){const w=UPW[u.k]||.02;tw+=w;s+=w*Math.min(1,(save.up[u.k]||0)/u.max);}return clamp(s/tw,0,1);}
{const _pi=powerIndex;powerIndex=function(){const base=_pi();const perm=permProgress()*.5;AD.perm=perm;return clamp(base+perm,1,2);};}
/* 적 피해 증가 (필살기 제외) */
let pctHurt=false;
if(typeof ultHurt==='function'){const _uh=ultHurt;ultHurt=function(){pctHurt=true;try{return _uh.apply(this,arguments);}finally{pctHurt=false;}};}
{const _h=hurt;hurt=function(dmg){if(!pctHurt&&run&&dmg>0)dmg*=1+permProgress()*.3;return _h.call(this,dmg);};}
/* THREAT 표시에 영구 반영분 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const t=$('threatTag');if(t&&t.classList.contains('on')&&AD.perm>.005&&!t.textContent.includes('영구'))t.textContent+=`  (영구 +${AD.perm.toFixed(2)})`;};}
/* 출격 직후 즉시 계산 */
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);AD.pi=powerIndex();return r;};}
/* ---------- 프로필 초기화 ---------- */
{const sp=document.querySelector('#setP .sp');if(sp){const st=document.createElement('style');st.textContent='#setP .rst{margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,90,90,.25)}#setP .rst button{width:100%;padding:10px;border-radius:12px;border:1px solid rgba(255,90,90,.5);background:rgba(90,10,20,.45);color:#ffb0b0;font:700 13px system-ui,sans-serif;cursor:pointer}#setP .rst button.arm{background:rgba(200,20,40,.75);color:#fff;border-color:#ff6a6a;animation:rstP .5s ease-in-out infinite alternate}@keyframes rstP{to{box-shadow:0 0 16px rgba(255,60,60,.6)}}#setP .rst small{display:block;margin-top:6px;font:500 11px system-ui;color:#c08a8a}';document.head.appendChild(st);
 const box=document.createElement('div');box.className='rst';box.innerHTML='<button id="sReset">프로필 초기화</button><small>크레딧·업그레이드·최고 기록·도감·전설 에이스 기록을 모두 지웁니다. 화면·소리 설정은 유지됩니다.</small>';
 const bt=sp.querySelector('.bt');sp.insertBefore(box,bt||null);let armT=null;const b=box.querySelector('#sReset');
 b.addEventListener('click',()=>{if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='정말 초기화할까요? 한 번 더 누르면 실행';clearTimeout(armT);armT=setTimeout(()=>{b.classList.remove('arm');b.textContent='프로필 초기화';},3500);return;}
  const keep={};['bright','bloom','shakeK','vol','muted','lowQ','helpN','hints'].forEach(k=>{if(save[k]!==undefined)keep[k]=save[k];});
  try{localStorage.setItem('armada_v2',JSON.stringify(keep));['oa_legend','oa_v16_codex','oa_v16_tips'].forEach(k=>localStorage.removeItem(k));}catch(e){}
  b.textContent='초기화 완료 — 다시 불러오는 중…';setTimeout(()=>location.reload(),600);});}}
window.__armada.permProgress=permProgress;window.__armada.powerIndex=powerIndex;
