/* v27.2 — 아리아 전신 그림 여러 장 중 무작위
   · 컷신이 시작될 때마다, 그리고 메뉴 화면이 바뀔 때마다 한 장을 골라 씀(같은 대화 안에서는 바뀌지 않음, 직전 그림은 피함) */
'use strict';
const ARIA_FULL={list:null,last:-1};
(function(){const alt=["img/435b2c5a4ecc.webp", "img/6273afec9b93.webp", "img/00976e6feee0.webp"];const L=[];if(window.CREW_FULL&&CREW_FULL.aria)L.push(CREW_FULL.aria);for(const a of alt)L.push(a);ARIA_FULL.list=L;})();
function ariaPick(){const L=ARIA_FULL.list;if(!L||L.length<2||!window.CREW_FULL)return;let i=Math.floor(Math.random()*L.length);if(i===ARIA_FULL.last)i=(i+1+Math.floor(Math.random()*(L.length-1)))%L.length;ARIA_FULL.last=i;CREW_FULL.aria=L[i];}
ariaPick();
{const _cp=csPlay;csPlay=function(){if(!CS.on)ariaPick();return _cp.apply(this,arguments);};}
if(typeof showScreen==='function'){const _ss=showScreen;showScreen=function(){try{ariaPick();}catch(e){}return _ss.apply(this,arguments);};}
window.__armada&&(window.__armada.ariaFull=ARIA_FULL);
