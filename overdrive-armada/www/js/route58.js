/* v19.4 — 최근에 플레이한 스테이지는 다음 선택창에 바로 나오지 않음
   · 이번 출격에서 이미 거친 섹터 + 직전 출격들의 마지막 4개 섹터를 선택지에서 제외
   · 제외할 섹터가 뽑혔으면 아직 안 간 섹터로 교체 (후보가 모자라면 이번 출격에서 안 간 것 우선, 그래도 없으면 그대로) */
'use strict';
const RT58={busy:false};
const secKey=sc=>Object.keys(SECTORS).find(k=>SECTORS[k]===sc)||null;
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);try{const k=secKey(sc);if(k&&run){run.secHist=run.secHist||[];if(!run.secHist.includes(k))run.secHist.push(k);
  save.secHist=(save.secHist||[]).filter(x=>x!==k);save.secHist.push(k);if(save.secHist.length>4)save.secHist=save.secHist.slice(-4);persist();}}catch(e){}return r;};}
function route58Fix(){if(RT58.busy||state!=='route'||!Array.isArray(routeOpts))return;const cards=[...$('routeCards').querySelectorAll('[data-i]')];if(cards.length!==routeOpts.length)return;
 const played=new Set([...(run&&run.secHist||[]),...(save.secHist||[])]),thisRun=new Set(run&&run.secHist||[]);const all=Object.keys(SECTORS).filter(k=>k!=='abyss');
 let pool=all.filter(k=>!played.has(k)&&!routeOpts.includes(k)).sort(()=>Math.random()-.5),pool2=all.filter(k=>!thisRun.has(k)&&!routeOpts.includes(k)).sort(()=>Math.random()-.5);
 let changed=false;routeOpts.forEach((k,i)=>{if(k==='abyss'||!played.has(k))return;const nk=pool.shift()||(thisRun.has(k)?pool2.shift():null);if(!nk)return;pool2=pool2.filter(x=>x!==nk);routeOpts[i]=nk;changed=true;
  const s=SECTORS[nk],c=cards[i];const q=(sel)=>c.querySelector(sel);if(q('.tp i'))q('.tp i').textContent='섹터 위험 '+'●'.repeat(s.risk)+'○'.repeat(Math.max(0,3-s.risk));if(q('b'))q('b').textContent=s.name;if(q('.ds'))q('.ds').textContent=s.desc;if(q('.ef.s'))q('.ef.s').textContent='섹터 보상 · '+s.reward;});
 if(changed){RT58.busy=true;setTimeout(()=>RT58.busy=false,0);}}
new MutationObserver(()=>{try{route58Fix();}catch(e){}}).observe($('routeCards'),{childList:true});
window.__armada.route58={fix:route58Fix};
